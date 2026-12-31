const rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
const ROOTS = [36.7, 41.2, 43.7, 49.0, 55.0];
// steps in semitones from the root: a lone note, a sinking half-step, a tritone, a slow climb that gives up
const PHRASES = [[0], [0], [0, -1], [0, 6], [0, 1, -1], [0, 3, 6, 5], [0, -5]];

/** Not music, just deep notes that swell, sink and echo away, far enough apart that you stop waiting for the next one. */
export class Dread {
  constructor() { this.next = rnd(28, 45); this.last = -1; this.log = []; }

  update(S, sound, ending) {
    if (!sound) return;
    if (ending.running) { if (!this.over) { this.over = true; if (this.bus) this.bus.gain.setTargetAtTime(0, sound.C.currentTime, 0.4); } return; }
    if (S.watched) this.next = Math.max(this.next, S.time + 12);
    if (S.time < this.next) return;
    let i = Math.floor(Math.random() * PHRASES.length); if (i === this.last) i = (i + 1) % PHRASES.length; this.last = i;
    const d = this.play(sound, PHRASES[i], pick(ROOTS)); this.log.push([+S.time.toFixed(1), i, +d.toFixed(1)]);
    // the silence is counted from the end of the last echo; now and then it is much longer
    this.next = S.time + d + (Math.random() < 0.25 ? rnd(75, 130) : rnd(32, 75));
  }

  /** One output with a slow, darkening echo, on top of the cave's own reverb. */
  wire(sound) {
    const C = sound.C, bus = this.bus = C.createGain(), inn = this.inn = C.createGain(), a = C.createDelay(3), b = C.createDelay(3), lp = C.createBiquadFilter(), fb = C.createGain(), wet = C.createGain(), L = C.createStereoPanner(), R = C.createStereoPanner(), verb = C.createGain();
    a.delayTime.value = 1.13; b.delayTime.value = 1.71; lp.type = 'lowpass'; lp.frequency.value = 520; fb.gain.value = 0.58; wet.gain.value = 0.55; L.pan.value = -0.65; R.pan.value = 0.65; verb.gain.value = 0.9;
    inn.connect(bus); inn.connect(a); a.connect(lp).connect(b); b.connect(fb).connect(a); a.connect(L).connect(wet); b.connect(R).connect(wet); wet.connect(bus); bus.connect(sound.out); bus.connect(verb).connect(sound.verb);
  }

  play(sound, steps, root, g = 1) {
    if (!this.bus) this.wire(sound); const C = sound.C; let t = C.currentTime + 0.05; const t0 = t;
    for (const [k, n] of steps.entries()) { const up = rnd(2.4, 4.2), down = rnd(3.8, 6.0); this.note(C, t, root * 2 ** (n / 12), up, down, g * (k ? 0.85 : 1)); t += up + (k === steps.length - 1 ? down : down * 0.45); }
    return t - t0 + 6; // six seconds for the echoes to die
  }

  note(C, t, f, up, down, g) {
    const v = C.createGain(), lp = C.createBiquadFilter(), end = t + up + down, bend = rnd(0.955, 0.985);
    lp.type = 'lowpass'; lp.Q.value = 1.4; lp.frequency.setValueAtTime(f * 2, t); lp.frequency.linearRampToValueAtTime(f * rnd(6, 10), t + up); lp.frequency.exponentialRampToValueAtTime(f * 1.6, end);
    v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(0.16 * g, t + up); v.gain.exponentialRampToValueAtTime(0.0008, end); v.gain.linearRampToValueAtTime(0, end + 0.1); lp.connect(v).connect(this.inn);
    // the octaves above are what small speakers can carry; the slight mistuning makes it beat
    for (const [m, type, a] of [[1, 'sine', 1], [1.004, 'sawtooth', 0.42], [2.009, 'sawtooth', 0.30], [1.994, 'triangle', 0.55], [3.01, 'sine', 0.20]]) {
      const o = C.createOscillator(), w = C.createGain(); o.type = type; o.frequency.setValueAtTime(f * m * 0.985, t); o.frequency.linearRampToValueAtTime(f * m, t + up); o.frequency.linearRampToValueAtTime(f * m * bend, end); w.gain.value = a; o.connect(w).connect(lp); o.start(t); o.stop(end + 0.15);
    }
  }
}
