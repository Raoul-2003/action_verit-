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

const DEFAULT_NAMES = ['Luna', 'Léo', 'Maya', 'Noah', 'Chloé', 'Adam', 'Zoé', 'Max', 'Inès', 'Tom'];

const defaultMe = () => ({
  id: Math.random().toString(36).slice(2, 10),
  n: 'Luna',
  c: 0,
  avatar: 'luna',
  photo: ''
});

function makeDefaultPlayer(idx) {
  const preset = ['luna', 'leo', 'maya', 'noah', 'chloe', 'adam', 'zoe', 'max'][idx % 8];
  return {
    n: DEFAULT_NAMES[idx] || `Joueur ${idx + 1}`,
    c: idx,
    avatar: preset,
    photo: ''
  };
}

const S = {
  scr: 'home',
  playMode: 'local', // 'local' | 'online'
  players: [0, 1, 2, 3].map(makeDefaultPlayer),
  me: ld('lg_me', defaultMe()),
  cats: ['humour', 'amitie', 'defis', 'soi', 'perso'],
  lvls: [1, 2],
  rounds: 5,
  custom: ld('lg_custom', []),
  hist: ld('lg_hist', []),
  theme: ld('lg_theme', 'light'),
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

function isDarkMode() {
  if (S.theme === 'dark') return true;
  if (S.theme === 'light') return false;
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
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
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10M9 20v-6h6v6"/>',
  users: '<path d="M16 20v-1.5A4.5 4.5 0 0 0 11.5 14h-5A4.5 4.5 0 0 0 2 18.5V20"/><circle cx="9" cy="7" r="4"/><path d="M16 4.3a4 4 0 0 1 0 7.4M22 20v-1.5a4.5 4.5 0 0 0-3.2-4.3"/>',
  heart: '<path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/>',
  spark: '<path d="m12 2 1.6 5.1L19 9l-5.4 1.9L12 16l-1.6-5.1L5 9l5.4-1.9L12 2Z"/><path d="m19 15 .8 2.4L22 18l-2.2.7L19 21l-.8-2.3L16 18l2.2-.6L19 15Z"/>',
  laugh: '<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M8 14c1 3 7 3 8 0"/>',
  chat: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/>',
  bolt: '<path d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z"/>',
  brain: '<path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v1a3 3 0 0 0-1 5.8V16a4 4 0 0 0 4 4h1V5.5a2 2 0 0 0-.5-1Z"/><path d="M14.5 4.5A3.5 3.5 0 0 1 18 8v1a3 3 0 0 1 1 5.8V16a4 4 0 0 1-4 4h-1V5.5a2 2 0 0 1 .5-1ZM7 10h3M14 14h4"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  flame: '<path d="M13.5 2S14 6 10 9c-2.7 2-3 4.5-1.5 6.5 0-2.5 1.5-4 3.5-5.5 0 3 3 3.5 3 6.5 0 1.8-1.3 3.2-3 3.5 4.5.3 8-2.6 8-7 0-5-4-7.5-6.5-11Z"/>',
  cards: '<rect x="5" y="3" width="13" height="18" rx="2" transform="rotate(-8 11.5 12)"/><path d="m13 7 4 3-4 3-4-3 4-3Z"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  moon: '<path d="M20.8 15.3A9 9 0 0 1 8.7 3.2 9 9 0 1 0 20.8 15.3Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.4 3 14.6 0 18M12 3c-3 3.4-3 14.6 0 18"/>',
  device: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17h6"/>',
  close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><line x1="12" y1="3" x2="12" y2="9.8"/><line x1="12" y1="14.2" x2="12" y2="21"/><line x1="4.2" y1="7.5" x2="10.1" y2="10.9"/><line x1="13.9" y1="13.1" x2="19.8" y2="16.5"/><line x1="19.8" y1="7.5" x2="13.9" y2="10.9"/><line x1="10.1" y1="13.1" x2="4.2" y2="16.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5-6 6-3-3-4 4"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><polygon points="22 8 16 12 22 16 22 8"/>',
  mic: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/>'
};

function ico(name, size = 16) {
  const path = ICON_PATHS[name] || ICON_PATHS.spark;
  return `<span class="ico" aria-hidden="true"><svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
}

const TURN_SLICES = [
  { t: 'a', label: 'ACTION', icon: 'bolt', color: '#ff5b73' },
  { t: 'v', label: 'VÉRITÉ', icon: 'chat', color: '#6840d8' },
  { t: 'a', label: 'ACTION', icon: 'bolt', color: '#ee4663' },
  { t: 'v', label: 'VÉRITÉ', icon: 'chat', color: '#5731be' },
  { t: 'a', label: 'ACTION', icon: 'bolt', color: '#ff7c91' },
  { t: 'v', label: 'VÉRITÉ', icon: 'chat', color: '#8160e9' }
];

const REROLL_COLORS = ['#ff5b73', '#6840d8', '#dc6b2c', '#198d78', '#4774d8', '#8154ce'];

function clearSpin() {
  if (spinTimer) {
    clearTimeout(spinTimer);
    spinTimer = null;
  }
}

const go = (s) => {
  clearSpin();
  if (S.g) S.g.spinning = false;
  if (s === 'home' && S.online && S.scr === 'game') {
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

const av = (p, sizeClass = '') => renderAvatar(p, sizeClass);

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

function countCatCards(k) {
  if (k === 'mine') return S.custom.length;
  return D.filter((c) => c[0] === k).length;
}

function countReadyCards() {
  const all = [...D, ...S.custom.map((c) => ['mine', c.t, 0, c.x])];
  return all.filter(
    (c) => S.cats.includes(c[0]) && (c[2] === 0 || S.lvls.includes(c[2]))
  ).length;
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
      icon: t === 'v' ? 'chat' : 'bolt',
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
      const iconPath = ICON_PATHS[sl.icon] || ICON_PATHS.spark;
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
    return `<circle cx="${px}" cy="${py}" r="3.2" fill="#ffffff" opacity="0.92"/>`;
  }).join('');

  return `
    <div class="wheel-wrap">
      <div class="wheel-stage">
        <div class="wheel-pointer" aria-hidden="true"></div>
        <svg class="wheel-svg" viewBox="0 0 300 300" role="img" aria-label="Roue de tirage">
          <circle cx="150" cy="150" r="148" fill="#25212f" />
          <g id="wheel-rotor" class="wheel-rotor" style="transform:rotate(${angle}deg)">
            ${wedges}
          </g>
          <circle cx="150" cy="150" r="142" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.5" />
          ${pegs}
          <circle cx="150" cy="150" r="42" fill="var(--surface-solid)" stroke="rgba(255,255,255,0.75)" stroke-width="3" />
          <circle cx="150" cy="150" r="11" fill="var(--purple)" />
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
  if (S.players.length < 2) {
    showToast('Ajoutez au moins 2 joueurs pour commencer.');
    go('players');
    return;
  }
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

function toggleAllCats() {
  const keys = Object.keys(CATS);
  const allSelected = keys.every((k) => S.cats.includes(k));
  S.cats = allSelected ? ['humour', 'amitie'] : [...keys];
  draw();
}

function setMaxIntensity(maxLvl) {
  S.lvls = Array.from({ length: maxLvl }, (_, i) => i + 1);
  draw();
}

function setPlayerCount(delta) {
  const next = Math.max(2, Math.min(10, S.players.length + delta));
  while (S.players.length < next) {
    S.players.push(makeDefaultPlayer(S.players.length));
  }
  if (S.players.length > next) {
    S.players.splice(next);
  }
  draw();
}

function setRounds(delta) {
  S.rounds = Math.max(1, Math.min(10, S.rounds + delta));
  draw();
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
    S.players.push(makeDefaultPlayer(S.players.length));
    draw();
  }
}

function delP(i) {
  if (S.players.length <= 2) return;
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
  const colors = ['#ff5b73', '#6840d8', '#ffd166', '#50b594', '#8160e9', '#ff7c91'];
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
  showToast('Carte ajoutée à « Mes cartes »');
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

function toggleThemeQuick() {
  setTheme(isDarkMode() ? 'light' : 'dark');
}

function setVib() {
  S.vib = !S.vib;
  sv('lg_vib', S.vib);
  draw();
}

function renderTopbar() {
  const playActive = ['home', 'players', 'online', 'game', 'end'].includes(S.scr);
  return `
    <header class="topbar">
      <button class="logo" onclick="go('home')" aria-label="Accueil Action ou Vérité">
        <span class="logo-mark" aria-hidden="true">
          <span class="logo-card logo-action">A</span>
          <span class="logo-card logo-truth">V</span>
        </span>
        <span class="logo-type">
          <strong>ACTION</strong>
          <span>OU VÉRITÉ</span>
        </span>
      </button>

      <nav class="desktop-nav" aria-label="Navigation principale">
        <button class="nav-link ${playActive ? 'active' : ''}" ${playActive ? 'aria-current="page"' : ''} onclick="go('home')">${ico('home', 16)} Jouer</button>
        <button class="nav-link ${S.scr === 'custom' ? 'active' : ''}" ${S.scr === 'custom' ? 'aria-current="page"' : ''} onclick="go('custom')">${ico('cards', 16)} Mes cartes</button>
        <button class="nav-link ${S.scr === 'hist' ? 'active' : ''}" ${S.scr === 'hist' ? 'aria-current="page"' : ''} onclick="go('hist')">${ico('history', 16)} Historique</button>
      </nav>

      <div class="header-actions">
        <button class="icon-button" onclick="toggleThemeQuick()" aria-label="Changer le thème">
          ${ico(isDarkMode() ? 'sun' : 'moon', 17)}
        </button>
        <button class="icon-button ${S.scr === 'set' ? 'active' : ''}" onclick="go('set')" aria-label="Paramètres">
          ${ico('settings', 17)}
        </button>
        <button class="profile-button" onclick="go('online')" aria-label="Mon profil en ligne">
          ${renderAvatar(S.me, 'sm')}
          <span class="profile-name">${esc(S.me.n.trim() || 'Profil')}</span>
        </button>
      </div>
    </header>`;
}

function renderMobileNav() {
  if (S.scr === 'game') return '';
  const playActive = ['home', 'players', 'online', 'end'].includes(S.scr);
  return `
    <nav class="mobile-nav" aria-label="Navigation mobile">
      <button class="${playActive ? 'active' : ''}" onclick="go('home')">${ico('home', 18)}<span>Jouer</span></button>
      <button class="${S.scr === 'custom' ? 'active' : ''}" onclick="go('custom')">${ico('cards', 18)}<span>Mes cartes</span></button>
      <button class="${S.scr === 'hist' ? 'active' : ''}" onclick="go('hist')">${ico('history', 18)}<span>Historique</span></button>
      <button class="${S.scr === 'set' ? 'active' : ''}" onclick="go('set')">${ico('settings', 18)}<span>Réglages</span></button>
    </nav>`;
}

const V = {
  home: () => {
    const allCats = Object.keys(CATS);
    const allSelected = allCats.every((k) => S.cats.includes(k));
    const maxLvl = Math.max(1, ...(S.lvls.length ? S.lvls : [1]));
    const lvlLabel = LV[maxLvl - 1] || 'Doux';
    const readyCount = countReadyCards();
    const estMinutes = Math.ceil(S.players.length * S.rounds * 1.3);

    return `
      <section class="hero">
        <div class="eyebrow"><span></span>LA SOIRÉE COMMENCE ICI</div>
        <h1>Des questions vraies.<br><em>Des défis mémorables.</em></h1>
        <p>Choisis ton ambiance, rassemble tes proches et laisse la roue décider du reste.</p>
        <div class="hero-stats">
          <div><strong>${D.length + S.custom.length}</strong><span>cartes</span></div>
          <i></i>
          <div><strong>${allCats.length}</strong><span>catégories</span></div>
          <i></i>
          <div><strong>2–10</strong><span>joueurs</span></div>
        </div>
      </section>

      <section class="setup-grid">
        <div class="panel mode-panel">
          <div class="section-heading">
            <div><span class="step">01</span><h2>Choisis ton ambiance</h2></div>
            <span class="helper">Tu pourras tout personnaliser</span>
          </div>

          <div class="mode-grid">
            <button class="mode-card friends ${isPresetActive('amis') ? 'selected' : ''}" onclick="applyPreset('amis')">
              <span class="selection-check">${ico('check', 12)}</span>
              <span class="mode-icon">${ico('users', 24)}</span>
              <span class="mode-copy">
                <small>POUR RIRE ENSEMBLE</small>
                <strong>Entre amis</strong>
                <span>Drôle, complice et inattendu</span>
              </span>
              ${ico('arrow', 16)}
            </button>

            <button class="mode-card couple ${isPresetActive('couple') ? 'selected' : ''}" onclick="applyPreset('couple')">
              <span class="selection-check">${ico('check', 12)}</span>
              <span class="mode-icon">${ico('heart', 24)}</span>
              <span class="mode-copy">
                <small>POUR SE RAPPROCHER</small>
                <strong>En couple</strong>
                <span>Intime, tendre et audacieux</span>
              </span>
              ${ico('arrow', 16)}
            </button>
          </div>

          <div class="category-header">
            <h3>Catégories <span>${S.cats.length} sélectionnées</span></h3>
            <button onclick="toggleAllCats()">${allSelected ? 'Tout désélectionner' : 'Tout sélectionner'}</button>
          </div>

          <div class="category-grid">
            ${Object.entries(CATS)
              .map(([k, v]) => {
                const active = S.cats.includes(k);
                return `
                  <button class="category-chip ${v[2]} ${active ? 'active' : ''}" onclick="tog('cats','${k}')">
                    <span class="category-icon">${ico(v[0], 14)}</span>
                    <span>${v[1]}</span>
                    <small>${countCatCards(k)}</small>
                  </button>`;
              })
              .join('')}
          </div>
        </div>

        <aside class="panel party-panel">
          <div class="section-heading compact">
            <div><span class="step">02</span><h2>Prépare la partie</h2></div>
          </div>

          <div class="play-location">
            <button class="${S.playMode === 'local' ? 'active' : ''}" onclick="S.playMode='local';draw()">
              ${ico('device', 17)}
              <span>En local<small>Un seul appareil</small></span>
            </button>
            <button class="${S.playMode === 'online' ? 'active' : ''}" onclick="S.playMode='online';draw()">
              ${ico('globe', 17)}
              <span>En ligne<small>Avec un code</small></span>
            </button>
          </div>

          ${
            S.playMode === 'local'
              ? `
                <div class="setting-row">
                  <div><span>Joueurs</span><small>De 2 à 10 personnes</small></div>
                  <div class="stepper">
                    <button aria-label="Retirer un joueur" onclick="setPlayerCount(-1)">${ico('minus', 14)}</button>
                    <strong>${S.players.length}</strong>
                    <button aria-label="Ajouter un joueur" onclick="setPlayerCount(1)">${ico('plus', 14)}</button>
                  </div>
                </div>

                <div class="players-preview">
                  ${S.players
                    .slice(0, 5)
                    .map((p) => `<button class="av-btn" aria-label="Personnaliser les joueurs" onclick="go('players')">${renderAvatar(p)}</button>`)
                    .join('')}
                  ${S.players.length > 5 ? `<button class="more-players" onclick="go('players')">+${S.players.length - 5}</button>` : ''}
                  <button class="add-player" aria-label="Modifier les prénoms et avatars" onclick="go('players')">${ico('plus', 15)}</button>
                </div>`
              : `
                <div class="pl" style="margin-bottom:14px">
                  <button class="av-btn" aria-label="Modifier mon profil" onclick="go('online')">${renderAvatar(S.me)}</button>
                  <span class="n">${esc(S.me.n.trim() || 'Votre profil')}<br><small style="color:var(--muted);font-weight:500">Multijoueur & tchat vidéo/photo/vocal</small></span>
                  <button class="x" aria-label="Ouvrir" onclick="go('online')">${ico('arrow', 16)}</button>
                </div>`
          }

          <div class="setting-row rounds-row">
            <div><span>Tours par joueur</span><small>Environ ${estMinutes} min de jeu</small></div>
            <div class="stepper">
              <button aria-label="Diminuer le nombre de tours" onclick="setRounds(-1)">${ico('minus', 14)}</button>
              <strong>${S.rounds}</strong>
              <button aria-label="Augmenter le nombre de tours" onclick="setRounds(1)">${ico('plus', 14)}</button>
            </div>
          </div>

          <div class="level-block">
            <div class="level-title"><span>Intensité</span><small>${lvlLabel}</small></div>
            <div class="level-scale">
              <button class="${maxLvl >= 1 ? 'filled' : ''}" aria-label="Doux" onclick="setMaxIntensity(1)"></button>
              <button class="${maxLvl >= 2 ? 'filled' : ''}" aria-label="Moyen" onclick="setMaxIntensity(2)"></button>
              <button class="${maxLvl >= 3 ? 'filled' : ''}" aria-label="Audacieux" onclick="setMaxIntensity(3)"></button>
            </div>
            <div class="level-labels"><span>Doux</span><span>Moyen</span><span>Audacieux</span></div>
          </div>

          <div class="party-cta-wrap">
            ${
              S.playMode === 'local'
                ? `<button class="start-button" ${S.cats.length && S.lvls.length ? '' : 'disabled'} onclick="start()">
                    <span>Lancer la partie</span>
                    <span class="start-icon">${ico('arrow', 17)}</span>
                  </button>`
                : `<button class="start-button" onclick="go('online')">
                    <span>${S.online ? `Ouvrir la salle ${esc(S.online.code)}` : 'Créer ou rejoindre une salle'}</span>
                    <span class="start-icon">${ico('arrow', 17)}</span>
                  </button>`
            }
            <p class="ready-note">${ico('spark', 12)} ${readyCount} cartes prêtes à être tirées</p>
          </div>
        </aside>
      </section>`;
  },

  players: () => `
    <div class="sub-page">
      <div class="panel page-panel">
        ${back('home')}
        <h2>Joueurs & Avatars</h2>
        <p class="sub">Touchez un avatar pour choisir un personnage ou importer une photo depuis votre galerie.</p>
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
                  ${S.players.length > 2 ? `<button class="x" aria-label="Supprimer" onclick="delP(${i})">${ico('close', 17)}</button>` : ''}
                </div>
                ${S.editingAvatar && S.editingAvatar.target === 'local' && S.editingAvatar.idx === i ? renderAvatarPicker('local', i, p) : ''}
              </div>`
            )
            .join('')}
        </div>
        <div class="stack" style="margin-top:16px">
          <button class="btn ghost" onclick="addP()">${ico('plus', 16)} Ajouter un joueur</button>
          <button class="btn" id="go" ${S.players.filter((p) => p.n.trim()).length < 2 ? 'disabled' : ''} onclick="start()">Lancer la partie</button>
        </div>
      </div>
    </div>`,

  game: () => {
    const g = S.g;
    const activeIdx = g.turn % S.players.length;
    const p = S.players[activeIdx];
    const c = g.card;
    const phase = g.phase || 'spin_turn';
    const isMyTurn = !S.online || (p && p.id === S.me.id) || (S.online.role === 'host' && !p.id);
    const isOther = !S.online || (p && p.id !== S.me.id);

    let body = '';

    if (phase === 'spin_turn') {
      body = `
        <p class="sub" style="text-align:center;margin-top:8px">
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
          <button class="tab-btn ${!onWheelTab ? 'active' : ''}" ${g.spinning || !isMyTurn ? 'disabled' : ''} onclick="setRerollTab('agreed_tab')">${ico('cards', 16)} Carte signalée</button>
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

    const scoreboardHtml = `
      <div class="scoreboard" aria-label="Scores en direct">
        ${S.players
          .map((pl, idx) => {
            const pts = getScore(pl, idx);
            return `
              <div class="score-pill ${idx === activeIdx ? 'active' : ''}">
                ${renderAvatar(pl, 'sm')}
                <span>${esc(pl.n)}</span>
                <span class="score-pts">${pts} pt${pts > 1 ? 's' : ''}</span>
              </div>`;
          })
          .join('')}
      </div>`;

    const gameCard = `
      <div class="online-main">
        <div class="panel page-panel">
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
          <div style="text-align:center;margin-top:18px">
            <button class="back" style="margin:0" onclick="go('home')">Quitter la partie</button>
          </div>
        </div>
      </div>`;

    if (!S.online) {
      return `<div class="sub-page">${gameCard}</div>`;
    }

    return `
      <div class="sub-page wide">
        <div class="online-layout with-chat">
          ${gameCard}
          <div class="desktop-chat">${renderChatPanel(false)}</div>
        </div>
        <button class="btn chat-fab" onclick="toggleChatDrawer(true)">
          ${ico('chat', 18)} Tchat
          ${S.unreadChat ? `<span class="chat-badge">${S.unreadChat}</span>` : ''}
        </button>
        ${S.chatOpen ? `<div class="chat-drawer-bg" onclick="if(event.target===this)toggleChatDrawer(false)">${renderChatPanel(true)}</div>` : ''}
      </div>`;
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
      <div class="sub-page">
        <div class="panel page-panel" style="text-align:center">
          <h2>${headline}</h2>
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
        <div class="sub-page">
          <div class="panel page-panel">
            ${back('home')}
            <h2>Jouer en ligne</h2>
            <p class="sub">Jouez à distance en temps réel via Firebase avec tchat photo, vidéo et vocal.</p>
            ${profileBox}
            ${NET.statusMsg ? `<div class="notice" style="margin-top:12px">${ico('globe', 16)} ${esc(NET.statusMsg)}</div>` : ''}
            ${
              !fbReady
                ? `<div class="agree-box" style="text-align:left;margin-top:14px">
                    <h3>URL Realtime Database requise</h3>
                    <p>Collez votre <code>databaseURL</code> Firebase :</p>
                    <input id="fb-cfg-input" type="text" placeholder="https://action-8ff20-default-rtdb.firebaseio.com">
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
          </div>
        </div>`;
    }

    const mainLobby = `
      <div class="online-main">
        <div class="panel page-panel">
          ${back('home')}
          <h2>Salle ${esc(S.online.code)}</h2>
          <p class="sub">${esc(NET.statusMsg || 'Connecté')}</p>
          ${profileBox}
          <div class="gc vr" style="min-height:0;text-align:center;padding:20px;margin:14px 0">
            <small>Code d’invitation à partager</small>
            <p style="font-size:2.2rem;letter-spacing:0.22em;margin-bottom:14px">${esc(S.online.code)}</p>
            <div class="row" style="justify-content:center;flex-wrap:wrap">
              <button class="btn ghost" style="width:auto;padding:8px 14px;min-height:38px" onclick="copyCode(false)">
                ${ico(S.copied === 'code' ? 'check' : 'copy', 15)} ${S.copied === 'code' ? 'Code copié !' : 'Copier le code'}
              </button>
              <button class="btn ghost" style="width:auto;padding:8px 14px;min-height:38px" onclick="copyCode(true)">
                ${ico(S.copied === 'link' ? 'check' : 'globe', 15)} ${S.copied === 'link' ? 'Lien copié !' : 'Copier le lien'}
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
                  <span class="n">${esc(pl.n)} ${pl.id === S.me.id ? '<small style="color:var(--purple)">(Vous)</small>' : idx === 0 ? '<small style="color:var(--muted)">(Hôte)</small>' : ''}</span>
                </div>`
              )
              .join('')}
          </div>
          <div class="stack">
            <button class="btn ghost mobile-chat-cta" onclick="toggleChatDrawer(true)">
              ${ico('chat', 16)} Ouvrir le tchat (Photo, Vidéo, Vocal)
              ${S.unreadChat ? `<span class="chat-badge">${S.unreadChat}</span>` : ''}
            </button>
            ${
              isHost
                ? `
                  <button class="btn" ${S.players.length < 2 ? 'disabled' : ''} onclick="start()">Lancer la partie (${S.players.length})</button>
                  <button class="btn ghost" onclick="go('home')">Ajuster catégories & tours</button>`
                : `<div class="notice">En attente que l’hôte lance la partie… Vous pouvez discuter, envoyer photos, vidéos ou vocaux dans le tchat !</div>`
            }
            <button class="btn ghost" onclick="disconnectOnline()">Quitter la salle</button>
          </div>
        </div>
      </div>`;

    return `
      <div class="sub-page wide">
        <div class="online-layout with-chat">
          ${mainLobby}
          <div class="desktop-chat">${renderChatPanel(false)}</div>
        </div>
        <button class="btn chat-fab" onclick="toggleChatDrawer(true)">
          ${ico('chat', 18)} Tchat
          ${S.unreadChat ? `<span class="chat-badge">${S.unreadChat}</span>` : ''}
        </button>
        ${S.chatOpen ? `<div class="chat-drawer-bg" onclick="if(event.target===this)toggleChatDrawer(false)">${renderChatPanel(true)}</div>` : ''}
      </div>`;
  },

  custom: () => `
    <div class="sub-page">
      <div class="panel page-panel">
        ${back('home')}
        <h2>Mes cartes</h2>
        <p class="sub">Ajoutez vos propres questions et défis personnalisés.</p>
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
                      <span class="n"><small style="color:var(--muted)">${c.t === 'v' ? 'Vérité' : 'Action'}</small><br>${esc(c.x)}</span>
                      <button class="x" aria-label="Supprimer" onclick="delC(${i})">${ico('close', 17)}</button>
                    </div>`
                  )
                  .join('')}
              </div>`
            : `<p class="empty">Aucune carte pour l’instant. Activez « Mes cartes » sur l’accueil pour les utiliser.</p>`
        }
      </div>
    </div>`,

  hist: () => `
    <div class="sub-page">
      <div class="panel page-panel">
        ${back('home')}
        <h2>Historique</h2>
        <p class="sub">Vos dernières parties et leurs gagnants.</p>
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
        }
      </div>
    </div>`,

  set: () => `
    <div class="sub-page">
      <div class="panel page-panel">
        ${back('home')}
        <h2>Réglages</h2>
        <p class="sub">Personnalisez l’apparence et les retours.</p>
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
        </div>
      </div>
    </div>`
};

function draw() {
  const active = document.activeElement;
  const keepFocusIds = ['chat-input', 'chat-input-drawer', 'me-name', 'join-code'];
  const savedFocus =
    active && keepFocusIds.includes(active.id)
      ? { id: active.id, val: active.value, pos: active.selectionStart }
      : null;

  const pendingTarget = NET.pendingSpinTarget;
  if (pendingTarget != null && S.g) {
    S.g.angle = NET.lastWheelAngle;
  }

  const toastHtml = S.toast
    ? `<div class="toast" role="status"><span>${ico('check', 15)}</span>${esc(S.toast)}</div>`
    : '';
  const modalHtml = S.mediaPreview
    ? `<div class="media-modal" onclick="S.mediaPreview='';draw()"><img src="${S.mediaPreview}" alt="Aperçu photo"></div>`
    : '';

  $.innerHTML = `
    <div class="app ${isDarkMode() ? 'dark' : ''}">
      <div class="orb orb-one" aria-hidden="true"></div>
      <div class="orb orb-two" aria-hidden="true"></div>
      ${renderTopbar()}
      <main>
        <div class="screen-anim">${V[S.scr]()}</div>
      </main>
      ${renderMobileNav()}
      ${toastHtml}
      ${modalHtml}
    </div>`;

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
      S.playMode = 'online';
      S.scr = 'online';
    }
  } catch (e) {}
})();
draw();
