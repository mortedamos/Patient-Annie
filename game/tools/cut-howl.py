"""Her howl, far off in the mine. One recorded voice, layered over itself, slowed until the throat is a little too big, roughened, doubled and drowned in echo.
Needs numpy and ffmpeg. Run from game/ with Blender's Python:  python -I tools/cut-howl.py"""
import subprocess as sp, numpy as np
R = 44100; SRC, OUT = 'audio-source/', 'public/assets/sound/'; rng = np.random.default_rng(1879)

def load(f):
    b = sp.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', SRC + f + '.mp3', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, '<f4').astype(float)
def band(x, lo, hi, soft=.35):  # a gentle band-pass
    n = len(x); F = np.fft.rfft(x, 2 * n); f = np.fft.rfftfreq(2 * n, 1 / R) + 1e-6
    return np.fft.irfft(F / (1 + (lo / f) ** (1 / soft)) / (1 + (f / hi) ** (1 / soft)))[:n]
def drift(n, hz, amt):  # slow, uneven wandering: nothing here holds a note the way a singer does
    k = max(4, int(n / R * hz) + 3); return np.interp(np.linspace(0, k - 1, n), np.arange(k), rng.normal(0, amt, k))
def slow(x, r0, r1, wob=.018):
    n = int(len(x) / min(r0, r1) * 1.3); r = np.linspace(r0, r1, n) * (1 + drift(n, 3.2, wob)); p = np.cumsum(r); p = p[p < len(x) - 1]
    return np.interp(p, np.arange(len(x)), x)
def edge(x, i, o):
    x = x.copy(); a, b = int(i * R), int(o * R); x[:a] *= np.linspace(0, 1, a) ** 2; x[-b:] *= np.linspace(1, 0, b) ** 1.5; return x
def level(x): e = np.convolve(x * x, np.ones(4410) / 4410, 'same'); return x / np.sqrt(e.max() + 1e-12)
def growl(x, hz, k):  # the voice breaks up at a rate no person's would
    n = len(x); ph = np.cumsum(hz * (1 + drift(n, 14, .16))) / R * 2 * np.pi; return x * (1 - k + k * np.clip(.5 + .8 * np.sin(ph), 0, 1.2))
def voice(x, r0, r1, hz, k):
    a = slow(x, r0, r1); b = slow(x, r0 * .5, r1 * .5); b = b[:len(a)] if len(b) > len(a) else np.pad(b, (0, len(a) - len(b))); c = slow(x, r0 * 1.02, r1 * .985, .022); c = np.pad(c, (0, max(0, len(a) - len(c))))[:len(a)]
    return np.tanh(.55 * level(growl(level(a) + .28 * level(c), hz, k) + .22 * growl(level(b), hz * .5, k)))
def far(x, tail=3.0):  # the mine: late, dull repeats, and a long tail that is darker than the call
    n = len(x) + int(tail * R); d = np.pad(x, (0, n - len(x))); o = .80 * band(d, 130, 3400)
    for t, g, hi in [(.19, .42, 1900), (.43, .34, 1400), (.81, .26, 1000), (1.37, .17, 750)]: s = int(t * R); o[s:] += g * band(d, 130, hi)[:n - s]
    m = int(tail * R); ir = rng.normal(0, 1, m) * np.exp(-np.arange(m) / R * 2.1) * np.minimum(1, np.arange(m) / (R * .06)); ir /= np.sqrt((ir ** 2).sum())
    L = 2 ** int(np.ceil(np.log2(n + m))); w = np.fft.irfft(np.fft.rfft(d, L) * np.fft.rfft(ir, L))[:n]; return o + .40 * band(w, 150, 1500)

wail = load('monster_wail')
W = lambda s, e, i=.05, o=.3: edge(wail[int(s * R):int(e * R)], i, o)
def layer(*parts):
    o = np.zeros(max(int(at * R) + len(x) for x, at, _ in parts))
    for x, at, g in parts: s = int(at * R); o[s:s + len(x)] += x * g
    return o
howls = [  # three long calls, then two short ones, nearer and impatient
    layer((voice(W(.1, 3.0), .80, .71, 43, .20), 0, 1), (voice(W(5.3, 7.6), .84, .74, 57, .16), .45, .33)),
    layer((voice(W(3.5, 7.4), .88, .74, 49, .19), 0, 1), (voice(W(.6, 2.7), .74, .66, 37, .22), 1.5, .36)),
    layer((voice(W(5.3, 8.7), .85, .73, 39, .23), 0, 1), (voice(W(1.5, 3.4), .72, .66, 61, .16), .8, .27)),
    layer((voice(W(2.3, 3.8), .92, .78, 52, .22), 0, 1), (voice(W(5.6, 6.9), .88, .78, 44, .19), .1, .33)),
    layer((voice(W(.7, 2.4), 1.0, .82, 58, .21), 0, 1), (voice(W(7.0, 8.7), .88, .76, 41, .24), .3, .42)),
]
for i, h in enumerate(howls):
    h = edge(far(h, 3.0 if i < 3 else 2.0), .02, .9); h *= .9 / np.abs(h).max(); b = h.astype('<f4').tobytes(); e = np.sqrt(np.convolve(h * h, np.ones(4410) / 4410, 'same').max())
    S = np.abs(np.fft.rfft(h)); f = np.fft.rfftfreq(len(h), 1 / R); print(i, '%.1f s' % (len(h) / R), 'loudest %.1f dB' % (20 * np.log10(e)), 'centre %d Hz' % ((S ** 2 * f).sum() / (S ** 2).sum()), 'below 60 Hz %.3f' % ((S[f < 60] ** 2).sum() / (S ** 2).sum()))
    for ext, c in (('ogg', ['-c:a', 'libvorbis', '-q:a', '3']), ('mp3', ['-c:a', 'libmp3lame', '-b:a', '80k'])): sp.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', *c, OUT + 'howl_%d.%s' % (i, ext)], input=b, check=True)
