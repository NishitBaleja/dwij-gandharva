/* Background music. Starts by itself where the browser allows sound on load; every other
   browser starts it at the visitor's first tap, click or key press anywhere on the page. */
(() => {
const D = window.SITE, M = D.music || {}, btn = document.getElementById('snd'), hint = document.getElementById('hint');
const list = M.file ? [{ src: M.file, title: M.title }] : D.releases.filter(r => r.preview).map(r => ({ src: r.preview, title: r.title }));
const a = new Audio(), VOL = M.volume ?? .55, holds = new Set();
a.preload = 'none'; // let the hero picture load first
let i = 0, want = true, started = false, level = 0, ducked = 0, fails = 0;
try { want = localStorage.getItem('sound') !== 'off'; } catch {}

const load = () => { a.src = list[i].src; a.loop = list.length === 1; };
const ok = () => want && !holds.size && !document.hidden;
const ui = () => {
  const on = want && started;
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', on);
  btn.title = on ? 'Playing ' + (list[i].title || 'music') : 'Music off';
  hint.classList.toggle('show', want && !started);
};
const gestures = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
const play = () => {
  if (!ok()) return;
  a.play().then(() => { started = true; ui(); }).catch(() => ui());
};
const first = e => { if (!started && !e.target.closest?.('#snd')) play(); };

window.BG = {
  hold: k => holds.add(k),
  release: k => { if (holds.delete(k) && started) play(); },
  duck: () => { ducked = performance.now() + 2500; }
};
if (!list.length) { btn.hidden = hint.hidden = true; return; }

// volume glides: in at the start, out before a clip ends, down while a drum is struck
setInterval(() => {
  if (a.paused) return;
  let to = !ok() ? 0 : performance.now() < ducked ? VOL * .2 : VOL;
  if (!a.loop && a.duration - a.currentTime < 2) to = 0;
  level += (to - level) * .12;
  if (to === 0 && level < .02) level = 0;
  a.volume = Math.min(1, Math.max(0, level));
  if (!ok() && level === 0) a.pause();
}, 50);

a.addEventListener('ended', () => { i = (i + 1) % list.length; level = 0; load(); play(); ui(); });
a.addEventListener('error', () => {
  if (++fails < list.length) { i = (i + 1) % list.length; load(); if (started) play(); }
  else btn.hidden = hint.hidden = true;
});
document.addEventListener('visibilitychange', () => { if (document.hidden) a.pause(); else if (started) play(); });
btn.onclick = () => {
  want = started ? !want : true;
  try { localStorage.setItem('sound', want ? 'on' : 'off'); } catch {}
  if (want) play();
  ui();
};
gestures.forEach(g => addEventListener(g, first, true));
a.volume = 0; load(); ui(); play();
})();
