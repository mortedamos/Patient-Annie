/** Phones and tablets: the left thumb walks, the right thumb looks. Nothing here exists on a computer, even one with a touchscreen, unless touch is its main way in. */
export const isTouch = (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches) || /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent);
const RIM = 56, LOOK = 0.0048; // how far the thumb travels, and radians per pixel

export class Touch {
  constructor({ look, light, crouch, pause }) {
    this.x = this.y = 0; this.run = false; this.stick = this.eye = null; const $ = (id) => document.getElementById(id), pad = this.pad = $('touch'), ring = $('stick'), knob = ring.firstElementChild;
    const place = (e) => {
      let dx = e.clientX - this.ox, dy = e.clientY - this.oy; const d = Math.hypot(dx, dy); this.run = d > RIM * 1.45; ring.classList.toggle('run', this.run); // shove it past the ring to hurry
      if (d > RIM) { dx *= RIM / d; dy *= RIM / d; } knob.style.transform = `translate(${dx}px,${dy}px)`; const m = Math.min(1, d / RIM), k = m < 0.14 ? 0 : (m - 0.14) / 0.86 / (m * RIM); this.x = dx * k; this.y = dy * k;
    };
    pad.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return; e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch { /* already lifted */ }
      if (e.clientX < innerWidth * 0.45) { if (this.stick !== null) return; this.stick = e.pointerId; this.ox = Math.max(RIM + 14, e.clientX); this.oy = Math.min(innerHeight - RIM - 14, e.clientY); ring.style.left = this.ox + 'px'; ring.style.top = this.oy + 'px'; ring.classList.add('held'); place(e); }
      else if (this.eye === null) { this.eye = e.pointerId; this.lx = e.clientX; this.ly = e.clientY; }
    });
    pad.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.stick) place(e); else if (e.pointerId === this.eye) { look((e.clientX - this.lx) * LOOK, (e.clientY - this.ly) * LOOK); this.lx = e.clientX; this.ly = e.clientY; }
    });
    const up = (e) => { if (e.pointerId === this.stick) this.let(); else if (e.pointerId === this.eye) this.eye = null; }; this.ring = ring; this.knob = knob;
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, up);
    for (const [id, fn] of [['tlight', light], ['tcrouch', crouch], ['tpause', pause]]) { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.classList.add('down'); fn(); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => b.classList.remove('down')); b.addEventListener('click', (e) => { if (e.detail === 0) fn(); }); }
    document.addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('gesturestart', (e) => e.preventDefault());
  }
  let() { this.stick = null; this.x = this.y = 0; this.run = false; this.ring.classList.remove('held', 'run'); this.ring.style.left = this.ring.style.top = ''; this.knob.style.transform = ''; }
  clear() { this.let(); this.eye = null; }
  show(on) { this.pad.hidden = !on; this.clear(); }
  /** The buttons say what they will do next. */
  state(S) { const a = S.on ? 'on' : 'off', b = S.crouch ? 'on' : 'off'; if (a + b === this.was) return; this.was = a + b; document.getElementById('tlight').setAttribute('aria-pressed', S.on); const c = document.getElementById('tcrouch'); c.setAttribute('aria-pressed', S.crouch); c.lastChild.textContent = S.crouch ? 'Stand' : 'Crouch'; }
}
/** Fill the screen, keep it sideways and awake, as far as the phone allows. iPhones allow none of the first two. */
export async function settle() {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* the ring switch wins */ }
  try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }); await screen.orientation?.lock?.('landscape'); } catch { /* not on this phone */ }
  try { await navigator.wakeLock?.request('screen'); } catch { /* nor this */ }
}
