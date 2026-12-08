const $ = document.getElementById('app');

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[c]));

const ld = (k, d) => {
  try {
    const v = localStorage.getItem(k);
    return v ? JSON.parse(v) : d;
  } catch (e) {
    return d;
  }
};

const sv = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};

const defaultMe = () => ({
  id: Math.random().toString(36).slice(2, 10),
  n: '',
  c: 0,
  avatar: 'luna',
  photo: ''
});

const S = {
  scr: 'splash',
  players: [
    { n: '', c: 0, avatar: 'luna', photo: '' },
    { n: '', c: 1, avatar: 'leo', photo: '' }
  ],
  me: ld('lg_me', defaultMe()),
  cats: ['amour', 'humour', 'couple'],
  lvls: [1, 2],
  rounds: 3,
  custom: ld('lg_custom', []),
  hist: ld('lg_hist', []),
  theme: ld('lg_theme', 'auto'),
  vib: ld('lg_vib', true),
  g: null,
  code: '',
  joinCode: '',
  online: null,
  chat: [],
  unreadChat: 0,
  chatOpen: false,
  editingAvatar: null,
  copied: false,
  toast: '',
  mediaPreview: ''
};

let toastTimer = null;

function showToast(msg) {
  S.toast = msg;
  draw();
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    S.toast = '';
    draw();
  }, 3200);
}

function applyTheme() {
  const r = document.documentElement;
  if (S.theme === 'auto') {
    r.removeAttribute('data-theme');
  } else {
    r.setAttribute('data-theme', S.theme);
  }
}

let spinTimer = null;

const ICON_PATHS = {
  heart: '<path d="M12 21s-7-4.35-9.33-8.36C1.14 9.98 2.4 6.2 5.9 5.28A5.2 5.2 0 0 1 12 7.4a5.2 5.2 0 0 1 6.1-2.12c3.5.92 4.76 4.7 3.23 7.36C19 16.65 12 21 12 21z"/>',
  couple: '<path d="M9.5 18.5S4 15 2.6 11.7C1.6 9.4 2.7 6.8 5.2 6.1c1.7-.5 3.5.2 4.3 1.7.8-1.5 2.6-2.2 4.3-1.7 2.5.7 3.6 3.3 2.6 5.6-1.4 3.3-6.9 6.8-6.9 6.8z"/><path d="M15.5 20s-3.5-2.2-4.6-4.4m5-9.2c1.5-.3 3.1.4 3.9 1.8.9 1.6.5 3.6-.8 5-1.1 1.2-3.5 3-3.5 3"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0"/><line x1="9" y1="9.5" x2="9.01" y2="9.5"/><line x1="15" y1="9.5" x2="15.01" y2="9.5"/>',
  brain: '<path d="M9.5 4a3.5 3.5 0 0 0-3.4 4.3A3.5 3.5 0 0 0 5 14.8 3.5 3.5 0 0 0 8.5 20H12V4H9.5z"/><path d="M14.5 4a3.5 3.5 0 0 1 3.4 4.3 3.5 3.5 0 0 1 1.1 6.5A3.5 3.5 0 0 1 15.5 20H12V4h2.5z"/>',
  flame: '<path d="M12 22c4.4 0 7-3.1 7-7 0-4.2-3-7.6-5.3-10.5-.4-.5-1.2-.2-1.2.4 0 2.1-1.3 3.4-2.5 4.2-.6-1.5-.6-3.1-.1-4.5.2-.6-.5-1.1-1-.7C6 6.2 5 10.2 5 15c0 3.9 2.6 7 7 7z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.2a3.5 3.5 0 0 1 0 6.6"/>',
  message: '<path d="M21 12a8.5 8.5 0 0 1-12.1 7.7L3 21l1.4-5.2A8.5 8.5 0 1 1 21 12z"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',
  star: '<polygon points="12 3 14.9 8.8 21.3 9.7 16.6 14.2 17.7 20.6 12 17.6 6.3 20.6 7.4 14.2 2.7 9.7 9.1 8.8 12 3"/>',
  zap: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9.5" cy="9.5" r="1.2" fill="currentColor"/><circle cx="14.5" cy="9.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="14" r="1.2" fill="currentColor"/><path d="M16.5 13.5c0 1.4-1.1 2.5-2.5 2.5h-.5a1.5 1.5 0 0 0 0 3"/>',
  close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  card: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M12 9l1.2 2.5 2.8.4-2 1.9.5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-1.9 2.8-.4L12 9z"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><line x1="12" y1="3" x2="12" y2="9.8"/><line x1="12" y1="14.2" x2="12" y2="21"/><line x1="4.2" y1="7.5" x2="10.1" y2="10.9"/><line x1="13.9" y1="13.1" x2="19.8" y2="16.5"/><line x1="19.8" y1="7.5" x2="13.9" y2="10.9"/><line x1="10.1" y1="13.1" x2="4.2" y2="16.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5-6 6-3-3-4 4"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><polygon points="22 8 16 12 22 16 22 8"/>',
  mic: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
  trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
};

