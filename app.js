(function () {
  const plan = window.GYM_PLAN;
  const F = window.GymFigures;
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
      <div class="frames" data-ex="${ex.id}">
        <div class="frame"><span class="lbl">Start</span>${F.svg(ex.id, 0, ex.name + ', start position')}</div>
        <div class="frame"><span class="lbl">End</span>${F.svg(ex.id, 1, ex.name + ', end position')}</div>
      </div>
      <button class="play" type="button" data-play="${ex.id}">▶ Show the movement</button>
      <p class="legend"><i></i>Orange = the part of the machine that moves</p>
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
    <button class="reset" type="button" data-reset="${day.id}">Clear today’s ticks (keeps weights)</button>`;
  }

  // animation of one exercise in place of its two frames
  const anims = new Map();
  function toggleAnim(id, btn) {
    const box = app.querySelector(`.frames[data-ex="${id}"]`);
    if (anims.has(id)) {
      cancelAnimationFrame(anims.get(id)); anims.delete(id);
      box.innerHTML = `<div class="frame"><span class="lbl">Start</span>${F.svg(id, 0, 'start')}</div><div class="frame"><span class="lbl">End</span>${F.svg(id, 1, 'end')}</div>`;
      btn.textContent = '▶ Show the movement';
      return;
    }
    box.innerHTML = `<div class="frame anim"><span class="lbl">Moving</span>${F.svg(id, 0, 'movement')}</div>`;
    const svg = box.querySelector('svg');
    btn.textContent = '■ Show start and end';
    const t0 = performance.now();
    const step = (now) => {
      // 1 s lift, 0.5 s hold, 2.5 s lower, 0.5 s hold (matches the tempo advice)
      const c = ((now - t0) / 1000) % 4.5;
      let t = c < 1 ? c : c < 1.5 ? 1 : c < 4 ? 1 - (c - 1.5) / 2.5 : 0;
      t = t * t * (3 - 2 * t);
      svg.innerHTML = F.render(id, t);
      anims.set(id, requestAnimationFrame(step));
    };
    anims.set(id, requestAnimationFrame(step));
  }

  function route() {
    anims.forEach((r) => cancelAnimationFrame(r)); anims.clear();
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
    }
    window.scrollTo(0, 0);
  }

  app.addEventListener('click', (e) => {
    const play = e.target.closest('[data-play]');
    if (play) return toggleAnim(play.dataset.play, play);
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
