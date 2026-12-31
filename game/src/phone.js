import * as THREE from 'three';
import { crack } from './crack.js';

/** A phone somebody dropped two days ago, torch still on, at the end of a tunnel that goes nowhere. */
export const SPOT = { x: -55.45, z: -48.75, turn: 0.75, way: 0.25 }; // the dead end past Random D; way: which way the stain runs from it
const LIFE = 507, LAMP = 0.33, LOOK = 0.20; // the 8:27 it has left once you pick it up, and how much faster that goes with its light on, and with you looking at it (the two add up)
const root = document.documentElement.classList, touching = () => root.contains('touch');
const $ = (id) => document.getElementById(id), rnd = (a, b) => a + Math.random() * (b - a);

export const lastSeen = () => { const d = new Date(); d.setDate(d.getDate() - 2); return d; };
/** Four digits that could not be mistaken for a year. */
export function newCode() { let c; do c = String(Math.floor(Math.random() * 10000)).padStart(4, '0'); while (/^(19|20)|^(.)\2{3}$|^(1234|1313|4321)$/.test(c)); return c; }

// each message: kind (in, out, new = never read, fail = never sent), time, words, days before Casey went in, and who in a group. Words that begin with # are a picture from the gallery
const CHATS = [
  { who: 'Maya ♥', at: '11:47 PM', msgs: [
    ['out', '4:20 PM', '#maya', 9], ['out', '4:20 PM', 'New favorite', 9], ['in', '4:22 PM', 'My eyes are closed!! Delete it', 9], ['out', '4:23 PM', 'Never', 9],
    ['in', '8:15 PM', 'Couch shopping on your next day off. You promised', 2], ['out', '8:16 PM', 'I remember promising nothing', 2], ['in', '8:16 PM', 'I have it in writing', 2], ['out', '8:21 PM', 'Fine. But not another beige one', 2],
    ['in', '1:12 PM', 'I can’t believe you made THAT one your background'], ['out', '1:13 PM', 'It’s my favorite picture of you'], ['in', '1:15 PM', 'I look like a dork'], ['out', '1:15 PM', 'My dork'],
    ['in', '1:21 PM', 'So where are you off to?'], ['out', '1:24 PM', 'Patient Annie. Just going to look around'], ['in', '1:24 PM', 'Who’s Annie??'], ['out', '1:25 PM', 'It’s a mine lol. An old silver mine near Leadville'], ['in', '1:25 PM', 'By yourself??'], ['out', '1:26 PM', 'An hour, tops. Home for dinner, promise'],
    ['out', '2:07 PM', '#cabin'], ['out', '2:07 PM', 'Found us a house'], ['in', '2:08 PM', 'Does it have a dishwasher'], ['out', '2:08 PM', 'You’re texting him'], ['in', '2:09 PM', 'Sold'],
    ['new', '7:20 PM', 'Are you on your way?'], ['new', '7:56 PM', 'It’s getting cold. I made the thing you like'], ['new', '8:41 PM', 'Casey?'], ['new', '9:30 PM', 'I’m not mad. Just call me'],
    ['new', '10:14 PM', 'I called your mom. She hasn’t heard from you either'], ['new', '11:02 PM', 'Please pick up. Please'], ['new', '11:47 PM', 'I left the porch light on'],
    ['fail', '11:58 PM', 'I love you. I should have just come home'] ] },
  { who: 'Mom', at: '11:36 PM', msgs: [
    ['in', '10:05 AM', 'Are you two still coming for lunch next week?'], ['out', '10:31 AM', 'Wouldn’t miss it'], ['in', '10:32 AM', 'That’s my boy. Dad bought too much food again'],
    ['new', '10:22 PM', 'Maya just called. Call me the minute you see this, honey'], ['new', '10:51 PM', 'Dad is driving up to Leadville to look for you'], ['new', '11:36 PM', 'He found your car. Where are you, sweetheart?'] ] },
  { who: 'Nora', at: '11:09 PM', msgs: [
    ['in', '5:30 PM', 'Can you two still watch Biscuit while I’m away?', 4], ['out', '5:41 PM', 'Obviously. He likes me better anyway', 4], ['in', '5:42 PM', 'He likes your couch better', 4],
    ['in', '11:15 AM', 'Dropped him off with Maya. He’s already asleep on your side of the bed'], ['out', '11:20 AM', 'Tell him I’ll be back for dinner'],
    ['new', '11:08 PM', 'Maya says Biscuit won’t move from the front door'], ['new', '11:09 PM', 'Call me. Doesn’t matter how late'] ] },
  { who: 'Theo', at: '10:40 PM', msgs: [
    ['out', '7:41 PM', '#survey', 3], ['out', '7:42 PM', 'Found it on an old survey map. Patient Annie, up in the Sawatch Range. Dug in 1879. My grandpa used to talk about it', 3], ['in', '7:44 PM', 'The one up Halfmoon Creek? Isn’t it gated off', 3], ['out', '7:45 PM', 'The gate is mostly rust', 3], ['in', '7:45 PM', 'lol ok I’m in', 3], ['out', '7:50 PM', '#map', 3], ['out', '7:51 PM', 'X is the mine. Park at the North Halfmoon trailhead, then it’s half an hour up the trail', 3], ['in', '7:52 PM', 'Dibs on the good flashlight', 3],
    ['out', '9:10 PM', 'Still on for tomorrow? Leaving after lunch', 1], ['in', '9:26 PM', 'Yep. I’ll bring sandwiches', 1], ['out', '9:27 PM', 'Hero', 1],
    ['in', '1:40 PM', 'Can’t make it today, stuck at work. Don’t go in without me'], ['out', '1:44 PM', 'Too late lol. I’ll send pics'],
    ['out', '2:03 PM', '#valley'], ['in', '2:05 PM', 'I hate my job'], ['out', '2:10 PM', '#trail'], ['in', '2:12 PM', 'Ugh. Ok text me when you’re back at the car'], ['fail', '2:28 PM', '#mill'],
    ['new', '9:58 PM', 'Dude, Maya’s really worried. Call her back'], ['new', '10:40 PM', 'I should have gone with you'] ] },
  { who: 'Jess’s birthday 🎂', at: '10:02 PM', msgs: [
    ['in', '6:02 PM', 'Ok it’s official, my place next week, 8ish. Bring snacks. No gifts', 2, 'Jess'], ['in', '6:03 PM', 'So, gifts', 2, 'Priya'], ['in', '6:03 PM', 'Priya no', 2, 'Jess'], ['out', '6:10 PM', 'Maya’s making the dip', 2], ['in', '6:11 PM', 'THE dip??', 2, 'Priya'], ['in', '6:14 PM', 'I am only coming for the dip', 2, 'Theo'],
    ['in', '12:31 PM', 'Casey you’re on playlist duty', 0, 'Jess'], ['out', '12:40 PM', 'Dangerous choice'], ['in', '12:41 PM', 'No ten minute drum solos', 0, 'Jess'], ['out', '12:41 PM', 'I can’t promise that'],
    ['new', '9:12 PM', 'Casey, has anyone heard from you today?', 0, 'Jess'], ['new', '10:02 PM', 'Maya says he’s not answering her either', 0, 'Priya'], ['new', '10:02 PM', 'Please just text one of us', 0, 'Priya'] ] },
  { who: 'Lakeside Dental', at: '10:00 AM', msgs: [
    ['in', '10:00 AM', 'Reminder: Casey, your cleaning is tomorrow at 9:00 AM. Reply C to confirm.'], ['out', '10:03 AM', 'C'], ['in', '10:03 AM', 'Thank you! See you tomorrow.'] ] },
  { who: 'Dana (work)', at: '4:55 PM', msgs: [
    ['in', '4:48 PM', 'Any chance you can swap shifts with me next week?', 1], ['out', '4:52 PM', 'Sure. You owe me a coffee', 1], ['in', '4:55 PM', 'I owe you like six coffees', 1] ] } ];