function ico(name, size = 16) {
  const path = ICON_PATHS[name] || ICON_PATHS.star;
  return `<span class="ico" aria-hidden="true"><svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
}

function brandLogo(celebrate = false) {
  return `
    <div class="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 92 92" fill="none">
        <defs>
          <linearGradient id="aovRose" x1="10" y1="10" x2="72" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ff4b8b"/>
            <stop offset="100%" stop-color="#b5246b"/>
          </linearGradient>
          <linearGradient id="aovPlum" x1="22" y1="14" x2="84" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#7b2cbf"/>
            <stop offset="100%" stop-color="#3c096c"/>
          </linearGradient>
        </defs>
        <g transform="rotate(-10 36 46)">
          <rect x="12" y="16" width="44" height="58" rx="14" fill="url(#aovPlum)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
          <path d="M34 37c-4.5 0-8 3.1-8 7s3.5 7 8 7c1.4 0 2.7-.3 3.9-.9l3.1 1.4-.9-3c1.2-1.2 1.9-2.8 1.9-4.5 0-3.9-3.5-7-8-7z" fill="#fff" opacity="0.92"/>
        </g>
        <g transform="rotate(10 54 46)">
          <rect x="34" y="14" width="44" height="58" rx="14" fill="url(#aovRose)" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
          <polygon points="57 28 46 44 54 44 52 58 64 41 56 41 57 28" fill="#fff"/>
        </g>
        ${celebrate ? '<circle cx="16" cy="20" r="3" fill="#ff9ec4"/><circle cx="78" cy="22" r="3" fill="#ff9ec4"/><circle cx="46" cy="10" r="2.5" fill="#fff"/>' : ''}
      </svg>
    </div>`;
}

const TURN_SLICES = [
  { t: 'a', label: 'ACTION', icon: 'zap', color: '#ff3e83' },
  { t: 'v', label: 'VÉRITÉ', icon: 'message', color: '#6f2dbd' },
  { t: 'a', label: 'ACTION', icon: 'zap', color: '#d9266d' },
  { t: 'v', label: 'VÉRITÉ', icon: 'message', color: '#5a189a' },
  { t: 'a', label: 'ACTION', icon: 'zap', color: '#b5175c' },
  { t: 'v', label: 'VÉRITÉ', icon: 'message', color: '#3c096c' }
];

const REROLL_COLORS = ['#E85D93', '#6b2a6e', '#e67e22', '#16a085', '#2980b9', '#8e44ad'];

function clearSpin() {
  if (spinTimer) {
    clearTimeout(spinTimer);
    spinTimer = null;
  }
}

const go = (s) => {
  clearSpin();
  if (S.g) S.g.spinning = false;
  if (s === 'home' && S.online) {
    disconnectOnline(true);
  }
  S.editingAvatar = null;
  S.scr = s;
  draw();
};

const buzz = () => {
  if (S.vib && navigator.vibrate) {
    try {
      navigator.vibrate(20);
    } catch (e) {}
  }
};

const back = (t) => `<button class="back" onclick="go('${t}')">‹ Retour</button>`;

const av = (p) => renderAvatar(p);

function syncHost() {
  if (S.online && S.online.role === 'host' && NET.roomRef) {
    NET.roomRef.update({
      scr: S.scr === 'game' || S.scr === 'end' ? S.scr : 'online',
      cats: S.cats,
      lvls: S.lvls,
      rounds: S.rounds,
      g: S.g
    });
  }
}

function sendOnlineAction(name, extra = {}) {
  if (S.online && S.online.role === 'guest') {
    if (NET.actionsRef) {
      NET.actionsRef.push({ from: S.me.id, name, ...extra });
    }
    return true;
  }
  return false;
}

function pool(type) {
  const g = S.g;
  const used = g.used || [];
  const all = [...D, ...S.custom.map((c) => ['mine', c.t, 0, c.x])];
  let p = all.filter(
    (c) =>
      c[1] === type &&
      S.cats.includes(c[0]) &&
      (c[2] === 0 || S.lvls.includes(c[2]))
  );
  if (!p.length) {
    p = all.filter((c) => c[1] === type);
  }
  let f = p.filter((c) => !used.includes(c[3]));
  if (!f.length) {
    g.used = used.filter((u) => !p.some((c) => c[3] === u));
    f = p;
  }
  return f;
}

function drawCardFromPool(type, excludeText) {
  const f = pool(type);
  const alt = excludeText ? f.filter((c) => c[3] !== excludeText) : f;
  const list = alt.length ? alt : f;
  return list[Math.floor(Math.random() * list.length)];
}

function buildRerollSlices(excludeText) {
  const picked = [];
  const types = ['a', 'v', 'a', 'v', 'a', 'v'];
  return types.map((t, i) => {
    const f = pool(t).filter((c) => c[3] !== excludeText && !picked.includes(c[3]));
    const fallback = f.length ? f : pool(t);
    const chosen = fallback[Math.floor(Math.random() * fallback.length)];
    picked.push(chosen[3]);
    return {
      t,
      x: chosen[3],
      label: `${t === 'v' ? 'VÉRITÉ' : 'ACTION'} #${i + 1}`,
      icon: t === 'v' ? 'message' : 'zap',
      color: REROLL_COLORS[i % REROLL_COLORS.length]
    };
  });
}

function renderWheel(slices, angle, spinning, btnLabel, onSpinName) {
  const wedges = slices
    .map((sl, i) => {
      const startDeg = i * 60;
      const endDeg = (i + 1) * 60;
      const midDeg = startDeg + 30;
      const r = 142;
      const cx = 150;
      const cy = 150;
      const sr = (startDeg * Math.PI) / 180;
      const er = (endDeg * Math.PI) / 180;
      const x1 = (cx + r * Math.sin(sr)).toFixed(2);
      const y1 = (cy - r * Math.cos(sr)).toFixed(2);
      const x2 = (cx + r * Math.sin(er)).toFixed(2);
      const y2 = (cy - r * Math.cos(er)).toFixed(2);
      const iconPath = ICON_PATHS[sl.icon] || ICON_PATHS.star;
      return `
        <path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z" fill="${sl.color}" stroke="#ffffff" stroke-width="2" />
        <g transform="rotate(${midDeg} ${cx} ${cy})">
          <g transform="translate(139, 36) scale(0.92)" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            ${iconPath}
          </g>
          <text x="${cx}" y="79" class="wheel-label">${esc(sl.label)}</text>
        </g>`;
    })
    .join('');

  const pegs = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const px = (150 + 143 * Math.sin(a)).toFixed(2);
    const py = (150 - 143 * Math.cos(a)).toFixed(2);
    return `<circle cx="${px}" cy="${py}" r="3.2" fill="#ffffff" opacity="0.9"/>`;
  }).join('');

  return `
    <div class="wheel-wrap">
      <div class="wheel-stage">
        <div class="wheel-pointer" aria-hidden="true"></div>
        <svg class="wheel-svg" viewBox="0 0 300 300" role="img" aria-label="Roue de tirage">
          <circle cx="150" cy="150" r="148" fill="#1c0b2b" />
          <g id="wheel-rotor" class="wheel-rotor" style="transform:rotate(${angle}deg)">
            ${wedges}
          </g>
          <circle cx="150" cy="150" r="142" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.5" />
          ${pegs}
          <circle cx="150" cy="150" r="42" fill="var(--card-solid)" stroke="rgba(255,255,255,0.65)" stroke-width="3" />
          <circle cx="150" cy="150" r="11" fill="var(--ac)" />
        </svg>
      </div>
      <button class="btn" id="spin-btn" ${spinning ? 'disabled' : ''} onclick="${onSpinName}()">
        ${spinning ? 'La roue tourne…' : esc(btnLabel)}
      </button>
    </div>`;
}

