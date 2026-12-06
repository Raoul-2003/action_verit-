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

// Moteur multijoueur temps réel (PeerJS WebRTC pour Vercel multi-régions / multi-pays)
const NET = {
  peer: null,
  conns: new Map(),
  hostConn: null,
  status: 'idle', // idle | connecting | ready | error
  statusMsg: ''
};

const ICE_CFG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' }
  ]
};

function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

function nowTime() {
  return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

function disconnectOnline(keepScreen = false) {
  clearSpin();
  if (NET.hostConn) {
    try {
      NET.hostConn.close();
    } catch (e) {}
    NET.hostConn = null;
  }
  for (const conn of NET.conns.values()) {
    try {
      conn.close();
    } catch (e) {}
  }
  NET.conns.clear();
  if (NET.peer) {
    try {
      NET.peer.destroy();
    } catch (e) {}
    NET.peer = null;
  }
  NET.status = 'idle';
  NET.statusMsg = '';
  S.online = null;
  S.chat = [];
  S.unreadChat = 0;
  S.chatOpen = false;
  if (!keepScreen) draw();
}

function buildStateSnapshot() {
  return {
    type: 'state',
    code: S.online.code,
    players: S.players,
    cats: S.cats,
    lvls: S.lvls,
    rounds: S.rounds,
    g: S.g,
    scr: S.scr === 'game' || S.scr === 'end' ? S.scr : 'online',
    chat: S.chat
  };
}

function broadcastAll(payload) {
  for (const conn of NET.conns.values()) {
    if (conn.open) {
      try {
        conn.send(payload);
      } catch (e) {}
    }
  }
}

function addSystemChat(text) {
  S.chat.push({ id: makeId(), sys: true, text, time: nowTime() });
  S.chat = S.chat.slice(-80);
}

function pushChatMessage(msg) {
  S.chat.push(msg);
  S.chat = S.chat.slice(-80);
  if (!S.chatOpen && msg.fromId !== S.me.id) {
    S.unreadChat++;
  }
}

function syncMyOnlineProfile() {
  if (!S.online) return;
  if (S.online.role === 'host') {
    const me = S.players.find((p) => p.id === S.me.id);
    if (me) {
      me.n = S.me.n.trim() || 'Hôte';
      me.avatar = S.me.avatar;
      me.photo = S.me.photo;
    }
    broadcastAll(buildStateSnapshot());
  } else if (NET.hostConn && NET.hostConn.open) {
    NET.hostConn.send({
      type: 'profile',
      player: { id: S.me.id, n: S.me.n.trim() || 'Joueur', avatar: S.me.avatar, photo: S.me.photo, c: S.me.c }
    });
  }
}

function hostOnlineRoom() {
  if (!S.me.n.trim()) {
    NET.status = 'error';
    NET.statusMsg = 'Entrez d’abord votre prénom avant de créer la salle.';
    draw();
    return;
  }
  if (typeof Peer === 'undefined') {
    NET.status = 'error';
    NET.statusMsg = 'Le service en ligne n’a pas pu se charger. Vérifiez votre connexion Internet.';
    draw();
    return;
  }
  disconnectOnline(true);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * 32)]).join('');
  S.code = code;
  S.players = [{ id: S.me.id, n: S.me.n.trim(), c: 0, avatar: S.me.avatar, photo: S.me.photo }];
  S.online = { role: 'host', code };
  S.chat = [];
  addSystemChat(`Salle ${code} créée. Partagez ce code avec vos amis ou votre partenaire !`);
  NET.status = 'connecting';
  NET.statusMsg = 'Création de la salle en ligne…';
  draw();

  const peer = new Peer(`aov-${code}`, { config: ICE_CFG });
  NET.peer = peer;

  peer.on('open', () => {
    NET.status = 'ready';
    NET.statusMsg = 'Salle en ligne active (multi-régions)';
    draw();
  });

  peer.on('connection', (conn) => {
    conn.on('data', (msg) => handleHostIncoming(conn, msg));
    conn.on('close', () => {
      const pid = conn._playerId;
      NET.conns.delete(conn.peer);
      if (pid) {
        const left = S.players.find((p) => p.id === pid);
        if (left && S.scr !== 'game') {
          S.players = S.players.filter((p) => p.id !== pid);
        }
        if (left) addSystemChat(`${left.n} a quitté la salle.`);
        broadcastAll(buildStateSnapshot());
        draw();
      }
    });
  });

  peer.on('error', (err) => {
    NET.status = 'error';
    NET.statusMsg = `Erreur réseau (${err.type || 'connexion'}). Réessayez dans un instant.`;
    draw();
  });
}

