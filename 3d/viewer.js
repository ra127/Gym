/* Puts a live 3D model of each exercise into its card.
   The player and the motion data come from TalktoFit 3D Exercises (MIT):
   https://github.com/cihataykas/talktofit-3d-exercises
   Phones allow only a few 3D views at once, so a view is made when its card
   comes near the screen and thrown away when it scrolls far off. */
import { ExercisePlayer } from './player.js';

const DATA = '3d/data';
const live = new Map(); // block -> { player }
let catalog = null;
const getCatalog = () => (catalog ||= fetch(`${DATA}/catalog.json`).then((r) => r.json()));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function webgl() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; }
}

async function start(block) {
  if (live.has(block)) return;
  const entry = { player: null };
  live.set(block, entry);
  const id = block.dataset.m3d;
  const stage = block.querySelector('.stage');
  const note = block.querySelector('.hint');
  const canvas = document.createElement('canvas');
  stage.prepend(canvas);
  // One clear red for working muscles on every tab (the tab colours are too pale on the grey body).
  const player = new ExercisePlayer(canvas, { data: DATA, accent: '#ff5a4e' });
  entry.player = player;
  // Up and down swipes scroll the page; sideways swipes turn the body.
  canvas.style.touchAction = 'pan-y';
  try {
    const ex = (await getCatalog())[id];
    if (!live.has(block)) return;
    await player.load(id, 'male', ex.muscles.map((m) => m.share));
    if (!live.has(block)) return;
    player.speed = +(block.dataset.speed || 1);
    if (block.dataset.paused === '1') player.pause();
    note.hidden = true;
    entry.ex = ex;
    if (!block.querySelector('.forms').childElementCount) buildForms(block, ex);
    applyForm(block);
  } catch (err) {
    note.textContent = '3D view could not load. Pull down to refresh.';
    note.hidden = false;
  }
}

function stop(block) {
  const entry = live.get(block);
  if (!entry) return;
  live.delete(block);
  entry.player && entry.player.dispose();
  const canvas = block.querySelector('canvas');
  if (canvas) canvas.remove();
  const note = block.querySelector('.hint');
  note.textContent = 'Loading 3D…';
  note.hidden = false;
}

function buildForms(block, ex) {
  block.querySelector('.forms').innerHTML =
    `<button type="button" data-mis="" class="on good">✓ Correct form</button>` +
    ex.mistakes.map((m, i) => `<button type="button" data-mis="${i}">✗ ${esc(m.label)}</button>`).join('');
}

// Shows the form picked in the card: correct, or one mistake (wrong, or right at the same spot).
function applyForm(block) {
  const entry = live.get(block);
  if (!entry || !entry.ex) return;
  const i = block.dataset.mis;
  const m = i ? entry.ex.mistakes[+i] : null;
  entry.player.compare(m ? { id: m.id, region: m.region } : null, block.dataset.wrong !== '0');
  const flip = block.querySelector('.flip');
  flip.hidden = !m;
  flip.querySelectorAll('button').forEach((b) => b.classList.toggle('on', (b.dataset.wrong === '1') === (block.dataset.wrong !== '0')));
}

const seen = new IntersectionObserver((items) => {
  for (const it of items) (it.isIntersecting ? start : stop)(it.target);
}, { rootMargin: '250px 0px' });

function attach() {
  for (const b of [...live.keys()]) if (!b.isConnected) { stop(b); seen.unobserve(b); }
  const blocks = document.querySelectorAll('.v3d[data-m3d]');
  if (!blocks.length) return;
  if (!webgl()) {
    blocks.forEach((b) => { b.querySelector('.hint').textContent = 'This browser cannot show 3D.'; });
    return;
  }
  blocks.forEach((b) => seen.observe(b));
}

document.addEventListener('click', (e) => {
  const block = e.target.closest('.v3d');
  if (!block) return;
  const entry = live.get(block);
  const mis = e.target.closest('[data-mis]');
  if (mis) {
    block.dataset.mis = mis.dataset.mis;
    block.dataset.wrong = '1';
    block.querySelectorAll('[data-mis]').forEach((b) => b.classList.toggle('on', b === mis));
    applyForm(block);
    return;
  }
  const w = e.target.closest('[data-wrong]');
  if (w) { block.dataset.wrong = w.dataset.wrong; applyForm(block); return; }
  const act = e.target.closest('[data-act]');
  if (!act || !entry) return;
  if (act.dataset.act === 'play') {
    const paused = entry.player.playing;
    paused ? entry.player.pause() : entry.player.play();
    block.dataset.paused = paused ? '1' : '0';
    act.textContent = paused ? '▶ Play' : '❚❚ Pause';
  } else if (act.dataset.act === 'speed') {
    const slow = (block.dataset.speed || '1') === '1';
    block.dataset.speed = slow ? '0.4' : '1';
    entry.player.speed = slow ? 0.4 : 1;
    act.textContent = slow ? 'Normal speed' : '🐢 Slow motion';
  }
});

window.addEventListener('gym:render', attach);
attach();