function runSpin(slices, onDone) {
  if (!S.g || S.g.spinning) return;
  S.g.spinning = true;
  const idx = Math.floor(Math.random() * slices.length);
  const sliceCenter = idx * 60 + 30;
  const jitter = (Math.random() - 0.5) * 30;
  const targetMod = (360 - sliceCenter + jitter + 360) % 360;
  const currentMod = ((S.g.angle % 360) + 360) % 360;
  const delta = ((targetMod - currentMod + 360) % 360) + 360 * 5;
  const nextAngle = S.g.angle + delta;

  const btn = document.getElementById('spin-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'La roue tourne…';
  }
  const applyRot = () => {
    S.g.angle = nextAngle;
    NET.lastWheelAngle = nextAngle;
    const rotor = document.getElementById('wheel-rotor');
    if (rotor) {
      rotor.style.transform = `rotate(${nextAngle}deg)`;
    }
  };
  S.g.spinSeq = (S.g.spinSeq || 0) + 1;
  S.g.angle = nextAngle;
  syncHost();
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => requestAnimationFrame(applyRot));
  } else {
    applyRot();
  }

  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  clearSpin();
  spinTimer = setTimeout(() => {
    spinTimer = null;
    if (!S.g) return;
    S.g.spinning = false;
    buzz();
    onDone(slices[idx]);
  }, reduced ? 200 : 3300);
}

function spinTurn() {
  if (sendOnlineAction('spinTurn')) return;
  runSpin(TURN_SLICES, (slice) => {
    const c = drawCardFromPool(slice.t);
    if (!S.g.used) S.g.used = [];
    S.g.card = { t: slice.t, x: c[3], mandatory: false };
    S.g.used.push(c[3]);
    S.g.phase = 'card';
    syncHost();
    draw();
  });
}

function reportTooHard() {
  if (sendOnlineAction('reportTooHard')) return;
  if (!S.g || S.g.spinning) return;
  S.g.phase = 'vote';
  buzz();
  syncHost();
  draw();
}

function resolveVote(agreed) {
  if (sendOnlineAction('resolveVote', { agreed })) return;
  if (!S.g) return;
  if (agreed) {
    S.g.rerollSlices = buildRerollSlices(S.g.card ? S.g.card.x : '');
    S.g.phase = 'agreed_tab';
    if (S.online) addSystemChat('Accord commun validé ! La roue aléatoire est prête.');
  } else {
    S.g.phase = 'refused';
    if (S.online) addSystemChat('Accord refusé : la carte initiale reste imposée.');
  }
  buzz();
  syncHost();
  draw();
}

function setRerollTab(phase) {
  if (sendOnlineAction('setRerollTab', { phase })) return;
  if (!S.g || S.g.spinning) return;
  S.g.phase = phase;
  syncHost();
  draw();
}

function spinReroll() {
  if (sendOnlineAction('spinReroll')) return;
  if (!S.g || !S.g.rerollSlices) return;
  runSpin(S.g.rerollSlices, (slice) => {
    if (!S.g.used) S.g.used = [];
    S.g.card = { t: slice.t, x: slice.x, mandatory: true };
    S.g.used.push(slice.x);
    S.g.phase = 'mandatory_card';
    syncHost();
    draw();
  });
}

function playerKey(p, idx) {
  return (p && p.id) || String(idx);
}

function getScore(p, idx) {
  const scores = (S.g && S.g.scores) || {};
  return scores[playerKey(p, idx)] || 0;
}

function requestValidation() {
  if (sendOnlineAction('requestValidation')) return;
  if (!S.g || S.g.spinning) return;
  S.g.phase = 'validate';
  buzz();
  syncHost();
  draw();
}

function validateTurn(ok) {
  if (sendOnlineAction('validateTurn', { ok })) return;
  if (!S.g) return;
  if (!S.g.scores || Array.isArray(S.g.scores)) S.g.scores = {};
  const idx = S.g.turn % S.players.length;
  const p = S.players[idx];
  const key = playerKey(p, idx);
  if (ok) {
    S.g.scores[key] = (S.g.scores[key] || 0) + 1;
    if (S.online) addSystemChat(`${p.n} obtient +1 point (validé) !`);
  } else {
    S.g.failed = (S.g.failed || 0) + 1;
    if (S.online) addSystemChat(`${p.n} n’a pas été validé(e) (0 point).`);
  }
  nextTurn(!ok);
}

function getRanking() {
  return S.players
    .map((player, idx) => ({ player, idx, score: getScore(player, idx) }))
    .sort((a, b) => b.score - a.score);
}

function start() {
  clearSpin();
  S.players = S.players.filter((p) => p.n.trim());
  const scores = {};
  S.players.forEach((p, idx) => {
    if (!p.id) p.id = `p_${idx}`;
    scores[p.id] = 0;
  });
  S.g = {
    turn: 0,
    total: S.players.length * S.rounds,
    card: null,
    used: [],
    done: 0,
    skipped: 0,
    failed: 0,
    scores,
    phase: 'spin_turn',
    angle: 0,
    spinSeq: 0,
    spinning: false,
    rerollSlices: null
  };
  NET.lastWheelAngle = 0;
  NET.lastSpinSeq = 0;
  NET.pendingSpinTarget = null;
  if (S.online && S.online.role === 'host') {
    addSystemChat('La partie commence !');
  }
  go('game');
  syncHost();
}

