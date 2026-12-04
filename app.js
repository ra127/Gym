(function () {
  const plan = window.GYM_PLAN;
  const M = window.GymMuscles;
  const app = document.getElementById('app');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('gym:' + k)) || {}; } catch (e) { return {}; } },
    set(k, v) { try { localStorage.setItem('gym:' + k, JSON.stringify(v)); } catch (e) {} }
  };

  const getPhase = () => { try { return localStorage.getItem('gym:phase') || 'moderate'; } catch (e) { return 'moderate'; } };
  const dose = (ex) => (getPhase() === 'heavy' && ex.heavy) ? ex.heavy : ex;
  function exCard(ex, i, day) {
    const d = dose(ex);
    const saved = store.get(ex.id);
    const done = saved.done || [];
    const setBtns = Array.from({ length: d.sets }, (_, s) =>
      `<button type="button" data-set="${s}" class="${done[s] ? 'done' : ''}" aria-label="Set ${s + 1} done">${s + 1}</button>`).join('');
    return `
    <article class="card ex" id="ex-${ex.id}">
      <h3><span class="num">${i + 1}</span>${esc(ex.name)}</h3>
      <div class="muscles">${esc(ex.muscles)}</div>
      ${ex.replaces ? `<div class="repl">Machine version of: <b>${esc(ex.replaces)}</b></div>` : ''}
      <div class="dose">
        <div><b>${d.sets}</b><span>sets</span></div>
        <div><b>${esc(d.reps)}</b><span>reps</span></div>
        <div><b>${esc(d.rest)}</b><span>rest</span></div>
      </div>
      ${ex.img ? `<div class="block">
        <div class="blabel">${ex.imgNote && ex.imgNote.startsWith('Free-weight') ? 'Free-weight version (no machine drawing)' : 'The machine'}</div>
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
    const total = day.exercises.reduce((n, e) => n + dose(e).sets, 0);
    const ph = getPhase();
    return `
    <section class="dayhead" style="background:${day.color}">
      <small>${esc(day.when)}</small>
      <h2>${esc(day.name)} day</h2>
      <p>${esc(day.focus)}</p>
      <div class="meta"><span class="chip">${day.exercises.length} machines</span><span class="chip">${total} sets</span><span class="chip">≈ 50–60 min</span></div>
      <div class="phase-toggle" role="group" aria-label="Training phase">
        <button type="button" data-phase="moderate" class="${ph === 'moderate' ? 'on' : ''}">Moderate · 8–12 reps</button>
        <button type="button" data-phase="heavy" class="${ph === 'heavy' ? 'on' : ''}">Heavy · 4–8 reps</button>
      </div>
    </section>
    <div class="card step"><div class="ic">🔥</div><p><b>Warm-up</b>${esc(day.warmup)}</p></div>
    ${day.exercises.map((e, i) => exCard(e, i, day)).join('')}
    <div class="card step"><div class="ic">🚶</div><p><b>Finish</b>${esc(day.finisher)}</p></div>
    <button class="reset" type="button" data-reset="${day.id}">Clear today’s ticks (keeps weights)</button>
    <p class="foot">Machine drawings: <a href="https://github.com/everkinetic/data">Everkinetic</a>, CC BY-SA 4.0. Muscle maps: original. General information, not medical advice.</p>`;
  }

  function route() {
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
    const setBtn = e.target.closest('.sets button');
    if (setBtn) {
      const id = setBtn.closest('[data-log]').dataset.log;
      const v = store.get(id); v.done = v.done || [];
      const s = +setBtn.dataset.set; v.done[s] = !v.done[s];
      setBtn.classList.toggle('done', v.done[s]);
      store.set(id, v);
      return;
    }
    const phb = e.target.closest('[data-phase]');
    if (phb) {
      try { localStorage.setItem('gym:phase', phb.dataset.phase); } catch (err) {}
      const y = window.scrollY; route(); window.scrollTo(0, y);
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
