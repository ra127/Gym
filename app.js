(function () {
  const plan = window.GYM_PLAN;
  const F = window.GymFigures;
  const M = window.GymMuscles;
  const hlOf = (ex) => ({ p: ex.primary, s: ex.secondary });
  const app = document.getElementById('app');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('gym:' + k)) || {}; } catch (e) { return {}; } },
    set(k, v) { try { localStorage.setItem('gym:' + k, JSON.stringify(v)); } catch (e) {} }
  };

  function exCard(ex, i, day) {
    const saved = store.get(ex.id);
    const done = saved.done || [];
    const setBtns = Array.from({ length: ex.sets }, (_, s) =>
      `<button type="button" data-set="${s}" class="${done[s] ? 'done' : ''}" aria-label="Set ${s + 1} done">${s + 1}</button>`).join('');
    return `
    <article class="card ex" id="ex-${ex.id}">
      <h3><span class="num">${i + 1}</span>${esc(ex.name)}</h3>
      <div class="muscles">${esc(ex.muscles)}</div>
      <div class="dose">
        <div><b>${ex.sets}</b><span>sets</span></div>
        <div><b>${esc(ex.reps)}</b><span>reps</span></div>
        <div><b>${esc(ex.rest)}</b><span>rest</span></div>
      </div>
      ${ex.img ? `<div class="block">
        <div class="blabel">The machine</div>
        <div class="real">
          <figure><img src="img/${ex.img}-1.webp" alt="${esc(ex.name)} machine, start" loading="lazy" width="220" height="220"><figcaption>Start</figcaption></figure>
          <figure><img src="img/${ex.img}-2.webp" alt="${esc(ex.name)} machine, end" loading="lazy" width="220" height="220"><figcaption>End</figcaption></figure>
        </div>
        ${ex.imgNote ? `<p class="legend">${esc(ex.imgNote)}</p>` : ''}
      </div>` : ''}
      <div class="block">
        <div class="blabel">Muscles worked</div>
        <div class="mwrap">
          ${M.map(ex.primary, ex.secondary)}
          <ul class="mlist">
            ${ex.primary.map((k) => `<li><i class="p"></i>${esc(M.NAMES[k])}</li>`).join('')}
            ${ex.secondary.map((k) => `<li><i class="s"></i>${esc(M.NAMES[k])}</li>`).join('')}
            <li class="key"><i class="p"></i>main <i class="s"></i>helping</li>
          </ul>
        </div>
      </div>
      <div class="block">
        <div class="blabel">How it moves</div>
        <div class="frame anim" data-anim="${ex.id}">
          <span class="lbl phase">Ready</span>
          ${F.svg(ex.id, 0, ex.name + ' movement', hlOf(ex))}
          <button class="pause" type="button" aria-label="Pause">❚❚</button>
        </div>
        <div class="thumbs">
          <figure>${F.svg(ex.id, 0, ex.name + ', start position', hlOf(ex))}<figcaption>Start</figcaption></figure>
          <figure>${F.svg(ex.id, 1, ex.name + ', end position', hlOf(ex))}<figcaption>End</figcaption></figure>
        </div>
        <p class="legend"><i class="mv"></i>moving part of the machine <i class="p"></i>working muscle</p>
      </div>
      <h4>Set up</h4>
      <ol>${ex.setup.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <h4>Do it</h4>
      <ol>${ex.how.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <div class="tip">💡 ${esc(ex.tip)}</div>
      <div class="alt"><b>Busy or missing?</b> ${esc(ex.alt)}</div>
      <div class="log" data-log="${ex.id}">
        <label>Weight <input type="number" inputmode="decimal" min="0" step="0.5" placeholder="kg" value="${saved.kg ?? ''}"> kg</label>
        <div class="sets">${setBtns}</div>
      </div>
    </article>`;
  }

  function dayView(day) {
    document.documentElement.style.setProperty('--accent', day.color);
    const total = day.exercises.reduce((n, e) => n + e.sets, 0);
    return `
    <section class="dayhead" style="background:${day.color}">
      <small>${esc(day.when)}</small>
      <h2>${esc(day.name)} day</h2>
      <p>${esc(day.focus)}</p>
      <div class="meta"><span class="chip">${day.exercises.length} machines</span><span class="chip">${total} sets</span><span class="chip">≈ 50–60 min</span></div>
    </section>
    <div class="card step"><div class="ic">🔥</div><p><b>Warm-up</b>${esc(day.warmup)}</p></div>
    ${day.exercises.map((e, i) => exCard(e, i, day)).join('')}
    <div class="card step"><div class="ic">🚶</div><p><b>Finish</b>${esc(day.finisher)}</p></div>
    <button class="reset" type="button" data-reset="${day.id}">Clear today’s ticks (keeps weights)</button>
    <p class="foot">Machine drawings: <a href="https://github.com/everkinetic/data">Everkinetic</a>, CC BY-SA 4.0. Muscle maps and animations: original. General information, not medical advice.</p>`;
  }

  // GIF-style looping animation for every exercise card that is on screen
  const visible = new Set();
  const paused = new Set();
  let raf = 0;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
    if (visible.size && !raf) raf = requestAnimationFrame(tick);
  }, { rootMargin: '80px' }) : null;
  function phaseAt(c) {
    // 1 s lift, 0.6 s squeeze, 2.5 s lower, 0.6 s pause (the tempo in the guide)
    if (c < 1) return [c, 'Lift · 1 s'];
    if (c < 1.6) return [1, 'Squeeze'];
    if (c < 4.1) return [1 - (c - 1.6) / 2.5, 'Lower slowly · 2–3 s'];
    return [0, 'Pause'];
  }
  function tick(now) {
    raf = 0;
    if (!visible.size) return;
    const c = (now / 1000) % 4.7;
    const [lin, label] = phaseAt(c);
    const t = lin * lin * (3 - 2 * lin);
    visible.forEach((el) => {
      if (paused.has(el)) return;
      const ex = byId[el.dataset.anim];
      el.querySelector('svg').innerHTML = F.render(ex.id, t, hlOf(ex));
      const ph = el.querySelector('.phase');
      if (ph.textContent !== label) ph.textContent = label;
    });
    raf = requestAnimationFrame(tick);
  }
  const byId = {};
  plan.days.forEach((d) => d.exercises.forEach((e) => { byId[e.id] = e; }));
  function startAnims() {
    if (reduce || !io) return;
    app.querySelectorAll('[data-anim]').forEach((el) => io.observe(el));
  }

  function route() {
    if (io) io.disconnect();
    visible.clear(); paused.clear();
    let tab = (location.hash || '').slice(1) || localStorage.getItem('gym:lastTab') || 'push';
    const day = plan.days.find((d) => d.id === tab);
    if (!day && tab !== 'guide') tab = 'push';
    try { localStorage.setItem('gym:lastTab', tab); } catch (e) {}
    document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === tab));
    if (tab === 'guide') {
      document.documentElement.style.setProperty('--accent', '#0f172a');
      app.innerHTML = document.getElementById('guide-tpl').innerHTML;
    } else {
      app.innerHTML = dayView(plan.days.find((d) => d.id === tab));
      startAnims();
    }
    window.scrollTo(0, 0);
  }

  app.addEventListener('click', (e) => {
    const pz = e.target.closest('.pause');
    if (pz) {
      const el = pz.closest('[data-anim]');
      if (paused.has(el)) { paused.delete(el); pz.textContent = '❚❚'; pz.setAttribute('aria-label', 'Pause'); }
      else { paused.add(el); pz.textContent = '▶'; pz.setAttribute('aria-label', 'Play'); }
      return;
    }
    const setBtn = e.target.closest('.sets button');
    if (setBtn) {
      const id = setBtn.closest('[data-log]').dataset.log;
      const v = store.get(id); v.done = v.done || [];
      const s = +setBtn.dataset.set; v.done[s] = !v.done[s];
      setBtn.classList.toggle('done', v.done[s]);
      store.set(id, v);
      return;
    }
    const reset = e.target.closest('[data-reset]');
    if (reset) {
      const day = plan.days.find((d) => d.id === reset.dataset.reset);
      day.exercises.forEach((ex) => { const v = store.get(ex.id); v.done = []; store.set(ex.id, v); });
      app.querySelectorAll('.sets button').forEach((b) => b.classList.remove('done'));
    }
  });
  app.addEventListener('change', (e) => {
    if (e.target.matches('.log input')) {
      const id = e.target.closest('[data-log]').dataset.log;
      const v = store.get(id); v.kg = e.target.value; store.set(id, v);
    }
  });

  window.addEventListener('hashchange', route);
  route();
})();