function nextTurn(skip) {
  if (sendOnlineAction('nextTurn')) return;
  clearSpin();
  const g = S.g;
  if (skip) {
    g.skipped++;
  } else {
    g.done++;
  }
  g.turn++;
  g.card = null;
  g.phase = 'spin_turn';
  g.spinning = false;
  g.rerollSlices = null;
  buzz();

  if (g.turn >= g.total) {
    const ranking = getRanking();
    const topScore = ranking[0] ? ranking[0].score : 0;
    const winners = ranking.filter((r) => r.score === topScore).map((r) => r.player.n);
    S.hist.unshift({
      d: new Date().toLocaleDateString('fr-FR'),
      p: S.players.map((p) => p.n),
      t: g.total,
      done: g.done,
      sk: g.skipped,
      winner: topScore > 0 ? winners.join(' & ') : 'Aucun point',
      topScore
    });
    S.hist = S.hist.slice(0, 30);
    sv('lg_hist', S.hist);
    go('end');
  } else {
    draw();
  }
  syncHost();
}

const PRESETS = {
  amis: {
    cats: ['humour', 'amitie', 'defis', 'soi', 'perso'],
    lvls: [1, 2]
  },
  couple: {
    cats: ['amour', 'couple', 'perso', 'audacieux'],
    lvls: [1, 2, 3]
  }
};

function applyPreset(mode) {
  const p = PRESETS[mode];
  if (!p) return;
  S.cats = [...p.cats];
  S.lvls = [...p.lvls];
  draw();
}

function isPresetActive(mode) {
  const p = PRESETS[mode];
  return (
    p &&
    S.cats.length === p.cats.length &&
    p.cats.every((c) => S.cats.includes(c)) &&
    S.lvls.length === p.lvls.length &&
    p.lvls.every((l) => S.lvls.includes(l))
  );
}

function tog(arr, v) {
  const i = S[arr].indexOf(v);
  if (i < 0) {
    S[arr].push(v);
  } else {
    S[arr].splice(i, 1);
  }
  draw();
}

function addP() {
  if (S.players.length < 10) {
    const preset = AVATARS[S.players.length % AVATARS.length].id;
    S.players.push({ n: '', c: S.players.length, avatar: preset, photo: '' });
    draw();
  }
}

function delP(i) {
  S.players.splice(i, 1);
  S.editingAvatar = null;
  draw();
}

function setN(i, v) {
  S.players[i].n = v;
  const b = document.getElementById('go');
  if (b) {
    b.disabled = S.players.filter((p) => p.n.trim()).length < 2;
  }
}

function toggleAvatarPicker(target, idx) {
  if (
    S.editingAvatar &&
    S.editingAvatar.target === target &&
    S.editingAvatar.idx === idx
  ) {
    S.editingAvatar = null;
  } else {
    S.editingAvatar = { target, idx };
  }
  draw();
}

function setMyName(v) {
  S.me.n = v;
  sv('lg_me', S.me);
  syncMyOnlineProfile();
}

function copyCode(asLink = false) {
  if (!S.code) return;
  let text = S.code;
  if (asLink && typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin !== 'null') {
    text = `${window.location.origin}${window.location.pathname}?salle=${S.code}`;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  S.copied = asLink ? 'link' : 'code';
  draw();
  setTimeout(() => {
    S.copied = false;
    draw();
  }, 1800);
}

function renderConfetti() {
  const colors = ['#E85D93', '#FFB6D0', '#6b2a6e', '#e67e22', '#16a085', '#2980b9'];
  const pieces = Array.from({ length: 24 }, (_, i) => {
    const left = ((i * 37) % 96) + 2;
    const delay = ((i % 8) * 0.14).toFixed(2);
    const col = colors[i % colors.length];
    return `<i class="confetti-piece" style="left:${left}%;background:${col};animation-delay:${delay}s"></i>`;
  }).join('');
  return `<div class="confetti-box" aria-hidden="true">${pieces}</div>`;
}

function addC() {
  const x = document.getElementById('cx').value.trim();
  const t = document.getElementById('ct').value;
  if (!x) return;
  S.custom.push({ t, x });
  sv('lg_custom', S.custom);
  draw();
}

function delC(i) {
  S.custom.splice(i, 1);
  sv('lg_custom', S.custom);
  draw();
}

function setTheme(t) {
  S.theme = t;
  sv('lg_theme', t);
  applyTheme();
  draw();
}

function setVib() {
  S.vib = !S.vib;
  sv('lg_vib', S.vib);
  draw();
}

function mkCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  S.code = Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * 32)]).join('');
  draw();
}

