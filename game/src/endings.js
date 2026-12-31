// Every way the tape can end, in order, and which of them this player has seen. Numbers are kept between games, so add new ones at the end.
export const ENDINGS = [
  { id: 'cage', name: 'The Cage', text: 'The camera was found at the foot of the shaft. The cage was empty.' },
  { id: 'battery', name: 'Flat Battery', text: 'The camera was found in the dark, its battery empty. Something had carried it.' },
  { id: 'dark', name: 'Lights Out', text: 'The camera was found in the dark. Its light still worked.' },
  { id: 'reading', name: 'Someone Else’s Phone', text: 'The camera was found beside a phone. The phone belonged to somebody else.' },
  { id: 'water', name: 'Nine Feet of Water', text: 'The camera was found in nine feet of water. The rest of the pit has never been searched.' },
  { id: 'rescued', name: 'Daylight', text: 'The camera came up with its owner. Nobody has gone back down for the others.' },
  { id: 'locked', name: 'Lost Property', text: 'The camera came up with its owner. He also had a phone in his jacket that he had picked up in one of the tunnels. It was dead by the time he got it home, and he had never found the passcode, so he could not say whose it was.\n\nThe man on the rope had asked if he saw anybody else down there. He said no.' },
  { id: 'casey', name: 'Casey', long: true, text: 'The man on the rope was Theo. He had been up on the hillside for two days, calling down every hole he could find, and he thought it was Casey who had answered. The man he pulled up was a stranger with a camera, who had never heard of Casey but had his phone in his jacket.\n\nThey plugged it in on the drive down to Leadville, and it found a signal. One of the messages that went out was to Maya, written at 11:58 the first night: “I love you. I should have just come home.”\n\nCasey has not been found. The county sealed the mine in the spring.' },
  { id: 'noise', name: 'Too Loud', text: 'The camera was found a few feet from something that had fallen over. On the tape you can hear it come down. Then you can hear something answer.' },
];

/** Which ending this was. Only a phone you got into can tell anyone anything. */
export const reached = (ending, phone) => ending.saved ? (!phone.has ? 'rescued' : phone.unlocked ? 'casey' : 'locked') : ending.fell ? 'water' : ending.loud ? 'noise' : ending.reading ? 'reading' : ending.unlit ? 'dark' : ending.dead ? 'battery' : 'cage';

const KEY = 'endings';
let seen = null; // kept here too, for browsers that block storage
export function found() {
  if (!seen) { seen = new Set(); try { for (const id of JSON.parse(localStorage.getItem(KEY)) ?? []) if (ENDINGS.some((e) => e.id === id)) seen.add(id); } catch { /* blocked, or not ours */ } }
  return seen;
}
export function record(id) {
  const s = found(), fresh = !s.has(id); s.add(id); try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch { /* blocked */ }
  return { ...ENDINGS.find((e) => e.id === id), n: ENDINGS.findIndex((e) => e.id === id) + 1, of: ENDINGS.length, fresh, count: s.size };
}
