/** Keeps the picture moving evenly on whatever it is running on.
 *  First it tries to hold the screen's own speed, or about 60 on a faster screen. If it cannot, it lightens the picture a step at a time (sharpness, mist, shadows, reflections).
 *  Only when that is not enough does it settle at an even 30. When things have been smooth for a while it tries going back up, and waits longer each time that fails. */
export const STEPS = [
  { size: 1, mist: 28, shadow: 2048, refl: 1, msaa: 4 },
  { size: 0.86, mist: 22, shadow: 2048, refl: 0.75, msaa: 2 },
  { size: 0.74, mist: 17, shadow: 1024, refl: 0.55, msaa: 2 },
  { size: 0.62, mist: 13, shadow: 1024, refl: 0.4, msaa: 0 },
];
const LAST = STEPS.length - 1;

export class Pace {
  /** touch: phones go to 30 sooner, before the picture gets too soft. changed: called when the step is new. */
  constructor(changed, touch = false) { this.changed = changed; this.soft = touch ? 1 : LAST; this.tick = 1 / 60; this.idle = []; this.log = []; this.reset(); }
  reset() { this.step = 0; this.cap = 0; this.d = []; this.span = 0; this.skip = 15; this.good = 0; this.hold = 25; this.back = null; this.base = 0; this.wait = 0; this.leave = 90; this.log.length = 0; }
  /** While the menu is up nothing is drawn, so the gap between frames is the screen's own. */
  rest(dt) { this.d = []; this.span = 0; this.skip = 15; if (dt > 0.002 && dt < 0.03) this.idle.push(dt); if (this.idle.length >= 40) { const s = this.idle.sort((a, b) => a - b).slice(6, 34); this.tick = s.reduce((a, b) => a + b, 0) / s.length; this.idle = []; } }
  /** Whole screen refreshes per picture: always the same number, so that every picture is up for as long as the last. */
  get every() { return this.cap ? Math.max(1, Math.round(1 / this.cap / this.tick)) : 1; }
  due(gap) { return gap > (this.every - 0.5) * this.tick; }
  set(step, cap, why) { const moved = step !== this.step; this.step = step; this.cap = cap; this.d = []; this.span = 0; this.skip = 15; this.good = 0; this.log.push([why, step, cap]); if (moved) this.changed(); }

  frame(dt) {
    if (dt > 0.25) return; if (this.wait > 0) { this.wait -= dt; return; } if (this.skip > 0) { this.skip--; return; }
    this.d.push(dt); this.span += dt; if (this.span < 1.5 || this.d.length < 24) return;
    const n = this.d.length, s = this.d.sort((a, b) => a - b), t = s.slice(n * 0.06 | 0, Math.ceil(n * 0.92)), mean = t.reduce((a, b) => a + b, 0) / t.length, span = this.span; this.d = []; this.span = 0;
    const want = this.every * this.tick, late = s.filter((x) => x > want + Math.max(0.7 * this.tick, 0.005)).length / n;
    if (mean < want * 1.15 && late < 0.15) {
      this.good += span; if (this.back && this.good > 6) this.back = null; // it held
      if ((this.step || this.cap === 30) && this.good > this.hold) { this.back = [this.step, this.cap]; if (this.cap === 30) this.set(this.step, this.full, 'try faster'); else this.set(this.step - 1, this.cap, 'try sharper'); }
      return;
    }
    if (this.back) { const [a, b] = this.back; this.back = null; this.hold = Math.min(600, this.hold * 2.5); return this.set(a, b, 'no, back'); }
    this.base ||= mean;
    if (!this.cap && this.full) return this.set(this.step, this.full, 'even 60');
    const end = this.cap === 30 ? LAST : this.soft;
    if (this.step < end) return this.set(Math.min(end, this.step + (mean > want * 1.8 ? 2 : 1)), this.cap, 'lighter');
    if (this.cap !== 30) return this.set(this.step, 30, 'even 30');
    // even 30 is out of reach. If a lighter picture was no help the trouble is elsewhere, so give the picture back
    if (mean > this.base * 0.88) { this.set(0, 30, 'not the picture'); this.wait = this.leave; this.leave *= 4; }
  }
  /** On a screen much faster than 60 the first thing to try is an even 60 or so. */
  get full() { return this.tick < 0.0115 ? 60 : 0; }
}