const V = {
  splash: () => `
    <div class="hero">
      <div class="hero-card">
        ${brandLogo(false)}
        <div class="logo">ACTION OU VÉRITÉ</div>
        <p class="sub" style="margin-bottom:0">Osez la vérité, relevez le défi.</p>
      </div>
    </div>`,

  home: () => `
    <div class="hero">
      <div class="hero-card">
        ${brandLogo(false)}
        <div class="logo">ACTION OU VÉRITÉ</div>
        <p class="sub">Des soirées inoubliables entre amis ou en couple, en local comme à distance.</p>
        <div class="hero-pills">
          <span class="hero-pill">${ico('wheel', 13)} Roue aléatoire</span>
          <span class="hero-pill">${ico('globe', 13)} Multi-pays</span>
          <span class="hero-pill">${ico('message', 13)} Tchat en direct</span>
        </div>
        <div class="stack">
          <button class="btn" onclick="go('players')">${ico('users', 18)} Jouer en local</button>
          <button class="btn ghost" onclick="go('online')">${ico('globe', 18)} Jouer en ligne</button>
          <div class="home-grid">
            <button class="home-mini" onclick="go('custom')">${ico('sliders', 18)}<span>Mes cartes</span></button>
            <button class="home-mini" onclick="go('hist')">${ico('clock', 18)}<span>Historique</span></button>
            <button class="home-mini" onclick="go('set')">${ico('settings', 18)}<span>Paramètres</span></button>
          </div>
        </div>
      </div>
    </div>`,

  players: () => `
    ${back('home')}
    <h2>Les joueurs</h2>
    <p class="sub">Touchez un avatar pour choisir un personnage ou une photo de votre galerie.</p>
    <div class="stack">
      ${S.players
        .map(
          (p, i) => `
          <div>
            <div class="pl">
              <button class="av-btn" aria-label="Changer l’avatar du joueur ${i + 1}" onclick="toggleAvatarPicker('local',${i})">
                ${av(p)}
                <span class="av-edit-badge">${ico('image', 10)}</span>
              </button>
              <input
                type="text"
                aria-label="Nom du joueur ${i + 1}"
                placeholder="Prénom"
                maxlength="16"
                value="${esc(p.n)}"
                oninput="setN(${i},this.value)"
                style="border:0;padding:6px;background:transparent"
              >
              ${S.players.length > 2 ? `<button class="x" aria-label="Supprimer" onclick="delP(${i})">${ico('close', 18)}</button>` : ''}
            </div>
            ${S.editingAvatar && S.editingAvatar.target === 'local' && S.editingAvatar.idx === i ? renderAvatarPicker('local', i, p) : ''}
          </div>`
        )
        .join('')}
    </div>
    <button class="btn ghost" style="margin:12px 0 20px" onclick="addP()">+ Ajouter un joueur</button>
    <button class="btn" id="go" ${S.players.filter((p) => p.n.trim()).length < 2 ? 'disabled' : ''} onclick="go('config')">Continuer</button>`,

  config: () => `
    ${back(S.online ? 'online' : 'players')}
    <h2>La partie</h2>
    <p class="sub">Choisissez une ambiance ou personnalisez vos catégories.</p>
    <div class="lab">Ambiance rapide</div>
    <div class="chips">
      <button class="chip" aria-pressed="${isPresetActive('amis')}" onclick="applyPreset('amis')">${ico('users', 16)} Entre amis</button>
      <button class="chip" aria-pressed="${isPresetActive('couple')}" onclick="applyPreset('couple')">${ico('couple', 16)} En couple</button>
    </div>
    <div class="lab">Catégories</div>
    <div class="chips">
      ${Object.entries(CATS)
        .map(
          ([k, v]) =>
            `<button class="chip" aria-pressed="${S.cats.includes(k)}" onclick="tog('cats','${k}')">${ico(v[0], 16)} ${v[1]}</button>`
        )
        .join('')}
    </div>
    <div class="lab">Niveaux</div>
    <div class="chips">
      ${LV.map(
        (l, i) =>
          `<button class="chip" aria-pressed="${S.lvls.includes(i + 1)}" onclick="tog('lvls',${i + 1})">Niveau ${i + 1} · ${l}</button>`
      ).join('')}
    </div>
    <div class="lab">Nombre de tours : ${S.rounds}</div>
    <input
      type="range"
      min="1"
      max="10"
      value="${S.rounds}"
      aria-label="Nombre de tours"
      oninput="S.rounds=+this.value;this.previousElementSibling.textContent='Nombre de tours : '+this.value"
      style="width:100%;accent-color:var(--ac)"
    >
    <p class="sub" style="margin-top:18px">La roue décide entre Action et Vérité. Si une carte est trop compliquée, signalez-la : avec l’accord commun, un onglet ouvre la roue aléatoire pour un nouveau défi obligatoire.</p>
    <button class="btn" ${S.cats.length && S.lvls.length ? '' : 'disabled'} onclick="start()">Commencer</button>`,

  game: () => {
    const g = S.g;
    const p = S.players[g.turn % S.players.length];
    const c = g.card;
    const phase = g.phase || 'spin_turn';
    const isMyTurn = !S.online || (p && p.id === S.me.id) || (S.online.role === 'host' && !p.id);
    const isOther = !S.online || (p && p.id !== S.me.id);

    let body = '';

    if (phase === 'spin_turn') {
      body = `
        <p class="sub" style="text-align:center;margin-top:14px">
          ${isMyTurn ? `${esc(p.n)}, faites tourner la roue : le résultat vous sera imposé !` : `C’est au tour de ${esc(p.n)} de tourner la roue…`}
        </p>
        ${renderWheel(TURN_SLICES, g.angle, g.spinning || !isMyTurn, isMyTurn ? 'Tourner la roue' : `En attente de ${p.n}`, 'spinTurn')}`;
    } else if (phase === 'card') {
      body = `
        <div class="gc ${c.t === 'v' ? 'vr' : ''}" aria-live="polite">
          <small>${c.t === 'v' ? 'VÉRITÉ IMPOSÉE' : 'ACTION IMPOSÉE'}</small>
          <p>${esc(c.x)}</p>
        </div>
        ${
          isMyTurn
            ? `<div class="stack">
                <button class="btn" onclick="requestValidation()">J’ai terminé · Demander validation</button>
                <button class="btn ghost" onclick="reportTooHard()">Trop compliqué ? Signaler</button>
              </div>`
            : `<div class="notice">En attente que ${esc(p.n)} réalise sa carte…</div>`
        }`;
    } else if (phase === 'validate') {
      body = `
        <div class="gc muted ${c.t === 'v' ? 'vr' : ''}">
          <small>${c.t === 'v' ? 'VÉRITÉ À VALIDER' : 'ACTION À VALIDER'}</small>
          <p>${esc(c.x)}</p>
        </div>
        <div class="agree-box">
          <h3>Validation du point</h3>
          <p>${esc(p.n)} a terminé. Êtes-vous satisfait(e) de sa prestation ? Si vous validez, ${esc(p.n)} gagne 1 point ; sinon le point est perdu.</p>
          ${
            isOther
              ? `<div class="row">
                  <button class="btn" onclick="validateTurn(true)">${ico('check', 17)} Valider (+1 pt)</button>
                  <button class="btn ghost" onclick="validateTurn(false)">${ico('close', 17)} Non validé (0 pt)</button>
                </div>`
              : `<div class="notice">En attente de la validation des autres joueurs…</div>`
          }
        </div>`;
    } else if (phase === 'vote') {
      body = `
        <div class="gc muted ${c.t === 'v' ? 'vr' : ''}">
          <small>${c.t === 'v' ? 'VÉRITÉ SIGNALÉE' : 'ACTION SIGNALÉE'}</small>
          <p>${esc(c.x)}</p>
        </div>
        <div class="agree-box">
          <h3>Accord commun</h3>
          <p>${esc(p.n)} trouve cela trop compliqué. Acceptez-vous de lui laisser tirer une autre question ou action à la roue ?</p>
          ${
            isOther
              ? `<div class="row">
                  <button class="btn" onclick="resolveVote(true)">Oui, d’accord</button>
                  <button class="btn ghost" onclick="resolveVote(false)">Non, refusé</button>
                </div>`
              : `<div class="notice">En attente de la décision des autres joueurs…</div>`
          }
        </div>`;
    } else if (phase === 'refused') {
      body = `
        <div class="notice">Accord refusé : cette carte reste imposée !</div>
        <div class="gc ${c.t === 'v' ? 'vr' : ''}" aria-live="polite">
          <span class="badge-lock">${ico('lock', 13)} IMPOSÉ</span>
          <small>${c.t === 'v' ? 'VÉRITÉ' : 'ACTION'}</small>
          <p>${esc(c.x)}</p>
        </div>
        ${
          isMyTurn
            ? `<button class="btn" onclick="requestValidation()">J’ai terminé · Demander validation</button>`
            : `<div class="notice">En attente de ${esc(p.n)}…</div>`
        }`;
    } else if (phase === 'agreed_tab' || phase === 'spin_reroll') {
      const onWheelTab = phase === 'spin_reroll';
      body = `
        <div class="notice">${ico('check', 16)} Accord commun validé ! Utilisez l’onglet pour faire apparaître la roue aléatoire.</div>
        <div class="tabs" role="tablist">
          <button class="tab-btn ${!onWheelTab ? 'active' : ''}" ${g.spinning || !isMyTurn ? 'disabled' : ''} onclick="setRerollTab('agreed_tab')">${ico('card', 16)} Carte signalée</button>
          <button class="tab-btn ${onWheelTab ? 'active' : 'pulse'}" ${g.spinning || !isMyTurn ? 'disabled' : ''} onclick="setRerollTab('spin_reroll')">${ico('wheel', 16)} Faire apparaître la roue</button>
        </div>
        ${
          onWheelTab
            ? `
              <p class="sub" style="text-align:center;margin-bottom:4px">Cette roue choisit une autre question ou action au hasard. Le résultat sera obligatoire !</p>
              ${renderWheel(g.rerollSlices, g.angle, g.spinning || !isMyTurn, isMyTurn ? 'Tourner la roue aléatoire' : `En attente de ${p.n}`, 'spinReroll')}`
            : `
              <div class="gc muted ${c.t === 'v' ? 'vr' : ''}">
                <small>${c.t === 'v' ? 'VÉRITÉ SIGNALÉE' : 'ACTION SIGNALÉE'}</small>
                <p>${esc(c.x)}</p>
              </div>
              ${isMyTurn ? `<button class="btn" onclick="setRerollTab('spin_reroll')">${ico('wheel', 18)} Faire apparaître la roue</button>` : ''}`
        }`;
    } else if (phase === 'mandatory_card') {
      body = `
        <div class="gc glow ${c.t === 'v' ? 'vr' : ''}" aria-live="polite">
          <span class="badge-lock">${ico('lock', 13)} OBLIGATOIRE · ROUE ALÉATOIRE</span>
          <small>${c.t === 'v' ? 'VÉRITÉ' : 'ACTION'}</small>
          <p>${esc(c.x)}</p>
        </div>
        ${
          isMyTurn
            ? `<button class="btn" onclick="requestValidation()">J’ai terminé · Demander validation</button>`
            : `<div class="notice">En attente que ${esc(p.n)} réalise cette carte obligatoire…</div>`
        }`;
    }

    const activeIdx = g.turn % S.players.length;
    const scoreboardHtml = `
      <div class="scoreboard" aria-label="Scores en direct">
        ${S.players
          .map(
            (pl, idx) => {
              const pts = getScore(pl, idx);
              return `
            <div class="score-pill ${idx === activeIdx ? 'active' : ''}">
              ${renderAvatar(pl, 'sm')}
              <span>${esc(pl.n)}</span>
              <span class="score-pts">${pts} pt${pts > 1 ? 's' : ''}</span>
            </div>`;
            }
          )
          .join('')}
      </div>`;

    const mainHtml = `
      <div class="online-main">
        <div class="turn">
          ${av(p)}
          <div>
            <b>${esc(p.n)}</b>
            <small>Joueur ${activeIdx + 1} sur ${S.players.length} · Tour ${Math.floor(g.turn / S.players.length) + 1} sur ${S.rounds}</small>
          </div>
        </div>
        <div class="bar" role="progressbar" aria-valuenow="${g.turn}" aria-valuemax="${g.total}">
          <i style="width:${(g.turn / g.total) * 100}%"></i>
        </div>
        ${scoreboardHtml}
        ${body}
        <button class="back" style="margin:22px auto 0" onclick="go('home')">Quitter la partie</button>
      </div>`;

    if (!S.online) return mainHtml;

    return `
      <div class="online-layout with-chat">
        ${mainHtml}
        <div class="desktop-chat">${renderChatPanel(false)}</div>
      </div>
      <button class="btn chat-fab" onclick="toggleChatDrawer(true)">
        ${ico('message', 18)} Tchat
        ${S.unreadChat ? `<span class="chat-badge">${S.unreadChat}</span>` : ''}
      </button>
      ${S.chatOpen ? `<div class="chat-drawer-bg" onclick="if(event.target===this)toggleChatDrawer(false)">${renderChatPanel(true)}</div>` : ''}`;
  },

  end: () => {
    const ranking = getRanking();
    const topScore = ranking[0] ? ranking[0].score : 0;
    const winners = ranking.filter((r) => r.score === topScore);
    const headline =
      topScore === 0
        ? 'Aucun point marqué !'
        : winners.length === 1
          ? `Victoire de ${esc(winners[0].player.n)} !`
          : `Égalité : ${winners.map((w) => esc(w.player.n)).join(' & ')} !`;

    return `
      ${renderConfetti()}
      <div class="hero" style="justify-content:flex-start;padding-top:12px">
        ${brandLogo(true)}
        <h2 style="font-size:clamp(1.9rem,5vw,2.5rem)">${headline}</h2>
        <p class="sub">${S.g.total} tours joués · ${S.g.done} validés · ${S.g.skipped} refusés</p>
        <div class="lab" style="text-align:left">Classement final</div>
        <div class="stack" style="margin-bottom:20px;text-align:left">
          ${ranking
            .map((r, pos) => {
              const isWin = topScore > 0 && r.score === topScore;
              return `
                <div class="podium-row ${isWin ? 'winner' : ''}">
                  <div class="rank-num">${isWin ? ico('trophy', 15) : pos + 1}</div>
                  ${renderAvatar(r.player)}
                  <span style="flex:1;font-weight:700">${esc(r.player.n)}</span>
                  <span class="score-pts">${r.score} pt${r.score > 1 ? 's' : ''}</span>
                </div>`;
            })
            .join('')}
        </div>
        <div class="stack">
          ${!S.online || S.online.role === 'host' ? `<button class="btn" onclick="start()">Rejouer</button>` : `<div class="notice">En attente de l’hôte pour rejouer…</div>`}
          ${S.online ? `<button class="btn ghost" onclick="go('online')">Retour à la salle</button>` : ''}
          <button class="btn ghost" onclick="go('home')">Retour à l’accueil</button>
        </div>
      </div>`;
  },

  online: () => {
    const inRoom = Boolean(S.online);
    const isHost = S.online && S.online.role === 'host';
    const profileBox = `
      <div class="lab">Mon profil en ligne</div>
      <div class="pl" style="margin-bottom:8px">
        <button class="av-btn" aria-label="Choisir mon avatar ou photo" onclick="toggleAvatarPicker('me',0)">
          ${renderAvatar(S.me)}
          <span class="av-edit-badge">${ico('image', 10)}</span>
        </button>
        <input
          id="me-name"
          type="text"
          placeholder="Votre prénom"
          maxlength="16"
          aria-label="Votre prénom"
          value="${esc(S.me.n)}"
          oninput="setMyName(this.value)"
          style="border:0;padding:6px;background:transparent"
        >
      </div>
      ${S.editingAvatar && S.editingAvatar.target === 'me' ? renderAvatarPicker('me', 0, S.me) : ''}`;

    if (!inRoom) {
      const fbReady = isFirebaseConfigured();
      return `
        ${back('home')}
        <h2>Jouer en ligne</h2>
        <p class="sub">Jouez à distance en temps réel via Firebase, partout dans le monde, avec tchat en direct.</p>
        ${profileBox}
        ${NET.statusMsg ? `<div class="notice" style="margin-top:12px">${ico('globe', 16)} ${esc(NET.statusMsg)}</div>` : ''}
        ${
          !fbReady
            ? `<div class="agree-box" style="text-align:left;margin-top:14px">
                <h3>URL Realtime Database requise</h3>
                <p>Votre projet Firebase (<strong>${esc((window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.projectId) || 'action-8ff20')}</strong>) est bien renseigné, il manque uniquement <code>databaseURL</code> dans <strong>firebase-config.js</strong> après activation de <strong>Realtime Database</strong> :</p>
                <input id="fb-cfg-input" type="text" placeholder="https://action-8ff20-default-rtdb.europe-west1.firebasedatabase.app">
                <button class="btn" style="margin-top:10px" onclick="saveQuickFirebaseConfig()">Enregistrer l’URL</button>
              </div>`
            : `<div class="stack" style="margin-top:14px">
                <button class="btn" onclick="hostOnlineRoom()">${ico('globe', 18)} Créer une salle</button>
                <div class="row" style="margin-top:4px">
                  <input
                    id="join-code"
                    type="text"
                    placeholder="Code à 5 caractères"
                    maxlength="5"
                    value="${esc(S.joinCode)}"
                    oninput="S.joinCode=this.value.toUpperCase()"
                    aria-label="Code d’invitation"
                    style="text-transform:uppercase;text-align:center;letter-spacing:0.15em"
                  >
                  <button class="btn ghost" style="width:auto;min-width:125px" onclick="joinOnlineRoom(S.joinCode)">Rejoindre</button>
                </div>
              </div>`
        }
        <div class="hi" style="margin-top:18px">
          <small>Synchronisation temps réel via Firebase Realtime Database — compatible Vercel, Wi-Fi et réseaux 4G/5G internationaux.</small>
        </div>`;
    }

    const mainLobby = `
      <div class="online-main">
        ${back('home')}
        <h2>Salle ${esc(S.online.code)}</h2>
        <p class="sub">${esc(NET.statusMsg || 'Connecté')}</p>
        ${profileBox}
        <div class="gc" style="min-height:0;text-align:center;padding:20px;margin:12px 0">
          <small>Code d’invitation à partager</small>
          <p style="font-size:2.4rem;letter-spacing:0.22em;margin-bottom:12px">${esc(S.online.code)}</p>
          <div class="row" style="justify-content:center;flex-wrap:wrap">
            <button class="btn ghost" style="width:auto;padding:8px 14px;min-height:38px" onclick="copyCode(false)">
              ${ico(S.copied === 'code' ? 'check' : 'copy', 16)} ${S.copied === 'code' ? 'Code copié !' : 'Copier le code'}
            </button>
            <button class="btn ghost" style="width:auto;padding:8px 14px;min-height:38px" onclick="copyCode(true)">
              ${ico(S.copied === 'link' ? 'check' : 'globe', 16)} ${S.copied === 'link' ? 'Lien copié !' : 'Copier le lien'}
            </button>
          </div>
        </div>
        <div class="lab">Joueurs connectés (${S.players.length})</div>
        <div class="stack" style="margin-bottom:16px">
          ${S.players
            .map(
              (pl, idx) => `
              <div class="pl">
                ${renderAvatar(pl)}
                <span class="n">${esc(pl.n)} ${pl.id === S.me.id ? '<small style="color:var(--ac)">(Vous)</small>' : idx === 0 ? '<small style="color:var(--mu)">(Hôte)</small>' : ''}</span>
              </div>`
            )
            .join('')}
        </div>
        <div class="stack">
          <button class="btn ghost mobile-chat-cta" onclick="toggleChatDrawer(true)">
            ${ico('message', 17)} Ouvrir le tchat (Photo, Vidéo, Vocal)
            ${S.unreadChat ? `<span class="chat-badge">${S.unreadChat}</span>` : ''}
          </button>
          ${
            isHost
              ? `
                <button class="btn" ${S.players.length < 2 ? 'disabled' : ''} onclick="start()">Lancer la partie (${S.players.length})</button>
                <button class="btn ghost" onclick="go('config')">Choisir catégories & tours</button>`
              : `<div class="notice">En attente que l’hôte lance la partie… Vous pouvez déjà discuter dans le tchat !</div>`
          }
          <button class="btn ghost" onclick="disconnectOnline()">Quitter la salle</button>
        </div>
      </div>`;

    return `
      <div class="online-layout with-chat">
        ${mainLobby}
        <div class="desktop-chat">${renderChatPanel(false)}</div>
      </div>
      <button class="btn chat-fab" onclick="toggleChatDrawer(true)">
        ${ico('message', 18)} Tchat
        ${S.unreadChat ? `<span class="chat-badge">${S.unreadChat}</span>` : ''}
      </button>
      ${S.chatOpen ? `<div class="chat-drawer-bg" onclick="if(event.target===this)toggleChatDrawer(false)">${renderChatPanel(true)}</div>` : ''}`;
  },

  custom: () => `
    ${back('home')}
    <h2>Mes cartes</h2>
    <p class="sub">Ajoutez vos propres questions et défis.</p>
    <div class="stack">
      <select id="ct" aria-label="Type">
        <option value="v">Vérité</option>
        <option value="a">Action</option>
      </select>
      <textarea id="cx" rows="3" placeholder="Écrivez votre question ou votre défi" maxlength="200"></textarea>
      <button class="btn" onclick="addC()">Ajouter la carte</button>
    </div>
    <div class="lab">Vos cartes (${S.custom.length})</div>
    ${
      S.custom.length
        ? `<div class="stack">
            ${S.custom
              .map(
                (c, i) => `
                <div class="pl">
                  <span class="n"><small style="color:var(--mu)">${c.t === 'v' ? 'Vérité' : 'Action'}</small><br>${esc(c.x)}</span>
                  <button class="x" aria-label="Supprimer" onclick="delC(${i})">${ico('close', 18)}</button>
                </div>`
              )
              .join('')}
          </div>`
        : `<p class="empty">Aucune carte pour l’instant. Activez « Mes cartes » dans la configuration pour les utiliser.</p>`
    }`,

  hist: () => `
    ${back('home')}
    <h2>Historique</h2>
    <p class="sub">Vos dernières parties.</p>
    ${
      S.hist.length
        ? `<div class="stack">
            ${S.hist
              .map(
                (h) => `
                <div class="hi">
                  <b>${esc(h.d)}</b> · ${h.t} tours${h.winner ? ` · ${ico('trophy', 14)} ${esc(h.winner)} (${h.topScore || 0} pt${(h.topScore || 0) > 1 ? 's' : ''})` : ''}<br>
                  <small>${h.p.map(esc).join(', ')} — ${h.done} validés, ${h.sk} non validés</small>
                </div>`
              )
              .join('')}
          </div>`
        : `<p class="empty">Aucune partie jouée. Lancez-en une !</p>`
    }`,

  set: () => `
    ${back('home')}
    <h2>Paramètres</h2>
    <p class="sub">Ajustez l’ambiance.</p>
    <div class="lab">Thème</div>
    <div class="chips">
      ${[
        ['auto', 'Automatique'],
        ['light', 'Clair'],
        ['dark', 'Sombre']
      ]
        .map(
          ([k, l]) =>
            `<button class="chip" aria-pressed="${S.theme === k}" onclick="setTheme('${k}')">${l}</button>`
        )
        .join('')}
    </div>
    <div class="tg">
      <span>Vibrations</span>
      <button class="chip" aria-pressed="${S.vib}" onclick="setVib()">${S.vib ? 'Activées' : 'Désactivées'}</button>
    </div>
    <div class="hi" style="margin-top:20px">
      <small>Vos cartes et votre historique restent sur cet appareil. ACTION OU VÉRITÉ repose sur le consentement et l’accord commun du groupe à chaque tour.</small>
    </div>`
};

