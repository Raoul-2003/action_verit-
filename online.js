const AVATARS = [
  {
    id: 'luna',
    label: 'Luna',
    bg: '#E85D93',
    svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="28" r="14" fill="#FFD6C2"/><path d="M16 30c0-11 7-18 16-18s16 7 16 18c-3-6-9-9-16-9s-13 3-16 9z" fill="#3b1d4a"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#fff" opacity=".9"/><circle cx="27" cy="28" r="1.8" fill="#24102F"/><circle cx="37" cy="28" r="1.8" fill="#24102F"/><path d="M28 33c2.5 2 5.5 2 8 0" stroke="#c13c78" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  },
  {
    id: 'leo',
    label: 'Léo',
    bg: '#6b2a6e',
    svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="29" r="13.5" fill="#F2C2A8"/><path d="M18 25c2-9 9-13 15-13 8 0 13 5 13 13-4-4-9-5-14-4-5-1-10 1-14 4z" fill="#24102F"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#FFB6D0"/><circle cx="27" cy="29" r="1.8" fill="#24102F"/><circle cx="37" cy="29" r="1.8" fill="#24102F"/><path d="M28 34c2.5 1.8 5.5 1.8 8 0" stroke="#7a3a2f" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  },
  {
    id: 'maya',
    label: 'Maya',
    bg: '#16a085',
    svg: '<svg viewBox="0 0 64 64"><circle cx="20" cy="20" r="6" fill="#2b1735"/><circle cx="44" cy="20" r="6" fill="#2b1735"/><circle cx="32" cy="29" r="13.5" fill="#C68663"/><path d="M18 27c2-8 7-12 14-12s12 4 14 12c-4-4-9-5-14-5s-10 1-14 5z" fill="#2b1735"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#fff" opacity=".92"/><circle cx="27" cy="29" r="1.8" fill="#24102F"/><circle cx="37" cy="29" r="1.8" fill="#24102F"/><path d="M28 34c2.5 2 5.5 2 8 0" stroke="#6d2d25" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  },
  {
    id: 'noah',
    label: 'Noah',
    bg: '#2980b9',
    svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="29" r="13.5" fill="#F8D2BE"/><path d="M18 26c1-9 7-14 14-14s13 5 14 14c-4-3-9-4-14-4s-10 1-14 4z" fill="#7c4728"/><rect x="22" y="25" width="8" height="6" rx="2" fill="none" stroke="#24102F" stroke-width="1.8"/><rect x="34" y="25" width="8" height="6" rx="2" fill="none" stroke="#24102F" stroke-width="1.8"/><line x1="30" y1="28" x2="34" y2="28" stroke="#24102F" stroke-width="1.8"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#fff" opacity=".9"/><path d="M28 35c2.5 1.6 5.5 1.6 8 0" stroke="#8a4b38" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  },
  {
    id: 'chloe',
    label: 'Chloé',
    bg: '#d35400',
    svg: '<svg viewBox="0 0 64 64"><path d="M15 38c0-15 6-26 17-26s17 11 17 26v6H15v-6z" fill="#b75521"/><circle cx="32" cy="29" r="13" fill="#FFE0CE"/><path d="M19 26c3-6 8-9 13-9s10 3 13 9" fill="#b75521"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#fff" opacity=".92"/><circle cx="27" cy="29" r="1.8" fill="#24102F"/><circle cx="37" cy="29" r="1.8" fill="#24102F"/><path d="M28 34c2.5 2 5.5 2 8 0" stroke="#c13c78" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  },
  {
    id: 'adam',
    label: 'Adam',
    bg: '#8e44ad',
    svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="29" r="13.5" fill="#A96B4B"/><path d="M18 24c2-8 8-12 14-12s12 4 14 12c-4-3-9-4-14-4s-10 1-14 4z" fill="#1d0d26"/><path d="M23 34c2 5 16 5 18 0" fill="none" stroke="#1d0d26" stroke-width="2.2" stroke-linecap="round"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#FFB6D0"/><circle cx="27" cy="28" r="1.8" fill="#1d0d26"/><circle cx="37" cy="28" r="1.8" fill="#1d0d26"/></svg>'
  },
  {
    id: 'zoe',
    label: 'Zoé',
    bg: '#c0392b',
    svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="29" r="13.5" fill="#FAD2BE"/><path d="M17 28c1-11 7-17 15-17s14 6 15 17c-4-4-9-7-15-7s-11 3-15 7z" fill="#24102F"/><path d="M25 14l4-5 3 4 3-4 4 5z" fill="#FFB6D0"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#fff" opacity=".92"/><circle cx="27" cy="29" r="1.8" fill="#24102F"/><circle cx="37" cy="29" r="1.8" fill="#24102F"/><path d="M28 34c2.5 1.8 5.5 1.8 8 0" stroke="#c0392b" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  },
  {
    id: 'max',
    label: 'Max',
    bg: '#5b6abf',
    svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="29" r="13.5" fill="#EAC0A6"/><path d="M18 24c3-7 8-10 14-10s11 3 14 10H18z" fill="#E85D93"/><rect x="18" y="21" width="28" height="4" rx="2" fill="#481B49"/><path d="M18 58c1-10 7-15 14-15s13 5 14 15" fill="#fff" opacity=".9"/><circle cx="27" cy="29" r="1.8" fill="#24102F"/><circle cx="37" cy="29" r="1.8" fill="#24102F"/><path d="M28 34c2.5 1.6 5.5 1.6 8 0" stroke="#7a3a2f" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
  }
];

const AVATAR_MAP = Object.fromEntries(AVATARS.map((a) => [a.id, a]));

function renderAvatar(p, sizeClass = '') {
  const cls = sizeClass ? `av ${sizeClass}` : 'av';
  if (p && p.photo) {
    return `<div class="${cls}"><img src="${p.photo}" alt="${esc(p.n || 'Avatar')}"></div>`;
  }
  if (p && p.avatar && AVATAR_MAP[p.avatar]) {
    const a = AVATAR_MAP[p.avatar];
    return `<div class="${cls}" style="background:${a.bg}">${a.svg}</div>`;
  }
  const color = COL[((p && p.c) || 0) % COL.length];
  const letter = esc(((p && p.n) || '?')[0].toUpperCase());
  return `<div class="${cls}" style="background:${color}">${letter}</div>`;
}

function resizePhotoFile(file, cb) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const size = 144;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      cb(canvas.toDataURL('image/jpeg', 0.78));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function pickGalleryPhoto(target, idx, input) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  resizePhotoFile(file, (dataUrl) => {
    if (target === 'me') {
      S.me.photo = dataUrl;
      S.me.avatar = '';
      sv('lg_me', S.me);
      syncMyOnlineProfile();
    } else if (S.players[idx]) {
      S.players[idx].photo = dataUrl;
      S.players[idx].avatar = '';
    }
    S.editingAvatar = null;
    draw();
  });
}

function selectPresetAvatar(target, idx, avatarId) {
  if (target === 'me') {
    S.me.avatar = avatarId;
    S.me.photo = '';
    sv('lg_me', S.me);
    syncMyOnlineProfile();
  } else if (S.players[idx]) {
    S.players[idx].avatar = avatarId;
    S.players[idx].photo = '';
  }
  S.editingAvatar = null;
  draw();
}

function renderAvatarPicker(target, idx, currentPlayer) {
  return `
    <div class="av-panel">
      <div class="row" style="justify-content:space-between">
        <strong style="font-size:0.92rem">Choisir un avatar ou une photo</strong>
        <button class="x" aria-label="Fermer" onclick="S.editingAvatar=null;draw()">${ico('close', 16)}</button>
      </div>
      <div class="av-grid">
        ${AVATARS.map(
          (a) => `
            <button
              class="av-opt"
              aria-pressed="${!currentPlayer.photo && currentPlayer.avatar === a.id}"
              onclick="selectPresetAvatar('${target}',${idx},'${a.id}')"
            >
              <div class="av sm" style="background:${a.bg}">${a.svg}</div>
              <span class="lbl">${a.label}</span>
            </button>`
        ).join('')}
      </div>
      <label class="btn ghost file-btn">
        ${ico('image', 17)} Importer depuis ma galerie
        <input type="file" accept="image/*" onchange="pickGalleryPhoto('${target}',${idx},this)">
      </label>
    </div>`;
}

// Moteur multijoueur temps réel (Firebase Realtime Database — multi-régions & multi-pays)
const NET = {
  db: null,
  roomRef: null,
  actionsRef: null,
  chatRef: null,
  playerRef: null,
  listeners: [],
  lastSpinSeq: 0,
  lastWheelAngle: 0,
  pendingSpinTarget: null,
  recording: false,
  recSec: 0,
  recorder: null,
  recStream: null,
  recTimer: null,
  status: 'idle', // idle | connecting | ready | error
  statusMsg: ''
};

function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

function nowTime() {
  return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

function getActiveFirebaseConfig() {
  const fileCfg = typeof window !== 'undefined' ? window.FIREBASE_CONFIG : null;
  const saved = ld('lg_fb_cfg', null);
  const merged = { ...(fileCfg || {}), ...(saved || {}) };
  if (merged.apiKey && merged.databaseURL) {
    return merged;
  }
  return null;
}

function isFirebaseConfigured() {
  return Boolean(getActiveFirebaseConfig());
}

function getFirebaseDb() {
  if (typeof firebase === 'undefined') {
    return null;
  }
  const cfg = getActiveFirebaseConfig();
  if (!cfg) {
    return null;
  }
  if (!firebase.apps.length) {
    firebase.initializeApp(cfg);
  }
  return firebase.database();
}

function saveQuickFirebaseConfig() {
  const inp = document.getElementById('fb-cfg-input');
  if (!inp) return;
  const raw = inp.value.trim();
  if (!raw) return;
  try {
    const fileCfg = (typeof window !== 'undefined' ? window.FIREBASE_CONFIG : null) || {};
    if (/^https:\/\/[^\s"']+$/i.test(raw)) {
      const cfg = { ...fileCfg, databaseURL: raw.replace(/\/+$/, '') };
      if (!cfg.apiKey) {
        NET.status = 'error';
        NET.statusMsg = 'apiKey manquant dans firebase-config.js.';
        draw();
        return;
      }
      sv('lg_fb_cfg', cfg);
      NET.status = 'ready';
      NET.statusMsg = 'URL Realtime Database enregistrée !';
      draw();
      return;
    }
    const extract = (key) => {
      const m = raw.match(new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`));
      return m ? m[1] : '';
    };
    const cfg = {
      apiKey: extract('apiKey') || fileCfg.apiKey || '',
      authDomain: extract('authDomain') || fileCfg.authDomain || '',
      databaseURL: extract('databaseURL') || fileCfg.databaseURL || '',
      projectId: extract('projectId') || fileCfg.projectId || '',
      storageBucket: extract('storageBucket') || fileCfg.storageBucket || '',
      messagingSenderId: extract('messagingSenderId') || fileCfg.messagingSenderId || '',
      appId: extract('appId') || fileCfg.appId || ''
    };
    if (!cfg.apiKey || !cfg.databaseURL) {
      NET.status = 'error';
      NET.statusMsg = 'Configuration invalide : vérifiez que apiKey et databaseURL sont présents.';
      draw();
      return;
    }
    sv('lg_fb_cfg', cfg);
    NET.status = 'ready';
    NET.statusMsg = 'Firebase configuré sur cet appareil !';
    draw();
  } catch (e) {
    NET.status = 'error';
    NET.statusMsg = 'Impossible de lire la configuration Firebase.';
    draw();
  }
}

function addFbListener(ref, ev, fn) {
  ref.on(ev, fn);
  NET.listeners.push([ref, ev, fn]);
}

function clearFbListeners() {
  for (const [ref, ev, fn] of NET.listeners) {
    try {
      ref.off(ev, fn);
    } catch (e) {}
  }
  NET.listeners = [];
}

function disconnectOnline(keepScreen = false) {
  clearSpin();
  stopVoiceRecording(false);
  if (S.online && NET.playerRef && S.scr !== 'game') {
    try {
      if (NET.chatRef) {
        NET.chatRef.push({
          id: makeId(),
          sys: true,
          text: `${S.me.n.trim() || 'Un joueur'} a quitté la salle.`,
          time: nowTime()
        });
      }
      NET.playerRef.remove();
    } catch (e) {}
  }
  clearFbListeners();
  NET.db = null;
  NET.roomRef = null;
  NET.actionsRef = null;
  NET.chatRef = null;
  NET.playerRef = null;
  NET.lastSpinSeq = 0;
  NET.lastWheelAngle = 0;
  NET.pendingSpinTarget = null;
  NET.status = 'idle';
  NET.statusMsg = '';
  S.online = null;
  S.chat = [];
  S.unreadChat = 0;
  S.chatOpen = false;
  if (!keepScreen) draw();
}

function addSystemChat(text) {
  if (!NET.chatRef) return;
  NET.chatRef.push({ id: makeId(), sys: true, text, time: nowTime() });
}

function syncMyOnlineProfile() {
  if (!S.online || !NET.playerRef) return;
  NET.playerRef.update({
    n: S.me.n.trim() || 'Joueur',
    avatar: S.me.avatar || '',
    photo: S.me.photo || ''
  });
}

function subscribeToRoom(code, role) {
  const roomRef = NET.roomRef;
  const chatRef = NET.chatRef;

  if (role === 'host') {
    addListenerHostPlayers(roomRef.child('players'));
  } else {
    addListenerRoom(roomRef);
  }
  addListenerChat(chatRef);

  if (role === 'host' && NET.actionsRef) {
    addFbListener(NET.actionsRef, 'child_added', (snap) => {
      const msg = snap.val();
      try {
        snap.ref.remove();
      } catch (e) {}
      if (!msg || !msg.name) return;
      if (msg.name === 'spinTurn') spinTurn();
      else if (msg.name === 'reportTooHard') reportTooHard();
      else if (msg.name === 'resolveVote') resolveVote(Boolean(msg.agreed));
      else if (msg.name === 'setRerollTab') setRerollTab(msg.phase);
      else if (msg.name === 'spinReroll') spinReroll();
      else if (msg.name === 'requestValidation') requestValidation();
      else if (msg.name === 'validateTurn') validateTurn(Boolean(msg.ok));
      else if (msg.name === 'nextTurn') nextTurn(false);
    });
  }
}

function addListenerHostPlayers(playersRef) {
  addFbListener(playersRef, 'value', (snap) => {
    const list = Object.values(snap.val() || {}).sort(
      (a, b) => (a.joinedAt || 0) - (b.joinedAt || 0)
    );
    if (list.length) {
      S.players = list;
    }
    if (!(S.g && S.g.spinning)) {
      draw();
    }
  });
}

function addListenerRoom(roomRef) {
  addFbListener(roomRef, 'value', (snap) => {
    const data = snap.val();
    if (!data) {
      if (S.online) {
        clearFbListeners();
        S.online = null;
        NET.status = 'error';
        NET.statusMsg = 'La salle a été fermée.';
        draw();
      }
      return;
    }

    const list = Object.values(data.players || {}).sort(
      (a, b) => (a.joinedAt || 0) - (b.joinedAt || 0)
    );
    if (list.length) {
      S.players = list;
    }

    S.cats = data.cats || S.cats;
    S.lvls = data.lvls || S.lvls;
    S.rounds = data.rounds || S.rounds;
    const prevSeq = NET.lastSpinSeq;
    S.g = data.g || null;
    if (S.g && S.g.spinSeq && S.g.spinSeq !== prevSeq) {
      NET.lastSpinSeq = S.g.spinSeq;
      NET.pendingSpinTarget = S.g.angle;
    } else if (S.g) {
      NET.lastWheelAngle = S.g.angle || 0;
      NET.pendingSpinTarget = null;
    }
    if (data.scr && data.scr !== S.scr) {
      S.scr = data.scr;
    }
    draw();
  });
}

function renderSingleChatMsg(m) {
  if (m.sys) {
    return `<div class="chat-sys" data-mid="${esc(m.id || '')}">${esc(m.text)}</div>`;
  }
  const isMe = m.fromId === S.me.id;
  let mediaHtml = '';
  if (m.mediaType === 'image' && m.mediaData) {
    mediaHtml = `<img class="chat-media-img" src="${m.mediaData}" alt="Photo partagée" onclick="openMediaModal('${esc(m.id)}')">`;
  } else if (m.mediaType === 'video' && m.mediaData) {
    mediaHtml = `<video class="chat-media-vid" controls playsinline preload="metadata" src="${m.mediaData}"></video>`;
  } else if (m.mediaType === 'audio' && m.mediaData) {
    const dur = m.duration ? ` (${m.duration}s)` : '';
    mediaHtml = `<div style="font-size:10px;opacity:.85;margin-top:2px">Message vocal${dur}</div><audio class="chat-media-aud" controls src="${m.mediaData}"></audio>`;
  }
  return `
    <div class="chat-msg ${isMe ? 'me' : ''}" data-mid="${esc(m.id || '')}">
      ${renderAvatar({ n: m.fromName, avatar: m.avatar, photo: m.photo, c: m.c || 0 }, 'sm')}
      <div class="chat-bubble">
        <div class="chat-meta"><span>${esc(m.fromName)}</span><span>${esc(m.time)}</span></div>
        ${m.text ? `<div>${esc(m.text)}</div>` : ''}
        ${mediaHtml}
      </div>
    </div>`;
}

function openMediaModal(msgId) {
  const m = S.chat.find((x) => x.id === msgId);
  if (m && m.mediaData) {
    S.mediaPreview = m.mediaData;
    draw();
  }
}

function refreshChatOnly() {
  let updated = false;
  for (const cid of ['chat-msgs-desk', 'chat-msgs-drawer']) {
    const box = document.getElementById(cid);
    if (!box) continue;
    if (typeof box.insertAdjacentHTML === 'function' && box.children && box.children.length > 0 && S.chat.length >= box.children.length) {
      const existing = new Set(Array.from(box.children).map((el) => el.getAttribute && el.getAttribute('data-mid')));
      const missing = S.chat.filter((m) => !existing.has(m.id || ''));
      if (missing.length) {
        box.insertAdjacentHTML('beforeend', missing.map(renderSingleChatMsg).join(''));
        box.scrollTop = box.scrollHeight;
      }
    } else {
      box.innerHTML = renderChatMessagesHtml();
      box.scrollTop = box.scrollHeight;
    }
    updated = true;
  }
  const fab = document.querySelector && document.querySelector('.chat-fab');
  if (fab) {
    const oldBadge = fab.querySelector('.chat-badge');
    if (S.unreadChat) {
      if (oldBadge) oldBadge.textContent = String(S.unreadChat);
    } else if (oldBadge) {
      oldBadge.remove();
    }
  }
  return updated;
}

function addListenerChat(chatRef) {
  let initialized = false;
  addFbListener(chatRef.limitToLast(80), 'value', (snap) => {
    const raw = snap.val() || {};
    const list = Object.values(raw);
    const prevLen = S.chat.length;
    S.chat = list;
    if (initialized && list.length > prevLen && !S.chatOpen) {
      const added = list.slice(prevLen).filter((m) => !m.sys && m.fromId !== S.me.id);
      S.unreadChat += added.length;
    }
    initialized = true;
    if (!refreshChatOnly() && !(S.g && S.g.spinning)) {
      draw();
    }
  });
}

function hostOnlineRoom() {
  if (!S.me.n.trim()) {
    NET.status = 'error';
    NET.statusMsg = 'Entrez d’abord votre prénom avant de créer la salle.';
    draw();
    return;
  }
  const db = getFirebaseDb();
  if (!db) {
    NET.status = 'error';
    NET.statusMsg = 'Configurez d’abord Firebase pour jouer en ligne.';
    draw();
    return;
  }
  disconnectOnline(true);

  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * 32)]).join('');
  const mePlayer = {
    id: S.me.id,
    n: S.me.n.trim(),
    c: 0,
    avatar: S.me.avatar || 'luna',
    photo: S.me.photo || '',
    joinedAt: Date.now()
  };

  S.code = code;
  S.players = [mePlayer];
  S.online = { role: 'host', code };
  S.chat = [];
  NET.db = db;
  NET.roomRef = db.ref(`rooms/${code}`);
  NET.actionsRef = NET.roomRef.child('actions');
  NET.chatRef = NET.roomRef.child('chat');
  NET.playerRef = NET.roomRef.child(`players/${S.me.id}`);
  NET.status = 'connecting';
  NET.statusMsg = 'Création de la salle sur Firebase…';
  draw();

  NET.roomRef
    .set({
      hostId: S.me.id,
      createdAt: Date.now(),
      scr: 'online',
      cats: S.cats,
      lvls: S.lvls,
      rounds: S.rounds,
      players: { [S.me.id]: mePlayer },
      g: null
    })
    .then(() => {
      NET.status = 'ready';
      NET.statusMsg = 'Salle en ligne active (Firebase temps réel)';
      addSystemChat(`Salle ${code} créée. Partagez le lien ou le code !`);
      subscribeToRoom(code, 'host');
      draw();
    })
    .catch((err) => {
      disconnectOnline(true);
      NET.status = 'error';
      NET.statusMsg = `Erreur Firebase : ${err && err.message ? err.message : 'accès refusé'}`;
      draw();
    });
}

function joinOnlineRoom(inputCode) {
  const code = String(inputCode || '').trim().toUpperCase();
  if (!S.me.n.trim()) {
    NET.status = 'error';
    NET.statusMsg = 'Entrez d’abord votre prénom avant de rejoindre.';
    draw();
    return;
  }
  if (code.length !== 5) {
    NET.status = 'error';
    NET.statusMsg = 'Saisissez un code d’invitation à 5 caractères.';
    draw();
    return;
  }
  const db = getFirebaseDb();
  if (!db) {
    NET.status = 'error';
    NET.statusMsg = 'Configurez d’abord Firebase pour jouer en ligne.';
    draw();
    return;
  }

  disconnectOnline(true);
  S.code = code;
  NET.db = db;
  NET.roomRef = db.ref(`rooms/${code}`);
  NET.actionsRef = NET.roomRef.child('actions');
  NET.chatRef = NET.roomRef.child('chat');
  NET.playerRef = NET.roomRef.child(`players/${S.me.id}`);
  NET.status = 'connecting';
  NET.statusMsg = `Connexion à la salle ${code}…`;
  draw();

  NET.roomRef
    .once('value')
    .then((snap) => {
      if (!snap.exists()) {
        disconnectOnline(true);
        NET.status = 'error';
        NET.statusMsg = `Salle ${code} introuvable. Vérifiez le code avec l’hôte.`;
        draw();
        return;
      }
      const data = snap.val();
      const currentCount = Object.keys(data.players || {}).length;
      const myPlayer = {
        id: S.me.id,
        n: S.me.n.trim(),
        c: currentCount,
        avatar: S.me.avatar || 'leo',
        photo: S.me.photo || '',
        joinedAt: Date.now()
      };
      return NET.playerRef.set(myPlayer).then(() => {
        S.online = { role: 'guest', code };
        NET.status = 'ready';
        NET.statusMsg = `Connecté à la salle ${code} (Firebase temps réel)`;
        addSystemChat(`${myPlayer.n} a rejoint la partie.`);
        subscribeToRoom(code, 'guest');
        draw();
      });
    })
    .catch((err) => {
      disconnectOnline(true);
      NET.status = 'error';
      NET.statusMsg = `Erreur Firebase : ${err && err.message ? err.message : 'connexion impossible'}`;
      draw();
    });
}

function pushChatPayload(extra) {
  if (!NET.chatRef) return;
  const msg = {
    id: makeId(),
    fromId: S.me.id,
    fromName: S.me.n.trim() || 'Joueur',
    avatar: S.me.avatar,
    photo: S.me.photo,
    c: S.me.c,
    time: nowTime(),
    ...extra
  };
  NET.chatRef.push(msg);
}

function sendChat(e) {
  if (e) e.preventDefault();
  const inp = (e && e.target && e.target.querySelector && e.target.querySelector('input[type="text"]')) || document.getElementById('chat-input');
  if (!inp) return;
  const text = inp.value.trim();
  if (!text || !NET.chatRef) return;
  inp.value = '';
  pushChatPayload({ text });
}

function sendChatPhoto(input) {
  const file = input && input.files && input.files[0];
  if (input) input.value = '';
  if (!file || !file.type.startsWith('image/') || !NET.chatRef) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 720;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      pushChatPayload({ mediaType: 'image', mediaData: canvas.toDataURL('image/jpeg', 0.78) });
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function sendChatVideo(input) {
  const file = input && input.files && input.files[0];
  if (input) input.value = '';
  if (!file || !file.type.startsWith('video/') || !NET.chatRef) return;
  if (file.size > 6 * 1024 * 1024) {
    if (typeof showToast === 'function') showToast('Vidéo trop lourde (max 6 Mo). Envoyez un extrait plus court.');
    return;
  }
  if (typeof showToast === 'function') showToast('Envoi de la vidéo en cours…');
  const reader = new FileReader();
  reader.onload = () => {
    pushChatPayload({ mediaType: 'video', mediaData: reader.result });
  };
  reader.readAsDataURL(file);
}

function stopVoiceRecording(sendResult = true) {
  if (NET.recTimer) {
    clearInterval(NET.recTimer);
    NET.recTimer = null;
  }
  const rec = NET.recorder;
  const stream = NET.recStream;
  NET.recorder = null;
  NET.recStream = null;
  NET.recording = false;
  if (rec && rec.state !== 'inactive') {
    rec._discard = !sendResult;
    try {
      rec.stop();
    } catch (e) {}
  } else if (stream) {
    stream.getTracks().forEach((t) => t.stop());
  }
}

function toggleVoiceRecord() {
  if (NET.recording) {
    stopVoiceRecording(true);
    draw();
    return;
  }
  if (!NET.chatRef) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
    if (typeof showToast === 'function') showToast('Enregistrement vocal non supporté sur ce navigateur.');
    return;
  }
  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((stream) => {
      const mime =
        ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(
          (m) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)
        ) || '';
      const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      const chunks = [];
      const startedAt = Date.now();
      NET.recorder = rec;
      NET.recStream = stream;
      NET.recording = true;
      NET.recSec = 0;

      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      rec.onerror = () => {
        stream.getTracks().forEach((t) => t.stop());
        NET.recording = false;
        if (typeof showToast === 'function') showToast('Erreur lors de l’enregistrement vocal.');
        draw();
      };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const dur = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
        NET.recSec = 0;
        if (rec._discard || !chunks.length) {
          draw();
          return;
        }
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
        if (blob.size > 4 * 1024 * 1024) {
          if (typeof showToast === 'function') showToast('Vocal trop volumineux (max 4 Mo).');
          draw();
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          pushChatPayload({ mediaType: 'audio', mediaData: reader.result, duration: dur });
          draw();
        };
        reader.readAsDataURL(blob);
      };

      rec.start(250);
      NET.recTimer = setInterval(() => {
        NET.recSec = Math.round((Date.now() - startedAt) / 1000);
        const lbl = document.getElementById('rec-timer');
        if (lbl) lbl.textContent = `${NET.recSec}s`;
        if (NET.recSec >= 45) {
          stopVoiceRecording(true);
        }
      }, 500);
      draw();
    })
    .catch(() => {
      if (typeof showToast === 'function') showToast('Autorisez le micro pour envoyer un message vocal.');
    });
}

function toggleChatDrawer(open) {
  S.chatOpen = open;
  if (open) S.unreadChat = 0;
  draw();
  if (open) {
    const box = document.getElementById('chat-msgs-drawer');
    if (box) box.scrollTop = box.scrollHeight;
  }
}

function renderChatMessagesHtml() {
  return S.chat.map(renderSingleChatMsg).join('');
}

function renderChatPanel(isDrawer = false) {
  const msgsId = isDrawer ? 'chat-msgs-drawer' : 'chat-msgs-desk';
  const inputId = isDrawer ? 'chat-input-drawer' : 'chat-input';
  return `
    <aside class="chat-panel" aria-label="Tchat de la partie">
      <div class="chat-head">
        <span class="row" style="gap:8px">${ico('message', 17)} Discussion en direct</span>
        <span class="chat-status">
          <span class="dot-live" aria-hidden="true"></span>
          ${S.players.length} connecté(s)
          ${isDrawer ? `<button class="x" aria-label="Fermer le tchat" onclick="toggleChatDrawer(false)">${ico('close', 17)}</button>` : ''}
        </span>
      </div>
      <div class="chat-msgs" id="${msgsId}">
        ${renderChatMessagesHtml()}
      </div>
      <form class="chat-form" onsubmit="sendChat(event)">
        ${
          NET.recording
            ? `<div class="chat-rec-bar">
                <span>Enregistrement vocal (<strong id="rec-timer">${NET.recSec}s</strong>)</span>
                <button type="button" class="x" style="color:inherit;font-size:11px;font-weight:800" onclick="stopVoiceRecording(false);draw()">Annuler</button>
              </div>`
            : ''
        }
        <div class="chat-tools">
          <label class="chat-media-btn" aria-label="Envoyer une photo">
            ${ico('image', 15)} <span>Photo</span>
            <input type="file" accept="image/*" onchange="sendChatPhoto(this)">
          </label>
          <label class="chat-media-btn" aria-label="Envoyer une vidéo">
            ${ico('video', 15)} <span>Vidéo</span>
            <input type="file" accept="video/*" onchange="sendChatVideo(this)">
          </label>
          <button type="button" class="chat-media-btn ${NET.recording ? 'rec' : ''}" aria-label="Message vocal" onclick="toggleVoiceRecord()">
            ${ico(NET.recording ? 'stop' : 'mic', 15)} <span>${NET.recording ? 'Envoyer' : 'Vocal'}</span>
          </button>
        </div>
        <div class="chat-input-row">
          <input id="${inputId}" type="text" maxlength="180" placeholder="Écrire un message…" aria-label="Message du tchat">
          <button type="submit" class="btn chat-send" aria-label="Envoyer">${ico('send', 16)}</button>
        </div>
      </form>
    </aside>`;
}
