const PZ_CHECK_SVG = `<svg class="pz-dot-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 12.8l4.2 4.3L18.8 7.6"/></svg>`;
const PZ_CROSS_SVG = `<svg class="pz-dot-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>`;
const PZ_LOCK_SVG = `<svg class="pz-dot-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>`;
const PZ_STAR_FILLED = `<svg class="pz-star-svg filled" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.4l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 16.95l-5.7 2.99 1.09-6.35-4.61-4.49 6.37-.93L12 2.4z"/></svg>`;
const PZ_STAR_EMPTY = `<svg class="pz-star-svg empty" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.4l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 16.95l-5.7 2.99 1.09-6.35-4.61-4.49 6.37-.93L12 2.4z"/></svg>`;
const PZ_GAME_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 22H5v-2h14v2M17.16 8.26A4.98 4.98 0 0 0 15 4.24V3h1V1H8v2h1v1.24a4.98 4.98 0 0 0-2.16 4.02c0 1.48.65 2.81 1.68 3.72L6.5 18h11l-2.02-6.02a4.97 4.97 0 0 0 1.68-3.72z"/></svg>`;
const PZ_BOLT_ICON = `<svg class="pz-badge-ico" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13L13 2Z"/></svg>`;
const PZ_EXIT_ICON = `<svg class="pz-exit-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;

const PZ_STORAGE_KEY = 'piotrek_used_puzzles_v4';

const TAG_EXPLANATIONS = {
  smotheredMate: 'klasyczny mat duszony — własne bierki zamykają króla w klatce bez ani jednego pola ucieczki',
  backRankMate: 'wykorzystanie słabości ostatniej linii, na której król utknął za murem własnych pionów',
  arabianMate: 'mat arabski — zgrana współpraca wieży i skoczka odcinająca królowi wszystkie pola',
  hookMate: 'mat hakowy, w którym wieża, skoczek i pion szczelnie zamykają króla',
  doubleCheck: 'podwójny szach — dwie figury atakują króla naraz, więc nie da się zasłonić ani zbić szachującej bierki',
  discoveredAttack: 'atak z odsłony — odejście jednej figury otwiera ogień stojącej za nią ciężkiej lub dalekosiężnej bierki',
  fork: 'podwójne uderzenie (widełki) na dwa ważne cele naraz, z których przeciwnik uratuje najwyżej jeden',
  pin: 'związanie unieruchamiające bierkę przeciwnika przed królem lub cenniejszą figurą',
  skewer: 'spaghetti przebijające cenniejszą figurę na linii i zgarniające to, co stoi za nią',
  trappedPiece: 'zamknięcie figury przeciwnika w pułapce, z której nie ma żadnego bezpiecznego pola ucieczki',
  deflection: 'odciągnięcie kluczowego obrońcy od pilnowania ważnego pola lub figury',
  capturingDefender: 'usunięcie obrońcy, po którym pilnowany cel zostaje całkowicie bez ochrony',
  attraction: 'zaciągnięcie figury lub króla rywala na nieszczęśliwe pole wprost pod decydujący cios',
  clearance: 'oczyszczenie pola lub linii dla kolejnej bierki wchodzącej z decydującym uderzeniem',
  interference: 'przesłonięcie linii obrony i odcięcie figur rywala od wzajemnej pomocy',
  intermezzo: 'ruch wtrącony (zwischenzug) z tempem przed oczywistym odbiciem, który psuje plany przeciwnika',
  quietMove: 'cichy ruch bez szacha i bicia, tworzący groźbę, przed którą rywal nie ma obrony',
  xRayAttack: 'atak rentgenowski — wykorzystanie nacisku przez stojącą na linii figurę',
  sacrifice: 'świadome poświęcenie materiału w zamian za forsownego mata albo jeszcze większy zysk',
  promotion: 'przeprowadzenie piona do pola przemiany i zdobycie decydującej przewagi siły',
  advancedPawn: 'wykorzystanie groźnego, daleko posuniętego wolnego piona wiążącego całą obronę rywala',
  kingsideAttack: 'bezpośredni szturm na zamek króla na skrzydle królewskim',
  queensideAttack: 'szybkie uderzenie na osłabione skrzydło hetmańskie',
  exposedKing: 'bezwzględne ukaranie odsłoniętego króla pozbawionego osłony pionów',
  defensiveMove: 'jedyny precyzyjny ruch obronny gaszący groźby przeciwnika i utrzymujący partię',
  hangingPiece: 'natychmiastowe wykorzystanie niebronionej bierki zostawionej przez przeciwnika',
  zugzwang: 'wpędzenie przeciwnika w zugzwang — każdy jego legalny ruch tylko pogarsza pozycję'
};

const PuzzleTrainer = (() => {
  let puzzles = [];
  let adaptiveThemeSlots = [];
  let adaptiveSlotsCount = 4;
  let skillLevel = 1;
  let lastLevelDeltaNote = '';
  let gameSectionIntroShown = false;
  let currentIdx = 0;
  let stepIdx = 0;
  let chess = null;
  let hintLevel = 0;
  let busy = false;
  let awaitingRetry = false;
  let evalToken = 0;
  let replyTimer = null;
  let setupTimer = null;
  let introTimer = null;
  let lastPuzzleMove = null;
  let hoverPreviewFen = null;
  let hoverPreviewLastMove = null;
  let pinnedPreviewFen = null;
  let pinnedPreviewLastMove = null;
  let pinnedPreviewFx = null;
  let savedFlipped = false;
  let usedBankKeys = loadUsedKeys();

  function fenShortKey(fen) {
    return String(fen || '').split(' ').slice(0, 4).join(' ');
  }

  function loadUsedKeys() {
    try {
      const raw = localStorage.getItem(PZ_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveUsedKey(fen) {
    const key = fenShortKey(fen);
    usedBankKeys.add(key);
    try {
      const arr = Array.from(usedBankKeys);
      const trimmed = arr.length > 6000 ? arr.slice(arr.length - 6000) : arr;
      localStorage.setItem(PZ_STORAGE_KEY, JSON.stringify(trimmed));
    } catch (e) {}
  }

  function clearUsedKeys() {
    usedBankKeys.clear();
    try { localStorage.removeItem(PZ_STORAGE_KEY); } catch (e) {}
  }

  function clearPreviews() {
    hoverPreviewFen = null;
    hoverPreviewLastMove = null;
    pinnedPreviewFen = null;
    pinnedPreviewLastMove = null;
    pinnedPreviewFx = null;
    State.hoverFx = null;
  }

  function renderStarsHtml(level, maxStars = 6) {
    const clamped = Math.max(1, Math.min(maxStars, Math.round(level || 1)));
    let html = '';
    for (let i = 1; i <= maxStars; i++) {
      html += i <= clamped ? PZ_STAR_FILLED : PZ_STAR_EMPTY;
    }
    return html;
  }

  function ensurePuzzleExtraStyles() {
    if (document.getElementById('pz-adaptive-extra-css')) return;
    const st = document.createElement('style');
    st.id = 'pz-adaptive-extra-css';
    st.textContent = `
      #view-puzzles.hidden {
        display: none !important;
      }
      .pz-level-inline {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        margin-left: 16px;
        background: none;
        border: none;
        padding: 0;
      }
      .pz-level-label {
        font-family: 'Montserrat', sans-serif;
        font-size: 13px;
        font-weight: 800;
        color: #c2beb8;
        letter-spacing: 0.2px;
      }
      .pz-stars-row {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .pz-star-svg {
        width: 20px;
        height: 20px;
        display: block;
      }
      .pz-star-svg.filled {
        color: #f6bf34;
        filter: drop-shadow(0 1px 4px rgba(246, 191, 52, 0.45));
      }
      .pz-star-svg.empty {
        color: rgba(255, 255, 255, 0.16);
      }
      .pz-game-tag-plain {
        margin-left: 16px;
        font-family: 'Montserrat', sans-serif;
        font-size: 13.5px;
        font-weight: 800;
        color: #98cc5c;
        letter-spacing: 0.2px;
      }
      #view-puzzles .puzzle-close-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-bottom: 3px solid #1b1917;
        background: linear-gradient(180deg, #3e3b37 0%, #2f2c29 100%);
        color: #e6e3de;
        font-family: 'Montserrat', sans-serif;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.2px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        cursor: pointer;
        transition: transform 0.08s ease, background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
      }
      #view-puzzles .puzzle-close-btn:hover {
        background: linear-gradient(180deg, #c94133 0%, #a52d21 100%);
        border-color: rgba(255, 130, 118, 0.42);
        border-bottom-color: #6e1a11;
        color: #ffffff;
        transform: translateY(-1px);
      }
      #view-puzzles .puzzle-close-btn:active {
        transform: translateY(1px);
        border-bottom-width: 1px;
      }
      .pz-exit-ico {
        width: 14px;
        height: 14px;
        display: block;
        flex-shrink: 0;
      }
      #view-puzzles .pz-meta-strip {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 10px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.025) 100%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
      }
      #view-puzzles .pz-turn-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 8px;
        font-family: 'Montserrat', sans-serif;
        font-size: 13px;
        font-weight: 900;
        letter-spacing: 0.2px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
      }
      #view-puzzles .pz-turn-pill.white {
        background: linear-gradient(180deg, #ffffff 0%, #eae6df 100%);
        color: #1c1a18;
        border: 1px solid rgba(255, 255, 255, 0.7);
      }
      #view-puzzles .pz-turn-pill.black {
        background: linear-gradient(180deg, #272522 0%, #141311 100%);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.28);
      }
      .pz-turn-swatch {
        width: 12px;
        height: 12px;
        border-radius: 3px;
        flex-shrink: 0;
      }
      .pz-turn-pill.white .pz-turn-swatch {
        background: #ffffff;
        border: 2px solid #2b2926;
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12);
      }
      .pz-turn-pill.black .pz-turn-swatch {
        background: #171614;
        border: 2px solid #e6e3de;
      }
      #view-puzzles .pz-source-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 11px;
        border-radius: 8px;
        font-family: 'Montserrat', sans-serif;
        font-size: 12.5px;
        font-weight: 800;
        letter-spacing: 0.2px;
        background: linear-gradient(180deg, rgba(129, 182, 76, 0.26) 0%, rgba(129, 182, 76, 0.14) 100%);
        color: #c9f29b;
        border: 1px solid rgba(150, 188, 75, 0.5);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
      }
      #view-puzzles .pz-source-pill.ext {
        background: linear-gradient(180deg, rgba(92, 155, 212, 0.28) 0%, rgba(65, 118, 168, 0.16) 100%);
        color: #cde8ff;
        border: 1px solid rgba(114, 178, 235, 0.52);
      }
      .pz-badge-ico {
        width: 14px;
        height: 14px;
        display: block;
        flex-shrink: 0;
      }
      #view-puzzles .pz-step-pill {
        margin-left: auto;
        padding: 5px 9px;
        border-radius: 7px;
        background: rgba(129, 182, 76, 0.14);
        border: 1px solid rgba(129, 182, 76, 0.34);
        color: #b4e67e;
        font-family: 'Montserrat', sans-serif;
        font-weight: 900;
        font-size: 12px;
      }
      #view-puzzles .pz-footer-links.right-only {
        justify-content: flex-end;
      }
      #view-puzzles .coach-kw.kw-pinned {
        box-shadow: 0 0 0 2px #2b2926, 0 2px 8px rgba(0, 0, 0, 0.25);
        background: rgba(129, 182, 76, 0.52);
        transform: translateY(-1px);
      }
      #view-puzzles .coach-kw.kw-warn.kw-pinned {
        background: rgba(255, 164, 89, 0.56);
      }
      .pz-dot.locked {
        opacity: 0.42;
        cursor: not-allowed;
        filter: grayscale(0.4);
      }
      .pz-dot.game-slot:not(.ok):not(.warn):not(.fail) {
        border-color: rgba(129, 182, 76, 0.52);
      }
      .pz-delta-pill {
        display: inline-flex;
        align-items: center;
        margin-left: 6px;
        padding: 1px 7px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 800;
        vertical-align: middle;
      }
      .pz-delta-pill.up-big { background: rgba(129, 182, 76, 0.24); color: #2b4d0e; }
      .pz-delta-pill.stay { background: rgba(120, 116, 110, 0.2); color: #47443f; }
      .pz-delta-pill.down { background: rgba(250, 65, 45, 0.2); color: #7a180d; }
      .pz-alt-badge {
        display: inline-flex;
        align-items: center;
        margin-right: 6px;
        padding: 2px 8px;
        border-radius: 6px;
        background: rgba(92, 139, 176, 0.22);
        border: 1px solid rgba(92, 139, 176, 0.46);
        color: #163a59;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        vertical-align: middle;
      }
      .pz-idea-note {
        margin-top: 5px;
        padding: 5px 8px;
        border-radius: 6px;
        background: rgba(92, 139, 176, 0.13);
        border-left: 3px solid #5c8bb0;
        font-size: 0.93em;
      }
      .pz-board-intro-overlay {
        position: absolute;
        inset: 0;
        z-index: 25;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at center, rgba(22, 20, 18, 0.72) 0%, rgba(16, 14, 12, 0.88) 100%);
        backdrop-filter: blur(3px);
        cursor: pointer;
        animation: pzOverlayFadeIn 0.24s ease forwards;
      }
      .pz-board-intro-overlay.leaving {
        animation: pzOverlayFadeOut 0.34s ease forwards;
      }
      .pz-board-intro-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 22px 34px;
        border-radius: 16px;
        background: linear-gradient(180deg, rgba(46, 43, 39, 0.96) 0%, rgba(30, 28, 25, 0.98) 100%);
        border: 1.5px solid rgba(150, 188, 75, 0.65);
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.68), 0 0 32px rgba(129, 182, 76, 0.24);
        animation: pzCardPopIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .pz-board-intro-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        background: linear-gradient(135deg, #98cc5c 0%, #6f9e39 100%);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 6px 18px rgba(129, 182, 76, 0.45);
      }
      .pz-board-intro-icon svg {
        width: 28px;
        height: 28px;
        display: block;
      }
      .pz-board-intro-title {
        font-family: 'Montserrat', 'Segoe UI', sans-serif;
        font-size: 22px;
        font-weight: 900;
        color: #ffffff;
        letter-spacing: 0.3px;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
      }
      .pz-board-intro-sub {
        font-family: 'Montserrat', 'Segoe UI', sans-serif;
        font-size: 12.5px;
        font-weight: 700;
        color: #b7d98b;
        letter-spacing: 0.2px;
        text-align: center;
      }
      @keyframes pzOverlayFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes pzOverlayFadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
      @keyframes pzCardPopIn {
        0% { opacity: 0; transform: translateY(14px) scale(0.88); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
    `;
    document.head.appendChild(st);
  }

  function removeBoardIntroOverlay() {
    const wrapper = document.getElementById('board-wrapper');
    if (wrapper) wrapper.querySelectorAll('.pz-board-intro-overlay').forEach(el => el.remove());
  }

  function clearTimers() {
    evalToken++;
    if (setupTimer) { clearTimeout(setupTimer); setupTimer = null; }
    if (replyTimer) { clearTimeout(replyTimer); replyTimer = null; }
    if (introTimer) { clearTimeout(introTimer); introTimer = null; }
    removeBoardIntroOverlay();
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function eloToLevel6(elo) {
    const r = parseInt(elo, 10) || 800;
    if (r < 600) return 1;
    if (r < 800) return 2;
    if (r < 1000) return 3;
    if (r < 1250) return 4;
    if (r < 1650) return 5;
    return 6;
  }

  function getBankPool() {
    return Array.isArray(window.PUZZLE_BANK) ? window.PUZZLE_BANK : [];
  }

  function isValidBankSpec(spec) {
    if (!spec || !spec.f || !Array.isArray(spec.p) || !spec.p.length) return false;
    try {
      const g = new Chess(spec.f);
      if (spec.s) {
        const sm = g.move({ from: spec.s.slice(0, 2), to: spec.s.slice(2, 4), promotion: spec.s[4] || 'q' });
        if (!sm) return false;
      }
      if (g.game_over()) return false;
      for (const u of spec.p) {
        if (!u || u.length < 4) return false;
        const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
        if (!mv) return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function buildSolutionSequence(fenStart, rawPv, maxUserMoves, needsFollowup) {
    const g = new Chess(fenStart);
    const effectiveMax = needsFollowup ? Math.max(2, maxUserMoves) : maxUserMoves;
    const maxPlies = effectiveMax * 2 - 1;
    const seq = [];
    for (let i = 0; i < Math.min((rawPv || []).length, maxPlies); i++) {
      const u = rawPv[i];
      if (!u || u.length < 4) break;
      const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
      if (!mv) break;
      seq.push({ uci: mv.from + mv.to + (mv.promotion || ''), san: mv.san, from: mv.from, to: mv.to, piece: mv.piece, captured: mv.captured || null });
      if (g.in_checkmate()) break;
      if (!needsFollowup && i === 0 && mv.captured && PIECE_VAL[mv.captured] >= 3) break;
    }
    if (seq.length > 1 && seq.length % 2 === 0) seq.pop();
    return seq;
  }

  function checkLineEndsInMate(fenStart, uciList) {
    try {
      const g = new Chess(fenStart);
      for (const u of (uciList || [])) {
        if (!u || u.length < 4) break;
        const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
        if (!mv) break;
        if (g.in_checkmate()) return true;
      }
      return g.in_checkmate();
    } catch (e) {
      return false;
    }
  }

  function getNonSpoilerGoal(theme, levelNum, tags = [], endsInMate = false) {
    if (theme === 'mate') return 'Znajdź mata!';
    if (tags.includes('defensiveMove')) return 'Znajdź najlepszą obronę!';

    let base = 'Wygraj materiał!';
    if (levelNum >= 5) base = 'Znajdź najlepszą kontynuację!';
    else if (theme === 'endgame') base = 'Znajdź wygrywający ruch w końcówce!';
    else if (theme === 'fork' || theme === 'pin' || theme === 'skewer' || theme === 'discovered' || theme === 'trapped') {
      base = 'Zdobądź figurę!';
    }

    if (endsInMate) {
      if (base === 'Zdobądź figurę!') return 'Zdobądź figurę i daj mata!';
      return 'Wygraj materiał i daj mata!';
    }
    return base;
  }

  function createExternalPuzzleEntry(spec, assignedLevel) {
    if (!isValidBankSpec(spec)) return null;
    const g = new Chess(spec.f);
    let fenSetup = null;
    let setupMove = null;
    if (spec.s) {
      fenSetup = spec.f;
      setupMove = g.move({ from: spec.s.slice(0, 2), to: spec.s.slice(2, 4), promotion: spec.s[4] || 'q' });
    }
    const fenStart = g.fen();
    const mover = g.turn();
    const maxMoves = Math.max(1, Math.ceil(spec.p.length / 2));
    const seq = buildSolutionSequence(fenStart, spec.p, maxMoves, spec.p.length >= 3);
    if (!seq.length) return null;

    const endsInMate = checkLineEndsInMate(fenStart, seq.map(s => s.uci)) || checkLineEndsInMate(fenStart, spec.p);
    const sign = mover === 'w' ? 1 : -1;
    const lvl = Math.max(1, Math.min(6, assignedLevel || spec.l || 1));
    const tags = Array.isArray(spec.g) ? spec.g.slice() : [];

    return {
      isExternal: true,
      isAdaptiveSlot: true,
      ready: true,
      level: lvl,
      ply: null,
      theme: spec.t,
      tags,
      rawBankFen: spec.f,
      colorToMove: mover,
      isPlayerSide: true,
      fenSetup,
      setupMove,
      fenStart,
      solution: seq,
      origSolution: seq.map(s => ({ ...s })),
      fullPv: spec.p.slice(),
      origFullPv: spec.p.slice(),
      altGoodUcis: [],
      evalBefore: {
        cp: 480 * sign,
        mate: endsInMate ? Math.ceil(seq.length / 2) * sign : null,
        lines: [{ uci: seq[0].uci, pv: spec.p.slice(), cp: 480 * sign, mate: null }]
      },
      motif: spec.m || 'Taktyka',
      goal: getNonSpoilerGoal(spec.t, lvl, tags, endsInMate),
      customExplanation: spec.e || '',
      status: 'pending',
      mistakes: 0,
      maxHintUsed: 0,
      usedHint: false,
      usedAlternative: false,
      solvedAsAlternative: false,
      altNotes: []
    };
  }

  function pickAdaptiveBankPuzzle(targetLevel, preferredTheme) {
    const bank = getBankPool();
    if (!bank.length) return null;
    const lvl = Math.max(1, Math.min(6, Math.round(targetLevel)));

    const tryPick = (filterFn) => {
      const pool = shuffleArray(bank.filter(s => !usedBankKeys.has(fenShortKey(s.f)) && filterFn(s)));
      for (const spec of pool) {
        const entry = createExternalPuzzleEntry(spec, lvl);
        if (entry) {
          saveUsedKey(spec.f);
          return entry;
        }
      }
      return null;
    };

    if (preferredTheme) {
      const hit1 = tryPick(s => s.l === lvl && s.t === preferredTheme);
      if (hit1) return hit1;
      const hit2 = tryPick(s => Math.abs((s.l || 1) - lvl) <= 1 && s.t === preferredTheme);
      if (hit2) return hit2;
      const hit3 = tryPick(s => s.t === preferredTheme);
      if (hit3) return hit3;
    }

    const hit4 = tryPick(s => s.l === lvl);
    if (hit4) return hit4;

    const hit5 = tryPick(s => Math.abs((s.l || 1) - lvl) <= 1);
    if (hit5) return hit5;

    const hit6 = tryPick(() => true);
    if (hit6) return hit6;

    clearUsedKeys();
    return (preferredTheme && tryPick(s => s.l === lvl && s.t === preferredTheme))
      || tryPick(s => s.l === lvl)
      || tryPick(() => true);
  }

  function analyzeConcretePuzzleMotif(fenBefore, rawPv, evalBefore, colorToMove) {
    if (!rawPv || !rawPv.length) return null;
    const bestUci = rawPv[0];
    const g = new Chess(fenBefore);
    const m = g.move({ from: bestUci.slice(0, 2), to: bestUci.slice(2, 4), promotion: bestUci[4] || 'q' });
    if (!m) return null;

    const fenAfter = g.fen();
    const inCheckAfter = g.in_check();
    const enemy = colorToMove === 'w' ? 'b' : 'w';
    const sign = colorToMove === 'w' ? 1 : -1;
    const mateIn = evalBefore.mate !== null && evalBefore.mate * sign > 0 ? Math.abs(evalBefore.mate) : null;
    const pvSim = simulatePvExchange(fenBefore, rawPv, colorToMove, 8);
    const netGain = pvSim.netDeltaAfterExchange;
    const mat = materialBalance(fenBefore);
    const isEndgame = (mat.w + mat.b) <= 24;

    if (g.in_checkmate() || mateIn === 1) {
      return { theme: 'mate', motif: 'Mat w 1 ruchu', goal: 'Znajdź mata!', tags: ['mateIn1'], concrete: true, needsFollowup: false, netGain };
    }
    if (mateIn && mateIn <= 3) {
      return { theme: 'mate', motif: `Forsowny mat w ${mateIn} ruchach`, goal: 'Znajdź mata!', tags: [`mateIn${mateIn}`], concrete: true, needsFollowup: true, netGain };
    }
    if (detectDoubleCheck(fenAfter, m)) {
      return { theme: 'discovered', motif: 'Podwójny szach', goal: 'Znajdź najlepszy ruch!', tags: ['doubleCheck'], concrete: true, needsFollowup: true, netGain };
    }
    if (findDiscoveredCheckInfo(fenAfter, m)) {
      return { theme: 'discovered', motif: 'Szach z odsłony', goal: 'Zdobądź figurę!', tags: ['discoveredAttack'], concrete: true, needsFollowup: true, netGain };
    }
    if (detectForkDetails(fenAfter, m).isStrong) {
      return { theme: 'fork', motif: 'Mocne widełki', goal: 'Zdobądź figurę!', tags: ['fork'], concrete: true, needsFollowup: true, netGain };
    }
    const ps = detectPinOrSkewer(fenAfter, m);
    if (ps.pin) {
      return { theme: 'pin', motif: 'Związanie', goal: 'Zdobądź figurę!', tags: ['pin'], concrete: true, needsFollowup: true, netGain };
    }
    if (ps.skewer) {
      return { theme: 'skewer', motif: 'Spaghetti', goal: 'Zdobądź figurę!', tags: ['skewer'], concrete: true, needsFollowup: true, netGain };
    }
    if (!inCheckAfter) {
      const trap = detectTrappedPieceAfterRefutation(fenAfter, enemy, null);
      if (trap && trap.isAttacked) {
        return { theme: 'trapped', motif: 'Pułapka na figurę', goal: 'Zdobądź figurę!', tags: ['trappedPiece'], concrete: true, needsFollowup: true, netGain };
      }
    }
    const discAtk = findDiscoveredAttackInfo(fenBefore, fenAfter, m);
    if (discAtk && (netGain >= 2 || inCheckAfter)) {
      return { theme: 'discovered', motif: 'Atak z odsłony', goal: 'Zdobądź figurę!', tags: ['discoveredAttack'], concrete: true, needsFollowup: true, netGain };
    }
    if (m.promotion || (isEndgame && netGain >= 2)) {
      return { theme: 'endgame', motif: m.promotion ? 'Promocja piona' : 'Technika końcówki', goal: 'Wygraj materiał!', tags: [m.promotion ? 'promotion' : 'endgame'], concrete: true, needsFollowup: !m.promotion, netGain };
    }
    if (m.captured && PIECE_VAL[m.captured] >= 3 && seeOnSquare(new Chess(fenBefore), m.to, 0) >= 2) {
      return { theme: 'king_attack', motif: 'Darmowa figura', goal: 'Zdobądź figurę!', tags: ['hangingPiece'], concrete: true, needsFollowup: false, netGain };
    }
    if (netGain >= 3) {
      const isSacFirst = seeOnSquare(new Chess(fenAfter), m.to, 0) >= 2;
      return {
        theme: isSacFirst ? 'sacrifice' : 'deflection',
        motif: isSacFirst ? 'Poświęcenie taktyczne' : 'Kombinacja taktyczna',
        goal: 'Wygraj materiał!',
        tags: isSacFirst ? ['sacrifice'] : ['deflection'],
        concrete: true,
        needsFollowup: true,
        netGain
      };
    }
    return { theme: 'king_attack', motif: 'Ruch pozycyjny', goal: '', tags: [], concrete: false, needsFollowup: false, netGain };
  }

  function inferMistakeTrainingTheme(entry) {
    const mover = entry.moveObj.color;
    const opp = mover === 'w' ? 'b' : 'w';
    const bestPv = entry.evalBefore?.lines?.[0]?.pv || [];
    const missedInfo = analyzeConcretePuzzleMotif(entry.fenBefore, bestPv, entry.evalBefore, mover);
    if (missedInfo && missedInfo.concrete) return missedInfo.theme;

    const oppPv = entry.evalAfter?.lines?.[0]?.pv || [];
    const allowedInfo = analyzeConcretePuzzleMotif(entry.fenAfter, oppPv, entry.evalAfter, opp);
    if (allowedInfo && allowedInfo.concrete) return allowedInfo.theme;

    if (entry.allowedMate || entry.walkedIntoMate3 || entry.motifsData?.missedMateIn) return 'mate';
    if (entry.motifsData?.hangingSelf?.length > 0) return 'king_attack';
    if (getGamePhase(entry.ply, entry.fenBefore) === 'endgame') return 'endgame';
    return 'deflection';
  }

  function describePuzzleStepReason(fenBefore, mv, fenAfter, solverColor, stepIndex, pzTags, nextMv) {
    const gAfter = new Chess(fenAfter);
    const enemy = mv.color === 'w' ? 'b' : 'w';
    const isSolver = mv.color === solverColor;

    if (gAfter.in_checkmate()) {
      if (pzTags.includes('smotheredMate')) return 'daje klasycznego mata duszonego';
      if (pzTags.includes('backRankMate')) return 'daje mata na ostatniej linii';
      if (pzTags.includes('arabianMate')) return 'domyka mata arabskiego';
      return 'daje mata i kończy partię';
    }
    if (detectDoubleCheck(fenAfter, mv)) return 'daje podwójny szach, przed którym ratuje tylko ucieczka królem';
    const dc = findDiscoveredCheckInfo(fenAfter, mv);
    if (dc) return `odsłania szacha ${pf(dc.attackerType, 'ins')} z ${dc.attackerSq}`;
    const fk = detectForkDetails(fenAfter, mv);
    if (fk.isStrong && fk.targets.length >= 2) return `zakłada widełki na ${fk.targets[0].text} oraz ${fk.targets[1].text}`;
    const ps = detectPinOrSkewer(fenAfter, mv);
    if (ps.pin) return `wiąże ${pf(ps.pin.target.type, 'acc')} na ${ps.pin.target.sq} do ${pf(ps.pin.behind.type, 'gen')}`;
    if (ps.skewer) return `wkręca spaghetti na ${pf(ps.skewer.behind.type, 'acc')} (${ps.skewer.behind.sq})`;
    if (!gAfter.in_check()) {
      const tr = detectTrappedPieceAfterRefutation(fenAfter, enemy, null);
      if (tr && tr.isAttacked) return `zamyka ${pf(tr.piece, 'acc')} na ${tr.sq} w pułapce bez bezpiecznej ucieczki`;
    }
    const da = findDiscoveredAttackInfo(fenBefore, fenAfter, mv);
    if (da) return `odsłania atak ${pf(da.attackerType, 'gen')} z ${da.attackerSq} na ${pf(da.targetType, 'acc')} (${da.targetSq})`;

    if (isSolver) {
      const isSacMove = PIECE_VAL[mv.piece] >= 3 && seeOnSquare(new Chess(fenAfter), mv.to, 0) >= 2;
      if (mv.promotion) return `promuje piona na ${pf(mv.promotion, 'acc')} z ogromną przewagą`;
      if (gAfter.in_check() && nextMv && nextMv.piece === 'k' && !nextMv.captured) {
        return `daje szacha i spycha króla na niekorzystne pole ${nextMv.to}`;
      }
      if (stepIndex === 0 && isSacMove) {
        if (pzTags.includes('deflection')) return `poświęca ${pf(mv.piece, 'acc')}, żeby odciągnąć obrońcę rywala od kluczowego pola`;
        if (pzTags.includes('attraction')) return `poświęca ${pf(mv.piece, 'acc')}, wciągając figurę rywala na pole ${mv.to} prosto pod kolejny cios`;
        if (pzTags.includes('clearance')) return `oddaje ${pf(mv.piece, 'acc')}, żeby zwolnić linię pod decydujący atak`;
        if (pzTags.includes('interference')) return `przesłania linię obrony przeciwnika poświęceniem na ${mv.to}`;
        return `poświęca ${pf(mv.piece, 'acc')}, żeby rozbić obronę i wymusić wygrywającą kontynuację`;
      }
      if (stepIndex === 0 && pzTags.includes('capturingDefender') && mv.captured) {
        return `likwiduje kluczowego obrońcę (${pf(mv.captured, 'acc')} na ${mv.to}), zostawiając resztę obozu bez ochrony`;
      }
      if (stepIndex === 0 && pzTags.includes('deflection')) return `zmusza figurę przeciwnika do zejścia z linii obrony`;
      if (stepIndex === 0 && pzTags.includes('attraction')) return `zwabia króla lub figurę rywala na wrażliwe pole ${mv.to}`;
      if (stepIndex === 0 && pzTags.includes('intermezzo')) return `wtrąca niespodziewany ruch z tempem (zwischenzug), zanim wróci do głównej wymiany`;
      if (stepIndex === 0 && pzTags.includes('quietMove') && !mv.captured && !gAfter.in_check()) return `gra cichy ruch na ${mv.to}, tworząc groźbę, przed którą rywal nie ma obrony`;
      if (stepIndex === 0 && pzTags.includes('interference')) return `przecina linię komunikacji między figurami obronnymi rywala`;
      if (stepIndex === 0 && pzTags.includes('clearance')) return `zwalnia kluczowe pole ${mv.from} lub linię dla następnej figury`;
      if (stepIndex === 0 && pzTags.includes('defensiveMove')) return `jako jedyny gasi groźby rywala i stabilizuje pozycję`;
      if (mv.captured && PIECE_VAL[mv.captured] >= 3) return `zgarnia ${pf(mv.captured, 'acc')} i realizuje przewagę materialną`;
      if (gAfter.in_check()) return 'daje forsownego szacha i odbiera rywalowi wybór';
      if (mv.piece === 'p' && ['2', '7'].includes(mv.to[1])) return 'podprowadza wolnego piona o krok od promocji';
      return 'utrzymuje forsowną presję, przed którą przeciwnik nie ma obrony';
    }

    if (mv.captured && nextMv && nextMv.to !== mv.to) {
      return `przyjmuje ofiarę na ${mv.to}, ale zostawia bez ochrony kluczowe pole`;
    }
    if (mv.captured) return `próbuje odbić na ${mv.to}`;
    if (mv.piece === 'k') return 'ucieka królem spod ognia';
    return 'to jedyna sensowna próba obrony przeciwnika';
  }

  function makeStepKw(label, cls, arrows, highlights, previewFenStr, fromToStr) {
    const fxPayload = encodeURIComponent(JSON.stringify({ arrows, highlights }));
    const fenAttr = previewFenStr ? ` data-preview-fen="${encodeURIComponent(previewFenStr)}"` : '';
    const lastAttr = fromToStr ? ` data-preview-last="${fromToStr}"` : '';
    return `<span class="coach-kw ${cls || ''}" data-fx="${fxPayload}"${fenAttr}${lastAttr}>${label}</span>`;
  }

  function buildTagConceptSentence(tags) {
    for (const t of (tags || [])) {
      if (TAG_EXPLANATIONS[t]) {
        return `<div class="pz-idea-note"><strong>Główna idea:</strong> ${TAG_EXPLANATIONS[t]}.</div>`;
      }
    }
    return '';
  }

  function buildPuzzleExplanationHtml(pz) {
    const baseSolution = (pz.origSolution && pz.origSolution.length) ? pz.origSolution : pz.solution;
    const first = baseSolution[0];
    if (!first) return '';
    const pzTags = Array.isArray(pz.tags) ? pz.tags : [];
    const pvFull = (pz.origFullPv && pz.origFullPv.length) ? pz.origFullPv : baseSolution.map(s => s.uci);
    const payoff = summarizePvPayoff(pz.fenStart, pvFull, pz.evalBefore, pz.colorToMove, true);

    const g = new Chess(pz.fenStart);
    const parsedSteps = [];
    const maxShow = Math.min(pvFull.length, Math.max(baseSolution.length, 6));

    for (let i = 0; i < maxShow; i++) {
      const u = pvFull[i];
      if (!u || u.length < 4) break;
      const fenBeforeStep = g.fen();
      const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
      if (!mv) break;
      parsedSteps.push({ u, mv, fenBeforeStep, fenAfterStep: g.fen() });
      if (g.in_checkmate()) break;
    }

    const firstStepAfterFen = parsedSteps[0] ? parsedSteps[0].fenAfterStep : pz.fenStart;
    const firstArr = [{ from: first.from, to: first.to, color: 'rgba(129, 182, 76, 0.95)' }];
    const firstHl = [{ sq: first.to, color: 'rgba(129, 182, 76, 0.4)' }];
    const firstNat = describeMoveNatural(pz.fenStart, first.uci, 'inf');
    const moveKw = makeStepKw(`${firstNat} (${first.san})`, '', firstArr, firstHl, firstStepAfterFen, first.from + first.to);

    const altNoteHtml = (pz.usedAlternative && pz.altNotes && pz.altNotes.length)
      ? `<div class="pz-idea-note"><strong>Twoja alternatywa:</strong> ${pz.altNotes.map(n => `<strong>${n.playedSan}</strong> zamiast głównego <strong>${n.bestSan}</strong>`).join(', ')} — Stockfish potwierdził, że to również skutecznie realizuje cel, choć poniżej masz wzorcową linię Lichess.</div>`
      : '';

    if (pz.customExplanation) {
      const seqStr = baseSolution.map(s => s.san).join(' → ');
      return `${altNoteHtml}
              <div><strong>Kluczowy ruch:</strong> ${moveKw}.</div>
              <div style="margin-top:5px;">${pz.customExplanation}</div>
              ${baseSolution.length > 1 ? `<div style="margin-top:5px;"><strong>Pełna linia:</strong> <span style="color:#4f7728;font-weight:800;">${seqStr}</span></div>` : ''}`;
    }

    const stepLines = parsedSteps.map((st, i) => {
      const isSolverMove = st.mv.color === pz.colorToMove;
      const actor = isSolverMove ? 'Ty' : 'Rywal';
      const stepNat = describeMoveNatural(st.fenBeforeStep, st.u, isSolverMove ? '2nd' : '3rd');
      const nextMv = parsedSteps[i + 1] ? parsedSteps[i + 1].mv : null;
      const reason = describePuzzleStepReason(st.fenBeforeStep, st.mv, st.fenAfterStep, pz.colorToMove, i, pzTags, nextMv);
      const stepArr = [{ from: st.mv.from, to: st.mv.to, color: isSolverMove ? 'rgba(129, 182, 76, 0.95)' : 'rgba(255, 164, 89, 0.92)' }];
      const stepHl = [{ sq: st.mv.to, color: isSolverMove ? 'rgba(129, 182, 76, 0.34)' : 'rgba(255, 164, 89, 0.34)' }];
      const kw = makeStepKw(`${stepNat} (${st.mv.san})`, isSolverMove ? '' : 'kw-warn', stepArr, stepHl, st.fenAfterStep, st.mv.from + st.mv.to);
      return `<li><strong>${i + 1}. ${actor}:</strong> ${kw} — ${reason}.</li>`;
    });

    const conceptBox = buildTagConceptSentence(pzTags);
    const payoffLine = pzTags.includes('defensiveMove')
      ? 'utrzymując bezpieczną pozycję'
      : payoff.outcomeText;

    return `
      ${altNoteHtml}
      <div><strong>Najlepsza linia (${first.san}):</strong> Trzeba ${moveKw} — ${payoffLine}.</div>
      ${conceptBox}
      ${stepLines.length ? `<ul class="pz-exp-list">${stepLines.join('')}</ul>` : ''}
    `;
  }

  function checkAndMarkAllCompleted() {
    if (puzzles.length > 0 && puzzles.every(p => p.ready && (p.status === 'solved' || p.status === 'revealed'))) {
      State.puzzlesCompleted = true;
      if (typeof updatePuzzleButtons === 'function') updatePuzzleButtons();
    }
  }

  function updateAdaptiveSkillAfterPuzzle(pz) {
    if (!pz || !pz.isAdaptiveSlot || pz.skillApplied) return;
    pz.skillApplied = true;

    const hints = pz.maxHintUsed || 0;
    if (pz.status === 'revealed' || hints >= 2) {
      skillLevel = Math.max(1, skillLevel - 1);
      lastLevelDeltaNote = '<span class="pz-delta-pill down">Poziom ↓</span>';
    } else if (hints === 1) {
      lastLevelDeltaNote = '<span class="pz-delta-pill stay">Poziom bez zmian</span>';
    } else {
      skillLevel = Math.min(6, skillLevel + 1);
      lastLevelDeltaNote = '<span class="pz-delta-pill up-big">Poziom ↑</span>';
    }

    const nextIdx = currentIdx + 1;
    if (nextIdx < adaptiveSlotsCount && puzzles[nextIdx] && puzzles[nextIdx].isAdaptiveSlot && !puzzles[nextIdx].ready) {
      const nextTheme = adaptiveThemeSlots[nextIdx] || null;
      const picked = pickAdaptiveBankPuzzle(skillLevel, nextTheme);
      if (picked) puzzles[nextIdx] = picked;
    }
  }

  function generateFromGame(moves, positions, summaryStats, playerColor) {
    ensurePuzzleExtraStyles();

    const playerElo = summaryStats
      ? (playerColor === 'w' ? summaryStats.wElo : summaryStats.bElo)
      : 800;
    skillLevel = Math.max(1, eloToLevel6(playerElo) - 1);
    lastLevelDeltaNote = '';
    gameSectionIntroShown = false;

    const playerErrorEntries = [];
    const playerMissGamePuzzles = [];
    const extraGamePuzzles = [];

    for (let i = 1; i < moves.length; i++) {
      const e = moves[i];
      const prev = moves[i - 1];
      if (e.cls === 'book' || e.cls === 'forced' || e.legalCount <= 2) continue;

      const mover = e.moveObj.color;
      const isPlayerSide = mover === playerColor;
      const isMistakeType = ['blunder', 'miss', 'mistake'].includes(e.cls);
      const isStrongTactic = ['brilliant', 'great'].includes(e.cls);

      if (isPlayerSide && isMistakeType) {
        const severity = e.cls === 'blunder' ? 3 : e.cls === 'miss' ? 2 : 1;
        playerErrorEntries.push({
          ply: e.ply,
          cls: e.cls,
          severity,
          cpLoss: e.cpLoss || 0,
          theme: inferMistakeTrainingTheme(e)
        });
      }

      const lines = e.evalBefore && e.evalBefore.lines ? e.evalBefore.lines : [];
      if (!lines.length || !lines[0].pv || !lines[0].pv.length) continue;
      if (!isMistakeType && !isStrongTactic) continue;

      const sign = mover === 'w' ? 1 : -1;
      const bestLine = lines[0];
      const secondLine = lines[1] || null;
      const bestCp = bestLine.cp * sign;
      const secondCp = secondLine ? secondLine.cp * sign : bestCp - 250;
      const bestIsMate = bestLine.mate !== null && bestLine.mate * sign > 0;
      const secondIsMate = secondLine && secondLine.mate !== null && secondLine.mate * sign > 0;
      const gapCp = bestIsMate ? (secondIsMate ? 0 : 999) : (bestCp - secondCp);

      if (!bestIsMate && gapCp < 165) continue;
      if (bestCp < -90 && !bestIsMate) continue;

      const info = analyzeConcretePuzzleMotif(e.fenBefore, bestLine.pv, e.evalBefore, mover);
      if (!info || !info.concrete) continue;

      let targetMoves = 2;
      if (bestIsMate && Math.abs(bestLine.mate) <= 3) targetMoves = Math.min(3, Math.abs(bestLine.mate));
      const seq = buildSolutionSequence(e.fenBefore, bestLine.pv, targetMoves, info.needsFollowup);
      if (!seq.length) continue;

      const endsInMate = checkLineEndsInMate(e.fenBefore, seq.map(s => s.uci)) || bestIsMate;
      let goalText = info.goal;
      if (endsInMate && info.theme !== 'mate') {
        if (goalText === 'Zdobądź figurę!') goalText = 'Zdobądź figurę i daj mata!';
        else goalText = 'Wygraj materiał i daj mata!';
      }

      const altGoodUcis = [];
      for (let li = 1; li < lines.length; li++) {
        const ln = lines[li];
        const lCp = ln.cp * sign;
        const lMate = ln.mate !== null && ln.mate * sign > 0;
        if ((lMate && bestIsMate) || (!bestIsMate && (bestCp - lCp) <= 85 && lCp >= 100)) {
          altGoodUcis.push(ln.uci);
        }
      }

      const priority = (e.cls === 'blunder' ? 100 : e.cls === 'miss' ? 94 : e.cls === 'mistake' ? 78 : 65) +
        (bestIsMate ? 25 : 0) + (info.netGain >= 3 ? 15 : 0) + Math.min(25, Math.round(e.cpLoss / 25));

      const item = {
        isExternal: false,
        isAdaptiveSlot: false,
        ready: true,
        level: null,
        ply: e.ply,
        theme: info.theme,
        tags: info.tags || [],
        colorToMove: mover,
        isPlayerSide,
        fenSetup: positions[i - 1] || null,
        setupMove: prev ? prev.moveObj : null,
        fenStart: e.fenBefore,
        solution: seq,
        origSolution: seq.map(s => ({ ...s })),
        fullPv: bestLine.pv.slice(),
        origFullPv: bestLine.pv.slice(),
        altGoodUcis,
        evalBefore: e.evalBefore,
        motif: info.motif,
        goal: goalText,
        priority,
        status: 'pending',
        mistakes: 0,
        maxHintUsed: 0,
        usedHint: false,
        usedAlternative: false,
        solvedAsAlternative: false,
        altNotes: []
      };

      if (isPlayerSide && isMistakeType) playerMissGamePuzzles.push(item);
      else extraGamePuzzles.push(item);
    }

    playerMissGamePuzzles.sort((a, b) => b.priority - a.priority);
    extraGamePuzzles.sort((a, b) => b.priority - a.priority);

    const gamePuzzles = [];
    const pushUniquePly = (list, limit) => {
      for (const c of list) {
        if (gamePuzzles.length >= limit) break;
        if (gamePuzzles.some(x => Math.abs(x.ply - c.ply) <= 2)) continue;
        gamePuzzles.push(c);
      }
    };
    pushUniquePly(playerMissGamePuzzles, 2);
    if (gamePuzzles.length < 2) pushUniquePly(extraGamePuzzles, 2);
    gamePuzzles.sort((a, b) => a.ply - b.ply);

    playerErrorEntries.sort((a, b) => (b.severity - a.severity) || (b.cpLoss - a.cpLoss));
    const dedupErrors = [];
    for (const err of playerErrorEntries) {
      if (dedupErrors.some(x => Math.abs(x.ply - err.ply) <= 2)) continue;
      dedupErrors.push(err);
    }

    const seriousErrors = dedupErrors.filter(e => e.severity >= 2);
    let sourceErrorThemes = [];
    if (seriousErrors.length === 1 && dedupErrors.length === 1) {
      sourceErrorThemes = [seriousErrors[0].theme];
    } else if (dedupErrors.length > 0) {
      sourceErrorThemes = dedupErrors.slice(0, 4).map(e => e.theme);
    } else if (gamePuzzles.length > 0) {
      sourceErrorThemes = gamePuzzles.map(p => p.theme);
    } else {
      sourceErrorThemes = shuffleArray(['mate', 'fork', 'pin', 'discovered']);
    }

    adaptiveSlotsCount = 4;
    adaptiveThemeSlots = [];
    for (let s = 0; s < adaptiveSlotsCount; s++) {
      adaptiveThemeSlots.push(sourceErrorThemes[s % sourceErrorThemes.length]);
    }

    const built = [];
    const firstAdaptive = pickAdaptiveBankPuzzle(skillLevel, adaptiveThemeSlots[0]);
    if (firstAdaptive) built.push(firstAdaptive);

    for (let s = 1; s < adaptiveSlotsCount; s++) {
      built.push({
        isExternal: true,
        isAdaptiveSlot: true,
        ready: false,
        level: null,
        status: 'locked'
      });
    }

    for (const gp of gamePuzzles) built.push(gp);

    puzzles = built;
    currentIdx = 0;
    return puzzles;
  }

  function showGameSituationAnimation(pz, onComplete) {
    removeBoardIntroOverlay();
    const wrapper = document.getElementById('board-wrapper');
    if (!wrapper) { onComplete(); return; }

    const moveNum = pz.ply ? Math.ceil(pz.ply / 2) : null;
    const subText = moveNum ? `Moment z ruchu ${moveNum}. — sprawdź, czy teraz to znajdziesz` : 'Sprawdź, czy teraz znajdziesz najlepsze zagranie';

    const overlay = document.createElement('div');
    overlay.className = 'pz-board-intro-overlay';
    overlay.innerHTML = `
      <div class="pz-board-intro-card">
        <div class="pz-board-intro-icon">${PZ_GAME_ICON}</div>
        <div class="pz-board-intro-title">Sytuacja z partii</div>
        <div class="pz-board-intro-sub">${subText}</div>
      </div>
    `;

    let finished = false;
    const finishNow = () => {
      if (finished) return;
      finished = true;
      if (introTimer) { clearTimeout(introTimer); introTimer = null; }
      overlay.classList.add('leaving');
      setTimeout(() => {
        overlay.remove();
        onComplete();
      }, 320);
    };

    overlay.addEventListener('click', finishNow);
    wrapper.appendChild(overlay);
    SoundFX.play('great');
    introTimer = setTimeout(finishNow, 1350);
  }

  function getCount() { return puzzles.length; }
  function getLevelMeta() { return { level: skillLevel, stars: renderStarsHtml(skillLevel, 6) }; }
  function isActive() { return State.mode === 'puzzles' && puzzles.length > 0; }
  function getCurrentFen() {
    if (hoverPreviewFen) return hoverPreviewFen;
    if (pinnedPreviewFen) return pinnedPreviewFen;
    return chess ? chess.fen() : null;
  }
  function getLastMove() {
    if (hoverPreviewFen) return hoverPreviewLastMove;
    if (pinnedPreviewFen) return pinnedPreviewLastMove;
    return lastPuzzleMove;
  }
  function canMove() {
    if (!isActive() || busy || awaitingRetry || currentIdx >= puzzles.length) return false;
    const pz = puzzles[currentIdx];
    return pz && pz.ready && pz.status !== 'solved' && pz.status !== 'revealed';
  }

  function ensurePuzzleView() {
    if (document.getElementById('view-puzzles')) return document.getElementById('view-puzzles');
    const reviewEl = document.getElementById('view-review');
    if (!reviewEl || !reviewEl.parentElement) return null;
    const div = document.createElement('div');
    div.id = 'view-puzzles';
    div.className = 'hidden';
    reviewEl.parentElement.appendChild(div);
    return div;
  }

  function renderView() {
    const container = ensurePuzzleView();
    if (!container) return;

    if (!puzzles.length) {
      container.innerHTML = `
        <div class="puzzle-card">
          <div class="puzzle-header-row">
            <span class="pz-title-txt">Zadania</span>
            <button type="button" class="puzzle-close-btn" data-pz-action="exit">${PZ_EXIT_ICON}<span>Wróć</span></button>
          </div>
          <p class="puzzle-empty-msg">Nie znaleziono pliku <strong>js/puzzle_bank.js</strong>. Uruchom najpierw <code>python build_lichess_puzzles.py</code>.</p>
        </div>`;
      return;
    }

    const allFinished = puzzles.every(p => p.ready && (p.status === 'solved' || p.status === 'revealed'));
    if (allFinished && currentIdx >= puzzles.length) {
      State.puzzlesCompleted = true;
      renderFinishSummary(container);
      return;
    }

    const pz = puzzles[currentIdx];
    const totalUserMoves = Math.ceil(pz.solution.length / 2);
    const doneUserMoves = Math.floor(stepIdx / 2);
    const sideLabel = pz.colorToMove === 'w' ? 'Ruch Białych' : 'Ruch Czarnych';
    const sourceLabel = pz.isAdaptiveSlot ? `Trening ${currentIdx + 1}/${adaptiveSlotsCount}` : `Sytuacja z partii`;
    const sourceIcon = pz.isAdaptiveSlot ? PZ_BOLT_ICON : `<span class="pz-badge-ico">${PZ_GAME_ICON}</span>`;

    const levelHeaderHtml = pz.isAdaptiveSlot
      ? `<div class="pz-level-inline" title="Poziom ${pz.level || 1}/6"><span class="pz-level-label">Poziom:</span><span class="pz-stars-row">${renderStarsHtml(pz.level || 1, 6)}</span></div>`
      : `<span class="pz-game-tag-plain">Z Twojej partii</span>`;

    const dotsHtml = puzzles.map((p, i) => {
      const isLocked = !p.ready;
      const cls = isLocked ? 'locked' : p.status === 'solved' ? (p.mistakes === 0 && !p.usedHint ? 'ok' : 'warn') : p.status === 'revealed' ? 'fail' : '';
      const extraCls = !p.isAdaptiveSlot ? 'game-slot' : '';
      const content = isLocked ? PZ_LOCK_SVG : p.status === 'solved' ? PZ_CHECK_SVG : p.status === 'revealed' ? PZ_CROSS_SVG : `<span>${i + 1}</span>`;
      const title = isLocked ? 'Odblokuje się po ukończeniu poprzedniego zadania' : (p.isAdaptiveSlot ? `Zadanie treningowe (Poziom ${p.level}/6)` : 'Sytuacja z Twojej partii');
      return `<button type="button" class="pz-dot ${cls} ${extraCls} ${i === currentIdx ? 'active' : ''}" data-pz-jump="${i}" ${isLocked ? 'disabled' : ''} title="${title}">${content}</button>`;
    }).join('');

    const isDone = pz.status === 'solved' || pz.status === 'revealed';
    const explanationBlock = isDone ? makeMoreBlock(buildPuzzleExplanationHtml(pz)) : '';
    const deltaBadge = (isDone && pz.isAdaptiveSlot && currentIdx < adaptiveSlotsCount - 1 && lastLevelDeltaNote) ? lastLevelDeltaNote : '';

    let coachMsg = '';
    if (pz.status === 'solved') {
      const bestLineTxt = (pz.origSolution || pz.solution).map(s => s.san).join(' → ');
      if (pz.usedAlternative) {
        const lastAlt = pz.altNotes && pz.altNotes.length ? pz.altNotes[pz.altNotes.length - 1] : null;
        const altDetail = lastAlt ? ` Twój ruch <strong>${lastAlt.playedSan}</strong> również spełnia cel (najlepszy wg Lichess: <strong>${lastAlt.bestSan}</strong>).` : ` Twoje zagranie również realizuje cel (najlepsza linia: <strong>${bestLineTxt}</strong>).`;
        coachMsg = `<span class="pz-alt-badge">Dobra alternatywa</span><strong>Zadanie rozwiązane!</strong>${altDetail}${deltaBadge}${explanationBlock}`;
      } else {
        coachMsg = `<strong>Brawo! Zadanie rozwiązane!</strong> ${pz.motif}: <strong>${bestLineTxt}</strong>.${deltaBadge}${explanationBlock}`;
      }
    } else if (pz.status === 'revealed') {
      const solTxt = (pz.origSolution || pz.solution).map(s => s.san).join(' → ');
      coachMsg = `Rozwiązanie (${pz.motif}): <strong>${solTxt}</strong>.${deltaBadge}${explanationBlock}`;
    } else if (pz.feedbackHtml) {
      coachMsg = pz.feedbackHtml;
    } else {
      const moveCountHint = totalUserMoves > 1 ? ` (${totalUserMoves} ruchy)` : '';
      coachMsg = `<strong>Cel:</strong> ${pz.goal}${moveCountHint}`;
    }

    const mood = pz.status === 'solved' ? 'brilliant' : pz.lastFeedbackType === 'wrong' ? 'blunder' : pz.lastFeedbackType === 'alt' ? 'thinking' : 'happy';

    let actionButtonsHtml = '';
    if (isDone) {
      actionButtonsHtml = `
        <button type="button" class="pz-btn primary" data-pz-action="next">${currentIdx < puzzles.length - 1 ? 'Następne zadanie ▶' : 'Zobacz wynik 🏆'}</button>
        <button type="button" class="pz-btn secondary" data-pz-action="retry">↻ Powtórz</button>
      `;
    } else if (awaitingRetry) {
      actionButtonsHtml = `
        <button type="button" class="pz-btn retry-pulse" data-pz-action="undo-wrong">↻ Spróbuj ponownie</button>
        <button type="button" class="pz-btn hint" data-pz-action="hint">💡 Podpowiedź</button>
      `;
    } else {
      actionButtonsHtml = `
        <button type="button" class="pz-btn hint" data-pz-action="hint">💡 ${hintLevel === 0 ? 'Podpowiedź' : 'Pokaż ruch'}</button>
        <button type="button" class="pz-btn secondary" data-pz-action="reveal">👁 Rozwiązanie</button>
      `;
    }

    const footerClass = pz.isExternal ? 'pz-footer-links right-only' : 'pz-footer-links';

    container.innerHTML = `
      <div class="puzzle-card">
        <div class="puzzle-header-row">
          <div class="pz-title-group">
            <span class="pz-title-txt">Zadania</span>
            ${levelHeaderHtml}
          </div>
          <button type="button" class="puzzle-close-btn" data-pz-action="exit">${PZ_EXIT_ICON}<span>Zakończ</span></button>
        </div>
        <div class="pz-dots-row">${dotsHtml}</div>
        <div class="pz-meta-strip">
          <span class="pz-turn-pill ${pz.colorToMove === 'w' ? 'white' : 'black'}"><span class="pz-turn-swatch"></span><span>${sideLabel}</span></span>
          <span class="pz-source-pill ${pz.isAdaptiveSlot ? 'ext' : ''}">${sourceIcon}<span>${sourceLabel}</span></span>
          <span class="pz-step-pill">${Math.min(doneUserMoves + (isDone ? 0 : 1), totalUserMoves)}/${totalUserMoves}</span>
        </div>
        <div class="pz-coach-row">
          <div class="pz-coach-avatar">${getCoachPiotrekSVG(mood)}</div>
          <div class="pz-coach-bubble ${pz.lastFeedbackType || ''} ${pz.status === 'solved' ? 'solved' : ''}">${coachMsg}</div>
        </div>
        <div class="pz-actions-row">${actionButtonsHtml}</div>
        <div class="${footerClass}">
          ${!pz.isExternal ? `<button type="button" class="pz-link-btn" data-pz-action="jump-game">Zobacz pozycję w partii</button>` : ''}
          <button type="button" class="pz-link-btn" data-pz-action="to-summary">Podsumowanie</button>
        </div>
      </div>
    `;
  }

  function renderFinishSummary(container) {
    const solved = puzzles.filter(p => p.status === 'solved').length;
    const clean = puzzles.filter(p => p.status === 'solved' && p.mistakes === 0 && !p.usedHint).length;
    const hasFailed = puzzles.some(p => p.status !== 'solved' || p.mistakes > 0);
    const mood = solved === puzzles.length ? 'brilliant' : solved >= Math.ceil(puzzles.length / 2) ? 'happy' : 'thinking';

    container.innerHTML = `
      <div class="puzzle-card">
        <div class="puzzle-header-row">
          <div class="pz-title-group">
            <span class="pz-title-txt">Wynik</span>
            <div class="pz-level-inline"><span class="pz-level-label">Poziom:</span><span class="pz-stars-row">${renderStarsHtml(skillLevel, 6)}</span></div>
          </div>
          <button type="button" class="puzzle-close-btn" data-pz-action="exit">${PZ_EXIT_ICON}<span>Zakończ</span></button>
        </div>
        <div class="pz-finish-score">${solved} / ${puzzles.length}</div>
        <div class="pz-finish-sub">Rozwiązanych zadań &bull; Bez błędów i podpowiedzi: <strong>${clean}</strong></div>
        <div class="pz-coach-row">
          <div class="pz-coach-avatar">${getCoachPiotrekSVG(mood)}</div>
          <div class="pz-coach-bubble solved">${
            solved === puzzles.length
              ? 'Komplet! Przeszedłeś wszystkie zadania treningowe i rozbroiłeś sytuacje z partii!'
              : solved > 0
              ? 'Dobra robota! Powtórz jeszcze te trudniejsze zadania, żeby motywy zostały w pamięci.'
              : 'Te taktyki bywają podchwytliwe — kliknij trzy kropki po zadaniu, sprawdź ruchy na szachownicy i spróbuj ponownie!'
          }</div>
        </div>
        <div class="pz-actions-row">
          ${hasFailed ? `<button type="button" class="pz-btn primary" data-pz-action="retry-missed">↻ Powtórz nieidealne</button>` : `<button type="button" class="pz-btn primary" data-pz-action="restart-all">↻ Zagraj serię od nowa</button>`}
          <button type="button" class="pz-btn secondary" data-pz-action="exit">Wróć do partii</button>
        </div>
      </div>
    `;
  }

  function playSetupOrShowPosition(pz) {
    if (pz.fenSetup && pz.setupMove && pz.status === 'pending') {
      chess = new Chess(pz.fenSetup);
      lastPuzzleMove = null;
      busy = true;
      renderBoard(false);
      renderView();
      setupTimer = setTimeout(() => {
        if (!isActive()) return;
        chess = new Chess(pz.fenStart);
        lastPuzzleMove = { from: pz.setupMove.from, to: pz.setupMove.to };
        busy = false;
        SoundFX.play(pz.setupMove.captured ? 'capture' : 'move');
        renderBoard(false);
      }, 320);
    } else {
      chess = new Chess(pz.fenStart);
      lastPuzzleMove = pz.setupMove ? { from: pz.setupMove.from, to: pz.setupMove.to } : null;
      busy = false;
      renderBoard(false);
      renderView();
    }
  }

  function loadPuzzle(index) {
    clearTimers();
    clearPreviews();
    if (!puzzles.length) return;
    if (index >= puzzles.length) {
      currentIdx = puzzles.length;
      State.lineFx = null;
      awaitingRetry = false;
      checkAndMarkAllCompleted();
      renderView();
      return;
    }

    if (puzzles[index] && !puzzles[index].ready) {
      if (index > 0 && puzzles[index - 1] && (puzzles[index - 1].status === 'solved' || puzzles[index - 1].status === 'revealed')) {
        const nextTheme = adaptiveThemeSlots[index] || null;
        const picked = pickAdaptiveBankPuzzle(skillLevel, nextTheme);
        if (picked) puzzles[index] = picked;
      } else {
        return;
      }
    }

    currentIdx = Math.max(0, index);
    const pz = puzzles[currentIdx];
    stepIdx = 0;
    hintLevel = 0;
    busy = false;
    awaitingRetry = false;
    lastLevelDeltaNote = '';
    pz.feedbackHtml = '';
    pz.lastFeedbackType = '';
    State.selectedSquare = null;
    State.lineFx = null;
    State.flipped = pz.colorToMove === 'b';

    renderEvalBar(pz.evalBefore.cp, pz.evalBefore.mate);

    if (!pz.isExternal && !gameSectionIntroShown) {
      gameSectionIntroShown = true;
      chess = new Chess(pz.fenSetup || pz.fenStart);
      lastPuzzleMove = null;
      busy = true;
      renderBoard(false);
      renderView();
      showGameSituationAnimation(pz, () => {
        if (!isActive() || currentIdx !== index) return;
        playSetupOrShowPosition(pz);
      });
      return;
    }

    playSetupOrShowPosition(pz);
  }

  function start(startIdx = 0) {
    if (!State.analysisComplete || !State.reviewCompleted) return;
    if (!puzzles.length) {
      alert('Brak załadowanych zadań. Uruchom skrypt build_lichess_puzzles.py.');
      return;
    }
    savedFlipped = State.flipped;
    exitLineExplorer();
    clearUserDrawings();
    State.exploring = false;
    switchMode('puzzles');
    loadPuzzle(startIdx);
  }

  function exit(targetMode = 'summary') {
    clearTimers();
    clearPreviews();
    busy = false;
    awaitingRetry = false;
    State.lineFx = null;
    State.flipped = savedFlipped;
    State.returnedFromPuzzles = true;
    checkAndMarkAllCompleted();
    switchMode(targetMode);
    goToMove(State.currentIndex, false);
  }

  function undoWrongMove() {
    if (!isActive() || !awaitingRetry || !chess) return;
    chess.undo();
    awaitingRetry = false;
    State.lineFx = null;
    State.selectedSquare = null;
    const pz = puzzles[currentIdx];
    if (pz) {
      pz.feedbackHtml = '';
      pz.lastFeedbackType = '';
      lastPuzzleMove = stepIdx > 0
        ? { from: pz.solution[stepIdx - 1].from, to: pz.solution[stepIdx - 1].to }
        : (pz.setupMove ? { from: pz.setupMove.from, to: pz.setupMove.to } : null);
    }
    renderBoard(false);
    renderView();
  }

  function giveHint() {
    if (!isActive() || busy || currentIdx >= puzzles.length) return;
    if (awaitingRetry) undoWrongMove();
    const pz = puzzles[currentIdx];
    if (!pz.ready || pz.status === 'solved' || pz.status === 'revealed') return;
    const expected = pz.solution[stepIdx];
    if (!expected) return;

    pz.usedHint = true;
    hintLevel = Math.min(2, hintLevel + 1);
    pz.maxHintUsed = Math.max(pz.maxHintUsed || 0, hintLevel);

    if (hintLevel === 1) {
      State.lineFx = { arrows: [], highlights: [{ sq: expected.from, color: 'rgba(247, 198, 49, 0.5)' }] };
      pz.feedbackHtml = `<strong>Podpowiedź 1/2:</strong> Motyw to <strong>${pz.motif}</strong>. Przyjrzyj się bierce na polu <strong>${expected.from}</strong>.`;
      pz.lastFeedbackType = 'alt';
    } else {
      const nat = describeMoveNatural(chess.fen(), expected.uci, 'inf');
      State.lineFx = {
        arrows: [{ from: expected.from, to: expected.to, color: 'rgba(129, 182, 76, 0.95)', width: 20 }],
        highlights: [{ sq: expected.from, color: 'rgba(129, 182, 76, 0.34)' }, { sq: expected.to, color: 'rgba(129, 182, 76, 0.44)' }]
      };
      pz.feedbackHtml = `<strong>Podpowiedź 2/2:</strong> Zagraj <strong>${nat}</strong> (${expected.san}).`;
      pz.lastFeedbackType = 'alt';
    }
    renderArrowsOnly();
    renderView();
  }

  function revealSolution() {
    if (!isActive() || currentIdx >= puzzles.length) return;
    clearTimers();
    clearPreviews();
    busy = false;
    awaitingRetry = false;
    const pz = puzzles[currentIdx];
    if (!pz.ready) return;
    if (pz.origSolution) pz.solution = pz.origSolution.map(s => ({ ...s }));
    pz.status = 'revealed';
    pz.usedHint = true;
    pz.maxHintUsed = 2;
    pz.lastFeedbackType = '';
    updateAdaptiveSkillAfterPuzzle(pz);
    checkAndMarkAllCompleted();

    chess = new Chess(pz.fenStart);
    const arrows = [];
    for (let i = 0; i < pz.solution.length; i++) {
      const st = pz.solution[i];
      chess.move({ from: st.from, to: st.to, promotion: st.uci[4] || 'q' });
      if (i < 3) {
        arrows.push({ from: st.from, to: st.to, color: i % 2 === 0 ? 'rgba(129, 182, 76, 0.92)' : 'rgba(255, 164, 89, 0.85)', width: i === 0 ? 20 : 15 });
      }
      lastPuzzleMove = { from: st.from, to: st.to };
    }
    stepIdx = pz.solution.length;
    State.lineFx = { arrows, highlights: [] };
    renderBoard(false);
    renderView();
  }

  function advanceAfterCorrectStep(pz, attempt, isAlternativeMove, expectedSan) {
    lastPuzzleMove = { from: attempt.from, to: attempt.to };
    hintLevel = 0;
    State.lineFx = { arrows: [], highlights: [{ sq: attempt.to, color: isAlternativeMove ? 'rgba(92, 139, 176, 0.48)' : 'rgba(129, 182, 76, 0.45)' }] };
    stepIdx++;

    if (chess.in_checkmate() || stepIdx >= pz.solution.length) {
      pz.status = 'solved';
      pz.lastFeedbackType = 'good';
      updateAdaptiveSkillAfterPuzzle(pz);
      checkAndMarkAllCompleted();
      busy = false;
      SoundFX.play('puzzle_done');
      renderBoard(false);
      renderView();
      return;
    }

    pz.feedbackHtml = isAlternativeMove
      ? `<span class="pz-alt-badge">Dobra alternatywa</span><strong>${attempt.san}</strong> również utrzymuje wygraną (najlepszy był <strong>${expectedSan}</strong>) — zobaczmy odpowiedź rywala...`
      : `<strong>Świetnie!</strong> ${attempt.san} trafia w punkt — zobaczmy odpowiedź rywala...`;
    pz.lastFeedbackType = 'good';
    SoundFX.play('puzzle_ok');
    busy = true;
    renderBoard(false);
    renderView();

    const oppMove = pz.solution[stepIdx];
    replyTimer = setTimeout(() => {
      if (!isActive() || !oppMove) return;
      const om = chess.move({ from: oppMove.from, to: oppMove.to, promotion: oppMove.uci[4] || 'q' });
      if (om) {
        lastPuzzleMove = { from: om.from, to: om.to };
        stepIdx++;
        State.lineFx = null;
        pz.feedbackHtml = `Rywal odpowiedział <strong>${om.san}</strong> — dokończ kombinację!`;
        pz.lastFeedbackType = '';
        SoundFX.play(om.captured ? 'capture' : 'move');
      }
      busy = false;
      renderBoard(false);
      renderView();
    }, 540);
  }

  function markAttemptWrong(pz, attempt, isNearMiss) {
    busy = false;
    awaitingRetry = true;
    lastPuzzleMove = { from: attempt.from, to: attempt.to };

    if (isNearMiss) {
      pz.feedbackHtml = `<strong>Niezła myśl (${attempt.san})!</strong> Ten ruch też ma sens, ale jest tu wyraźnie mocniejsza odpowiedź. Kliknij <strong>Spróbuj ponownie</strong>.`;
      pz.lastFeedbackType = 'alt';
      SoundFX.play('move');
      State.lineFx = { arrows: [], highlights: [{ sq: attempt.to, color: 'rgba(247, 198, 49, 0.48)' }] };
      renderBoard(false);
      renderView();
      return;
    }

    pz.mistakes++;
    pz.lastFeedbackType = 'wrong';
    const lostOnDest = seeOnSquare(chess, attempt.to, 0) >= 2;
    if (lostOnDest) {
      pz.feedbackHtml = `<strong>Nie tym razem (${attempt.san})</strong> — oddajesz tu materiał bez rekompensaty. Kliknij <strong>Spróbuj ponownie</strong>.`;
    } else {
      pz.feedbackHtml = `<strong>Nie to (${attempt.san})</strong> — po tym ruchu przeciwnik się wybroni. Kliknij <strong>Spróbuj ponownie</strong> albo użyj podpowiedzi.`;
    }
    SoundFX.play('puzzle_wrong');
    State.lineFx = { arrows: [], highlights: [{ sq: attempt.to, color: 'rgba(250, 65, 45, 0.48)' }] };
    renderBoard(false);
    renderView();
  }

  async function evaluateAlternativeWithStockfish(token, pz, fenBefore, attempt, attemptUci, expected) {
    try {
      const fenAfterAttempt = chess.fen();
      const gExp = new Chess(fenBefore);
      gExp.move({ from: expected.from, to: expected.to, promotion: expected.uci[4] || 'q' });
      const fenAfterExpected = gExp.fen();

      const evalAttempt = await EngineHub.analyze(fenAfterAttempt, 'branch');
      if (token !== evalToken || !isActive() || puzzles[currentIdx] !== pz) return;

      let evalExpected = expected.cachedEval || null;
      if (!evalExpected) {
        evalExpected = await EngineHub.analyze(fenAfterExpected, 'branch');
        if (token !== evalToken || !isActive() || puzzles[currentIdx] !== pz) return;
        expected.cachedEval = evalExpected;
      }

      const sign = pz.colorToMove === 'w' ? 1 : -1;
      const expCp = evalExpected.cp * sign;
      const expMate = evalExpected.mate !== null ? evalExpected.mate * sign : null;
      const attCp = evalAttempt.cp * sign;
      const attMate = evalAttempt.mate !== null ? evalAttempt.mate * sign : null;

      const isLastStep = stepIdx >= pz.solution.length - 1;
      const isDefense = (pz.tags || []).includes('defensiveMove');
      const attWinsMate = attMate !== null && attMate > 0;
      const expWinsMate = expMate !== null && expMate > 0;
      const dropCp = expCp - attCp;

      let isGoodAlt = false;
      if (expWinsMate) {
        if (attWinsMate && attMate <= expMate + 2) {
          isGoodAlt = true;
        } else if (pz.theme !== 'mate' && attMate === null && attCp >= 500 && isLastStep) {
          isGoodAlt = true;
        }
      } else if (isDefense) {
        if (attWinsMate || (attMate === null && dropCp <= 85 && attCp >= -85)) {
          isGoodAlt = true;
        }
      } else if (isLastStep) {
        if (attWinsMate || (attMate === null && ((dropCp <= 135 && attCp >= 160) || (attCp >= 400 && dropCp <= 240)))) {
          isGoodAlt = true;
        }
      } else {
        if ((attWinsMate && attMate <= 4) || (attMate === null && dropCp <= 95 && attCp >= 220)) {
          isGoodAlt = true;
        }
      }

      if (isGoodAlt) {
        pz.usedAlternative = true;
        pz.solvedAsAlternative = true;
        if (!Array.isArray(pz.altNotes)) pz.altNotes = [];
        pz.altNotes.push({ step: stepIdx, playedSan: attempt.san, bestSan: expected.san });

        if (!isLastStep) {
          const remainingMoves = Math.max(1, Math.ceil((pz.solution.length - 1 - stepIdx) / 2));
          const altPv = evalAttempt.lines && evalAttempt.lines[0] && Array.isArray(evalAttempt.lines[0].pv)
            ? evalAttempt.lines[0].pv
            : [];
          const gSim = new Chess(fenAfterAttempt);
          const dynamicTail = [];
          const maxTailPlies = remainingMoves * 2;
          for (let i = 0; i < Math.min(altPv.length, maxTailPlies); i++) {
            const u = altPv[i];
            if (!u || u.length < 4) break;
            const mv = gSim.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
            if (!mv) break;
            dynamicTail.push({ uci: mv.from + mv.to + (mv.promotion || ''), san: mv.san, from: mv.from, to: mv.to, piece: mv.piece, captured: mv.captured || null });
            if (gSim.in_checkmate()) break;
          }
          if (dynamicTail.length % 2 === 1) dynamicTail.pop();

          const currentStepObj = {
            uci: attemptUci,
            san: attempt.san,
            from: attempt.from,
            to: attempt.to,
            piece: attempt.piece,
            captured: attempt.captured || null
          };
          pz.solution = pz.solution.slice(0, stepIdx).concat([currentStepObj], dynamicTail);
        }

        advanceAfterCorrectStep(pz, attempt, true, expected.san);
        return;
      }

      const isNearMiss = (stepIdx === 0 && pz.altGoodUcis.includes(attemptUci))
        || (!expWinsMate && attMate === null && dropCp <= 210 && attCp >= 110);
      markAttemptWrong(pz, attempt, isNearMiss);
    } catch (err) {
      if (token !== evalToken || !isActive() || puzzles[currentIdx] !== pz) return;
      const isNearMiss = stepIdx === 0 && pz.altGoodUcis.includes(attemptUci);
      markAttemptWrong(pz, attempt, isNearMiss);
    }
  }

  function handleUserMove(fromSq, toSq) {
    if (!canMove()) return false;
    const pz = puzzles[currentIdx];
    const fenBefore = chess.fen();
    const attempt = chess.move({ from: fromSq, to: toSq, promotion: 'q' });
    if (!attempt) return false;

    const attemptUci = attempt.from + attempt.to + (attempt.promotion || '');
    const expected = pz.solution[stepIdx];
    State.selectedSquare = null;

    if (chess.in_checkmate() || (expected && attemptUci === expected.uci)) {
      advanceAfterCorrectStep(pz, attempt, false, expected ? expected.san : '');
      return true;
    }

    if (!expected) {
      markAttemptWrong(pz, attempt, false);
      return true;
    }

    busy = true;
    lastPuzzleMove = { from: attempt.from, to: attempt.to };
    pz.feedbackHtml = `Sprawdzam ruch <strong>${attempt.san}</strong> Stockfishem...`;
    pz.lastFeedbackType = 'alt';
    State.lineFx = { arrows: [], highlights: [{ sq: attempt.to, color: 'rgba(92, 139, 176, 0.42)' }] };
    renderBoard(false);
    renderView();

    const myToken = ++evalToken;
    evaluateAlternativeWithStockfish(myToken, pz, fenBefore, attempt, attemptUci, expected);
    return true;
  }

  function handlePanelClick(e) {
    const view = document.getElementById('view-puzzles');

    const kw = e.target.closest('.coach-kw[data-preview-fen]');
    if (kw) {
      const decodedFen = decodeURIComponent(kw.dataset.previewFen);
      const last = kw.dataset.previewLast;
      const nextLast = last && last.length >= 4 ? { from: last.slice(0, 2), to: last.slice(2, 4) } : null;
      let parsedFx = null;
      if (kw.dataset.fx) {
        try { parsedFx = JSON.parse(decodeURIComponent(kw.dataset.fx)); } catch (err) {}
      }

      const alreadyPinned = kw.classList.contains('kw-pinned');
      if (view) view.querySelectorAll('.coach-kw.kw-pinned').forEach(el => el.classList.remove('kw-pinned'));

      if (alreadyPinned) {
        clearPreviews();
      } else {
        kw.classList.add('kw-pinned');
        pinnedPreviewFen = decodedFen;
        pinnedPreviewLastMove = nextLast;
        pinnedPreviewFx = parsedFx;
        hoverPreviewFen = null;
        hoverPreviewLastMove = null;
        State.hoverFx = parsedFx;
      }
      renderBoard(false);
      return;
    }

    const moreBtn = e.target.closest('.coach-more-btn');
    if (moreBtn) {
      const box = moreBtn.nextElementSibling;
      if (box && box.classList.contains('coach-more-content')) {
        const isOpen = box.classList.toggle('open');
        moreBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        moreBtn.style.opacity = isOpen ? '0.65' : '1';
        if (!isOpen && pinnedPreviewFen) {
          if (view) view.querySelectorAll('.coach-kw.kw-pinned').forEach(el => el.classList.remove('kw-pinned'));
          clearPreviews();
          renderBoard(false);
        }
      }
      return;
    }

    const dot = e.target.closest('[data-pz-jump]');
    if (dot && !dot.disabled) {
      const idx = parseInt(dot.dataset.pzJump, 10);
      if (!isNaN(idx)) loadPuzzle(idx);
      return;
    }
    const act = e.target.closest('[data-pz-action]');
    if (!act) return;
    const action = act.dataset.pzAction;
    if (action === 'exit') exit('review');
    else if (action === 'to-summary') exit('summary');
    else if (action === 'undo-wrong') undoWrongMove();
    else if (action === 'hint') giveHint();
    else if (action === 'reveal') revealSolution();
    else if (action === 'next') loadPuzzle(currentIdx + 1);
    else if (action === 'retry') {
      if (puzzles[currentIdx] && puzzles[currentIdx].ready) {
        const p = puzzles[currentIdx];
        if (p.origSolution) p.solution = p.origSolution.map(s => ({ ...s }));
        p.status = 'pending';
        p.mistakes = 0;
        p.usedHint = false;
        p.maxHintUsed = 0;
        p.usedAlternative = false;
        p.solvedAsAlternative = false;
        p.altNotes = [];
        loadPuzzle(currentIdx);
      }
    } else if (action === 'jump-game') {
      const ply = puzzles[currentIdx] ? puzzles[currentIdx].ply : State.currentIndex;
      if (!ply) return;
      clearTimers();
      clearPreviews();
      busy = false;
      awaitingRetry = false;
      State.lineFx = null;
      State.flipped = savedFlipped;
      State.returnedFromPuzzles = true;
      switchMode('review');
      goToMove(ply, true);
    } else if (action === 'retry-missed') {
      State.puzzlesCompleted = false;
      puzzles = puzzles.filter(p => p.ready && (p.status !== 'solved' || p.mistakes > 0));
      puzzles.forEach(p => {
        if (p.origSolution) p.solution = p.origSolution.map(s => ({ ...s }));
        p.status = 'pending';
        p.mistakes = 0;
        p.usedHint = false;
        p.maxHintUsed = 0;
        p.usedAlternative = false;
        p.solvedAsAlternative = false;
        p.altNotes = [];
      });
      adaptiveSlotsCount = 0;
      loadPuzzle(0);
    } else if (action === 'restart-all') {
      State.puzzlesCompleted = false;
      puzzles.forEach(p => {
        if (p.ready) {
          if (p.origSolution) p.solution = p.origSolution.map(s => ({ ...s }));
          p.status = 'pending';
          p.mistakes = 0;
          p.usedHint = false;
          p.maxHintUsed = 0;
          p.usedAlternative = false;
          p.solvedAsAlternative = false;
          p.altNotes = [];
        }
      });
      loadPuzzle(0);
    }
  }

  function bind() {
    ensurePuzzleExtraStyles();
    const view = ensurePuzzleView();
    if (view && !view.dataset.bound) {
      view.dataset.bound = '1';
      view.addEventListener('click', handlePanelClick);
      view.addEventListener('mouseover', (e) => {
        const kw = e.target.closest('.coach-kw');
        if (!kw) return;
        let changedBoard = false;
        if (kw.dataset.fx) {
          try { State.hoverFx = JSON.parse(decodeURIComponent(kw.dataset.fx)); } catch (err) {}
        }
        if (kw.dataset.previewFen) {
          const decodedFen = decodeURIComponent(kw.dataset.previewFen);
          const last = kw.dataset.previewLast;
          const nextLast = last && last.length >= 4 ? { from: last.slice(0, 2), to: last.slice(2, 4) } : null;
          if (hoverPreviewFen !== decodedFen) {
            hoverPreviewFen = decodedFen;
            hoverPreviewLastMove = nextLast;
            changedBoard = true;
          }
        }
        if (changedBoard) renderBoard(false);
        else renderArrowsOnly();
      });
      view.addEventListener('mouseout', (e) => {
        const kw = e.target.closest('.coach-kw');
        if (!kw) return;
        if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.coach-kw') === kw) return;
        const hadHoverPreview = Boolean(hoverPreviewFen);
        hoverPreviewFen = null;
        hoverPreviewLastMove = null;
        State.hoverFx = pinnedPreviewFx || null;
        if (hadHoverPreview) renderBoard(false);
        else renderArrowsOnly();
      });
    }
  }

  return {
    generateFromGame,
    getCount,
    getLevelMeta,
    isActive,
    canMove,
    getCurrentFen,
    getLastMove,
    start,
    exit,
    handleUserMove,
    bind
  };
})();