function draw() {
  const active = document.activeElement;
  const keepFocusIds = ['chat-input', 'chat-input-drawer', 'me-name', 'join-code'];
  const savedFocus =
    active && keepFocusIds.includes(active.id)
      ? { id: active.id, val: active.value, pos: active.selectionStart }
      : null;

  const wide = Boolean(S.online && (S.scr === 'online' || S.scr === 'game'));
  if ($.classList) $.classList.toggle('wide', wide);

  const pendingTarget = NET.pendingSpinTarget;
  if (pendingTarget != null && S.g) {
    S.g.angle = NET.lastWheelAngle;
  }

  const toastHtml = S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : '';
  const modalHtml = S.mediaPreview
    ? `<div class="media-modal" onclick="S.mediaPreview='';draw()"><img src="${S.mediaPreview}" alt="Aperçu photo"></div>`
    : '';
  $.innerHTML = `<div class="screen-anim">${V[S.scr]()}</div>${toastHtml}${modalHtml}`;

  if (pendingTarget != null && S.g) {
    S.g.angle = pendingTarget;
    NET.pendingSpinTarget = null;
    const applyRemoteRot = () => {
      NET.lastWheelAngle = pendingTarget;
      const rotor = document.getElementById('wheel-rotor');
      if (rotor) rotor.style.transform = `rotate(${pendingTarget}deg)`;
    };
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(applyRemoteRot));
    } else {
      applyRemoteRot();
    }
  }

  for (const cid of ['chat-msgs-desk', 'chat-msgs-drawer']) {
    const box = document.getElementById(cid);
    if (box) box.scrollTop = box.scrollHeight;
  }

  if (savedFocus) {
    const el = document.getElementById(savedFocus.id);
    if (el) {
      el.value = savedFocus.val;
      if (el.focus) el.focus();
      if (typeof el.setSelectionRange === 'function' && savedFocus.pos != null) {
        try {
          el.setSelectionRange(savedFocus.pos, savedFocus.pos);
        } catch (e) {}
      }
    }
  } else {
    window.scrollTo(0, 0);
  }
}

applyTheme();
(() => {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const room = (params.get('salle') || params.get('room') || '').trim().toUpperCase();
    if (/^[A-Z0-9]{5}$/.test(room)) {
      S.joinCode = room;
      S.scr = 'online';
    }
  } catch (e) {}
})();
draw();
setTimeout(() => {
  if (S.scr === 'splash') go('home');
}, 1600);