function handleHostIncoming(conn, msg) {
  if (!msg || !msg.type) return;
  if (msg.type === 'join' && msg.player) {
    const p = msg.player;
    conn._playerId = p.id;
    NET.conns.set(conn.peer, conn);
    const exists = S.players.find((x) => x.id === p.id);
    if (!exists && S.players.length < 10) {
      S.players.push({
        id: p.id,
        n: String(p.n || 'Invité').slice(0, 16),
        c: S.players.length,
        avatar: p.avatar || 'leo',
        photo: p.photo || ''
      });
      addSystemChat(`${p.n} a rejoint la partie.`);
    }
    broadcastAll(buildStateSnapshot());
    draw();
  } else if (msg.type === 'profile' && msg.player) {
    const target = S.players.find((x) => x.id === msg.player.id);
    if (target) {
      target.n = String(msg.player.n || target.n).slice(0, 16);
      target.avatar = msg.player.avatar || '';
      target.photo = msg.player.photo || '';
      broadcastAll(buildStateSnapshot());
      draw();
    }
  } else if (msg.type === 'chat' && msg.msg) {
    pushChatMessage(msg.msg);
    broadcastAll(buildStateSnapshot());
    draw();
  } else if (msg.type === 'action') {
    if (msg.name === 'spinTurn') spinTurn();
    else if (msg.name === 'reportTooHard') reportTooHard();
    else if (msg.name === 'resolveVote') resolveVote(Boolean(msg.agreed));
    else if (msg.name === 'setRerollTab') setRerollTab(msg.phase);
    else if (msg.name === 'spinReroll') spinReroll();
    else if (msg.name === 'requestValidation') requestValidation();
    else if (msg.name === 'validateTurn') validateTurn(Boolean(msg.ok));
    else if (msg.name === 'nextTurn') nextTurn(false);
  }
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
  if (typeof Peer === 'undefined') {
    NET.status = 'error';
    NET.statusMsg = 'Le service en ligne n’a pas pu se charger. Vérifiez votre connexion Internet.';
    draw();
    return;
  }
  let connectTimer = null;
  const failJoin = (msg) => {
    if (connectTimer) {
      clearTimeout(connectTimer);
      connectTimer = null;
    }
    disconnectOnline(true);
    NET.status = 'error';
    NET.statusMsg = msg;
    draw();
  };

  disconnectOnline(true);
  S.code = code;
  S.online = null;
  NET.status = 'connecting';
  NET.statusMsg = `Connexion à la salle ${code}…`;
  draw();

  const peer = new Peer({ config: ICE_CFG });
  NET.peer = peer;

  connectTimer = setTimeout(() => {
    if (NET.status === 'connecting') {
      failJoin(`Délai dépassé : la salle ${code} est introuvable ou hors ligne.`);
    }
  }, 12000);

  peer.on('open', () => {
    const conn = peer.connect(`aov-${code}`, { reliable: true });
    NET.hostConn = conn;
    conn.on('open', () => {
      if (connectTimer) {
        clearTimeout(connectTimer);
        connectTimer = null;
      }
      S.online = { role: 'guest', code };
      NET.status = 'ready';
      NET.statusMsg = `Connecté à la salle ${code}`;
      conn.send({
        type: 'join',
        player: { id: S.me.id, n: S.me.n.trim(), c: S.me.c, avatar: S.me.avatar, photo: S.me.photo }
      });
      draw();
    });
    conn.on('data', (msg) => handleGuestIncoming(msg));
    conn.on('close', () => {
      failJoin('La connexion avec l’hôte a été interrompue.');
    });
  });

  peer.on('error', () => {
    failJoin(`Impossible de trouver la salle ${code}. Vérifiez le code avec l’hôte.`);
  });
}

function handleGuestIncoming(msg) {
  if (!msg || !msg.type) return;
  if (msg.type === 'state') {
    const prevLen = S.chat.length;
    S.players = msg.players || S.players;
    S.cats = msg.cats || S.cats;
    S.lvls = msg.lvls || S.lvls;
    S.rounds = msg.rounds || S.rounds;
    S.g = msg.g;
    S.chat = msg.chat || [];
    if (S.chat.length > prevLen && !S.chatOpen) {
      const added = S.chat.slice(prevLen).filter((m) => !m.sys && m.fromId !== S.me.id);
      S.unreadChat += added.length;
    }
    if (msg.scr && msg.scr !== S.scr) {
      S.scr = msg.scr;
    }
    draw();
  } else if (msg.type === 'spin') {
    animateRemoteSpin(msg.nextAngle);
  }
}

function animateRemoteSpin(nextAngle) {
  if (!S.g) return;
  S.g.spinning = true;
  const btn = document.getElementById('spin-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'La roue tourne…';
  }
  const applyRot = () => {
    S.g.angle = nextAngle;
    const rotor = document.getElementById('wheel-rotor');
    if (rotor) rotor.style.transform = `rotate(${nextAngle}deg)`;
  };
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => requestAnimationFrame(applyRot));
  } else {
    applyRot();
  }
}

function sendChat(e) {
  if (e) e.preventDefault();
  const inp = (e && e.target && e.target.querySelector && e.target.querySelector('input')) || document.getElementById('chat-input');
  if (!inp) return;
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  const msg = {
    id: makeId(),
    fromId: S.me.id,
    fromName: S.me.n.trim() || 'Joueur',
    avatar: S.me.avatar,
    photo: S.me.photo,
    c: S.me.c,
    text,
    time: nowTime()
  };
  if (S.online && S.online.role === 'host') {
    pushChatMessage(msg);
    broadcastAll(buildStateSnapshot());
    draw();
  } else if (S.online && NET.hostConn && NET.hostConn.open) {
    NET.hostConn.send({ type: 'chat', msg });
  }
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
        ${S.chat
          .map((m) => {
            if (m.sys) {
              return `<div class="chat-sys">${esc(m.text)}</div>`;
            }
            const isMe = m.fromId === S.me.id;
            return `
              <div class="chat-msg ${isMe ? 'me' : ''}">
                ${renderAvatar({ n: m.fromName, avatar: m.avatar, photo: m.photo, c: m.c || 0 }, 'sm')}
                <div class="chat-bubble">
                  <div class="chat-meta"><span>${esc(m.fromName)}</span><span>${esc(m.time)}</span></div>
                  <div>${esc(m.text)}</div>
                </div>
              </div>`;
          })
          .join('')}
      </div>
      <form class="chat-form" onsubmit="sendChat(event)">
        <input id="${inputId}" type="text" maxlength="180" placeholder="Écrire un message…" aria-label="Message du tchat">
        <button type="submit" class="btn chat-send" aria-label="Envoyer">${ico('send', 17)}</button>
      </form>
    </aside>`;
}
