const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDuyfb1DruKn23zHVCE96lWm8HEPkpy5m8",
  authDomain: "szachy-5033c.firebaseapp.com",
  projectId: "szachy-5033c",
  storageBucket: "szachy-5033c.firebasestorage.app",
  messagingSenderId: "242930432816",
  appId: "1:242930432816:web:9b7a023afba411021de6f5"
};

const Accounts = (() => {
  let app = null;
  let auth = null;
  let db = null;
  let configured = false;
  let currentUser = null;
  let userProfile = null;
  let authListeners = [];
  let modalMode = 'login';

  const DIV_FALLBACK = [
    { name: 'Drewno I', color: '#b8936a', bg: 'rgba(184, 147, 106, 0.18)' },
    { name: 'Drewno II', color: '#cca67c', bg: 'rgba(204, 166, 124, 0.2)' },
    { name: 'Brąz I', color: '#d98448', bg: 'rgba(217, 132, 72, 0.18)' },
    { name: 'Brąz II', color: '#ec9c5c', bg: 'rgba(236, 156, 92, 0.2)' },
    { name: 'Srebro I', color: '#aebfcb', bg: 'rgba(174, 191, 203, 0.18)' },
    { name: 'Srebro II', color: '#d2e2ee', bg: 'rgba(210, 226, 238, 0.22)' },
    { name: 'Złoto I', color: '#eab32a', bg: 'rgba(234, 179, 42, 0.2)' },
    { name: 'Złoto II', color: '#ffd557', bg: 'rgba(255, 213, 87, 0.22)' },
    { name: 'Platyna I', color: '#2bc4b8', bg: 'rgba(43, 196, 184, 0.2)' },
    { name: 'Platyna II', color: '#58f2e5', bg: 'rgba(88, 242, 229, 0.22)' },
    { name: 'Diament I', color: '#4da6ff', bg: 'rgba(77, 166, 255, 0.2)' },
    { name: 'Diament II', color: '#84c5ff', bg: 'rgba(132, 197, 255, 0.22)' },
    { name: 'Mistrz', color: '#ff6b6b', bg: 'rgba(255, 107, 107, 0.22)' },
    { name: 'Arcymistrz', color: '#ff4d8d', bg: 'rgba(255, 77, 141, 0.24)' }
  ];

  const ACC_ICONS = {
    user: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.8 4.8-5.5 8-5.5s6.4 1.7 8 5.5"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 2.5L4.5 5.6v5.8c0 4.8 3.2 9.1 7.5 10.6 4.3-1.5 7.5-5.8 7.5-10.6V5.6L12 2.5z"/></svg>`
  };

  function isConfigReady() {
    return Boolean(
      typeof FIREBASE_CONFIG !== 'undefined' &&
      FIREBASE_CONFIG &&
      FIREBASE_CONFIG.apiKey &&
      !String(FIREBASE_CONFIG.apiKey).startsWith('WKLEJ_') &&
      typeof firebase !== 'undefined'
    );
  }

  function injectStyles() {
    if (document.getElementById('accounts-hub-css')) return;
    const st = document.createElement('style');
    st.id = 'accounts-hub-css';
    st.textContent = `
      .acc-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
        padding: 7px 10px;
        border-radius: 12px;
        background: linear-gradient(180deg, rgba(45, 42, 39, 0.94) 0%, rgba(33, 31, 28, 0.94) 100%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
        font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      }
      .acc-brand-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
        font-size: 12.5px;
        font-weight: 700;
        color: #c8c4be;
        letter-spacing: 0.2px;
      }
      .acc-elo-mini {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(184, 147, 106, 0.18);
        border: 1px solid rgba(184, 147, 106, 0.45);
        color: #b8936a;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 11.5px;
        font-weight: 700;
      }
      .acc-user-pill {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid rgba(150, 188, 75, 0.44);
        background: rgba(129, 182, 76, 0.16);
        color: #e6f5d5;
        font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        transition: background 0.14s ease, transform 0.08s ease;
      }
      .acc-user-pill:hover {
        background: rgba(129, 182, 76, 0.28);
        transform: translateY(-1px);
      }
      .acc-user-pill.guest {
        border-color: rgba(255, 255, 255, 0.18);
        background: rgba(255, 255, 255, 0.08);
        color: #e8e5e0;
      }
      .acc-avatar-mini {
        width: 21px;
        height: 21px;
        border-radius: 50%;
        background: #81b64c;
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 800;
        overflow: hidden;
        flex-shrink: 0;
      }
      .acc-avatar-mini img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .acc-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(12, 11, 10, 0.8);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .acc-modal-backdrop.hidden {
        display: none !important;
      }
      .acc-modal-card {
        width: 100%;
        max-width: 400px;
        background: linear-gradient(180deg, #2d2a27 0%, #22201d 100%);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 15px;
        padding: 20px;
        color: #f2f0ec;
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65);
        font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      }
      .acc-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .acc-modal-title {
        font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
        font-size: 18px;
        font-weight: 700;
        color: #ffffff;
      }
      .acc-modal-x {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.08);
        border: none;
        color: #d6d3ce;
        width: 30px;
        height: 30px;
        border-radius: 8px;
        cursor: pointer;
      }
      .acc-modal-x:hover {
        background: rgba(255, 255, 255, 0.18);
        color: #ffffff;
      }
      .acc-reason-banner {
        margin-bottom: 12px;
        padding: 9px 11px;
        border-radius: 9px;
        background: rgba(247, 198, 49, 0.14);
        border: 1px solid rgba(247, 198, 49, 0.36);
        color: #ffe28a;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.45;
      }
      .acc-tabs {
        display: flex;
        gap: 6px;
        margin-bottom: 14px;
      }
      .acc-tab {
        flex: 1;
        padding: 8px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(255, 255, 255, 0.05);
        color: #b8b4ae;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-weight: 800;
        font-size: 12.5px;
        cursor: pointer;
      }
      .acc-tab.active {
        background: #81b64c;
        color: #ffffff;
        border-color: #95cc58;
      }
      .acc-field {
        display: flex;
        flex-direction: column;
        gap: 5px;
        margin-bottom: 10px;
      }
      .acc-field label {
        font-size: 11.5px;
        font-weight: 700;
        color: #c2beb8;
      }
      .acc-field input {
        padding: 10px 12px;
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: #191816;
        color: #ffffff;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 13.5px;
        outline: none;
      }
      .acc-field input:focus {
        border-color: #81b64c;
      }
      .acc-submit-btn {
        width: 100%;
        padding: 11px 14px;
        border-radius: 10px;
        border: none;
        border-bottom: 4px solid #4c7426;
        background: linear-gradient(180deg, #8ec755 0%, #73a641 100%);
        color: #ffffff;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 13.5px;
        font-weight: 800;
        cursor: pointer;
        margin-top: 4px;
      }
      .acc-submit-btn:hover { filter: brightness(1.08); }
      .acc-google-btn {
        width: 100%;
        margin-top: 10px;
        padding: 10px 14px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-bottom: 3px solid #151412;
        background: #35322e;
        color: #ffffff;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }
      .acc-google-btn:hover { background: #423f3a; }
      .acc-danger-btn {
        width: 100%;
        margin-top: 10px;
        padding: 9px 14px;
        border-radius: 9px;
        border: 1px solid rgba(250, 65, 45, 0.4);
        background: rgba(250, 65, 45, 0.16);
        color: #ff9c91;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .acc-danger-btn:hover { background: rgba(250, 65, 45, 0.3); color: #ffffff; }
      .acc-msg {
        margin-top: 10px;
        font-size: 12px;
        font-weight: 700;
        color: #ff9c91;
        min-height: 16px;
      }
      .acc-msg.ok { color: #a7e36b; }
      .acc-profile-stats {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-bottom: 12px;
      }
      .acc-stat-box {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 10px;
        padding: 10px;
        text-align: center;
      }
      .acc-stat-val {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 18px;
        font-weight: 700;
        color: #98cc5c;
      }
      .acc-stat-lbl {
        font-size: 11px;
        color: #b8b4ae;
        font-weight: 600;
        margin-top: 2px;
      }
    `;
    document.head.appendChild(st);
  }

  function defaultTreeState() {
    return {
      points: 0,
      elo: 500,
      rungSolved: 0,
      completedNodes: [],
      history: [],
      bestStreak: 0,
      streak: 0,
      activeTask: null
    };
  }

  function resolveSolvedCount(tree) {
    const t = tree || {};
    if (typeof t.rungSolved === 'number') return Math.max(0, Math.floor(t.rungSolved));
    const histLen = Array.isArray(t.history) ? t.history.length : 0;
    const nodeLen = Array.isArray(t.completedNodes) ? t.completedNodes.length : 0;
    return Math.max(histLen, nodeLen);
  }

  function resolvePoints(tree) {
    const t = tree || {};
    if (typeof t.points === 'number' && !isNaN(t.points)) return Math.max(0, Math.round(t.points));
    return resolveSolvedCount(t) * 25;
  }

  function resolveDivisionBadge(tree) {
    if (typeof ModesHub !== 'undefined' && typeof ModesHub.getDivisionInfo === 'function') {
      return ModesHub.getDivisionInfo(tree);
    }
    const pts = resolvePoints(tree);
    const idx = Math.min(DIV_FALLBACK.length - 1, Math.floor(pts / 250));
    const ptsInDiv = idx < DIV_FALLBACK.length - 1 ? (pts - idx * 250) : Math.min(250, pts - idx * 250);
    return { ...DIV_FALLBACK[idx], idx, totalPoints: pts, ptsInDiv, solvedCount: resolveSolvedCount(tree) };
  }

  function notifyListeners() {
    renderTopbar();
    authListeners.forEach(cb => {
      try { cb(currentUser, userProfile); } catch (e) {}
    });
  }

  function onAuthChange(cb) {
    if (typeof cb === 'function') authListeners.push(cb);
  }

  function isLoggedIn() {
    return Boolean(currentUser);
  }

  function getUser() {
    return currentUser;
  }

  function getProfile() {
    return userProfile;
  }

  function getLinkedNick() {
    return userProfile && userProfile.chessComUsername ? userProfile.chessComUsername.trim() : '';
  }

  function getDisplayName() {
    if (userProfile && userProfile.chessComUsername) return userProfile.chessComUsername;
    if (userProfile && userProfile.displayName) return userProfile.displayName;
    if (currentUser && currentUser.displayName) return currentUser.displayName;
    if (currentUser && currentUser.email) return currentUser.email.split('@')[0];
    return 'Gracz';
  }

  async function loadOrCreateProfile(user) {
    if (!db || !user) return null;
    const ref = db.collection('users').doc(user.uid);
    const snap = await ref.get();
    if (snap.exists) {
      const data = snap.data();
      const t = { ...defaultTreeState(), ...(data.tree || {}) };
      return {
        displayName: data.displayName || user.displayName || (user.email ? user.email.split('@')[0] : 'Gracz'),
        chessComUsername: data.chessComUsername || '',
        chessComAvatar: data.chessComAvatar || user.photoURL || '',
        tree: t,
        dailyDone: data.dailyDone || {}
      };
    }
    const fresh = {
      displayName: user.displayName || (user.email ? user.email.split('@')[0] : 'Gracz'),
      chessComUsername: '',
      chessComAvatar: user.photoURL || '',
      tree: defaultTreeState(),
      dailyDone: {},
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await ref.set(fresh);
    return fresh;
  }

  async function saveChessComUsername(rawNick) {
    if (!currentUser || !db) throw new Error('Musisz być zalogowany.');
    const nick = String(rawNick || '').trim();
    if (!nick) throw new Error('Wpisz nick z Chess.com.');

    const res = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(nick.toLowerCase())}`);
    if (!res.ok) throw new Error('Nie znaleziono takiego konta na Chess.com.');
    const ccData = await res.json();

    const updateObj = {
      chessComUsername: ccData.username || nick,
      chessComAvatar: ccData.avatar || (userProfile ? userProfile.chessComAvatar : '') || ''
    };
    await db.collection('users').doc(currentUser.uid).set(updateObj, { merge: true });
    userProfile = { ...(userProfile || {}), ...updateObj };
    notifyListeners();
    return userProfile;
  }

  function getTreeState() {
    if (userProfile && userProfile.tree) {
      return { ...defaultTreeState(), ...userProfile.tree };
    }
    return defaultTreeState();
  }

  async function saveTreeState(treeData) {
    if (!currentUser || !db) return;
    const normalized = {
      ...defaultTreeState(),
      ...(treeData || {}),
      activeTask: treeData && treeData.activeTask ? treeData.activeTask : null
    };
    userProfile = { ...(userProfile || {}), tree: normalized };
    await db.collection('users').doc(currentUser.uid).set({ tree: normalized }, { merge: true });
    notifyListeners();
  }

  async function saveLadderLeaderboard(categoryKey, stats) {
    if (!currentUser || !db) return null;
    const cat = String(categoryKey || 'all');
    const solved = Math.max(0, Math.round((stats && stats.solved) || 0));
    const points = typeof (stats && stats.points) === 'number'
      ? Math.max(0, Math.round(stats.points))
      : solved * 25;
    const divIdx = typeof (stats && stats.divIdx) === 'number'
      ? stats.divIdx
      : Math.min(DIV_FALLBACK.length - 1, Math.floor(points / 250));
    const payload = {
      uid: currentUser.uid,
      name: getDisplayName(),
      chessComUsername: getLinkedNick(),
      avatar: (userProfile && userProfile.chessComAvatar) || '',
      points,
      solved,
      divIdx,
      elo: Math.max(400, Math.round((stats && stats.elo) || 500)),
      bestStreak: Math.max(0, Math.round((stats && stats.bestStreak) || 0)),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await db.collection('ladder_board').doc(cat).collection('entries').doc(currentUser.uid).set(payload, { merge: true });
    return payload;
  }

  async function getLadderLeaderboard(categoryKey, limitCount = 25) {
    if (!db) return [];
    const cat = String(categoryKey || 'all');
    const snap = await db.collection('ladder_board').doc(cat).collection('entries').get();
    const list = [];
    snap.forEach(doc => {
      const d = doc.data();
      if (d && (typeof d.points === 'number' || typeof d.solved === 'number' || typeof d.elo === 'number')) {
        list.push(d);
      }
    });
    list.sort((a, b) => {
      const pa = typeof a.points === 'number' ? a.points : ((a.solved || 0) * 25);
      const pb = typeof b.points === 'number' ? b.points : ((b.solved || 0) * 25);
      return (pb - pa) || ((b.bestStreak || 0) - (a.bestStreak || 0)) || ((b.solved || 0) - (a.solved || 0));
    });
    return list.slice(0, limitCount);
  }

  async function getDailyEntry(dateKey, tier) {
    if (!currentUser || !db) return null;
    const docId = `${dateKey}_L${tier}`;
    const snap = await db.collection('daily_puzzles').doc(docId).collection('entries').doc(currentUser.uid).get();
    return snap.exists ? snap.data() : null;
  }

  async function submitDailyEntry(dateKey, tier, payload) {
    if (!currentUser || !db) throw new Error('Wymagane logowanie.');
    const docId = `${dateKey}_L${tier}`;
    const entry = {
      uid: currentUser.uid,
      name: getDisplayName(),
      chessComUsername: getLinkedNick(),
      avatar: (userProfile && userProfile.chessComAvatar) || '',
      solved: Boolean(payload.solved),
      timeMs: Math.max(100, Math.round(payload.timeMs || 0)),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await db.collection('daily_puzzles').doc(docId).collection('entries').doc(currentUser.uid).set(entry);
    return entry;
  }

  async function getDailyLeaderboard(dateKey, tier, limitCount = 25) {
    if (!db) return [];
    const docId = `${dateKey}_L${tier}`;
    const snap = await db.collection('daily_puzzles').doc(docId).collection('entries').get();
    const list = [];
    snap.forEach(doc => {
      const d = doc.data();
      if (d && d.solved && typeof d.timeMs === 'number') list.push(d);
    });
    list.sort((a, b) => a.timeMs - b.timeMs);
    return list.slice(0, limitCount);
  }

  function ensureTopbar() {
    let bar = document.getElementById('accounts-topbar');
    if (bar) return bar;
    const anchor = document.getElementById('view-home');
    if (!anchor || !anchor.parentElement) return null;
    bar = document.createElement('div');
    bar.id = 'accounts-topbar';
    bar.className = 'acc-topbar';
    anchor.parentElement.insertBefore(bar, anchor);
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-acc-action]');
      if (!btn) return;
      if (btn.dataset.accAction === 'auth') {
        if (isLoggedIn()) openProfileModal();
        else openAuthModal();
      }
    });
    return bar;
  }

  function renderTopbar() {
    const bar = ensureTopbar();
    if (!bar) return;
    const logged = isLoggedIn();
    const name = getDisplayName();
    const tree = getTreeState();
    const div = resolveDivisionBadge(tree);
    const avUrl = userProfile && userProfile.chessComAvatar ? userProfile.chessComAvatar : '';
    const avHtml = avUrl
      ? `<span class="acc-avatar-mini"><img src="${avUrl}" alt=""></span>`
      : `<span class="acc-avatar-mini">${name[0].toUpperCase()}</span>`;

    const leftSlot = logged
      ? `<span class="acc-elo-mini" style="background:${div.bg};color:${div.color};border-color:${div.color}66;">${ACC_ICONS.shield}<span>${div.name} • ${div.ptsInDiv ?? 0}/250</span></span>`
      : `<span class="acc-brand-chip">Trener Piotrek</span>`;

    bar.innerHTML = `
      ${leftSlot}
      <button type="button" class="acc-user-pill ${logged ? '' : 'guest'}" data-acc-action="auth">
        ${logged ? `${avHtml}<span>${escapeHtml(name)}</span>` : `${ACC_ICONS.user}<span>Zaloguj się</span>`}
      </button>
    `;
  }

  function ensureModal() {
    let bg = document.getElementById('accounts-modal-backdrop');
    if (bg) return bg;
    bg = document.createElement('div');
    bg.id = 'accounts-modal-backdrop';
    bg.className = 'acc-modal-backdrop hidden';
    document.body.appendChild(bg);
    bg.addEventListener('click', (e) => {
      if (e.target === bg || e.target.closest('[data-acc-close]')) closeModal();
    });
    return bg;
  }

  function closeModal() {
    const bg = document.getElementById('accounts-modal-backdrop');
    if (bg) bg.classList.add('hidden');
  }

  function openAuthModal(reasonMsg = '') {
    const bg = ensureModal();
    bg.classList.remove('hidden');

    const renderForm = () => {
      const isReg = modalMode === 'register';
      bg.innerHTML = `
        <div class="acc-modal-card">
          <div class="acc-modal-head">
            <span class="acc-modal-title">${isReg ? 'Utwórz konto' : 'Zaloguj się'}</span>
            <button type="button" class="acc-modal-x" data-acc-close="1">${ACC_ICONS.close}</button>
          </div>
          ${reasonMsg ? `<div class="acc-reason-banner">${escapeHtml(reasonMsg)}</div>` : ''}
          ${!configured ? `<div class="acc-reason-banner">Uzupełnij obiekt <strong>FIREBASE_CONFIG</strong> na górze pliku <code>js/accounts.js</code>, aby włączyć logowanie.</div>` : ''}
          <div class="acc-tabs">
            <button type="button" class="acc-tab ${!isReg ? 'active' : ''}" id="acc-tab-login">Logowanie</button>
            <button type="button" class="acc-tab ${isReg ? 'active' : ''}" id="acc-tab-reg">Rejestracja</button>
          </div>
          <form id="acc-auth-form">
            <div class="acc-field">
              <label for="acc-email">E-mail</label>
              <input id="acc-email" type="email" required placeholder="twoj@email.pl" autocomplete="email">
            </div>
            <div class="acc-field">
              <label for="acc-pass">Hasło (min. 6 znaków)</label>
              <input id="acc-pass" type="password" required minlength="6" placeholder="••••••••" autocomplete="${isReg ? 'new-password' : 'current-password'}">
            </div>
            ${isReg ? `
              <div class="acc-field">
                <label for="acc-cc-nick">Nick na Chess.com (opcjonalnie — szybkie podpięcie)</label>
                <input id="acc-cc-nick" type="text" placeholder="np. Hikaru">
              </div>
            ` : ''}
            <button type="submit" class="acc-submit-btn">${isReg ? 'Załóż konto' : 'Zaloguj się'}</button>
          </form>
          <button type="button" class="acc-google-btn" id="acc-google-btn">Kontynuuj przez Google</button>
          <div class="acc-msg" id="acc-modal-msg"></div>
        </div>
      `;

      document.getElementById('acc-tab-login').addEventListener('click', () => { modalMode = 'login'; renderForm(); });
      document.getElementById('acc-tab-reg').addEventListener('click', () => { modalMode = 'register'; renderForm(); });

      document.getElementById('acc-auth-form').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const msgEl = document.getElementById('acc-modal-msg');
        if (!configured || !auth) { msgEl.textContent = 'Najpierw wpisz dane Firebase w js/accounts.js.'; return; }
        const email = document.getElementById('acc-email').value.trim();
        const pass = document.getElementById('acc-pass').value;
        const ccNickEl = document.getElementById('acc-cc-nick');
        const ccNick = ccNickEl ? ccNickEl.value.trim() : '';
        msgEl.className = 'acc-msg';
        msgEl.textContent = 'Łączenie...';

        try {
          if (isReg) {
            const cred = await auth.createUserWithEmailAndPassword(email, pass);
            currentUser = cred.user;
            userProfile = await loadOrCreateProfile(cred.user);
            if (ccNick) {
              try { await saveChessComUsername(ccNick); } catch (e) {}
            }
          } else {
            await auth.signInWithEmailAndPassword(email, pass);
          }
          closeModal();
        } catch (err) {
          msgEl.textContent = err.message || 'Błąd logowania.';
        }
      });

      document.getElementById('acc-google-btn').addEventListener('click', async () => {
        const msgEl = document.getElementById('acc-modal-msg');
        if (!configured || !auth) { msgEl.textContent = 'Najpierw wpisz dane Firebase w js/accounts.js.'; return; }
        try {
          const provider = new firebase.auth.GoogleAuthProvider();
          await auth.signInWithPopup(provider);
          closeModal();
        } catch (err) {
          msgEl.textContent = err.message || 'Nie udało się zalogować przez Google.';
        }
      });
    };

    renderForm();
  }

  function openProfileModal() {
    if (!isLoggedIn()) { openAuthModal(); return; }
    const bg = ensureModal();
    bg.classList.remove('hidden');
    const tree = getTreeState();
    const solvedRungs = resolveSolvedCount(tree);
    const div = resolveDivisionBadge(tree);
    const linked = getLinkedNick();

    bg.innerHTML = `
      <div class="acc-modal-card">
        <div class="acc-modal-head">
          <span class="acc-modal-title">Twoje konto</span>
          <button type="button" class="acc-modal-x" data-acc-close="1">${ACC_ICONS.close}</button>
        </div>
        <div class="acc-profile-stats">
          <div class="acc-stat-box">
            <div class="acc-stat-val" style="color:${div.color};">${div.name}</div>
            <div class="acc-stat-lbl">${div.ptsInDiv ?? 0}/250 pkt w dywizji</div>
          </div>
          <div class="acc-stat-box">
            <div class="acc-stat-val">${div.totalPoints ?? resolvePoints(tree)}</div>
            <div class="acc-stat-lbl">Łącznie pkt (${solvedRungs} zadań)</div>
          </div>
        </div>
        <form id="acc-link-form">
          <div class="acc-field">
            <label for="acc-link-cc">Podpięte konto Chess.com</label>
            <input id="acc-link-cc" type="text" value="${escapeHtml(linked)}" placeholder="Wpisz swój nick z Chess.com">
          </div>
          <button type="submit" class="acc-submit-btn">Zapisz konto Chess.com</button>
        </form>
        <button type="button" class="acc-danger-btn" id="acc-logout-btn">Wyloguj się</button>
        <div class="acc-msg" id="acc-prof-msg"></div>
      </div>
    `;

    document.getElementById('acc-link-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const msgEl = document.getElementById('acc-prof-msg');
      const nick = document.getElementById('acc-link-cc').value.trim();
      msgEl.className = 'acc-msg';
      msgEl.textContent = 'Sprawdzam konto Chess.com...';
      try {
        await saveChessComUsername(nick);
        msgEl.className = 'acc-msg ok';
        msgEl.textContent = 'Podpięto konto! Twoje mecze są gotowe w Przeglądzie partii.';
        setTimeout(closeModal, 700);
      } catch (err) {
        msgEl.textContent = err.message;
      }
    });

    document.getElementById('acc-logout-btn').addEventListener('click', async () => {
      if (auth) await auth.signOut();
      closeModal();
    });
  }

  function init() {
    injectStyles();
    renderTopbar();
    if (!isConfigReady()) {
      configured = false;
      notifyListeners();
      return;
    }
    configured = true;
    app = firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG);
    auth = firebase.auth();
    db = firebase.firestore();

    auth.onAuthStateChanged(async (user) => {
      currentUser = user || null;
      if (user) {
        try {
          userProfile = await loadOrCreateProfile(user);
        } catch (err) {
          console.error('Błąd odczytu profilu:', err);
          userProfile = { displayName: user.displayName || 'Gracz', chessComUsername: '', tree: defaultTreeState() };
        }
        notifyListeners();
      } else {
        userProfile = null;
        notifyListeners();
      }
    });
  }

  return {
    init,
    isLoggedIn,
    getUser,
    getProfile,
    getLinkedNick,
    getDisplayName,
    openAuthModal,
    openProfileModal,
    saveChessComUsername,
    getTreeState,
    saveTreeState,
    saveLadderLeaderboard,
    getLadderLeaderboard,
    getDailyEntry,
    submitDailyEntry,
    getDailyLeaderboard,
    onAuthChange
  };
})();