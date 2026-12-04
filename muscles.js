/* Original front/back muscle map, drawn for this site.
   Paths are drawn for the right half (x >= 60) and mirrored. */
(function () {
  const FRONT = {
    traps: 'M64,42 L76,47 L63,49 Z',
    chest: 'M61,52 L77,50 Q83,58 79,70 Q70,77 61,73 Z',
    frontDelt: 'M77,48 Q84,48 85,52 Q84,62 80,70 Q80,58 77,50 Z',
    sideDelt: 'M85,51 Q90,55 89,64 L82,70 Q86,62 85,51 Z',
    biceps: 'M80,74 Q87,72 90,81 Q91,93 87,101 Q82,96 81,86 Z',
    forearms: 'M85,106 Q93,105 95,120 Q94,134 92,143 L88,143 Q86,125 85,106 Z',
    abs: 'M61,77 L70,77 Q72,99 70,124 Q66,130 61,131 Z',
    obliques: 'M72,78 L78,81 Q78,100 76,118 L71,124 Q73,98 72,78 Z',
    quads: 'M66,140 Q80,137 81,160 Q80,182 75,193 Q68,193 66,181 Q63,160 66,140 Z',
    adductors: 'M61,146 L65,142 Q63,160 65,178 Q62,168 61,150 Z',
    calves: 'M71,201 Q78,203 78,214 Q76,230 72,240 L68,240 Q67,220 71,201 Z'
  };
  const BACK = {
    traps: 'M60,37 L66,41 L80,49 L71,55 L62,62 L60,62 Z',
    midBack: 'M60,63 L62,63 L71,56 L73,61 L66,75 L60,85 Z',
    rearDelt: 'M79,49 Q88,51 89,62 Q86,69 82,67 Q81,58 79,49 Z',
    lats: 'M67,74 L74,62 Q80,66 80,72 Q80,86 76,104 Q69,110 62,113 Q63,92 67,74 Z',
    triceps: 'M80,72 Q88,70 91,82 Q91,94 88,102 Q83,96 81,84 Z',
    forearms: 'M85,106 Q93,105 95,120 Q94,134 92,143 L88,143 Q86,125 85,106 Z',
    lowerBack: 'M60,93 L66,92 Q67,112 66,128 L60,130 Z',
    glutes: 'M61,132 Q76,128 81,140 Q82,154 74,159 Q65,159 61,155 Z',
    hamstrings: 'M63,161 Q78,159 80,171 Q78,187 74,195 Q67,195 65,185 Q62,171 63,161 Z',
    calves: 'M66,199 Q78,199 79,211 Q78,225 72,232 Q67,228 66,215 Z'
  };
  const SIL = 'M60,44 L77,47 Q88,50 90,60 L93,82 L95,104 L97,130 L96,146 L98,160 L90,161 L89,147 L86,122 L84,106 L80,80 L78,74 L78,92 L76,118 L80,135 L82,170 L78,196 L79,216 L73,245 L77,253 L64,253 L65,244 L64,216 L64,196 L62,166 L60,146 Z';
  const NAMES = {
    chest: 'Chest', frontDelt: 'Front shoulders', sideDelt: 'Side shoulders', rearDelt: 'Rear shoulders',
    biceps: 'Biceps', triceps: 'Triceps', forearms: 'Forearms', abs: 'Abs', obliques: 'Obliques',
    quads: 'Quads (front thigh)', adductors: 'Inner thighs', hamstrings: 'Hamstrings', glutes: 'Glutes',
    calves: 'Calves', lats: 'Lats', traps: 'Traps', midBack: 'Mid back', lowerBack: 'Lower back'
  };
  const COL = { p: '#dc2626', s: '#fb923c', n: '#d6dbe3' };

  function body(map, primary, secondary, label) {
    const fill = (k) => primary.includes(k) ? COL.p : secondary.includes(k) ? COL.s : COL.n;
    let half = '';
    for (const [k, d] of Object.entries(map)) half += `<path d="${d}" fill="${fill(k)}" stroke="#fff" stroke-width="0.8" stroke-linejoin="round"/>`;
    const sil = `<path d="${SIL}" fill="#eef1f5"/>`;
    const both = (inner) => `<g>${inner}</g><g transform="translate(120,0) scale(-1,1)">${inner}</g>`;
    return `<svg viewBox="0 0 120 262" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      ${both(sil)}<circle cx="60" cy="22" r="13" fill="#eef1f5"/><rect x="54" y="32" width="12" height="13" rx="3" fill="#eef1f5"/>
      ${both(half)}
      ${map === FRONT ? '<path d="M61,90 H70 M61,103 H71 M61,116 H70" stroke="#fff" stroke-width="0.8"/>' : ''}
      <text x="60" y="261" text-anchor="middle" font-size="9" fill="#64748b" font-family="-apple-system,sans-serif">${label}</text></svg>`;
  }

  function map(primary, secondary) {
    return `<div class="mmap">${body(FRONT, primary, secondary, 'Front')}${body(BACK, primary, secondary, 'Back')}</div>`;
  }
  window.GymMuscles = { map, NAMES, COL };
})();
