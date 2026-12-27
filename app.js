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
      ${ex.replaces ? `<div class="repl">${ex.free ? 'Replaces' : 'Machine version of'}: <b>${esc(ex.replaces)}</b></div>` : ''}
      ${day.kind === 'warmup' ? `<div class="dose one"><div><b>${esc(d.reps)}</b><span>${/\d s\b/.test(d.reps) ? 'time' : 'reps'}</span></div></div>` : `<div class="dose">
        <div><b>${d.sets}</b><span>${day.rounds ? 'rounds' : d.sets === 1 ? 'set' : 'sets'}</span></div>
        <div><b>${esc(d.reps)}</b><span>${/\d s\b/.test(d.reps) ? (day.kind === 'warmup' ? 'time' : 'hold') : 'reps'}</span></div>
        <div><b>${esc(d.rest === 'circuit' ? 'next move' : d.rest)}</b><span>${d.rest === 'circuit' ? 'then' : 'rest'}</span></div>
      </div>`}
      ${ex.m3d ? `<div class="block v3d" data-m3d="${esc(ex.m3d)}">
        <div class="blabel">Watch it in 3D <span class="sub">swipe sideways to turn</span></div>
        <div class="stage"><div class="hint">Loading 3D…</div></div>
        <div class="ctl"><button type="button" data-act="play">❚❚ Pause</button><button type="button" data-act="speed">🐢 Slow motion</button></div>
        <div class="blabel small">Right form vs. common mistakes</div>
        <div class="forms"></div>
        <div class="flip" hidden><button type="button" data-wrong="1">✗ Show the mistake</button><button type="button" data-wrong="0">✓ Show it done right</button></div>
      </div>` : ex.img ? `<div class="block">
        <div class="blabel">${day.kind !== 'gym' ? 'How it looks' : ex.free ? 'How it looks (free weights)' : ex.imgNote && ex.imgNote.startsWith('Free-weight') ? 'Free-weight version (no machine drawing)' : 'The machine'}</div>
        <div class="real${ex.photo ? ' photo' : ''}">
          <figure${ex.single ? ' class="wide"' : ''}><img src="img/${ex.img}-1.webp" alt="${esc(ex.name)}, ${ex.single ? esc(ex.single) : 'start'}" loading="lazy" width="220" height="220"><figcaption>${ex.single ? esc(ex.single) : 'Start'}</figcaption></figure>
          ${ex.single ? '' : `<figure><img src="img/${ex.img}-2.webp" alt="${esc(ex.name)}, end" loading="lazy" width="220" height="220"><figcaption>End</figcaption></figure>`}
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
      ${ex.setup.length ? `<h4>Set up</h4>
      <ol>${ex.setup.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
      <h4>Do it</h4>
      <ol>${ex.how.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <div class="tip">💡 ${esc(ex.tip)}</div>
      ${ex.alt ? `<div class="alt"><b>${day.kind === 'gym' ? 'Busy or missing?' : 'Other option:'}</b> ${esc(ex.alt)}</div>` : ''}
      ${ex.nolog ? '' : `<div class="log" data-log="${ex.id}">
        <label>Weight <input type="number" inputmode="decimal" min="0" step="0.5" placeholder="kg" value="${saved.kg ?? ''}"> kg</label>
        <div class="sets">${setBtns}</div>
      </div>`}
    </article>`;
  }

  function dayView(day) {
    document.documentElement.style.setProperty('--accent', day.color);
    const total = day.exercises.reduce((n, e) => n + dose(e).sets, 0);
    const ph = getPhase();
    const gym = day.kind === 'gym';
    const chips = gym
      ? `<span class="chip">${day.exercises.length} machines</span><span class="chip">${total} sets</span><span class="chip">≈ 50–60 min</span>`
      : `<span class="chip">${day.exercises.length} ${day.unit || 'moves'}</span>${day.rounds ? '<span class="chip">3 rounds</span>' : ''}<span class="chip">${esc(day.time || '')}</span>`;
    return `
    <section class="dayhead" style="background:${day.color}">
      <small>${esc(day.when)}</small>
      <h2>${esc(day.name)}${gym ? ' day' : ''}</h2>
      <p>${esc(day.focus)}</p>
      <div class="meta">${chips}</div>
      ${gym ? `<div class="phase-toggle" role="group" aria-label="Training phase">
        <button type="button" data-phase="moderate" class="${ph === 'moderate' ? 'on' : ''}">Moderate · 8–12 reps</button>
        <button type="button" data-phase="heavy" class="${ph === 'heavy' ? 'on' : ''}">Heavy · 4–8 reps</button>
      </div>` : ''}
    </section>
    ${day.warmup ? `<div class="card step"><div class="ic">🔥</div><p><b>Warm-up</b>${esc(day.warmup)} <a href="#warmup">Open warm-up</a></p></div>` : ''}
    ${day.intro ? `<div class="card step"><div class="ic">📋</div><p><b>How to do it</b>${esc(day.intro)}</p></div>` : ''}
    ${day.exercises.map((e, i) => exCard(e, i, day)).join('')}
    ${day.finisher ? `<div class="card step"><div class="ic">${day.kind === 'warmup' ? '✅' : '🚶'}</div><p><b>${day.kind === 'warmup' ? 'Then' : 'Finish'}</b>${esc(day.finisher)}</p></div>` : ''}
    ${day.exercises.some((e) => !e.nolog) ? `<button class="reset" type="button" data-reset="${day.id}">Clear today’s ticks (keeps weights)</button>` : ''}
    <p class="foot">3D models and moves: <a href="https://github.com/cihataykas/talktofit-3d-exercises">TalktoFit 3D Exercises</a> (MIT); gym machines in 3D: <a href="https://github.com/devteamdrew/gym3d">gym3d</a> (MIT). Drawings: <a href="https://github.com/everkinetic/data">Everkinetic</a>, CC BY-SA 4.0. Warm-up photos: <a href="https://github.com/yuhonas/free-exercise-db">Free Exercise DB</a> (public domain). Muscle maps: original. General information, not medical advice.</p>`;
  }

  const tabs = document.getElementById('tabs');
  tabs.innerHTML = plan.days.map((d) => `<a href="#${d.id}" data-tab="${d.id}">${esc(d.tab || d.name)}</a>`).join('') + '<a href="#guide" data-tab="guide">Guide</a>';

  function route() {
    let tab = (location.hash || '').slice(1) || localStorage.getItem('gym:lastTab') || 'push';
    const day = plan.days.find((d) => d.id === tab);
    if (!day && tab !== 'guide') tab = 'push';
    try { localStorage.setItem('gym:lastTab', tab); } catch (e) {}
    document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === tab));
    const on = tabs.querySelector('a.on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (tab === 'guide') {
      document.documentElement.style.setProperty('--accent', '#0f172a');
      app.innerHTML = document.getElementById('guide-tpl').innerHTML;
    } else {
      app.innerHTML = dayView(plan.days.find((d) => d.id === tab));
    }
    window.dispatchEvent(new Event('gym:render'));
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