const CALLS = [['Mom', '11:55 PM'], ['Maya ♥', '11:51 PM', 3], ['Mom', '11:20 PM', 2], ['Maya ♥', '10:58 PM', 2], ['Theo', '10:38 PM'], ['Mom', '10:21 PM', 2], ['Maya ♥', '10:10 PM'], ['Theo', '9:57 PM'], ['Maya ♥', '9:28 PM', 2], ['Maya ♥', '8:40 PM'], ['Maya ♥', '7:54 PM']]; // seventeen
const SHOTS = [['tongues', 'Five weeks ago', 'Three friends squeezed together in the dark, two with their tongues out'], ['party', 'Three weeks ago', 'A crowd of friends at a party, pulling poses with drinks in hand'], ['maya', 'Eleven days ago', 'A young woman in a teal jacket, eyes closed, arms thrown wide'], ['page', 'Six days ago', 'A typewritten letter on folded, yellowed paper. Nov. 3, 1991 Dear Carol, You asked me at Easter about the mine and I didnt give you much of an answer. Your mother never liked me talking about it at the table. I hired on at Patient Annie in April of 57, $2.10 an hour, mostly mucking, and driving the loader when Ed Sipes was too drunk to. It was a wet mine and cold but I have had worse jobs. That August they shot a round on the lower level and it opened into a natural cave, which nobody knew what to do about, and after that fellows started losing things. Gloves, a good lamp, somebodys lunch. We figured it was Ed. Walt Pruitt claimed he saw a lady back in there with long black hair and you can guess the kind of jokes he got for that. I was down to work the 12th of October but I had a tooth pulled and Walt took my shift. The rest was in the papers. I dont think they printed that the table in the dry was laid for four, plates and all, when those boys ate out of a pail same as everybody. I helped look for them. The last night I was the one on the rope and I heard Walt calling me, plain as day, and I told the foreman and he had them haul me up and that was the end of it. I was sore at that foreman for years. But you never met Walt, he had a terrible stammer, it took him three tries to say good morning. I think about that more than I would like. Come up for Thanksgiving if the pass is open. I have your mothers roaster if you want it. Signed, Dad'], ['survey', 'Six days ago', 'An old government survey map of the mountains west of Leadville, with a slope below Mt. Massive circled in red pencil'], ['map', 'Five days ago', 'An old folded map of Halfmoon Creek and the Sawatch Range. A dashed trail climbs from the trailhead to a red X on the slope below Mt. Massive'], ['article', 'Five days ago', 'A screenshot of an online encyclopedia article. Patient Annie is an abandoned silver mine near Leadville, Colorado. It closed in 1957 after four miners disappeared underground. It was named by Josiah Harrow for his wife, Annie, who walked into the mine in the winter of 1880 and was not seen again. At least six people have been reported missing near the mine since it closed'], ['valley', '2:02 PM', 'A wide green valley between bare mountains, under heavy cloud'], ['cabin', '2:06 PM', 'An old log cabin at the edge of the pines, beside a heap of fallen timber'], ['trail', '2:09 PM', 'A stony path leading up toward a dark mountain'], ['mill', '2:27 PM', 'Looking up at a tall, broken timber mine building'], ['entrance', '2:36 PM', 'A rusted gate across the mine entrance, with a rotting board hanging from one wire that reads Patient Annie, Sawatch Range, Est. 1879'], ['tunnel', '2:58 PM', 'The first tunnel, lit by a phone flash'], ['eyes', '11:49 PM', 'A dark tunnel with two small lights in it']].reverse(); // newest first, as a phone shows them

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const tap = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };

