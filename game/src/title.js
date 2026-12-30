/** The title music. Browsers keep a page silent until it is clicked or a key is pressed, so it waits for that, plays under the menu, and is gone when the tape starts. */
const LEVEL = 0.5, REST = 5; // seconds of quiet before it comes round again

export class Title {
  constructor(button, rec) {
    this.b = button; this.rec = rec; this.want = true; this.over = false;
    try { this.want = localStorage.getItem('music') !== 'off'; } catch { /* blocked */ }
    button.onclick = () => this.set(!this.playing);
    this.first = (e) => { if (e.key === 'Escape' || e.key === 'Tab' || button.contains(e.target) || (rec.contains(e.target) && !rec.disabled)) return; if (this.want) this.set(true); };
    for (const k of ['pointerup', 'keydown']) addEventListener(k, this.first, true);
    this.hide = () => { if (!this.playing) return; if (document.hidden) this.a.pause(); else this.a.play().catch(() => {}); }; document.addEventListener('visibilitychange', this.hide);
    this.ready = fetch(`${import.meta.env.BASE_URL}assets/sound/title.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((f) => { this.a = new Audio(this.url = URL.createObjectURL(f)); this.a.onended = () => { this.again = setTimeout(() => { if (this.playing && !document.hidden) this.a.play().catch(() => {}); }, REST * 1000); }; }).catch(() => { button.hidden = true; });
    this.show();
  }
  get playing() { return !!this.on; }
  show() { this.b.textContent = this.playing ? 'Music on' : 'Music off'; this.b.setAttribute('aria-pressed', this.playing); }
  fade(to, secs) { const g = this.g.gain, t = this.C.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + secs); }
  async set(on) {
    if (this.over || on === this.playing) return; this.on = on; this.show(); clearTimeout(this.stop); try { localStorage.setItem('music', on ? 'on' : 'off'); } catch { /* blocked */ }
    if (!on) { clearTimeout(this.again); if (this.g) { this.fade(0, 0.6); this.stop = setTimeout(() => this.a.pause(), 700); } return; }
    this.C ??= new (window.AudioContext || window.webkitAudioContext)(); this.C.resume(); // inside the click, or it stays silent
    await this.ready; if (!this.a || !this.on || this.over) return;
    if (!this.g) { this.g = this.C.createGain(); this.g.gain.value = 0; this.C.createMediaElementSource(this.a).connect(this.g).connect(this.C.destination); }
    try { await this.a.play(); if (this.over) this.a.pause(); else if (this.on) this.fade(LEVEL, 2.5); } catch { if (!this.over) { this.on = false; this.show(); } }
  }
  /** The tape starts: cut it, with just enough of a fade not to click, and let go of it for good. */
  end() {
    if (this.over) return; this.over = true; this.on = false; this.b.hidden = true; clearTimeout(this.again); clearTimeout(this.stop); for (const k of ['pointerup', 'keydown']) removeEventListener(k, this.first, true); document.removeEventListener('visibilitychange', this.hide);
    if (this.g) this.fade(0, 0.25); setTimeout(() => { this.a?.pause(); this.C?.close(); if (this.url) URL.revokeObjectURL(this.url); }, 300);
  }
}
