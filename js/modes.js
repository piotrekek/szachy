const ModesHub = (() => {
  const DAILY_TIERS = [3, 4, 6];
  const POINTS_PER_DIV = 250;
  const MILESTONES_PER_DIV = 10;
  const STEP_PTS = POINTS_PER_DIV / MILESTONES_PER_DIV;
  const TIME_LIMIT_MS = 60000;
  const LEVEL_MID_ELO = { 1: 500, 2: 700, 3: 900, 4: 1100, 5: 1450, 6: 2050 };

  const ICONS = {
    star: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.4z"/></svg>`,
    ladder: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/></svg>`,
    play: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M7 4.8v14.4c0 .9 1 1.4 1.8.9l11.2-7.2c.7-.4.7-1.4 0-1.8L8.8 3.9C8 3.4 7 3.9 7 4.8z"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    retry: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
    next: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    prev: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M6 4h12v5a6 6 0 0 1-12 0V4z"/><path d="M6 6H4a2 2 0 0 0 0 4h2M18 6h2a2 2 0 0 1 0 4h-2"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12.5 2.5c.6 3-1.4 5.1-2.5 6.4-1.3 1.6-2 3.1-2 4.8a4.5 4.5 0 0 0 9 0c0-3.2-2.2-5.4-2.5-7.4-.5 1.4-1.6 2-2.2 2.2.8-2 1-4 .2-6z"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2.5L4.5 5.6v5.8c0 4.8 3.2 9.1 7.5 10.6 4.3-1.5 7.5-5.8 7.5-10.6V5.6L12 2.5z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    sword: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6M16 16l4 4M19 21l2-2"/></svg>`,
    target: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`
  };

  const DIVISIONS = [
    { id: 'wood1', name: 'Drewno I', color: '#b8936a', bg: 'rgba(184, 147, 106, 0.18)', minElo: 420, maxElo: 620 },
    { id: 'wood2', name: 'Drewno II', color: '#cca67c', bg: 'rgba(204, 166, 124, 0.2)', minElo: 520, maxElo: 740 },
    { id: 'bronze1', name: 'Brąz I', color: '#d98448', bg: 'rgba(217, 132, 72, 0.18)', minElo: 620, maxElo: 860 },
    { id: 'bronze2', name: 'Brąz II', color: '#ec9c5c', bg: 'rgba(236, 156, 92, 0.2)', minElo: 740, maxElo: 980 },
    { id: 'silver1', name: 'Srebro I', color: '#aebfcb', bg: 'rgba(174, 191, 203, 0.18)', minElo: 860, maxElo: 1120 },
    { id: 'silver2', name: 'Srebro II', color: '#d2e2ee', bg: 'rgba(210, 226, 238, 0.22)', minElo: 980, maxElo: 1260 },
    { id: 'gold1', name: 'Złoto I', color: '#eab32a', bg: 'rgba(234, 179, 42, 0.2)', minElo: 1120, maxElo: 1400 },
    { id: 'gold2', name: 'Złoto II', color: '#ffd557', bg: 'rgba(255, 213, 87, 0.22)', minElo: 1260, maxElo: 1560 },
    { id: 'plat1', name: 'Platyna I', color: '#2bc4b8', bg: 'rgba(43, 196, 184, 0.2)', minElo: 1400, maxElo: 1720 },
    { id: 'plat2', name: 'Platyna II', color: '#58f2e5', bg: 'rgba(88, 242, 229, 0.22)', minElo: 1560, maxElo: 1880 },
    { id: 'dia1', name: 'Diament I', color: '#4da6ff', bg: 'rgba(77, 166, 255, 0.2)', minElo: 1720, maxElo: 2060 },
    { id: 'dia2', name: 'Diament II', color: '#84c5ff', bg: 'rgba(132, 197, 255, 0.22)', minElo: 1880, maxElo: 2240 },
    { id: 'master', name: 'Mistrz', color: '#ff6b6b', bg: 'rgba(255, 107, 107, 0.22)', minElo: 2060, maxElo: 2400 },
    { id: 'gm', name: 'Arcymistrz', color: '#ff4d8d', bg: 'rgba(255, 77, 141, 0.24)', minElo: 2220, maxElo: 2580 }
  ];

  const MILESTONE_TITLES = [
    'Pierwsze Punkty', 'Ostre Oko', 'Rozgrzewka', 'Szybki Refleks', 'Półmetek',
    'Czysta Kalkulacja', 'Zimna Krew', 'Taktyczny Zmysł', 'Ostatnia Prosta', 'Awans Dywizji'
  ];

  const LANE_PATTERN = [1, 1, 0, 0, 1, 2, 2, 1, 0, 1];
  const LANE_Y = [56, 124, 192];

  const MSG = {
    preStartDaily: [
      'Dzisiejsze wyzwanie {tier}★ czeka. Grasz jako {side} — kliknij START i wbij się na topkę!',
      'Zero podpowiedzi, jedna szansa. Prowadzisz {side} — skup się i odpal START!',
      'Sprawdź, jak szybko znajdziesz cios jako {side}. Czas startuje zaraz po 3–2–1.',
      'Każda dziesiąta sekundy ma znaczenie w rankingu dnia. Grasz jako {side}!'
    ],
    preStartLadder: [
      '{div} ({ptsInDiv}/250 pkt). Grasz jako {side} — zmieść się poniżej 20s po +25 pkt, unikaj 60s i błędów!',
      'Dywizja {div}! Prowadzisz {side}. 1 błąd = połowa punktów, 2 błędy lub >60s = strata punktów!',
      'Brakuje Ci {rem} pkt do {nextDiv}! Grasz jako {side} — kliknij START i zgarnij pełną pulę.',
      'Szybkie oko płaci najwięcej (<5s: +45, <10s: +35, <20s: +25 pkt). {side} na ruchu!'
    ],
    resumedLadder: [
      'Wróciłeś do zadania w {div} — pozycja i zegar cały czas działają! Ruch mają {side}.',
      'To samo zadanie i ciągły czas — nie ma ucieczki przed taktyką! Ruch mają {side}.',
      'Wznowiono pozycję. Pamiętaj o limicie 60 sekund — znajdź wygrywający ruch!'
    ],
    startPlay: [
      'Czas leci! Szukaj szachów, bić i motywów taktycznych — ruch mają {side}.',
      'Start! Sprawdź najpierw najostrzejsze kontynuacje dla koloru: {side}.',
      'Stoper ruszył! Zmieść się poniżej 20s po +25 pkt (i nie przekrocz 60s!).',
      'Licz dokładnie! 1 błąd tnie punkty o połowę, 2 błędy dają punkty na minusie.'
    ],
    checking: [
      'Ciekawy pomysł — Stockfish właśnie sprawdza, czy ten ruch też wygrywa...',
      'Nieoczywisty ruch! Daj sekundę, Stockfish przelicza Twoją alternatywę...',
      'Sprawdzam u silnika, czy ta linia również daje pełną wygraną...'
    ],
    goodStep: [
      'Celnie! {san} trafia w punkt — poczekaj na odpowiedź rywala.',
      'Świetnie policzone ({san})! Trzymaj tempo, to jeszcze nie koniec.',
      'Bomba! {san} wymusza reakcję. Zaraz dokończysz kombinację.',
      'Super oko! {san} utrzymuje pełny nacisk — patrz, jak rywal się broni.'
    ],
    altStep: [
      'Sprytna alternatywa ({san})! Stockfish daje zielone światło — gramy dalej!',
      'Inna droga niż w bazie, ale {san} też miażdży! Zobaczmy odpowiedź.',
      'Stockfish przyklaskuje — {san} również wygrywa. Dokończ dzieło!'
    ],
    oppReply: [
      'Rywal odpowiada {san} — teraz zadaj decydujący cios!',
      'Poszło {san}. Nie odpuszczaj inicjatywy, znajdź kontynuację!',
      'Po {san} kombinacja nabiera rozpędu — jaki jest następny ruch?',
      'Przeciwnik próbuje się ratować przez {san}. Wykorzystaj to!'
    ],
    finalFreeze: [
      '{san} — stoper zatrzymany!',
      'Mamy to! {san} — czas zamrożony!',
      'Cios zadany ({san}) — zegar stoi!'
    ],
    winTier5: [
      'Okej, fajnie! Błyskawica ({time})! Wpada pełne +45 pkt!',
      'Okej, fajnie! Poniżej 5 sekund ({time}) — potężne +45 pkt do awansu!'
    ],
    winTier10: [
      'Okej, fajnie! Ekspresowe {time} — zgarniasz +35 pkt!',
      'Okej, fajnie! Poniżej 10 sekund ({time}), +35 pkt leci na konto!'
    ],
    winTier20: [
      'Okej, fajnie! Pewne {time} — idealne tempo na awans (+25 pkt)!',
      'Okej, fajnie! Poniżej 20 sekund ({time}) — czyste +25 pkt!'
    ],
    winTier30: [
      'Okej, fajnie! Spokojnie i celnie w {time} (+15 pkt).',
      'Okej, fajnie! Chłodna głowa w {time} — wpada +15 pkt!'
    ],
    winTier60: [
      'Okej, fajnie! Wypracowane w {time} przed limitem (+8 pkt)!',
      'Okej, fajnie! Zdążyłeś przed 60s ({time}) — +8 pkt do paska!'
    ],
    winHalf: [
      'Okej, fajnie! Ukończono w {time}, ale przez 1 błąd wpada połowa punktów (+{pts} pkt).',
      'Okej, fajnie! Po korekcie w {time} dostajesz połowę puli (+{pts} pkt). Następne pójdzie czysto!'
    ],
    winLossTime: [
      'Rozwiązane w {time}, ale przekroczono 60 sekund — tracisz {loss} pkt! Odbij na kolejnym zadaniu.',
      'Pozycja rozgryziona ({time}), jednak powyżej 60s odejmujemy {loss} pkt. Kolejne zrób szybciej!'
    ],
    winLossErr: [
      'Rozwiązane w {time}, ale przez {mistakes} błędy tracisz {loss} pkt! Na kolejnym zadaniu bez pudła.',
      'Dokończone ({time}), lecz {mistakes} pomyłki kosztują Cię {loss} pkt. Czas na rewanż!'
    ],
    dailyWin: [
      'Okej, fajnie! Zadanie Dnia ({tier}★) pękło w {time}! Sprawdź swoje miejsce w topce.',
      'Okej, fajnie! {time} w zadaniu {tier}★ — wynik już siedzi w dzisiejszym rankingu!'
    ],
    wrongLadderFirst: [
      '1. błąd ({san})! Za to zadanie dostaniesz już tylko POŁOWĘ punktów. Kolejny błąd da punkty na minusie — cofnij i policz!',
      'Ups, {san} nie działa! To 1. błąd (połowa punktów). Uwaga: drugi błąd zabierze punkty (-15 pkt)!'
    ],
    wrongLadderMulti: [
      '{mistakes}. błąd ({san})! Za to zadanie otrzymasz już {loss} pkt. Cofnij ruch, dokończ i odbij na kolejnym!',
      'Znowu pudło ({san}) — to już {mistakes}. błąd ({loss} pkt). Zrób korektę i przejdź do następnego zadania!'
    ],
    wrongDaily: [
      'Błędny ruch ({san}). Dzisiejsza próba spalona — pełne rozwiązanie odblokuje się jutro!',
      'Niestety, {san} nie wygrywa. Próba na dziś zakończona — wróć jutro po odpowiedź!'
    ],
    retryPrompt: [
      'Ruch cofnięty! Spójrz jeszcze raz — szukaj szachów, bić i niebronionych figur.',
      'Drugie podejście! Sprawdź najpierw najbardziej narzucające się groźby.'
    ]
  };

  let lastMsgIdx = {};
  let activeMode = null;
  let dailyTab = 'today';
  let dailyTier = 3;
  let dailyStatusMap = {};
  let dailyBoardList = [];
  let dailyLoading = false;
  let yesterdayStep = 0;
  let yesterdayPlayTimer = null;

  let selectedDivIdx = 0;
  let ladderSubView = 'board';
  let ladderBoardList = [];
  let ladderBoardLoading = false;
  let hoveredMilestone = null;
  let activeDivIdx = 0;
  let activeTask = null;
  let activeDailyKey = null;
  let activeDailyStartedAt = null;
  let lastLadderReward = null;
  let advDragMoved = false;

  let puzzle = null;
  let chess = null;
  let stepIdx = 0;
  let gatePhase = 'idle';
  let countdownVal = 0;
  let busy = false;
  let verifyingEngine = false;
  let awaitingLadderRetry = false;
  let lastMove = null;
  let savedFlipped = false;
  let elapsedMs = 0;
  let stopwatchInterval = null;
  let setupTimer = null;
  let replyTimer = null;
  let countdownTimer = null;
  let finishDelayTimer = null;
  let toastTimer = null;
  let ladderUsedSession = new Set();
  let toneCtx = null;

  function pickMsg(cat, vars = {}) {
    const list = MSG[cat] || [''];
    if (!list.length) return '';
    let idx = Math.floor(Math.random() * list.length);
    if (list.length > 1 && idx === lastMsgIdx[cat]) idx = (idx + 1) % list.length;
    lastMsgIdx[cat] = idx;
    return list[idx].replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''));
  }

  function getUid() {
    const u = typeof Accounts !== 'undefined' ? Accounts.getUser() : null;
    return u && u.uid ? u.uid : 'anon';
  }

  function getSolvedCount(treeState) {
    const t = treeState || (typeof Accounts !== 'undefined' ? Accounts.getTreeState() : {}) || {};
    if (typeof t.rungSolved === 'number') return Math.max(0, Math.floor(t.rungSolved));
    const histLen = Array.isArray(t.history) ? t.history.length : 0;
    const nodeLen = Array.isArray(t.completedNodes) ? t.completedNodes.length : 0;
    return Math.max(histLen, nodeLen);
  }

  function getPoints(treeState) {
    const t = treeState || (typeof Accounts !== 'undefined' ? Accounts.getTreeState() : {}) || {};
    if (typeof t.points === 'number' && !isNaN(t.points)) return Math.max(0, Math.round(t.points));
    return getSolvedCount(t) * STEP_PTS;
  }

  function getDivisionByPoints(totalPoints) {
    const pts = Math.max(0, Math.round(Number(totalPoints) || 0));
    const idx = Math.min(DIVISIONS.length - 1, Math.floor(pts / POINTS_PER_DIV));
    const div = DIVISIONS[idx];
    const nextDiv = idx < DIVISIONS.length - 1 ? DIVISIONS[idx + 1] : null;
    const minPts = idx * POINTS_PER_DIV;
    const ptsInDiv = nextDiv ? (pts - minPts) : Math.min(POINTS_PER_DIV, pts - minPts);
    const remainingPts = nextDiv ? Math.max(0, POINTS_PER_DIV - ptsInDiv) : 0;
    const pct = Math.min(100, Math.round((ptsInDiv / POINTS_PER_DIV) * 100));
    const doneMilestones = Math.min(MILESTONES_PER_DIV, Math.floor(ptsInDiv / STEP_PTS));
    return {
      ...div,
      idx,
      nextDiv,
      totalPoints: pts,
      minPts,
      ptsInDiv,
      remainingPts,
      pct,
      doneMilestones,
      doneInDiv: doneMilestones
    };
  }

  function getDivisionInfo(treeState) {
    return getDivisionByPoints(getPoints(treeState));
  }

  function getRankForScore() {
    const d = getDivisionInfo();
    return { id: d.id, name: d.name, short: d.name, color: d.color, bg: d.bg };
  }

  function getLadderMeta() {
    const root = (typeof Accounts !== 'undefined' ? Accounts.getTreeState() : {}) || {};
    const points = getPoints(root);
    const solvedCount = getSolvedCount(root);
    const divInfo = getDivisionByPoints(points);
    const history = Array.isArray(root.history) ? root.history : [];
    const diffElo = Math.max(420, Math.min(2580, Math.round(root.elo || divInfo.minElo)));
    return {
      points,
      solvedCount,
      divInfo,
      diffElo,
      history,
      streak: root.streak || 0,
      bestStreak: root.bestStreak || 0,
      savedActiveTask: root.activeTask || null
    };
  }

  function calculatePuzzlePoints(ms, mistakes) {
    const m = Math.max(0, Number(mistakes) || 0);
    const overTime = ms >= TIME_LIMIT_MS;

    if (m >= 2) {
      const extra = (m - 2) * 5 + (overTime ? 10 : 0);
      const loss = -(15 + extra);
      const label = overTime
        ? `${m} błędy + >60s (${loss} pkt)`
        : `${m} błędy (${loss} pkt)`;
      return { delta: loss, basePts: 0, tier: 'multi_err', overTime, label };
    }

    if (overTime) {
      const loss = m === 1 ? -20 : -15;
      const label = m === 1
        ? `Ponad 60s + 1 błąd (${loss} pkt)`
        : `Ponad 60s — strata (${loss} pkt)`;
      return { delta: loss, basePts: 0, tier: 'timeout', overTime: true, label };
    }

    let basePts, tier, speedName;
    if (ms < 5000) { basePts = 45; tier = '5'; speedName = 'Błyskawica <5s'; }
    else if (ms < 10000) { basePts = 35; tier = '10'; speedName = 'Ekspres <10s'; }
    else if (ms < 20000) { basePts = 25; tier = '20'; speedName = 'Szybko <20s'; }
    else if (ms < 30000) { basePts = 15; tier = '30'; speedName = 'Pewnie <30s'; }
    else { basePts = 8; tier = '60'; speedName = 'Spokojnie <60s'; }

    if (m === 1) {
      const halved = Math.floor(basePts / 2);
      return {
        delta: halved,
        basePts,
        tier: 'half',
        overTime: false,
        label: `${speedName} • 1 błąd: ½ pkt (+${halved} pkt)`
      };
    }

    return {
      delta: basePts,
      basePts,
      tier,
      overTime: false,
      label: `${speedName} (+${basePts} pkt)`
    };
  }

  function ladderStorageKey() {
    return `piotrek_ladder_active_v2_${getUid()}`;
  }

  function dailyStorageKey(dateKey, tier) {
    return `piotrek_daily_active_${getUid()}_${dateKey}_L${tier}`;
  }

  function readLocalJson(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeLocalJson(key, val) {
    try {
      if (val === null || val === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function loadPersistedActiveTask() {
    const localTask = readLocalJson(ladderStorageKey());
    const tree = (typeof Accounts !== 'undefined' ? Accounts.getTreeState() : {}) || {};
    const cloudTask = tree.activeTask || null;
    const validLocal = localTask && localTask.spec && !localTask.done ? localTask : null;
    const validCloud = cloudTask && cloudTask.spec && !cloudTask.done ? cloudTask : null;

    if (validLocal && validCloud && validLocal.spec.f === validCloud.spec.f) {
      if (validLocal.startedAt && validCloud.startedAt) {
        return {
          ...validLocal,
          startedAt: Math.min(validLocal.startedAt, validCloud.startedAt),
          mistakes: Math.max(validLocal.mistakes || 0, validCloud.mistakes || 0),
          stepIdx: Math.max(validLocal.stepIdx || 0, validCloud.stepIdx || 0)
        };
      }
      return validLocal.startedAt ? validLocal : validCloud;
    }
    return validLocal || validCloud || null;
  }

  function persistActiveTask(taskObj) {
    activeTask = taskObj || null;
    writeLocalJson(ladderStorageKey(), activeTask);
    if (typeof Accounts !== 'undefined' && Accounts.isLoggedIn()) {
      const root = Accounts.getTreeState() || {};
      Accounts.saveTreeState({ ...root, activeTask: activeTask }).catch(() => {});
    }
  }

  function getTaskElapsedMs(taskObj) {
    if (!taskObj || !taskObj.startedAt) return 0;
    return Math.max(0, Date.now() - taskObj.startedAt);
  }

  function syncTopbarRank() {
    const el = document.querySelector('.acc-elo-mini');
    if (!el || typeof Accounts === 'undefined' || !Accounts.isLoggedIn()) return;
    const d = getDivisionInfo();
    el.style.color = d.color;
    el.style.borderColor = `${d.color}66`;
    el.style.background = d.bg;
    el.innerHTML = `${ICONS.shield}<span>${d.name} • ${d.ptsInDiv}/${POINTS_PER_DIV}</span>`;
  }

  function syncWideLadderMode() {
    const wide = activeMode === 'tree' && State.mode === 'tree' && (ladderSubView === 'board' || ladderSubView === 'lb');
    document.body.classList.toggle('mh-wide-ladder', wide);
  }

  function showAdvancementToast(title, subtitle, accentColor = '#f6bf34', isRankUp = false) {
    let toast = document.getElementById('mh-adv-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'mh-adv-toast';
      toast.className = 'mh-adv-toast';
      document.body.appendChild(toast);
    }
    if (toastTimer) clearTimeout(toastTimer);
    toast.className = `mh-adv-toast ${isRankUp ? 'rank-up' : ''}`;
    toast.style.setProperty('--toast-col', accentColor);
    toast.innerHTML = `
      <div class="mh-adv-toast-ico">${isRankUp ? ICONS.crown : ICONS.star}</div>
      <div class="mh-adv-toast-body">
        <div class="mh-adv-toast-kicker">${escapeHtml(title)}</div>
        <div class="mh-adv-toast-text">${escapeHtml(subtitle)}</div>
      </div>
    `;
    requestAnimationFrame(() => toast.classList.add('show'));
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  }

  function playBeep(freq, duration = 0.08, vol = 0.14, type = 'sine') {
    if (typeof SoundFX !== 'undefined' && typeof SoundFX.isEnabled === 'function' && !SoundFX.isEnabled()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!toneCtx) toneCtx = new AC();
      if (toneCtx.state === 'suspended') toneCtx.resume();
      const osc = toneCtx.createOscillator();
      const gain = toneCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, toneCtx.currentTime);
      gain.gain.setValueAtTime(vol, toneCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, toneCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(toneCtx.destination);
      osc.start();
      osc.stop(toneCtx.currentTime + duration);
    } catch (e) {}
  }

  function playVictoryChime() {
    if (typeof SoundFX !== 'undefined' && typeof SoundFX.isEnabled === 'function' && !SoundFX.isEnabled()) return;
    if (typeof SoundFX !== 'undefined') SoundFX.play('done');
    playBeep(587.33, 0.12, 0.14, 'triangle');
    setTimeout(() => playBeep(880, 0.22, 0.16, 'triangle'), 110);
  }

  function ensureModernFontLink() {
    if (document.getElementById('piotrek-modern-fonts')) return;
    const link = document.createElement('link');
    link.id = 'piotrek-modern-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap';
    document.head.appendChild(link);
  }

  function injectStyles() {
    ensureModernFontLink();
    if (document.getElementById('modes-hub-css')) return;
    const st = document.createElement('style');
    st.id = 'modes-hub-css';
    st.textContent = `
      body.mh-wide-ladder {
        background-color: #151412 !important;
        background-image:
          radial-gradient(circle at 20% 18%, rgba(142, 199, 85, 0.13) 0%, transparent 48%),
          radial-gradient(circle at 82% 82%, rgba(53, 207, 197, 0.11) 0%, transparent 50%),
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='80' height='80' fill='%23ffffff' fill-opacity='0.024'/%3E%3Crect x='80' y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.024'/%3E%3C/svg%3E") !important;
        background-size: 100% 100%, 100% 100%, 160px 160px !important;
        background-attachment: fixed !important;
      }
      body.mh-wide-ladder .piotrek-board-col { display: none !important; }
      body.mh-wide-ladder .piotrek-layout-root { justify-content: center !important; align-items: flex-start !important; }
      body.mh-wide-ladder .piotrek-panel-col { width: 100% !important; max-width: 920px !important; min-width: 0 !important; margin: 12px auto !important; flex: 0 1 920px !important; }
      @media (max-width: 900px) {
        body.mh-wide-ladder .piotrek-layout-root {
          display: flex !important;
          flex-direction: column !important;
          align-items: stretch !important;
          padding: 6px !important;
        }
        body.mh-wide-ladder .piotrek-panel-col {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          flex: 0 0 auto !important;
        }
        .mh-adv-viewport {
          touch-action: pan-x;
          -webkit-overflow-scrolling: touch;
        }
      }
      #board-wrapper.mh-blurred { overflow: hidden !important; }
      #board-wrapper.mh-blurred #board, #board-wrapper.mh-blurred #board-arrows, #board-wrapper.mh-blurred #board-badges {
        filter: blur(32px) brightness(0.26) saturate(0.32) !important; transform: scale(1.12) !important; pointer-events: none !important;
        transition: none !important;
      }
      .mh-board-overlay {
        position: absolute; inset: 0; z-index: 45; display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 15px; padding: 22px; text-align: center;
        background: radial-gradient(circle at center, rgba(14, 13, 12, 0.76) 0%, rgba(8, 7, 6, 0.92) 100%);
        backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif; user-select: none;
      }
      .mh-board-overlay.hidden { display: none !important; }
      .mh-gate-kicker { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.85px; color: #f6bf34; background: rgba(246, 191, 52, 0.14); border: 1px solid rgba(246, 191, 52, 0.38); padding: 5px 13px; border-radius: 999px; }
      .mh-gate-turn { display: inline-flex; align-items: center; gap: 10px; padding: 11px 22px; border-radius: 13px; font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif; font-size: 18px; font-weight: 700; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52); }
      .mh-gate-turn.white { background: #f5f3ef; color: #1c1a18; border: 2px solid #ffffff; }
      .mh-gate-turn.black { background: #171614; color: #ffffff; border: 2px solid rgba(255, 255, 255, 0.34); }
      .mh-gate-dot { width: 15px; height: 15px; border-radius: 50%; display: inline-block; flex-shrink: 0; }
      .mh-gate-turn.white .mh-gate-dot { background: #ffffff; border: 2.5px solid #2b2926; }
      .mh-gate-turn.black .mh-gate-dot { background: #11100f; border: 2.5px solid #f0eee9; }
      .mh-gate-start-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 15px 46px; border-radius: 14px; border: 2px solid rgba(255, 255, 255, 0.28); border-bottom: 5px solid #3f661d; background: linear-gradient(180deg, #95d158 0%, #73a641 100%); color: #ffffff; font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: 1px; text-shadow: 0 2px 4px rgba(0, 0, 0, 0.32); cursor: pointer; box-shadow: 0 14px 36px rgba(129, 182, 76, 0.48); transition: transform 0.1s ease, filter 0.14s ease, box-shadow 0.14s ease; }
      .mh-gate-start-btn:hover { filter: brightness(1.09); transform: translateY(-2px) scale(1.03); box-shadow: 0 18px 42px rgba(129, 182, 76, 0.62); }
      .mh-gate-start-btn:active { transform: translateY(2px) scale(0.99); border-bottom-width: 2px; }
      .mh-gate-sub { font-size: 12.5px; font-weight: 600; color: #dedad3; max-width: 310px; line-height: 1.5; }
      .mh-countdown-num { font-family: 'Space Grotesk', sans-serif; font-size: 106px; font-weight: 700; color: #ffffff; line-height: 1; text-shadow: 0 12px 36px rgba(0, 0, 0, 0.8), 0 0 28px rgba(149, 209, 88, 0.62); animation: mhCountPop 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes mhCountPop { 0% { transform: scale(1.65); opacity: 0; } 28% { transform: scale(1); opacity: 1; } 82% { transform: scale(0.96); opacity: 1; } 100% { transform: scale(0.84); opacity: 0.25; } }
      .mh-adv-toast { position: fixed; top: 18px; right: 18px; z-index: 10050; display: flex; align-items: center; gap: 11px; padding: 11px 16px; border-radius: 10px; background: #211f1d; border: 2px solid #59534c; box-shadow: 0 14px 36px rgba(0, 0, 0, 0.68), inset 0 0 0 2px #131210; color: #f4f2ee; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 250px; max-width: 350px; transform: translateX(130%); opacity: 0; transition: transform 0.36s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.26s ease; pointer-events: none; }
      .mh-adv-toast.show { transform: translateX(0); opacity: 1; }
      .mh-adv-toast.rank-up { border-color: var(--toast-col, #f6bf34); }
      .mh-adv-toast-ico { width: 38px; height: 38px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: rgba(246, 191, 52, 0.16); border: 2px solid var(--toast-col, #f6bf34); color: var(--toast-col, #f6bf34); flex-shrink: 0; }
      .mh-adv-toast-kicker { font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: var(--toast-col, #f6bf34); text-transform: uppercase; letter-spacing: 0.5px; }
      .mh-adv-toast-text { font-size: 13px; font-weight: 700; color: #ffffff; margin-top: 2px; line-height: 1.35; }
      .mh-card { background: linear-gradient(180deg, #2b2926 0%, #201e1b 100%); border: 1px solid rgba(255, 255, 255, 0.09); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 12px; color: #f0eee9; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.44); font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif; }
      .mh-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .mh-title { font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 700; color: #ffffff; display: inline-flex; align-items: center; gap: 8px; }
      .mh-close { display: inline-flex; align-items: center; gap: 5px; padding: 6px 11px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.12); border-bottom: 3px solid #181715; background: #383532; color: #e6e3de; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; }
      .mh-close:hover { background: #c23d30; color: #ffffff; }
      .mh-seg-tabs { display: flex; gap: 6px; }
      .mh-seg-btn { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 10px; border-radius: 9px; border: 1px solid rgba(255, 255, 255, 0.08); background: rgba(255, 255, 255, 0.05); color: #bfb9b0; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; transition: background 0.13s ease, color 0.13s ease; }
      .mh-seg-btn:hover { background: rgba(255, 255, 255, 0.09); color: #ffffff; }
      .mh-seg-btn.active { background: linear-gradient(180deg, #8ec755 0%, #73a641 100%); color: #ffffff; border-color: rgba(255, 255, 255, 0.22); }
      .mh-adv-shell { display: flex; flex-direction: column; }
      .mh-adv-tabs { display: flex; gap: 4px; overflow-x: auto; padding: 2px 4px 0 4px; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.18) transparent; }
      .mh-adv-tab { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; padding: 8px 11px 9px 11px; border-radius: 10px 10px 0 0; border: 2px solid #3c3834; border-bottom: none; background: #24221f; color: #bdb8b0; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11.5px; font-weight: 700; cursor: pointer; position: relative; top: 2px; transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease; }
      .mh-adv-tab:hover { background: #2f2c28; color: #ffffff; }
      .mh-adv-tab.locked-div { opacity: 0.62; }
      .mh-adv-tab.active { background: #1a1917; color: #ffffff; border-color: var(--div-col, #8ec755); z-index: 3; padding-bottom: 11px; opacity: 1; }
      .mh-adv-tab-ico { display: inline-flex; color: var(--div-col, #8ec755); }
      .mh-adv-tab-stat { font-family: 'Space Grotesk', monospace; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 6px; background: rgba(0, 0, 0, 0.42); color: #d6d2cc; display: inline-flex; align-items: center; }
      .mh-adv-tab.done-div .mh-adv-tab-stat { background: rgba(129, 182, 76, 0.24); color: #c4f58c; }
      .mh-adv-frame { position: relative; border-radius: 0 12px 12px 12px; border: 2px solid #49443e; background: #141311; box-shadow: inset 0 0 36px rgba(0, 0, 0, 0.72), 0 10px 26px rgba(0, 0, 0, 0.45); overflow: hidden; }
      .mh-adv-viewport {
        position: relative; width: 100%; height: 256px; overflow-x: auto; overflow-y: hidden; cursor: grab; user-select: none; background-color: #161513;
        background-image: radial-gradient(ellipse at 50% 50%, color-mix(in srgb, var(--div-col, #8ec755) 14%, transparent) 0%, transparent 72%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Crect width='32' height='32' fill='%23ffffff' fill-opacity='0.028'/%3E%3Crect x='32' y='32' width='32' height='32' fill='%23ffffff' fill-opacity='0.028'/%3E%3Cpath d='M0 32h64M32 0v64' stroke='%23000000' stroke-opacity='0.34' stroke-width='1.5'/%3E%3C/svg%3E");
        background-size: 100% 100%, 64px 64px; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.22) #121110;
      }
      .mh-adv-viewport.grabbing { cursor: grabbing; }
      .mh-adv-canvas { position: relative; height: 256px; }
      .mh-adv-svg { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
      .mh-adv-node { position: absolute; transform: translate(-50%, -50%); z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 5px; background: none; border: none; padding: 0; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; }
      .mh-adv-node.locked { cursor: default; }
      .mh-adv-box { width: 52px; height: 52px; display: flex; align-items: center; justify-content: center; position: relative; transition: transform 0.14s ease, filter 0.14s ease, box-shadow 0.14s ease; border: 3px solid #59544e; background: linear-gradient(180deg, #35322e 0%, #23211e 100%); color: #96918a; box-shadow: inset 0 0 0 2px #141311, 0 5px 14px rgba(0, 0, 0, 0.62); }
      .mh-adv-node.shape-task .mh-adv-box { border-radius: 7px; }
      .mh-adv-node.shape-goal .mh-adv-box { border-radius: 17px; }
      .mh-adv-node.shape-challenge .mh-adv-box { width: 58px; height: 58px; border-radius: 10px; clip-path: polygon(50% 0%, 66% 10%, 86% 8%, 90% 28%, 100% 46%, 91% 65%, 94% 85%, 74% 90%, 56% 100%, 38% 91%, 18% 94%, 11% 75%, 0% 56%, 10% 38%, 7% 18%, 27% 11%); border: none; background: linear-gradient(180deg, #5e554c 0%, #302c28 100%); }
      .mh-adv-node.shape-challenge .mh-adv-box::after { content: ''; position: absolute; inset: 4px; clip-path: polygon(50% 0%, 66% 10%, 86% 8%, 90% 28%, 100% 46%, 91% 65%, 94% 85%, 74% 90%, 56% 100%, 38% 91%, 18% 94%, 11% 75%, 0% 56%, 10% 38%, 7% 18%, 27% 11%); background: #23201d; z-index: 0; }
      .mh-adv-node.shape-challenge .mh-adv-box > svg { position: relative; z-index: 1; }
      .mh-adv-node.done .mh-adv-box { border-color: #f6bf34; background: linear-gradient(180deg, #74a63d 0%, #4b7322 100%); color: #ffffff; box-shadow: inset 0 0 0 2px rgba(255, 241, 179, 0.35), 0 0 18px rgba(246, 191, 52, 0.35); }
      .mh-adv-node.shape-challenge.done .mh-adv-box { background: linear-gradient(180deg, #ffd452 0%, #c98612 100%); }
      .mh-adv-node.shape-challenge.done .mh-adv-box::after { background: linear-gradient(180deg, #7334b0 0%, #461c70 100%); }
      .mh-adv-node.current .mh-adv-box { border-color: #ffffff; background: linear-gradient(180deg, var(--div-col, #8ec755) 0%, #2a3324 100%); color: #ffffff; animation: mhAdvPulse 1.8s ease-in-out infinite; }
      .mh-adv-node.shape-challenge.current .mh-adv-box { background: linear-gradient(180deg, #ffe27a 0%, #f6bf34 100%); filter: drop-shadow(0 0 12px rgba(246, 191, 52, 0.75)); }
      .mh-adv-node.shape-challenge.current .mh-adv-box::after { background: linear-gradient(180deg, #8b46cc 0%, #522282 100%); }
      .mh-adv-node:not(.locked):hover .mh-adv-box { transform: scale(1.12); }
      @keyframes mhAdvPulse { 0%, 100% { box-shadow: inset 0 0 0 2px rgba(255,255,255,0.4), 0 0 0 3px rgba(142, 199, 85, 0.28), 0 6px 18px rgba(0,0,0,0.6); } 50% { box-shadow: inset 0 0 0 2px rgba(255,255,255,0.6), 0 0 0 8px rgba(142, 199, 85, 0.45), 0 8px 24px rgba(0,0,0,0.7); } }
      .mh-adv-check-pip { position: absolute; right: -5px; bottom: -5px; width: 19px; height: 19px; border-radius: 50%; background: #8ec755; border: 2px solid #161513; color: #12180c; display: flex; align-items: center; justify-content: center; z-index: 3; }
      .mh-adv-live-pip { position: absolute; right: -6px; top: -6px; padding: 1px 5px; border-radius: 999px; background: #fa412d; border: 2px solid #161513; color: #ffffff; font-family: 'Space Grotesk', sans-serif; font-size: 9px; font-weight: 700; z-index: 4; }
      .mh-adv-lbl { font-family: 'Space Grotesk', sans-serif; font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 6px; white-space: nowrap; background: rgba(15, 14, 12, 0.85); border: 1px solid rgba(255, 255, 255, 0.1); color: #bdb8b0; }
      .mh-adv-node.current .mh-adv-lbl { background: var(--div-col, #8ec755); border-color: #ffffff; color: #141810; font-weight: 800; }
      .mh-adv-node.done .mh-adv-lbl { color: #e2f7c8; border-color: rgba(142, 199, 85, 0.35); }
      .mh-adv-inspector { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 11px 14px; background: #1d1b18; border-top: 2px solid #35312c; }
      .mh-adv-insp-left { display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1; }
      .mh-adv-insp-ico { width: 38px; height: 38px; border-radius: 9px; display: flex; align-items: center; justify-content: center; border: 2px solid var(--div-col, #8ec755); background: rgba(255, 255, 255, 0.05); color: var(--div-col, #8ec755); flex-shrink: 0; }
      .mh-adv-insp-title { font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; color: #ffffff; display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      .mh-adv-type-tag { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; padding: 2px 7px; border-radius: 999px; background: rgba(255, 255, 255, 0.09); color: #d6d2cc; }
      .mh-adv-type-tag.challenge { background: rgba(246, 191, 52, 0.2); color: #ffd966; }
      .mh-adv-type-tag.live { background: rgba(250, 65, 45, 0.24); color: #ff9c91; }
      .mh-adv-insp-desc { font-size: 12px; font-weight: 600; color: #bab5ad; margin-top: 2px; }
      .mh-adv-hint { position: absolute; right: 10px; top: 8px; z-index: 5; pointer-events: none; font-size: 10.5px; font-weight: 700; color: rgba(255, 255, 255, 0.45); background: rgba(15, 14, 12, 0.72); padding: 3px 8px; border-radius: 999px; }
      .mh-tier-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
      .mh-tier-btn { padding: 9px 6px; border-radius: 10px; border: 1.5px solid rgba(255, 255, 255, 0.1); border-bottom: 3px solid #171614; background: #33302c; color: #e6e3de; font-family: 'Plus Jakarta Sans', sans-serif; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 3px; transition: transform 0.08s ease, border-color 0.14s ease; }
      .mh-tier-btn:hover { transform: translateY(-1px); filter: brightness(1.08); }
      .mh-tier-btn.active { border-color: #f6bf34; box-shadow: 0 0 0 2px rgba(246, 191, 52, 0.24); }
      .mh-tier-btn.done-ok { background: linear-gradient(180deg, rgba(129, 182, 76, 0.3) 0%, rgba(92, 138, 48, 0.18) 100%); border-color: rgba(150, 188, 75, 0.6); }
      .mh-tier-btn.done-fail { background: linear-gradient(180deg, rgba(250, 65, 45, 0.26) 0%, rgba(180, 38, 24, 0.16) 100%); border-color: rgba(250, 65, 45, 0.55); }
      .mh-tier-stars { color: #f6bf34; font-size: 12px; letter-spacing: 0.5px; }
      .mh-tier-sub { font-size: 11px; font-weight: 700; color: #d6d3ce; }
      .mh-timer-strip { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 12px; border-radius: 10px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.09); position: relative; }
      .mh-turn-badge { display: inline-flex; align-items: center; gap: 7px; padding: 5px 10px; border-radius: 7px; font-size: 12px; font-weight: 800; }
      .mh-turn-badge.white { background: #f2f0ec; color: #1d1b19; }
      .mh-turn-badge.black { background: #181715; color: #ffffff; border: 1px solid rgba(255,255,255,0.24); }
      .mh-watch-wrap { display: inline-flex; align-items: center; gap: 7px; }
      .mh-stopwatch { font-family: 'Space Grotesk', monospace; font-size: 19px; font-weight: 700; color: #f6bf34; letter-spacing: 0.4px; transition: color 0.18s ease; }
      .mh-stopwatch.frozen { color: #a7e36b; }
      .mh-stopwatch.overtime { color: #ff5c4d !important; }
      .mh-live-pts-chip { font-family: 'Space Grotesk', monospace; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: rgba(142, 199, 85, 0.18); border: 1px solid rgba(142, 199, 85, 0.45); color: #c7f794; }
      .mh-live-pts-chip.warn { background: rgba(246, 191, 52, 0.18); border-color: rgba(246, 191, 52, 0.48); color: #ffe08a; }
      .mh-live-pts-chip.neg { background: rgba(250, 65, 45, 0.24); border-color: rgba(250, 65, 45, 0.62); color: #ffb3aa; }
      .mh-rule-note { font-size: 12px; color: #c8c4be; background: rgba(246, 191, 52, 0.1); border-left: 3px solid #f6bf34; padding: 7px 10px; border-radius: 0 8px 8px 0; line-height: 1.45; }
      .mh-status-banner { padding: 11px 13px; border-radius: 10px; font-size: 12.8px; font-weight: 700; line-height: 1.48; }
      .mh-status-banner.ok { background: rgba(129, 182, 76, 0.2); border: 1px solid rgba(150, 188, 75, 0.52); color: #d6f7b0; animation: mhPopIn 0.32s cubic-bezier(0.22, 1, 0.36, 1); }
      .mh-status-banner.league-up { background: linear-gradient(135deg, rgba(246, 191, 52, 0.26) 0%, rgba(224, 142, 69, 0.2) 100%); border: 1.5px solid rgba(246, 191, 52, 0.72); color: #ffebaa; display: flex; align-items: center; gap: 9px; animation: mhPopIn 0.42s cubic-bezier(0.22, 1, 0.36, 1); }
      .mh-status-banner.fail { background: rgba(250, 65, 45, 0.18); border: 1px solid rgba(250, 65, 45, 0.48); color: #ffb8b0; animation: mhPopIn 0.32s cubic-bezier(0.22, 1, 0.36, 1); }
      .mh-status-banner.info { background: rgba(92, 139, 176, 0.2); border: 1px solid rgba(92, 139, 176, 0.46); color: #cce6ff; }
      @keyframes mhPopIn { from { opacity: 0; transform: translateY(8px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
      .mh-lb-box { background: rgba(0, 0, 0, 0.25); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 11px; padding: 11px; }
      .mh-lb-title { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.45px; color: #f6bf34; margin-bottom: 8px; }
      .mh-lb-title-left { display: inline-flex; align-items: center; gap: 6px; }
      .mh-lb-more { background: none; border: none; color: #9ec5f0; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 700; text-transform: none; cursor: pointer; padding: 0; }
      .mh-lb-more:hover { text-decoration: underline; color: #ffffff; }
      .mh-lb-list { display: flex; flex-direction: column; gap: 5px; max-height: 280px; overflow-y: auto; }
      .mh-lb-row { display: flex; align-items: center; gap: 8px; padding: 7px 9px; border-radius: 8px; background: rgba(255, 255, 255, 0.04); font-size: 12.5px; font-weight: 700; }
      .mh-lb-row.me { background: rgba(129, 182, 76, 0.22); border: 1px solid rgba(150, 188, 75, 0.5); }
      .mh-lb-rank { width: 26px; height: 24px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; background: rgba(255, 255, 255, 0.07); color: #d6d3ce; flex-shrink: 0; }
      .mh-lb-row.top1 .mh-lb-rank { background: rgba(246, 191, 52, 0.25); color: #ffd966; }
      .mh-lb-row.top2 .mh-lb-rank { background: rgba(197, 211, 224, 0.22); color: #e2ecf5; }
      .mh-lb-row.top3 .mh-lb-rank { background: rgba(224, 142, 69, 0.24); color: #ffb978; }
      .mh-lb-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .mh-lb-sub { font-size: 11px; font-weight: 600; color: #9c9790; }
      .mh-lb-time { font-family: 'Space Grotesk', monospace; font-weight: 700; color: #a7e36b; }
      .mh-rank-chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px; font-family: 'Space Grotesk', sans-serif; font-size: 11.5px; font-weight: 700; white-space: nowrap; }
      .mh-btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: 10px 15px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.12); border-bottom: 4px solid #4a7225; background: linear-gradient(180deg, #8ec755 0%, #73a641 100%); color: #ffffff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 800; cursor: pointer; transition: transform 0.08s ease, filter 0.13s ease; }
      .mh-btn:hover { filter: brightness(1.08); transform: translateY(-1px); }
      .mh-btn:active { transform: translateY(1px); border-bottom-width: 2px; }
      .mh-btn.secondary { background: linear-gradient(180deg, #4b4844 0%, #393633 100%); border-bottom-color: #211f1d; }
      .mh-btn.danger { background: linear-gradient(180deg, #f25f4e 0%, #d43828 100%); border-bottom-color: #8f1d12; }
      .mh-btn-row { display: flex; gap: 8px; }
      .mh-btn-row .mh-btn { flex: 1; }
      .mh-ladder-head-card { padding: 12px 14px; border-radius: 12px; background: linear-gradient(145deg, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.025) 100%); border: 1px solid rgba(255, 255, 255, 0.1); display: flex; flex-direction: column; gap: 9px; }
      .mh-ladder-top-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
      .mh-ladder-cat-head { display: flex; align-items: center; gap: 10px; }
      .mh-ladder-cat-ico { width: 40px; height: 40px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.14); }
      .mh-ladder-rank-title { font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; line-height: 1.1; }
      .mh-ladder-meta { display: flex; align-items: center; gap: 10px; font-size: 11.5px; font-weight: 700; color: #bfb9b0; margin-top: 2px; flex-wrap: wrap; }
      .mh-streak-pill { display: inline-flex; align-items: center; gap: 3px; color: #ffaa4c; }
      .mh-prog-track { height: 8px; width: 100%; border-radius: 999px; background: rgba(255, 255, 255, 0.09); overflow: hidden; }
      .mh-prog-fill { height: 100%; border-radius: 999px; transition: width 0.35s ease; }
      .mh-prog-lbl { display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: #9e9991; gap: 8px; flex-wrap: wrap; }
      .mh-speed-legend { display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; font-size: 10.5px; font-weight: 700; color: #b4c2c9; }
      .mh-speed-pill { padding: 3px 8px; border-radius: 999px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.08); }
      .mh-speed-pill.pen { background: rgba(250, 65, 45, 0.14); border-color: rgba(250, 65, 45, 0.38); color: #ffb3aa; }
      .mh-sol-chips { display: flex; flex-wrap: wrap; gap: 5px; }
      .mh-sol-chip { padding: 4px 8px; border-radius: 7px; border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.07); color: #e6e3de; font-size: 12px; font-weight: 700; cursor: pointer; }
      .mh-sol-chip.active { background: #81b64c; color: #ffffff; border-color: #a6de6d; }
    `;
    document.head.appendChild(st);
  }

  function getWarsawDateKey(offsetDays = 0) {
    const d = new Date(Date.now() + offsetDays * 86400000);
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw' }).format(d); }
    catch (e) { return d.toISOString().slice(0, 10); }
  }

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function formatTimeMs(ms) {
    const clamped = Math.max(0, Math.round(ms || 0));
    const totalSec = clamped / 1000;
    const mins = Math.floor(totalSec / 60);
    const secs = (totalSec % 60).toFixed(1).padStart(4, '0');
    return mins > 0 ? `${mins}:${secs}` : `${totalSec.toFixed(1)}s`;
  }

  function getBankPool() {
    return Array.isArray(window.PUZZLE_BANK) ? window.PUZZLE_BANK : [];
  }

  function specRating(spec) {
    if (spec && typeof spec.r === 'number') return spec.r;
    return LEVEL_MID_ELO[spec && spec.l ? spec.l : 3] || 900;
  }

  function buildRuntimePuzzle(spec) {
    if (!spec || !spec.f || !Array.isArray(spec.p) || !spec.p.length) return null;
    try {
      const g = new Chess(spec.f);
      let fenSetup = null;
      let setupMove = null;
      if (spec.s) {
        fenSetup = spec.f;
        setupMove = g.move({ from: spec.s.slice(0, 2), to: spec.s.slice(2, 4), promotion: spec.s[4] || 'q' });
        if (!setupMove) return null;
      }
      const fenStart = g.fen();
      const colorToMove = g.turn();
      const seq = [];
      for (const u of spec.p) {
        if (!u || u.length < 4) break;
        const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
        if (!mv) return null;
        seq.push({ uci: mv.from + mv.to + (mv.promotion || ''), san: mv.san, from: mv.from, to: mv.to, piece: mv.piece, captured: mv.captured || null });
        if (g.in_checkmate()) break;
      }
      if (!seq.length) return null;
      if (seq.length > 1 && seq.length % 2 === 0) seq.pop();
      return {
        spec, fenSetup, setupMove, fenStart, colorToMove, solution: seq,
        theme: spec.t || 'deflection', motif: spec.m || 'Taktyka',
        rating: specRating(spec), level: spec.l || 3, endsInMate: g.in_checkmate(),
        status: 'pending', mistakes: 0, usedAlternative: false, feedback: ''
      };
    } catch (e) {
      return null;
    }
  }

  const SHARD_BASE = 'puzzles';
  const SHARD_MIN_ELO = 400;
  const SHARD_MAX_ELO = 2500;
  const SHARD_STEP = 100;
  const DAILY_TIER_BUCKETS = {
    3: [800, 900],
    4: [1000, 1100, 1200],
    6: [1700, 1800, 1900, 2000, 2100, 2200, 2300]
  };
  const MOTIF_BY_THEME = {
    mate: 'Mat', fork: 'Widełki', pin: 'Związanie', skewer: 'Szpikulec',
    sacrifice: 'Poświęcenie', king_attack: 'Atak na króla', discovered: 'Odsłona',
    trapped: 'Pułapka', endgame: 'Końcówka', deflection: 'Taktyka'
  };
  const shardCache = new Map();
  const shardPending = new Map();
  let loadingLadderTask = false;

  function ratingToLevel(r) {
    if (r < 600) return 1;
    if (r < 800) return 2;
    if (r < 1000) return 3;
    if (r < 1250) return 4;
    if (r < 1700) return 5;
    return 6;
  }

  function clampBucket(elo) {
    const raw = Math.floor((Number(elo) || 500) / SHARD_STEP) * SHARD_STEP;
    return Math.max(SHARD_MIN_ELO, Math.min(SHARD_MAX_ELO, raw));
  }

  function unpackShardItem(item) {
    if (!item) return null;
    if (!Array.isArray(item)) return item;
    const r = Number(item[3]) || 900;
    const t = item[4] || 'deflection';
    return {
      f: item[0],
      s: item[1] || '',
      p: typeof item[2] === 'string' ? item[2].split(' ').filter(Boolean) : (Array.isArray(item[2]) ? item[2] : []),
      r,
      l: ratingToLevel(r),
      t,
      m: MOTIF_BY_THEME[t] || 'Taktyka'
    };
  }

  async function loadShard(bucket) {
    const b = clampBucket(bucket);
    if (shardCache.has(b)) return shardCache.get(b);
    if (shardPending.has(b)) return shardPending.get(b);

    const req = fetch(`${SHARD_BASE}/b${b}.json`, { cache: 'force-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((arr) => {
        const list = Array.isArray(arr) ? arr : [];
        shardCache.set(b, list);
        shardPending.delete(b);
        return list;
      })
      .catch(() => {
        shardPending.delete(b);
        return null;
      });

    shardPending.set(b, req);
    return req;
  }

  async function getDeterministicDailySpec(dateKey, tier) {
    const buckets = DAILY_TIER_BUCKETS[tier] || [900];
    const seed = hashSeed(`${dateKey}_DAILY_L${tier}`);
    const chosenBucket = buckets[seed % buckets.length];
    const shard = await loadShard(chosenBucket);
    if (shard && shard.length) {
      for (let offset = 0; offset < Math.min(shard.length, 40); offset++) {
        const candidate = unpackShardItem(shard[(seed + offset * 7) % shard.length]);
        if (buildRuntimePuzzle(candidate)) return candidate;
      }
    }
    const bank = getBankPool();
    if (!bank.length) return null;
    const byTier = bank.filter(s => s.l === tier);
    const pool = byTier.length ? byTier : bank;
    for (let offset = 0; offset < Math.min(pool.length, 40); offset++) {
      const candidate = pool[(seed + offset * 7) % pool.length];
      if (buildRuntimePuzzle(candidate)) return candidate;
    }
    return pool[0] || null;
  }

  async function pickLadderSpec(divIdx, ptsInDiv, currentDiffElo) {
    const div = DIVISIONS[Math.min(DIVISIONS.length - 1, Math.max(0, divIdx))];
    const ratio = Math.max(0, Math.min(1, (ptsInDiv || 0) / POINTS_PER_DIV));
    const baseTarget = div.minElo + ratio * (div.maxElo - div.minElo);
    const blendedTarget = Math.max(div.minElo, Math.min(div.maxElo + 90, Math.round(baseTarget * 0.65 + (currentDiffElo || baseTarget) * 0.35)));
    const primaryBucket = clampBucket(blendedTarget);

    const shard = await loadShard(primaryBucket);
    if (shard && shard.length) {
      for (let tries = 0; tries < 40; tries++) {
        const raw = shard[Math.floor(Math.random() * shard.length)];
        const fen = Array.isArray(raw) ? raw[0] : (raw && raw.f);
        if (!fen || ladderUsedSession.has(fen)) continue;
        const spec = unpackShardItem(raw);
        if (buildRuntimePuzzle(spec)) {
          ladderUsedSession.add(spec.f);
          return spec;
        }
      }
      ladderUsedSession.clear();
      const fallbackSpec = unpackShardItem(shard[Math.floor(Math.random() * shard.length)]);
      if (buildRuntimePuzzle(fallbackSpec)) return fallbackSpec;
    }

    const bank = getBankPool();
    if (!bank.length) return null;
    const pickFrom = (list) => {
      if (!list.length) return null;
      const scored = list
        .filter(s => !ladderUsedSession.has(s.f))
        .map(s => ({ s, diff: Math.abs(specRating(s) - blendedTarget) }))
        .sort((a, b) => a.diff - b.diff);
      const topSlice = scored.slice(0, Math.min(20, scored.length));
      if (!topSlice.length) return null;
      for (let tries = 0; tries < topSlice.length; tries++) {
        const chosen = topSlice[Math.floor(Math.random() * topSlice.length)].s;
        if (buildRuntimePuzzle(chosen)) {
          ladderUsedSession.add(chosen.f);
          return chosen;
        }
      }
      return null;
    };

    const hit = pickFrom(bank);
    if (hit) return hit;
    ladderUsedSession.clear();
    return pickFrom(bank);
  }

  function advShapeFor(idx1) {
    if (idx1 === MILESTONES_PER_DIV) return 'challenge';
    if (idx1 === 5 || idx1 === 3 || idx1 === 8) return 'goal';
    return 'task';
  }

  async function refreshLadderLeaderboard() {
    if (typeof Accounts.getLadderLeaderboard !== 'function') {
      ladderBoardList = [];
      return;
    }
    ladderBoardLoading = true;
    renderLadderView();
    try {
      ladderBoardList = await Accounts.getLadderLeaderboard('all', 25);
    } catch (e) {
      ladderBoardList = [];
    }
    ladderBoardLoading = false;
    if (activeMode === 'tree') renderLadderView();
  }

  function stopTimers() {
    if (stopwatchInterval) { clearInterval(stopwatchInterval); stopwatchInterval = null; }
    if (setupTimer) { clearTimeout(setupTimer); setupTimer = null; }
    if (replyTimer) { clearTimeout(replyTimer); replyTimer = null; }
    if (countdownTimer) { clearTimeout(countdownTimer); countdownTimer = null; }
    if (finishDelayTimer) { clearTimeout(finishDelayTimer); finishDelayTimer = null; }
    if (yesterdayPlayTimer) { clearTimeout(yesterdayPlayTimer); yesterdayPlayTimer = null; }
  }

  function computeCurrentElapsed() {
    if (activeMode === 'tree' && activeTask) return getTaskElapsedMs(activeTask);
    if (activeMode === 'daily' && activeDailyStartedAt) return Math.max(0, Date.now() - activeDailyStartedAt);
    return elapsedMs;
  }

  function updateLiveWatchDom() {
    const el = document.getElementById('mh-live-watch');
    if (el) {
      el.textContent = formatTimeMs(elapsedMs);
      if (activeMode === 'tree') {
        el.classList.toggle('overtime', elapsedMs >= TIME_LIMIT_MS);
      }
    }
    const ptsChip = document.getElementById('mh-live-pts');
    if (ptsChip && activeMode === 'tree' && puzzle && puzzle.status === 'pending') {
      const preview = calculatePuzzlePoints(elapsedMs, puzzle.mistakes || 0);
      ptsChip.textContent = preview.delta >= 0 ? `+${preview.delta} pkt` : `${preview.delta} pkt`;
      ptsChip.className = 'mh-live-pts-chip ' + (preview.delta < 0 ? 'neg' : (puzzle.mistakes > 0 || elapsedMs >= 20000 ? 'warn' : ''));
    }
  }

  function startStopwatch() {
    if (stopwatchInterval) clearInterval(stopwatchInterval);
    elapsedMs = computeCurrentElapsed();
    updateLiveWatchDom();
    stopwatchInterval = setInterval(() => {
      elapsedMs = computeCurrentElapsed();
      updateLiveWatchDom();
    }, 100);
  }

  function stopStopwatch() {
    elapsedMs = computeCurrentElapsed();
    if (stopwatchInterval) {
      clearInterval(stopwatchInterval);
      stopwatchInterval = null;
    }
    updateLiveWatchDom();
    const el = document.getElementById('mh-live-watch');
    if (el) el.classList.add('frozen');
  }

  function ensureBoardOverlay() {
    const wrapper = document.getElementById('board-wrapper');
    if (!wrapper) return null;
    let ov = document.getElementById('mh-board-overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'mh-board-overlay';
      ov.className = 'mh-board-overlay hidden';
      wrapper.appendChild(ov);
      ov.addEventListener('click', (e) => {
        if (e.target.closest('[data-mh-start-gate]')) beginGateCountdown();
      });
    }
    return ov;
  }

  function clearBoardGate() {
    if (countdownTimer) { clearTimeout(countdownTimer); countdownTimer = null; }
    gatePhase = 'idle';
    countdownVal = 0;
    if (State.mode !== 'tree') document.body.classList.remove('mh-wide-ladder');
    const wrapper = document.getElementById('board-wrapper');
    if (wrapper) wrapper.classList.remove('mh-blurred');
    const ov = document.getElementById('mh-board-overlay');
    if (ov) {
      ov.classList.add('hidden');
      ov.innerHTML = '';
    }
  }

  function showLoadingGate(label = 'Ładowanie zadania...') {
    if (countdownTimer) { clearTimeout(countdownTimer); countdownTimer = null; }
    gatePhase = 'loading';
    const wrapper = document.getElementById('board-wrapper');
    const ov = ensureBoardOverlay();
    if (wrapper) wrapper.classList.add('mh-blurred');
    if (ov) {
      ov.classList.remove('hidden');
      ov.innerHTML = `<div class="mh-gate-kicker">${escapeHtml(label)}</div>`;
    }
  }

  function renderBoardGate() {
    const wrapper = document.getElementById('board-wrapper');
    const ov = ensureBoardOverlay();
    if (!wrapper || !ov) return;

    if (!isActive() || !puzzle || (gatePhase !== 'ready' && gatePhase !== 'countdown')) {
      wrapper.classList.remove('mh-blurred');
      ov.classList.add('hidden');
      ov.innerHTML = '';
      return;
    }

    wrapper.classList.add('mh-blurred');
    ov.classList.remove('hidden');

    const isWhite = puzzle.colorToMove === 'w';
    const turnText = isWhite ? 'Twój ruch: Białe' : 'Twój ruch: Czarne';
    const turnCls = isWhite ? 'white' : 'black';
    const meta = getLadderMeta();
    const div = meta.divInfo;
    const kicker = activeMode === 'daily'
      ? `${ICONS.star}<span>Zadanie Dnia • ${'★'.repeat(dailyTier)}</span>`
      : `${ICONS.shield}<span>${div.name} • ${div.ptsInDiv}/${POINTS_PER_DIV} pkt</span>`;

    if (gatePhase === 'ready') {
      ov.innerHTML = `
        <div class="mh-gate-kicker">${kicker}</div>
        <div class="mh-gate-turn ${turnCls}"><span class="mh-gate-dot"></span><span>${turnText}</span></div>
        <button type="button" class="mh-gate-start-btn" data-mh-start-gate="1">${ICONS.play}<span>START</span></button>
        <div class="mh-gate-sub">${escapeHtml(puzzle.gateSub || '')}</div>
      `;
    } else if (gatePhase === 'countdown') {
      ov.innerHTML = `
        <div class="mh-gate-turn ${turnCls}"><span class="mh-gate-dot"></span><span>${turnText}</span></div>
        <div class="mh-countdown-num">${countdownVal}</div>
      `;
    }
  }

  function prepareBoardGate(pz) {
    stopTimers();
    stepIdx = 0;
    elapsedMs = 0;
    busy = false;
    verifyingEngine = false;
    awaitingLadderRetry = false;
    gatePhase = 'ready';
    countdownVal = 0;
    syncWideLadderMode();
    State.selectedSquare = null;
    State.lineFx = null;
    State.hoverFx = null;
    State.flipped = pz.colorToMove === 'b';
    renderEvalBar(0, null);

    chess = new Chess(pz.fenSetup || pz.fenStart);
    lastMove = null;
    renderBoardGate();
    renderBoard(false);
    renderActiveView();
  }

  function resumeStartedPuzzle(pz, savedStepIdx) {
    stopTimers();
    busy = false;
    verifyingEngine = false;
    awaitingLadderRetry = false;
    gatePhase = 'playing';
    countdownVal = 0;
    syncWideLadderMode();
    State.selectedSquare = null;
    State.lineFx = null;
    State.hoverFx = null;
    State.flipped = pz.colorToMove === 'b';
    renderEvalBar(0, null);

    chess = new Chess(pz.fenStart);
    lastMove = pz.setupMove ? { from: pz.setupMove.from, to: pz.setupMove.to } : null;
    let targetStep = Math.max(0, Math.min(pz.solution.length - 1, Number(savedStepIdx) || 0));
    if (targetStep % 2 === 1 && targetStep + 1 < pz.solution.length) targetStep++;
    if (targetStep % 2 === 1) targetStep = Math.max(0, targetStep - 1);

    stepIdx = 0;
    for (let i = 0; i < targetStep; i++) {
      const st = pz.solution[i];
      if (!st) break;
      const mv = chess.move({ from: st.from, to: st.to, promotion: st.uci[4] || 'q' });
      if (!mv) break;
      lastMove = { from: mv.from, to: mv.to };
      stepIdx++;
    }

    renderBoardGate();
    startStopwatch();
    renderBoard(false);
    renderActiveView();
  }

  function beginGateCountdown() {
    if (!isActive() || !puzzle || gatePhase !== 'ready') return;
    gatePhase = 'countdown';
    countdownVal = 3;
    playBeep(520, 0.07, 0.14);
    renderBoardGate();
    renderActiveView();

    const stepCountdown = () => {
      if (!isActive() || !puzzle || gatePhase !== 'countdown') return;
      countdownVal--;
      if (countdownVal > 0) {
        playBeep(520, 0.07, 0.14);
        renderBoardGate();
        countdownTimer = setTimeout(stepCountdown, 700);
      } else {
        playBeep(820, 0.1, 0.16);
        gatePhase = 'playing';
        const sideTxt = puzzle.colorToMove === 'w' ? 'Białe' : 'Czarne';
        puzzle.feedback = pickMsg('startPlay', { side: sideTxt });
        renderBoardGate();
        launchPuzzlePlay(puzzle);
      }
    };

    countdownTimer = setTimeout(stepCountdown, 700);
  }

  function markPuzzleClockStarted() {
    const now = Date.now();
    if (activeMode === 'tree' && activeTask) {
      if (!activeTask.startedAt) {
        activeTask.startedAt = now;
        persistActiveTask(activeTask);
      }
    } else if (activeMode === 'daily' && activeDailyKey) {
      if (!activeDailyStartedAt) {
        activeDailyStartedAt = now;
        writeLocalJson(activeDailyKey, { startedAt: now });
      }
    }
    startStopwatch();
  }

  function launchPuzzlePlay(pz) {
    if (pz.fenSetup && pz.setupMove) {
      chess = new Chess(pz.fenSetup);
      lastMove = null;
      busy = true;
      renderBoard(false);
      renderActiveView();
      setupTimer = setTimeout(() => {
        if (!isActive() || !puzzle) return;
        chess = new Chess(pz.fenStart);
        lastMove = { from: pz.setupMove.from, to: pz.setupMove.to };
        busy = false;
        SoundFX.play(pz.setupMove.captured ? 'capture' : 'move');
        markPuzzleClockStarted();
        renderBoard(false);
        renderActiveView();
      }, 280);
    } else {
      chess = new Chess(pz.fenStart);
      lastMove = null;
      busy = false;
      markPuzzleClockStarted();
      renderBoard(false);
      renderActiveView();
    }
  }

  function ensureView(id) {
    let el = document.getElementById(id);
    if (el) return el;
    const reviewEl = document.getElementById('view-review');
    if (!reviewEl || !reviewEl.parentElement) return null;
    el = document.createElement('div');
    el.id = id;
    el.className = 'hidden';
    reviewEl.parentElement.appendChild(el);
    return el;
  }

  async function evaluateAlternativeWithStockfish(fenBefore, fenAfterAttempt, expectedUci, moverColor, puzzleTheme) {
    const gExp = new Chess(fenBefore);
    const expMove = gExp.move({ from: expectedUci.slice(0, 2), to: expectedUci.slice(2, 4), promotion: expectedUci[4] || 'q' });
    if (!expMove) return { accepted: false, evAtt: null };
    const fenAfterExp = gExp.fen();

    const evExp = await EngineHub.analyze(fenAfterExp, 'fast');
    const evAtt = await EngineHub.analyze(fenAfterAttempt, 'fast');

    const sign = moverColor === 'w' ? 1 : -1;
    const expMate = evExp && evExp.mate !== null ? evExp.mate * sign : null;
    const attMate = evAtt && evAtt.mate !== null ? evAtt.mate * sign : null;
    const expCp = evExp ? evExp.cp * sign : 300;
    const attCp = evAtt ? evAtt.cp * sign : -300;

    if (attMate !== null && attMate > 0) return { accepted: true, evAtt };
    if (expMate !== null && expMate > 0) {
      if (puzzleTheme === 'mate' || expMate <= 2) return { accepted: false, evAtt };
      return { accepted: attCp >= 550, evAtt };
    }
    const closeEnough = (attCp >= expCp - 110 && attCp >= 160) || (expCp >= 350 && attCp >= 300);
    return { accepted: closeEnough, evAtt };
  }

  function rebuildRemainingSolutionFromPv(fenAfterUserMove, pv, remainingPlies) {
    if (!pv || !pv.length || remainingPlies <= 0) return [];
    const g = new Chess(fenAfterUserMove);
    const out = [];
    const limit = Math.min(pv.length, remainingPlies);
    for (let i = 0; i < limit; i++) {
      const u = pv[i];
      if (!u || u.length < 4) break;
      const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
      if (!mv) break;
      out.push({ uci: mv.from + mv.to + (mv.promotion || ''), san: mv.san, from: mv.from, to: mv.to, piece: mv.piece, captured: mv.captured || null });
      if (g.in_checkmate()) break;
    }
    if (out.length === 1) return [];
    if (out.length % 2 === 1) out.pop();
    return out;
  }

  function buildWinMessageForLadder(ptsRes, frozenMs, mistakes) {
    const timeStr = formatTimeMs(frozenMs);
    if (ptsRes.tier === 'multi_err') return pickMsg('winLossErr', { time: timeStr, mistakes, loss: Math.abs(ptsRes.delta) });
    if (ptsRes.tier === 'timeout') return pickMsg('winLossTime', { time: timeStr, loss: Math.abs(ptsRes.delta) });
    if (ptsRes.tier === 'half') return pickMsg('winHalf', { time: timeStr, pts: ptsRes.delta });
    if (ptsRes.tier === '5') return pickMsg('winTier5', { time: timeStr });
    if (ptsRes.tier === '10') return pickMsg('winTier10', { time: timeStr });
    if (ptsRes.tier === '20') return pickMsg('winTier20', { time: timeStr });
    if (ptsRes.tier === '30') return pickMsg('winTier30', { time: timeStr });
    return pickMsg('winTier60', { time: timeStr });
  }

  async function finalizeDailyAttempt(solved, frozenTimeMs) {
    stopStopwatch();
    busy = false;
    verifyingEngine = false;
    gatePhase = 'done';
    if (activeDailyKey) writeLocalJson(activeDailyKey, null);
    activeDailyStartedAt = null;
    if (!puzzle) return;
    const finalMs = typeof frozenTimeMs === 'number' ? frozenTimeMs : elapsedMs;
    elapsedMs = finalMs;
    puzzle.status = solved ? 'solved' : 'failed';
    const todayKey = getWarsawDateKey(0);
    const tier = dailyTier;

    try {
      const saved = await Accounts.submitDailyEntry(todayKey, tier, { solved, timeMs: finalMs });
      dailyStatusMap[tier] = saved;
    } catch (err) {
      dailyStatusMap[tier] = { solved, timeMs: finalMs, name: Accounts.getDisplayName() };
    }

    try {
      dailyBoardList = await Accounts.getDailyLeaderboard(todayKey, tier, 25);
    } catch (err) {
      dailyBoardList = [];
    }

    renderBoard(false);
    renderDailyView();
  }

  async function finalizeLadderSolved(frozenTimeMs) {
    stopStopwatch();
    busy = false;
    verifyingEngine = false;
    gatePhase = 'done';
    if (!puzzle) return;
    const finalMs = typeof frozenTimeMs === 'number' ? frozenTimeMs : elapsedMs;
    elapsedMs = finalMs;
    puzzle.status = 'solved';

    const root = Accounts.getTreeState() || {};
    const meta = getLadderMeta();
    const prevDiv = meta.divInfo;
    const ptsRes = calculatePuzzlePoints(finalMs, puzzle.mistakes || 0);

    const nextPoints = Math.max(0, meta.points + ptsRes.delta);
    const nextSolved = meta.solvedCount + 1;
    const nextDiv = getDivisionByPoints(nextPoints);
    const promoted = nextDiv.idx > prevDiv.idx;
    const demoted = nextDiv.idx < prevDiv.idx;

    const diffShift = ptsRes.delta > 0 ? Math.round(ptsRes.delta * 1.4) : Math.round(ptsRes.delta * 1.5);
    const nextDiffElo = Math.max(nextDiv.minElo, Math.min(nextDiv.maxElo + 60, meta.diffElo + diffShift));

    const cleanSolve = puzzle.mistakes === 0 && !ptsRes.overTime;
    const nextStreak = cleanSolve ? (meta.streak + 1) : 0;
    const isNewRecord = nextStreak >= 3 && nextStreak > meta.bestStreak;
    const nextBest = Math.max(meta.bestStreak, nextStreak);

    const history = meta.history.slice(-149);
    history.push({
      timeMs: Math.round(finalMs),
      delta: ptsRes.delta,
      pointsAfter: nextPoints,
      divIdx: nextDiv.idx,
      mistakes: puzzle.mistakes || 0,
      label: ptsRes.label
    });

    let streakBanner = '';
    if (isNewRecord) streakBanner = `Nowy rekord serii: ${nextStreak} czystych zadań z rzędu!`;
    else if (nextStreak === 3) streakBanner = 'Seria 3 z rzędu! Łapiesz świetny rytm!';
    else if (nextStreak === 5) streakBanner = 'Seria 5 z rzędu! Punkty sypią się jak szalone!';
    else if (nextStreak === 10) streakBanner = 'Seria 10 bez błędu! Absolutna dominacja!';
    else if (nextStreak > 10 && nextStreak % 5 === 0) streakBanner = `Niesamowita seria ${nextStreak} z rzędu!`;

    puzzle.feedback = buildWinMessageForLadder(ptsRes, finalMs, puzzle.mistakes || 0);
    lastLadderReward = {
      ...ptsRes,
      timeMs: finalMs,
      mistakes: puzzle.mistakes || 0,
      newDiv: nextDiv,
      promotedDiv: promoted ? nextDiv : null,
      demotedDiv: demoted ? nextDiv : null,
      streakBanner
    };

    if (promoted) {
      selectedDivIdx = nextDiv.idx;
      showAdvancementToast('Awans do Wyższej Dywizji!', `Przekroczono próg 250 pkt — witaj w ${nextDiv.name}!`, nextDiv.color, true);
    } else if (demoted) {
      selectedDivIdx = nextDiv.idx;
      showAdvancementToast('Spadek Dywizji', `Strata punktów — spadasz do ${nextDiv.name}.`, '#ff6b6b', false);
    } else if (ptsRes.delta > 0) {
      showAdvancementToast(`+${ptsRes.delta} pkt`, `${nextDiv.name}: ${nextDiv.ptsInDiv}/${POINTS_PER_DIV} pkt (${formatTimeMs(finalMs)})`, nextDiv.color, false);
    } else {
      showAdvancementToast(`${ptsRes.delta} pkt`, `${ptsRes.label} • ${nextDiv.name}: ${nextDiv.ptsInDiv}/${POINTS_PER_DIV} pkt`, '#ff6b6b', false);
    }

    activeTask = null;
    writeLocalJson(ladderStorageKey(), null);

    try {
      await Accounts.saveTreeState({
        ...root,
        points: nextPoints,
        elo: nextDiffElo,
        rungSolved: nextSolved,
        history,
        streak: nextStreak,
        bestStreak: nextBest,
        activeTask: null
      });
      syncTopbarRank();
      if (typeof Accounts.saveLadderLeaderboard === 'function') {
        await Accounts.saveLadderLeaderboard('all', {
          points: nextPoints,
          elo: nextDiffElo,
          solved: nextSolved,
          divIdx: nextDiv.idx,
          bestStreak: nextBest
        }).catch(() => {});
      }
      if (typeof Accounts.getLadderLeaderboard === 'function') {
        ladderBoardList = await Accounts.getLadderLeaderboard('all', 25).catch(() => ladderBoardList);
      }
    } catch (err) {}

    renderBoard(false);
    renderLadderView();
  }

  async function handleUserMove(fromSq, toSq) {
    if (!canMove() || !puzzle || !chess) return false;
    const fenBefore = chess.fen();
    const attempt = chess.move({ from: fromSq, to: toSq, promotion: 'q' });
    if (!attempt) return false;

    const attemptUci = attempt.from + attempt.to + (attempt.promotion || '');
    const expected = puzzle.solution[stepIdx];
    State.selectedSquare = null;

    let accepted = false;
    let isAlternative = false;
    let altEv = null;

    if (chess.in_checkmate() || (expected && attemptUci === expected.uci)) {
      accepted = true;
    } else if (expected) {
      verifyingEngine = true;
      busy = true;
      lastMove = { from: attempt.from, to: attempt.to };
      puzzle.feedback = pickMsg('checking');
      renderBoard(false);
      renderActiveView();

      const checkRes = await evaluateAlternativeWithStockfish(
        fenBefore,
        chess.fen(),
        expected.uci,
        puzzle.colorToMove,
        puzzle.theme
      );
      verifyingEngine = false;

      if (!isActive() || !puzzle) return true;
      if (checkRes.accepted) {
        accepted = true;
        isAlternative = true;
        altEv = checkRes.evAtt;
        puzzle.usedAlternative = true;
      }
    }

    if (accepted) {
      lastMove = { from: attempt.from, to: attempt.to };
      State.lineFx = { arrows: [], highlights: [{ sq: attempt.to, color: 'rgba(129, 182, 76, 0.48)' }] };

      if (isAlternative) {
        const remainingBefore = puzzle.solution.length - 1 - stepIdx;
        const altPv = altEv && altEv.lines && altEv.lines[0] ? altEv.lines[0].pv : [];
        const tailMoves = rebuildRemainingSolutionFromPv(chess.fen(), altPv, Math.min(4, Math.max(0, remainingBefore)));
        puzzle.solution = puzzle.solution.slice(0, stepIdx).concat([
          { uci: attemptUci, san: attempt.san, from: attempt.from, to: attempt.to, piece: attempt.piece, captured: attempt.captured || null },
          ...tailMoves
        ]);
        if (activeMode === 'tree' && activeTask) activeTask.solution = puzzle.solution;
      }

      stepIdx++;

      const moveSound = chess.in_checkmate()
        ? 'end'
        : chess.in_check()
        ? 'check'
        : attempt.captured
        ? 'capture'
        : (attempt.flags && (attempt.flags.includes('k') || attempt.flags.includes('q')))
        ? 'castle'
        : 'move';

      if (chess.in_checkmate() || stepIdx >= puzzle.solution.length) {
        stopStopwatch();
        const frozenMs = elapsedMs;
        busy = true;
        puzzle.status = 'finishing';
        SoundFX.play(moveSound);
        puzzle.feedback = pickMsg('finalFreeze', { san: attempt.san });
        renderBoard(false);
        renderActiveView();

        finishDelayTimer = setTimeout(async () => {
          if (!isActive() || !puzzle) return;
          const preview = activeMode === 'tree' ? calculatePuzzlePoints(frozenMs, puzzle.mistakes || 0) : { delta: 1 };
          if (preview.delta >= 0) playVictoryChime();
          else SoundFX.play('blunder');

          if (activeMode === 'daily') {
            puzzle.feedback = pickMsg('dailyWin', { tier: dailyTier, time: formatTimeMs(frozenMs) });
            await finalizeDailyAttempt(true, frozenMs);
          } else if (activeMode === 'tree') {
            await finalizeLadderSolved(frozenMs);
          }
        }, 1000);
        return true;
      }

      puzzle.feedback = isAlternative
        ? pickMsg('altStep', { san: attempt.san })
        : pickMsg('goodStep', { san: attempt.san });
      SoundFX.play(moveSound);
      busy = true;
      renderBoard(false);
      renderActiveView();

      const oppMove = puzzle.solution[stepIdx];
      if (activeMode === 'tree' && activeTask && oppMove) {
        activeTask.stepIdx = stepIdx + 1;
        persistActiveTask(activeTask);
      }

      replyTimer = setTimeout(() => {
        if (!isActive() || !puzzle || !oppMove) return;
        const om = chess.move({ from: oppMove.from, to: oppMove.to, promotion: oppMove.uci[4] || 'q' });
        if (om) {
          lastMove = { from: om.from, to: om.to };
          stepIdx++;
          State.lineFx = null;
          puzzle.feedback = pickMsg('oppReply', { san: om.san });
          SoundFX.play(chess.in_check() ? 'check' : (om.captured ? 'capture' : 'move'));
        }
        busy = false;
        renderBoard(false);
        renderActiveView();
      }, 420);
      return true;
    }

    lastMove = { from: attempt.from, to: attempt.to };
    State.lineFx = { arrows: [], highlights: [{ sq: attempt.to, color: 'rgba(250, 65, 45, 0.52)' }] };
    SoundFX.play('blunder');

    if (activeMode === 'daily') {
      stopStopwatch();
      const frozenMs = elapsedMs;
      puzzle.feedback = pickMsg('wrongDaily', { san: attempt.san });
      await finalizeDailyAttempt(false, frozenMs);
      return true;
    }

    puzzle.mistakes++;
    awaitingLadderRetry = true;
    busy = false;
    if (activeTask) {
      activeTask.mistakes = puzzle.mistakes;
      persistActiveTask(activeTask);
    }
    elapsedMs = computeCurrentElapsed();
    const proj = calculatePuzzlePoints(elapsedMs, puzzle.mistakes);
    if (puzzle.mistakes === 1) {
      puzzle.feedback = pickMsg('wrongLadderFirst', { san: attempt.san });
    } else {
      puzzle.feedback = pickMsg('wrongLadderMulti', { san: attempt.san, mistakes: puzzle.mistakes, loss: proj.delta });
    }
    renderBoard(false);
    renderLadderView();
    return true;
  }

  function undoLadderWrongMove() {
    if (activeMode !== 'tree' || !awaitingLadderRetry || !chess || !puzzle) return;
    chess.undo();
    awaitingLadderRetry = false;
    State.lineFx = null;
    State.selectedSquare = null;
    lastMove = stepIdx > 0
      ? { from: puzzle.solution[stepIdx - 1].from, to: puzzle.solution[stepIdx - 1].to }
      : (puzzle.setupMove ? { from: puzzle.setupMove.from, to: puzzle.setupMove.to } : null);
    puzzle.feedback = pickMsg('retryPrompt');
    renderBoard(false);
    renderLadderView();
  }

  async function loadDailyTier(tier) {
    stopTimers();
    if (dailyTab === 'today') showLoadingGate(`Ładowanie zadania ${tier}★...`);
    else clearBoardGate();

    dailyTier = tier;
    dailyLoading = true;
    puzzle = null;
    chess = null;
    lastMove = null;
    dailyBoardList = [];
    activeDailyKey = null;
    activeDailyStartedAt = null;
    renderDailyView();

    const dateKey = getWarsawDateKey(dailyTab === 'yesterday' ? -1 : 0);
    const spec = await getDeterministicDailySpec(dateKey, tier);
    const built = buildRuntimePuzzle(spec);

    if (dailyTab === 'yesterday') {
      puzzle = built;
      yesterdayStep = 0;
      dailyLoading = false;
      if (puzzle) {
        State.flipped = puzzle.colorToMove === 'b';
        applyYesterdayStep(0, false);
      }
      renderDailyView();
      return;
    }

    const [myEntry, lb] = await Promise.all([
      Accounts.getDailyEntry(dateKey, tier).catch(() => null),
      Accounts.getDailyLeaderboard(dateKey, tier, 25).catch(() => [])
    ]);

    dailyStatusMap[tier] = myEntry;
    dailyBoardList = lb;
    dailyLoading = false;
    puzzle = built;

    if (!puzzle) {
      clearBoardGate();
      renderDailyView();
      return;
    }

    activeDailyKey = dailyStorageKey(dateKey, tier);

    if (myEntry) {
      writeLocalJson(activeDailyKey, null);
      clearBoardGate();
      puzzle.status = myEntry.solved ? 'solved' : 'failed';
      elapsedMs = myEntry.timeMs || 0;
      chess = new Chess(puzzle.fenStart);
      if (myEntry.solved) {
        for (const st of puzzle.solution) {
          chess.move({ from: st.from, to: st.to, promotion: st.uci[4] || 'q' });
          lastMove = { from: st.from, to: st.to };
        }
      } else {
        lastMove = puzzle.setupMove ? { from: puzzle.setupMove.from, to: puzzle.setupMove.to } : null;
      }
      State.flipped = puzzle.colorToMove === 'b';
      renderBoard(false);
      renderDailyView();
      return;
    }

    const savedDaily = readLocalJson(activeDailyKey);
    const sideTxt = puzzle.colorToMove === 'w' ? 'Białe' : 'Czarne';
    if (savedDaily && savedDaily.startedAt) {
      activeDailyStartedAt = savedDaily.startedAt;
      puzzle.feedback = `Wznowiono Zadanie Dnia (${tier}★) — stoper cały czas biegł! Ruch mają ${sideTxt}.`;
      resumeStartedPuzzle(puzzle, 0);
      return;
    }

    const msg = pickMsg('preStartDaily', { tier, side: sideTxt });
    puzzle.gateSub = msg;
    puzzle.feedback = msg;
    prepareBoardGate(puzzle);
  }

  function applyYesterdayStep(step, withSound = false) {
    if (!puzzle) return;
    const clamped = Math.max(0, Math.min(puzzle.solution.length, step));
    yesterdayStep = clamped;
    chess = new Chess(puzzle.fenStart);
    lastMove = puzzle.setupMove ? { from: puzzle.setupMove.from, to: puzzle.setupMove.to } : null;
    for (let i = 0; i < clamped; i++) {
      const st = puzzle.solution[i];
      const mv = chess.move({ from: st.from, to: st.to, promotion: st.uci[4] || 'q' });
      if (mv) lastMove = { from: mv.from, to: mv.to };
    }
    if (clamped > 0) {
      const cur = puzzle.solution[clamped - 1];
      State.lineFx = {
        arrows: [{ from: cur.from, to: cur.to, color: (clamped - 1) % 2 === 0 ? 'rgba(129, 182, 76, 0.94)' : 'rgba(255, 164, 89, 0.9)', width: 19 }],
        highlights: [{ sq: cur.to, color: 'rgba(129, 182, 76, 0.34)' }]
      };
      if (withSound) SoundFX.play(cur.captured ? 'capture' : 'move');
    } else {
      State.lineFx = null;
    }
    renderBoard(false);
    renderDailyView();
  }

  function playYesterdaySolution() {
    if (!puzzle) return;
    if (yesterdayPlayTimer) { clearTimeout(yesterdayPlayTimer); yesterdayPlayTimer = null; }
    applyYesterdayStep(0, false);
    const tick = (s) => {
      if (activeMode !== 'daily' || dailyTab !== 'yesterday' || !puzzle) return;
      if (s > puzzle.solution.length) return;
      applyYesterdayStep(s, true);
      if (s < puzzle.solution.length) yesterdayPlayTimer = setTimeout(() => tick(s + 1), 650);
    };
    yesterdayPlayTimer = setTimeout(() => tick(1), 450);
  }

  function renderDailyLeaderboardHtml() {
    const uid = Accounts.getUser() ? Accounts.getUser().uid : '';
    if (!dailyBoardList.length) {
      return `<div class="mh-lb-box"><div class="mh-lb-title"><span class="mh-lb-title-left">${ICONS.trophy}<span>Topka czasu dzisiaj (${dailyTier}★)</span></span></div><div style="font-size:12px;color:#9d9891;">Nikt jeszcze dzisiaj nie rozwiązał tego zadania. Bądź pierwszy!</div></div>`;
    }
    const rows = dailyBoardList.map((item, i) => `
      <div class="mh-lb-row ${item.uid === uid ? 'me' : ''} ${i < 3 ? 'top' + (i + 1) : ''}">
        <span class="mh-lb-rank">#${i + 1}</span>
        <span class="mh-lb-name">${escapeHtml(item.name || 'Gracz')}</span>
        <span class="mh-lb-time">${formatTimeMs(item.timeMs)}</span>
      </div>
    `).join('');
    return `<div class="mh-lb-box"><div class="mh-lb-title"><span class="mh-lb-title-left">${ICONS.trophy}<span>Topka czasu dzisiaj (${dailyTier}★)</span></span></div><div class="mh-lb-list">${rows}</div></div>`;
  }

  function renderLadderLeaderboardHtml(compact = false) {
    const uid = Accounts.getUser() ? Accounts.getUser().uid : '';
    const title = compact ? 'Top 3 • Drabinka Dywizji' : 'Topka Drabinki';
    const moreBtn = compact ? `<button type="button" class="mh-lb-more" data-mh-ltab="lb">Pełna topka →</button>` : '';

    if (ladderBoardLoading) {
      return `<div class="mh-lb-box"><div class="mh-lb-title"><span class="mh-lb-title-left">${ICONS.trophy}<span>${title}</span></span></div><div style="font-size:12px;color:#9d9891;">Ładowanie rankingu...</div></div>`;
    }
    const sorted = ladderBoardList.slice().sort((a, b) => {
      const pa = typeof a.points === 'number' ? a.points : ((a.solved || 0) * STEP_PTS);
      const pb = typeof b.points === 'number' ? b.points : ((b.solved || 0) * STEP_PTS);
      return (pb - pa) || ((b.bestStreak || 0) - (a.bestStreak || 0));
    });
    const source = compact ? sorted.slice(0, 3) : sorted;
    if (!source.length) {
      return `<div class="mh-lb-box"><div class="mh-lb-title"><span class="mh-lb-title-left">${ICONS.trophy}<span>${title}</span></span>${moreBtn}</div><div style="font-size:12px;color:#9d9891;">Brak wyników — zdobądź pierwsze punkty, aby pojawić się w topce!</div></div>`;
    }
    const rows = source.map((item, i) => {
      const pts = typeof item.points === 'number' ? item.points : ((item.solved || 0) * STEP_PTS);
      const d = getDivisionByPoints(pts);
      return `
        <div class="mh-lb-row ${item.uid === uid ? 'me' : ''} ${i < 3 ? 'top' + (i + 1) : ''}">
          <span class="mh-lb-rank">#${i + 1}</span>
          <div class="mh-lb-name">
            <div>${escapeHtml(item.name || 'Gracz')}</div>
            <div class="mh-lb-sub">${pts} pkt &bull; Zadania: ${item.solved || 0} &bull; Rekord serii: ${item.bestStreak || 0}</div>
          </div>
          <span class="mh-rank-chip" style="background:${d.bg};color:${d.color};border:1px solid ${d.color}66;">${ICONS.shield}<span>${d.name}</span></span>
        </div>
      `;
    }).join('');
    return `<div class="mh-lb-box"><div class="mh-lb-title"><span class="mh-lb-title-left">${ICONS.trophy}<span>${title}</span></span>${moreBtn}</div><div class="mh-lb-list">${rows}</div></div>`;
  }

  function renderDailyView() {
    const container = ensureView('view-daily');
    if (!container) return;

    const tierBtns = DAILY_TIERS.map((t) => {
      const st = dailyTab === 'today' ? dailyStatusMap[t] : null;
      const cls = st ? (st.solved ? 'done-ok' : 'done-fail') : '';
      const sub = dailyTab === 'yesterday'
        ? `${t} gwiazdki`
        : st
        ? (st.solved ? `OK • ${formatTimeMs(st.timeMs)}` : 'Spalona')
        : 'Do zrobienia';
      return `
        <button type="button" class="mh-tier-btn ${dailyTier === t ? 'active' : ''} ${cls}" data-mh-tier="${t}">
          <span class="mh-tier-stars">${'★'.repeat(t)}</span>
          <span class="mh-tier-sub">${sub}</span>
        </button>
      `;
    }).join('');

    let bodyHtml = '';
    if (dailyLoading) {
      bodyHtml = `<div class="mh-status-banner info">Ładowanie zadania i rankingu...</div>`;
    } else if (!puzzle) {
      bodyHtml = `<div class="mh-status-banner fail">Brak zadań w bazie <code>js/puzzle_bank.js</code>. Uruchom <code>python build_lichess_puzzles.py</code>.</div>`;
    } else if (dailyTab === 'yesterday') {
      const chips = puzzle.solution.map((s, i) => `
        <button type="button" class="mh-sol-chip ${yesterdayStep === i + 1 ? 'active' : ''}" data-mh-ystep="${i + 1}">${i + 1}. ${s.san}</button>
      `).join('');
      bodyHtml = `
        <div class="mh-status-banner info">
          <strong>Wczorajsze rozwiązanie (${getWarsawDateKey(-1)} • ${dailyTier}★)</strong>
        </div>
        <div class="mh-sol-chips">${chips}</div>
        <div class="mh-btn-row">
          <button type="button" class="mh-btn secondary" data-mh-ynav="-1">${ICONS.prev}<span>Wstecz</span></button>
          <button type="button" class="mh-btn" data-mh-action="y-play">${ICONS.play}<span>Odtwórz</span></button>
          <button type="button" class="mh-btn secondary" data-mh-ynav="1"><span>Dalej</span>${ICONS.next}</button>
        </div>
      `;
    } else {
      const sideLabel = puzzle.colorToMove === 'w' ? 'Ruch Białych' : 'Ruch Czarnych';
      const myEntry = dailyStatusMap[dailyTier];

      if (myEntry) {
        const banner = myEntry.solved
          ? `<div class="mh-status-banner ok">${escapeHtml(puzzle.feedback || `Okej, fajnie! Rozwiązano w ${formatTimeMs(myEntry.timeMs)}!`)}</div>`
          : `<div class="mh-status-banner fail"><strong>Próba na dziś zakończona.</strong> Błędny ruch spalił podejście — pełne rozwiązanie odblokuje się jutro w zakładce „Wczorajsze”.</div>`;
        bodyHtml = `${banner}${renderDailyLeaderboardHtml()}`;
      } else {
        const isFrozen = puzzle.status === 'finishing';
        bodyHtml = `
          <div class="mh-timer-strip">
            <span class="mh-turn-badge ${puzzle.colorToMove === 'w' ? 'white' : 'black'}">${sideLabel}</span>
            <span class="mh-stopwatch ${isFrozen ? 'frozen' : ''}" id="mh-live-watch">${formatTimeMs(elapsedMs)}</span>
          </div>
          <div class="mh-rule-note">Bez podpowiedzi i bez rozwiązań. Jedna pomyłka kończy próbę na dziś. Alternatywy Stockfisha są zaliczane.</div>
          <div class="pz-coach-row">
            <div class="pz-coach-avatar">${getCoachPiotrekSVG(verifyingEngine ? 'thinking' : isFrozen ? 'brilliant' : 'happy')}</div>
            <div class="pz-coach-bubble ${isFrozen ? 'good' : ''}">${escapeHtml(puzzle.feedback || '')}</div>
          </div>
          ${renderDailyLeaderboardHtml()}
        `;
      }
    }

    container.innerHTML = `
      <div class="mh-card">
        <div class="mh-head">
          <span class="mh-title">${ICONS.star}<span>Zadania Dnia</span></span>
          <button type="button" class="mh-close" data-mh-action="exit">${ICONS.close}<span>Zamknij</span></button>
        </div>
        <div class="mh-seg-tabs">
          <button type="button" class="mh-seg-btn ${dailyTab === 'today' ? 'active' : ''}" data-mh-dtab="today">Dzisiaj (${getWarsawDateKey(0)})</button>
          <button type="button" class="mh-seg-btn ${dailyTab === 'yesterday' ? 'active' : ''}" data-mh-dtab="yesterday">Wczorajsze</button>
        </div>
        <div class="mh-tier-row">${tierBtns}</div>
        ${bodyHtml}
      </div>
    `;
  }

  async function startCurrentLadderTask() {
    if (loadingLadderTask) return;
    loadingLadderTask = true;
    try {
      const meta = getLadderMeta();
      const divInfo = meta.divInfo;
      selectedDivIdx = divInfo.idx;
      activeDivIdx = divInfo.idx;
      lastLadderReward = null;

      let saved = loadPersistedActiveTask();
      let built = saved ? buildRuntimePuzzle(saved.spec) : null;

      if (!built) {
        ladderSubView = 'play';
        syncWideLadderMode();
        showLoadingGate(`Losowanie pozycji (${divInfo.name})...`);
        const spec = await pickLadderSpec(divInfo.idx, divInfo.ptsInDiv, meta.diffElo);
        built = buildRuntimePuzzle(spec);
        if (!built) {
          clearBoardGate();
          ladderSubView = 'board';
          renderLadderView();
          alert('Brak zadań w bazie puzzles/ oraz js/puzzle_bank.js.');
          return;
        }
        saved = {
          divIdx: divInfo.idx,
          spec,
          solution: built.solution,
          stepIdx: 0,
          startedAt: null,
          mistakes: 0,
          done: false
        };
        persistActiveTask(saved);
      } else {
        activeTask = saved;
        if (Array.isArray(saved.solution) && saved.solution.length) built.solution = saved.solution;
        built.mistakes = saved.mistakes || 0;
      }

      ladderSubView = 'play';
      puzzle = built;
      const sideTxt = puzzle.colorToMove === 'w' ? 'Białe' : 'Czarne';

      if (saved.startedAt) {
        puzzle.feedback = pickMsg('resumedLadder', { div: divInfo.name, side: sideTxt });
        resumeStartedPuzzle(puzzle, saved.stepIdx || 0);
        return;
      }

      const msg = pickMsg('preStartLadder', {
        div: divInfo.name,
        ptsInDiv: divInfo.ptsInDiv,
        rem: divInfo.remainingPts,
        nextDiv: divInfo.nextDiv ? divInfo.nextDiv.name : 'szczytu',
        side: sideTxt
      });

      puzzle.gateSub = msg;
      puzzle.feedback = msg;
      prepareBoardGate(puzzle);
    } finally {
      loadingLadderTask = false;
    }
  }

  function buildAdvancementInspectorHtml(divIdx, milestoneIdx, meta) {
    const div = DIVISIONS[divIdx];
    const nextDiv = divIdx < DIVISIONS.length - 1 ? DIVISIONS[divIdx + 1] : null;
    const curDiv = meta.divInfo;
    const reqPts = milestoneIdx * STEP_PTS;
    const shape = advShapeFor(milestoneIdx);
    const isBoss = milestoneIdx === MILESTONES_PER_DIV;
    const title = isBoss && nextDiv ? `Awans: ${nextDiv.name}` : MILESTONE_TITLES[milestoneIdx - 1];
    const typeLabel = isBoss ? 'Próg Awansu' : `${reqPts} pkt`;

    const existingActive = loadPersistedActiveTask();
    const hasRunningClock = Boolean(existingActive && existingActive.startedAt);

    let desc = '';
    let actionHtml = '';
    const isDivDone = divIdx < curDiv.idx;
    const isDivCurrent = divIdx === curDiv.idx;
    const isReached = isDivDone || (isDivCurrent && curDiv.ptsInDiv >= reqPts);
    const activeMilestone = Math.min(MILESTONES_PER_DIV, curDiv.doneMilestones + 1);

    if (isReached) {
      desc = isBoss && nextDiv
        ? `Próg ${POINTS_PER_DIV} pkt osiągnięty! Odblokowano dywizję ${nextDiv.name}.`
        : `Próg ${reqPts}/${POINTS_PER_DIV} pkt w dywizji ${div.name} został już zdobyty!`;
      if (isDivCurrent) {
        actionHtml = hasRunningClock
          ? `<button type="button" class="mh-btn" data-mh-action="ladder-start">${ICONS.clock}<span>Wznów (${formatTimeMs(getTaskElapsedMs(existingActive))})</span></button>`
          : `<button type="button" class="mh-btn" data-mh-action="ladder-start">${ICONS.play}<span>Graj dalej</span></button>`;
      }
    } else if (isDivCurrent) {
      const missingToNode = Math.max(0, reqPts - curDiv.ptsInDiv);
      if (hasRunningClock) {
        const liveSec = formatTimeMs(getTaskElapsedMs(existingActive));
        desc = `Zadanie w toku (czas cały czas leci: ${liveSec}) — dokończ, żeby zdobyć punkty!`;
        actionHtml = `<button type="button" class="mh-btn" data-mh-action="ladder-start">${ICONS.clock}<span>Wznów (${liveSec})</span></button>`;
      } else {
        desc = milestoneIdx === activeMilestone
          ? `Do tego progu brakuje ${missingToNode} pkt (${curDiv.ptsInDiv}/${POINTS_PER_DIV} pkt). Rozwiązuj poniżej 20s (+25 pkt), by awansować w ok. 10 zadań!`
          : `Zdobądź łącznie ${reqPts} pkt w ${div.name} (brakuje jeszcze ${missingToNode} pkt).`;
        actionHtml = `<button type="button" class="mh-btn" data-mh-action="ladder-start">${ICONS.play}<span>Nowe zadanie</span></button>`;
      }
    } else {
      desc = `Dywizja zablokowana — przekrocz próg ${POINTS_PER_DIV} pkt w ${DIVISIONS[divIdx - 1].name}, aby tu awansować.`;
    }

    const liveTag = (isDivCurrent && hasRunningClock) ? `<span class="mh-adv-type-tag live">W TOKU</span>` : '';

    return `
      <div class="mh-adv-insp-left">
        <div class="mh-adv-insp-ico" style="--div-col:${isBoss ? '#f6bf34' : div.color};">${isBoss ? ICONS.crown : (shape === 'goal' ? ICONS.target : ICONS.sword)}</div>
        <div>
          <div class="mh-adv-insp-title">
            <span>${reqPts} pkt • ${escapeHtml(title)}</span>
            <span class="mh-adv-type-tag ${shape}">${typeLabel}</span>
            ${liveTag}
          </div>
          <div class="mh-adv-insp-desc">${escapeHtml(desc)}</div>
        </div>
      </div>
      ${actionHtml}
    `;
  }

  function buildMinecraftAdvancementsHtml(divIdx, meta) {
    const div = DIVISIONS[divIdx];
    const curDiv = meta.divInfo;
    const isDivDone = divIdx < curDiv.idx;
    const isDivCurrent = divIdx === curDiv.idx;
    const activeMilestone = isDivCurrent ? Math.min(MILESTONES_PER_DIV, curDiv.doneMilestones + 1) : -1;

    const startX = 68;
    const stepX = 112;
    const canvasW = startX * 2 + (MILESTONES_PER_DIV - 1) * stepX;

    const pts = [];
    for (let m = 1; m <= MILESTONES_PER_DIV; m++) {
      const x = startX + (m - 1) * stepX;
      const laneIdx = LANE_PATTERN[(m - 1) % LANE_PATTERN.length];
      pts.push({ m, reqPts: m * STEP_PTS, x, y: LANE_Y[laneIdx] });
    }

    let pathsBg = '';
    let pathsFg = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      let d;
      if (a.y === b.y) d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
      else {
        const midX = Math.round((a.x + b.x) / 2);
        d = `M ${a.x} ${a.y} L ${midX} ${a.y} L ${midX} ${b.y} L ${b.x} ${b.y}`;
      }
      const bDone = isDivDone || (isDivCurrent && curDiv.ptsInDiv >= b.reqPts);
      const bCurrent = isDivCurrent && b.m === activeMilestone;
      const innerCol = bDone ? '#f6bf34' : (bCurrent ? div.color : '#524d47');
      pathsBg += `<path d="${d}" fill="none" stroke="#0c0b0a" stroke-width="8" stroke-linecap="square" stroke-linejoin="miter"/>`;
      pathsFg += `<path d="${d}" fill="none" stroke="${innerCol}" stroke-width="${(bDone || bCurrent) ? '4' : '3'}" stroke-linecap="square" stroke-linejoin="miter"/>`;
    }

    const activeSaved = loadPersistedActiveTask();
    let nodesHtml = '';
    for (const pt of pts) {
      const m = pt.m;
      const isBoss = m === MILESTONES_PER_DIV;
      const shape = advShapeFor(m);
      const reached = isDivDone || (isDivCurrent && curDiv.ptsInDiv >= pt.reqPts);
      const isCur = isDivCurrent && m === activeMilestone;
      const stateCls = reached ? 'done' : (isCur ? 'current' : 'locked');
      const innerIcon = (!reached && !isCur) ? ICONS.lock : (isBoss ? ICONS.crown : (shape === 'goal' ? ICONS.target : ICONS.sword));
      const pip = reached ? `<span class="mh-adv-check-pip">${ICONS.check}</span>` : '';
      const livePip = (isCur && activeSaved && activeSaved.startedAt) ? `<span class="mh-adv-live-pip">LIVE</span>` : '';
      const lbl = isCur ? (livePip ? `▶ WZNÓW` : `▶ ${pt.reqPts} pkt`) : (isBoss ? `250 pkt` : `${pt.reqPts} pkt`);

      nodesHtml += `
        <button type="button" class="mh-adv-node shape-${shape} ${stateCls}" style="left:${pt.x}px;top:${pt.y}px;--div-col:${div.color};" data-mh-adv-m="${m}">
          <span class="mh-adv-box">${innerIcon}${pip}${livePip}</span>
          <span class="mh-adv-lbl">${lbl}</span>
        </button>
      `;
    }

    const defaultM = isDivCurrent ? activeMilestone : (isDivDone ? MILESTONES_PER_DIV : 1);
    const focusM = hoveredMilestone && hoveredMilestone <= MILESTONES_PER_DIV ? hoveredMilestone : defaultM;
    const inspectorHtml = buildAdvancementInspectorHtml(divIdx, focusM, meta);

    return `
      <div class="mh-adv-frame" style="--div-col:${div.color};">
        <div class="mh-adv-hint">Przeciągnij myszką lub przewiń poziomo</div>
        <div class="mh-adv-viewport" id="mh-adv-viewport">
          <div class="mh-adv-canvas" style="width:${canvasW}px;">
            <svg class="mh-adv-svg" width="${canvasW}" height="256" viewBox="0 0 ${canvasW} 256">
              ${pathsBg}
              ${pathsFg}
            </svg>
            ${nodesHtml}
          </div>
        </div>
        <div class="mh-adv-inspector" id="mh-adv-inspector">${inspectorHtml}</div>
      </div>
    `;
  }

  function wireAdvancementViewport(focusM) {
    const vp = document.getElementById('mh-adv-viewport');
    if (!vp) return;
    const targetX = Math.max(0, 68 + (focusM - 1) * 112 - vp.clientWidth * 0.45);
    vp.scrollLeft = targetX;

    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    advDragMoved = false;

    vp.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        vp.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    vp.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      advDragMoved = false;
      startX = e.clientX;
      startScroll = vp.scrollLeft;
      vp.classList.add('grabbing');
    });

    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) advDragMoved = true;
      vp.scrollLeft = startScroll - dx;
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      vp.classList.remove('grabbing');
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  function updateInspectorOnly(mIdx) {
    const insp = document.getElementById('mh-adv-inspector');
    if (!insp) return;
    const meta = getLadderMeta();
    insp.innerHTML = buildAdvancementInspectorHtml(selectedDivIdx, mIdx, meta);
  }

  function renderLadderView() {
    const container = ensureView('view-tree');
    if (!container) return;
    syncWideLadderMode();
    syncTopbarRank();

    const meta = getLadderMeta();
    const curDiv = meta.divInfo;
    if (selectedDivIdx < 0 || selectedDivIdx >= DIVISIONS.length) selectedDivIdx = curDiv.idx;

    const divTabsHtml = DIVISIONS.map((d, idx) => {
      const isDone = idx < curDiv.idx;
      const isCurrent = idx === curDiv.idx;
      const isLocked = idx > curDiv.idx;
      const statTxt = isDone ? `${POINTS_PER_DIV}/${POINTS_PER_DIV}` : isCurrent ? `${curDiv.ptsInDiv}/${POINTS_PER_DIV}` : ICONS.lock;
      return `
        <button type="button" class="mh-adv-tab ${selectedDivIdx === idx ? 'active' : ''} ${isDone ? 'done-div' : ''} ${isLocked ? 'locked-div' : ''}" style="--div-col:${d.color};" data-mh-div="${idx}">
          <span class="mh-adv-tab-ico">${isDone ? ICONS.check : ICONS.shield}</span>
          <span>${d.name}</span>
          <span class="mh-adv-tab-stat">${statTxt}</span>
        </button>
      `;
    }).join('');

    const headCard = `
      <div class="mh-ladder-head-card">
        <div class="mh-ladder-top-row">
          <div class="mh-ladder-cat-head">
            <div class="mh-ladder-cat-ico" style="background:${curDiv.bg};color:${curDiv.color};">${ICONS.shield}</div>
            <div>
              <div class="mh-ladder-rank-title" style="color:${curDiv.color};">${curDiv.name}</div>
              <div class="mh-ladder-meta">
                <span>Łącznie: ${meta.points} pkt</span>
                <span>Zadania: ${meta.solvedCount}</span>
                <span class="mh-streak-pill">${ICONS.flame}<span>Seria ${meta.streak} (rek. ${meta.bestStreak})</span></span>
              </div>
            </div>
          </div>
          <span class="mh-rank-chip" style="background:${curDiv.bg};color:${curDiv.color};border:1px solid ${curDiv.color}66;">
            ${ICONS.crown}<span>${curDiv.ptsInDiv}/${POINTS_PER_DIV} pkt</span>
          </span>
        </div>
        <div class="mh-prog-track"><div class="mh-prog-fill" style="width:${curDiv.pct}%;background:${curDiv.color};"></div></div>
        <div class="mh-prog-lbl">
          <span>Postęp w dywizji ${curDiv.name}: ${curDiv.ptsInDiv}/${POINTS_PER_DIV} pkt (${curDiv.pct}%)</span>
          <span>${curDiv.nextDiv ? `Do awansu do ${curDiv.nextDiv.name}: brakuje ${curDiv.remainingPts} pkt` : 'Najwyższa dywizja osiągnięta!'}</span>
        </div>
      </div>
    `;

    let contentHtml = '';
    if (ladderSubView === 'lb') {
      contentHtml = `
        <div class="mh-seg-tabs">
          <button type="button" class="mh-seg-btn" data-mh-ltab="board">${ICONS.ladder}<span>Drabinka Dywizji</span></button>
          <button type="button" class="mh-seg-btn active" data-mh-ltab="lb">${ICONS.trophy}<span>Topka</span></button>
        </div>
        ${headCard}
        ${renderLadderLeaderboardHtml(false)}
      `;
    } else if (ladderSubView === 'board' || !puzzle) {
      contentHtml = `
        <div class="mh-seg-tabs">
          <button type="button" class="mh-seg-btn active" data-mh-ltab="board">${ICONS.ladder}<span>Drabinka Dywizji</span></button>
          <button type="button" class="mh-seg-btn" data-mh-ltab="lb">${ICONS.trophy}<span>Topka</span></button>
        </div>
        ${headCard}
        <div class="mh-adv-shell">
          <div class="mh-adv-tabs">${divTabsHtml}</div>
          ${buildMinecraftAdvancementsHtml(selectedDivIdx, meta)}
        </div>
        ${renderLadderLeaderboardHtml(true)}
        <div class="mh-speed-legend">
          <span class="mh-speed-pill">&lt;5s: +45 pkt</span>
          <span class="mh-speed-pill">&lt;10s: +35 pkt</span>
          <span class="mh-speed-pill">&lt;20s: +25 pkt</span>
          <span class="mh-speed-pill">&lt;30s: +15 pkt</span>
          <span class="mh-speed-pill">&lt;60s: +8 pkt</span>
          <span class="mh-speed-pill pen">&gt;60s: -15 pkt</span>
          <span class="mh-speed-pill pen">1 błąd: ½ pkt • 2+ błędy: -15 pkt</span>
        </div>
      `;
    } else {
      const sideLabel = puzzle.colorToMove === 'w' ? 'Ruch Białych' : 'Ruch Czarnych';
      const isSolved = puzzle.status === 'solved';
      const isFinishing = puzzle.status === 'finishing';
      const playDiv = DIVISIONS[Math.min(DIVISIONS.length - 1, activeDivIdx)];
      const livePreview = calculatePuzzlePoints(elapsedMs, puzzle.mistakes || 0);
      const livePtsCls = livePreview.delta < 0 ? 'neg' : (puzzle.mistakes > 0 || elapsedMs >= 20000 ? 'warn' : '');
      const livePtsText = livePreview.delta >= 0 ? `+${livePreview.delta} pkt` : `${livePreview.delta} pkt`;

      let actionRow = '';
      if (isSolved) {
        const nextMeta = getLadderMeta();
        actionRow = `
          <div class="mh-btn-row">
            <button type="button" class="mh-btn" data-mh-action="ladder-start"><span>Następne zadanie (${nextMeta.divInfo.ptsInDiv}/${POINTS_PER_DIV} pkt)</span>${ICONS.next}</button>
            <button type="button" class="mh-btn secondary" data-mh-action="ladder-board">${ICONS.ladder}<span>Drabinka</span></button>
          </div>
        `;
      } else if (awaitingLadderRetry) {
        actionRow = `
          <div class="mh-btn-row">
            <button type="button" class="mh-btn danger" data-mh-action="ladder-retry">${ICONS.retry}<span>Spróbuj ponownie</span></button>
            <button type="button" class="mh-btn secondary" data-mh-action="ladder-board">${ICONS.ladder}<span>Drabinka</span></button>
          </div>
        `;
      } else {
        actionRow = `
          <div class="mh-btn-row">
            <button type="button" class="mh-btn secondary" data-mh-action="ladder-board">${ICONS.prev}<span>Wróć do drabinki</span></button>
          </div>
        `;
      }

      const promoBanner = (isSolved && lastLadderReward && lastLadderReward.promotedDiv)
        ? `<div class="mh-status-banner league-up">${ICONS.crown}<span><strong>AWANS DYWIZJI!</strong> Przekroczyłeś próg ${POINTS_PER_DIV} pkt — wchodzisz do <strong>${lastLadderReward.promotedDiv.name}</strong>!</span></div>`
        : (isSolved && lastLadderReward && lastLadderReward.demotedDiv)
        ? `<div class="mh-status-banner fail"><strong>Spadek dywizji:</strong> wracasz do <strong>${lastLadderReward.demotedDiv.name}</strong>. Odbij punkty w kolejnych zadaniach!</div>`
        : '';

      const rewardBanner = (isSolved && lastLadderReward)
        ? `<div class="mh-status-banner ${lastLadderReward.delta >= 0 ? 'ok' : 'fail'}">
             <strong>${escapeHtml(lastLadderReward.label)}</strong> &bull; Czas: <strong>${formatTimeMs(lastLadderReward.timeMs)}</strong> &bull; Dywizja: <strong>${lastLadderReward.newDiv.name} (${lastLadderReward.newDiv.ptsInDiv}/${POINTS_PER_DIV} pkt)</strong>
             ${lastLadderReward.streakBanner ? `<div style="margin-top:4px;color:#ffe699;">${escapeHtml(lastLadderReward.streakBanner)}</div>` : ''}
           </div>`
        : '';

      const errNote = !isSolved && puzzle.mistakes > 0
        ? `<div style="font-size:11.5px;font-weight:700;color:${puzzle.mistakes >= 2 ? '#ff9c91' : '#ffe08a'};text-align:right;">${puzzle.mistakes === 1 ? '1 błąd: połowa punktów (następny błąd to -15 pkt!)' : `Błędy: ${puzzle.mistakes} (${livePreview.delta} pkt za to zadanie)`}</div>`
        : '';

      contentHtml = `
        ${headCard}
        <div class="mh-timer-strip">
          <span class="mh-turn-badge ${puzzle.colorToMove === 'w' ? 'white' : 'black'}">${sideLabel}</span>
          <span style="font-size:11.5px;font-weight:700;color:${playDiv.color};">${playDiv.name}</span>
          <span class="mh-watch-wrap">
            ${!isSolved ? `<span class="mh-live-pts-chip ${livePtsCls}" id="mh-live-pts">${livePtsText}</span>` : ''}
            <span class="mh-stopwatch ${isSolved || isFinishing ? 'frozen' : ''} ${elapsedMs >= TIME_LIMIT_MS ? 'overtime' : ''}" id="mh-live-watch">${formatTimeMs(elapsedMs)}</span>
          </span>
        </div>
        ${errNote}
        ${promoBanner}
        ${rewardBanner}
        <div class="pz-coach-row">
          <div class="pz-coach-avatar">${getCoachPiotrekSVG(isSolved ? (lastLadderReward && lastLadderReward.delta < 0 ? 'blunder' : 'brilliant') : isFinishing ? 'brilliant' : awaitingLadderRetry ? 'blunder' : verifyingEngine ? 'thinking' : 'happy')}</div>
          <div class="pz-coach-bubble ${isSolved ? (lastLadderReward && lastLadderReward.delta < 0 ? 'wrong' : 'solved') : isFinishing ? 'solved' : awaitingLadderRetry ? 'wrong' : ''}">${escapeHtml(puzzle.feedback || '')}</div>
        </div>
        ${actionRow}
      `;
    }

    container.innerHTML = `
      <div class="mh-card">
        <div class="mh-head">
          <span class="mh-title">${ICONS.ladder}<span>Drabinka Zadań</span></span>
          <button type="button" class="mh-close" data-mh-action="exit">${ICONS.close}<span>Zamknij</span></button>
        </div>
        ${contentHtml}
      </div>
    `;

    if (ladderSubView === 'board' || (!puzzle && ladderSubView !== 'lb')) {
      const focusM = selectedDivIdx === curDiv.idx
        ? Math.min(MILESTONES_PER_DIV, curDiv.doneMilestones + 1)
        : (selectedDivIdx < curDiv.idx ? MILESTONES_PER_DIV : 1);
      wireAdvancementViewport(focusM);
    }
  }

  function renderActiveView() {
    if (activeMode === 'daily') renderDailyView();
    else if (activeMode === 'tree') renderLadderView();
  }

  async function openDaily() {
    if (!Accounts.isLoggedIn()) {
      Accounts.openAuthModal('Zadania Dnia są dostępne tylko dla zalogowanych użytkowników.');
      return;
    }
    injectStyles();
    document.body.classList.remove('mh-wide-ladder');
    if (PuzzleTrainer.isActive()) PuzzleTrainer.exit('hub');
    savedFlipped = State.flipped;
    exitLineExplorer();
    clearUserDrawings();
    State.exploring = false;
    activeMode = 'daily';
    dailyTab = 'today';
    switchMode('daily');

    showLoadingGate('Zadania Dnia...');

    const todayKey = getWarsawDateKey(0);
    await Promise.all(DAILY_TIERS.map(async (t) => {
      dailyStatusMap[t] = await Accounts.getDailyEntry(todayKey, t).catch(() => null);
    }));
    await loadDailyTier(dailyTier);
  }

  function openLadder() {
    if (!Accounts.isLoggedIn()) {
      Accounts.openAuthModal('Drabinka Zadań jest dostępna tylko dla zalogowanych użytkowników.');
      return;
    }
    injectStyles();
    if (PuzzleTrainer.isActive()) PuzzleTrainer.exit('hub');
    stopTimers();
    clearBoardGate();
    savedFlipped = State.flipped;
    exitLineExplorer();
    clearUserDrawings();
    State.exploring = false;
    activeMode = 'tree';
    const meta = getLadderMeta();
    selectedDivIdx = meta.divInfo.idx;
    hoveredMilestone = null;
    ladderSubView = 'board';
    puzzle = null;
    chess = null;
    lastMove = null;
    State.lineFx = null;

    switchMode('tree');
    renderLadderView();
    renderBoard(false);
    refreshLadderLeaderboard();
    loadShard(clampBucket(meta.diffElo));
  }

  function exit(targetMode = 'hub') {
    stopTimers();
    clearBoardGate();
    document.body.classList.remove('mh-wide-ladder');
    activeMode = null;
    puzzle = null;
    chess = null;
    lastMove = null;
    busy = false;
    verifyingEngine = false;
    awaitingLadderRetry = false;
    State.lineFx = null;
    State.hoverFx = null;
    State.flipped = savedFlipped;
    switchMode(targetMode);
    if (State.moves.length > 0 && !['hub', 'tasks', 'home'].includes(targetMode)) goToMove(State.currentIndex, false);
    else renderBoard(false);
  }

  function isActive() {
    return (activeMode === 'daily' || activeMode === 'tree') && (State.mode === 'daily' || State.mode === 'tree');
  }

  function canMove() {
    if (!isActive() || busy || verifyingEngine || awaitingLadderRetry || !puzzle) return false;
    if (gatePhase !== 'playing') return false;
    if (activeMode === 'daily' && dailyTab === 'yesterday') return false;
    if (activeMode === 'tree' && ladderSubView !== 'play') return false;
    return puzzle.status === 'pending';
  }

  function getCurrentFen() {
    return chess ? chess.fen() : null;
  }

  function getLastMove() {
    return lastMove;
  }

  function bind() {
    injectStyles();
    if (typeof Accounts !== 'undefined' && typeof Accounts.onAuthChange === 'function') {
      Accounts.onAuthChange(() => syncTopbarRank());
      syncTopbarRank();
    }

    const vDaily = ensureView('view-daily');
    if (vDaily && !vDaily.dataset.bound) {
      vDaily.dataset.bound = '1';
      vDaily.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('[data-mh-dtab]');
        if (tabBtn) { dailyTab = tabBtn.dataset.mhDtab; loadDailyTier(dailyTier); return; }
        const tierBtn = e.target.closest('[data-mh-tier]');
        if (tierBtn) { loadDailyTier(parseInt(tierBtn.dataset.mhTier, 10) || 3); return; }
        const yStepBtn = e.target.closest('[data-mh-ystep]');
        if (yStepBtn) {
          if (yesterdayPlayTimer) { clearTimeout(yesterdayPlayTimer); yesterdayPlayTimer = null; }
          applyYesterdayStep(parseInt(yStepBtn.dataset.mhYstep, 10), true);
          return;
        }
        const yNavBtn = e.target.closest('[data-mh-ynav]');
        if (yNavBtn) {
          if (yesterdayPlayTimer) { clearTimeout(yesterdayPlayTimer); yesterdayPlayTimer = null; }
          applyYesterdayStep(yesterdayStep + parseInt(yNavBtn.dataset.mhYnav, 10), true);
          return;
        }
        const actBtn = e.target.closest('[data-mh-action]');
        if (!actBtn) return;
        const act = actBtn.dataset.mhAction;
        if (act === 'exit') exit('tasks');
        else if (act === 'y-play') playYesterdaySolution();
      });
    }

    const vTree = ensureView('view-tree');
    if (vTree && !vTree.dataset.bound) {
      vTree.dataset.bound = '1';
      vTree.addEventListener('mouseover', (e) => {
        const nodeBtn = e.target.closest('[data-mh-adv-m]');
        if (!nodeBtn) return;
        const m = parseInt(nodeBtn.dataset.mhAdvM, 10);
        if (!isNaN(m) && m !== hoveredMilestone) {
          hoveredMilestone = m;
          updateInspectorOnly(m);
        }
      });

      vTree.addEventListener('click', (e) => {
        const nodeBtn = e.target.closest('[data-mh-adv-m]');
        if (nodeBtn) {
          if (advDragMoved) return;
          const m = parseInt(nodeBtn.dataset.mhAdvM, 10);
          const meta = getLadderMeta();
          hoveredMilestone = m;
          if (selectedDivIdx === meta.divInfo.idx && m === Math.min(MILESTONES_PER_DIV, meta.divInfo.doneMilestones + 1)) {
            startCurrentLadderTask();
          } else {
            updateInspectorOnly(m);
          }
          return;
        }
        const divBtn = e.target.closest('[data-mh-div]');
        if (divBtn) {
          const nextIdx = parseInt(divBtn.dataset.mhDiv, 10);
          if (!isNaN(nextIdx) && nextIdx >= 0 && nextIdx < DIVISIONS.length && nextIdx !== selectedDivIdx) {
            selectedDivIdx = nextIdx;
            hoveredMilestone = null;
            renderLadderView();
          }
          return;
        }
        const ltab = e.target.closest('[data-mh-ltab]');
        if (ltab) {
          ladderSubView = ltab.dataset.mhLtab;
          renderLadderView();
          if (ladderSubView === 'lb') refreshLadderLeaderboard();
          return;
        }
        const actBtn = e.target.closest('[data-mh-action]');
        if (!actBtn) return;
        const act = actBtn.dataset.mhAction;
        if (act === 'exit') exit('tasks');
        else if (act === 'ladder-start') startCurrentLadderTask();
        else if (act === 'ladder-retry') undoLadderWrongMove();
        else if (act === 'ladder-board') {
          stopTimers();
          clearBoardGate();
          ladderSubView = 'board';
          hoveredMilestone = null;
          puzzle = null;
          chess = null;
          lastMove = null;
          State.lineFx = null;
          renderLadderView();
          renderBoard(false);
          refreshLadderLeaderboard();
        }
      });
    }
  }

  return {
    bind,
    openDaily,
    openLadder,
    openTree: openLadder,
    getDivisionInfo,
    getDivisionByPoints,
    getRankForScore,
    exit,
    clearBoardGate,
    isActive,
    canMove,
    getCurrentFen,
    getLastMove,
    handleUserMove
  };
})();