export class Phone {
  constructor(mine, map, { code, base, onClose }) {
    this.code = code; this.base = base; this.onClose = onClose; this.has = this.open = this.unlocked = this.dead = false; this.left = LIFE; this.typed = ''; this.note = 0; this.log = [];
    this.box = $('phone'); this.view = $('pview'); this.prompt = $('prompt'); this.say = $('note'); this.key = $('tphone'); this.hint = $('phint'); if (touching()) this.hint.textContent = 'Tap the phone button for phone';
    this.box.style.setProperty('--wall', `url("${new URL(base + 'assets/phone/maya.jpg', document.baseURI).href}")`); this.day = lastSeen(); this.at = new THREE.Vector3(SPOT.x, map.sample(map.floor, SPOT.x, SPOT.z), SPOT.z);
    // face down in the dirt, its little lamp pointing at the roof
    const s = new THREE.Shape(), w = 0.0375, h = 0.0775, r = 0.011; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.absarc(w - r, -h + r, r, -Math.PI / 2, 0); s.lineTo(w, h - r); s.absarc(w - r, h - r, r, 0, Math.PI / 2); s.lineTo(-w + r, h); s.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI); s.lineTo(-w, -h + r); s.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5);
    const g = this.model = new THREE.Group(), shell = new THREE.MeshStandardMaterial({ color: 0x070b10, roughness: 0.42, metalness: 0.1 }), dark = new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.15 });
    const body = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: true, bevelSize: 0.0012, bevelThickness: 0.0012, bevelSegments: 2 }), shell); body.castShadow = body.receiveShadow = true; g.add(body);
    for (const y of [0.060, 0.041]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.0072, 0.0072, 0.0022, 20).rotateX(Math.PI / 2), dark); c.position.set(-0.021, y, 0.008); g.add(c); }
    const led = new THREE.Mesh(new THREE.CircleGeometry(0.0042, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 9.6, 10) })); led.position.set(-0.003, 0.058, 0.0078); g.add(led);
    const halo = document.createElement('canvas'); halo.width = halo.height = 64; { const x = halo.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.12, 'rgba(230,240,255,.55)'); q.addColorStop(0.4, 'rgba(200,220,255,.10)'); q.addColorStop(1, 'rgba(200,220,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); }
    const flare = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(halo), blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(2.4, 2.6, 2.8) })); flare.scale.setScalar(0.42); flare.position.set(-0.003, 0.058, 0.07); g.add(flare);
    g.rotation.set(-Math.PI / 2 + 0.05, 0.04, SPOT.turn); g.position.copy(this.at); g.position.y += 0.006;
    // one light does both jobs: the glow off the roof here, and later the screen in your hand. It is never removed, only dimmed, so no shader is rebuilt
    this.light = new THREE.PointLight(0xeef3ff, 1, 4.6, 1.7); this.light.position.set(this.at.x, this.at.y + 1.15, this.at.z);
    this.prompt.onclick = () => this.take(); this.key.onclick = () => this.toggle(); $('pshut').onclick = () => this.close();
    crack(this.box.querySelector('.crack')); this.box.addEventListener('pointerdown', (e) => e.stopPropagation());
  }
  within(S) { const dx = this.at.x - S.pos.x, dz = this.at.z - S.pos.z, d = Math.hypot(dx, dz); return d < 1.35 && (d < 0.5 || (-Math.sin(S.yaw) * dx - Math.cos(S.yaw) * dz) / d > 0.45); }
  tell(text, secs = 4) { this.say.textContent = text; this.say.hidden = false; this.note = secs; }
  buzz(g = 1) { if (touching()) try { navigator.vibrate?.([160, 60, 160]); } catch { /* not allowed here */ } const s = this.sound; if (!s) return; for (const d of [0, 0.22]) { s.burst(s.at(null, 0.05), { f: 165, type: 'lowpass', q: 5, g: 0.5 * g, a: 0.01, d: 0.16, delay: d }); s.burst(s.at(null, 0.05), { f: 330, q: 7, g: 0.22 * g, a: 0.01, d: 0.15, delay: d }); } }
  tick() { const s = this.sound; if (s) s.burst(s.at(null, 0.02), { f: 1900, q: 1.2, g: 0.10, a: 0.001, d: 0.022 }); }

  take() {
    if (this.has || !this.ready || !this.S) return; const S = this.S; this.has = true; this.model.visible = false; this.prompt.hidden = true; this.key.hidden = false;
    this.lamp(true); this.log.push(['taken', +S.time.toFixed(1)]); this.sound?.hit(this.sound.at(null, 0.2), 'grit', 0.4);
    this.show(); if (!this.inhand) this.tell('Its light still works', 4);
  }
  /** One light at a time: while the phone's is on yours is off, and its battery rests. Afterwards yours goes back to how you left it. */
  lamp(on) {
    const S = this.S; if (!S || on === !!S.pale || on && (!this.has || this.dead)) return; S.pale = on; S.dip = null; S.nextDip = Math.max(S.nextDip, S.time + 6);
    if (on) { S.own = S.on && S.batt > 0; S.on = true; } else S.on = S.own && S.batt > 0; this.log.push([on ? 'light on' : 'light off', +S.time.toFixed(1)]); this.pills();
  }
  flip() { if (this.dead || this.busy) return; this.tick(); this.lamp(!this.S.pale); }
  pills() { for (const b of this.view.querySelectorAll('.lamp')) { b.setAttribute('aria-pressed', !!this.S.pale); b.lastChild.textContent = this.S.pale ? 'Flashlight on' : 'Flashlight off'; } }
  pill() { const b = tap('lamp', '', () => this.flip()); b.append(el('i'), el('span', '', this.S.pale ? 'Flashlight on' : 'Flashlight off')); b.setAttribute('aria-pressed', !!this.S.pale); return b; }
  toggle() { if (this.open) this.close(); else this.show(); }
  show() {
    if (!this.has || this.dead || this.open || this.S?.playing === false || this.busy) return; this.open = true; this.hold(); this.box.hidden = false; if (this.inhand) root.add('holding'); this.typed = ''; if (document.pointerLockElement) document.exitPointerLock();
    this.go(this.unlocked ? 'home' : 'lock'); this.buzz(0.7);
  }
  close(quiet) { if (!this.open) return; this.open = false; this.box.hidden = true; if (!this.busy) root.remove('holding'); if (!quiet) this.onClose?.(); }
  /** Somebody already playing on a phone is holding the very thing: it fills their screen, upright, whichever way round theirs is. Bigger screens get to see it in the hand. */
  hold() {
    this.inhand = touching() && Math.min(innerWidth, innerHeight) < 600; root.toggle('inhand', this.inhand); if (!this.inhand) return;
    root.toggle('flip', screen.orientation?.type === 'landscape-secondary' || window.orientation === -90); this.box.style.transform = '';
  }
  press(e) { // true if the phone used the key
    if (!this.open) return false;
    if (e.code === 'Escape' || e.code === 'KeyP') { if (e.code === 'Escape' && this.back) this.back(); else this.close(); return true; }
    if (/^[0-9]$/.test(e.key) && !this.unlocked) { if (this.page === 'lock') this.go('pad'); this.digit(e.key); return true; }
    if (e.code === 'KeyF') { if (!e.repeat) this.flip(); return true; }
    if (e.code === 'Backspace' && this.page === 'pad') { this.typed = this.typed.slice(0, -1); this.dots(); return true; }
    return false;
  }
  digit(d) {
    if (this.typed.length > 3) return; this.typed += d; this.tick(); this.dots(); if (this.typed.length < 4) return; const ok = this.typed === this.code; this.log.push([ok ? 'unlocked' : 'wrong code', +this.S.time.toFixed(1)]);
    setTimeout(() => { if (!this.open || this.dead) return; if (ok) { this.unlocked = true; this.go('home'); } else { this.typed = ''; this.dots(); this.head.textContent = 'Wrong passcode'; const p = this.pips; p.classList.remove('no'); void p.offsetWidth; p.classList.add('no'); this.buzz(); } }, 190);
  }
  dots() { [...this.pips.children].forEach((q, i) => q.classList.toggle('on', i < this.typed.length)); }

  // --- what is on it
  go(page, arg) { this.page = page; this.back = null; this.view.className = page; this.view.replaceChildren(...this[page](arg)); this.view.scrollTop = 0; this.clock(); }
  bar(title, back) { this.back = back; const b = el('header'); b.append(tap('up', '‹ Back', () => { this.tick(); back(); }), el('b', '', title)); return b; }
  clock() { const n = new Date(); $('ptime').textContent = n.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/ [AP]M/, ''); this.mins = n.getMinutes(); }
  lock() {
    const n = new Date(), t = el('div', 'big', n.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/ [AP]M/, '')), d = el('div', 'date', n.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }));
    const card = (a, b, c = '') => { const x = el('div', 'card ' + c); x.append(el('b', '', a), el('span', '', b)); return x; }, news = CHATS.reduce((k, c) => k + c.msgs.filter((m) => m[0] === 'new').length, 0);
    return [d, t, card('Battery low', `${this.percent()}% remaining`, 'low'), card('Phone', '17 missed calls'), card('Messages', `${news} new messages`), this.pill(), tap('unlock', 'Tap to unlock', () => { this.tick(); this.go('pad'); })];
  }
  pad() {
    this.typed = ''; this.head = el('p', '', 'Enter passcode'); this.pips = el('div', 'pips'); for (let i = 0; i < 4; i++) this.pips.append(el('i')); const k = el('div', 'keys4');
    for (const d of '123456789') k.append(tap('', d, () => this.digit(d))); k.append(tap('small', 'Emergency', () => { this.tick(); this.head.textContent = 'No service'; }), tap('', '0', () => this.digit('0')), tap('small', 'Delete', () => { this.tick(); this.typed = this.typed.slice(0, -1); this.dots(); }));
    this.back = () => this.go('lock'); return [this.head, this.pips, k];
  }
  home() {
    const app = (name, cls, n, to) => { const b = tap('app ' + cls, '', () => { this.tick(); this.go(to); }), i = el('i'); if (n) i.append(el('em', '', n)); b.append(i, el('span', '', name)); return b; }, g = el('div', 'apps'), news = CHATS.reduce((k, c) => k + (c.read ? 0 : c.msgs.filter((m) => m[0] === 'new').length), 0);
    g.append(app('Phone', 'call', this.seenCalls ? 0 : 17, 'calls'), app('Messages', 'msg', news, 'chats'), app('Photos', 'pic', 0, 'photos')); return [this.pill(), g];
  }
  when(ago = 0) { const d = new Date(this.day); d.setDate(d.getDate() - ago); return d.toLocaleDateString('en-US', ago > 6 ? { month: 'long', day: 'numeric' } : { weekday: 'long' }); }
  calls() { this.seenCalls = true; const l = el('ul'); for (const [who, at, n] of CALLS) { const r = el('li'), a = el('div'); a.append(el('b', 'miss', n ? `${who} (${n})` : who), el('span', '', 'Missed call')); r.append(a, el('time', '', at)); l.append(r); } return [this.bar('17 missed calls', () => this.go('home')), el('p', 'day', this.when()), l]; }
  chats() { const l = el('ul'); for (const c of CHATS) { const r = el('li'), b = tap('row', '', () => { this.tick(); this.go('chat', c); }), a = el('div'), last = c.msgs.filter((m) => m[0] !== 'fail').at(-1); a.append(el('b', c.read || last[0] !== 'new' ? '' : 'unread', c.who), el('span', '', (last[4] ? last[4] + ': ' : '') + (last[2][0] === '#' ? 'Photo' : last[2]))); b.append(a, el('time', '', last[3] ? this.when(last[3]) : c.at)); r.append(b); l.append(r); } return [this.bar('Messages', () => this.go('home')), l]; }
  chat(c) {
    c.read = true; const l = el('div', 'talk'); let was = -99, day = -1, by = ''; const mins = (s) => { const [h, m] = s.split(/[: ]/).map(Number); return (h % 12 + (s.endsWith('PM') ? 12 : 0)) * 60 + m; };
    for (const [k, at, text, ago = 0, from = ''] of c.msgs) { if (ago !== day) { l.append(el('p', 'day', this.when(ago))); day = ago; was = -99; by = ''; }  if (mins(at) - was > 10) l.append(el('p', 'at', at)); was = mins(at); if (from && from !== by) l.append(el('p', 'from', from)); by = from; const side = k === 'in' || k === 'new' ? 'in' : 'out'; l.append(text[0] === '#' ? this.sent(text.slice(1), side, c) : el('p', side, text)); if (k === 'fail') l.append(el('p', 'fail', 'Not delivered')); }
    const fresh = c.msgs.find((m) => m[0] === 'new'), first = fresh && [...l.children].find((e) => e.textContent === fresh[2]); setTimeout(() => { if (this.page !== 'chat') return; const top = c.top; c.top = undefined; this.view.scrollTop = top !== undefined ? top : first ? Math.max(0, first.offsetTop - 120) : 9999; }, 0); return [this.bar(c.who, () => this.go('chats')), l];
  }
  /** A picture in a conversation: tap it to see it full size, and Back returns to where you were reading. */
  sent(name, side, c) { const i = SHOTS.findIndex((s) => s[0] === name), b = tap(side + ' sent' + (name === 'valley' ? ' wide' : ''), undefined, () => { this.tick(); c.top = this.view.scrollTop; this.go('photo', [i, c]); }); b.append(this.pic(SHOTS[i])); return b; }
  pic([f, , alt]) { const i = new Image(); i.alt = alt; i.src = `${this.base}assets/phone/${f}.jpg`; i.draggable = false; return i; }
  photos() { const g = el('div', 'grid'); SHOTS.forEach((s, i) => { const b = tap('', '', () => { this.tick(); this.go('photo', i); }); b.append(this.pic(s)); g.append(b); }); return [this.bar('Photos', () => this.go('home')), g]; }
  photo(a) { const [i, c] = Array.isArray(a) ? a : [a], s = SHOTS[i], n = el('nav'), step = (d, t, l) => { const b = tap('', t, () => { this.tick(); this.go('photo', i + d); }); b.setAttribute('aria-label', l); b.disabled = !SHOTS[i + d]; return b; }; const taken = el('span', '', /PM$/.test(s[1]) ? `${this.when()}, ${s[1]}` : s[1]); n.append(...(c ? [taken] : [step(-1, '‹', 'Previous photo'), taken, step(1, '›', 'Next photo')])); if (c) n.className = 'solo'; (this.looked ??= new Set()).add(s[0]); return [c ? this.bar(c.who, () => this.go('chat', c)) : this.bar('Photos', () => this.go('photos')), this.zoom(s), n]; }
  /** Tap to bring a photo closer, tap again to let it go. A finger drags it; a mouse only has to point. */
  zoom(s) { const z = tap('zoom', undefined, (e) => { const b = z.getBoundingClientRect(), fx = e.detail ? (e.clientX - b.left) / b.width : 0.5, fy = e.detail ? (e.clientY - b.top) / b.height : 0; this.tick(); const on = z.classList.toggle('in'); z.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in'); if (on) { z.scrollLeft = (z.scrollWidth - z.clientWidth) * fx; z.scrollTop = (z.scrollHeight - z.clientHeight) * fy; } });
    z.append(this.pic(s)); z.onpointermove = (e) => { if (e.pointerType !== 'mouse' || !z.classList.contains('in')) return; const b = z.getBoundingClientRect(); z.scrollLeft = (z.scrollWidth - z.clientWidth) * (e.clientX - b.left) / b.width; z.scrollTop = (z.scrollHeight - z.clientHeight) * (e.clientY - b.top) / b.height; }; return z; }

  percent() { return Math.max(1, Math.ceil(4 * this.left / LIFE)); }
  update(dt, S, camera, sound, ending) {
    this.S = S; this.sound = sound; this.busy = ending.running && ending.state !== 'drained'; const quiet = !this.has || this.dead || this.open || this.busy; if (this.hint.hidden !== quiet) this.hint.hidden = quiet; // with your own battery dead there are still a few seconds to get this one's light on
    if (this.note > 0 && (this.note -= dt) <= 0) this.say.hidden = true;
    const L = this.light;
    if (!this.has) {
      const far = Math.hypot(this.at.x - S.pos.x, this.at.z - S.pos.z); this.ready = far < 1.35 && this.within(S) && !ending.running; if (this.prompt.hidden === this.ready) this.prompt.hidden = !this.ready;
      L.intensity = far < 14 ? 0.8 * (Math.sin(S.time * 0.9) > 0.985 ? 0.35 : 1) : 0; return; // it is nearly flat, and shows it
    }
    if (this.busy) { if (this.open) this.close(true); this.key.hidden = true; L.intensity = 0; return; }
    if (this.dead) { L.intensity = 0; if (this.gone > 0 && (this.gone -= dt) <= 0) { this.close(); this.key.hidden = true; this.tell('The phone is dead'); } return; }
    if (ending.state === 'drained') { if (!this.warned) { this.warned = true; this.tell(touching() ? 'Battery dead. Tap Phone for its light' : 'Battery dead. Press P, then F, for the phone’s light', 6); } } else this.warned = false;
    this.left -= dt * (1 + (S.pale ? LAMP : 0) + (this.open ? LOOK : 0)); const p = this.percent(); if (p !== this.shown) { this.shown = p; $('ppct').textContent = p + '%'; } if (new Date().getMinutes() !== this.mins) this.clock();
    if (this.left <= 0) { this.lamp(false); this.dead = true; this.gone = this.open ? 2.4 : 0.1; if (this.open) this.go('flat'); this.buzz(1.2); this.log.push(['flat', +S.time.toFixed(1)]); return; }
    if (!this.open) { L.intensity = 0; return; }
    L.color.setHex(this.page === 'photo' ? 0xb9c4cc : 0xcfdcff); L.intensity = 0.16; L.position.set(0, -0.16, -0.42).applyMatrix4(camera.matrixWorld);
    this.hold(); if (this.inhand) return; const t = S.time; this.box.style.transform = `translate(-50%,-50%) translate(${(Math.sin(t * 0.9) * 3 + Math.sin(t * 2.3) * 1.2).toFixed(1)}px,${(Math.sin(t * 1.3 + 1) * 3.5).toFixed(1)}px) rotate(${(-1.2 + Math.sin(t * 0.7) * 0.5).toFixed(2)}deg)`;
  }
  flat() { return [el('div', 'cell')]; }
}

/** Something dark red that dried here. A pool of it, and then a long smear going back the way you came. */
export function stain() {
  const c = document.createElement('canvas'), W = c.width = 640, H = c.height = 1280, x = c.getContext('2d'); let seed = 91; const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646, q = (a, b) => a + r() * (b - a);
  const blot = (bx, by, R, a, sx = 1, sy = 1) => { x.beginPath(); const w = [q(0, 6), q(0, 6), q(0, 6), q(0, 6)]; for (let i = 0; i <= 90; i++) { const t = i / 90 * Math.PI * 2, k = R * (1 + 0.16 * Math.sin(t * 2 + w[0]) + 0.10 * Math.sin(t * 5 + w[1]) + 0.05 * Math.sin(t * 11 + w[2]) + 0.03 * Math.sin(t * 23 + w[3])); x.lineTo(bx + Math.cos(t) * k * sx, by + Math.sin(t) * k * sy); } x.fillStyle = `rgba(${a[0]},${a[1]},${a[2]},${a[3]})`; x.fill(); };
  // the canvas runs from the far end of the smear (top) to the pool (bottom)
  const py = H - 330; blot(320, py, 185, [84, 27, 14, 0.60], 1, 1.12); blot(312, py + 12, 160, [58, 15, 9, 0.60], 1, 1.1); blot(330, py - 6, 112, [36, 9, 6, 0.66]); blot(470, py + 150, 52, [78, 25, 13, 0.6]); blot(200, py - 170, 40, [78, 25, 13, 0.5]);
  for (let i = 0; i < 74; i++) { // fibres of the smear, each running out of colour at its own length
    const u = (r() + r()) / 2, x0 = 190 + u * 250, len = q(330, 860) * (0.55 + 0.9 * Math.sin(u * Math.PI)), n = 26, w = q(2, 13), z = q(0, 6); let px = x0, y = py - q(20, 110);
    for (let k = 0; k < n; k++) { const ny = y - len / n, nx = x0 + 34 * Math.sin((py - ny) * 0.0042 + 0.4) + 5 * Math.sin((py - ny) * 0.02 + z), a = 0.30 * (1 - k / n) ** 0.8 * (r() < 0.18 ? 0.15 : 1); x.strokeStyle = `rgba(${q(56, 86) | 0},${q(16, 28) | 0},11,${a})`; x.lineWidth = w * (1 - 0.5 * k / n); x.lineCap = 'round'; x.beginPath(); x.moveTo(px, y); x.lineTo(nx, ny); x.stroke(); px = nx; y = ny; }
  }
  for (let i = 0; i < 60; i++) { const a = q(0, 6.28), d = q(200, 330) * (0.7 + 0.5 * r()); blot(320 + Math.cos(a) * d, py + Math.sin(a) * d * 0.9, q(2, 10) * (r() < 0.1 ? 2 : 1), [72, 22, 12, q(0.3, 0.75)]); }
  // fade towards every edge
  x.globalCompositeOperation = 'destination-in'; let g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.08, '#000'); g.addColorStop(0.92, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.1, '#000'); g.addColorStop(0.96, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
