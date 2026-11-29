function ensureMenuFonts() {
  if (document.getElementById('piotrek-modern-fonts')) return;
  const link = document.createElement('link');
  link.id = 'piotrek-modern-fonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap';
  document.head.appendChild(link);
}

const HUB_ICONS = {
  menu: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  review: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>`,
  tasks: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>`,
  daily: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M12 13l1.1 2.2 2.4.4-1.8 1.7.4 2.4L12 18.5l-2.1 1.2.4-2.4-1.8-1.7 2.4-.4L12 13z"/></svg>`,
  ladder: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
  resume: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`
};

function tagLayoutColumns() {
  const bw = document.getElementById('board-wrapper');
  const vh = document.getElementById('view-home');
  if (!bw || !vh) return;
  const bwPath = [];
  let cur = bw;
  while (cur && cur !== document.body) {
    bwPath.push(cur);
    cur = cur.parentElement;
  }
  const bwSet = new Set(bwPath);
  let pCur = vh;
  let prevP = null;
  while (pCur && pCur !== document.body) {
    if (bwSet.has(pCur)) {
      const root = pCur;
      const boardCol = bwPath[bwPath.indexOf(root) - 1];
      const panelCol = prevP;
      if (boardCol && panelCol && boardCol !== panelCol) {
        root.classList.add('piotrek-layout-root');
        boardCol.classList.add('piotrek-board-col');
        panelCol.classList.add('piotrek-panel-col');
      }
      return;
    }
    prevP = pCur;
    pCur = pCur.parentElement;
  }
  const boardCol = bwPath[bwPath.length - 1];
  let vTop = vh;
  while (vTop.parentElement && vTop.parentElement !== document.body) vTop = vTop.parentElement;
  if (boardCol && vTop && boardCol !== vTop) {
    document.body.classList.add('piotrek-layout-root');
    boardCol.classList.add('piotrek-board-col');
    vTop.classList.add('piotrek-panel-col');
  }
}

function injectExtraStyles() {
  ensureMenuFonts();
  if (document.getElementById('piotrek-extra-css')) return;
  const style = document.createElement('style');
  style.id = 'piotrek-extra-css';
  style.textContent = `
    #coach-qa-chips, #coach-qa-answer, #coach-question-input, #btn-coach-ask,
    #qa-ai-badge, #ai-status-pill, #gemini-api-key, #gemini-model-select, #btn-save-ai,
    .coach-qa-box, .coach-qa-panel, .qa-box, .qa-panel, .qa-section, .ai-settings-group {
      display: none !important;
    }
    .preset-btn, .presets-grid, .preset-list, .presets-row, .preset-section {
      display: none !important;
    }
    #view-hub.hidden,
    #view-tasks-hub.hidden,
    #view-home.hidden,
    #view-summary.hidden,
    #view-review.hidden,
    #view-puzzles.hidden,
    #view-daily.hidden,
    #view-tree.hidden,
    #nav-footer.hidden {
      display: none !important;
    }
    body.menu-no-board .piotrek-board-col {
      display: none !important;
    }
    body.menu-no-board .piotrek-layout-root {
      justify-content: center !important;
      align-items: flex-start !important;
    }
    body.menu-no-board .piotrek-panel-col {
      position: relative;
      z-index: 2;
      width: 100% !important;
      max-width: 560px !important;
      min-width: 0 !important;
      margin: 14px auto !important;
      flex: 0 1 560px !important;
    }
    body.menu-no-board {
      background-color: #151412 !important;
      background-image:
        radial-gradient(circle at 20% 18%, rgba(142, 199, 85, 0.14) 0%, transparent 48%),
        radial-gradient(circle at 82% 82%, rgba(53, 207, 197, 0.12) 0%, transparent 50%),
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Crect width='80' height='80' fill='%23ffffff' fill-opacity='0.025'/%3E%3Crect x='80' y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.025'/%3E%3Cpath d='M40 22v10M35 27h10M30 56h20l-2-14-5 4-3-8-3 8-5-4-2 14z' fill='none' stroke='%23ffffff' stroke-opacity='0.055' stroke-width='2.2' stroke-linejoin='round' stroke-linecap='round'/%3E%3Cpath d='M110 136h20M113 136l2-15c-4-2-6-6-5-11 2-5 7-8 13-11l-3-5 6 1 4-4v8c4 4 6 10 4 17l-2 10' fill='none' stroke='%23ffffff' stroke-opacity='0.055' stroke-width='2.2' stroke-linejoin='round' stroke-linecap='round'/%3E%3C/svg%3E") !important;
      background-size: 100% 100%, 100% 100%, 160px 160px !important;
      background-attachment: fixed !important;
    }
    #view-home.my-games-mode .cc-search-row-hidden {
      display: none !important;
    }
    #view-hub, #view-tasks-hub, #view-home {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif !important;
    }
    #btn-open-home {
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif !important;
    }
    .hub-shell {
      display: flex;
      flex-direction: column;
      gap: 13px;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
    }
    .hub-hero {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 15px 16px;
      border-radius: 14px;
      background: linear-gradient(155deg, #322f2b 0%, #23211e 100%);
      border: 1px solid rgba(255, 255, 255, 0.09);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.34);
    }
    .hub-hero-avatar {
      width: 68px;
      height: 68px;
      border-radius: 14px;
      overflow: hidden;
      flex-shrink: 0;
      position: relative;
      box-shadow: 0 5px 14px rgba(0, 0, 0, 0.44);
    }
    .hub-hero-text {
      flex: 1;
      color: #f0eee9;
    }
    .hub-hero-title {
      font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
      font-size: 19px;
      font-weight: 700;
      letter-spacing: -0.2px;
      color: #ffffff;
      margin-bottom: 4px;
    }
    .hub-hero-sub {
      font-size: 13px;
      font-weight: 500;
      line-height: 1.48;
      color: #c7c3bd;
    }
    .hub-cards {
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
    .hub-card {
      width: 100%;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 16px 17px;
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-bottom: 4px solid #191816;
      background: linear-gradient(180deg, #35322e 0%, #292724 100%);
      color: #f4f2ee;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      cursor: pointer;
      transition: transform 0.12s ease, filter 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.34);
    }
    .hub-card:hover {
      filter: brightness(1.09);
      transform: translateY(-2px);
      box-shadow: 0 11px 26px rgba(0, 0, 0, 0.44);
    }
    .hub-card:active {
      transform: translateY(1px);
      border-bottom-width: 2px;
    }
    .hub-card.review-card { border-left: 4px solid #8ec755; }
    .hub-card.search-card { border-left: 4px solid #5c9bd1; }
    .hub-card.tasks-card { border-left: 4px solid #f6bf34; }
    .hub-card.ladder-card { border-left: 4px solid #35cfc5; }
    .hub-card-ico {
      width: 48px;
      height: 48px;
      border-radius: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
    }
    .hub-card.review-card .hub-card-ico { background: rgba(142, 199, 85, 0.2); color: #b7eb7c; }
    .hub-card.search-card .hub-card-ico { background: rgba(92, 155, 209, 0.2); color: #9cd0ff; }
    .hub-card.tasks-card .hub-card-ico { background: rgba(246, 191, 52, 0.2); color: #ffd96b; }
    .hub-card.ladder-card .hub-card-ico { background: rgba(53, 207, 197, 0.2); color: #7ef7ee; }
    .hub-card-body {
      flex: 1;
      min-width: 0;
    }
    .hub-card-title {
      font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.15px;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .hub-lock-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      color: #d6d2cc;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 10.5px;
      font-weight: 700;
    }
    .hub-card-desc {
      font-size: 12.5px;
      font-weight: 500;
      color: #c2beb8;
      margin-top: 4px;
      line-height: 1.45;
    }
    .hub-card-arrow {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #9e9a94;
      flex-shrink: 0;
    }
    .hub-back-btn {
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 7px 12px;
      margin-bottom: 8px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-bottom: 3px solid #181715;
      background: #35322e;
      color: #e6e3de;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .hub-back-btn:hover {
      background: #44403b;
      color: #ffffff;
    }
    .hub-resume-btn {
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 11px 14px;
      border-radius: 11px;
      border: 1px solid rgba(150, 188, 75, 0.45);
      border-bottom: 3px solid #486e23;
      background: rgba(129, 182, 76, 0.2);
      color: #dcf7be;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 12.8px;
      font-weight: 700;
      cursor: pointer;
    }
    .hub-resume-btn:hover {
      background: rgba(129, 182, 76, 0.32);
    }
    .hub-guest-note {
      padding: 12px 14px;
      border-radius: 11px;
      background: rgba(246, 191, 52, 0.12);
      border: 1px solid rgba(246, 191, 52, 0.36);
      color: #ffe394;
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.48;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    #board, #board-wrapper, .square, .piece, .piece img {
      touch-action: none !important;
      -webkit-user-select: none !important;
      user-select: none !important;
      -webkit-touch-callout: none !important;
    }
    .piece.dragging-origin {
      opacity: 0 !important;
      visibility: hidden !important;
    }
    #drag-ghost {
      pointer-events: none !important;
    }
    .square {
      position: relative !important;
    }
    .square.hl-brilliant {
      background-color: rgba(27, 172, 166, 0.72) !important;
      box-shadow: inset 0 0 0 2px rgba(43, 224, 215, 0.55);
    }
    .square.hl-brilliant-from {
      background-color: rgba(27, 172, 166, 0.36) !important;
    }
    .square.hl-great {
      background-color: rgba(92, 139, 176, 0.72) !important;
      box-shadow: inset 0 0 0 2px rgba(124, 180, 224, 0.55);
    }
    .square.hl-great-from {
      background-color: rgba(92, 139, 176, 0.36) !important;
    }
    #eval-bar {
      position: relative !important;
      overflow: visible !important;
      cursor: help;
      background: #2b2926 !important;
      border-radius: 5px !important;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1), 0 2px 8px rgba(0, 0, 0, 0.35);
    }
    #eval-fill-white {
      position: absolute !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      top: auto !important;
      background: #f0eee9 !important;
      border-radius: 0 0 5px 5px !important;
      transition: height 0.38s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    #eval-bar.flipped #eval-fill-white {
      top: 0 !important;
      bottom: auto !important;
      border-radius: 5px 5px 0 0 !important;
    }
    #eval-text-top, #eval-text-bot {
      z-index: 3 !important;
      pointer-events: none !important;
      font-weight: 800 !important;
      font-size: 10.5px !important;
    }
    .eval-hover-tip {
      position: absolute;
      left: calc(100% + 10px);
      top: 50%;
      transform: translateY(-50%) translateX(-4px);
      background: rgba(22, 20, 18, 0.96);
      color: #f4f2ee;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 8px;
      padding: 6px 10px;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      z-index: 30;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.55);
      transition: opacity 0.14s ease, transform 0.14s ease;
    }
    #eval-bar:hover .eval-hover-tip {
      opacity: 1;
      transform: translateY(-50%) translateX(0);
    }
    #btn-show-best, #btn-play-line, #btn-ask-why, #btn-return-game {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 7px !important;
      padding: 10px 14px !important;
      border-radius: 10px !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-bottom: 4px solid #1e1d1b !important;
      background: linear-gradient(180deg, #43403c 0%, #33312e 100%) !important;
      color: #f4f3f1 !important;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif !important;
      font-weight: 800 !important;
      font-size: 13px !important;
      letter-spacing: 0.15px !important;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
      cursor: pointer !important;
      transition: transform 0.09s ease, filter 0.14s ease, box-shadow 0.14s ease, background 0.14s ease !important;
      user-select: none !important;
    }
    #btn-return-game.hidden,
    #btn-show-best.hidden,
    #btn-play-line.hidden,
    #btn-ask-why.hidden,
    #btn-start-puzzles.hidden,
    #btn-review-puzzles.hidden,
    #pz-diagnosis-review.hidden,
    #pz-diagnosis-summary.hidden {
      display: none !important;
    }
    #btn-show-best:hover, #btn-play-line:hover, #btn-ask-why:hover, #btn-return-game:hover {
      filter: brightness(1.12) !important;
      transform: translateY(-1px) !important;
      box-shadow: 0 5px 14px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
    }
    #btn-show-best:active, #btn-play-line:active, #btn-ask-why:active, #btn-return-game:active {
      transform: translateY(2px) !important;
      border-bottom-width: 2px !important;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35) !important;
    }
    #btn-show-best {
      background: linear-gradient(180deg, #8ec755 0%, #73a641 100%) !important;
      border-color: rgba(255, 255, 255, 0.16) !important;
      border-bottom-color: #4f7728 !important;
      color: #ffffff !important;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.28) !important;
    }
    #btn-show-best.active-best {
      background: linear-gradient(180deg, #9ad65e 0%, #7bb344 100%) !important;
      box-shadow: 0 0 0 2px rgba(150, 214, 94, 0.4), 0 4px 14px rgba(129, 182, 76, 0.42) !important;
    }
    #btn-play-line {
      background: linear-gradient(180deg, #4b4844 0%, #393633 100%) !important;
      border-bottom-color: #211f1d !important;
    }
    #btn-play-line.playing-line {
      background: linear-gradient(180deg, #6499c2 0%, #4b7da3 100%) !important;
      border-bottom-color: #325775 !important;
    }
    #btn-ask-why {
      background: linear-gradient(180deg, #4b4844 0%, #393633 100%) !important;
      border-bottom-color: #211f1d !important;
    }
    #btn-ask-why.active-details {
      background: linear-gradient(180deg, #5e5a54 0%, #484540 100%) !important;
      border-color: rgba(255, 255, 255, 0.22) !important;
    }
    #btn-return-game {
      background: linear-gradient(180deg, #e08e45 0%, #c4742d 100%) !important;
      border-bottom-color: #8c4f19 !important;
      color: #ffffff !important;
    }
    #btn-nav-prev, #btn-nav-step-next {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    .nav-arrow-svg {
      width: 17px;
      height: 17px;
      display: block;
      pointer-events: none;
    }
    #btn-nav-next.jumping-moves {
      filter: brightness(1.14);
      box-shadow: 0 0 0 2px rgba(150, 214, 94, 0.45);
    }
    .pz-diagnosis-box {
      margin-top: 10px;
      padding: 13px 15px;
      border-radius: 12px;
      background: linear-gradient(160deg, rgba(50, 47, 42, 0.98) 0%, rgba(32, 30, 27, 0.98) 100%);
      border: 1px solid rgba(150, 188, 75, 0.42);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.38), 0 0 18px rgba(129, 182, 76, 0.14);
      color: #ece9e3;
      animation: pzProposalSlide 0.52s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes pzProposalSlide {
      0% { opacity: 0; transform: translateY(18px) scale(0.97); filter: blur(4px); box-shadow: 0 0 0 rgba(129, 182, 76, 0); }
      65% { opacity: 1; filter: blur(0); box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4), 0 0 24px rgba(129, 182, 76, 0.28); }
      100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); box-shadow: 0 10px 26px rgba(0, 0, 0, 0.38), 0 0 18px rgba(129, 182, 76, 0.14); }
    }
    .pz-diag-title {
      font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
      font-size: 12.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.45px;
      color: #98cc5c;
      margin-bottom: 6px;
    }
    .pz-diag-text {
      font-size: 13px;
      line-height: 1.48;
      color: #dedad3;
    }
    .pz-diag-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .pz-diag-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(250, 65, 45, 0.16);
      border: 1px solid rgba(250, 65, 45, 0.38);
      color: #ffb0a6;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 11.5px;
      font-weight: 800;
    }
    .pz-diag-chip.clean {
      background: rgba(129, 182, 76, 0.18);
      border-color: rgba(129, 182, 76, 0.44);
      color: #c2f08e;
    }
    #btn-start-puzzles, #btn-review-puzzles {
      width: 100%;
      margin-top: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 16px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-bottom: 4px solid #35581b;
      background: linear-gradient(180deg, #8ec755 0%, #73a641 100%);
      color: #ffffff;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-weight: 800;
      font-size: 14px;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(129, 182, 76, 0.34);
      transition: transform 0.09s ease, filter 0.14s ease;
    }
    #btn-review-puzzles {
      margin-top: 8px;
      margin-bottom: 4px;
      animation: pzProposalSlide 0.58s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    #btn-start-puzzles:hover, #btn-review-puzzles:hover { filter: brightness(1.08); transform: translateY(-1px); }
    #btn-start-puzzles:active, #btn-review-puzzles:active { transform: translateY(2px); border-bottom-width: 2px; }
    .puzzle-card {
      background: #262421;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      color: #f0eee9;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
    }
    .puzzle-header-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .pz-title-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .pz-title-txt { font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #ffffff; letter-spacing: 0.2px; }
    .puzzle-tier-pill { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 6px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 800; }
    .puzzle-tier-pill.tier-basic { background: rgba(129, 182, 76, 0.2); border: 1px solid rgba(129, 182, 76, 0.45); color: #b4e67e; }
    .puzzle-tier-pill.tier-medium { background: rgba(247, 198, 49, 0.18); border: 1px solid rgba(247, 198, 49, 0.45); color: #ffd966; }
    .puzzle-tier-pill.tier-advanced { background: rgba(250, 65, 45, 0.2); border: 1px solid rgba(250, 65, 45, 0.48); color: #ff8c80; }
    .puzzle-close-btn { background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.1); color: #c8c5c0; border-radius: 8px; padding: 5px 10px; font-size: 12px; font-weight: 700; cursor: pointer; }
    .puzzle-close-btn:hover { background: rgba(255, 255, 255, 0.16); color: #ffffff; }
    .pz-dots-row { display: flex; gap: 7px; flex-wrap: wrap; }
    .pz-dot {
      width: 36px; height: 32px; border-radius: 8px;
      border: 2px solid rgba(255, 255, 255, 0.08);
      background: linear-gradient(180deg, #3e3b37 0%, #312f2c 100%);
      color: #c9c6c1; display: inline-flex; align-items: center; justify-content: center;
      padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 12.5px; cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.1);
      transition: transform 0.12s ease, border-color 0.14s ease, filter 0.14s ease, box-shadow 0.14s ease;
    }
    .pz-dot:hover { filter: brightness(1.1); transform: translateY(-1px); }
    .pz-dot.active { border-color: #ffffff; box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.24), 0 4px 10px rgba(0, 0, 0, 0.42); transform: translateY(-1px); }
    .pz-dot.ok { background: linear-gradient(180deg, #95cc58 0%, #71a43f 100%); border-color: rgba(255, 255, 255, 0.22); color: #ffffff; }
    .pz-dot.warn { background: linear-gradient(180deg, #e5a93c 0%, #c4841d 100%); border-color: rgba(255, 255, 255, 0.22); color: #ffffff; }
    .pz-dot.fail { background: linear-gradient(180deg, #ee5b4a 0%, #c93324 100%); border-color: rgba(255, 255, 255, 0.22); color: #ffffff; }
    .pz-dot-ico { width: 18px; height: 18px; display: block; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35)); }
    .pz-meta-strip { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 12px; font-weight: 700; }
    .pz-turn-pill { padding: 3px 9px; border-radius: 6px; font-weight: 800; }
    .pz-turn-pill.white { background: #f2f0ec; color: #1f1e1c; }
    .pz-turn-pill.black { background: #191816; color: #f2f0ec; border: 1px solid rgba(255,255,255,0.18); }
    .pz-source-pill { background: rgba(255, 255, 255, 0.08); color: #d8d5d0; padding: 3px 9px; border-radius: 6px; }
    .pz-source-pill.ext { background: rgba(92, 139, 176, 0.24); color: #b7daf5; border: 1px solid rgba(92, 139, 176, 0.42); }
    .pz-step-pill { margin-left: auto; color: #96bc4b; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 12px; }
    .pz-coach-row { display: flex; align-items: flex-start; gap: 12px; }
    .pz-coach-avatar { width: 66px; height: 66px; border-radius: 12px; overflow: hidden; flex-shrink: 0; position: relative; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4); }
    .pz-coach-bubble {
      flex: 1; background: #f5f4f0; color: #242220; border-radius: 12px;
      padding: 11px 13px; font-size: 13.5px; line-height: 1.48;
      border-left: 4px solid #5c8bb0; box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
    }
    .pz-coach-bubble.good, .pz-coach-bubble.solved { border-left-color: #81b64c; background: #f0f7e9; }
    .pz-coach-bubble.wrong { border-left-color: #fa412d; background: #fff0ee; }
    .pz-coach-bubble.alt { border-left-color: #e5b21e; background: #fff9e6; }
    .pz-exp-list { margin: 6px 0 0 0; padding-left: 0; list-style: none; display: flex; flex-direction: column; gap: 4px; }
    .pz-exp-list li { background: rgba(129, 182, 76, 0.12); border-left: 3px solid #81b64c; padding: 4px 8px; border-radius: 0 6px 6px 0; font-size: 0.92em; }
    .pz-actions-row { display: flex; gap: 8px; }
    .pz-btn {
      flex: 1; padding: 10px 12px; border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.1); border-bottom: 4px solid #1e1d1b;
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 800; cursor: pointer; color: #ffffff;
      transition: transform 0.08s ease, filter 0.12s ease;
    }
    .pz-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }
    .pz-btn:active { transform: translateY(2px); border-bottom-width: 2px; }
    .pz-btn.primary { background: linear-gradient(180deg, #8ec755 0%, #73a641 100%); border-bottom-color: #4f7728; }
    .pz-btn.hint { background: linear-gradient(180deg, #e0a635 0%, #c2881d 100%); border-bottom-color: #875c0e; }
    .pz-btn.secondary { background: linear-gradient(180deg, #4b4844 0%, #393633 100%); border-bottom-color: #211f1d; }
    .pz-btn.retry-pulse { background: linear-gradient(180deg, #f25f4e 0%, #d43828 100%); border-bottom-color: #8f1d12; box-shadow: 0 0 0 2px rgba(250, 65, 45, 0.35), 0 4px 12px rgba(250, 65, 45, 0.35); }
    .pz-footer-links { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding-top: 6px; border-top: 1px solid rgba(255, 255, 255, 0.08); }
    .pz-link-btn { background: none; border: none; color: #a8a49e; font-size: 12px; font-weight: 700; cursor: pointer; padding: 4px 2px; }
    .pz-link-btn:hover { color: #ffffff; text-decoration: underline; }
    .pz-ext-note { font-size: 11.5px; color: #8f8b85; font-weight: 600; }
    .pz-finish-score { text-align: center; font-family: 'Space Grotesk', sans-serif; font-size: 38px; font-weight: 700; color: #96bc4b; line-height: 1.1; margin-top: 4px; }
    .pz-finish-sub { text-align: center; font-size: 13px; color: #c7c3bd; }
    .puzzle-empty-msg { font-size: 13.5px; line-height: 1.5; color: #d6d3ce; margin: 4px 0; }
    .cc-btn-ico { width: 15px; height: 15px; flex-shrink: 0; display: inline-block; }
    .branch-play-btn {
      display: inline-flex; align-items: center; gap: 4px; margin-left: 6px; padding: 2px 8px;
      border-radius: 999px; border: 1px solid rgba(27, 172, 166, 0.48); background: rgba(27, 172, 166, 0.16);
      color: #0e5754; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 10.5px; font-weight: 800;
      cursor: pointer; vertical-align: middle; transition: background 0.13s ease, transform 0.08s ease;
    }
    .branch-play-btn:hover { background: #1baca6; color: #ffffff; transform: translateY(-1px); }
    .great-detail-list .branch-play-btn { border-color: rgba(92, 139, 176, 0.5); background: rgba(92, 139, 176, 0.16); color: #1f4461; }
    .great-detail-list .branch-play-btn:hover { background: #5c8bb0; color: #ffffff; }
    .blunder-detail-list .branch-play-btn { border-color: rgba(250, 65, 45, 0.45); background: rgba(250, 65, 45, 0.14); color: #7d190e; }
    .blunder-detail-list .branch-play-btn:hover { background: #fa412d; color: #ffffff; }
    .coach-more-btn {
      display: inline-flex; align-items: center; justify-content: center; margin-left: 6px; padding: 1px 8px;
      border-radius: 999px; border: 1px solid rgba(40, 38, 35, 0.22); background: rgba(40, 38, 35, 0.09);
      color: #2b2926; font-weight: 900; font-size: 11px; letter-spacing: 1.5px; line-height: 1.4;
      cursor: pointer; vertical-align: middle; transition: background 0.14s ease, transform 0.1s ease;
    }
    .coach-more-btn:hover { background: rgba(129, 182, 76, 0.3); border-color: #6c9c3c; transform: translateY(-1px); }
    .coach-more-content { display: none; margin-top: 7px; padding-top: 7px; border-top: 1px dashed rgba(40, 38, 35, 0.18); font-size: 0.95em; line-height: 1.5; }
    .coach-more-content.open { display: block; animation: moreFadeIn 0.18s ease; }
    @keyframes moreFadeIn { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: translateY(0); } }
    .svg-badge { border: none !important; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.32) !important; }
    .move-badge-on-board { width: 40px !important; height: 40px !important; transform: translate(34%, -28%) !important; border: none !important; outline: none !important; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.55) !important; }
    @keyframes badgePop { from { transform: translate(34%, -28%) scale(0.35); opacity: 0; } to { transform: translate(34%, -28%) scale(1); opacity: 1; } }
    .big-move-splash { position: absolute; inset: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; pointer-events: none; z-index: 15; }
    .big-move-splash-inner {
      width: 100%; height: 100%; border-radius: 0; display: flex; align-items: center; justify-content: center;
      border: none !important; outline: none !important; box-sizing: border-box;
      box-shadow: inset 0 0 18px rgba(255, 255, 255, 0.25), 0 0 24px currentColor;
      animation: bigMoveSplashAnim 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .big-move-splash-inner svg { width: 76%; height: 76%; display: block; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.34)); }
    @keyframes bigMoveSplashAnim { 0% { transform: scale(0.82); opacity: 0; } 16% { transform: scale(1); opacity: 0.96; } 78% { transform: scale(1); opacity: 0.92; } 100% { transform: scale(1.04); opacity: 0; } }
    .brilliant-detail-list, .great-detail-list, .blunder-detail-list { margin-top: 4px; margin-bottom: 2px; padding-left: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; }
    .brilliant-detail-list li { background: rgba(27, 172, 166, 0.1); border-left: 3px solid #1baca6; padding: 5px 8px; border-radius: 0 6px 6px 0; font-size: 0.93em; line-height: 1.46; }
    .great-detail-list li { background: rgba(92, 139, 176, 0.11); border-left: 3px solid #5c8bb0; padding: 5px 8px; border-radius: 0 6px 6px 0; font-size: 0.93em; line-height: 1.46; }
    .blunder-detail-list li { background: rgba(250, 65, 45, 0.09); border-left: 3px solid #fa412d; padding: 5px 8px; border-radius: 0 6px 6px 0; font-size: 0.93em; line-height: 1.46; }
    .player-identity-col { display: flex; flex-direction: column; justify-content: center; gap: 2px; min-width: 0; }
    .player-name-line { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .player-material-strip { display: flex; align-items: center; gap: 5px; min-height: 16px; line-height: 1; flex-wrap: wrap; }
    .mat-group { display: inline-flex; align-items: center; }
    .mat-piece-ico { width: 15px; height: 15px; display: inline-block; margin-left: -5px; filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.55)); }
    .mat-piece-ico:first-child { margin-left: 0; }
    .mat-adv-pill { font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #d6d3ce; background: rgba(255, 255, 255, 0.08); padding: 1px 5px; border-radius: 4px; letter-spacing: 0.2px; }
    .line-step-trail { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 7px; padding-top: 6px; border-top: 1px dashed rgba(40, 38, 35, 0.18); }
    .line-step-chip { font-size: 11.5px; font-weight: 700; padding: 3px 7px; border-radius: 6px; background: rgba(40, 38, 35, 0.1); color: #363430; border: 1px solid transparent; cursor: pointer; transition: background 0.12s ease, transform 0.08s ease; }
    .line-step-chip:hover { background: rgba(129, 182, 76, 0.28); border-color: rgba(129, 182, 76, 0.6); }
    .line-step-chip.cur { background: #81b64c; color: #ffffff; }
    .line-nav-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 8px; }
    .line-nav-btn {
      flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(40, 38, 35, 0.16); border-bottom: 3px solid rgba(40, 38, 35, 0.28);
      background: #eceae6; color: #262421; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 800; cursor: pointer;
      transition: background 0.12s ease, transform 0.08s ease;
    }
    .line-nav-btn:hover:not(:disabled) { background: #dfe8d4; border-color: #81b64c; }
    .line-nav-btn.primary:not(:disabled) { background: #81b64c; border-color: #6b9a3c; border-bottom-color: #4f7728; color: #ffffff; }
    .line-nav-btn.primary:hover:not(:disabled) { filter: brightness(1.08); }
    .line-nav-btn:disabled { opacity: 0.4; cursor: default; }
    #analysis-overlay.finishing { animation: overlayFadeOut 0.42s ease forwards; }
    @keyframes overlayFadeOut { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(1.03); } }
    .analysis-done-pill { display: inline-flex; align-items: center; gap: 6px; background: rgba(129, 182, 76, 0.24); border: 1.5px solid #81b64c; color: #c5f590; padding: 6px 16px; border-radius: 999px; font-weight: 800; font-size: 14px; box-shadow: 0 0 20px rgba(129, 182, 76, 0.35); animation: donePop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
    @keyframes donePop { from { transform: scale(0.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    #view-summary.summary-animate-in > * { opacity: 0; animation: summaryCardIn 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    #view-summary.summary-animate-in > *:nth-child(1) { animation-delay: 0.03s; }
    #view-summary.summary-animate-in > *:nth-child(2) { animation-delay: 0.09s; }
    #view-summary.summary-animate-in > *:nth-child(3) { animation-delay: 0.15s; }
    #view-summary.summary-animate-in > *:nth-child(4) { animation-delay: 0.21s; }
    #view-summary.summary-animate-in > *:nth-child(5) { animation-delay: 0.27s; }
    #view-summary.summary-animate-in > *:nth-child(6) { animation-delay: 0.33s; }
    #view-summary.summary-animate-in > *:nth-child(7) { animation-delay: 0.39s; }
    @keyframes summaryCardIn { from { opacity: 0; transform: translateY(14px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
    .coach-kw { display: inline-block; background: rgba(129, 182, 76, 0.22); color: #1f2e12; font-weight: 800; padding: 0 5px; border-radius: 4px; border-bottom: 2px solid #81b64c; cursor: pointer; transition: background 0.15s, transform 0.1s; }
    .coach-kw:hover { background: rgba(129, 182, 76, 0.42); }
    .coach-kw.kw-danger { background: rgba(250, 65, 45, 0.18); color: #6e140a; border-bottom-color: #fa412d; }
    .coach-kw.kw-danger:hover { background: rgba(250, 65, 45, 0.34); }
    .coach-kw.kw-warn { background: rgba(255, 164, 89, 0.26); color: #5e2d04; border-bottom-color: #ffa459; }
    .coach-kw.kw-warn:hover { background: rgba(255, 164, 89, 0.46); }
    .coach-kw.kw-info { background: rgba(92, 139, 176, 0.22); color: #153147; border-bottom-color: #5c8bb0; }
    .coach-kw.kw-info:hover { background: rgba(92, 139, 176, 0.38); }
    .deep-box .coach-kw { color: #e9f7d6; background: rgba(129, 182, 76, 0.24); }
    .deep-box .coach-kw.kw-danger { color: #ffd4cf; background: rgba(250, 65, 45, 0.28); }
    .deep-box .coach-kw.kw-warn { color: #ffe4cc; background: rgba(255, 164, 89, 0.28); }
    .deep-box .coach-kw.kw-info { color: #d6ecff; background: rgba(92, 139, 176, 0.28); }
    .end-badge {
      position: absolute; width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
      transform: translate(34%, -28%); box-shadow: 0 4px 12px rgba(0,0,0,0.58); border: none;
      font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 17px; color: #ffffff; z-index: 9;
      animation: badgePop 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .end-badge.win { background: linear-gradient(135deg, #98cc5c 0%, #75a83c 100%); }
    .end-badge.lose { background: linear-gradient(135deg, #ff5e4d 0%, #d92b1a 100%); }
    .end-badge.draw { background: linear-gradient(135deg, #8e8a85 0%, #6b6864 100%); }
    .end-badge svg { width: 22px; height: 22px; display: block; }
    .end-badge.flag-lose svg { transform-origin: 30% 80%; animation: flagWave 0.9s ease-in-out 2; }
    @keyframes flagWave { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-10deg); } 65% { transform: rotate(8deg); } }
    .endgame-banner {
      position: absolute; left: 50%; top: 14px; transform: translateX(-50%);
      background: rgba(24, 22, 20, 0.92); color: #ffffff; border: 1.5px solid #81b64c; border-radius: 999px;
      padding: 7px 18px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13.5px; font-weight: 800; letter-spacing: 0.2px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.55); z-index: 12; pointer-events: none; white-space: nowrap;
      animation: bannerDrop 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes bannerDrop { from { transform: translate(-50%, -18px); opacity: 0; } to { transform: translate(-50%, 0); opacity: 1; } }
    .legal-dot, .legal-ring {
      pointer-events: none !important;
    }
    .mate-threat-banner {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 8px 0 4px 0;
      padding: 9px 12px;
      border-radius: 10px;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 12.5px;
      font-weight: 700;
      line-height: 1.4;
      cursor: pointer;
      transition: transform 0.1s ease, filter 0.14s ease;
    }
    .mate-threat-banner.hidden {
      display: none !important;
    }
    .mate-threat-banner:hover {
      filter: brightness(1.08);
      transform: translateY(-1px);
    }
    .mate-threat-banner.danger {
      background: linear-gradient(135deg, rgba(250, 65, 45, 0.24) 0%, rgba(168, 28, 16, 0.2) 100%);
      border: 1.5px solid rgba(250, 65, 45, 0.62);
      color: #ffd0ca;
    }
    .mate-threat-banner.warn {
      background: linear-gradient(135deg, rgba(246, 191, 52, 0.22) 0%, rgba(196, 132, 22, 0.18) 100%);
      border: 1.5px solid rgba(246, 191, 52, 0.58);
      color: #ffeaad;
    }
    .mate-threat-banner.win {
      background: linear-gradient(135deg, rgba(129, 182, 76, 0.24) 0%, rgba(79, 128, 36, 0.2) 100%);
      border: 1.5px solid rgba(150, 188, 75, 0.62);
      color: #dcf7be;
    }
    .mate-threat-banner.miss {
      background: linear-gradient(135deg, rgba(92, 155, 209, 0.24) 0%, rgba(52, 102, 148, 0.2) 100%);
      border: 1.5px solid rgba(92, 155, 209, 0.58);
      color: #d1e9ff;
    }
    .mate-threat-tag {
      flex-shrink: 0;
      padding: 3px 8px;
      border-radius: 6px;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.45px;
      background: rgba(0, 0, 0, 0.34);
      color: #ffffff;
    }
    .setting-anim-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255, 255, 255, 0.1);
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif; font-size: 12.5px; font-weight: 700;
      color: #ece9e3; cursor: pointer; user-select: none;
    }
    .setting-switch { position: relative; width: 38px; height: 21px; flex-shrink: 0; }
    .setting-switch input { opacity: 0; width: 0; height: 0; }
    .setting-slider {
      position: absolute; inset: 0; border-radius: 999px; background: #4a4641;
      transition: background 0.18s ease;
    }
    .setting-slider::before {
      content: ''; position: absolute; left: 3px; top: 3px; width: 15px; height: 15px;
      border-radius: 50%; background: #ffffff; transition: transform 0.18s ease;
    }
    .setting-switch input:checked + .setting-slider { background: #81b64c; }
    .setting-switch input:checked + .setting-slider::before { transform: translateX(17px); }
    @keyframes ccCardReveal {
      0% { opacity: 0; transform: translateY(10px) scale(0.985); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes ccTilePop {
      0% { opacity: 0; transform: translateY(8px) scale(0.96); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes ccDrawLine {
      0% { stroke-dashoffset: var(--path-len, 600); }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes ccFadeArea {
      0% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes ccDotPop {
      0% { opacity: 0; transform: scale(0.3); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes ccGameSlideIn {
      0% { opacity: 0; transform: translateY(8px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes ccShimmer {
      0% { background-position: -220% 0; }
      100% { background-position: 220% 0; }
    }
    #cc-profile-card.cc-rich-card {
      position: relative !important;
      overflow: hidden !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 13px !important;
      padding: 16px !important;
      border-radius: 16px !important;
      cursor: default !important;
      background: linear-gradient(150deg, #322f2b 0%, #24221e 56%, #1d1b18 100%) !important;
      border: 1px solid rgba(255, 255, 255, 0.11) !important;
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif !important;
      animation: ccCardReveal 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    .cc-rich-glow {
      position: absolute;
      top: -46px;
      right: -36px;
      width: 190px;
      height: 190px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(142, 199, 85, 0.18) 0%, rgba(142, 199, 85, 0) 70%);
      pointer-events: none;
    }
    .cc-rich-top {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 13px;
    }
    .cc-rich-avatar {
      width: 62px;
      height: 62px;
      border-radius: 15px;
      overflow: hidden;
      flex-shrink: 0;
      background: linear-gradient(135deg, #95d158 0%, #57822b 100%);
      color: #ffffff;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 24px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid rgba(149, 209, 88, 0.45);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
      transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .cc-rich-avatar:hover { transform: scale(1.04); }
    .cc-rich-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .cc-rich-ident { flex: 1; min-width: 0; }
    .cc-rich-name-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .cc-rich-username {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: -0.2px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .cc-title-badge {
      background: linear-gradient(180deg, #d94336 0%, #a8281e 100%);
      color: #ffffff;
      padding: 2px 7px;
      border-radius: 6px;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 10.5px;
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(217, 67, 54, 0.38);
    }
    .cc-league-badge {
      background: rgba(246, 191, 52, 0.14);
      color: #ffde7a;
      border: 1px solid rgba(246, 191, 52, 0.38);
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 800;
    }
    .cc-bio-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-top: 6px;
    }
    .cc-bio-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.055);
      border: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 11px;
      font-weight: 600;
      color: #c2bdb5;
    }
    .cc-bio-chip.strong { color: #ece9e3; font-weight: 700; }
    .cc-elo-grid {
      position: relative;
      z-index: 1;
      display: grid !important;
      grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
      width: 100% !important;
      gap: 8px !important;
      align-items: stretch !important;
      box-sizing: border-box !important;
    }
    @media (max-width: 520px) {
      .cc-elo-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
    }
    .cc-elo-tile {
      width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
      padding: 9px 10px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-top: 2.5px solid var(--tile-col, #8ec755);
      display: flex;
      flex-direction: column;
      gap: 3px;
      transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), background 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
      animation: ccTilePop 0.34s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--i, 0) * 45ms) both;
    }
    .cc-elo-tile.is-clickable { cursor: pointer; }
    .cc-elo-tile.is-clickable:hover {
      transform: translateY(-2px);
      background: rgba(255, 255, 255, 0.085);
      border-color: rgba(255, 255, 255, 0.2);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.32);
    }
    .cc-elo-tile.is-active {
      background: rgba(142, 199, 85, 0.12);
      border-color: var(--tile-col, #8ec755);
      box-shadow: 0 0 0 1px var(--tile-col, #8ec755), 0 8px 20px rgba(0, 0, 0, 0.35);
    }
    .cc-elo-top { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; min-width: 0; }
    .cc-elo-ico { display: inline-flex; align-items: center; }
    .cc-elo-lbl {
      font-size: 10.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: #bdb8b0;
    }
    .cc-elo-peak {
      margin-left: auto;
      font-size: 9.5px;
      font-weight: 700;
      color: #8f8a83;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .cc-elo-val {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 20px;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.1;
    }
    .cc-elo-sub { font-size: 10.5px; font-weight: 600; color: #9d9891; }
    .cc-chart-block {
      position: relative;
      z-index: 1;
      padding: 11px 12px;
      border-radius: 12px;
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.07);
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .cc-chart-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .cc-chart-title { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.45px; color: #d6d2cc; }
    .cc-delta-pill {
      font-family: 'Space Grotesk', monospace;
      font-size: 11px;
      font-weight: 700;
      padding: 2px 9px;
      border-radius: 999px;
    }
    .cc-delta-pill.up { background: rgba(142, 199, 85, 0.18); color: #c4f58c; border: 1px solid rgba(142, 199, 85, 0.45); }
    .cc-delta-pill.down { background: rgba(250, 65, 45, 0.18); color: #ffb0a6; border: 1px solid rgba(250, 65, 45, 0.45); }
    .cc-chart-svg-wrap { position: relative; display: flex; align-items: stretch; gap: 6px; }
    .cc-chart-yaxis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      font-family: 'Space Grotesk', monospace;
      font-size: 9.5px;
      font-weight: 700;
      color: #8c8780;
      padding: 5px 0;
    }
    .cc-chart-svg { flex: 1; height: 98px; width: 100%; display: block; overflow: visible; }
    .cc-chart-line {
      stroke-dasharray: var(--path-len, 600);
      stroke-dashoffset: 0;
      animation: ccDrawLine 0.72s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .cc-chart-area { animation: ccFadeArea 0.65s ease 0.12s both; }
    .cc-chart-dot {
      transform-box: fill-box;
      transform-origin: center;
      transition: r 0.14s ease, filter 0.14s ease;
      animation: ccDotPop 0.28s cubic-bezier(0.22, 1, 0.36, 1) calc(120ms + var(--i, 0) * 18ms) both;
    }
    .cc-chart-dot:hover { r: 5.2; filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.55)); }
    .cc-form-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .cc-form-strip { display: flex; gap: 4px; flex-wrap: wrap; }
    .cc-form-dot {
      width: 21px;
      height: 21px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 10.5px;
      font-weight: 700;
      color: #ffffff;
      animation: ccTilePop 0.25s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i, 0) * 28ms) both;
    }
    .cc-form-dot.win { background: linear-gradient(180deg, #81b64c 0%, #608f32 100%); }
    .cc-form-dot.draw { background: linear-gradient(180deg, #7a7671 0%, #5b5854 100%); }
    .cc-form-dot.loss { background: linear-gradient(180deg, #e04d3e 0%, #b32e22 100%); }
    .cc-wdl-txt { font-size: 11px; font-weight: 700; color: #b8b4ae; }
    .cc-wdl-txt b.w { color: #a7e36b; }
    .cc-wdl-txt b.d { color: #c7c3bd; }
    .cc-wdl-txt b.l { color: #ff9c91; }
    .cc-wdl-bar {
      display: flex;
      height: 6px;
      border-radius: 999px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.08);
    }
    .cc-wdl-bar span { transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
    .cc-wdl-bar .w { background: #81b64c; }
    .cc-wdl-bar .d { background: #8c8882; }
    .cc-wdl-bar .l { background: #e04638; }
    .cc-chart-loading-box { gap: 8px; }
    .cc-chart-pulse-bar {
      height: 54px;
      border-radius: 9px;
      background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.11) 50%, rgba(255,255,255,0.04) 75%);
      background-size: 220% 100%;
      animation: ccShimmer 1.3s infinite linear;
    }
    .cc-chart-loading { font-size: 11.5px; color: #a8a39c; font-weight: 600; }
    #cc-games-panel {
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: ccCardReveal 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    #cc-games-panel.hidden { display: none !important; }
    #cc-games-list, .cc-games-list {
      display: flex !important;
      flex-direction: column !important;
      gap: 7px !important;
    }
    .cc-game-card {
      position: relative !important;
      display: flex !important;
      align-items: center !important;
      gap: 10px !important;
      width: 100% !important;
      padding: 10px 12px !important;
      border-radius: 12px !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-left: 3.5px solid #6b6864 !important;
      background: linear-gradient(180deg, rgba(48, 45, 41, 0.94) 0%, rgba(36, 34, 31, 0.94) 100%) !important;
      color: #f0eee9 !important;
      cursor: pointer !important;
      box-sizing: border-box !important;
      text-align: left !important;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif !important;
      transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease !important;
      animation: ccGameSlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) calc(min(var(--i, 0), 12) * 28ms) both;
    }
    .cc-game-card.is-win { border-left-color: #81b64c !important; }
    .cc-game-card.is-draw { border-left-color: #8c8882 !important; }
    .cc-game-card.is-loss { border-left-color: #e04638 !important; }
    .cc-game-card:hover {
      transform: translateY(-1px) translateX(2px);
      background: linear-gradient(180deg, rgba(60, 56, 51, 0.98) 0%, rgba(45, 42, 38, 0.98) 100%) !important;
      border-color: rgba(255, 255, 255, 0.18) !important;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.36);
    }
    .cc-game-card:hover .cc-gc-go { transform: translateX(3px); color: #ffffff; }
    .cc-gc-badge {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 13px;
      font-weight: 700;
      color: #ffffff;
    }
    .cc-gc-badge.win { background: rgba(129, 182, 76, 0.26); color: #c4f58c; border: 1px solid rgba(129, 182, 76, 0.45); }
    .cc-gc-badge.draw { background: rgba(160, 155, 148, 0.22); color: #dedad3; border: 1px solid rgba(160, 155, 148, 0.36); }
    .cc-gc-badge.loss { background: rgba(224, 70, 56, 0.22); color: #ffa69c; border: 1px solid rgba(224, 70, 56, 0.45); }
    .cc-gc-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
    .cc-gc-top { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .cc-gc-color {
      width: 10px;
      height: 10px;
      border-radius: 3px;
      flex-shrink: 0;
    }
    .cc-gc-color.w { background: #f4f2ee; border: 1.5px solid #2b2926; }
    .cc-gc-color.b { background: #191816; border: 1.5px solid #d6d2cc; }
    .cc-gc-opp {
      font-size: 13px;
      font-weight: 600;
      color: #e6e3de;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .cc-gc-opp b { color: #ffffff; font-weight: 800; }
    .cc-gc-elo {
      font-family: 'Space Grotesk', monospace;
      font-size: 11.5px;
      font-weight: 700;
      color: #9e9991;
      flex-shrink: 0;
    }
    .cc-gc-meta {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      font-size: 11px;
      font-weight: 600;
      color: #a8a39c;
    }
    .cc-gc-tc {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      color: #d6d2cc;
      font-weight: 700;
    }
    .cc-gc-sep { opacity: 0.4; }
    .cc-gc-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
      margin-left: auto;
    }
    .cc-gc-moves {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.065);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #dfd9d0;
      font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
    }
    .cc-gc-go {
      display: inline-flex;
      align-items: center;
      color: #9c9790;
      transition: transform 0.15s ease, color 0.15s ease;
    }
    .cc-gc-hidden-btn { display: none !important; }
    .cc-game-skeleton {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 12px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(255, 255, 255, 0.06);
      animation: ccGameSlideIn 0.25s ease calc(var(--i, 0) * 45ms) both;
    }
    .cc-skel-pill, .cc-skel-line, .cc-skel-moves {
      background: linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.13) 50%, rgba(255,255,255,0.05) 75%);
      background-size: 220% 100%;
      animation: ccShimmer 1.25s infinite linear;
      border-radius: 7px;
    }
    .cc-skel-pill { width: 28px; height: 28px; flex-shrink: 0; }
    .cc-skel-lines { flex: 1; display: flex; flex-direction: column; gap: 6px; }
    .cc-skel-line { height: 11px; }
    .cc-skel-line.w60 { width: 62%; }
    .cc-skel-line.w40 { width: 42%; height: 9px; }
    .cc-skel-moves { width: 68px; height: 22px; border-radius: 999px; flex-shrink: 0; }
    #mate-threat-banner, .mate-threat-banner { display: none !important; }
    .coach-mate-inline,
    #review-coach-text [data-coach-fx] {
      display: inline;
      padding: 1px 6px;
      border-radius: 6px;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
      transition: background 0.12s ease, box-shadow 0.12s ease, color 0.12s ease;
    }
    .coach-mate-inline.danger {
      background: rgba(235, 64, 52, 0.16);
      color: #b42218;
      border-bottom: 2px solid rgba(235, 64, 52, 0.55);
    }
    .coach-mate-inline.danger:hover,
    .coach-mate-inline.danger.is-active {
      background: #eb4034;
      color: #ffffff;
      border-bottom-color: #961a11;
      box-shadow: 0 0 0 2px rgba(235, 64, 52, 0.35);
    }
    .coach-mate-inline.warn {
      background: rgba(235, 168, 24, 0.2);
      color: #8a5600;
      border-bottom: 2px solid rgba(235, 168, 24, 0.6);
    }
    .coach-mate-inline.warn:hover,
    .coach-mate-inline.warn.is-active {
      background: #e09f14;
      color: #ffffff;
      border-bottom-color: #8a5600;
      box-shadow: 0 0 0 2px rgba(235, 168, 24, 0.4);
    }
    .coach-mate-inline.win {
      background: rgba(114, 173, 55, 0.18);
      color: #2f5c0d;
      border-bottom: 2px solid rgba(114, 173, 55, 0.58);
    }
    .coach-mate-inline.win:hover,
    .coach-mate-inline.win.is-active {
      background: #6ea637;
      color: #ffffff;
      border-bottom-color: #3d6318;
      box-shadow: 0 0 0 2px rgba(114, 173, 55, 0.38);
    }
    .coach-mate-inline.miss {
      background: rgba(58, 134, 212, 0.17);
      color: #165596;
      border-bottom: 2px solid rgba(58, 134, 212, 0.55);
    }
    .coach-mate-inline.miss:hover,
    .coach-mate-inline.miss.is-active {
      background: #2f7fd1;
      color: #ffffff;
      border-bottom-color: #154d87;
      box-shadow: 0 0 0 2px rgba(58, 134, 212, 0.38);
    }
    .coach-expand-dots {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      margin-left: 4px;
      padding: 0 7px;
      height: 20px;
      border-radius: 999px;
      border: 1px solid rgba(0, 0, 0, 0.22);
      background: rgba(0, 0, 0, 0.08);
      color: #302e2b;
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 1px;
      cursor: pointer;
    }
    .coach-expand-dots:hover,
    .coach-expand-dots:active {
      background: rgba(0, 0, 0, 0.18);
    }
    .coach-inline-deep {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid rgba(0, 0, 0, 0.12);
      font-size: 12px;
      line-height: 1.45;
      color: #3b3834;
    }
    .coach-inline-deep.hidden { display: none !important; }
    .mobile-review-slot.hidden { display: none !important; }
    #board-wrapper {
      position: relative !important;
      padding: 0 !important;
      border: none !important;
      box-sizing: border-box !important;
    }
    #board {
      display: grid !important;
      grid-template-columns: repeat(8, minmax(0, 1fr)) !important;
      grid-template-rows: repeat(8, minmax(0, 1fr)) !important;
      width: 100% !important;
      height: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
      box-sizing: border-box !important;
    }
    #board .square {
      position: relative !important;
      width: 100% !important;
      height: 100% !important;
      min-width: 0 !important;
      min-height: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
      outline: none !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
    }
    #board .square.hl-selected {
      border: none !important;
      box-shadow: inset 0 0 0 3px rgba(246, 191, 52, 0.85) !important;
    }
    #board-arrows, #board-badges {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
      box-sizing: border-box !important;
    }
    .coach-inline-deep [data-coach-fx],
    #deep-explanation-box [data-coach-fx],
    .coach-hl, .coach-link, .coach-phrase, .coach-move-ref, .coach-inline-fx {
      cursor: pointer;
    }
    .coach-kw.is-active, .coach-hl.is-active, .coach-link.is-active, .coach-phrase.is-active,
    .coach-move-ref.is-active, .coach-inline-fx.is-active {
      background: rgba(246, 191, 52, 0.32) !important;
      border-radius: 5px;
      padding: 0 4px;
      box-shadow: 0 0 0 2px rgba(246, 191, 52, 0.45);
    }
    .pz-mat-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 5px 10px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.055);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #e6e3de;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 12px;
      font-weight: 700;
      width: 100%;
      box-sizing: border-box;
    }
    .pz-mat-inline {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-left: auto;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.1);
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      font-size: 12px;
      font-weight: 700;
      color: #ece9e3;
    }
    .pz-mat-side {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #cfcbc4;
    }
    .pz-mat-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
      flex-shrink: 0;
    }
    .pz-mat-dot.w { background: #f4f2ee; border: 1.5px solid #2b2926; }
    .pz-mat-dot.b { background: #1c1a18; border: 1.5px solid #e6e3de; }
    .pz-mat-pieces {
      font-size: 14px;
      letter-spacing: -1px;
      line-height: 1;
      color: #d8d4cd;
      margin-left: auto;
    }
    .pz-mat-eq {
      font-size: 11px;
      color: #8f8a83;
      letter-spacing: 0;
    }
    .pz-mat-adv {
      font-family: 'Space Grotesk', monospace;
      font-size: 11.5px;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 6px;
      background: rgba(142, 199, 85, 0.22);
      border: 1px solid rgba(142, 199, 85, 0.48);
      color: #c8f596;
    }
    @media (min-width: 901px) {
      .piotrek-board-col {
        max-width: none !important;
        width: auto !important;
        flex: 0 0 auto !important;
      }
      .piotrek-panel-col {
        flex: 0 1 420px !important;
        min-width: 340px !important;
      }
    }
    @media (max-width: 900px) {
      html, body {
        height: auto !important;
        min-height: 100dvh !important;
        overflow-x: hidden !important;
        overflow-y: auto !important;
        overflow-anchor: none !important;
      }
      .app-shell, .main-layout, .layout, #app, main {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        width: 100% !important;
        height: auto !important;
        max-height: none !important;
        padding: 6px !important;
        gap: 10px !important;
        box-sizing: border-box !important;
      }
      .board-area, .board-column, .left-pane, .board-section {
        width: 100% !important;
        max-width: 100% !important;
        flex: none !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
      }
      .board-stage, .board-row {
        width: 100% !important;
        max-width: 540px !important;
        display: flex !important;
        justify-content: center !important;
        gap: 6px !important;
      }
      .eval-hover-tip { display: none !important; }
      .player-bar {
        width: 100% !important;
        max-width: 100% !important;
        padding: 5px 8px !important;
        box-sizing: border-box !important;
      }
      .side-panel, .right-panel, .panel, aside {
        width: 100% !important;
        max-width: 540px !important;
        min-width: 0 !important;
        height: auto !important;
        max-height: none !important;
        flex: none !important;
        overflow: visible !important;
      }
      .move-badge-on-board, .end-badge { width: 28px !important; height: 28px !important; }
      .endgame-banner {
        font-size: 11.5px !important;
        padding: 5px 12px !important;
        max-width: 92% !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }
      #nav-footer button, .pz-btn, .pz-dot, #btn-show-best, #btn-play-line, #btn-ask-why, #btn-return-game {
        min-height: 40px !important;
        touch-action: manipulation !important;
      }
      .pz-level-inline { margin-left: 8px !important; }
      .pz-star-svg { width: 17px !important; height: 17px !important; }
      .piotrek-layout-root {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        height: auto !important;
        min-height: 0 !important;
        overflow: visible !important;
        overflow-anchor: none !important;
        width: 100% !important;
        padding-left: 3px !important;
        padding-right: 3px !important;
        box-sizing: border-box !important;
      }
      body.mobile-hide-board .piotrek-board-col {
        display: none !important;
      }
      .piotrek-board-col {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 4px !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        box-sizing: border-box !important;
      }
      .piotrek-eval-board-pair {
        display: flex !important;
        flex-direction: row !important;
        align-items: stretch !important;
        justify-content: center !important;
        flex-wrap: nowrap !important;
        gap: 4px !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }
      .piotrek-eval-board-pair #eval-bar {
        order: 0 !important;
        width: 14px !important;
        min-width: 14px !important;
        max-width: 14px !important;
        min-height: 0 !important;
        align-self: stretch !important;
        flex: 0 0 14px !important;
        flex-direction: column !important;
        margin: 0 !important;
      }
      .piotrek-eval-board-pair #eval-fill-white {
        width: 100% !important;
        left: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        top: auto !important;
      }
      .piotrek-eval-board-pair #eval-text-top {
        top: 4px !important;
        left: 0 !important;
        right: 0 !important;
        font-size: 8px !important;
        text-align: center !important;
      }
      .piotrek-eval-board-pair #eval-text-bot {
        bottom: 4px !important;
        left: 0 !important;
        right: 0 !important;
        font-size: 8px !important;
        text-align: center !important;
      }
      .piotrek-eval-board-pair #board-wrapper {
        order: 1 !important;
        flex: 0 0 auto;
        max-width: 100%;
        min-width: 0 !important;
        aspect-ratio: 1 / 1;
      }
      .piotrek-panel-col {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
        box-sizing: border-box !important;
      }
      #view-hub:not(.hidden),
      #view-tasks-hub:not(.hidden),
      #view-daily:not(.hidden),
      #view-tree:not(.hidden),
      #view-puzzles:not(.hidden),
      #view-home:not(.hidden) {
        display: block !important;
        width: 100% !important;
        height: auto !important;
        overflow: visible !important;
      }
      body.mobile-review-active .piotrek-layout-root {
        gap: 6px !important;
        padding: 6px 3px 24px 3px !important;
      }
      body.mobile-review-active .mobile-rv-header {
        order: 1 !important;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 2px 2px;
      }
      .mrv-hdr-title {
        font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
        font-size: 17px;
        font-weight: 700;
        color: #ffffff;
        letter-spacing: 0.2px;
      }
      .mrv-hdr-btn {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.07);
        color: #f0eee9;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      body.mobile-review-active #mobile-review-top {
        order: 2 !important;
        width: 100% !important;
        height: 108px !important;
        min-height: 108px !important;
        max-height: 108px !important;
        overflow-y: auto !important;
        margin: 0 !important;
        box-sizing: border-box !important;
      }
      body.mobile-review-active #mobile-review-top.is-expanded {
        height: auto !important;
        max-height: 230px !important;
      }
      body.mobile-review-active #mobile-review-top img,
      body.mobile-review-active #mobile-review-top svg.coach-svg {
        max-width: 54px !important;
        max-height: 54px !important;
      }
      body.mobile-review-active .piotrek-board-col {
        order: 3 !important;
      }
      body.mobile-review-active #mobile-review-ribbon {
        order: 4 !important;
        display: flex;
        align-items: center;
        gap: 4px;
        background: #24221f;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 11px;
        padding: 4px;
      }
      .mrv-arrow-btn {
        width: 34px;
        height: 36px;
        flex-shrink: 0;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: #d6d3ce;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .mrv-arrow-btn:active { background: rgba(255, 255, 255, 0.1); }
      .mrv-strip {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 4px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px 4px;
      }
      .mrv-strip::-webkit-scrollbar { display: none; }
      .mrv-chip {
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 8px;
        border: none;
        border-bottom: 2.5px solid transparent;
        border-radius: 7px;
        background: transparent;
        color: #c8c4be;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
      }
      .mrv-chip.active {
        background: rgba(255, 255, 255, 0.11);
        border-bottom-color: #8ec755;
        color: #ffffff;
      }
      .mrv-num { color: #8c8780; font-weight: 600; margin-right: 1px; }
      .mrv-badge { display: inline-flex; align-items: center; }
      .mrv-empty { font-size: 12px; color: #9c9790; padding: 0 8px; }
      body.mobile-review-active #mobile-review-dock {
        order: 5 !important;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 0 2px 0;
      }
      .mrv-icon-btn {
        width: 44px;
        height: 44px;
        flex-shrink: 0;
        border-radius: 11px;
        border: 1px solid rgba(255, 255, 255, 0.11);
        border-bottom: 3px solid #171614;
        background: #33302c;
        color: #e6e3de;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .mrv-icon-btn.is-playing {
        background: linear-gradient(180deg, #8ec755 0%, #73a641 100%);
        border-bottom-color: #4a7225;
        color: #ffffff;
      }
      .mrv-icon-btn:active { transform: translateY(1px); }
      .mrv-next-btn {
        flex: 1;
        height: 44px;
        border-radius: 11px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-bottom: 4px solid #4a7225;
        background: linear-gradient(180deg, #8ec755 0%, #73a641 100%);
        color: #ffffff;
        font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
        font-size: 15.5px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
      }
      .mrv-next-btn:active { transform: translateY(1px); border-bottom-width: 2px; }
      body.mobile-review-active .piotrek-panel-col {
        order: 6 !important;
        margin: 8px 0 0 0 !important;
      }
      body.mobile-review-active #nav-footer { display: none !important; }
    }
  `;
  document.head.appendChild(style);
}

function removeQaAndAiPanels() {
  const qaAnchor = document.getElementById('coach-qa-chips') || document.getElementById('coach-question-input');
  if (qaAnchor) {
    let box = qaAnchor.parentElement;
    while (box && box.parentElement && box.parentElement.id !== 'view-review' && box.tagName !== 'BODY') box = box.parentElement;
    if (box && box.id !== 'view-review') box.remove();
  }
  const keyInput = document.getElementById('gemini-api-key');
  if (keyInput) {
    let grp = keyInput.parentElement;
    while (grp && grp.parentElement && grp.parentElement.id !== 'settings-popover' && grp.tagName !== 'BODY') grp = grp.parentElement;
    if (grp && grp.id !== 'settings-popover') grp.remove();
  }
  ['ai-status-pill', 'qa-ai-badge', 'gemini-model-select', 'btn-save-ai'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const presetBtns = document.querySelectorAll('.preset-btn');
  if (presetBtns.length) {
    const parent = presetBtns[0].parentElement;
    presetBtns.forEach(b => b.remove());
    if (parent && parent.id !== 'tab-pgn' && parent.id !== 'view-home') {
      const prev = parent.previousElementSibling;
      if (prev && !prev.querySelector('button, input, textarea, select') && /przyk|preset|słyn|klasy|part/i.test(prev.textContent || '')) {
        prev.remove();
      }
      if (!parent.querySelector('button, input, textarea, select')) {
        parent.remove();
      }
    }
  }
}

const State = {
  gameMeta: {
    white: 'Białe', black: 'Czarne', whiteElo: '', blackElo: '',
    whiteAvatar: null, blackAvatar: null, whiteFlag: '', blackFlag: '',
    initialClockSec: 600, result: '*', termination: '', whiteResult: '', blackResult: ''
  },
  playerColor: 'w',
  flipped: false, mode: 'hub', analyzing: false, analysisComplete: false, reviewCompleted: false,
  puzzlesFinished: false, exploring: false,
  exploreChess: null, exploreEval: null, showBestArrow: false,
  hoverFx: null, lineFx: null, lineState: null,
  keyJumpTimer: null, keyJumpTarget: null, proposalTimer: null,
  suppressNextClickUntil: 0,
  userArrows: [], userCircles: [], rmbStart: null, rmbCurrent: null, rmbColor: 'rgba(98, 178, 66, 0.88)',
  selectedSquare: null, dragSource: null,
  positions: [], clocksAtPly: [], moves: [], gameOpeningName: '',
  currentIndex: 0, summaryStats: null, ccProfile: null, ccGames: [], ccFilter: 'all',
  exploreEntry: null, exploreHistory: [], exploreReqId: 0,
  animEnabled: (function () { try { return localStorage.getItem('piotrek_piece_anim') !== '0'; } catch (e) { return true; } })(),
  lastRenderedFen: null, lastRenderedFlipped: null, justDragged: false, skipNextAnim: false,
};

const els = {
  board: document.getElementById('board'),
  wrapper: document.getElementById('board-wrapper'),
  arrows: document.getElementById('board-arrows'),
  badges: document.getElementById('board-badges'),
  dragGhost: document.getElementById('drag-ghost'),
  evalBar: document.getElementById('eval-bar'),
  evalFill: document.getElementById('eval-fill-white'),
  evalTop: document.getElementById('eval-text-top'),
  evalBot: document.getElementById('eval-text-bot'),
  viewHome: document.getElementById('view-home'),
  viewSummary: document.getElementById('view-summary'),
  viewReview: document.getElementById('view-review'),
  navFooter: document.getElementById('nav-footer'),
  overlay: document.getElementById('analysis-overlay'),
  analysisBar: document.getElementById('analysis-bar'),
  analysisStatus: document.getElementById('analysis-status'),
  moveList: document.getElementById('move-list'),
  engineLines: document.getElementById('engine-lines'),
  engineBadge: document.getElementById('review-engine-badge'),
  deepBox: document.getElementById('deep-explanation-box'),
  btnShowBest: document.getElementById('btn-show-best'),
  btnPlayLine: document.getElementById('btn-play-line'),
  btnAskWhy: document.getElementById('btn-ask-why'),
  btnReturnGame: document.getElementById('btn-return-game')
};

function pluralPL(n, one, few, many) {
  const abs = Math.abs(n);
  if (abs === 1) return one;
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return few;
  return many;
}

function setHomeTab(tabName) {
  document.querySelectorAll('.home-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
  const ccTab = document.getElementById('tab-chesscom');
  const pgnTab = document.getElementById('tab-pgn');
  if (ccTab) ccTab.classList.toggle('hidden', tabName !== 'chesscom');
  if (pgnTab) pgnTab.classList.toggle('hidden', tabName !== 'pgn');
}

async function openMyMatches() {
  const nick = (typeof Accounts !== 'undefined' && Accounts.isLoggedIn() && typeof Accounts.getLinkedNick === 'function')
    ? Accounts.getLinkedNick()
    : '';
  const inp = document.getElementById('cc-username');
  const firstTab = document.querySelector('.home-tab[data-tab="chesscom"]');

  if (nick) {
    els.viewHome.classList.add('my-games-mode');
    if (inp && inp.parentElement) inp.parentElement.classList.add('cc-search-row-hidden');
    if (firstTab) firstTab.textContent = 'Moje mecze';
    setHomeTab('chesscom');
    switchMode('home');

    const statusEl = document.getElementById('cc-status');
    const panelEl = document.getElementById('cc-games-panel');
    if (inp) inp.value = nick;

    if (!State.ccProfile || State.ccProfile.user !== nick.toLowerCase() || !State.ccGames.length) {
      await searchChessComProfile();
    } else {
      if (panelEl) panelEl.classList.remove('hidden');
      renderRichProfileCard();
      renderChessComGamesList();
    }
    if (statusEl && State.ccProfile) {
      statusEl.textContent = `Twoje ostatnie mecze (${State.ccProfile.profile.username}):`;
    }
  } else {
    els.viewHome.classList.remove('my-games-mode');
    if (inp && inp.parentElement) inp.parentElement.classList.remove('cc-search-row-hidden');
    if (firstTab) firstTab.textContent = 'Nick z Chess.com';
    setHomeTab('pgn');
    switchMode('home');
  }
}

function openPlayerSearch() {
  const inp = document.getElementById('cc-username');
  const firstTab = document.querySelector('.home-tab[data-tab="chesscom"]');
  const linked = (typeof Accounts !== 'undefined' && typeof Accounts.getLinkedNick === 'function')
    ? Accounts.getLinkedNick().toLowerCase()
    : '';

  els.viewHome.classList.remove('my-games-mode');
  if (inp && inp.parentElement) inp.parentElement.classList.remove('cc-search-row-hidden');
  if (firstTab) firstTab.textContent = 'Nick z Chess.com';

  if (linked && State.ccProfile && State.ccProfile.user === linked) {
    if (inp) inp.value = '';
    const cardEl = document.getElementById('cc-profile-card');
    const panelEl = document.getElementById('cc-games-panel');
    const statusEl = document.getElementById('cc-status');
    if (cardEl) cardEl.classList.remove('visible', 'expanded');
    if (panelEl) panelEl.classList.add('hidden');
    if (statusEl) statusEl.textContent = 'Wpisz nick dowolnego zawodnika z Chess.com.';
  }

  setHomeTab('chesscom');
  switchMode('home');
  if (inp) setTimeout(() => { inp.focus(); inp.select(); }, 40);
}

function ensureStartHubViews() {
  if (!els.viewHome || !els.viewHome.parentElement) return;
  tagLayoutColumns();

  const homeBtn = document.getElementById('btn-open-home');
  if (homeBtn) homeBtn.innerHTML = `${HUB_ICONS.menu}<span>Menu</span>`;

  if (!document.getElementById('btn-home-back-hub')) {
    const backBtn = document.createElement('button');
    backBtn.id = 'btn-home-back-hub';
    backBtn.type = 'button';
    backBtn.className = 'hub-back-btn';
    backBtn.innerHTML = `${HUB_ICONS.back}<span>Menu główne</span>`;
    backBtn.addEventListener('click', () => switchMode('hub'));
    els.viewHome.insertBefore(backBtn, els.viewHome.firstChild);
  }

  let hub = document.getElementById('view-hub');
  if (!hub) {
    hub = document.createElement('div');
    hub.id = 'view-hub';
    els.viewHome.insertAdjacentElement('afterend', hub);
    hub.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hub-go]');
      if (!btn) return;
      const target = btn.dataset.hubGo;
      if (target === 'review-import') {
        openMyMatches();
      } else if (target === 'resume-analysis') {
        switchMode('summary');
      } else if (target === 'player-search') {
        openPlayerSearch();
      } else if (target === 'tasks') {
        renderTasksHubView();
        switchMode('tasks');
      }
    });
  }

  let tasksHub = document.getElementById('view-tasks-hub');
  if (!tasksHub) {
    tasksHub = document.createElement('div');
    tasksHub.id = 'view-tasks-hub';
    tasksHub.className = 'hidden';
    hub.insertAdjacentElement('afterend', tasksHub);
    tasksHub.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tasks-go]');
      if (!btn) return;
      const target = btn.dataset.tasksGo;
      if (target === 'hub') {
        switchMode('hub');
      } else if (target === 'daily') {
        if (typeof Accounts !== 'undefined' && !Accounts.isLoggedIn()) {
          Accounts.openAuthModal('Zadania Dnia (3★, 4★, 6★) oraz topka czasu są dostępne tylko dla zalogowanych graczy.');
          return;
        }
        if (typeof ModesHub !== 'undefined') ModesHub.openDaily();
      } else if (target === 'ladder') {
        if (typeof Accounts !== 'undefined' && !Accounts.isLoggedIn()) {
          Accounts.openAuthModal('Drabinka Zadań zapisuje Twój postęp i ranking — zaloguj się, aby odblokować.');
          return;
        }
        if (typeof ModesHub !== 'undefined') ModesHub.openLadder();
      } else if (target === 'login') {
        if (typeof Accounts !== 'undefined') Accounts.openAuthModal('Zaloguj się, aby rozwiązywać Zadania Dnia, Drabinkę i zadania po partii.');
      }
    });
  }

  renderStartHubView();
  renderTasksHubView();
}

function renderStartHubView() {
  const hub = document.getElementById('view-hub');
  if (!hub) return;
  const logged = typeof Accounts !== 'undefined' && Accounts.isLoggedIn();
  const userName = logged ? Accounts.getDisplayName() : '';
  const greetTitle = logged ? `Cześć, ${escapeHtml(userName)}!` : 'Cześć! Jestem Piotrek';
  const lockBadge = logged ? '' : `<span class="hub-lock-badge">${HUB_ICONS.lock}<span>Konto</span></span>`;
  const resumeBtn = State.moves.length > 0
    ? `<button type="button" class="hub-resume-btn" data-hub-go="resume-analysis">${HUB_ICONS.resume}<span>Wróć do analizy: ${escapeHtml(State.gameMeta.white)} vs ${escapeHtml(State.gameMeta.black)}</span></button>`
    : '';

  hub.innerHTML = `
    <div class="hub-shell">
      <div class="hub-hero">
        <div class="hub-hero-avatar">${getCoachPiotrekSVG('happy')}</div>
        <div class="hub-hero-text">
          <div class="hub-hero-title">${greetTitle}</div>
          <div class="hub-hero-sub">Wybierz, co dziś robimy — przeanalizujemy partię, sprawdzimy zawodnika z Chess.com albo powalczymy na drabince.</div>
        </div>
      </div>
      ${resumeBtn}
      <div class="hub-cards">
        <button type="button" class="hub-card review-card" data-hub-go="review-import">
          <div class="hub-card-ico">${HUB_ICONS.review}</div>
          <div class="hub-card-body">
            <div class="hub-card-title">Przegląd partii</div>
            <div class="hub-card-desc">Wklej PGN, wgraj plik lub wybierz własną partię i przejdź pełną analizę ze Stockfishem 19.</div>
          </div>
          <span class="hub-card-arrow">${HUB_ICONS.chevron}</span>
        </button>
        <button type="button" class="hub-card search-card" data-hub-go="player-search">
          <div class="hub-card-ico">${HUB_ICONS.search}</div>
          <div class="hub-card-body">
            <div class="hub-card-title">Wyszukiwarka zawodników</div>
            <div class="hub-card-desc">Wyszukaj dowolny profil z Chess.com, sprawdź jego rankingi i odpal analizę ostatnich partii.</div>
          </div>
          <span class="hub-card-arrow">${HUB_ICONS.chevron}</span>
        </button>
        <button type="button" class="hub-card tasks-card" data-hub-go="tasks">
          <div class="hub-card-ico">${HUB_ICONS.tasks}</div>
          <div class="hub-card-body">
            <div class="hub-card-title">Zadania ${lockBadge}</div>
            <div class="hub-card-desc">Zadania Dnia (3★, 4★, 6★) na czas z topką oraz Drabinka Zadań z ligami.</div>
          </div>
          <span class="hub-card-arrow">${HUB_ICONS.chevron}</span>
        </button>
      </div>
    </div>
  `;
}

function renderTasksHubView() {
  const tasksHub = document.getElementById('view-tasks-hub');
  if (!tasksHub) return;
  const logged = typeof Accounts !== 'undefined' && Accounts.isLoggedIn();
  const tree = logged ? Accounts.getTreeState() : null;
  const lockBadge = logged ? '' : `<span class="hub-lock-badge">${HUB_ICONS.lock}<span>Konto</span></span>`;
  const divInfo = (tree && typeof ModesHub !== 'undefined' && typeof ModesHub.getDivisionInfo === 'function')
    ? ModesHub.getDivisionInfo(tree)
    : { name: 'Drewno I', color: '#b8936a', doneInDiv: 0 };
  const liveTag = tree && tree.activeTask && tree.activeTask.startedAt
    ? ' • <strong style="color:#ff8c80;">Zadanie w toku</strong>'
    : '';
  const ladderSub = tree
    ? `Dywizja: <strong style="color:${divInfo.color};">${divInfo.name}</strong> • Punkty: <strong>${divInfo.ptsInDiv ?? 0}/250 pkt</strong> • Seria: <strong>${tree.streak || 0}</strong>${liveTag}`
    : 'Pozioma drabinka dywizji — zdobądź 250 pkt na awans (~10 zadań poniżej 20s).';

  const guestNote = !logged
    ? `<div class="hub-guest-note">
         <span>Zadania zapisują Twoje rangi na drabince i czasy w topce dnia, więc wymagają darmowego konta.</span>
         <button type="button" class="acc-submit-btn" data-tasks-go="login">Zaloguj się / Załóż konto</button>
       </div>`
    : '';

  tasksHub.innerHTML = `
    <div class="hub-shell">
      <button type="button" class="hub-back-btn" data-tasks-go="hub">${HUB_ICONS.back}<span>Menu główne</span></button>
      <div class="hub-hero">
        <div class="hub-hero-avatar">${getCoachPiotrekSVG('brilliant')}</div>
        <div class="hub-hero-text">
          <div class="hub-hero-title">Centrum Zadań</div>
          <div class="hub-hero-sub">Każda pozycja jest zakryta przed startem — klikasz START, leci 3–2–1 i rusza stoper.</div>
        </div>
      </div>
      ${guestNote}
      <div class="hub-cards">
        <button type="button" class="hub-card tasks-card" data-tasks-go="daily">
          <div class="hub-card-ico">${HUB_ICONS.daily}</div>
          <div class="hub-card-body">
            <div class="hub-card-title">Zadania Dnia (3★ / 4★ / 6★) ${lockBadge}</div>
            <div class="hub-card-desc">Trzy codzienne wyzwania na czas bez podpowiedzi, globalna topka i wczorajsze rozwiązania.</div>
          </div>
          <span class="hub-card-arrow">${HUB_ICONS.chevron}</span>
        </button>
        <button type="button" class="hub-card ladder-card" data-tasks-go="ladder">
          <div class="hub-card-ico">${HUB_ICONS.ladder}</div>
          <div class="hub-card-body">
            <div class="hub-card-title">Drabinka Zadań ${lockBadge}</div>
            <div class="hub-card-desc">${ladderSub}</div>
          </div>
          <span class="hub-card-arrow">${HUB_ICONS.chevron}</span>
        </button>
      </div>
    </div>
  `;
}

function enhanceActionButtons() {
  if (els.btnShowBest) els.btnShowBest.innerHTML = `${BTN_ICONS.best}<span>Najlepszy</span>`;
  if (els.btnPlayLine) els.btnPlayLine.innerHTML = `${BTN_ICONS.play}<span>Pokaż wariant</span>`;
  if (els.btnAskWhy) els.btnAskWhy.innerHTML = `${BTN_ICONS.details}<span>Szczegóły</span>`;
  if (els.btnReturnGame) {
    els.btnReturnGame.innerHTML = `${BTN_ICONS.back}<span>Wróć do partii</span>`;
    els.btnReturnGame.classList.add('hidden');
  }
}

function ensureStepNextNavButton() {
  const nextBtn = document.getElementById('btn-nav-next');
  const prevBtn = document.getElementById('btn-nav-prev');
  if (!nextBtn || !prevBtn) return;

  const leftSvg = `<svg class="nav-arrow-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18"/></svg>`;
  const rightSvg = `<svg class="nav-arrow-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>`;

  prevBtn.innerHTML = leftSvg;
  prevBtn.title = 'Poprzedni ruch (←)';
  nextBtn.title = 'Przejdź płynnie do następnego kluczowego ruchu (błąd, przeoczenie, wspaniały, genialny)';

  let stepBtn = document.getElementById('btn-nav-step-next');
  if (!stepBtn) {
    stepBtn = document.createElement('button');
    stepBtn.id = 'btn-nav-step-next';
    stepBtn.type = 'button';
    stepBtn.className = prevBtn.className;
    stepBtn.title = 'Następny pojedynczy ruch (→)';
    stepBtn.innerHTML = rightSvg;
    prevBtn.insertAdjacentElement('afterend', stepBtn);
    stepBtn.addEventListener('click', () => {
      cancelKeyJumpAnim();
      switchMode('review');
      if (State.lineState) renderLineExplorerStep(State.lineState.step + 1, true);
      else goToMove(State.currentIndex + 1, true);
    });
  } else {
    stepBtn.className = prevBtn.className;
    stepBtn.innerHTML = rightSvg;
  }
}

function cancelKeyJumpAnim() {
  if (State.keyJumpTimer) {
    clearTimeout(State.keyJumpTimer);
    State.keyJumpTimer = null;
  }
  State.keyJumpTarget = null;
  const nextBtn = document.getElementById('btn-nav-next');
  if (nextBtn) nextBtn.classList.remove('jumping-moves');
}

function cancelProposalTimer() {
  if (State.proposalTimer) {
    clearTimeout(State.proposalTimer);
    State.proposalTimer = null;
  }
}

function findNextKeyMoveIndex() {
  const keyClasses = new Set(['brilliant', 'great', 'mistake', 'miss', 'blunder']);
  for (let i = State.currentIndex; i < State.moves.length; i++) {
    if (keyClasses.has(State.moves[i].cls)) {
      return i + 1;
    }
  }
  return Math.max(0, State.positions.length - 1);
}

function animateToNextKeyMove() {
  if (State.keyJumpTarget !== null) {
    const immediateTarget = State.keyJumpTarget;
    cancelKeyJumpAnim();
    goToMove(immediateTarget, true);
    return;
  }

  const target = findNextKeyMoveIndex();
  if (target <= State.currentIndex) return;
  if (target === State.currentIndex + 1) {
    goToMove(target, true);
    return;
  }

  State.keyJumpTarget = target;
  const nextBtn = document.getElementById('btn-nav-next');
  if (nextBtn) nextBtn.classList.add('jumping-moves');

  const stepForward = () => {
    if (State.keyJumpTarget === null || State.mode !== 'review') {
      cancelKeyJumpAnim();
      return;
    }
    const nextPly = State.currentIndex + 1;
    const isFinalStep = nextPly >= State.keyJumpTarget;
    goToMove(nextPly, true, true);
    if (isFinalStep) {
      cancelKeyJumpAnim();
      return;
    }
    State.keyJumpTimer = setTimeout(stepForward, 500);
  };

  stepForward();
}

function isPuzzlesSetCompleted() {
  if (State.puzzlesFinished) return true;
  if (typeof PuzzleTrainer !== 'undefined') {
    if (typeof PuzzleTrainer.isCompleted === 'function' && PuzzleTrainer.isCompleted()) return true;
    if (typeof PuzzleTrainer.isAllSolved === 'function' && PuzzleTrainer.isAllSolved()) return true;
  }
  return false;
}

function observePuzzleCompletion() {
  const viewPz = document.getElementById('view-puzzles');
  if (!viewPz || viewPz.dataset.completionObserved) return;
  viewPz.dataset.completionObserved = '1';

  const observer = new MutationObserver(() => {
    if (viewPz.querySelector('.pz-finish-score')) {
      State.puzzlesFinished = true;
      updatePuzzleButtons();
    }
  });
  observer.observe(viewPz, { childList: true, subtree: true });
}

function classifyErrorCategoryForDiagnosis(entry) {
  const m = entry.motifsData || {};
  const mover = entry.moveObj.color;
  const opp = mover === 'w' ? 'b' : 'w';

  if (m.missedMateIn || entry.allowedMate || entry.walkedIntoMate3 || m.motifs?.includes('back_rank')) {
    return 'maty i obrona przed matem';
  }
  if (m.missedFreePiece || (m.hangingSelf && m.hangingSelf.length > 0)) {
    return 'niebronione figury i podstawki';
  }
  const bestPv = entry.evalBefore?.lines?.[0]?.pv || [];
  const oppPv = entry.evalAfter?.lines?.[0]?.pv || [];
  const checkPvMotif = (fen, pv, side) => {
    if (!pv || !pv.length) return null;
    const g = new Chess(fen);
    const mv = g.move({ from: pv[0].slice(0, 2), to: pv[0].slice(2, 4), promotion: pv[0][4] || 'q' });
    if (!mv) return null;
    const fAfter = g.fen();
    if (g.in_checkmate()) return 'maty i obrona przed matem';
    if (detectDoubleCheck(fAfter, mv) || findDiscoveredCheckInfo(fAfter, mv) || findDiscoveredAttackInfo(fen, fAfter, mv)) {
      return 'ataki z odsłony';
    }
    if (detectForkDetails(fAfter, mv).isStrong) return 'widełki i podwójne ataki';
    const ps = detectPinOrSkewer(fAfter, mv);
    if (ps.pin || ps.skewer) return 'związania i ataki po liniach';
    if (!g.in_check()) {
      const tr = detectTrappedPieceAfterRefutation(fAfter, side === 'w' ? 'b' : 'w', null);
      if (tr && tr.isAttacked) return 'pułapki na figury';
    }
    return null;
  };

  const missedCat = checkPvMotif(entry.fenBefore, bestPv, mover);
  if (missedCat) return missedCat;
  const allowedCat = checkPvMotif(entry.fenAfter, oppPv, opp);
  if (allowedCat) return allowedCat;

  if (m.motifs?.includes('bad_trade')) return 'niekorzystne wymiany';
  if (getGamePhase(entry.ply, entry.fenBefore) === 'endgame') return 'technika końcówki';
  if (getGamePhase(entry.ply, entry.fenBefore) === 'opening') return 'rozwój i bezpieczeństwo w debiucie';
  return 'kalkulacja taktyczna';
}

function buildErrorDiagnosisHtml() {
  const targetColor = State.playerColor || (State.flipped ? 'b' : 'w');
  const errorMoves = State.moves.filter(
    e => e.moveObj.color === targetColor && ['blunder', 'miss', 'mistake'].includes(e.cls)
  );

  const counts = {};
  for (const e of errorMoves) {
    const cat = classifyErrorCategoryForDiagnosis(e);
    const weight = e.cls === 'blunder' ? 2 : 1;
    if (!counts[cat]) counts[cat] = { count: 0, weight: 0 };
    counts[cat].count += 1;
    counts[cat].weight += weight;
  }

  const sorted = Object.entries(counts)
    .sort((a, b) => (b[1].weight - a[1].weight) || (b[1].count - a[1].count));

  const totalPz = PuzzleTrainer.getCount();
  const gamePzCount = Math.max(0, totalPz - 4);
  const trainCount = Math.min(4, totalPz);
  const trainLabel = `${trainCount} ${pluralPL(trainCount, 'zadanie treningowe', 'zadania treningowe', 'zadań treningowych')}`;
  const gameLabel = `${gamePzCount} ${pluralPL(gamePzCount, 'sytuacja', 'sytuacje', 'sytuacji')} z Twojej partii`;
  const planDesc = gamePzCount > 0 ? `${trainLabel} + ${gameLabel}` : `${totalPz} ${pluralPL(totalPz, 'zadanie treningowe', 'zadania treningowe', 'zadań treningowych')}`;

  if (!sorted.length) {
    return `
      <div class="pz-diag-title">Diagnoza partii przed treningiem</div>
      <div class="pz-diag-text">Zagrałeś bardzo czysto — zero poważnych wpadek! Proponowany zestaw: <strong>${planDesc}</strong>.</div>
      <div class="pz-diag-chips"><span class="pz-diag-chip clean">Czysta gra — 0 poważnych wpadek</span></div>
    `;
  }

  const top = sorted.slice(0, 3);
  const topNames = top.slice(0, 2).map(([name]) => `<strong>${name}</strong>`).join(' oraz ');
  const chipsHtml = top.map(([name, info]) => `<span class="pz-diag-chip">${name} (${info.count})</span>`).join('');

  return `
    <div class="pz-diag-title">Z czym było najwięcej problemów</div>
    <div class="pz-diag-text">Najwięcej błędów w tej partii dotyczyło motywu: ${topNames}. Proponowany zestaw: <strong>${planDesc}</strong>.</div>
    <div class="pz-diag-chips">${chipsHtml}</div>
  `;
}

function ensurePuzzleButtons() {
  let sumBtn = document.getElementById('btn-start-puzzles');
  if (!sumBtn) {
    const startReviewBtn = document.getElementById('btn-start-review');
    if (startReviewBtn && startReviewBtn.parentElement) {
      const diagSum = document.createElement('div');
      diagSum.id = 'pz-diagnosis-summary';
      diagSum.className = 'pz-diagnosis-box hidden';

      sumBtn = document.createElement('button');
      sumBtn.id = 'btn-start-puzzles';
      sumBtn.type = 'button';
      sumBtn.className = 'hidden';

      startReviewBtn.insertAdjacentElement('afterend', diagSum);
      diagSum.insertAdjacentElement('afterend', sumBtn);

      sumBtn.addEventListener('click', () => {
        if (typeof Accounts !== 'undefined' && !Accounts.isLoggedIn()) {
          Accounts.openAuthModal('Zaloguj się, aby rozwiązywać zadania i zapisywać postęp.');
          return;
        }
        if (State.analysisComplete && State.reviewCompleted && !isPuzzlesSetCompleted()) {
          PuzzleTrainer.start(0);
        }
      });
    }
  }

  let revBtn = document.getElementById('btn-review-puzzles');
  if (!revBtn && els.btnShowBest && els.btnShowBest.parentElement) {
    const diagRev = document.createElement('div');
    diagRev.id = 'pz-diagnosis-review';
    diagRev.className = 'pz-diagnosis-box hidden';

    revBtn = document.createElement('button');
    revBtn.id = 'btn-review-puzzles';
    revBtn.type = 'button';
    revBtn.className = 'hidden';

    els.btnShowBest.parentElement.insertAdjacentElement('afterend', diagRev);
    diagRev.insertAdjacentElement('afterend', revBtn);

    revBtn.addEventListener('click', () => {
      if (typeof Accounts !== 'undefined' && !Accounts.isLoggedIn()) {
        Accounts.openAuthModal('Zaloguj się, aby rozwiązywać zadania i zapisywać postęp.');
        return;
      }
      if (State.analysisComplete && State.reviewCompleted && !isPuzzlesSetCompleted()) {
        PuzzleTrainer.start(0);
      }
    });
  }
}

function updatePuzzleButtons(delayReviewReveal = false) {
  ensurePuzzleButtons();
  cancelProposalTimer();

  const sumBtn = document.getElementById('btn-start-puzzles');
  const revBtn = document.getElementById('btn-review-puzzles');
  const diagSum = document.getElementById('pz-diagnosis-summary');
  const diagRev = document.getElementById('pz-diagnosis-review');
  const loggedIn = typeof Accounts === 'undefined' || Accounts.isLoggedIn();
  const completed = isPuzzlesSetCompleted();
  const reviewDone = State.analysisComplete && State.reviewCompleted && !State.analyzing;
  const unlocked = reviewDone && loggedIn && !completed && PuzzleTrainer.getCount() > 0;
  const diagHtml = unlocked ? buildErrorDiagnosisHtml() : '';

  const guestLockHtml = `
    <div class="pz-diag-title">Zadania tylko dla zalogowanych</div>
    <div class="pz-diag-text">Zaloguj się, aby odblokować zadania po partii, Zadania Dnia i Drabinkę Zadań oraz zapisywać swój postęp.</div>
    <button type="button" class="acc-submit-btn" style="margin-top:8px;" onclick="Accounts.openAuthModal('Zaloguj się, aby rozwiązywać zadania i zapisywać postęp.')">Zaloguj się</button>
  `;

  if (sumBtn && diagSum) {
    if (unlocked) {
      diagSum.innerHTML = diagHtml;
      diagSum.classList.remove('hidden');
      sumBtn.innerHTML = `${BTN_ICONS.puzzle}<span>Rozwiąż zadania</span>`;
      sumBtn.classList.remove('hidden');
    } else if (reviewDone && !loggedIn) {
      diagSum.innerHTML = guestLockHtml;
      diagSum.classList.remove('hidden');
      sumBtn.classList.add('hidden');
    } else {
      diagSum.classList.add('hidden');
      sumBtn.classList.add('hidden');
    }
  }

  if (revBtn && diagRev) {
    diagRev.classList.add('hidden');
    revBtn.classList.add('hidden');
    const atFinalMove = reviewDone && State.mode === 'review' && !State.exploring && State.moves.length > 0 && State.currentIndex === State.moves.length;
    if (atFinalMove && (unlocked || !loggedIn)) {
      const revealNow = () => {
        if (State.mode !== 'review' || State.exploring || State.currentIndex !== State.moves.length) return;
        const stillLogged = typeof Accounts === 'undefined' || Accounts.isLoggedIn();
        if (stillLogged && !isPuzzlesSetCompleted()) {
          diagRev.innerHTML = buildErrorDiagnosisHtml();
          diagRev.classList.remove('hidden');
          revBtn.innerHTML = `${BTN_ICONS.puzzle}<span>Rozwiąż zadania</span>`;
          revBtn.classList.remove('hidden');
        } else if (!stillLogged) {
          diagRev.innerHTML = guestLockHtml;
          diagRev.classList.remove('hidden');
          revBtn.classList.add('hidden');
        }
      };
      if (delayReviewReveal) State.proposalTimer = setTimeout(revealNow, 1000);
      else revealNow();
    }
  }
}

function ensureEvalTooltip() {
  if (!els.evalBar || els.evalBar.querySelector('.eval-hover-tip')) return;
  const tip = document.createElement('div');
  tip.className = 'eval-hover-tip';
  tip.textContent = 'Równa pozycja (0.0)';
  els.evalBar.appendChild(tip);
}

function ensureMaterialContainers() {
  ['top', 'bot'].forEach((prefix) => {
    if (document.getElementById(prefix + '-material')) return;
    const nameEl = document.getElementById(prefix + '-name');
    if (!nameEl || !nameEl.parentElement) return;
    const parent = nameEl.parentElement;
    const ratingEl = document.getElementById(prefix + '-rating');
    const flagEl = document.getElementById(prefix + '-flag');
    const col = document.createElement('div');
    col.className = 'player-identity-col';
    const line = document.createElement('div');
    line.className = 'player-name-line';
    const mat = document.createElement('div');
    mat.id = prefix + '-material';
    mat.className = 'player-material-strip';
    parent.insertBefore(col, nameEl);
    line.appendChild(nameEl);
    if (ratingEl && ratingEl.parentElement === parent) line.appendChild(ratingEl);
    if (flagEl && flagEl.parentElement === parent) line.appendChild(flagEl);
    col.appendChild(line);
    col.appendChild(mat);
  });
}

function setCoachMood(mood) {
  const svg = getCoachPiotrekSVG(mood);
  document.getElementById('home-coach-slot').innerHTML = getCoachPiotrekSVG('happy');
  document.getElementById('summary-coach-slot').innerHTML = svg;
  document.getElementById('review-coach-slot').innerHTML = svg;
  document.getElementById('analysis-coach-slot').innerHTML = getCoachPiotrekSVG('thinking');
}

function getCurrentFen() {
  if (typeof ModesHub !== 'undefined' && ModesHub.isActive()) return ModesHub.getCurrentFen() || new Chess().fen();
  if (PuzzleTrainer.isActive()) return PuzzleTrainer.getCurrentFen() || new Chess().fen();
  if (State.exploring && State.exploreChess) return State.exploreChess.fen();
  return State.positions[State.currentIndex] || new Chess().fen();
}

function getActiveEntry() {
  if ((typeof ModesHub !== 'undefined' && ModesHub.isActive()) || PuzzleTrainer.isActive() || State.exploring || State.currentIndex === 0) return null;
  return State.moves[State.currentIndex - 1] || null;
}

function squareToCoords(sq) {
  const file = sq.charCodeAt(0) - 97;
  const rank = 8 - parseInt(sq[1], 10);
  return { col: State.flipped ? 7 - file : file, row: State.flipped ? 7 - rank : rank };
}

function drawSquareHighlight(sq, color = 'rgba(129, 182, 76, 0.36)') {
  const p = squareToCoords(sq);
  const stroke = color.replace(/[\d.]+\)$/, '0.92)');
  return `<rect x="${p.col * 100 + 3}" y="${p.row * 100 + 3}" width="94" height="94" rx="10" fill="${color}" stroke="${stroke}" stroke-width="4.5"/>`;
}

function drawUserCircle(sq, color = 'rgba(98, 178, 66, 0.88)') {
  const p = squareToCoords(sq);
  const softFill = color.replace(/[\d.]+\)$/, '0.18)');
  return `<rect x="${p.col * 100}" y="${p.row * 100}" width="100" height="100" fill="${softFill}"/>
          <circle cx="${p.col * 100 + 50}" cy="${p.row * 100 + 50}" r="43" fill="none" stroke="${color}" stroke-width="8"/>`;
}

function drawArrow(fromSq, toSq, color = 'rgba(129, 182, 76, 0.9)', width = 19) {
  const a = squareToCoords(fromSq), b = squareToCoords(toSq);
  const x1 = a.col * 100 + 50, y1 = a.row * 100 + 50;
  const x2 = b.col * 100 + 50, y2 = b.row * 100 + 50;
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  if (len < 1) return '';
  const ux = dx / len, uy = dy / len, headLen = 35, headW = 25;
  const sx = x1 + ux * 16, sy = y1 + uy * 16, ex = x2 - ux * headLen, ey = y2 - uy * headLen;
  const px = -uy, py = ux;
  return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>
          <polygon points="${x2},${y2} ${ex + px * headW},${ey + py * headW} ${ex - px * headW},${ey - py * headW}" fill="${color}"/>`;
}

function pickRmbColor(ev) {
  if (ev.shiftKey && ev.altKey) return 'rgba(232, 178, 22, 0.88)';
  if (ev.shiftKey) return 'rgba(229, 64, 53, 0.88)';
  if (ev.altKey) return 'rgba(54, 146, 231, 0.88)';
  return 'rgba(98, 178, 66, 0.88)';
}

function clearUserDrawings() {
  if (!State.userArrows.length && !State.userCircles.length && !State.rmbStart) return;
  State.userArrows = [];
  State.userCircles = [];
  State.rmbStart = null;
  State.rmbCurrent = null;
  renderArrowsOnly();
}

function renderArrowsOnly() {
  let svg = '';
  const entry = (State.exploring && !State.lineState && State.exploreEntry) ? State.exploreEntry : getActiveEntry();

  if (State.hoverFx) {
    (State.hoverFx.highlights || []).forEach(h => { if (h && h.sq) svg += drawSquareHighlight(h.sq, h.color || 'rgba(129, 182, 76, 0.36)'); });
    (State.hoverFx.arrows || []).forEach(a => { if (a && a.from && a.to) svg += drawArrow(a.from, a.to, a.color || 'rgba(255, 164, 89, 0.95)', a.width || 20); });
  } else if (State.lineFx) {
    (State.lineFx.highlights || []).forEach(h => { if (h && h.sq) svg += drawSquareHighlight(h.sq, h.color || 'rgba(129, 182, 76, 0.36)'); });
    (State.lineFx.arrows || []).forEach(a => { if (a && a.from && a.to) svg += drawArrow(a.from, a.to, a.color || 'rgba(92, 139, 176, 0.9)', a.width || 18); });
  } else if (!PuzzleTrainer.isActive() && !(typeof ModesHub !== 'undefined' && ModesHub.isActive())) {
    const drawnKeys = new Set();
    if (entry && entry.explanation && entry.explanation.discHighlights) {
      entry.explanation.discHighlights.forEach(h => {
        if (h && h.sq) svg += drawSquareHighlight(h.sq, h.color || 'rgba(246, 191, 52, 0.28)');
      });
    }
    if (entry && entry.explanation && entry.explanation.discArrows) {
      entry.explanation.discArrows.forEach(a => {
        if (a && a.from && a.to) {
          drawnKeys.add(`${a.from}-${a.to}`);
          svg += drawArrow(a.from, a.to, a.color, a.width || 18);
        }
      });
    }
    if (State.showBestArrow) {
      let u = null;
      if (State.exploring && State.exploreEval && State.exploreEval.lines[0]) u = State.exploreEval.lines[0].uci;
      else if (entry && entry.evalBefore && entry.evalBefore.lines[0]) u = entry.evalBefore.lines[0].uci;
      else if (State.currentIndex === 0 && State.moves[0] && State.moves[0].evalBefore.lines[0]) u = State.moves[0].evalBefore.lines[0].uci;
      if (u && !drawnKeys.has(`${u.slice(0, 2)}-${u.slice(2, 4)}`)) {
        svg += drawArrow(u.slice(0, 2), u.slice(2, 4), 'rgba(129, 182, 76, 0.92)', 19);
      }
    }
  }

  State.userCircles.forEach(c => { svg += drawUserCircle(c.sq, c.color); });
  State.userArrows.forEach(a => { svg += drawArrow(a.from, a.to, a.color, 18); });
  if (State.rmbStart && State.rmbCurrent) {
    if (State.rmbStart === State.rmbCurrent) svg += drawUserCircle(State.rmbStart, State.rmbColor.replace(/[\d.]+\)$/, '0.62)'));
    else svg += drawArrow(State.rmbStart, State.rmbCurrent, State.rmbColor.replace(/[\d.]+\)$/, '0.68)'), 18);
  }
  els.arrows.innerHTML = svg;
}

function triggerBigMoveSplash(sq, cls) {
  if (!sq || (cls !== 'brilliant' && cls !== 'great')) return;
  els.board.querySelectorAll('.big-move-splash').forEach(n => n.remove());
  const sqEl = els.board.querySelector(`.square[data-sq="${sq}"]`);
  if (!sqEl) return;
  const meta = CLASS_META[cls];
  const splash = document.createElement('div');
  splash.className = 'big-move-splash';
  splash.innerHTML = `<div class="big-move-splash-inner" style="background:${meta.bg || meta.color};color:${meta.color};">${getBadgeInnerSVG(cls)}</div>`;
  sqEl.appendChild(splash);
  setTimeout(() => splash.remove(), 1080);
}

function renderEvalBar(cp, mate) {
  ensureEvalTooltip();
  const isMate = mate !== null && mate !== undefined;
  const wp = isMate ? (mate > 0 ? 100 : 0) : Math.max(4, Math.min(96, winProbFromCp(cp, null, 1400)));
  els.evalFill.style.height = wp + '%';
  els.evalBar.classList.toggle('flipped', State.flipped);

  const txt = formatEval(cp, mate).replace('+', '');
  const whiteAdv = isMate ? mate > 0 : cp >= 0;
  if (!State.flipped) {
    els.evalTop.textContent = whiteAdv ? '' : txt;
    els.evalBot.textContent = whiteAdv ? txt : '';
    els.evalTop.style.color = '#f0eee9';
    els.evalBot.style.color = '#2b2926';
  } else {
    els.evalTop.textContent = whiteAdv ? txt : '';
    els.evalBot.textContent = whiteAdv ? '' : txt;
    els.evalTop.style.color = '#2b2926';
    els.evalBot.style.color = '#f0eee9';
  }

  const tip = els.evalBar.querySelector('.eval-hover-tip');
  if (tip) tip.textContent = formatEvalTooltipText(cp, mate);
}

function renderMaterialStrip(containerEl, capturedMap, capturedPieceColor, adv) {
  if (!containerEl) return;
  let html = '';
  ['q', 'r', 'b', 'n', 'p'].forEach((t) => {
    const count = capturedMap[t] || 0;
    if (!count) return;
    const urls = getPieceUrls(capturedPieceColor, t);
    html += `<span class="mat-group">`;
    for (let i = 0; i < count; i++) {
      html += `<img class="mat-piece-ico" src="${urls.neo}" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${urls.cburnett}';}" alt="${t}" draggable="false">`;
    }
    html += `</span>`;
  });
  if (adv > 0) html += `<span class="mat-adv-pill">+${adv}</span>`;
  containerEl.innerHTML = html;
}

function renderPlayerBars() {
  ensureMaterialContainers();
  const m = State.gameMeta;
  const clk = State.clocksAtPly[State.currentIndex] || { w: m.initialClockSec, b: m.initialClockSec };
  const top = State.flipped
    ? { color: 'w', oppColor: 'b', name: m.white, elo: m.whiteElo, av: m.whiteAvatar, flag: m.whiteFlag, init: (m.white || 'B')[0].toUpperCase(), sec: clk.w }
    : { color: 'b', oppColor: 'w', name: m.black, elo: m.blackElo, av: m.blackAvatar, flag: m.blackFlag, init: (m.black || 'C')[0].toUpperCase(), sec: clk.b };
  const bot = State.flipped
    ? { color: 'b', oppColor: 'w', name: m.black, elo: m.blackElo, av: m.blackAvatar, flag: m.blackFlag, init: (m.black || 'C')[0].toUpperCase(), sec: clk.b }
    : { color: 'w', oppColor: 'b', name: m.white, elo: m.whiteElo, av: m.whiteAvatar, flag: m.whiteFlag, init: (m.white || 'B')[0].toUpperCase(), sec: clk.w };

  document.getElementById('top-name').textContent = top.name;
  document.getElementById('top-rating').textContent = top.elo ? `(${top.elo})` : '';
  document.getElementById('top-flag').textContent = top.flag || '';
  document.getElementById('top-avatar').innerHTML = top.av ? `<img src="${top.av}" alt="">` : top.init;
  document.getElementById('bot-name').textContent = bot.name;
  document.getElementById('bot-rating').textContent = bot.elo ? `(${bot.elo})` : '';
  document.getElementById('bot-flag').textContent = bot.flag || '';
  document.getElementById('bot-avatar').innerHTML = bot.av ? `<img src="${bot.av}" alt="">` : bot.init;

  const matInfo = computeCapturedAndMaterial(getCurrentFen());
  renderMaterialStrip(document.getElementById('top-material'), matInfo[top.color].captured, top.oppColor, matInfo[top.color].adv);
  renderMaterialStrip(document.getElementById('bot-material'), matInfo[bot.color].captured, bot.oppColor, matInfo[bot.color].adv);

  const topClockEl = document.getElementById('top-clock');
  const botClockEl = document.getElementById('bot-clock');
  topClockEl.textContent = formatClockDisplay(top.sec);
  botClockEl.textContent = formatClockDisplay(bot.sec);

  const whiteTurn = new Chess(getCurrentFen()).turn() === 'w';
  const botActive = whiteTurn === (!State.flipped);
  botClockEl.classList.toggle('active', botActive);
  topClockEl.classList.toggle('active', !botActive);
  botClockEl.classList.toggle('low-time', bot.sec !== null && bot.sec < 20);
  topClockEl.classList.toggle('low-time', top.sec !== null && top.sec < 20);
}

function clearEndgameFx() {
  els.wrapper.querySelectorAll('.endgame-banner, .big-move-splash').forEach(n => n.remove());
}

function getEndgameBannerText(g, meta, winnerColor, isMate) {
  const term = String(meta.termination || '').toLowerCase();
  const wRes = String(meta.whiteResult || '').toLowerCase();
  const bRes = String(meta.blackResult || '').toLowerCase();

  if (winnerColor) {
    const winName = winnerColor === 'w' ? 'Białe' : 'Czarne';
    const loserRes = winnerColor === 'w' ? bRes : wRes;
    if (isMate || loserRes === 'checkmated' || term.includes('checkmate') || term.includes('mat')) {
      return `Wygrywają ${winName} — przez szach-mat`;
    }
    if (loserRes === 'resigned' || term.includes('resign')) {
      return `Wygrywają ${winName} — przeciwnik się poddał`;
    }
    if (loserRes === 'timeout' || term.includes('time') || term.includes('forfeit')) {
      return `Wygrywają ${winName} — wygrana na czas`;
    }
    if (loserRes === 'abandoned' || term.includes('abandon')) {
      return `Wygrywają ${winName} — przeciwnik opuścił partię`;
    }
    return `Wygrywają ${winName}`;
  }

  if (g.in_stalemate() || wRes === 'stalemate' || bRes === 'stalemate' || term.includes('stalemate')) {
    return 'Remis ½–½ — pat';
  }
  if (wRes === 'timevsinsufficient' || bRes === 'timevsinsufficient' || term.includes('insufficient material vs') || term.includes('timeout vs insufficient')) {
    return 'Remis ½–½ — czas vs brak materiału';
  }
  if (g.in_threefold_repetition() || wRes === 'repetition' || bRes === 'repetition' || term.includes('repetition')) {
    return 'Remis ½–½ — powtórzenie pozycji';
  }
  if (g.insufficient_material() || wRes === 'insufficient' || bRes === 'insufficient' || term.includes('insufficient')) {
    return 'Remis ½–½ — niewystarczający materiał';
  }
  if (wRes === '50move' || bRes === '50move' || term.includes('50-move') || term.includes('50 move') || term.includes('fifty')) {
    return 'Remis ½–½ — zasada 50 ruchów';
  }
  if (wRes === 'agreed' || bRes === 'agreed' || term.includes('agree')) {
    return 'Remis ½–½ — obustronna zgoda';
  }
  return 'Remis ½–½';
}

function ensureAnimationSettingToggle() {
  const pop = document.getElementById('settings-popover');
  if (!pop || document.getElementById('setting-piece-anim')) return;
  const row = document.createElement('label');
  row.className = 'setting-anim-row';
  row.innerHTML = `
    <span class="setting-anim-label">Animacja ruchu bierek</span>
    <span class="setting-switch">
      <input type="checkbox" id="setting-piece-anim" ${State.animEnabled ? 'checked' : ''}>
      <span class="setting-slider"></span>
    </span>
  `;
  pop.appendChild(row);
  document.getElementById('setting-piece-anim').addEventListener('change', (e) => {
    State.animEnabled = Boolean(e.target.checked);
    try { localStorage.setItem('piotrek_piece_anim', State.animEnabled ? '1' : '0'); } catch (err) {}
  });
}

function detectBoardMoveDiff(oldFen, newFen) {
  if (!oldFen || !newFen || oldFen === newFen) return [];
  let g1, g2;
  try { g1 = new Chess(oldFen); g2 = new Chess(newFen); } catch (e) { return []; }
  const b1 = g1.board(), b2 = g2.board();
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const removed = [];
  const added = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p1 = b1[r][c], p2 = b2[r][c];
      const same = (!p1 && !p2) || (p1 && p2 && p1.color === p2.color && p1.type === p2.type);
      if (same) continue;
      const sq = files[c] + (8 - r);
      if (p1) removed.push({ sq, color: p1.color, type: p1.type });
      if (p2) added.push({ sq, color: p2.color, type: p2.type });
    }
  }
  if (!added.length || !removed.length || removed.length > 3 || added.length > 2) return [];

  if (added.length === 2 && removed.length === 2) {
    const col = added[0].color;
    if (added.every(a => a.color === col) && removed.every(r => r.color === col)) {
      const kFrom = removed.find(r => r.type === 'k');
      const kTo = added.find(a => a.type === 'k');
      const rFrom = removed.find(r => r.type === 'r');
      const rTo = added.find(a => a.type === 'r');
      if (kFrom && kTo && rFrom && rTo) {
        return [{ from: kFrom.sq, to: kTo.sq }, { from: rFrom.sq, to: rTo.sq }];
      }
    }
    return [];
  }

  if (added.length === 1) {
    const dst = added[0];
    let src = removed.find(r => r.color === dst.color && r.type === dst.type);
    if (!src) src = removed.find(r => r.color === dst.color && r.type === 'p');
    if (src) return [{ from: src.sq, to: dst.sq }];
  }
  return [];
}

function animatePiecePairs(pairs) {
  if (!pairs || !pairs.length) return;
  pairs.forEach(({ from, to }) => {
    const toSqEl = els.board.querySelector(`.square[data-sq="${to}"]`);
    const pEl = toSqEl ? toSqEl.querySelector('.piece') : null;
    if (!pEl) return;
    const cFrom = squareToCoords(from);
    const cTo = squareToCoords(to);
    const dx = (cFrom.col - cTo.col) * 100;
    const dy = (cFrom.row - cTo.row) * 100;
    if (dx === 0 && dy === 0) return;
    pEl.style.transition = 'none';
    pEl.style.transform = `translate(${dx}%, ${dy}%)`;
    pEl.style.zIndex = '25';
    pEl.getBoundingClientRect();
    pEl.style.transition = 'transform 165ms cubic-bezier(0.22, 1, 0.36, 1)';
    pEl.style.transform = 'translate(0%, 0%)';
    setTimeout(() => {
      if (pEl) {
        pEl.style.transition = '';
        pEl.style.transform = '';
        pEl.style.zIndex = '';
      }
    }, 185);
  });
}

function isSameBlunderSituation(prevOwn, prevOpp, curCtx) {
  if (!prevOwn) return false;
  if (prevOwn.cls !== 'blunder' && !prevOwn.unfixedBlunder) return false;

  const mover = curCtx.moveObj.color;
  const sign = mover === 'w' ? 1 : -1;

  const prevRefUci = prevOwn.evalAfter && prevOwn.evalAfter.lines && prevOwn.evalAfter.lines[0]
    ? prevOwn.evalAfter.lines[0].uci : null;
  const prevRefPv = prevOwn.evalAfter && prevOwn.evalAfter.lines && prevOwn.evalAfter.lines[0] && Array.isArray(prevOwn.evalAfter.lines[0].pv)
    ? prevOwn.evalAfter.lines[0].pv : [];
  const curRefUci = curCtx.evalAfter && curCtx.evalAfter.lines && curCtx.evalAfter.lines[0]
    ? curCtx.evalAfter.lines[0].uci : null;

  if (!prevRefUci || !curRefUci) return false;

  const prevMateAfter = prevOwn.evalAfter && prevOwn.evalAfter.mate !== null && prevOwn.evalAfter.mate !== undefined
    ? prevOwn.evalAfter.mate * (-sign) : null;
  const curMateAfter = curCtx.evalAfter && curCtx.evalAfter.mate !== null && curCtx.evalAfter.mate !== undefined
    ? curCtx.evalAfter.mate * (-sign) : null;
  const prevOppCp = (prevOwn.evalAfter && typeof prevOwn.evalAfter.cp === 'number') ? prevOwn.evalAfter.cp * (-sign) : 0;
  const curOppCp = (curCtx.evalAfter && typeof curCtx.evalAfter.cp === 'number') ? curCtx.evalAfter.cp * (-sign) : 0;

  if (curMateAfter !== null && curMateAfter > 0 && !(prevMateAfter !== null && prevMateAfter > 0)) {
    return false;
  }

  const sameMove = prevRefUci === curRefUci;
  const sameTargetSq = prevRefUci.slice(2, 4) === curRefUci.slice(2, 4);
  const inPrevPv = prevRefPv.slice(0, 4).includes(curRefUci);
  const prevPieceStillTarget = prevOwn.moveObj && curRefUci.slice(2, 4) === prevOwn.moveObj.to;

  if (sameMove || sameTargetSq || inPrevPv || prevPieceStillTarget) {
    return true;
  }

  const oppMissedPrev = prevOpp && (prevOpp.cls === 'miss' || prevOpp.cls === 'blunder' || prevOpp.cls === 'mistake');
  const didNotHangJustMoved = curRefUci.slice(2, 4) !== curCtx.moveObj.to;
  if (oppMissedPrev && didNotHangJustMoved && curOppCp <= prevOppCp + 220) {
    return true;
  }

  return false;
}

const Tactics30 = (() => {
const PIECE_VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const PIECE_GEN = { p: 'piona', n: 'skoczka', b: 'gońca', r: 'wieżę', q: 'hetmana', k: 'króla' };
const PIECE_NOM = { p: 'pion', n: 'skoczek', b: 'goniec', r: 'wieża', q: 'hetman', k: 'król' };
const PIECE_INS = { p: 'pionem', n: 'skoczkiem', b: 'gońcem', r: 'wieżą', q: 'hetmanem', k: 'królem' };

function sqToRC(sq) {
  return { r: 8 - parseInt(sq[1], 10), c: sq.charCodeAt(0) - 97 };
}

function rcToSqName(r, c) {
  if (r < 0 || r > 7 || c < 0 || c > 7) return null;
  return 'abcdefgh'[c] + (8 - r);
}

function getPseudoAttacksFrom(g, sq, color, type) {
  const { r, c } = sqToRC(sq);
  const out = [];
  if (type === 'p') {
    const dir = color === 'w' ? -1 : 1;
    for (const dc of [-1, 1]) {
      const s = rcToSqName(r + dir, c + dc);
      if (s) out.push(s);
    }
    return out;
  }
  if (type === 'n') {
    const jumps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, dc] of jumps) {
      const s = rcToSqName(r + dr, c + dc);
      if (s) out.push(s);
    }
    return out;
  }
  if (type === 'k') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const s = rcToSqName(r + dr, c + dc);
        if (s) out.push(s);
      }
    }
    return out;
  }
  const dirs = [];
  if (type === 'b' || type === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
  if (type === 'r' || type === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
  for (const [dr, dc] of dirs) {
    let nr = r + dr, nc = c + dc;
    while (nr >= 0 && nr <= 7 && nc >= 0 && nc <= 7) {
      const s = rcToSqName(nr, nc);
      out.push(s);
      if (g.get(s)) break;
      nr += dr;
      nc += dc;
    }
  }
  return out;
}

function getAttackersOfSq(g, targetSq, byColor) {
  const attackers = [];
  const b = g.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== byColor) continue;
      const sq = rcToSqName(r, c);
      if (getPseudoAttacksFrom(g, sq, p.color, p.type).includes(targetSq)) {
        attackers.push({ sq, type: p.type, color: p.color });
      }
    }
  }
  return attackers;
}

function findKingSq(g, color) {
  const b = g.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (p && p.color === color && p.type === 'k') return rcToSqName(r, c);
    }
  }
  return null;
}

function getPinnedPieces(g, victimColor) {
  const kSq = findKingSq(g, victimColor);
  if (!kSq) return [];
  const { r: kr, c: kc } = sqToRC(kSq);
  const dirs = [
    [-1,0,'r'],[1,0,'r'],[0,-1,'r'],[0,1,'r'],
    [-1,-1,'b'],[-1,1,'b'],[1,-1,'b'],[1,1,'b']
  ];
  const pinned = [];
  for (const [dr, dc, need] of dirs) {
    let nr = kr + dr, nc = kc + dc;
    let firstAlly = null;
    while (nr >= 0 && nr <= 7 && nc >= 0 && nc <= 7) {
      const sq = rcToSqName(nr, nc);
      const p = g.get(sq);
      if (p) {
        if (p.color === victimColor) {
          if (!firstAlly) firstAlly = { sq, type: p.type, color: p.color };
          else break;
        } else {
          if (firstAlly && (p.type === need || p.type === 'q')) {
            pinned.push({ ...firstAlly, pinnerSq: sq, pinnerType: p.type });
          }
          break;
        }
      }
      nr += dr;
      nc += dc;
    }
  }
  return pinned;
}

function getForkTargetsAfterMove(fenBefore, moveVerbose) {
  if (!fenBefore || !moveVerbose) return [];
  let g;
  try { g = new Chess(fenBefore); } catch (e) { return []; }
  const mv = g.move({ from: moveVerbose.from, to: moveVerbose.to, promotion: moveVerbose.promotion || 'q' });
  if (!mv) return [];
  const opp = mv.color === 'w' ? 'b' : 'w';
  const sqs = getPseudoAttacksFrom(g, mv.to, mv.color, mv.piece);
  const hits = [];
  for (const s of sqs) {
    const p = g.get(s);
    if (!p || p.color !== opp) continue;
    const isValuable = p.type === 'k' || PIECE_VAL[p.type] >= 3;
    const isFree = p.type !== 'k' && getAttackersOfSq(g, s, opp).length === 0;
    if (isValuable && (p.type === 'k' || PIECE_VAL[p.type] > PIECE_VAL[mv.piece] || isFree)) {
      hits.push({ sq: s, type: p.type });
    }
  }
  return hits;
}

function findHangingEnemyPieces(g, moverColor) {
  const opp = moverColor === 'w' ? 'b' : 'w';
  const hanging = [];
  const legalCaps = g.moves({ verbose: true }).filter(m => m.captured);
  for (const m of legalCaps) {
    const targetVal = PIECE_VAL[m.captured] || 0;
    const moverVal = PIECE_VAL[m.piece] || 0;
    const defenders = getAttackersOfSq(g, m.to, opp).length;
    if (defenders === 0 || targetVal > moverVal + 1) {
      hanging.push({ move: m, val: targetVal, undefended: defenders === 0 });
    }
  }
  hanging.sort((a, b) => b.val - a.val);
  return hanging;
}

function countQueens(g) {
  let w = 0, b = 0;
  const brd = g.board();
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = brd[r][c];
    if (p && p.type === 'q') { if (p.color === 'w') w++; else b++; }
  }
  return { w, b, total: w + b };
}

function isKingTrappedOnBackRank(g, victimColor) {
  const kSq = findKingSq(g, victimColor);
  if (!kSq) return false;
  const backRank = victimColor === 'w' ? '1' : '8';
  if (kSq[1] !== backRank) return false;
  const escapeRank = victimColor === 'w' ? '2' : '7';
  const { c } = sqToRC(kSq);
  let blocked = 0, checked = 0;
  for (const dc of [-1, 0, 1]) {
    const nc = c + dc;
    if (nc < 0 || nc > 7) continue;
    checked++;
    const sq = 'abcdefgh'[nc] + escapeRank;
    const p = g.get(sq);
    if (p && p.color === victimColor) blocked++;
  }
  return checked >= 2 && blocked === checked;
}

function makeInlineSpan(text, fx, cls = 'danger') {
  if (!fx) return `<strong>${escapeHtml(text)}</strong>`;
  const enc = encodeURIComponent(JSON.stringify(fx));
  return `<span class="coach-mate-inline ${cls}" data-coach-fx="${enc}">${escapeHtml(text)}</span>`;
}

function buildRefutationBreakdown(fenAfter, evalAfter, victimColor) {
  if (!fenAfter || !evalAfter || !evalAfter.lines || !evalAfter.lines[0]) return null;
  const line0 = evalAfter.lines[0];
  const pv = Array.isArray(line0.pv) ? line0.pv : [];
  if (!pv.length) return null;

  let g;
  try { g = new Chess(fenAfter); } catch (e) { return null; }
  const u0 = pv[0];
  const mv0 = g.move({ from: u0.slice(0, 2), to: u0.slice(2, 4), promotion: u0[4] || 'q' });
  if (!mv0) return null;

  const oppColor = mv0.color;
  const pinnedVictim = getPinnedPieces(g, victimColor);
  const attackedAfter0 = getPseudoAttacksFrom(g, mv0.to, oppColor, mv0.piece)
    .map(sq => ({ sq, p: g.get(sq) }))
    .filter(x => x.p && x.p.color === victimColor && PIECE_VAL[x.p.type] >= 3);

  const attackedQueen = attackedAfter0.find(x => x.p.type === 'q');
  const attackedPinned = attackedAfter0.find(x => pinnedVictim.some(pp => pp.sq === x.sq));

  let nextForkThreat = null;
  if (mv0.piece === 'n') {
    const tempFen = g.fen().split(' ');
    tempFen[1] = oppColor;
    tempFen[3] = '-';
    try {
      const gNull = new Chess(tempFen.join(' '));
      for (const km of gNull.moves({ square: mv0.to, verbose: true })) {
        const targets = getForkTargetsAfterMove(gNull.fen(), km);
        if (targets.length >= 2 && targets.some(t => t.type === 'k')) {
          nextForkThreat = { san: km.san, from: km.from, to: km.to, targets };
          break;
        }
      }
    } catch (e) {}
  }

  let pvCapturePinned = null;
  let pvBigCapture = null;
  const sim = new Chess(fenAfter);
  for (let i = 0; i < Math.min(6, pv.length); i++) {
    const u = pv[i];
    const m = sim.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
    if (!m) break;
    if (m.color === oppColor && m.captured && PIECE_VAL[m.captured] >= 3) {
      if (!pvBigCapture || PIECE_VAL[m.captured] > PIECE_VAL[pvBigCapture.captured]) {
        pvBigCapture = m;
      }
      if (pinnedVictim.some(pp => pp.sq === m.to)) {
        pvCapturePinned = m;
      }
    }
  }

  const parts = [];
  if (attackedQueen) parts.push(`atakuje z tempem hetmana na ${attackedQueen.sq}`);
  if (nextForkThreat) parts.push(`grozi widłami ${nextForkThreat.san}`);
  if (pvCapturePinned && pvCapturePinned.san !== mv0.san) {
    parts.push(`dobija związanego ${PIECE_GEN[pvCapturePinned.captured]} na ${pvCapturePinned.to} (${pvCapturePinned.san})`);
  } else if (attackedPinned) {
    parts.push(`dokłada nacisk na związanego ${PIECE_GEN[attackedPinned.p.type]} na ${attackedPinned.sq}`);
  } else if (pvBigCapture && pvBigCapture.san !== mv0.san) {
    parts.push(`po chwili zbiera ${PIECE_GEN[pvBigCapture.captured]} na ${pvBigCapture.to} (${pvBigCapture.san})`);
  }

  const arrows = [{ from: mv0.from, to: mv0.to, color: 'rgba(250, 65, 45, 0.92)', width: 19 }];
  const highlights = [{ sq: mv0.to, color: 'rgba(250, 65, 45, 0.34)' }];
  if (pvCapturePinned && pvCapturePinned.san !== mv0.san) {
    arrows.push({ from: pvCapturePinned.from, to: pvCapturePinned.to, color: 'rgba(246, 191, 52, 0.88)', width: 14 });
    highlights.push({ sq: pvCapturePinned.to, color: 'rgba(246, 191, 52, 0.35)' });
  } else if (nextForkThreat) {
    arrows.push({ from: nextForkThreat.from, to: nextForkThreat.to, color: 'rgba(246, 191, 52, 0.85)', width: 13 });
  }

  return { mv0, parts, attackedQueen, nextForkThreat, pvCapturePinned, pvBigCapture, fx: { arrows, highlights } };
}

function isCounterattackWinningMove(gBefore, gAfter, mv, mover, opp) {
  if (!gBefore || !gAfter || !mv) return { ok: false };
  const oppThreatenedOurs = [];
  const brd = gBefore.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = brd[r][c];
      if (!p || p.color !== mover || PIECE_VAL[p.type] < 3 || p.type === 'k') continue;
      const sq = rcToSqName(r, c);
      const atks = getAttackersOfSq(gBefore, sq, opp);
      if (atks.length > 0) {
        const defs = getAttackersOfSq(gBefore, sq, mover);
        const minAtkVal = Math.min(...atks.map(a => PIECE_VAL[a.type] || 9));
        if (defs.length === 0 || minAtkVal < PIECE_VAL[p.type]) {
          oppThreatenedOurs.push({ sq, type: p.type });
        }
      }
    }
  }

  let mateThreatMove = null;
  if (!gAfter.in_check()) {
    try {
      const parts = gAfter.fen().split(' ');
      parts[1] = mover;
      parts[3] = '-';
      const gNull = new Chess(parts.join(' '));
      mateThreatMove = gNull.moves({ verbose: true }).find(m => m.san && m.san.endsWith('#')) || null;
    } catch (e) {}
  }

  const attackedTargets = getPseudoAttacksFrom(gAfter, mv.to, mover, mv.piece)
    .map(sq => ({ sq, p: gAfter.get(sq) }))
    .filter(x => x.p && x.p.color === opp && (
      PIECE_VAL[x.p.type] >= 5 ||
      (PIECE_VAL[x.p.type] >= 3 && getAttackersOfSq(gAfter, x.sq, opp).length === 0)
    ))
    .sort((a, b) => PIECE_VAL[b.p.type] - PIECE_VAL[a.p.type]);

  const leftOtherAttacked = oppThreatenedOurs.some(o => o.sq !== mv.from);
  const bigTarget = attackedTargets[0] || null;
  const ok = Boolean((mateThreatMove && bigTarget) || (leftOtherAttacked && (mateThreatMove || bigTarget)));
  return { ok, mateThreatMove, bigTarget, threatenedCount: oppThreatenedOurs.length };
}

function detect30Situations(ctx) {
  if (!ctx || !ctx.moveObj || !ctx.fenBefore || !ctx.fenAfter) return null;
  let gBefore, gAfter;
  try {
    gBefore = new Chess(ctx.fenBefore);
    gAfter = new Chess(ctx.fenAfter);
  } catch (e) { return null; }

  const mv = ctx.moveObj;
  const mover = mv.color;
  const opp = mover === 'w' ? 'b' : 'w';
  const sign = mover === 'w' ? 1 : -1;

  const evB = ctx.evalBefore || { cp: 0, mate: null, lines: [] };
  const evA = ctx.evalAfter || { cp: 0, mate: null, lines: [] };
  const cpBefore = (evB.cp || 0) * sign;
  const cpAfter = (evA.cp || 0) * sign;
  const mateBefore = (evB.mate !== null && evB.mate !== undefined) ? evB.mate * sign : null;
  const mateAfter = (evA.mate !== null && evA.mate !== undefined) ? evA.mate * sign : null;
  const cpDrop = cpBefore - cpAfter;

  const line0B = evB.lines && evB.lines[0] ? evB.lines[0] : null;
  const bestUci = line0B ? line0B.uci : null;
  const secondLine = evB.lines && evB.lines[1] ? evB.lines[1] : null;
  const bestLineCp = line0B ? ((line0B.mate !== null && line0B.mate !== undefined) ? (line0B.mate * sign > 0 ? 1200 : -1200) : (line0B.cp || 0) * sign) : cpBefore;
  const secondCpForMover = secondLine ? ((secondLine.mate !== null && secondLine.mate !== undefined) ? (secondLine.mate * sign > 0 ? 1200 : -1200) : (secondLine.cp || 0) * sign) : null;
  const bestGap = secondCpForMover !== null ? Math.max(bestLineCp - secondCpForMover, cpAfter - secondCpForMover) : null;
  const secondAlreadyWinning = secondCpForMover !== null && secondCpForMover >= 340;
  const playedUci = mv.from + mv.to + (mv.promotion || '');
  const isPlayedBest = bestUci && playedUci === bestUci;

  let bestMove = null;
  if (bestUci && bestUci.length >= 4) {
    const simB = new Chess(ctx.fenBefore);
    bestMove = simB.move({ from: bestUci.slice(0, 2), to: bestUci.slice(2, 4), promotion: bestUci[4] || 'q' });
  }

  const refUci = evA.lines && evA.lines[0] ? evA.lines[0].uci : null;
  let refMove = null;
  if (refUci && refUci.length >= 4) {
    const simA = new Chess(ctx.fenAfter);
    refMove = simA.move({ from: refUci.slice(0, 2), to: refUci.slice(2, 4), promotion: refUci[4] || 'q' });
  }

  const matBefore = getMaterialBalanceCp(ctx.fenBefore) * sign;
  const matAfter = getMaterialBalanceCp(ctx.fenAfter) * sign;
  const queensAfter = countQueens(gAfter);
  const playedForkTargets = getForkTargetsAfterMove(ctx.fenBefore, mv);
  const bestForkTargets = bestMove ? getForkTargetsAfterMove(ctx.fenBefore, bestMove) : [];
  const hangingBefore = findHangingEnemyPieces(gBefore, mover);

  const bestSpan = bestMove ? makeInlineSpan(`${describeMoveNatural(ctx.fenBefore, bestUci, 'inf')} (${bestMove.san})`, buildMoveFx(bestMove, 'miss'), 'miss') : '';
  const bestWinSpan = bestMove ? makeInlineSpan(`${describeMoveNatural(ctx.fenBefore, bestUci, 'inf')} (${bestMove.san})`, buildMoveFx(bestMove, 'win'), 'win') : '';
  const refSpan = refMove ? makeInlineSpan(`${describeMoveNatural(ctx.fenAfter, refUci, 'inf')} (${refMove.san})`, buildMoveFx(refMove, 'danger'), 'danger') : '';

  if (!isPlayedBest && bestMove && (cpDrop >= 110 || (mateBefore !== null && mateBefore > 0 && !(mateAfter !== null && mateAfter > 0)))) {
    const bestWinsFreeQueen = bestMove.captured === 'q' && (
      getAttackersOfSq(gBefore, bestMove.to, opp).length === 0 || PIECE_VAL[bestMove.piece] < 9
    );
    if (bestWinsFreeQueen && mv.captured !== 'q' && (playedForkTargets.length >= 2 || (mv.captured && PIECE_VAL[mv.captured] < 9))) {
      return {
        id: 1,
        forceCls: 'miss',
        shortHtml: `Przeoczenie! Zamiast polować na mniejsze figury ruchem <strong>${escapeHtml(mv.san)}</strong>, mogłeś po prostu ${bestSpan}.`,
        deepText: `Przeciwnik podstawił hetmana na ${bestMove.to}. Choć ${mv.san} wygląda aktywnie, proste zbicie ${bestMove.san} od razu rozstrzygało partię (zamiast ${formatEval(evB.cp, evB.mate)} robi się ${formatEval(evA.cp, evA.mate)}).`
      };
    }

    if (mateBefore !== null && mateBefore > 0 && mateBefore <= 3 && isKingTrappedOnBackRank(gBefore, opp) && (bestMove.to[1] === '8' || bestMove.to[1] === '1') && (bestMove.piece === 'r' || bestMove.piece === 'q')) {
      return {
        id: 4,
        forceCls: 'miss',
        shortHtml: `Przeoczony mat na ostatniej linii! Król rywala nie miał okienka — można było ${bestSpan} i zamatować w ${mateBefore} ${pluralPL(mateBefore, 'ruchu', 'ruchach', 'ruchach')}.`,
        deepText: `Król przeciwnika był uwięziony za własnymi pionami na ostatniej linii. Ruch ${bestMove.san} forsował mata, natomiast po ${mv.san} ocena spada do ${formatEval(evA.cp, evA.mate)}.`
      };
    }

    if (bestMove.promotion && !mv.promotion && cpDrop >= 180) {
      return {
        id: 7,
        forceCls: 'miss',
        shortHtml: `Przeoczenie — zamiast tracić tempo ruchem <strong>${escapeHtml(mv.san)}</strong>, mogłeś bezpiecznie ${bestSpan}.`,
        deepText: `Promocja ${bestMove.san} dawała ogromną przewagę (${formatEval(evB.cp, evB.mate)}). Odkładanie wejścia pionem pozwoliło rywalowi wrócić do gry (${formatEval(evA.cp, evA.mate)}).`
      };
    }

    const bestFreeMinorOrMajor = hangingBefore.find(h => h.val >= 3 && h.move.from === bestMove.from && h.move.to === bestMove.to);
    if (mv.captured === 'p' && bestFreeMinorOrMajor) {
      return {
        id: 2,
        forceCls: 'miss',
        shortHtml: `Łakomstwo na piona! Zbiłeś piona (<strong>${escapeHtml(mv.san)}</strong>), a obok stała darmowa figura — wystarczyło ${bestSpan}.`,
        deepText: `Na polu ${bestMove.to} stał niebroniony ${PIECE_NOM[bestMove.captured]}. Zamiast zbijać piona, ruch ${bestMove.san} od razu wygrywał pełną figurę.`
      };
    }

    if (bestForkTargets.length >= 2 && bestForkTargets.some(t => t.type === 'k') && bestForkTargets.some(t => t.type === 'q' || t.type === 'r')) {
      const targetNames = bestForkTargets.map(t => `${PIECE_GEN[t.type]} (${t.sq})`).join(' i ');
      return {
        id: 3,
        forceCls: 'miss',
        shortHtml: `Przeoczone królewskie widełki! Można było ${bestSpan}, atakując jednocześnie ${targetNames}.`,
        deepText: `Zamiast ${mv.san}, widełki ${bestMove.san} dawały szacha i jednocześnie zdobywały ciężką figurę. Ocena spadła z ${formatEval(evB.cp, evB.mate)} na ${formatEval(evA.cp, evA.mate)}.`
      };
    }

    const prevOppMove = ctx.prevOppEntry ? ctx.prevOppEntry.moveObj : null;
    if (prevOppMove && prevOppMove.captured && mv.captured && mv.to === prevOppMove.to && bestMove.to !== prevOppMove.to && (bestMove.san.includes('+') || (bestMove.captured && PIECE_VAL[bestMove.captured] > PIECE_VAL[mv.captured]))) {
      return {
        id: 5,
        forceCls: 'miss',
        shortHtml: `Zbyt odruchowe odbicie! Zamiast od razu grać <strong>${escapeHtml(mv.san)}</strong>, lepiej było najpierw ${bestSpan}.`,
        deepText: `Nie trzeba było od razu odbijać na ${mv.to}. Wtrącenie ${bestMove.san} zaburzało obronę przeciwnika i dawało dużo lepszą pozycję (${formatEval(evB.cp, evB.mate)} zamiast ${formatEval(evA.cp, evA.mate)}).`
      };
    }

    if (bestMove.san.includes('+')) {
      const simBest = new Chess(ctx.fenBefore);
      simBest.move(bestMove);
      const oppKSq = findKingSq(simBest, opp);
      const directCheck = oppKSq && getPseudoAttacksFrom(simBest, bestMove.to, mover, bestMove.piece).includes(oppKSq);
      if (!directCheck && cpDrop >= 180) {
        return {
          id: 8,
          forceCls: 'miss',
          shortHtml: `Przeoczony szach z odsłony! Wystarczyło ${bestSpan}, aby otworzyć szacha na króla i zyskać materiał po drugiej stronie deski.`,
          deepText: `Odsunięcie bierki przez ${bestMove.san} uruchamiało zabójczy szach z odsłony (${formatEval(evB.cp, evB.mate)}). Po ${mv.san} przewaga mocno stopniała (${formatEval(evA.cp, evA.mate)}).`
        };
      }
    }

    if (bestMove.piece === 'p' && !bestMove.captured && cpDrop >= 220) {
      const simBest = new Chess(ctx.fenBefore);
      simBest.move(bestMove);
      const attackedOpp = getPseudoAttacksFrom(simBest, bestMove.to, mover, 'p')
        .map(sq => ({ sq, p: simBest.get(sq) }))
        .find(x => x.p && x.p.color === opp && PIECE_VAL[x.p.type] >= 3);
      if (attackedOpp) {
        const safeEscapes = simBest.moves({ square: attackedOpp.sq, verbose: true })
          .filter(em => getAttackersOfSq(simBest, em.to, mover).length === 0);
        if (safeEscapes.length === 0) {
          return {
            id: 6,
            forceCls: 'miss',
            shortHtml: `Przeoczona pułapka na figurę! Można było ${bestSpan} i całkowicie zamknąć ${PIECE_GEN[attackedOpp.p.type]} na ${attackedOpp.sq} bez pola ucieczki.`,
            deepText: `${PIECE_NOM[attackedOpp.p.type]} przeciwnika na ${attackedOpp.sq} nie miał gdzie uciec — zagranie ${bestMove.san} wygrywało całą figurę.`
          };
        }
      }
    }
  }

  if (!isPlayedBest && cpDrop >= 90) {
    if (mv.promotion && mv.promotion !== 'q' && bestMove && bestMove.promotion === 'q' && cpDrop >= 220) {
      return {
        id: 20,
        forceCls: 'blunder',
        shortHtml: `Błędna promocja! Promowanie na ${PIECE_GEN[mv.promotion]} (<strong>${escapeHtml(mv.san)}</strong>) oddaje wygraną — trzeba było ${bestWinSpan}.`,
        deepText: `Nie było powodu do słabszej promocji. Wejście na hetmana (${bestMove.san}) utrzymywało ocenę ${formatEval(evB.cp, evB.mate)}, a po ${mv.san} robi się ${formatEval(evA.cp, evA.mate)}.`
      };
    }

    if (mateAfter !== null && mateAfter < 0 && isKingTrappedOnBackRank(gAfter, mover) && refMove && (refMove.to[1] === '1' || refMove.to[1] === '8') && (refMove.piece === 'r' || refMove.piece === 'q')) {
      return {
        id: 22,
        forceCls: 'blunder',
        shortHtml: `Brak „okienka” dla króla! Zignorowałeś słabą ostatnią linię — rywal może teraz ${refSpan} z matem w ${Math.abs(mateAfter)}.${bestWinSpan ? ` Trzeba było ${bestWinSpan}.` : ''}`,
        deepText: `Twój król jest uwięziony za własnymi pionami na ostatniej linii. Po ${mv.san} przeciwnik ma forsownego mata od ${refMove.san}.`
      };
    }

    if (refMove && refMove.piece === 'n') {
      const refForks = getForkTargetsAfterMove(ctx.fenAfter, refMove);
      if (refForks.length >= 2 && cpDrop >= 180) {
        const tDesc = refForks.map(t => `${PIECE_GEN[t.type]} na ${t.sq}`).join(' oraz ');
        const forkFx = {
          arrows: [
            { from: refMove.from, to: refMove.to, color: 'rgba(250, 65, 45, 0.92)', width: 19 },
            ...refForks.slice(0, 2).map(t => ({ from: refMove.to, to: t.sq, color: 'rgba(246, 191, 52, 0.85)', width: 12 }))
          ],
          highlights: refForks.map(t => ({ sq: t.sq, color: 'rgba(250, 65, 45, 0.32)' }))
        };
        const fSpan = makeInlineSpan(`skoczkiem na ${refMove.to} (${refMove.san})`, forkFx, 'danger');
        return {
          id: 9,
          forceCls: cpDrop >= 220 ? 'blunder' : 'mistake',
          shortHtml: `Prosto pod widełki! Rywal może teraz zagrać ${fSpan}, atakując jednocześnie ${tDesc}.${bestWinSpan ? ` Lepiej było ${bestWinSpan}.` : ''}`,
          deepText: `Po ruchu ${mv.san} Twoje figury ustawiły się pod widełki skoczka ${refMove.san} (${tDesc}). Ocena spada z ${formatEval(evB.cp, evB.mate)} na ${formatEval(evA.cp, evA.mate)}.`
        };
      }
    }

    if (mv.captured && bestMove && bestMove.captured && mv.to === bestMove.to && PIECE_VAL[mv.piece] > PIECE_VAL[bestMove.piece] && cpDrop >= 160) {
      return {
        id: 14,
        forceCls: cpDrop >= 240 ? 'blunder' : 'mistake',
        shortHtml: `Zła kolejność bicia! Zbiłeś na ${mv.to} za drogą figurą (${PIECE_INS[mv.piece]}), zamiast ${bestWinSpan}.`,
        deepText: `Na polu ${mv.to} należało zbić ${PIECE_INS[bestMove.piece]} (${bestMove.san}), żeby zachować materiał. Bicie ${PIECE_INS[mv.piece]} kosztuje cenny materiał (${formatEval(evA.cp, evA.mate)}).`
      };
    }

    if (mv.captured === 'p' && PIECE_VAL[mv.piece] >= 3 && cpDrop >= 200) {
      const refDetails = buildRefutationBreakdown(ctx.fenAfter, evA, mover);
      const extra = refDetails && refDetails.parts.length ? ` — ${refDetails.parts.join(' i ')}` : '';
      return {
        id: 10,
        forceCls: 'blunder',
        shortHtml: `Zatruty pion! Ten pion na ${mv.to} był pułapką — rywal może teraz ${refSpan}${extra}.${bestWinSpan ? ` Bezpieczniej było ${bestWinSpan}.` : ''}`,
        deepText: `Zbicie piona na ${mv.to} było pułapką (ocena spada z ${formatEval(evB.cp, evB.mate)} na ${formatEval(evA.cp, evA.mate)}). Przeciwnik wykorzystuje odsłoniętą figurę ruchem ${refMove ? refMove.san : ''}${extra}.`
      };
    }

    if (refMove && refMove.captured && PIECE_VAL[refMove.captured] >= 3 && refMove.to !== mv.to && cpDrop >= 200) {
      const defendedBefore = getPseudoAttacksFrom(gBefore, mv.from, mover, mv.piece).includes(refMove.to);
      const defendedAfter = getPseudoAttacksFrom(gAfter, mv.to, mover, mv.piece).includes(refMove.to);
      if (defendedBefore && !defendedAfter) {
        return {
          id: 11,
          forceCls: 'blunder',
          shortHtml: `Porzuciłeś obrońcę! Odejście z ${mv.from} zostawiło ${PIECE_GEN[refMove.captured]} na ${refMove.to} bez opieki — rywal może teraz ${refSpan}.${bestWinSpan ? ` Lepiej było ${bestWinSpan}.` : ''}`,
          deepText: `Twoja figura z pola ${mv.from} pilnowała ${PIECE_GEN[refMove.captured]} na ${refMove.to}. Po ruchu ${mv.san} ten punkt spada za darmo przez ${refMove.san}.`
        };
      }
    }

    if (cpDrop >= 180) {
      const pinsBefore = getPinnedPieces(gBefore, mover);
      const pinsAfter = getPinnedPieces(gAfter, mover);
      const newPin = pinsAfter.find(p => !pinsBefore.some(pb => pb.sq === p.sq && pb.pinnerSq === p.pinnerSq));
      if (newPin) {
        const pinFx = {
          arrows: [{ from: newPin.pinnerSq, to: newPin.sq, color: 'rgba(250, 65, 45, 0.9)', width: 18 }],
          highlights: [{ sq: newPin.sq, color: 'rgba(250, 65, 45, 0.34)' }]
        };
        const pinSpan = makeInlineSpan(`związanie na ${newPin.sq}`, pinFx, 'danger');
        return {
          id: 12,
          forceCls: cpDrop >= 240 ? 'blunder' : 'mistake',
          shortHtml: `Wszedłeś prosto w ${pinSpan}! Twój ${PIECE_NOM[newPin.type]} stoi teraz na linii z królem naprzeciw ${PIECE_GEN[newPin.pinnerType]} rywala.${bestWinSpan ? ` Lepiej było ${bestWinSpan}.` : ''}`,
          deepText: `Ruch ${mv.san} ustawił ${PIECE_GEN[newPin.type]} na ${newPin.sq} w bezwzględnym związaniu do króla. Rywal może to bezlitośnie wykorzystać (${formatEval(evA.cp, evA.mate)}).`
        };
      }
    }

    if (mv.piece === 'p' && !mv.captured && cpDrop >= 160 && queensAfter.total >= 1) {
      const kSq = findKingSq(gAfter, mover);
      const kingOnKingside = kSq && (kSq[0] === 'g' || kSq[0] === 'h') && (kSq[1] === '1' || kSq[1] === '8');
      if (kingOnKingside && ['f', 'g', 'h'].includes(mv.from[0])) {
        return {
          id: 13,
          forceCls: cpDrop >= 250 ? 'blunder' : 'mistake',
          shortHtml: `Rozprułeś własną roszadę! Pchnięcie <strong>${escapeHtml(mv.san)}</strong> otwiera drogi do Twojego króla — rywal może teraz ${refSpan}.${bestWinSpan ? ` Bezpieczniej było ${bestWinSpan}.` : ''}`,
          deepText: `Piony przed roszadą to tarcza króla. Ruch ${mv.san} tworzy groźne dziury na skrzydle królewskim (ocena zmienia się z ${formatEval(evB.cp, evB.mate)} na ${formatEval(evA.cp, evA.mate)}).`
        };
      }
    }

    const prevOpp = ctx.prevOppEntry ? ctx.prevOppEntry.moveObj : null;
    if (prevOpp && prevOpp.captured && mv.captured && mv.to === prevOpp.to && cpDrop >= 210 && bestMove && bestMove.to !== mv.to) {
      return {
        id: 15,
        forceCls: 'blunder',
        shortHtml: `Ślepy rewanż! Odruchowe odbicie <strong>${escapeHtml(mv.san)}</strong> wpędza Cię w kłopoty, bo rywal może teraz ${refSpan} — zamiast odbijać, lepiej było ${bestWinSpan}.`,
        deepText: `Po zbiciu rywala odbicie ${mv.san} było nieopłacalne (ocena spada do ${formatEval(evA.cp, evA.mate)}). Zamiast tego trzeba było zagrać ${bestMove.san}.`
      };
    }

    if (bestMove && (bestMove.san === 'O-O' || bestMove.san === 'O-O-O') && mv.piece !== 'k' && cpDrop >= 140) {
      return {
        id: 16,
        forceCls: cpDrop >= 260 ? 'blunder' : 'mistake',
        shortHtml: `Zignorowałeś roszadę! Król został w niepewnym centrum, więc rywal może teraz ${refSpan} — trzeba było ${bestWinSpan}.`,
        deepText: `Kiedy centrum się otwiera, bezpieczeństwo króla to priorytet. Roszada (${bestMove.san}) utrzymywała ${formatEval(evB.cp, evB.mate)}, a po ${mv.san} robi się ${formatEval(evA.cp, evA.mate)}.`
      };
    }

    if (mv.piece === 'q' && mv.captured === 'q' && matBefore <= -250 && cpDrop >= 90) {
      return {
        id: 17,
        forceCls: cpDrop >= 170 ? 'mistake' : 'inaccuracy',
        shortHtml: `Wymiana hetmanów w przegranej pozycji! Przy stracie materiału hetman to Twoja jedyna szansa na kontrę i wiecznego szacha — lepiej było ${bestWinSpan}.`,
        deepText: `Gdy przegrywasz materiałem, wymiana hetmanów ułatwia rywalowi spokojną realizację przewagi. Zamiast ${mv.san} warto było komplikować grę ruchem ${bestMove ? bestMove.san : ''}.`
      };
    }

    if (matBefore >= 300 && bestMove && bestMove.piece === 'q' && bestMove.captured === 'q' && mv.captured !== 'q' && cpDrop >= 150) {
      return {
        id: 18,
        forceCls: cpDrop >= 260 ? 'blunder' : 'mistake',
        shortHtml: `Odmówiłeś prostego zamknięcia meczu! Przy dużej przewadze mogłeś ${bestWinSpan} i zabrać rywalowi kontratak.`,
        deepText: `Zamiast upraszczać wygraną pozycję przez ${bestMove.san}, zostawiłeś hetmany na szachownicy i wpuściłeś kontrę rywala (${formatEval(evA.cp, evA.mate)}).`
      };
    }

    if (queensAfter.total === 0 && mv.piece === 'k' && cpDrop >= 220 && refMove && refMove.piece === 'p') {
      const fromDist = Math.max(Math.abs(sqToRC(mv.from).r - sqToRC(refMove.from).r), Math.abs(sqToRC(mv.from).c - sqToRC(refMove.from).c));
      const toDist = Math.max(Math.abs(sqToRC(mv.to).r - sqToRC(refMove.from).r), Math.abs(sqToRC(mv.to).c - sqToRC(refMove.from).c));
      if (toDist > fromDist) {
        return {
          id: 19,
          forceCls: 'blunder',
          shortHtml: `Król wyszedł poza kwadrat piona! Odejście <strong>${escapeHtml(mv.san)}</strong> sprawia, że rywal może teraz ${refSpan} i już go nie dogonisz.${bestWinSpan ? ` Trzeba było ${bestWinSpan}.` : ''}`,
          deepText: `W końcówce liczy się każde tempo króla. Po ${mv.san} pion przeciwnika rusza przez ${refMove.san} i zmierza prosto po hetmana.`
        };
      }
    }

    if (queensAfter.total === 0 && mv.piece === 'k' && bestMove && bestMove.piece === 'k' && cpDrop >= 95 && cpDrop < 220) {
      const centerDist = (sq) => {
        const { r, c } = sqToRC(sq);
        return Math.abs(r - 3.5) + Math.abs(c - 3.5);
      };
      if (centerDist(mv.to) > centerDist(bestMove.to) + 0.6) {
        return {
          id: 21,
          forceCls: cpDrop >= 155 ? 'mistake' : 'inaccuracy',
          shortHtml: `Zbyt pasywny król w końcówce! Bez hetmanów król musi walczyć w centrum — zamiast chować go na ${mv.to}, lepiej było ${bestWinSpan}.`,
          deepText: `W końcówce król staje się silną figurą bojową. Aktywne wejście ${bestMove.san} trzymało ocenę ${formatEval(evB.cp, evB.mate)}, natomiast ${mv.san} oddaje inicjatywę (${formatEval(evA.cp, evA.mate)}).`
        };
      }
    }
  }

  if (isPlayedBest || cpDrop <= 25) {
    const prevOpp = ctx.prevOppEntry ? ctx.prevOppEntry.moveObj : null;
    if (prevOpp && prevOpp.captured && mv.to !== prevOpp.to && (mv.san.includes('+') || playedForkTargets.length >= 2) && cpAfter >= cpBefore - 20 && cpAfter >= 120) {
      return {
        id: 23,
        forceCls: (bestGap !== null && bestGap >= 150 && !secondAlreadyWinning) ? 'great' : null,
        shortHtml: `Świetny ruch wtrącony (zwischenzug)! Zamiast odruchowo odbijać na ${prevOpp.to}, najpierw wtrącasz <strong>${escapeHtml(mv.san)}</strong> i przejmujesz pełną kontrolę.`,
        deepText: `Większość graczy automatycznie odbiłaby figurę na ${prevOpp.to}. Wtrącenie ${mv.san} zmusza rywala do obrony i zostawia Cię z wyraźną przewagą (${formatEval(evA.cp, evA.mate)}).`
      };
    }

    const castlingSquares = mover === 'w' ? ['f7', 'g7', 'h7', 'h6'] : ['f2', 'g2', 'h2', 'h3'];
    if (mv.captured === 'p' && castlingSquares.includes(mv.to) && PIECE_VAL[mv.piece] >= 3 && getAttackersOfSq(gAfter, mv.to, opp).length > 0 && cpAfter >= 150 && !secondAlreadyWinning) {
      return {
        id: 24,
        forceCls: (ctx.cls === 'brilliant') ? 'brilliant' : ((bestGap !== null && bestGap >= 160) ? 'great' : null),
        shortHtml: `Potężne poświęcenie w roszadę! Ruch <strong>${escapeHtml(mv.san)}</strong> rozrywa osłonę króla rywala i uruchamia wygrywający atak (${formatEval(evA.cp, evA.mate)}).`,
        deepText: `Choć oddajesz materiał na ${mv.to}, obrona króla przeciwnika całkowicie się sypie. Po dokładnej kontynuacji zyskujesz miażdżącą inicjatywę.`
      };
    }

    if (matAfter <= -300 && mv.san.includes('+') && Math.abs(cpAfter) <= 65 && (secondCpForMover !== null && secondCpForMover <= -220)) {
      return {
        id: 27,
        forceCls: 'great',
        shortHtml: `Ratunek wiecznym szachem! Mimo dużej straty materiału ruch <strong>${escapeHtml(mv.san)}</strong> łapie króla rywala i wyciąga remis.`,
        deepText: `Każdy inny ruch przegrywał ze względu na brak materiału, ale dokładny szach ${mv.san} utrzymuje równowagę (${formatEval(evA.cp, evA.mate)}).`
      };
    }

    if (ctx.sac && cpAfter >= 150 && !secondAlreadyWinning && mv.captured !== 'q' && (bestGap !== null && bestGap >= 160)) {
      return {
        id: 29,
        forceCls: ctx.cls === 'brilliant' ? 'brilliant' : 'great',
        shortHtml: `Poświęcenie na odciągnięcie obrońcy! Ruch <strong>${escapeHtml(mv.san)}</strong> przeciąża obronę przeciwnika — przyjęcie ofiary przegrywa od razu.`,
        deepText: `Bierka na ${mv.to} może zostać zbita, ale wtedy kluczowy obrońca rywala schodzi z posterunku i pozycja się załamuje (${formatEval(evA.cp, evA.mate)}).`
      };
    }

    const counterInfo = (!mv.captured && PIECE_VAL[mv.piece] >= 3)
      ? isCounterattackWinningMove(gBefore, gAfter, mv, mover, opp)
      : { ok: false };
    if (counterInfo.ok && cpAfter >= 140 && !secondAlreadyWinning && (bestGap === null || bestGap >= 130)) {
      const mText = counterInfo.mateThreatMove ? `grozi matem w 1 (${counterInfo.mateThreatMove.san})` : '';
      const tText = counterInfo.bigTarget ? `atakuje ${PIECE_GEN[counterInfo.bigTarget.p.type]} na ${counterInfo.bigTarget.sq}` : '';
      const combo = (mText && tText) ? `${mText} i jednocześnie ${tText}` : (mText || tText);
      return {
        id: 26,
        forceCls: 'great',
        shortHtml: `Wspaniały kontratak! Zamiast pasywnie uciekać, ruch <strong>${escapeHtml(mv.san)}</strong> ${combo} — po obronie rywala zgarniasz materiał (${formatEval(evA.cp, evA.mate)}).`,
        deepText: `To jedyna droga do wygranej w tej pozycji. Ruch ${mv.san} ignoruje zaczepkę rywala i tworzy podwójną groźbę (${combo}), zdobywając decydującą przewagę.`
      };
    }

    if (!mv.captured && !mv.san.includes('+') && !mv.promotion && ((mateAfter !== null && mateAfter > 0) || cpAfter >= 220) && !secondAlreadyWinning && bestGap !== null && bestGap >= 180) {
      return {
        id: 28,
        forceCls: 'great',
        shortHtml: `Zabójczy cichy ruch! <strong>${escapeHtml(mv.san)}</strong> bez szacha i bez bicia odcina rywalowi wszystkie sensowne obrony (${formatEval(evA.cp, evA.mate)}).`,
        deepText: `Ciche ruchy są najtrudniejsze do znalezienia. Ruch ${mv.san} przygotowuje nieuniknioną groźbę, a każda inna kontynuacja wypuszczała przewagę.`
      };
    }

    if (bestGap !== null && bestGap >= 200 && cpAfter >= -60 && cpAfter <= 160 && secondCpForMover <= -180) {
      return {
        id: 25,
        forceCls: 'great',
        shortHtml: `Zimna krew — jedyny ruch ratujący pozycję! Po <strong>${escapeHtml(mv.san)}</strong> wszystko się trzyma, podczas gdy każda inna opcja od razu przegrywała.`,
        deepText: `To była krytyczna chwila partii. Jedynie ${mv.san} utrzymywało ocenę ${formatEval(evA.cp, evA.mate)} — drugi najlepszy ruch spadał do ${formatEval(secondLine.cp, secondLine.mate)}.`
      };
    }

    if (playedForkTargets.length >= 2 && cpAfter >= -40 && !secondAlreadyWinning && bestGap !== null && bestGap >= 150) {
      const targetNames = playedForkTargets.slice(0, 2).map(t => `${PIECE_GEN[t.type]} (${t.sq})`).join(' i ');
      return {
        id: 31,
        forceCls: 'great',
        shortHtml: `Świetne widełki! Ruch <strong>${escapeHtml(mv.san)}</strong> atakuje jednocześnie ${targetNames} i jako jedyny daje realny zysk (${formatEval(evA.cp, evA.mate)}).`,
        deepText: `Znalazłeś jedyną taktykę w pozycji — widełki ${mv.san} na ${targetNames}. Drugi najlepszy ruch był znacznie słabszy (${formatEval(secondLine.cp, secondLine.mate)}).`
      };
    }

    if (mv.piece === 'q' && mv.captured === 'q' && matBefore >= 280 && cpAfter >= 260) {
      return {
        id: 30,
        forceCls: null,
        shortHtml: `Dojrzałe uproszczenie! Przy przewadze materiału wymiana hetmanów (<strong>${escapeHtml(mv.san)}</strong>) gasi ostatnie szanse rywala na kontratak.`,
        deepText: `Książkowa technika realizacji przewagi — bez hetmanów na szachownicy łatwo doprowadzisz wygraną końcówkę do końca (${formatEval(evA.cp, evA.mate)}).`
      };
    }
  }

  return null;
}
function describeConcreteGoal(fen, mv) {
  if (!fen || !mv) return '';
  let gBefore, gAfter;
  try {
    gBefore = new Chess(fen);
    gAfter = new Chess(fen);
    gAfter.move({ from: mv.from, to: mv.to, promotion: mv.promotion || 'q' });
  } catch (e) { return ''; }

  const mover = mv.color;
  const opp = mover === 'w' ? 'b' : 'w';
  const backRank = mover === 'w' ? '1' : '8';
  const centerSqs = ['d4', 'e4', 'd5', 'e5'];
  const extCenter = ['c4', 'f4', 'c5', 'f5', 'c3', 'd3', 'e3', 'f3', 'c6', 'd6', 'e6', 'f6'];

  if (mv.san && mv.san.endsWith('#')) return 'daje natychmiastowego mata';
  if (mv.san === 'O-O' || mv.san === 'O-O-O') return 'chowa króla w roszadzie i uruchamia wieżę';
  if (mv.promotion) return `promuje piona na ${PIECE_GEN[mv.promotion]}`;

  const forks = getForkTargetsAfterMove(fen, mv);
  if (forks.length >= 2) {
    const names = forks.slice(0, 2).map(t => `${PIECE_GEN[t.type]} (${t.sq})`).join(' i ');
    return `tworzy podwójny atak na ${names}`;
  }

  if (mv.captured) {
    const defs = getAttackersOfSq(gBefore, mv.to, opp).length;
    if (defs === 0) return `zbiera niebronionego ${PIECE_GEN[mv.captured]} na ${mv.to}`;
    if (PIECE_VAL[mv.captured] > PIECE_VAL[mv.piece]) return `wygrywa materiał, bijąc ${PIECE_GEN[mv.captured]} na ${mv.to}`;
    return `zbija ${PIECE_GEN[mv.captured]} na ${mv.to} i upraszcza walkę o pole`;
  }

  if (mv.san && mv.san.includes('+')) return `daje szacha z ${mv.to}, przejmując inicjatywę`;

  const oppPinsBefore = getPinnedPieces(gBefore, opp);
  const oppPinsAfter = getPinnedPieces(gAfter, opp);
  const newPin = oppPinsAfter.find(p => !oppPinsBefore.some(pb => pb.sq === p.sq && pb.pinnerSq === p.pinnerSq));
  if (newPin) return `wiąże ${PIECE_GEN[newPin.type]} przeciwnika na ${newPin.sq} do króla`;

  const attackedOpp = getPseudoAttacksFrom(gAfter, mv.to, mover, mv.piece)
    .map(sq => ({ sq, p: gAfter.get(sq) }))
    .filter(x => x.p && x.p.color === opp && PIECE_VAL[x.p.type] >= 3)
    .sort((a, b) => PIECE_VAL[b.p.type] - PIECE_VAL[a.p.type]);
  if (attackedOpp.length) {
    const top = attackedOpp[0];
    if (PIECE_VAL[top.p.type] > PIECE_VAL[mv.piece] || getAttackersOfSq(gAfter, top.sq, opp).length === 0) {
      return `atakuje ${PIECE_GEN[top.p.type]} na ${top.sq} z tempem`;
    }
  }

  const savedOwn = getAttackersOfSq(gBefore, mv.from, opp).length > 0 && getAttackersOfSq(gAfter, mv.to, opp).length === 0;
  if (savedOwn && PIECE_VAL[mv.piece] >= 3) return `ewakuuje zagrożonego ${PIECE_GEN[mv.piece]} na bezpieczne pole ${mv.to}`;

  if ((mv.piece === 'n' || mv.piece === 'b') && mv.from[1] === backRank) {
    return `rozwija ${PIECE_GEN[mv.piece]} na aktywne pole ${mv.to}`;
  }
  if (mv.piece === 'p' && centerSqs.includes(mv.to)) {
    return `zajmuje kluczowe centrum polem ${mv.to}`;
  }
  if (mv.piece === 'r') {
    const file = mv.to[0];
    let ownPawnsOnFile = 0;
    for (let rk = 1; rk <= 8; rk++) {
      const p = gAfter.get(file + rk);
      if (p && p.type === 'p' && p.color === mover) ownPawnsOnFile++;
    }
    if (ownPawnsOnFile === 0) return `ustawia wieżę na otwartej kolumnie ${file}`;
  }
  if (mv.piece === 'p' && ['2', '3', '6', '7'].includes(mv.to[1])) {
    return `pcha piona na ${mv.to} i zdobywa przestrzeń`;
  }
  if (extCenter.includes(mv.to)) {
    return `poprawia ustawienie ${PIECE_GEN[mv.piece]} i wzmacnia kontrolę centrum (${mv.to})`;
  }
  return `poprawia aktywność ${PIECE_GEN[mv.piece]} na ${mv.to}`;
}

function buildVisualExplanationPack(entry) {
  if (!entry || !entry.moveObj || !entry.fenBefore || !entry.fenAfter) return null;
  const mv = entry.moveObj;
  const mover = mv.color;
  const evB = entry.evalBefore || { cp: 0, mate: null, lines: [] };
  const evA = entry.evalAfter || { cp: 0, mate: null, lines: [] };

  const bestUci = evB.lines?.[0]?.uci || null;
  const refUci = evA.lines?.[0]?.uci || null;
  let bestMove = null;
  let refMove = null;

  if (bestUci && bestUci.length >= 4) {
    try {
      const gB = new Chess(entry.fenBefore);
      bestMove = gB.move({ from: bestUci.slice(0, 2), to: bestUci.slice(2, 4), promotion: bestUci[4] || 'q' });
    } catch (e) {}
  }
  if (refUci && refUci.length >= 4) {
    try {
      const gA = new Chess(entry.fenAfter);
      refMove = gA.move({ from: refUci.slice(0, 2), to: refUci.slice(2, 4), promotion: refUci[4] || 'q' });
    } catch (e) {}
  }

  const arrows = [];
  const highlights = [];

  if (entry.cls === 'inaccuracy' || entry.cls === 'mistake' || entry.cls === 'blunder') {
    const rb = buildRefutationBreakdown(entry.fenAfter, evA, mover);
    const isInacc = entry.cls === 'inaccuracy';
    const refCol = isInacc ? 'rgba(246, 191, 52, 0.88)' : 'rgba(250, 65, 45, 0.9)';
    const hlCol = isInacc ? 'rgba(246, 191, 52, 0.28)' : 'rgba(250, 65, 45, 0.3)';
    if (rb && rb.mv0) {
      arrows.push({ from: rb.mv0.from, to: rb.mv0.to, color: refCol, width: 17 });
      highlights.push({ sq: rb.mv0.to, color: hlCol });
      if (rb.fx && rb.fx.arrows.length > 1) arrows.push(rb.fx.arrows[1]);
    } else if (refMove) {
      arrows.push({ from: refMove.from, to: refMove.to, color: refCol, width: 17 });
      highlights.push({ sq: refMove.to, color: hlCol });
    }
    if (bestMove && bestMove.san !== mv.san) {
      arrows.push({ from: bestMove.from, to: bestMove.to, color: 'rgba(129, 182, 76, 0.88)', width: 16 });
    }
  } else if (entry.cls === 'miss') {
    if (bestMove && bestMove.san !== mv.san) {
      arrows.push({ from: bestMove.from, to: bestMove.to, color: 'rgba(92, 155, 209, 0.92)', width: 19 });
      highlights.push({ sq: bestMove.to, color: 'rgba(92, 155, 209, 0.32)' });
      const forks = getForkTargetsAfterMove(entry.fenBefore, bestMove);
      if (forks.length >= 2) {
        forks.slice(0, 2).forEach(t => {
          arrows.push({ from: bestMove.to, to: t.sq, color: 'rgba(246, 191, 52, 0.82)', width: 12 });
          highlights.push({ sq: t.sq, color: 'rgba(246, 191, 52, 0.26)' });
        });
      }
    }
  } else if (entry.cls === 'brilliant' || entry.cls === 'great') {
    const forks = getForkTargetsAfterMove(entry.fenBefore, mv);
    if (forks.length >= 2) {
      forks.slice(0, 2).forEach(t => {
        arrows.push({ from: mv.to, to: t.sq, color: 'rgba(27, 172, 166, 0.86)', width: 13 });
        highlights.push({ sq: t.sq, color: 'rgba(27, 172, 166, 0.26)' });
      });
    }
  }

  let detailedShort = null;
  let detailedDeep = null;

  if (entry.cls === 'inaccuracy' && bestMove && bestMove.san !== mv.san) {
    const bestGoal = describeConcreteGoal(entry.fenBefore, bestMove);
    const refGoal = refMove ? describeConcreteGoal(entry.fenAfter, refMove) : '';
    const bestSpan = makeInlineSpan(`${describeMoveNatural(entry.fenBefore, bestUci, 'inf')} (${bestMove.san})`, buildMoveFx(bestMove, 'win'), 'win');
    const refSpan = refMove ? makeInlineSpan(`${refMove.san}`, buildMoveFx(refMove, 'warn'), 'warn') : '';

    const playedBackRank = mover === 'w' ? '1' : '8';
    let whyPlayedWeak = '';
    if (refMove && refGoal) {
      whyPlayedWeak = `pozwala rywalowi na ${refSpan}, co ${refGoal}`;
    } else if (entry.ply <= 16 && (mv.piece === 'n' || mv.piece === 'b') && mv.from[1] !== playedBackRank && !mv.captured) {
      whyPlayedWeak = `traci tempo na ponowny ruch tą samą figurą w debiucie`;
    } else {
      whyPlayedWeak = `jest nieco zbyt pasywne i oddaje część inicjatywy`;
    }

    detailedShort = `Niedokładność — <strong>${escapeHtml(mv.san)}</strong> ${whyPlayedWeak}. Lepiej było ${bestSpan} — ten ruch ${bestGoal}.`;
    detailedDeep = `Po ${mv.san} ocena zmienia się z ${formatEval(evB.cp, evB.mate)} na ${formatEval(evA.cp, evA.mate)}. Lepszy plan to ${bestMove.san} (${bestGoal})${refMove ? `, zamiast wpuszczać odpowiedź rywala ${refMove.san} (${refGoal})` : ''}.`;
  }

  return { arrows, highlights, detailedShort, detailedDeep };
}
return { buildRefutationBreakdown, detect30Situations, makeInlineSpan, buildVisualExplanationPack };
})();
const { buildRefutationBreakdown, detect30Situations, makeInlineSpan, buildVisualExplanationPack } = Tactics30;


function summarizePvConsequence(fenStart, evalObj, beneficiaryColor) {
  if (!fenStart || !evalObj) return null;
  const lines = Array.isArray(evalObj.lines) ? evalObj.lines : [];
  const line0 = lines[0];
  if (!line0 || !Array.isArray(line0.pv) || !line0.pv.length) return null;

  const sign = beneficiaryColor === 'w' ? 1 : -1;
  const matStart = getMaterialBalanceCp(fenStart) * sign;
  const g = new Chess(fenStart);
  let checksByBen = 0;
  let kingMovesByVictim = 0;
  let promoted = false;
  let firstMove = null;
  let gainAtEnd = 0;
  const sanSeq = [];

  for (let i = 0; i < Math.min(8, line0.pv.length); i++) {
    const u = line0.pv[i];
    if (!u || u.length < 4) break;
    const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
    if (!mv) break;
    if (i === 0) firstMove = mv;
    sanSeq.push(mv.san);
    if (mv.color === beneficiaryColor) {
      if (g.in_check()) checksByBen++;
      if (mv.promotion) promoted = true;
    } else if (mv.piece === 'k') {
      kingMovesByVictim++;
    }
    const curGain = getMaterialBalanceCp(g.fen()) * sign - matStart;
    if (i % 2 === 1 || i === Math.min(8, line0.pv.length) - 1) gainAtEnd = curGain;
    if (g.in_checkmate()) break;
  }

  const evalCpForBen = (evalObj.cp || 0) * sign;
  const evalMateForBen = (evalObj.mate !== null && evalObj.mate !== undefined) ? evalObj.mate * sign : null;
  const hasPassedPawnPush = sanSeq.some((s, idx) => idx % 2 === 0 && /^[a-h][27]/.test(s));
  const isImmediateMate1 = Boolean(firstMove && firstMove.san && firstMove.san.endsWith('#'));

  let reason = '';
  if (isImmediateMate1) {
    reason = '';
  } else if (evalMateForBen !== null && evalMateForBen > 0) {
    reason = `co prowadzi do forsownego mata w ${evalMateForBen} ${pluralPL(evalMateForBen, 'ruchu', 'ruchach', 'ruchach')}`;
  } else if (promoted) {
    reason = 'z groźną promocją piona do hetmana';
  } else if (gainAtEnd >= 750) {
    reason = 'co po wymianach wygrywa hetmana';
  } else if (gainAtEnd >= 450) {
    reason = 'co po wymianach daje co najmniej wieżę przewagi';
  } else if (gainAtEnd >= 270) {
    reason = 'co po wymianach wygrywa czystą figurę';
  } else if (gainAtEnd >= 170) {
    reason = 'co daje przewagę jakości lub dwóch pionów';
  } else if (checksByBen >= 2 || (checksByBen >= 1 && kingMovesByVictim >= 1 && evalCpForBen >= 200)) {
    reason = `uruchamiając bardzo groźny atak na odsłoniętego króla (${formatEval(evalObj.cp, evalObj.mate)})`;
  } else if (evalCpForBen >= 240) {
    if (firstMove && firstMove.piece === 'q' && (firstMove.to[0] === 'h' || firstMove.to[0] === 'g' || firstMove.to[0] === 'f')) {
      reason = `włączając hetmana do bardzo groźnego ataku na króla i rozbijając obronę (${formatEval(evalObj.cp, evalObj.mate)})`;
    } else if (firstMove && firstMove.piece === 'k') {
      reason = `wyprowadzając króla spod szachów na bezpieczne pole i utrzymując wygraną pozycję (${formatEval(evalObj.cp, evalObj.mate)})`;
    } else if (hasPassedPawnPush) {
      reason = `wzmacniając groźnego wolnego piona i miażdżącą przewagę (${formatEval(evalObj.cp, evalObj.mate)})`;
    } else if (gainAtEnd >= 80) {
      reason = `co nie tylko wygrywa piona, ale przede wszystkim daje miażdżący atak i kontrolę pozycji (${formatEval(evalObj.cp, evalObj.mate)})`;
    } else {
      reason = `dając miażdżącą przewagę pozycyjną i pełną inicjatywę (${formatEval(evalObj.cp, evalObj.mate)})`;
    }
  } else if (gainAtEnd >= 80) {
    reason = 'co po wymianach daje czystego piona przewagi';
  } else if (checksByBen >= 1) {
    reason = 'przejmując inicjatywę serią nieprzyjemnych szachów';
  } else {
    reason = `przejmując aktywność i wyraźną przewagę (${formatEval(evalObj.cp, evalObj.mate)})`;
  }

  return { firstMove, reason, isImmediateMate1, gainAtEnd, evalCpForBen, evalMateForBen, checksByBen };
}

function postProcessClassification(res, ctx) {
  if (!res || !ctx || !ctx.moveObj) return res;
  const mover = ctx.moveObj.color;
  const sign = mover === 'w' ? 1 : -1;
  const evB = ctx.evalBefore || { cp: 0, mate: null, lines: [] };
  const evA = ctx.evalAfter || { cp: 0, mate: null, lines: [] };

  const cpBefore = (evB.cp || 0) * sign;
  const cpAfter = (typeof evA.cp === 'number') ? evA.cp * sign : cpBefore;
  const mateBefore = (evB.mate !== null && evB.mate !== undefined) ? evB.mate * sign : null;
  const mateAfter = (evA.mate !== null && evA.mate !== undefined) ? evA.mate * sign : null;

  const wpWhiteBefore = winProbFromCp(evB.cp || 0, evB.mate, 1400);
  const wpWhiteAfter = winProbFromCp(evA.cp || 0, evA.mate, 1400);
  const moverWpBefore = mover === 'w' ? wpWhiteBefore : (100 - wpWhiteBefore);
  const moverWpAfter = mover === 'w' ? wpWhiteAfter : (100 - wpWhiteAfter);
  const wpDrop = Math.max(0, moverWpBefore - moverWpAfter);
  const realDropCp = cpBefore - cpAfter;

  const secondLineB = Array.isArray(evB.lines) && evB.lines[1] ? evB.lines[1] : null;
  const secondCpB = secondLineB
    ? ((secondLineB.mate !== null && secondLineB.mate !== undefined) ? (secondLineB.mate * sign > 0 ? 1200 : -1200) : (secondLineB.cp || 0) * sign)
    : null;
  const alreadyClearlyWinning = (secondCpB !== null)
    ? (secondCpB >= 360)
    : ((mateBefore !== null && mateBefore > 0) || cpBefore >= 400 || moverWpBefore >= 82);
  const alreadyDeadLost = (mateBefore !== null && mateBefore < 0) || cpBefore <= -450 || moverWpBefore <= 12;
  const stillClearlyWinning = (mateAfter !== null && mateAfter > 0) || cpAfter >= 420 || moverWpAfter >= 88;

  if (res.cls === 'brilliant' && alreadyClearlyWinning) {
    res.cls = 'best';
  }

  let gAfter = null;
  try { gAfter = new Chess(ctx.fenAfter); } catch (e) {}
  const isStalemate = Boolean(res.causedStalemate || (gAfter && gAfter.in_stalemate()));
  const isRepDraw = Boolean(ctx.isRepetitionDraw || (gAfter && gAfter.in_threefold_repetition()));
  const wasWinningEnough = (mateBefore !== null && mateBefore > 0) || cpBefore >= 220 || moverWpBefore >= 72;

  if (wasWinningEnough && isStalemate) {
    res.cls = 'blunder';
    res.causedStalemate = true;
    res.drawBlunderType = 'stalemate';
  } else if (wasWinningEnough && isRepDraw) {
    res.cls = 'blunder';
    res.causedRepetitionDraw = true;
    res.drawBlunderType = 'repetition';
  }

  const newlyAllowedMate = (mateAfter !== null && mateAfter < 0) && !alreadyDeadLost;
  const missedMate = (mateBefore !== null && mateBefore > 0) && !(mateAfter !== null && mateAfter > 0) && cpAfter < 450;

  const playedUci = ctx.moveObj.from + ctx.moveObj.to + (ctx.moveObj.promotion || '');
  const beforeLines = Array.isArray(evB.lines) ? evB.lines : [];
  const line0 = beforeLines[0] || null;
  const matchedLine = beforeLines.find(ln => ln && ln.uci === playedUci) || null;
  const matchedDiffCp = (line0 && matchedLine && typeof line0.cp === 'number' && typeof matchedLine.cp === 'number')
    ? Math.max(0, (line0.cp - matchedLine.cp) * sign)
    : null;
  const matchedKeepsMate = Boolean(
    matchedLine && mateBefore !== null && mateBefore > 0 &&
    matchedLine.mate !== null && matchedLine.mate !== undefined &&
    (matchedLine.mate * sign) > 0
  );

  if (res.cls === 'inaccuracy' || res.cls === 'good' || res.cls === 'excellent') {
    if (line0 && playedUci === line0.uci) {
      res.cls = 'best';
    } else if (!newlyAllowedMate && !missedMate && (matchedKeepsMate || (matchedDiffCp !== null && matchedDiffCp <= 18))) {
      res.cls = 'best';
    } else if (res.cls === 'inaccuracy' && !newlyAllowedMate && !missedMate) {
      if (realDropCp <= 18) res.cls = 'best';
      else if (realDropCp <= 40 || (matchedDiffCp !== null && matchedDiffCp <= 40)) res.cls = 'excellent';
      else if (cpBefore >= 480 && cpAfter >= 420) res.cls = 'good';
    }
  }

  if ((res.cls === 'blunder' || res.cls === 'mistake') && !res.drawBlunderType && !newlyAllowedMate && !missedMate && realDropCp < 140 && cpAfter > -190) {
    const rb = buildRefutationBreakdown(ctx.fenAfter, evA, mover);
    if (rb && rb.attackedQueen && !rb.nextForkThreat && !rb.pvCapturePinned && !rb.pvBigCapture) {
      res.cls = 'inaccuracy';
      res.queenTempoOnly = true;
    }
  }

  const sit30 = !res.drawBlunderType ? detect30Situations({ ...ctx, cls: res.cls, sac: res.sac }) : null;
  if (sit30) {
    res.situation30 = sit30;
    if (sit30.forceCls) {
      res.cls = (sit30.forceCls === 'brilliant' && alreadyClearlyWinning) ? 'best' : sit30.forceCls;
    }
  }

  if (res.cls === 'blunder' && !res.drawBlunderType) {
    if (alreadyDeadLost) {
      res.cls = wpDrop < 4 ? 'good' : (wpDrop < 9 ? 'inaccuracy' : 'mistake');
    } else if (stillClearlyWinning && !missedMate) {
      res.cls = wpDrop < 6 ? 'inaccuracy' : 'mistake';
    } else if (!newlyAllowedMate && !missedMate && (wpDrop < 20 || realDropCp < 230)) {
      res.cls = 'mistake';
    } else if (isSameBlunderSituation(ctx.prevOwnEntry, ctx.prevOppEntry, ctx)) {
      res.cls = 'mistake';
      res.unfixedBlunder = true;
    }
  }

  if (res.cls === 'mistake' && !res.drawBlunderType && !newlyAllowedMate && !missedMate) {
    if (alreadyDeadLost && wpDrop < 4) {
      res.cls = 'good';
    } else if (stillClearlyWinning && wpDrop < 5) {
      res.cls = 'inaccuracy';
    }
  }

  return res;
}

function enhanceCoachExplanation(entry) {
  if (!entry || !entry.explanation) return;
  applyDrawBlunderExplanation(entry);

  const mover = entry.moveObj.color;
  const opp = mover === 'w' ? 'b' : 'w';
  const sign = mover === 'w' ? 1 : -1;
  const evBefore = entry.evalBefore || { cp: 0, mate: null, lines: [] };
  const evAfter = entry.evalAfter || { cp: 0, mate: null, lines: [] };

  const oppCpAfter = (evAfter.cp || 0) * (-sign);
  const oppMateAfter = (evAfter.mate !== null && evAfter.mate !== undefined) ? evAfter.mate * (-sign) : null;
  const moverCpBefore = (evBefore.cp || 0) * sign;
  const moverMateBefore = (evBefore.mate !== null && evBefore.mate !== undefined) ? evBefore.mate * sign : null;
  const moverCpAfter = (evAfter.cp || 0) * sign;

  if (!entry.drawBlunderType) {
    if (entry.unfixedBlunder) {
      const refut = summarizePvConsequence(entry.fenAfter, evAfter, opp);
      const rb = buildRefutationBreakdown(entry.fenAfter, evAfter, mover);
      const bestAlt = summarizePvConsequence(entry.fenBefore, evBefore, mover);
      if (refut && refut.firstMove) {
        const refUci = refut.firstMove.from + refut.firstMove.to + (refut.firstMove.promotion || '');
        const refNat = describeMoveNatural(entry.fenAfter, refUci, 'inf');
        const refFx = rb ? encodeURIComponent(JSON.stringify(rb.fx)) : encodeURIComponent(JSON.stringify(buildMoveFx(refut.firstMove, 'danger')));
        const detailPart = (rb && rb.parts.length) ? ` — ${rb.parts.join(', ')}` : (refut.reason ? `, ${refut.reason}` : '');
        const bestHint = (bestAlt && bestAlt.firstMove && bestAlt.firstMove.san !== entry.san)
          ? ` Trzeba było najpierw zagrać <strong>${escapeHtml(bestAlt.firstMove.san)}</strong>.`
          : '';
        entry.explanation.shortHtml = `Błąd — nie naprawiłeś wcześniejszej groźby! Rywal nadal może <span class="coach-mate-inline danger" data-coach-fx="${refFx}">${refNat} (${escapeHtml(refut.firstMove.san)})</span>${detailPart}.${bestHint}`;
        entry.explanation.deepText = `Już w poprzednim ruchu powstał ten sam problem taktyczny, a ${entry.san} go nie usuwa. Przeciwnik wciąż ma odpowiedź ${refut.firstMove.san}${detailPart}.${bestAlt && bestAlt.firstMove ? ` Należało zlikwidować zagrożenie ruchem ${bestAlt.firstMove.san}.` : ''}`;
      }
    } else if (entry.queenTempoOnly) {
      const rb = buildRefutationBreakdown(entry.fenAfter, evAfter, mover);
      const bestAlt = summarizePvConsequence(entry.fenBefore, evBefore, mover);
      if (rb && rb.mv0) {
        const refUci = rb.mv0.from + rb.mv0.to + (rb.mv0.promotion || '');
        const refNat = describeMoveNatural(entry.fenAfter, refUci, 'inf');
        const refSpan = makeInlineSpan(`${refNat} (${rb.mv0.san})`, rb.fx, 'warn');
        const bestHint = (bestAlt && bestAlt.firstMove && bestAlt.firstMove.san !== entry.san)
          ? ` Dokładniejsze było <strong>${escapeHtml(bestAlt.firstMove.san)}</strong>.`
          : '';
        entry.explanation.shortHtml = `Niedokładność — hetman może wprawdzie uciec, ale dajesz rywalowi darmowe tempo na rozwój przez ${refSpan}.${bestHint}`;
        entry.explanation.deepText = `Nie tracisz tu od razu materiału ani pozycji, ale wystawiasz hetmana pod atak z tempem (${rb.mv0.san}), przez co przeciwnik za darmo poprawia swoje figury (${formatEval(evAfter.cp, evAfter.mate)}).`;
      }
    } else if (entry.situation30 && entry.situation30.shortHtml) {
      entry.explanation.shortHtml = entry.situation30.shortHtml;
      if (entry.situation30.deepText) entry.explanation.deepText = entry.situation30.deepText;
    } else if (entry.cls === 'blunder' || entry.cls === 'mistake') {
      const refut = summarizePvConsequence(entry.fenAfter, evAfter, opp);
      const rb = buildRefutationBreakdown(entry.fenAfter, evAfter, mover);
      const bestAlt = summarizePvConsequence(entry.fenBefore, evBefore, mover);
      const saysOnlyPawn = /czystego piona przewagi/i.test(entry.explanation.shortHtml || '');
      const saysGeneric = /przejmując aktywność i spychając drugą stronę/i.test(entry.explanation.shortHtml || '');
      const wasWinning = moverCpBefore >= 220 || (moverMateBefore !== null && moverMateBefore > 0);
      const droppedWinToEqual = wasWinning && moverCpAfter >= -120 && moverCpAfter <= 110 && !(oppMateAfter !== null && oppMateAfter > 0) && (moverCpBefore - moverCpAfter >= 200);
      const flippedWinToLoss = wasWinning && (moverCpAfter < -120 || (oppMateAfter !== null && oppMateAfter > 0));
      const mentionsWrongCapture = Boolean(
        refut && refut.firstMove &&
        /wisi pod biciem|za darmo/i.test(entry.explanation.shortHtml || '') &&
        !new RegExp(refut.firstMove.san.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(entry.explanation.shortHtml || '')
      );
      const bigEvalSwing = oppCpAfter >= 220 || (oppMateAfter !== null && oppMateAfter > 0);
      const hasMultiThreat = Boolean(rb && rb.parts.length >= 2);

      if (refut && refut.firstMove && (saysOnlyPawn || saysGeneric || bigEvalSwing || hasMultiThreat || droppedWinToEqual || flippedWinToLoss || mentionsWrongCapture)) {
        const refUci = refut.firstMove.from + refut.firstMove.to + (refut.firstMove.promotion || '');
        const refNat = describeMoveNatural(entry.fenAfter, refUci, 'inf');
        const refFx = rb ? encodeURIComponent(JSON.stringify(rb.fx)) : encodeURIComponent(JSON.stringify(buildMoveFx(refut.firstMove, 'danger')));
        const bestMoveObj = bestAlt && bestAlt.firstMove && bestAlt.firstMove.san !== entry.san ? bestAlt.firstMove : null;
        const bestUci0 = evBefore.lines && evBefore.lines[0] ? evBefore.lines[0].uci : null;
        const bestSpan = bestMoveObj && bestUci0
          ? makeInlineSpan(`${describeMoveNatural(entry.fenBefore, bestUci0, 'inf')} (${bestMoveObj.san})`, buildMoveFx(bestMoveObj, 'win'), 'win')
          : (bestMoveObj ? `<strong>${escapeHtml(bestMoveObj.san)}</strong>` : '');
        const bestHint = bestSpan ? ` Zamiast tego trzeba było ${bestSpan}.` : '';
        const prefix = entry.cls === 'blunder'
          ? (flippedWinToLoss ? 'Odwrócenie losów partii — ' : (droppedWinToEqual ? 'Wypuszczona wygrana — ' : (bigEvalSwing ? 'Poważny błąd — ' : 'To może słono kosztować — ')))
          : 'Błąd — ';

        if (refut.isImmediateMate1) {
          entry.explanation.shortHtml = `${prefix}rywal może teraz <span class="coach-mate-inline danger" data-coach-fx="${refFx}">${refNat} (${escapeHtml(refut.firstMove.san)})</span> i od razu kończy partię!${bestHint}`;
          entry.explanation.deepText = `Ruch ${entry.san} podstawia natychmiastowego mata w 1 ruchu (${refut.firstMove.san}).${bestMoveObj ? ` Przed matem broniło ${bestMoveObj.san}.` : ''}`;
        } else if (flippedWinToLoss) {
          const bestWhy = bestAlt && bestAlt.reason ? `, ${bestAlt.reason}` : '';
          entry.explanation.shortHtml = `${prefix}po <strong>${escapeHtml(entry.san)}</strong> z wygranej pozycji wpadasz w przegraną (${formatEval(evAfter.cp, evAfter.mate)}), bo rywal może teraz <span class="coach-mate-inline danger" data-coach-fx="${refFx}">${refNat} (${escapeHtml(refut.firstMove.san)})</span>.${bestHint}`;
          entry.explanation.deepText = `Przed ruchem ${entry.san} pozycja była wygrana (${formatEval(evBefore.cp, evBefore.mate)})${bestMoveObj ? ` dzięki ${bestMoveObj.san}${bestWhy}` : ''}. Po ${entry.san} przeciwnik odpowiada ${refut.firstMove.san} i przejmuje wygraną (${formatEval(evAfter.cp, evAfter.mate)}).`;
        } else if (droppedWinToEqual) {
          const bestWhy = bestAlt && bestAlt.reason ? `, ${bestAlt.reason}` : '';
          entry.explanation.shortHtml = `${prefix}po <strong>${escapeHtml(entry.san)}</strong> rywal może <span class="coach-mate-inline danger" data-coach-fx="${refFx}">${refNat} (${escapeHtml(refut.firstMove.san)})</span> i wyrównuje partię (${formatEval(evAfter.cp, evAfter.mate)}).${bestHint}`;
          entry.explanation.deepText = `Przed ruchem ${entry.san} pozycja była wygrana (${formatEval(evBefore.cp, evBefore.mate)})${bestMoveObj ? ` dzięki ${bestMoveObj.san}${bestWhy}` : ''}. Po ${entry.san} przeciwnik odpowiada ${refut.firstMove.san} i ocena spada do ${formatEval(evAfter.cp, evAfter.mate)}.`;
        } else if (rb && rb.parts.length >= 2) {
          const joined = rb.parts.length === 2 ? `${rb.parts[0]} i ${rb.parts[1]}` : `${rb.parts.slice(0, -1).join(', ')} oraz ${rb.parts[rb.parts.length - 1]}`;
          entry.explanation.shortHtml = `${prefix}rywal może teraz <span class="coach-mate-inline danger" data-coach-fx="${refFx}">${refNat} (${escapeHtml(refut.firstMove.san)})</span> — jednocześnie ${joined} (${formatEval(evAfter.cp, evAfter.mate)}).${bestHint}`;
          entry.explanation.deepText = `Po ${entry.san} ocena spada z ${formatEval(evBefore.cp, evBefore.mate)} na ${formatEval(evAfter.cp, evAfter.mate)}. Ruch ${refut.firstMove.san} nie jest zwykłym atakiem — jednocześnie ${joined}.${bestMoveObj ? ` Najlepszą obroną było ${bestMoveObj.san}.` : ''}`;
        } else {
          const reasonPart = (rb && rb.parts.length === 1) ? ` — ${rb.parts[0]} (${formatEval(evAfter.cp, evAfter.mate)})` : (refut.reason ? `, ${refut.reason}` : '');
          entry.explanation.shortHtml = `${prefix}rywal może teraz <span class="coach-mate-inline danger" data-coach-fx="${refFx}">${refNat} (${escapeHtml(refut.firstMove.san)})</span>${reasonPart}.${bestHint}`;
          entry.explanation.deepText = `Po ruchu ${entry.san} ocena zmienia się z ${formatEval(evBefore.cp, evBefore.mate)} na ${formatEval(evAfter.cp, evAfter.mate)}. Najsilniejsza odpowiedź rywala to ${refut.firstMove.san}${reasonPart}.${bestMoveObj ? ` Zamiast tego należało zagrać ${bestMoveObj.san}.` : ''}`;
        }
      }
    } else if (entry.cls === 'miss') {
      const missed = summarizePvConsequence(entry.fenBefore, evBefore, mover);
      if (missed && missed.firstMove) {
        const missUci = missed.firstMove.from + missed.firstMove.to + (missed.firstMove.promotion || '');
        const missNat = describeMoveNatural(entry.fenBefore, missUci, 'inf');
        const missFx = encodeURIComponent(JSON.stringify(buildMoveFx(missed.firstMove, 'miss')));
        if (missed.isImmediateMate1) {
          entry.explanation.shortHtml = `Przeoczony mat w 1! Zamiast <strong>${escapeHtml(entry.san)}</strong> można było od razu <span class="coach-mate-inline miss" data-coach-fx="${missFx}">${missNat} (${escapeHtml(missed.firstMove.san)})</span>.`;
          entry.explanation.deepText = `W pozycji przed ${entry.san} dostępny był natychmiastowy mat w 1 ruchu przez ${missed.firstMove.san}. Po zagranym ${entry.san} ocena wynosi ${formatEval(evAfter.cp, evAfter.mate)}.`;
        } else {
          const evalDrop = (moverMateBefore !== null && moverMateBefore > 0)
            ? ` (zamiast forsownego mata w ${moverMateBefore} jest ${formatEval(evAfter.cp, evAfter.mate)})`
            : (moverCpBefore - moverCpAfter >= 120 ? ` (zamiast ${formatEval(evBefore.cp, evBefore.mate)} robi się ${formatEval(evAfter.cp, evAfter.mate)})` : '');
          const reasonPart = missed.reason ? `, ${missed.reason}` : '';
          entry.explanation.shortHtml = `Wypuszczona duża okazja — zamiast <strong>${escapeHtml(entry.san)}</strong> można było <span class="coach-mate-inline miss" data-coach-fx="${missFx}">${missNat} (${escapeHtml(missed.firstMove.san)})</span>${reasonPart}${evalDrop}.`;
          entry.explanation.deepText = `Przed ruchem ${entry.san} znacznie silniejsze było ${missed.firstMove.san}${reasonPart}. Po zagranym ${entry.san} ocena wynosi ${formatEval(evAfter.cp, evAfter.mate)}.`;
        }
      }
    }
  }
  const visPack = buildVisualExplanationPack(entry);
  if (visPack) {
    if (entry.cls === 'inaccuracy' && !entry.queenTempoOnly && !(entry.situation30 && entry.situation30.shortHtml) && visPack.detailedShort) {
      entry.explanation.shortHtml = visPack.detailedShort;
      if (visPack.detailedDeep) entry.explanation.deepText = visPack.detailedDeep;
    }
    if ((!entry.explanation.discArrows || !entry.explanation.discArrows.length) && visPack.arrows.length) {
      entry.explanation.discArrows = visPack.arrows;
    }
    if ((!entry.explanation.discHighlights || !entry.explanation.discHighlights.length) && visPack.highlights.length) {
      entry.explanation.discHighlights = visPack.highlights;
    }
  }
  const mateAlert = detectMateAlert(entry.fenAfter, evAfter, mover, entry.fenBefore, evBefore);
  if (mateAlert) {
    const plainShort = String(entry.explanation.shortHtml || '').replace(/<[^>]+>/g, '');
    const alreadyMentionsMate = /mat(a|em|uje|ować|owy)?|#/i.test(plainShort);
    if (!alreadyMentionsMate) {
      entry.explanation.shortHtml += buildMateCoachSentence(mateAlert);
    }
    if (mateAlert.text && !/mat(a|em|uje|ować|owy)?|#/i.test(entry.explanation.deepText || '')) {
      entry.explanation.deepText = `${mateAlert.text} ${entry.explanation.deepText || ''}`.trim();
    }
  }
}

function applyDrawBlunderExplanation(entry) {
  if (!entry || !entry.drawBlunderType || !entry.explanation) return;
  const bestUci = entry.evalBefore && entry.evalBefore.lines && entry.evalBefore.lines[0] ? entry.evalBefore.lines[0].uci : null;
  const bestNat = bestUci ? describeMoveNatural(entry.fenBefore, bestUci, 'inf') : 'utrzymać zwycięski atak';
  if (entry.drawBlunderType === 'stalemate') {
    entry.explanation.shortHtml = `<strong>Podstawka — PAT w wygranej pozycji!</strong> Miałeś pewne zwycięstwo, ale ruch <strong>${escapeHtml(entry.san)}</strong> zabrał rywalowi wszystkie legalne ruchy i podarował mu remis. Zamiast tego wygrywało ${bestNat}.`;
    entry.explanation.deepText = `Przed ruchem ${entry.san} pozycja była całkowicie wygrana (${formatEval(entry.evalBefore.cp, entry.evalBefore.mate)}). Doprowadzenie do pata w wygranej partii oddaje wygraną — zawsze sprawdzaj, czy król przeciwnika ma legalne pole albo dawaj szacha.`;
  } else if (entry.drawBlunderType === 'repetition') {
    entry.explanation.shortHtml = `<strong>Podstawka — remis przez powtórzenie!</strong> Miałeś wyraźną wygraną, ale ruchem <strong>${escapeHtml(entry.san)}</strong> doprowadziłeś do trzykrotnego powtórzenia pozycji i oddałeś zwycięstwo. Zamiast powtarzać, wygrywało ${bestNat}.`;
    entry.explanation.deepText = `Ocena przed ruchem wynosiła ${formatEval(entry.evalBefore.cp, entry.evalBefore.mate)}, co oznaczało pewną wygraną. Zamiast forsować remis powtórzeniem ruchów, należało zagrać ${bestNat} i zrealizować przewagę.`;
  }
}



function renderBoard(triggerSplash = false) {
  clearEndgameFx();
  const fen = getCurrentFen();
  const animPairs = (State.animEnabled && !State.skipNextAnim && !State.justDragged && State.lastRenderedFen && State.lastRenderedFen !== fen && State.lastRenderedFlipped === State.flipped)
    ? detectBoardMoveDiff(State.lastRenderedFen, fen)
    : [];

  const g = new Chess(fen);
  const inMode = typeof ModesHub !== 'undefined' && ModesHub.isActive();
  const inPuzzle = PuzzleTrainer.isActive() || inMode;
  const entry = getActiveEntry();
  const customEntry = (!inPuzzle && State.exploring && !State.lineState && State.exploreEntry) ? State.exploreEntry : null;
  const displayEntry = customEntry || (!State.exploring ? entry : null);
  const pzMove = PuzzleTrainer.isActive() ? PuzzleTrainer.getLastMove() : (inMode ? ModesHub.getLastMove() : null);
  const lineMove = State.lineState && State.lineState.step > 0 ? State.lineState.moves[State.lineState.step - 1] : null;
  const lastFrom = pzMove ? pzMove.from : (lineMove ? lineMove.from : (displayEntry ? displayEntry.moveObj.from : null));
  const lastTo = pzMove ? pzMove.to : (lineMove ? lineMove.to : (displayEntry ? displayEntry.moveObj.to : null));
  const legalTargets = State.selectedSquare ? g.moves({ square: State.selectedSquare, verbose: true }).map(m => m.to) : [];

  const isFinalPly = !inPuzzle && !State.exploring && State.moves.length > 0 && State.currentIndex === State.moves.length;
  const isMate = g.in_checkmate();
  const isDraw = g.in_draw() || g.in_stalemate() || State.gameMeta.result === '1/2-1/2';
  const winnerColor = isFinalPly
    ? (isMate
      ? (g.turn() === 'w' ? 'b' : 'w')
      : (State.gameMeta.result === '1-0' || State.gameMeta.whiteResult === 'win'
        ? 'w'
        : (State.gameMeta.result === '0-1' || State.gameMeta.blackResult === 'win' ? 'b' : null)))
    : null;
  const loserColor = winnerColor ? (winnerColor === 'w' ? 'b' : 'w') : null;

  let kingSquares = { w: null, b: null };
  const b = g.board();
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    if (b[r][c] && b[r][c].type === 'k') kingSquares[b[r][c].color] = rcToSq(r, c);
  }
  const kingCheckSq = g.in_check() ? kingSquares[g.turn()] : null;
  const specialCls = (!inPuzzle && displayEntry && (displayEntry.cls === 'brilliant' || displayEntry.cls === 'great')) ? displayEntry.cls : null;

  els.board.innerHTML = '';
  const files = ['a','b','c','d','e','f','g','h'];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const boardR = State.flipped ? 7 - r : r;
      const boardC = State.flipped ? 7 - c : c;
      const sqName = files[boardC] + (8 - boardR);
      const sqEl = document.createElement('div');
      sqEl.className = 'square ' + ((boardR + boardC) % 2 === 0 ? 'light' : 'dark');
      sqEl.dataset.sq = sqName;

      if (sqName === lastTo && specialCls) sqEl.classList.add(specialCls === 'brilliant' ? 'hl-brilliant' : 'hl-great');
      else if (sqName === lastFrom && specialCls) sqEl.classList.add(specialCls === 'brilliant' ? 'hl-brilliant-from' : 'hl-great-from');
      else if (sqName === lastFrom || sqName === lastTo) sqEl.classList.add('hl-last');
      if (sqName === State.selectedSquare) sqEl.classList.add('hl-selected');
      if (sqName === kingCheckSq) sqEl.classList.add('hl-check');

      if (c === 0) { const rk = document.createElement('span'); rk.className = 'coord-rank'; rk.textContent = 8 - boardR; sqEl.appendChild(rk); }
      if (r === 7) { const fl = document.createElement('span'); fl.className = 'coord-file'; fl.textContent = files[boardC]; sqEl.appendChild(fl); }

      const piece = g.get(sqName);
      if (legalTargets.includes(sqName)) {
        const hint = document.createElement('div');
        hint.className = piece ? 'legal-ring' : 'legal-dot';
        sqEl.appendChild(hint);
      }
      if (piece) {
        const pEl = document.createElement('div');
        pEl.className = 'piece';
        pEl.appendChild(createPieceImg(piece.color, piece.type));
        pEl.addEventListener('pointerdown', (ev) => onPiecePointerDown(ev, sqName, piece));
        sqEl.appendChild(pEl);
      }
      sqEl.addEventListener('click', () => onSquareClick(sqName));
      els.board.appendChild(sqEl);
    }
  }

  animatePiecePairs(animPairs);
  renderArrowsOnly();

  els.badges.innerHTML = '';
  if (displayEntry && displayEntry.cls && !inPuzzle) {
    const pos = squareToCoords(displayEntry.moveObj.to);
    const meta = CLASS_META[displayEntry.cls] || CLASS_META.good;
    const badge = document.createElement('div');
    badge.className = 'move-badge-on-board';
    badge.style.background = meta.bg || meta.color;
    badge.style.left = ((pos.col + 0.62) * 12.5) + '%';
    badge.style.top = ((pos.row + 0.1) * 12.5) + '%';
    badge.innerHTML = getBadgeInnerSVG(displayEntry.cls);
    els.badges.appendChild(badge);
    if (triggerSplash && (displayEntry.cls === 'brilliant' || displayEntry.cls === 'great')) {
      triggerBigMoveSplash(displayEntry.moveObj.to, displayEntry.cls);
    }
  }

  if (isFinalPly && (winnerColor || isDraw)) {
    const placeEndBadge = (sq, cls, htmlContent) => {
      if (!sq) return;
      const pos = squareToCoords(sq);
      const eb = document.createElement('div');
      eb.className = 'end-badge ' + cls;
      eb.style.left = ((pos.col + 0.6) * 12.5) + '%';
      eb.style.top = ((pos.row + 0.08) * 12.5) + '%';
      eb.innerHTML = htmlContent;
      els.badges.appendChild(eb);
    };
    const banner = document.createElement('div');
    banner.className = 'endgame-banner';
    if (winnerColor) {
      placeEndBadge(kingSquares[winnerColor], 'win', CROWN_SVG);
      placeEndBadge(kingSquares[loserColor], 'lose flag-lose', FLAG_SVG);
    } else {
      placeEndBadge(kingSquares.w, 'draw', '½');
      placeEndBadge(kingSquares.b, 'draw', '½');
    }
    banner.textContent = getEndgameBannerText(g, State.gameMeta, winnerColor, isMate);
    els.wrapper.appendChild(banner);
  }

  State.lastRenderedFen = fen;
  State.lastRenderedFlipped = State.flipped;
  State.justDragged = false;
  State.skipNextAnim = false;
  renderPlayerBars();
  renderPuzzleMaterialOverlay(fen, inPuzzle);
  snapBoardToMultipleOf8();
}




function tryUserMove(fromSq, toSq) {
  cancelKeyJumpAnim();
  clearUserDrawings();
  MobileLayout.stopAutoPlay();

  if (typeof ModesHub !== 'undefined' && ModesHub.isActive()) {
    return ModesHub.handleUserMove(fromSq, toSq);
  }

  if (PuzzleTrainer.isActive()) {
    return PuzzleTrainer.handleUserMove(fromSq, toSq);
  }

  if (State.lineState) {
    const ls = State.lineState;
    if (ls.step < ls.moves.length) {
      const expected = ls.moves[ls.step];
      if (expected && expected.from === fromSq && expected.to === toSq) {
        State.selectedSquare = null;
        renderLineExplorerStep(ls.step + 1, true);
        return true;
      }
    }
    exitLineExplorer();
  }

  const fenBefore = getCurrentFen();
  const gBefore = new Chess(fenBefore);
  const legalCountBefore = gBefore.moves().length;
  const g = new Chess(fenBefore);
  const move = g.move({ from: fromSq, to: toSq, promotion: 'q' });
  if (!move) return false;
  State.selectedSquare = null;

  if (!State.exploring && State.moves.length > 0 && State.currentIndex < State.moves.length) {
    const nextExpected = State.moves[State.currentIndex];
    if (nextExpected && nextExpected.moveObj.from === fromSq && nextExpected.moveObj.to === toSq) {
      goToMove(State.currentIndex + 1, true);
      return true;
    }
  }

  const wasExploring = State.exploring;
  const baseEntry = !wasExploring ? getActiveEntry() : State.exploreEntry;
  const cachedEvalBefore = wasExploring
    ? State.exploreEval
    : (baseEntry ? baseEntry.evalAfter : (State.moves[0]?.evalBefore || null));

  if (!wasExploring) {
    State.exploreHistory = State.positions.slice(0, State.currentIndex + 1).map(f => f.split(' ').slice(0, 4).join(' '));
  }
  const fenAfter = g.fen();
  const posKeyAfter = fenAfter.split(' ').slice(0, 4).join(' ');
  State.exploreHistory.push(posKeyAfter);
  const repCountAfter = State.exploreHistory.filter(k => k === posKeyAfter).length;

  State.exploring = true;
  State.exploreChess = g;
  State.exploreEval = null;
  State.exploreEntry = { moveObj: move, san: move.san, fenBefore, fenAfter, cls: null, pending: true };
  State.lineFx = null;
  updatePuzzleButtons(false);
  if (State.moves.length > 0) els.btnReturnGame.classList.remove('hidden');
  if (State.mode !== 'review') switchMode('review');

  SoundFX.play(g.in_check() ? 'check' : (move.captured ? 'capture' : 'move'));
  renderBoard(false);
  document.getElementById('review-move-title').textContent = `Własny ruch: ${move.san}`;
  document.getElementById('review-badge-slot').innerHTML = renderBadgeSVG('good', 26);
  document.getElementById('review-coach-text').textContent = 'Oceniam Twój ruch ze Stockfishem...';
  renderCoachInlineDeep(null, false);
  setCoachMood('thinking');
  renderMateThreatBanner();

  const evalReqId = (State.exploreReqId = (State.exploreReqId || 0) + 1);
  (async () => {
    try {
      const evBefore = cachedEvalBefore || await EngineHub.analyze(fenBefore, 'fast');
      const evAfter = await EngineHub.analyze(fenAfter, 'fast');
      if (evalReqId !== State.exploreReqId || !State.exploring || State.lineState || PuzzleTrainer.isActive() || (typeof ModesHub !== 'undefined' && ModesHub.isActive())) return;

      State.exploreEval = evAfter;
      const moverRating = move.color === 'w' ? State.gameMeta.whiteElo : State.gameMeta.blackElo;
      let res = classifyMove({
        moveObj: move,
        prevMoveObj: baseEntry ? baseEntry.moveObj : null,
        prevCls: baseEntry ? baseEntry.cls : null,
        fenBefore,
        fenAfter,
        evalBefore: evBefore,
        evalAfter: evAfter,
        inBook: false,
        isGambitBook: false,
        legalCount: legalCountBefore,
        moverRating
      });
      res = postProcessClassification(res, {
        prevOwnEntry: (!wasExploring && State.currentIndex >= 2) ? State.moves[State.currentIndex - 2] : null,
        prevOppEntry: baseEntry || null,
        moveObj: move,
        fenBefore,
        fenAfter,
        evalBefore: evBefore,
        evalAfter: evAfter,
        isRepetitionDraw: repCountAfter >= 3
      });

      const motifsData = typeof detectRichMotifs === 'function' ? detectRichMotifs({
        ply: State.currentIndex + 1,
        moveObj: move,
        prevEntry: baseEntry || null,
        fenBefore,
        fenAfter,
        evalBefore: evBefore,
        evalAfter: evAfter,
        cls: res.cls,
        wpAfter: res.wpAfter,
        isSimpleRecapture: res.isSimpleRecapture,
        causedStalemate: res.causedStalemate,
        missedMateIn: res.missedMateIn,
        missedFreePiece: res.missedFreePiece,
        isForced: res.isForced,
        lostMateAllowed: res.lostMateAllowed,
        historyMoves: []
      }) : {};

      const customEntry = {
        ply: State.currentIndex + 1,
        san: move.san,
        moveObj: move,
        fenBefore,
        fenAfter,
        evalBefore: evBefore,
        evalAfter: evAfter,
        cls: res.cls,
        epLoss: res.epLoss,
        cpLoss: res.cpLoss,
        sac: res.sac,
        wpBefore: res.wpBefore,
        wpAfter: res.wpAfter,
        beforeCpForMover: res.beforeCpForMover,
        secondGap: res.secondGap,
        secondCpForMover: res.secondCpForMover,
        legalCount: legalCountBefore,
        isSimpleRecapture: res.isSimpleRecapture,
        isEqualValueCapture: res.isEqualValueCapture,
        lostMateAllowed: res.lostMateAllowed,
        alreadyDeadLost: res.alreadyDeadLost,
        alreadyBeingMated: res.alreadyBeingMated,
        allowedMate: res.allowedMate,
        walkedIntoMate3: res.walkedIntoMate3,
        drawBlunderType: res.drawBlunderType || null,
        unfixedBlunder: Boolean(res.unfixedBlunder),
        situation30: res.situation30 || null,
        queenTempoOnly: Boolean(res.queenTempoOnly),
        isGambitBook: false,
        openingInfo: null,
        motifsData,
        deepBranches: null
      };
      customEntry.explanation = buildCoachExplanation(customEntry);
      enhanceCoachExplanation(customEntry);
      State.exploreEntry = customEntry;

      const meta = CLASS_META[customEntry.cls] || CLASS_META.good;
      renderEvalBar(evAfter.cp, evAfter.mate);
      renderEngineLines(fenAfter, evAfter);
      document.getElementById('review-move-title').textContent = `${move.san} — ${meta.label} (własny ruch)`;
      document.getElementById('review-badge-slot').innerHTML = renderBadgeSVG(customEntry.cls, 26);
      const pill = document.getElementById('review-eval-pill');
      pill.textContent = formatEval(evAfter.cp, evAfter.mate);
      pill.classList.toggle('dark', (evAfter.mate !== null ? evAfter.mate < 0 : evAfter.cp < 0));

      const coachEl = document.getElementById('review-coach-text');
      const linkedShort = linkifyCoachHtml(customEntry.explanation.shortHtml, customEntry);
      coachEl.innerHTML = ensureExpandDotsInCoachHtml(linkedShort, customEntry.explanation.deepText);
      bindCoachInlineHover(coachEl);
      renderCoachInlineDeep(customEntry, false);
      els.deepBox.innerHTML = linkifyCoachHtml(customEntry.explanation.deepText, customEntry);
      bindCoachInlineHover(els.deepBox);

      setCoachMood(meta.mood);
      renderMateThreatBanner();
      if (customEntry.cls === 'brilliant') SoundFX.play('brilliant');
      else if (customEntry.cls === 'great') SoundFX.play('great');
      else if (customEntry.cls === 'blunder') SoundFX.play('blunder');
      State.skipNextAnim = true;
      renderBoard(customEntry.cls === 'brilliant' || customEntry.cls === 'great');
    } catch (err) {
      console.error('Błąd oceny własnego ruchu:', err);
    }
  })();

  return true;
}

function onSquareClick(sqName) {
  if (Date.now() < State.suppressNextClickUntil) return;
  clearUserDrawings();
  MobileLayout.stopAutoPlay();
  if (PuzzleTrainer.isActive() && !PuzzleTrainer.canMove()) return;
  if (typeof ModesHub !== 'undefined' && ModesHub.isActive() && !ModesHub.canMove()) return;
  const g = new Chess(getCurrentFen());
  if (State.selectedSquare) {
    if (State.selectedSquare === sqName) {
      State.selectedSquare = null;
      renderBoard(false);
      return;
    }
    const legalTargets = g.moves({ square: State.selectedSquare, verbose: true }).map(m => m.to);
    if (legalTargets.includes(sqName)) {
      const fromSq = State.selectedSquare;
      State.selectedSquare = null;
      tryUserMove(fromSq, sqName);
      return;
    }
  }
  const p = g.get(sqName);
  State.selectedSquare = (p && p.color === g.turn()) ? sqName : null;
  renderBoard(false);
}

function onPiecePointerDown(ev, sqName, piece) {
  if (ev.pointerType === 'mouse' && ev.button !== 0) return;
  clearUserDrawings();
  if (PuzzleTrainer.isActive() && !PuzzleTrainer.canMove()) return;
  if (typeof ModesHub !== 'undefined' && ModesHub.isActive() && !ModesHub.canMove()) return;
  const g = new Chess(getCurrentFen());
  if (piece.color !== g.turn()) return;

  if (ev.pointerType === 'mouse') ev.preventDefault();

  const originPieceEl = ev.currentTarget;
  const startX = ev.clientX;
  const startY = ev.clientY;
  const isTouch = ev.pointerType === 'touch';
  const dragThreshold = isTouch ? 10 : 8;
  const yOffset = isTouch ? -26 : 0;
  let didDrag = false;
  const ghost = els.dragGhost;
  State.dragSource = sqName;

  const showGhostAt = (x, y) => {
    ghost.style.left = x + 'px';
    ghost.style.top = (y + yOffset) + 'px';
  };

  const onMove = (e) => {
    if (!didDrag) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) < dragThreshold) return;
      didDrag = true;
      State.selectedSquare = sqName;
      if (originPieceEl) originPieceEl.classList.add('dragging-origin');
      ghost.innerHTML = '';
      ghost.appendChild(createPieceImg(piece.color, piece.type));
      ghost.style.display = 'block';
    }
    showGhostAt(e.clientX, e.clientY);
  };

  const cleanup = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onCancel);
    ghost.style.display = 'none';
    if (originPieceEl) originPieceEl.classList.remove('dragging-origin');
  };

  const onCancel = () => {
    cleanup();
    State.dragSource = null;
    if (didDrag) renderBoard(false);
  };

  const onUp = (e) => {
    cleanup();
    const fromSq = State.dragSource;
    State.dragSource = null;
    if (!didDrag) return;
    const sqEl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.square');
    const toSq = sqEl ? sqEl.dataset.sq : null;
    if (toSq && toSq !== fromSq) {
      State.suppressNextClickUntil = Date.now() + 120;
      State.justDragged = true;
      if (!tryUserMove(fromSq, toSq)) renderBoard(false);
    } else {
      State.suppressNextClickUntil = Date.now() + 60;
      renderBoard(false);
    }
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onCancel);
}

function renderEngineLines(fen, evalObj) {
  const lines = evalObj ? evalObj.lines : [];
  els.engineBadge.textContent = `${(evalObj && evalObj.engineName) || EngineHub.getLabel()}${evalObj && evalObj.depth ? ` • głębokość ${evalObj.depth}` : ''}`;
  if (!lines || !lines.length) {
    els.engineLines.innerHTML = `<div class="engine-line-row"><span class="pv-eval">–</span><span class="pv-moves">Koniec partii</span></div>`;
    return;
  }
  els.engineLines.innerHTML = lines.map((ln) => {
    const isBlackAdv = (ln.mate !== null && ln.mate < 0) || (ln.mate === null && ln.cp < 0);
    return `<div class="engine-line-row"><span class="pv-eval ${isBlackAdv ? 'black' : ''}">${formatEval(ln.cp, ln.mate)}</span><span class="pv-moves">${pvToSanList(fen, ln.pv, 10).join(' ') || ln.uci}</span></div>`;
  }).join('');
}

function renderMoveList() {
  els.moveList.innerHTML = '';
  for (let i = 0; i < State.moves.length; i += 2) {
    const pair = document.createElement('div');
    pair.className = 'move-pair';
    pair.innerHTML = `<div class="move-num">${Math.floor(i / 2) + 1}.</div>`;
    for (let side = 0; side < 2; side++) {
      const idx = i + side;
      const cell = document.createElement('div');
      cell.className = 'move-cell';
      if (idx < State.moves.length) {
        const mv = State.moves[idx];
        cell.dataset.ply = idx + 1;
        if (State.currentIndex === idx + 1 && !State.exploring) cell.classList.add('active');
        cell.innerHTML = `${renderBadgeSVG(mv.cls, 18)}<span>${mv.san}</span>`;
        cell.addEventListener('click', () => goToMove(idx + 1, true));
      }
      pair.appendChild(cell);
    }
    els.moveList.appendChild(pair);
  }
}

function updateActiveMoveHighlight() {
  els.moveList.querySelectorAll('.move-cell').forEach((c) => {
    const active = !State.exploring && Number(c.dataset.ply) === State.currentIndex;
    c.classList.toggle('active', active);
    if (active) scrollChildInsideContainer(els.moveList, c);
  });
}

function renderEvalGraph() {
  const canvas = document.getElementById('eval-graph');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#3b3936';
  ctx.fillRect(0, 0, w, h);

  const pts = [50];
  State.moves.forEach(m => pts.push(winProbFromCp(m.evalAfter.cp, m.evalAfter.mate, 1400)));
  const n = Math.max(1, pts.length - 1);

  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let i = 0; i < pts.length; i++) ctx.lineTo((i / n) * w, h - (pts[i] / 100) * h);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = '#f2f2f0';
  ctx.fill();

  ctx.strokeStyle = 'rgba(130,130,130,0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

  State.moves.forEach((m, idx) => {
    if (['brilliant','great','mistake','miss','blunder'].includes(m.cls)) {
      ctx.beginPath();
      ctx.arc(((idx + 1) / n) * w, Math.max(5, Math.min(h - 5, h - (pts[idx + 1] / 100) * h)), 3.6, 0, Math.PI * 2);
      ctx.fillStyle = CLASS_META[m.cls].color;
      ctx.fill();
    }
  });

  if (State.currentIndex > 0 && State.currentIndex < pts.length) {
    const cx = (State.currentIndex / n) * w;
    ctx.strokeStyle = '#81b64c';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
  }
}

function computeSummaryStats() {
  const counts = { w: {}, b: {} }, firstPlyByClass = { w: {}, b: {} };
  Object.keys(CLASS_META).forEach(k => { counts.w[k] = 0; counts.b[k] = 0; firstPlyByClass.w[k] = null; firstPlyByClass.b[k] = null; });
  const moveAcc = { w: [], b: [] };
  const phaseAcc = { w: { opening: [], tactics: [], strategy: [], endgame: [] }, b: { opening: [], tactics: [], strategy: [], endgame: [] } };

  State.moves.forEach((m) => {
    const c = m.moveObj.color;
    counts[c][m.cls]++;
    if (firstPlyByClass[c][m.cls] === null) firstPlyByClass[c][m.cls] = m.ply;
    const acc = (m.cls === 'book' || m.cls === 'forced')
      ? 100
      : Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * (m.epLoss * 100)) - 3.1669));
    moveAcc[c].push(acc);
    const mat = materialBalance(m.fenAfter);
    if (m.ply <= 14) phaseAcc[c].opening.push(acc);
    else if (mat.w + mat.b <= 24) phaseAcc[c].endgame.push(acc);
    else phaseAcc[c].strategy.push(acc);
    if (m.moveObj.captured || m.san.includes('+') || ['brilliant','great','miss','blunder'].includes(m.cls)) phaseAcc[c].tactics.push(acc);
  });

  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  const wAcc = avg(moveAcc.w) ?? 0, bAcc = avg(moveAcc.b) ?? 0;

  const estElo = (acc, baseRating, sideCounts) => {
    const clampedAcc = Math.max(0, Math.min(100, acc));
    const blunders = (sideCounts && sideCounts.blunder) || 0;
    const mistakes = (sideCounts && sideCounts.mistake) || 0;
    const misses = (sideCounts && sideCounts.miss) || 0;
    let raw = 180 + Math.pow(clampedAcc / 100, 3.05) * 2220 - blunders * 45 - mistakes * 16 - misses * 12;
    raw = Math.max(200, Math.min(2650, raw));
    const base = parseInt(baseRating, 10);
    if (!isNaN(base) && base > 100) {
      const blended = raw * 0.5 + base * 0.5;
      const bounded = Math.max(base - 350, Math.min(base + 250, blended));
      return Math.max(200, Math.min(2800, Math.round(bounded / 50) * 50));
    }
    return Math.round(raw / 50) * 50;
  };

  return {
    counts, firstPlyByClass, wAcc: wAcc.toFixed(1), bAcc: bAcc.toFixed(1),
    wElo: estElo(wAcc, State.gameMeta.whiteElo, counts.w),
    bElo: estElo(bAcc, State.gameMeta.blackElo, counts.b),
    phases: {
      w: { opening: avg(phaseAcc.w.opening), tactics: avg(phaseAcc.w.tactics), strategy: avg(phaseAcc.w.strategy), endgame: avg(phaseAcc.w.endgame) },
      b: { opening: avg(phaseAcc.b.opening), tactics: avg(phaseAcc.b.tactics), strategy: avg(phaseAcc.b.strategy), endgame: avg(phaseAcc.b.endgame) }
    }
  };
}

function renderPhaseIcon(val) {
  if (val === null || val === undefined) return `<span class="phase-dash">–</span>`;
  const cls = val >= 90 ? 'best' : val >= 78 ? 'excellent' : val >= 64 ? 'good' : val >= 48 ? 'mistake' : 'blunder';
  return `<span title="${val.toFixed(0)}%" style="display:inline-flex;justify-content:center;">${renderBadgeSVG(cls, 26)}</span>`;
}

function animateSummaryNumbers(st) {
  const wAccEl = document.getElementById('sum-w-acc');
  const bAccEl = document.getElementById('sum-b-acc');
  const wEloEl = document.getElementById('sum-w-elo');
  const bEloEl = document.getElementById('sum-b-elo');
  const tWAcc = parseFloat(st.wAcc) || 0, tBAcc = parseFloat(st.bAcc) || 0;
  const tWElo = parseInt(st.wElo, 10) || 0, tBElo = parseInt(st.bElo, 10) || 0;
  const dur = 620, start = performance.now();

  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const ease = 1 - Math.pow(1 - p, 3);
    wAccEl.textContent = (tWAcc * ease).toFixed(1);
    bAccEl.textContent = (tBAcc * ease).toFixed(1);
    wEloEl.textContent = Math.round((tWElo * ease) / 10) * 10;
    bEloEl.textContent = Math.round((tBElo * ease) / 10) * 10;
    if (p < 1) requestAnimationFrame(tick);
    else { wAccEl.textContent = st.wAcc; bAccEl.textContent = st.bAcc; wEloEl.textContent = st.wElo; bEloEl.textContent = st.bElo; }
  };
  requestAnimationFrame(tick);
}

function triggerSummaryRevealAnimation() {
  els.viewSummary.classList.remove('summary-animate-in');
  void els.viewSummary.offsetWidth;
  els.viewSummary.classList.add('summary-animate-in');
  if (State.summaryStats) animateSummaryNumbers(State.summaryStats);
}

function renderSummary() {
  const st = State.summaryStats;
  if (!st) return;
  const m = State.gameMeta;
  document.getElementById('summary-opening-name').textContent = State.gameOpeningName || 'Niestandardowy debiut';
  document.getElementById('sum-w-name').textContent = m.white;
  document.getElementById('sum-b-name').textContent = m.black;
  document.getElementById('sum-w-avatar').innerHTML = m.whiteAvatar ? `<img src="${m.whiteAvatar}" alt="">` : (m.white || 'B')[0].toUpperCase();
  document.getElementById('sum-b-avatar').innerHTML = m.blackAvatar ? `<img src="${m.blackAvatar}" alt="">` : (m.black || 'C')[0].toUpperCase();
  document.getElementById('sum-w-acc').textContent = st.wAcc;
  document.getElementById('sum-b-acc').textContent = st.bAcc;
  document.getElementById('sum-w-elo').textContent = st.wElo;
  document.getElementById('sum-b-elo').textContent = st.bElo;

  const order = ['brilliant','great','best','excellent','good','forced','book','inaccuracy','mistake','miss','blunder'];
  const container = document.getElementById('sum-class-rows');
  container.innerHTML = '';
  const showBrilliantMain = (st.counts.w.brilliant + st.counts.b.brilliant) > 0;

  order.forEach((key) => {
    const meta = CLASS_META[key];
    const isMain = key === 'brilliant' ? showBrilliantMain : meta.main;
    const wC = st.counts.w[key] || 0, bC = st.counts.b[key] || 0;
    const row = document.createElement('div');
    row.className = 'class-row' + (isMain ? '' : ' extra-row collapsed');
    row.innerHTML = `
      <div class="class-row-name">${meta.label}</div>
      <button class="class-count-btn ${wC > 0 ? 'clickable' : ''}" style="color:${meta.color};" ${wC > 0 ? `data-jump="${st.firstPlyByClass.w[key]}"` : 'disabled'}>${wC}</button>
      <div class="class-row-icon">${renderBadgeSVG(key, 24)}</div>
      <button class="class-count-btn ${bC > 0 ? 'clickable' : ''}" style="color:${meta.color};" ${bC > 0 ? `data-jump="${st.firstPlyByClass.b[key]}"` : 'disabled'}>${bC}</button>
    `;
    container.appendChild(row);
  });

  ['opening','tactics','strategy','endgame'].forEach((ph) => {
    document.getElementById('phase-w-' + ph).innerHTML = renderPhaseIcon(st.phases.w[ph]);
    document.getElementById('phase-b-' + ph).innerHTML = renderPhaseIcon(st.phases.b[ph]);
  });

  const totBrill = st.counts.w.brilliant + st.counts.b.brilliant;
  const totBlund = st.counts.w.blunder + st.counts.b.blunder;
  document.getElementById('summary-coach-text').textContent = totBrill > 0
    ? `Wow! Znalazłem ${totBrill} genialne poświęcenie (!!)! Przejrzyj całą partię, a na końcu odblokuję zadania.`
    : `Gotowe! Białe: ${st.wAcc}%, Czarne: ${st.bAcc}%. Przejdź cały przegląd partii, aby odblokować zadania treningowe.`;
  setCoachMood(totBrill > 0 ? 'brilliant' : totBlund >= 3 ? 'thinking' : 'happy');
  updatePuzzleButtons(false);
  renderEvalGraph();
}

function switchMode(newMode) {
  if (newMode !== 'review') cancelKeyJumpAnim();
  if (newMode !== 'daily' && newMode !== 'tree' && typeof ModesHub !== 'undefined' && typeof ModesHub.clearBoardGate === 'function') {
    ModesHub.clearBoardGate();
  }
  State.mode = newMode;
  if (newMode !== 'tree') document.body.classList.remove('mh-wide-ladder');
  document.body.classList.toggle('menu-no-board', ['hub', 'tasks', 'home'].includes(newMode));
  const viewHub = document.getElementById('view-hub');
  if (viewHub) {
    viewHub.classList.toggle('hidden', newMode !== 'hub');
    if (newMode === 'hub') renderStartHubView();
  }
  const viewTasks = document.getElementById('view-tasks-hub');
  if (viewTasks) {
    viewTasks.classList.toggle('hidden', newMode !== 'tasks');
    if (newMode === 'tasks') renderTasksHubView();
  }
  els.viewHome.classList.toggle('hidden', newMode !== 'home');
  els.viewSummary.classList.toggle('hidden', newMode !== 'summary');
  els.viewReview.classList.toggle('hidden', newMode !== 'review');
  const viewPz = document.getElementById('view-puzzles');
  if (viewPz) {
    viewPz.classList.toggle('hidden', newMode !== 'puzzles');
    if (newMode === 'puzzles') observePuzzleCompletion();
  }
  const viewDaily = document.getElementById('view-daily');
  if (viewDaily) viewDaily.classList.toggle('hidden', newMode !== 'daily');
  const viewTree = document.getElementById('view-tree');
  if (viewTree) viewTree.classList.toggle('hidden', newMode !== 'tree');
  els.navFooter.classList.toggle('hidden', ['hub', 'tasks', 'home', 'puzzles', 'daily', 'tree'].includes(newMode) || State.moves.length === 0);
  if (newMode === 'summary') updatePuzzleButtons(false);
  MobileLayout.sync();
}

function exitLineExplorer() {
  State.lineState = null;
  State.lineFx = null;
  if (els.btnPlayLine) {
    els.btnPlayLine.classList.remove('playing-line');
    els.btnPlayLine.innerHTML = `${BTN_ICONS.play}<span>Pokaż wariant</span>`;
  }
}

function returnToGame() {
  cancelKeyJumpAnim();
  exitLineExplorer();
  State.exploring = false; State.exploreChess = null; State.exploreEval = null;
  State.exploreEntry = null; State.exploreHistory = [];
  els.btnReturnGame.classList.add('hidden');
  goToMove(State.currentIndex, false);
}

function detectMateAlert(fenAfter, evalAfter, moverColor, fenBefore = null, evalBefore = null) {
  if (!fenAfter) return null;
  let gAfter;
  try { gAfter = new Chess(fenAfter); } catch (e) { return null; }
  if (gAfter.in_checkmate()) return null;

  const oppColor = moverColor === 'w' ? 'b' : 'w';
  const moverName = moverColor === 'w' ? 'Białe' : 'Czarne';
  const oppName = oppColor === 'w' ? 'Białe' : 'Czarne';

  const oppMate1 = gAfter.moves({ verbose: true }).find(m => m.san && m.san.endsWith('#'));
  if (oppMate1) {
    return {
      level: 'danger',
      tag: 'MAT W 1',
      text: `${oppName} mogą teraz zamatować w 1 ruchu przez ${oppMate1.san}.`,
      fx: {
        arrows: [{ from: oppMate1.from, to: oppMate1.to, color: 'rgba(250, 65, 45, 0.92)', width: 20 }],
        highlights: [{ sq: oppMate1.to, color: 'rgba(250, 65, 45, 0.36)' }]
      }
    };
  }

  const evMateAfter = evalAfter && evalAfter.mate !== null && evalAfter.mate !== undefined ? evalAfter.mate : null;
  if (evMateAfter !== null && evMateAfter !== 0) {
    const mateForWhite = evMateAfter > 0;
    const steps = Math.abs(evMateAfter);
    const firstUci = evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].uci : null;
    let firstSan = '';
    let firstFx = null;
    if (firstUci && firstUci.length >= 4) {
      const sim = new Chess(fenAfter);
      const mv = sim.move({ from: firstUci.slice(0, 2), to: firstUci.slice(2, 4), promotion: firstUci[4] || 'q' });
      if (mv) {
        firstSan = mv.san;
        firstFx = {
          arrows: [{ from: mv.from, to: mv.to, color: 'rgba(250, 65, 45, 0.9)', width: 19 }],
          highlights: [{ sq: mv.to, color: 'rgba(250, 65, 45, 0.32)' }]
        };
      }
    }
    const oppHasMate = (mateForWhite && oppColor === 'w') || (!mateForWhite && oppColor === 'b');
    if (oppHasMate) {
      return {
        level: 'danger',
        tag: `MAT W ${steps}`,
        text: `${oppName} mają tu forsownego mata w ${steps} ${pluralPL(steps, 'ruchu', 'ruchach', 'ruchach')}${firstSan ? ` (od ${firstSan})` : ''}.`,
        fx: firstFx
      };
    }
  }

  let directThreatMove = null;
  if (!gAfter.in_check()) {
    try {
      const parts = fenAfter.split(' ');
      if (parts.length >= 4) {
        parts[1] = moverColor;
        parts[3] = '-';
        const nullG = new Chess(parts.join(' '));
        directThreatMove = nullG.moves({ verbose: true }).find(m => m.san && m.san.endsWith('#')) || null;
      }
    } catch (e) {}
  }

  if (evMateAfter !== null && evMateAfter !== 0) {
    const mateForWhite = evMateAfter > 0;
    const steps = Math.abs(evMateAfter);
    const moverHasMate = (mateForWhite && moverColor === 'w') || (!mateForWhite && moverColor === 'b');
    if (moverHasMate) {
      return {
        level: 'win',
        tag: `MAT W ${steps}`,
        text: directThreatMove
          ? `${moverName} mają forsownego mata w ${steps} ${pluralPL(steps, 'ruchu', 'ruchach', 'ruchach')} (groźba ${directThreatMove.san}).`
          : `${moverName} mają tu forsownego mata w ${steps} ${pluralPL(steps, 'ruchu', 'ruchach', 'ruchach')}.`,
        fx: directThreatMove ? {
          arrows: [{ from: directThreatMove.from, to: directThreatMove.to, color: 'rgba(129, 182, 76, 0.92)', width: 19 }],
          highlights: [{ sq: directThreatMove.to, color: 'rgba(129, 182, 76, 0.34)' }]
        } : null
      };
    }
  }

  if (directThreatMove) {
    return {
      level: 'warn',
      tag: 'GROŹBA MATA W 1',
      text: `${moverName} grożą teraz matem w 1 ruchu (${directThreatMove.san}).`,
      fx: {
        arrows: [{ from: directThreatMove.from, to: directThreatMove.to, color: 'rgba(246, 191, 52, 0.92)', width: 19 }],
        highlights: [{ sq: directThreatMove.to, color: 'rgba(246, 191, 52, 0.34)' }]
      }
    };
  }

  const evMateBefore = evalBefore && evalBefore.mate !== null && evalBefore.mate !== undefined ? evalBefore.mate : null;
  if (fenBefore && evMateBefore !== null && evMateBefore !== 0) {
    const beforeForMover = (evMateBefore > 0 && moverColor === 'w') || (evMateBefore < 0 && moverColor === 'b');
    if (beforeForMover) {
      const steps = Math.abs(evMateBefore);
      const bestUci = evalBefore.lines && evalBefore.lines[0] ? evalBefore.lines[0].uci : null;
      let bestSan = '';
      let bestFx = null;
      if (bestUci && bestUci.length >= 4) {
        const simB = new Chess(fenBefore);
        const mv = simB.move({ from: bestUci.slice(0, 2), to: bestUci.slice(2, 4), promotion: bestUci[4] || 'q' });
        if (mv) {
          bestSan = mv.san;
          bestFx = {
            arrows: [{ from: mv.from, to: mv.to, color: 'rgba(92, 155, 209, 0.9)', width: 19 }],
            highlights: [{ sq: mv.to, color: 'rgba(92, 155, 209, 0.32)' }]
          };
        }
      }
      return {
        level: 'miss',
        tag: `PRZEOCZONY MAT W ${steps}`,
        text: `W tej pozycji był forsowny mat w ${steps} ${pluralPL(steps, 'ruchu', 'ruchach', 'ruchach')}${bestSan ? ` — wygrywało ${bestSan}` : ''}.`,
        fx: bestFx
      };
    }
  }

  return null;
}

function renderMateThreatBanner() {
  const old = document.getElementById('mate-threat-banner');
  if (old) old.remove();
}

function getMaterialBalanceCp(fen) {
  const vals = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  let g;
  try { g = new Chess(fen); } catch (e) { return 0; }
  let sum = 0;
  const b = g.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p) continue;
      sum += (p.color === 'w' ? 1 : -1) * (vals[p.type] || 0);
    }
  }
  return sum;
}



function buildMateCoachSentence(alertObj) {
  if (!alertObj) return '';
  let fxAttr = '';
  if (alertObj.fx) {
    fxAttr = ` data-coach-fx="${encodeURIComponent(JSON.stringify(alertObj.fx))}"`;
  }
  const cls = alertObj.level === 'danger' ? 'danger' : (alertObj.level === 'win' ? 'win' : (alertObj.level === 'miss' ? 'miss' : 'warn'));
  return ` <span class="coach-mate-inline ${cls}"${fxAttr}>${escapeHtml(alertObj.text)}</span>`;
}




function ensureExpandDotsInCoachHtml(html, deepText) {
  const cleanDeep = String(deepText || '').trim();
  if (!cleanDeep) return html;
  if (/data-coach-expand|coach-more-btn|coach-dots|\.\.\.|•••|…/.test(html)) return html;
  return `${html} <button type="button" class="coach-expand-dots" data-coach-expand="1" title="Rozwiń wyjaśnienie">•••</button>`;
}


function toggleCoachInlineDeep() {
  const box = document.getElementById('coach-inline-deep');
  const entry = (State.exploring && State.exploreEntry) ? State.exploreEntry : getActiveEntry();
  const isCurrentlyOpen = box && !box.classList.contains('hidden');
  renderCoachInlineDeep(entry, !isCurrentlyOpen);
}

function parseJsonAttr(raw) {
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) {}
  try { return JSON.parse(decodeURIComponent(raw)); } catch (e) {}
  return null;
}

function buildMoveFx(mv, tone = 'danger') {
  if (!mv || !mv.from || !mv.to) return null;
  const palette = {
    danger: { a: 'rgba(250, 65, 45, 0.92)', h: 'rgba(250, 65, 45, 0.34)' },
    miss: { a: 'rgba(92, 155, 209, 0.92)', h: 'rgba(92, 155, 209, 0.34)' },
    win: { a: 'rgba(129, 182, 76, 0.92)', h: 'rgba(129, 182, 76, 0.34)' },
    warn: { a: 'rgba(246, 191, 52, 0.92)', h: 'rgba(246, 191, 52, 0.34)' }
  }[tone] || { a: 'rgba(246, 191, 52, 0.92)', h: 'rgba(246, 191, 52, 0.34)' };
  return {
    arrows: [{ from: mv.from, to: mv.to, color: palette.a, width: 19 }],
    highlights: [{ sq: mv.to, color: palette.h }]
  };
}

function resolveMoveSanOnEntry(sanRaw, entry) {
  if (!sanRaw || !entry) return null;
  const clean = String(sanRaw).replace(/[!?.,;:()]+$/g, '').trim();
  if (!clean) return null;
  const cleanCore = clean.replace(/[+#]$/, '');
  const candidates = [
    { fen: entry.fenAfter, tone: 'danger' },
    { fen: entry.fenBefore, tone: 'miss' }
  ];
  for (const item of candidates) {
    if (!item.fen) continue;
    try {
      const g = new Chess(item.fen);
      const exact = g.moves({ verbose: true }).find(
        m => m.san === clean || m.san.replace(/[+#]$/, '') === cleanCore
      );
      if (exact) return { fx: buildMoveFx(exact, item.tone), tone: item.tone };
    } catch (e) {}
  }
  const pvSources = [
    { fen: entry.fenAfter, pv: entry.evalAfter?.lines?.[0]?.pv, tone: 'danger' },
    { fen: entry.fenBefore, pv: entry.evalBefore?.lines?.[0]?.pv, tone: 'miss' }
  ];
  for (const src of pvSources) {
    if (!src.fen || !Array.isArray(src.pv) || !src.pv.length) continue;
    try {
      const sim = new Chess(src.fen);
      for (let i = 0; i < Math.min(8, src.pv.length); i++) {
        const u = src.pv[i];
        if (!u || u.length < 4) break;
        const mv = sim.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
        if (!mv) break;
        if (mv.san === clean || mv.san.replace(/[+#]$/, '') === cleanCore) {
          return { fx: buildMoveFx(mv, src.tone), tone: src.tone };
        }
      }
    } catch (e) {}
  }
  if (entry.moveObj && entry.san && (entry.san === clean || entry.san.replace(/[+#]$/, '') === cleanCore)) {
    return { fx: buildMoveFx(entry.moveObj, 'warn'), tone: 'warn' };
  }
  return null;
}

const COACH_EMBED_SELECTOR = '[data-coach-fx], [data-fx], [data-hover-fx], [data-uci], [data-sq], [data-square], [data-from][data-to], [data-move], [data-san], .coach-kw, .coach-hl, .coach-link, .coach-phrase, .coach-move-ref, .coach-inline-fx';

function resolveCoachEmbedFx(el, entry) {
  if (!el) return null;
  const d = el.dataset || {};

  for (const key of ['coachFx', 'fx', 'hoverFx']) {
    const parsed = parseJsonAttr(d[key]);
    if (parsed && (Array.isArray(parsed.arrows) || Array.isArray(parsed.highlights))) {
      return parsed;
    }
  }

  const from = d.from || (d.uci && d.uci.length >= 4 ? d.uci.slice(0, 2) : null);
  const to = d.to || (d.uci && d.uci.length >= 4 ? d.uci.slice(2, 4) : null);
  if (from && to && /^[a-h][1-8]$/.test(from) && /^[a-h][1-8]$/.test(to)) {
    return {
      arrows: [{ from, to, color: d.color || 'rgba(250, 65, 45, 0.92)', width: 19 }],
      highlights: [{ sq: to, color: 'rgba(250, 65, 45, 0.34)' }]
    };
  }

  const sq = d.sq || d.square || d.target;
  if (sq && /^[a-h][1-8]$/.test(sq)) {
    return {
      arrows: [],
      highlights: [{ sq, color: d.color || 'rgba(246, 191, 52, 0.42)' }]
    };
  }

  const sqList = d.squares || d.highlights;
  if (sqList) {
    const arr = parseJsonAttr(sqList) || String(sqList).split(/[\s,]+/).filter(s => /^[a-h][1-8]$/.test(s));
    if (Array.isArray(arr) && arr.length) {
      return {
        arrows: [],
        highlights: arr.map(item => typeof item === 'string' ? { sq: item, color: 'rgba(246, 191, 52, 0.42)' } : item)
      };
    }
  }

  const moveAttr = d.move || d.san;
  if (moveAttr) {
    const res = resolveMoveSanOnEntry(moveAttr, entry);
    if (res) return res.fx;
  }

  const txt = (el.textContent || '').trim();
  const sanMatch = txt.match(/(^|[^A-Za-z0-9_])(O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?[+#]?|[a-h]x[a-h][1-8](?:=[QRBN])?[+#]?)(?=$|[\s.,;:!?)])/);
  if (sanMatch) {
    const res = resolveMoveSanOnEntry(sanMatch[2], entry);
    if (res) return res.fx;
  }
  const sqMatches = txt.match(/\b([a-h][1-8])\b/g);
  if (sqMatches && sqMatches.length) {
    return {
      arrows: [],
      highlights: [...new Set(sqMatches)].map(s => ({ sq: s, color: 'rgba(246, 191, 52, 0.42)' }))
    };
  }
  return null;
}

function linkifyCoachHtml(rawHtml, entry) {
  const str = String(rawHtml || '');
  if (!str || !entry) return str;
  const host = document.createElement('div');
  host.innerHTML = str;

  const moveRe = /(^|[^A-Za-z0-9_])(O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?[+#]?|[a-h]x[a-h][1-8](?:=[QRBN])?[+#]?|[a-h][1-8](?:=[QRBN])?[+#]?)(?=$|[\s.,;:!?)])/g;

  const walk = (node) => {
    if (node.nodeType === 1) {
      if (node.matches && (node.matches(COACH_EMBED_SELECTOR) || node.matches('button, a'))) return;
      Array.from(node.childNodes).forEach(walk);
      return;
    }
    if (node.nodeType !== 3) return;
    const text = node.nodeValue || '';
    if (!moveRe.test(text)) return;
    moveRe.lastIndex = 0;

    let changed = false;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let m;
    while ((m = moveRe.exec(text)) !== null) {
      const prefix = m[1];
      const token = m[2];
      const resolved = resolveMoveSanOnEntry(token, entry);
      if (!resolved || !resolved.fx) continue;
      if (m.index > lastIdx || prefix) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, m.index) + prefix));
      }
      const sp = document.createElement('span');
      sp.className = `coach-mate-inline ${resolved.tone}`;
      sp.dataset.coachFx = encodeURIComponent(JSON.stringify(resolved.fx));
      sp.textContent = token;
      frag.appendChild(sp);
      lastIdx = m.index + prefix.length + token.length;
      changed = true;
    }
    if (changed) {
      if (lastIdx < text.length) frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      node.parentNode.replaceChild(frag, node);
    }
  };

  Array.from(host.childNodes).forEach(walk);
  return host.innerHTML;
}

function clearAllActiveCoachEmbeds() {
  document.querySelectorAll('.is-active').forEach(el => {
    if (el.matches && el.matches(COACH_EMBED_SELECTOR)) el.classList.remove('is-active');
  });
}

function bindCoachInlineHover(containerEl) {
  if (!containerEl || containerEl.dataset.inlineFxBound) return;
  containerEl.dataset.inlineFxBound = '1';

  const getCurEntry = () => (State.exploring && State.exploreEntry) ? State.exploreEntry : getActiveEntry();

  containerEl.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const sp = e.target.closest(COACH_EMBED_SELECTOR);
    if (!sp) return;
    const fx = resolveCoachEmbedFx(sp, getCurEntry());
    if (fx) {
      State.hoverFx = fx;
      renderArrowsOnly();
    }
  });

  containerEl.addEventListener('pointerout', (e) => {
    if (e.pointerType !== 'mouse') return;
    const sp = e.target.closest(COACH_EMBED_SELECTOR);
    if (!sp) return;
    const pinned = document.querySelector(`${COACH_EMBED_SELECTOR}.is-active`);
    State.hoverFx = pinned ? resolveCoachEmbedFx(pinned, getCurEntry()) : null;
    renderArrowsOnly();
  });

  containerEl.addEventListener('click', (e) => {
    const branchBtn = e.target.closest('[data-branch-play]');
    if (branchBtn) {
      e.preventDefault();
      e.stopPropagation();
      try {
        const data = JSON.parse(decodeURIComponent(branchBtn.dataset.branchPlay));
        startCustomLineExplorer(data.fen, data.pv, data.title || 'Wariant');
      } catch (err) {}
      return;
    }

    const lineNav = e.target.closest('[data-line-nav]');
    if (lineNav && State.lineState) {
      e.preventDefault();
      e.stopPropagation();
      const delta = parseInt(lineNav.dataset.lineNav, 10) || 0;
      renderLineExplorerStep(State.lineState.step + delta, true);
      return;
    }

    const lineChip = e.target.closest('[data-line-step]');
    if (lineChip && State.lineState) {
      e.preventDefault();
      e.stopPropagation();
      const target = parseInt(lineChip.dataset.lineStep, 10);
      if (!isNaN(target)) renderLineExplorerStep(target, true);
      return;
    }

    const moreBtn = e.target.closest('.coach-more-btn');
    if (moreBtn) {
      e.preventDefault();
      e.stopPropagation();
      const box = moreBtn.nextElementSibling;
      if (box && box.classList.contains('coach-more-content')) {
        const isOpen = box.classList.toggle('open');
        moreBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        moreBtn.style.opacity = isOpen ? '0.65' : '1';
        const topSlot = document.getElementById('mobile-review-top');
        if (topSlot) topSlot.classList.toggle('is-expanded', isOpen);
      } else {
        toggleCoachInlineDeep();
      }
      return;
    }

    const dotsBtn = e.target.closest('[data-coach-expand], .coach-dots, .coach-expand-btn');
    if (dotsBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggleCoachInlineDeep();
      return;
    }

    const sp = e.target.closest(COACH_EMBED_SELECTOR);
    if (!sp) return;
    e.preventDefault();
    e.stopPropagation();

    const wasActive = sp.classList.contains('is-active');
    clearAllActiveCoachEmbeds();
    if (wasActive) {
      State.hoverFx = null;
    } else {
      const fx = resolveCoachEmbedFx(sp, getCurEntry());
      if (fx) {
        sp.classList.add('is-active');
        State.hoverFx = fx;
      }
    }
    renderArrowsOnly();
  });
}

function renderCoachInlineDeep(entry, expanded = false) {
  const coachEl = document.getElementById('review-coach-text');
  if (!coachEl || !coachEl.parentElement) return;
  let box = document.getElementById('coach-inline-deep');
  if (!box) {
    box = document.createElement('div');
    box.id = 'coach-inline-deep';
    box.className = 'coach-inline-deep hidden';
    coachEl.insertAdjacentElement('afterend', box);
  }
  bindCoachInlineHover(box);
  if (els.deepBox) bindCoachInlineHover(els.deepBox);

  const deepTxt = entry && entry.explanation && entry.explanation.deepText ? String(entry.explanation.deepText).trim() : '';
  if (expanded && deepTxt) {
    box.innerHTML = linkifyCoachHtml(deepTxt, entry);
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
    box.innerHTML = '';
  }
  const topSlot = document.getElementById('mobile-review-top');
  if (topSlot) topSlot.classList.toggle('is-expanded', Boolean(expanded && deepTxt));
}

function renderPuzzleMaterialOverlay(fen, inPuzzle) {
  const boardCol = document.querySelector('.piotrek-board-col');
  const existingBars = document.querySelectorAll('.pz-mat-bar');
  const existingPills = document.querySelectorAll('.pz-mat-inline');

  if (!inPuzzle || !fen) {
    existingBars.forEach(el => el.remove());
    existingPills.forEach(el => el.remove());
    return;
  }

  let g;
  try { g = new Chess(fen); } catch (e) { return; }

  const vals = { q: 9, r: 5, b: 3, n: 3, p: 1 };
  const startCnt = { q: 1, r: 2, b: 2, n: 2, p: 8 };
  const onBoard = { w: { q: 0, r: 0, b: 0, n: 0, p: 0 }, b: { q: 0, r: 0, b: 0, n: 0, p: 0 } };
  const b = g.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (p && vals[p.type]) onBoard[p.color][p.type]++;
    }
  }

  const matW = ['q','r','b','n','p'].reduce((s, t) => s + onBoard.w[t] * vals[t], 0);
  const matB = ['q','r','b','n','p'].reduce((s, t) => s + onBoard.b[t] * vals[t], 0);
  const diff = matW - matB;

  const glyph = {
    w: { q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
    b: { q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' }
  };

  const buildSideHtml = (color) => {
    const opp = color === 'w' ? 'b' : 'w';
    const adv = color === 'w' ? diff : -diff;
    let icons = '';
    for (const t of ['q', 'r', 'b', 'n', 'p']) {
      const net = Math.max(0, onBoard[color][t] - onBoard[opp][t]);
      if (net > 0) icons += glyph[color][t].repeat(net);
    }
    if (!icons) {
      for (const t of ['q', 'r', 'b', 'n', 'p']) {
        const cap = Math.max(0, startCnt[t] - onBoard[opp][t]);
        if (cap > 0) icons += glyph[color][t].repeat(Math.min(cap, 8));
      }
    }
    const label = color === 'w' ? 'Białe' : 'Czarne';
    const advTag = adv > 0 ? `<span class="pz-mat-adv">+${adv}</span>` : '';
    const dotCls = color === 'w' ? 'w' : 'b';
    return `<span class="pz-mat-side"><span class="pz-mat-dot ${dotCls}"></span><span>${label}</span></span><span class="pz-mat-pieces">${icons || '<span class="pz-mat-eq">=</span>'}</span>${advTag}`;
  };

  const topColor = State.flipped ? 'w' : 'b';
  const botColor = State.flipped ? 'b' : 'w';

  if (!boardCol) return;
  const visiblePlayerBars = Array.from(boardCol.querySelectorAll('.player-bar, .player-row, [id*="player-top"], [id*="player-bot"], [id*="player-bottom"]'))
    .filter((el, idx, arr) => arr.indexOf(el) === idx && !el.contains(els.wrapper) && el.offsetParent !== null);

  if (visiblePlayerBars.length >= 2) {
    existingBars.forEach(el => el.remove());
    const targets = [
      { bar: visiblePlayerBars[0], color: topColor, id: 'pz-mat-inline-top' },
      { bar: visiblePlayerBars[visiblePlayerBars.length - 1], color: botColor, id: 'pz-mat-inline-bot' }
    ];
    targets.forEach(({ bar, color, id }) => {
      let pill = document.getElementById(id);
      if (!pill) {
        pill = document.createElement('div');
        pill.id = id;
        pill.className = 'pz-mat-inline';
        bar.appendChild(pill);
      } else if (pill.parentNode !== bar) {
        bar.appendChild(pill);
      }
      pill.innerHTML = buildSideHtml(color);
    });
    return;
  }

  existingPills.forEach(el => el.remove());
  const anchor = document.getElementById('mobile-eval-board-pair') || els.wrapper;
  if (!anchor || !anchor.parentNode) return;

  let topMat = document.getElementById('pz-mat-bar-top');
  if (!topMat) {
    topMat = document.createElement('div');
    topMat.id = 'pz-mat-bar-top';
    topMat.className = 'pz-mat-bar';
    anchor.parentNode.insertBefore(topMat, anchor);
  }
  let botMat = document.getElementById('pz-mat-bar-bot');
  if (!botMat) {
    botMat = document.createElement('div');
    botMat.id = 'pz-mat-bar-bot';
    botMat.className = 'pz-mat-bar';
    anchor.insertAdjacentElement('afterend', botMat);
  }
  topMat.innerHTML = buildSideHtml(topColor);
  botMat.innerHTML = buildSideHtml(botColor);
}

function snapBoardToMultipleOf8() {
  if (!els.wrapper) return;
  const boardCol = document.querySelector('.piotrek-board-col');
  if (!boardCol || boardCol.offsetParent === null) return;

  const isMobile = window.innerWidth <= 900;
  let target = 640;

  if (isMobile) {
    const evalVisible = els.evalBar && els.evalBar.offsetParent !== null;
    const evalW = evalVisible ? 18 : 0;
    const availW = Math.max(240, (boardCol.clientWidth || (window.innerWidth - 6)) - evalW);
    target = availW;
  } else {
    const evalVisible = els.evalBar && els.evalBar.offsetParent !== null;
    const evalW = evalVisible ? (els.evalBar.offsetWidth || 26) + 10 : 0;
    const maxByH = window.innerHeight - 124;
    const maxByW = window.innerWidth - 455 - evalW;
    target = Math.min(760, maxByH, maxByW);
  }

  const snapped = Math.max(240, Math.floor(target / 8) * 8);
  els.wrapper.style.width = `${snapped}px`;
  els.wrapper.style.height = `${snapped}px`;
  els.wrapper.style.flex = `0 0 ${snapped}px`;

  if (els.evalBar && els.evalBar.offsetParent !== null) {
    els.evalBar.style.height = `${snapped}px`;
  }
}

const MobileLayout = (() => {
  let active = false;
  let boardMounted = false;
  let coachNode = null;
  let coachMarker = null;
  let evalMarker = null;
  let wrapperMarker = null;
  let barMarkers = [];
  let movedBars = [];
  let autoPlayTimer = null;

  const PLAY_SVG = `<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M7 4.8v14.4c0 .9 1 1.4 1.8.9l11.2-7.2c.7-.4.7-1.4 0-1.8L8.8 3.9C8 3.4 7 3.9 7 4.8z"/></svg>`;
  const PAUSE_SVG = `<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>`;

  function findCoachCard() {
    const txt = document.getElementById('review-coach-text');
    if (!txt || !els.viewReview) return null;
    let cur = txt.parentElement;
    while (cur && cur.parentElement && cur.parentElement !== els.viewReview) {
      cur = cur.parentElement;
    }
    return cur && cur.parentElement === els.viewReview ? cur : null;
  }

  function updateAutoPlayBtn() {
    const btn = document.querySelector('#mobile-review-dock [data-mrv-dock="play"]');
    if (!btn) return;
    const playing = Boolean(autoPlayTimer);
    btn.classList.toggle('is-playing', playing);
    btn.title = playing ? 'Zatrzymaj odtwarzanie' : 'Odtwórz partię';
    btn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
    updateAutoPlayBtn();
  }

  function startAutoPlay() {
    if (!State.moves || !State.moves.length) return;
    stopAutoPlay();
    if (State.exploring) returnToGame();
    if (State.currentIndex >= State.moves.length) {
      goToMove(0, false);
    }
    const step = () => {
      if (State.mode !== 'review' || State.exploring || !State.moves.length) {
        stopAutoPlay();
        return;
      }
      if (State.currentIndex >= State.moves.length) {
        stopAutoPlay();
        return;
      }
      goToMove(State.currentIndex + 1, true);
      if (State.currentIndex >= State.moves.length) {
        stopAutoPlay();
      }
    };
    step();
    if (State.currentIndex < State.moves.length) {
      autoPlayTimer = setInterval(step, 950);
    }
    updateAutoPlayBtn();
  }

  function toggleAutoPlay() {
    if (autoPlayTimer) stopAutoPlay();
    else startAutoPlay();
  }

  function mountMobileBoardLayout() {
    if (boardMounted) return;
    const boardCol = document.querySelector('.piotrek-board-col');
    if (!boardCol || !els.evalBar || !els.wrapper) return;

    const bars = Array.from(boardCol.querySelectorAll('.player-bar, .player-row, [id*="player-top"], [id*="player-bot"], [id*="player-bottom"]'))
      .filter((el, idx, arr) => arr.indexOf(el) === idx && !el.contains(els.wrapper) && !el.contains(els.evalBar));

    let pair = document.getElementById('mobile-eval-board-pair');
    if (!pair) {
      pair = document.createElement('div');
      pair.id = 'mobile-eval-board-pair';
      pair.className = 'piotrek-eval-board-pair';
    }

    if (!evalMarker) evalMarker = document.createComment('eval-origin');
    if (!wrapperMarker) wrapperMarker = document.createComment('wrapper-origin');

    if (els.evalBar.parentNode) els.evalBar.parentNode.insertBefore(evalMarker, els.evalBar);
    if (els.wrapper.parentNode) els.wrapper.parentNode.insertBefore(wrapperMarker, els.wrapper);

    pair.appendChild(els.evalBar);
    pair.appendChild(els.wrapper);

    barMarkers = [];
    movedBars = [];
    if (bars.length >= 2) {
      const topBar = bars[0];
      const botBar = bars[bars.length - 1];
      [topBar, botBar].forEach((b, i) => {
        const mk = document.createComment(`pbar-origin-${i}`);
        if (b.parentNode) b.parentNode.insertBefore(mk, b);
        barMarkers.push(mk);
        movedBars.push(b);
      });
      boardCol.insertBefore(topBar, boardCol.firstChild);
      topBar.insertAdjacentElement('afterend', pair);
      pair.insertAdjacentElement('afterend', botBar);
    } else if (wrapperMarker.parentNode) {
      wrapperMarker.parentNode.insertBefore(pair, wrapperMarker);
    } else {
      boardCol.appendChild(pair);
    }

    boardMounted = true;
  }

  function unmountMobileBoardLayout() {
    if (!boardMounted) return;
    if (evalMarker && evalMarker.parentNode && els.evalBar) {
      evalMarker.parentNode.insertBefore(els.evalBar, evalMarker);
      evalMarker.remove();
    }
    if (wrapperMarker && wrapperMarker.parentNode && els.wrapper) {
      wrapperMarker.parentNode.insertBefore(els.wrapper, wrapperMarker);
      wrapperMarker.remove();
    }
    movedBars.forEach((b, i) => {
      const mk = barMarkers[i];
      if (mk && mk.parentNode && b) {
        mk.parentNode.insertBefore(b, mk);
        mk.remove();
      }
    });
    movedBars = [];
    barMarkers = [];
    const pair = document.getElementById('mobile-eval-board-pair');
    if (pair) pair.remove();
    boardMounted = false;
  }

  function ensureMobileNodes() {
    const layoutRoot = document.querySelector('.piotrek-layout-root');
    const boardCol = document.querySelector('.piotrek-board-col');
    if (!layoutRoot || !boardCol) return null;

    let topBar = document.getElementById('mobile-review-header');
    if (!topBar) {
      topBar = document.createElement('div');
      topBar.id = 'mobile-review-header';
      topBar.className = 'mobile-review-slot mobile-rv-header hidden';
      topBar.innerHTML = `
        <button type="button" class="mrv-hdr-btn" data-mrv-act="menu" aria-label="Menu">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <span class="mrv-hdr-title">Przegląd partii</span>
        <button type="button" class="mrv-hdr-btn" data-mrv-act="flip" aria-label="Obróć szachownicę">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/></svg>
        </button>
      `;
      topBar.addEventListener('click', (e) => {
        const b = e.target.closest('[data-mrv-act]');
        if (!b) return;
        e.preventDefault();
        b.blur();
        if (b.dataset.mrvAct === 'menu') {
          stopAutoPlay();
          switchMode('hub');
        } else if (b.dataset.mrvAct === 'flip') {
          State.flipped = !State.flipped;
          renderBoard(false);
        }
      });
      layoutRoot.insertBefore(topBar, boardCol);
    }

    let coachSlot = document.getElementById('mobile-review-top');
    if (!coachSlot) {
      coachSlot = document.createElement('div');
      coachSlot.id = 'mobile-review-top';
      coachSlot.className = 'mobile-review-slot hidden';
      layoutRoot.insertBefore(coachSlot, boardCol);
    }

    let ribbon = document.getElementById('mobile-review-ribbon');
    if (!ribbon) {
      ribbon = document.createElement('div');
      ribbon.id = 'mobile-review-ribbon';
      ribbon.className = 'mobile-review-slot mrv-ribbon hidden';
      ribbon.innerHTML = `
        <button type="button" class="mrv-arrow-btn" data-mrv-nav="-1" aria-label="Poprzedni ruch">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div class="mrv-strip" id="mrv-move-strip"></div>
        <button type="button" class="mrv-arrow-btn" data-mrv-nav="1" aria-label="Następny ruch">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      `;
      ribbon.addEventListener('click', (e) => {
        const nav = e.target.closest('[data-mrv-nav]');
        if (nav) {
          e.preventDefault();
          nav.blur();
          stopAutoPlay();
          const delta = parseInt(nav.dataset.mrvNav, 10) || 0;
          if (State.lineState) renderLineExplorerStep(State.lineState.step + delta, true);
          else goToMove(State.currentIndex + delta, true);
          return;
        }
        const chip = e.target.closest('[data-mrv-ply]');
        if (chip) {
          e.preventDefault();
          chip.blur();
          stopAutoPlay();
          const ply = parseInt(chip.dataset.mrvPly, 10);
          if (!isNaN(ply)) goToMove(ply, true);
        }
      });
      boardCol.insertAdjacentElement('afterend', ribbon);
    }

    let dock = document.getElementById('mobile-review-dock');
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'mobile-review-dock';
      dock.className = 'mobile-review-slot mrv-dock hidden';
      dock.innerHTML = `
        <button type="button" class="mrv-icon-btn" data-mrv-dock="best" title="Najlepszy ruch">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.4z"/></svg>
        </button>
        <button type="button" class="mrv-icon-btn" data-mrv-dock="play" title="Odtwórz partię">
          ${PLAY_SVG}
        </button>
        <button type="button" class="mrv-icon-btn" data-mrv-dock="details" title="Szczegóły i warianty silnika">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        </button>
        <button type="button" class="mrv-next-btn" data-mrv-dock="next">
          <span>Następny</span>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      `;
      dock.addEventListener('click', (e) => {
        const b = e.target.closest('[data-mrv-dock]');
        if (!b) return;
        e.preventDefault();
        b.blur();
        const act = b.dataset.mrvDock;
        if (act === 'best') {
          stopAutoPlay();
          if (els.btnShowBest) els.btnShowBest.click();
        } else if (act === 'play') {
          toggleAutoPlay();
        } else if (act === 'details') {
          stopAutoPlay();
          const panel = document.querySelector('.piotrek-panel-col');
          if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (act === 'next') {
          stopAutoPlay();
          if (State.exploring && State.moves.length > 0 && els.btnReturnGame && !els.btnReturnGame.classList.contains('hidden')) {
            returnToGame();
          } else if (State.lineState) {
            renderLineExplorerStep(State.lineState.step + 1, true);
          } else {
            goToMove(State.currentIndex + 1, true);
          }
        }
      });
      ribbon.insertAdjacentElement('afterend', dock);
    }

    return { topBar, coachSlot, ribbon, dock };
  }

  function renderRibbon() {
    const strip = document.getElementById('mrv-move-strip');
    if (!strip) return;
    if (!State.moves || !State.moves.length) {
      strip.innerHTML = `<span class="mrv-empty">Brak ruchów</span>`;
      return;
    }
    const html = State.moves.map((m, idx) => {
      const ply = idx + 1;
      const isWhite = m.moveObj.color === 'w';
      const numPrefix = isWhite ? `<span class="mrv-num">${Math.floor(idx / 2) + 1}.</span>` : '';
      const activeCls = (!State.exploring && State.currentIndex === ply) ? 'active' : '';
      const badge = m.cls ? `<span class="mrv-badge">${renderBadgeSVG(m.cls, 16)}</span>` : '';
      return `<button type="button" class="mrv-chip ${activeCls}" data-mrv-ply="${ply}">${numPrefix}${badge}<span>${escapeHtml(m.san)}</span></button>`;
    }).join('');
    strip.innerHTML = html;

    const activeEl = strip.querySelector('.mrv-chip.active');
    if (activeEl) {
      const targetLeft = activeEl.offsetLeft - (strip.clientWidth / 2) + (activeEl.clientWidth / 2);
      strip.scrollLeft = Math.max(0, targetLeft);
    }
  }

  function sync() {
    const isMobile = window.innerWidth <= 900;
    const wantMobileReview = isMobile && State.mode === 'review';
    const hideBoardOnMobile = isMobile && ['hub', 'tasks', 'home'].includes(State.mode);
    document.body.classList.toggle('mobile-hide-board', hideBoardOnMobile);

    if (isMobile) mountMobileBoardLayout();
    else unmountMobileBoardLayout();

    const slots = ensureMobileNodes();
    if (!slots) return;

    if (wantMobileReview && !active) {
      coachNode = findCoachCard();
      if (coachNode && coachNode.parentElement) {
        if (!coachMarker) coachMarker = document.createComment('coach-origin');
        coachNode.parentElement.insertBefore(coachMarker, coachNode);
        slots.coachSlot.appendChild(coachNode);
      }
      slots.topBar.classList.remove('hidden');
      slots.coachSlot.classList.remove('hidden');
      slots.ribbon.classList.remove('hidden');
      slots.dock.classList.remove('hidden');
      document.body.classList.add('mobile-review-active');
      active = true;
    } else if (!wantMobileReview && active) {
      stopAutoPlay();
      if (coachNode && coachMarker && coachMarker.parentNode) {
        coachMarker.parentNode.insertBefore(coachNode, coachMarker);
        coachMarker.remove();
      }
      slots.topBar.classList.add('hidden');
      slots.coachSlot.classList.add('hidden');
      slots.ribbon.classList.add('hidden');
      slots.dock.classList.add('hidden');
      document.body.classList.remove('mobile-review-active');
      active = false;
    }

    if (active) {
      renderRibbon();
      updateAutoPlayBtn();
    }
    requestAnimationFrame(snapBoardToMultipleOf8);
  }

  return { sync, renderRibbon, stopAutoPlay };
})();

function refreshEntryPanel(entry) {
  if (!entry) return;
  entry.explanation = buildCoachExplanation(entry);
  enhanceCoachExplanation(entry);
  const coachEl = document.getElementById('review-coach-text');
  const linkedShort = linkifyCoachHtml(entry.explanation.shortHtml, entry);
  coachEl.innerHTML = ensureExpandDotsInCoachHtml(linkedShort, entry.explanation.deepText);
  bindCoachInlineHover(coachEl);
  renderCoachInlineDeep(entry, false);
  els.deepBox.innerHTML = linkifyCoachHtml(entry.explanation.deepText, entry);
  bindCoachInlineHover(els.deepBox);
  renderMateThreatBanner();
}

function scrollChildInsideContainer(container, child) {
  if (!container || !child) return;
  const cRect = container.getBoundingClientRect();
  const elRect = child.getBoundingClientRect();
  const offsetTop = (elRect.top - cRect.top) + container.scrollTop;
  const target = offsetTop - (container.clientHeight / 2) + (child.offsetHeight / 2);
  container.scrollTop = Math.max(0, target);
}

function goToMove(idx, withSound = false, fromKeyJumpAnim = false) {
  if (!fromKeyJumpAnim) cancelKeyJumpAnim();
  exitLineExplorer();
  clearUserDrawings();
  if (Math.abs(idx - State.currentIndex) > 1) State.skipNextAnim = true;
  State.exploring = false; State.exploreChess = null; State.exploreEval = null;
  State.exploreEntry = null; State.exploreHistory = [];
  State.selectedSquare = null; State.hoverFx = null; State.lineFx = null;
  els.btnReturnGame.classList.add('hidden');
  els.deepBox.classList.remove('open');
  if (els.btnAskWhy) els.btnAskWhy.classList.remove('active-details');

  const maxIdx = Math.max(0, State.positions.length - 1);
  State.currentIndex = Math.max(0, Math.min(maxIdx, idx));

  const reachedEndNow = State.analysisComplete && State.moves.length > 0 && State.currentIndex === State.moves.length;
  if (reachedEndNow) {
    State.reviewCompleted = true;
  }

  const entry = getActiveEntry();
  const openingBar = document.getElementById('review-opening-bar');

  if (entry) {
    openingBar.textContent = entry.openingInfo ? entry.openingInfo.name : (State.gameOpeningName || 'Gra środkowa / końcówka');
    renderEvalBar(entry.evalAfter.cp, entry.evalAfter.mate);
    renderEngineLines(entry.fenAfter, entry.evalAfter);
    const meta = CLASS_META[entry.cls] || CLASS_META.good;
    document.getElementById('review-badge-slot').innerHTML = renderBadgeSVG(entry.cls, 26);
    document.getElementById('review-move-title').textContent = `${entry.san} — ${meta.label}`;
    const pill = document.getElementById('review-eval-pill');
    pill.textContent = formatEval(entry.evalAfter.cp, entry.evalAfter.mate);
    pill.classList.toggle('dark', (entry.evalAfter.mate !== null ? entry.evalAfter.mate < 0 : entry.evalAfter.cp < 0));
    refreshEntryPanel(entry);
    setCoachMood(meta.mood);

    if (withSound) {
      if (State.currentIndex === maxIdx && new Chess(entry.fenAfter).in_checkmate()) SoundFX.play('end');
      else if (entry.cls === 'brilliant') SoundFX.play('brilliant');
      else if (entry.cls === 'great') SoundFX.play('great');
      else if (entry.cls === 'blunder') SoundFX.play('blunder');
      else if (entry.san.includes('+')) SoundFX.play('check');
      else if (entry.moveObj.captured) SoundFX.play('capture');
      else if (entry.moveObj.flags.includes('k') || entry.moveObj.flags.includes('q')) SoundFX.play('castle');
      else SoundFX.play('move');
    }
  } else {
    openingBar.textContent = State.gameOpeningName || 'Pozycja startowa';
    const firstEv = State.moves[0] ? State.moves[0].evalBefore : { cp: 20, mate: null, lines: [], depth: 0, engineName: EngineHub.getLabel() };
    renderEvalBar(firstEv.cp, firstEv.mate);
    renderEngineLines(getCurrentFen(), firstEv);
    document.getElementById('review-badge-slot').innerHTML = renderBadgeSVG('best', 26);
    document.getElementById('review-move-title').textContent = 'Pozycja startowa';
    document.getElementById('review-eval-pill').textContent = formatEval(firstEv.cp, firstEv.mate);
    document.getElementById('review-coach-text').textContent = 'Kliknij „Następny”, aby płynnie przejść do pierwszego kluczowego momentu, albo użyj strzałek po jednym ruchu.';
    els.deepBox.innerHTML = 'Przejdź do pierwszego ruchu, aby zobaczyć szczegóły.';
    setCoachMood('neutral');
    renderCoachInlineDeep(null, false);
    renderMateThreatBanner();
  }

  updatePuzzleButtons(reachedEndNow);
  renderBoard(Boolean(entry && withSound));
  updateActiveMoveHighlight();
  if (State.moves.length > 0) renderEvalGraph();
  MobileLayout.renderRibbon();
}

function renderLineExplorerStep(step, withSound = false) {
  const ls = State.lineState;
  if (!ls) return;
  const maxSteps = ls.moves.length;
  const clamped = Math.max(0, Math.min(maxSteps, step));
  ls.step = clamped;

  State.exploreChess = new Chess(ls.positions[clamped]);
  const arrows = [];
  let highlights = [];
  const labelPrefix = ls.title || 'Wariant';
  let titleText = `${labelPrefix} (0/${maxSteps})`;
  let bodyText = `Pozycja wyjściowa wariantu — klikaj <strong>Dalej ▶</strong>, użyj strzałek na klawiaturze albo przesuwaj figury na planszy.`;

  if (clamped > 0) {
    const startIdx = Math.max(0, clamped - 3);
    for (let i = startIdx; i < clamped; i++) {
      const mv = ls.moves[i];
      const isLatest = i === clamped - 1;
      const alpha = isLatest ? 0.94 : (i === clamped - 2 ? 0.45 : 0.24);
      const rgb = isMyMove(mv) ? '129, 182, 76' : '255, 164, 89';
      arrows.push({ from: mv.from, to: mv.to, color: `rgba(${rgb}, ${alpha})`, width: isLatest ? 20 : 14 });
    }
    const curMv = ls.moves[clamped - 1];
    const info = explainLineStep(ls.positions[clamped - 1], curMv, ls.positions[clamped], clamped - 1);
    arrows.push(...info.extraArrows);
    highlights = [{ sq: curMv.from, color: 'rgba(255, 255, 255, 0.16)' }, ...info.extraHl];
    titleText = `${labelPrefix} (${clamped}/${maxSteps}): ${curMv.san}`;
    bodyText = info.text;

    if (clamped === maxSteps) {
      const matStart = materialBalance(ls.positions[0]);
      const matEnd = materialBalance(ls.positions[clamped]);
      const myColor = State.flipped ? 'b' : 'w';
      const swing = myColor === 'w' ? (matEnd.diff - matStart.diff) : (matStart.diff - matEnd.diff);
      if (State.exploreChess.in_checkmate()) bodyText += ` <strong>Koniec wariantu — szach-mat!</strong>`;
      else if (swing !== 0) bodyText += ` <strong>Bilans po wariancie: ${swing > 0 ? '+' + swing : swing} pkt materiału dla Ciebie.</strong>`;
    }

    if (withSound) {
      if (State.exploreChess.in_checkmate()) SoundFX.play('end');
      else if (State.exploreChess.in_check()) SoundFX.play('check');
      else if (curMv.captured) SoundFX.play('capture');
      else if (curMv.flags.includes('k') || curMv.flags.includes('q')) SoundFX.play('castle');
      else SoundFX.play('move');
    }
  }

  if (clamped < maxSteps) {
    const nextMv = ls.moves[clamped];
    arrows.push({ from: nextMv.from, to: nextMv.to, color: 'rgba(92, 139, 176, 0.58)', width: 13 });
    if (clamped === 0) highlights = [{ sq: nextMv.to, color: 'rgba(92, 139, 176, 0.28)' }];
  }

  State.lineFx = { arrows, highlights };

  const chipsHtml = `<div class="line-step-trail">${ls.moves.map((mv, idx) =>
    `<button type="button" class="line-step-chip ${idx + 1 === clamped ? 'cur' : ''}" data-line-step="${idx + 1}">${idx + 1}. ${mv.san}</button>`
  ).join('')}</div>`;

  const navHtml = `<div class="line-nav-bar">
    <button type="button" class="line-nav-btn" data-line-nav="-1" ${clamped <= 0 ? 'disabled' : ''}>◀ Wstecz</button>
    <button type="button" class="line-nav-btn primary" data-line-nav="1" ${clamped >= maxSteps ? 'disabled' : ''}>Dalej ▶</button>
  </div>`;

  document.getElementById('review-move-title').textContent = titleText;
  document.getElementById('review-coach-text').innerHTML = bodyText + chipsHtml + navHtml;
  renderBoard(false);
}

function startCustomLineExplorer(baseFen, uciList, titleLabel = 'Wariant') {
  if (!baseFen || !uciList || !uciList.length) return;
  cancelKeyJumpAnim();
  const sim = new Chess(baseFen);
  const positions = [baseFen];
  const moves = [];
  for (let i = 0; i < Math.min(uciList.length, 12); i++) {
    const u = uciList[i];
    if (!u || u.length < 4) break;
    const mv = sim.move({ from: u.slice(0,2), to: u.slice(2,4), promotion: u[4] || 'q' });
    if (!mv) break;
    moves.push(mv);
    positions.push(sim.fen());
  }
  if (!moves.length) return;

  clearUserDrawings();
  State.hoverFx = null;
  State.exploring = true;
  State.lineState = { baseFen, positions, moves, step: 1, title: titleLabel };
  updatePuzzleButtons(false);
  els.btnReturnGame.classList.remove('hidden');
  els.btnPlayLine.classList.add('playing-line');
  els.btnPlayLine.innerHTML = `${BTN_ICONS.stop}<span>Zamknij wariant</span>`;
  renderLineExplorerStep(1, true);
}

function playBestContinuation() {
  if (State.lineState) { returnToGame(); return; }
  const entry = getActiveEntry();
  const isAlreadyStrong = entry && ['brilliant', 'great', 'best', 'forced'].includes(entry.cls);
  const isBlunderShowPunish = entry && entry.cls === 'blunder' && entry.evalAfter?.lines?.[0]?.pv?.length;
  const useAfterLine = Boolean((isAlreadyStrong || isBlunderShowPunish) && entry.evalAfter?.lines?.[0]?.pv?.length);
  const baseFen = useAfterLine ? entry.fenAfter : (entry ? entry.fenBefore : getCurrentFen());
  const pv = useAfterLine
    ? entry.evalAfter.lines[0].pv
    : (entry && entry.evalBefore.lines[0] ? entry.evalBefore.lines[0].pv : (State.moves[0]?.evalBefore.lines[0]?.pv || []));
  if (!pv.length) return;
  startCustomLineExplorer(baseFen, pv, 'Wariant');
}

async function analyzeGamePgn(pgnText, extraMeta = {}) {
  const parsedMoves = parsePgnWithClocks(pgnText);
  if (!parsedMoves.length) { alert('Nie udało się odczytać partii PGN.'); return; }

  cancelKeyJumpAnim();
  State.analyzing = true;
  State.analysisComplete = false;
  State.reviewCompleted = false;
  State.puzzlesFinished = false;
  updatePuzzleButtons(false);
  exitLineExplorer();
  clearUserDrawings();
  els.overlay.classList.remove('finishing');
  els.overlay.classList.add('active');
  els.analysisBar.style.width = '3%';
  els.analysisStatus.textContent = 'Przygotowywanie pozycji...';

  try {
    await EngineHub.resetGame();
    const initialSec = parseTimeControlInitial(extraMeta.timeControl || extractPgnTag(pgnText, 'TimeControl'));
    State.gameMeta = {
      white: extraMeta.white || extractPgnTag(pgnText, 'White') || 'Białe',
      black: extraMeta.black || extractPgnTag(pgnText, 'Black') || 'Czarne',
      whiteElo: extraMeta.whiteElo || extractPgnTag(pgnText, 'WhiteElo') || '',
      blackElo: extraMeta.blackElo || extractPgnTag(pgnText, 'BlackElo') || '',
      whiteAvatar: extraMeta.whiteAvatar || null,
      blackAvatar: extraMeta.blackAvatar || null,
      whiteFlag: extraMeta.whiteFlag || '🇵🇱',
      blackFlag: extraMeta.blackFlag || '🇵🇱',
      initialClockSec: initialSec,
      result: extraMeta.result || extractPgnTag(pgnText, 'Result') || '*',
      termination: extraMeta.termination || extractPgnTag(pgnText, 'Termination') || '',
      whiteResult: extraMeta.whiteResult || '',
      blackResult: extraMeta.blackResult || ''
    };
    if (typeof extraMeta.flip === 'boolean') State.flipped = extraMeta.flip;
    State.playerColor = State.flipped ? 'b' : 'w';

    const replay = new Chess();
    const positions = [replay.fen()];
    const clocksAtPly = [{ w: initialSec, b: initialSec }];
    const legalCounts = [];
    let curW = initialSec, curB = initialSec;

    for (const item of parsedMoves) {
      legalCounts.push(replay.moves().length);
      replay.move(item.move);
      positions.push(replay.fen());
      if (item.clockSec !== null) { if (item.move.color === 'w') curW = item.clockSec; else curB = item.clockSec; }
      clocksAtPly.push({ w: curW, b: curB });
    }

    const depthMode = document.getElementById('depth-select-quick').value || 'standard';
    const evals = [];
    for (let i = 0; i < positions.length; i++) {
      els.analysisBar.style.width = Math.round(((i + 1) / positions.length) * 86) + '%';
      els.analysisStatus.textContent = `Analiza pozycji ${i + 1} z ${positions.length}...`;
      evals.push(await EngineHub.analyze(positions[i], depthMode));
    }

    const analyzedMoves = [], sanPrefix = [], historyMoves = [];
    let lastConfirmedOpening = null, lastAnyOpening = null;

    const fenFreq = {};
    const startKey = positions[0].split(' ').slice(0, 4).join(' ');
    fenFreq[startKey] = 1;
    for (let i = 0; i < parsedMoves.length; i++) {
      const mv = parsedMoves[i].move;
      const prevMv = i > 0 ? parsedMoves[i - 1].move : null;
      const prevEntry = i > 0 ? analyzedMoves[i - 1] : null;
      const prevCls = prevEntry ? prevEntry.cls : null;
      sanPrefix.push(mv.san);
      const matched = i < 36 ? matchOpeningSequence(sanPrefix, positions[i + 1]) : null;
      if (matched) { lastAnyOpening = matched; if (!matched.isHint) lastConfirmedOpening = matched; }
      const moverRating = mv.color === 'w' ? State.gameMeta.whiteElo : State.gameMeta.blackElo;
      const isGambitBook = Boolean(matched && matched.isExactBook && matched.isGambit);

      let res = classifyMove({
        moveObj: mv, prevMoveObj: prevMv, prevCls,
        fenBefore: positions[i], fenAfter: positions[i + 1],
        evalBefore: evals[i], evalAfter: evals[i + 1],
        inBook: Boolean(matched && matched.isExactBook),
        isGambitBook, legalCount: legalCounts[i], moverRating
      });

      const afterKey = positions[i + 1].split(' ').slice(0, 4).join(' ');
      fenFreq[afterKey] = (fenFreq[afterKey] || 0) + 1;
      const isFinalRepetition = i === parsedMoves.length - 1 && (
        String(State.gameMeta.whiteResult).toLowerCase() === 'repetition' ||
        String(State.gameMeta.blackResult).toLowerCase() === 'repetition' ||
        /repetition/i.test(State.gameMeta.termination || '')
      );
      res = postProcessClassification(res, {
        moveObj: mv,
        fenBefore: positions[i],
        fenAfter: positions[i + 1],
        evalBefore: evals[i],
        evalAfter: evals[i + 1],
        isRepetitionDraw: fenFreq[afterKey] >= 3 || isFinalRepetition,
        prevOwnEntry: i >= 2 ? analyzedMoves[i - 2] : null,
        prevOppEntry: i >= 1 ? analyzedMoves[i - 1] : null
      });

      const motifsData = detectRichMotifs({
        ply: i + 1, moveObj: mv, prevEntry, fenBefore: positions[i], fenAfter: positions[i + 1],
        evalBefore: evals[i], evalAfter: evals[i + 1], cls: res.cls, wpAfter: res.wpAfter,
        isSimpleRecapture: res.isSimpleRecapture, causedStalemate: res.causedStalemate,
        missedMateIn: res.missedMateIn, missedFreePiece: res.missedFreePiece,
        isForced: res.isForced, lostMateAllowed: res.lostMateAllowed, historyMoves
      });

      analyzedMoves.push({
        drawBlunderType: res.drawBlunderType || null,
        unfixedBlunder: Boolean(res.unfixedBlunder),
        situation30: res.situation30 || null,
        queenTempoOnly: Boolean(res.queenTempoOnly),
        ply: i + 1, san: mv.san, moveObj: mv, fenBefore: positions[i], fenAfter: positions[i + 1],
        evalBefore: evals[i], evalAfter: evals[i + 1], cls: res.cls, epLoss: res.epLoss,
        cpLoss: res.cpLoss, sac: res.sac, wpBefore: res.wpBefore, wpAfter: res.wpAfter,
        beforeCpForMover: res.beforeCpForMover, secondGap: res.secondGap, secondCpForMover: res.secondCpForMover,
        legalCount: legalCounts[i], isSimpleRecapture: res.isSimpleRecapture,
        isEqualValueCapture: res.isEqualValueCapture, lostMateAllowed: res.lostMateAllowed,
        alreadyDeadLost: res.alreadyDeadLost, alreadyBeingMated: res.alreadyBeingMated,
        allowedMate: res.allowedMate, walkedIntoMate3: res.walkedIntoMate3, isGambitBook,
        openingInfo: matched || lastConfirmedOpening || lastAnyOpening, motifsData, deepBranches: null
      });
      historyMoves.push(mv);
    }

    const keyMoves = analyzedMoves.filter(e => e.cls === 'brilliant' || e.cls === 'great' || e.cls === 'blunder');
    for (let k = 0; k < keyMoves.length; k++) {
      const km = keyMoves[k];
      els.analysisBar.style.width = Math.round(86 + ((k + 1) / Math.max(1, keyMoves.length)) * 13) + '%';
      els.analysisStatus.textContent = `Dogłębna analiza wariantów (${km.san})...`;
      await computeDeepBranchesForKeyMove(km);
    }

    for (let i = 0; i < analyzedMoves.length; i++) {
      analyzedMoves[i].explanation = buildCoachExplanation(analyzedMoves[i]);
      enhanceCoachExplanation(analyzedMoves[i]);
    }

    State.positions = positions;
    State.clocksAtPly = clocksAtPly;
    State.moves = analyzedMoves;
    State.gameOpeningName = (lastConfirmedOpening || lastAnyOpening)?.name || 'Niestandardowe otwarcie';
    State.currentIndex = 0;
    State.summaryStats = computeSummaryStats();
    PuzzleTrainer.generateFromGame(State.moves, State.positions, State.summaryStats, State.playerColor);
    State.analyzing = false;
    State.analysisComplete = true;
    State.reviewCompleted = false;
    State.puzzlesFinished = false;

    els.analysisBar.style.width = '100%';
    els.analysisStatus.innerHTML = `<span class="analysis-done-pill">✓ Analiza zakończona!</span>`;
    SoundFX.play('done');

    await new Promise(r => setTimeout(r, 1250));
    els.overlay.classList.add('finishing');
    await new Promise(r => setTimeout(r, 420));
    els.overlay.classList.remove('active', 'finishing');

    renderMoveList();
    renderSummary();
    switchMode('summary');
    goToMove(0, false);
    triggerSummaryRevealAnimation();
  } catch (err) {
    console.error('Błąd analizy:', err);
    State.analyzing = false;
    State.analysisComplete = false;
    State.reviewCompleted = false;
    updatePuzzleButtons(false);
    els.overlay.classList.remove('active', 'finishing');
    alert('Błąd podczas analizy partii: ' + (err && err.message ? err.message : err));
  }
}

function countryToFlag(countryUrl) {
  if (!countryUrl) return '🌍';
  const code = countryUrl.split('/').pop().toUpperCase();
  return code.length === 2 ? String.fromCodePoint(...[...code].map(ch => 127397 + ch.charCodeAt(0))) : '🌍';
}

function extractMoveCountFromPgn(pgn) {
  if (!pgn || typeof pgn !== 'string') return 0;
  const body = pgn
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/\([^)]*\)/g, ' ');
  let maxMove = 0;
  const re = /(?:^|\s)(\d+)\.(?:\.\.)?\s*[A-Za-zO]/g;
  let m;
  while ((m = re.exec(body)) !== null) {
    const n = parseInt(m[1], 10);
    if (n > maxMove) maxMove = n;
  }
  return maxMove;
}

function formatMovesPl(n) {
  const num = Math.max(0, Math.floor(Number(n) || 0));
  if (num === 0) return '0 ruchów';
  if (num === 1) return '1 ruch';
  const mod10 = num % 10;
  const mod100 = num % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${num} ruchy`;
  return `${num} ruchów`;
}

function formatTimeControlLabel(tc) {
  if (!tc) return '';
  const raw = String(tc);
  if (raw.includes('/')) {
    const days = Math.round((parseInt(raw.split('/')[1], 10) || 86400) / 86400);
    return `${days}d`;
  }
  const parts = raw.split('+');
  const baseSec = parseInt(parts[0], 10) || 0;
  const incSec = parseInt(parts[1], 10) || 0;
  const mins = baseSec >= 60 ? (baseSec % 60 === 0 ? `${baseSec / 60}` : `${(baseSec / 60).toFixed(1)}`) : `${baseSec}s`;
  return incSec > 0 ? `${mins}+${incSec}` : (baseSec >= 60 ? `${mins} min` : mins);
}

function formatGameTimeAgo(endTimeSec) {
  if (!endTimeSec) return '';
  const diffSec = Math.max(0, Math.floor(Date.now() / 1000) - endTimeSec);
  if (diffSec < 3600) return `${Math.max(1, Math.floor(diffSec / 60))} min temu`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} godz. temu`;
  if (diffSec < 86400 * 7) return `${Math.floor(diffSec / 86400)} dn. temu`;
  return new Date(endTimeSec * 1000).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' });
}

function translateChessComResult(resCode) {
  const map = {
    checkmated: 'Mat',
    resigned: 'Poddanie',
    timeout: 'Na czas',
    abandoned: 'Porzucenie',
    agreed: 'Remis',
    stalemate: 'Pat',
    repetition: 'Powtórzenie',
    insufficient: 'Brak materiału',
    '50move': '50 ruchów',
    timevsinsufficient: 'Czas vs materiał'
  };
  return map[String(resCode || '').toLowerCase()] || '';
}

function getTimeClassSvg(tc) {
  if (tc === 'bullet') {
    return `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13L13 2Z"/></svg>`;
  }
  if (tc === 'blitz') {
    return `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12.5 2C9.5 5 8 7.6 8 10.5c0 2.3 1.4 4.2 3.3 5-1-.9-1.3-2.2-.8-3.4.4-1 1.2-1.8 1.9-2.6.5 1.4 1.8 2.4 2.4 3.8.5 1.1.4 2.5-.4 3.5 2.4-1.1 4.1-3.6 4.1-6.5 0-3.7-2.4-6.7-6-8.3zM12 22c-3.9 0-7-2.8-7-6.8 0-1.6.5-3.1 1.4-4.4-.2 2.2.9 4.2 2.7 5.2-.1.5-.1 1 0 1.5.5 1.7 2 2.7 3.7 2.5 1.6-.2 2.9-1.4 3.1-3 .8 1.2 1.1 2.4 1.1 3.6 0 0-.8 1.4-5 1.4z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/></svg>`;
}

function renderGamesSkeleton() {
  const panelEl = document.getElementById('cc-games-panel');
  if (!panelEl) return;
  panelEl.classList.remove('hidden');
  const listEl = document.getElementById('cc-games-list') || panelEl.querySelector('.cc-games-list');
  if (!listEl) return;
  listEl.innerHTML = Array.from({ length: 5 }, (_, i) => `
    <div class="cc-game-skeleton" style="--i:${i}">
      <span class="cc-skel-pill"></span>
      <div class="cc-skel-lines">
        <span class="cc-skel-line w60"></span>
        <span class="cc-skel-line w40"></span>
      </div>
      <span class="cc-skel-moves"></span>
    </div>
  `).join('');
}

function buildSmoothSvgPath(coords) {
  if (!coords || coords.length < 2) return '';
  if (coords.length === 2) {
    return `M ${coords[0].x} ${coords[0].y} L ${coords[1].x} ${coords[1].y}`;
  }
  const n = coords.length;
  const dx = [], dy = [], m = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = coords[i + 1].x - coords[i].x;
    dy[i] = coords[i + 1].y - coords[i].y;
    m[i] = dx[i] !== 0 ? dy[i] / dx[i] : 0;
  }
  const t = new Array(n).fill(0);
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) {
    t[i] = (m[i - 1] * m[i] <= 0) ? 0 : (m[i - 1] + m[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) {
      t[i] = 0;
      t[i + 1] = 0;
    } else {
      const a = t[i] / m[i];
      const b = t[i + 1] / m[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const s = 3 / h;
        t[i] = s * a * m[i];
        t[i + 1] = s * b * m[i];
      }
    }
  }
  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const step = dx[i] / 3;
    const c1x = +(coords[i].x + step).toFixed(2);
    const c1y = +(coords[i].y + t[i] * step).toFixed(2);
    const c2x = +(coords[i + 1].x - step).toFixed(2);
    const c2y = +(coords[i + 1].y - t[i + 1] * step).toFixed(2);
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${coords[i + 1].x} ${coords[i + 1].y}`;
  }
  return d;
}

function renderRichProfileCard() {
  const cardEl = document.getElementById('cc-profile-card');
  if (!cardEl || !State.ccProfile) return;
  const { profile, stats, flag, user } = State.ccProfile;
  const games = Array.isArray(State.ccGames) ? State.ccGames : [];
  const activeFilter = State.ccFilter || 'all';

  const titleBadge = profile.title ? `<span class="cc-title-badge">${escapeHtml(profile.title)}</span>` : '';
  const leagueBadge = profile.league ? `<span class="cc-league-badge">${escapeHtml(profile.league)}</span>` : '';
  const joinedStr = profile.joined ? new Date(profile.joined * 1000).toLocaleDateString('pl-PL', { month: 'short', year: 'numeric' }) : '';

  const pinSvg = `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>`;
  const calSvg = `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`;
  const usrSvg = `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.3-3.2 4-4.8 7-4.8s5.7 1.6 7 4.8"/></svg>`;

  const bioItems = [
    profile.name ? `<span class="cc-bio-chip strong">${escapeHtml(profile.name)}</span>` : '',
    profile.location ? `<span class="cc-bio-chip">${pinSvg}<span>${escapeHtml(profile.location)}</span></span>` : '',
    joinedStr ? `<span class="cc-bio-chip">${calSvg}<span>Od ${joinedStr}</span></span>` : '',
    typeof profile.followers === 'number' ? `<span class="cc-bio-chip">${usrSvg}<span>${profile.followers}</span></span>` : ''
  ].filter(Boolean);

  const ratingDefs = [
    { key: 'rapid', lbl: 'Rapid', obj: stats && stats.chess_rapid, col: '#8ec755' },
    { key: 'blitz', lbl: 'Blitz', obj: stats && stats.chess_blitz, col: '#f6bf34' },
    { key: 'bullet', lbl: 'Bullet', obj: stats && stats.chess_bullet, col: '#ff7a59' },
    { key: 'tactics', lbl: 'Zadania', obj: stats && stats.tactics ? { last: stats.tactics.highest, best: stats.tactics.highest } : null, col: '#5ca9e6' }
  ].filter(r => r.obj && r.obj.last && r.obj.last.rating);

  const ratingCards = ratingDefs.map((r, idx) => {
    const peak = r.obj.best && r.obj.best.rating ? r.obj.best.rating : null;
    const rec = r.obj.record;
    const recTxt = rec ? `${rec.win}W • ${rec.loss}P` : (peak ? `Max ${peak}` : '');
    const peakTxt = rec && peak ? `Max ${peak}` : '';
    const clickable = r.key !== 'tactics';
    const isActiveTile = clickable && activeFilter === r.key;
    return `
      <div class="cc-elo-tile ${clickable ? 'is-clickable' : ''} ${isActiveTile ? 'is-active' : ''}" style="--tile-col:${r.col};--i:${idx};" ${clickable ? `data-cc-tc="${r.key}"` : ''}>
        <div class="cc-elo-top">
          <span class="cc-elo-ico" style="color:${r.col};">${getTimeClassSvg(r.key)}</span>
          <span class="cc-elo-lbl">${r.lbl}</span>
          ${peakTxt ? `<span class="cc-elo-peak">${peakTxt}</span>` : ''}
        </div>
        <div class="cc-elo-val">${r.obj.last.rating}</div>
        <div class="cc-elo-sub">${recTxt}</div>
      </div>
    `;
  }).join('');

  let chartSectionHtml = `
    <div class="cc-chart-block cc-chart-loading-box">
      <div class="cc-chart-pulse-bar"></div>
      <div class="cc-chart-loading">Pobieram wykres i ostatnie partie...</div>
    </div>
  `;

  if (games.length > 0) {
    let targetTc = activeFilter;
    if (targetTc === 'all') {
      const tcCounts = {};
      games.forEach(g => { if (g.time_class) tcCounts[g.time_class] = (tcCounts[g.time_class] || 0) + 1; });
      const topTc = Object.entries(tcCounts).sort((a, b) => b[1] - a[1])[0];
      targetTc = topTc ? topTc[0] : 'rapid';
    }
    const pool = activeFilter === 'all' ? games : games.filter(g => g.time_class === activeFilter);
    const chartPool = games.filter(g => g.time_class === targetTc).slice(0, 25).reverse();

    const formBadges = pool.slice(0, 10).map((g, idx) => {
      const isW = g.white.username.toLowerCase() === user;
      const res = isW ? g.white.result : g.black.result;
      const outcome = res === 'win' ? 'win' : (['agreed','stalemate','repetition','insufficient','50move','timevsinsufficient'].includes(res) ? 'draw' : 'loss');
      const sym = outcome === 'win' ? 'W' : (outcome === 'draw' ? '½' : 'P');
      const mvCnt = extractMoveCountFromPgn(g.pgn);
      return `<span class="cc-form-dot ${outcome}" style="--i:${idx};" title="${outcome === 'win' ? 'Wygrana' : outcome === 'draw' ? 'Remis' : 'Przegrana'}${mvCnt ? ` • ${formatMovesPl(mvCnt)}` : ''}">${sym}</span>`;
    }).join('');

    let totalW = 0, totalD = 0, totalL = 0, totalMoves = 0, movedGames = 0;
    pool.forEach(g => {
      const isW = g.white.username.toLowerCase() === user;
      const res = isW ? g.white.result : g.black.result;
      if (res === 'win') totalW++;
      else if (['agreed','stalemate','repetition','insufficient','50move','timevsinsufficient'].includes(res)) totalD++;
      else totalL++;
      const mc = extractMoveCountFromPgn(g.pgn);
      if (mc > 0) { totalMoves += mc; movedGames++; }
    });
    const tot = Math.max(1, totalW + totalD + totalL);
    const wPct = Math.round((totalW / tot) * 100);
    const dPct = Math.round((totalD / tot) * 100);
    const lPct = Math.max(0, 100 - wPct - dPct);
    const avgMoves = movedGames ? Math.round(totalMoves / movedGames) : 0;

    let svgHtml = '';
    let deltaHtml = '';
    if (chartPool.length >= 2) {
      const pts = chartPool.map(g => {
        const isW = g.white.username.toLowerCase() === user;
        const rating = Number(isW ? g.white.rating : g.black.rating) || 0;
        const res = isW ? g.white.result : g.black.result;
        const outcome = res === 'win' ? 'win' : (['agreed','stalemate','repetition','insufficient','50move','timevsinsufficient'].includes(res) ? 'draw' : 'loss');
        const dt = g.end_time ? new Date(g.end_time * 1000).toLocaleDateString('pl-PL') : '';
        return { rating, outcome, dt };
      }).filter(p => p.rating > 0);

      if (pts.length >= 2) {
        const minR = Math.min(...pts.map(p => p.rating));
        const maxR = Math.max(...pts.map(p => p.rating));
        const pad = Math.max(10, Math.round((maxR - minR) * 0.18));
        const lo = minR - pad, hi = maxR + pad;
        const span = Math.max(1, hi - lo);
        const W = 440, H = 98, px = 14, py = 14;
        const coords = pts.map((p, i) => {
          const x = px + (i / (pts.length - 1)) * (W - px * 2);
          const y = H - py - ((p.rating - lo) / span) * (H - py * 2);
          return { ...p, x: +x.toFixed(1), y: +y.toFixed(1) };
        });
        const smoothLineD = buildSmoothSvgPath(coords);
        const smoothAreaD = `${smoothLineD} L ${coords[coords.length - 1].x} ${H - py} L ${coords[0].x} ${H - py} Z`;
        const delta = pts[pts.length - 1].rating - pts[0].rating;
        const lineCol = delta >= 0 ? '#8ec755' : '#ff6b6b';
        let pathLen = 0;
        for (let i = 1; i < coords.length; i++) {
          pathLen += Math.hypot(coords[i].x - coords[i - 1].x, coords[i].y - coords[i - 1].y);
        }
        pathLen = Math.ceil(pathLen * 1.18) + 20;
        deltaHtml = `<span class="cc-delta-pill ${delta >= 0 ? 'up' : 'down'}">${delta >= 0 ? '+' : ''}${delta} Elo • ${targetTc.toUpperCase()}</span>`;
        const dots = coords.map((c, idx) => {
          const dc = c.outcome === 'win' ? '#8ec755' : (c.outcome === 'draw' ? '#b8b4ae' : '#fa412d');
          return `<circle class="cc-chart-dot" style="--i:${idx};" cx="${c.x}" cy="${c.y}" r="3.4" fill="${dc}" stroke="#191816" stroke-width="1.3"><title>${c.rating} Elo • ${c.dt}</title></circle>`;
        }).join('');
        svgHtml = `
          <div class="cc-chart-svg-wrap">
            <div class="cc-chart-yaxis"><span>${maxR}</span><span>${Math.round((maxR + minR) / 2)}</span><span>${minR}</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="cc-chart-svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="ccEloGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="${lineCol}" stop-opacity="0.38"/>
                  <stop offset="100%" stop-color="${lineCol}" stop-opacity="0.01"/>
                </linearGradient>
              </defs>
              <line x1="${px}" y1="${py}" x2="${W - px}" y2="${py}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 3"/>
              <line x1="${px}" y1="${H / 2}" x2="${W - px}" y2="${H / 2}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3 3"/>
              <line x1="${px}" y1="${H - py}" x2="${W - px}" y2="${H - py}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 3"/>
              <path class="cc-chart-area" d="${smoothAreaD}" fill="url(#ccEloGrad)"/>
              <path class="cc-chart-line" style="--path-len:${pathLen};" d="${smoothLineD}" fill="none" stroke="${lineCol}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
              ${dots}
            </svg>
          </div>
        `;
      }
    }

    chartSectionHtml = `
      <div class="cc-chart-block">
        <div class="cc-chart-head">
          <span class="cc-chart-title">Forma (${pool.length} ost. partii${avgMoves ? ` • śr. ${formatMovesPl(avgMoves)}` : ''})</span>
          ${deltaHtml}
        </div>
        ${svgHtml}
        <div class="cc-form-row">
          <div class="cc-form-strip">${formBadges || '<span style="font-size:11px;color:#9c9790;">Brak partii w tym tempie</span>'}</div>
          <span class="cc-wdl-txt"><b class="w">${wPct}% W</b> &bull; <b class="d">${dPct}% R</b> &bull; <b class="l">${lPct}% P</b></span>
        </div>
        <div class="cc-wdl-bar">
          <span class="w" style="width:${wPct}%"></span>
          <span class="d" style="width:${dPct}%"></span>
          <span class="l" style="width:${lPct}%"></span>
        </div>
      </div>
    `;
  }

  cardEl.classList.add('cc-rich-card', 'visible', 'expanded');
  cardEl.innerHTML = `
    <div class="cc-rich-glow"></div>
    <div class="cc-rich-top">
      <div class="cc-rich-avatar">
        ${profile.avatar ? `<img src="${profile.avatar}" alt="">` : escapeHtml(profile.username[0].toUpperCase())}
      </div>
      <div class="cc-rich-ident">
        <div class="cc-rich-name-row">
          ${titleBadge}
          <span class="cc-rich-username">${escapeHtml(profile.username)}</span>
          <span class="cc-rich-flag">${flag}</span>
          ${leagueBadge}
        </div>
        <div class="cc-bio-row">${bioItems.length ? bioItems.join('') : '<span class="cc-bio-chip">Gracz Chess.com</span>'}</div>
      </div>
    </div>
    <div class="cc-elo-grid">${ratingCards || '<div style="font-size:12px;color:#9d9891;">Brak aktywnych rankingów</div>'}</div>
    ${chartSectionHtml}
  `;

  if (!cardEl.dataset.richBound) {
    cardEl.dataset.richBound = '1';
    cardEl.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-cc-tc]');
      if (!tile) {
        e.stopImmediatePropagation();
        return;
      }
      e.stopImmediatePropagation();
      const tc = tile.dataset.ccTc;
      State.ccFilter = (State.ccFilter === tc) ? 'all' : tc;
      document.querySelectorAll('.cc-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.tc === State.ccFilter));
      renderRichProfileCard();
      renderChessComGamesList();
    }, true);
  }
}

function decorateChessComGamesList() {
  if (!State.ccProfile || !Array.isArray(State.ccGames)) return;
  const panelEl = document.getElementById('cc-games-panel');
  if (!panelEl) return;
  panelEl.classList.remove('hidden');

  const listEl = document.getElementById('cc-games-list') || panelEl.querySelector('.cc-games-list');
  if (!listEl) return;

  const user = State.ccProfile.user;
  const filtered = State.ccFilter === 'all'
    ? State.ccGames
    : State.ccGames.filter(g => g.time_class === State.ccFilter);

  const items = Array.from(listEl.children);
  if (!items.length || items.length !== filtered.length) return;

  const stepsSvg = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l6-6 4 4 6-8"/><path d="M16 7h4v4"/></svg>`;
  const chevSvg = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`;

  items.forEach((el, idx) => {
    const g = filtered[idx];
    if (!g) return;
    const isW = g.white.username.toLowerCase() === user;
    const me = isW ? g.white : g.black;
    const opp = isW ? g.black : g.white;
    const outcome = me.result === 'win'
      ? 'win'
      : (['agreed','stalemate','repetition','insufficient','50move','timevsinsufficient'].includes(me.result) ? 'draw' : 'loss');
    const sym = outcome === 'win' ? 'W' : (outcome === 'draw' ? '½' : 'P');
    const termRaw = outcome === 'win' ? opp.result : me.result;
    const termTxt = translateChessComResult(termRaw);
    const moveCount = extractMoveCountFromPgn(g.pgn);
    const tcLabel = formatTimeControlLabel(g.time_control);
    const timeAgo = formatGameTimeAgo(g.end_time);

    const existingBtn = el.querySelector('button');
    el.classList.add('cc-game-card', `is-${outcome}`);
    el.style.setProperty('--i', String(idx));

    el.innerHTML = `
      <div class="cc-gc-badge ${outcome}">${sym}</div>
      <div class="cc-gc-main">
        <div class="cc-gc-top">
          <span class="cc-gc-color ${isW ? 'w' : 'b'}" title="${isW ? 'Grałeś białymi' : 'Grałeś czarnymi'}"></span>
          <span class="cc-gc-opp">vs <b>${escapeHtml(opp.username)}</b></span>
          <span class="cc-gc-elo">(${opp.rating || '?'})</span>
        </div>
        <div class="cc-gc-meta">
          <span class="cc-gc-tc">${getTimeClassSvg(g.time_class)}<span>${escapeHtml(tcLabel || g.time_class || '')}</span></span>
          ${termTxt ? `<span class="cc-gc-sep">•</span><span>${escapeHtml(termTxt)}</span>` : ''}
          ${timeAgo ? `<span class="cc-gc-sep">•</span><span>${escapeHtml(timeAgo)}</span>` : ''}
        </div>
      </div>
      <div class="cc-gc-right">
        <span class="cc-gc-moves" title="Liczba ruchów w partii">${stepsSvg}<span>${formatMovesPl(moveCount)}</span></span>
        <span class="cc-gc-go">${chevSvg}</span>
      </div>
    `;

    if (existingBtn) {
      existingBtn.className = 'cc-gc-hidden-btn';
      el.appendChild(existingBtn);
      if (!el.dataset.proxyClickBound) {
        el.dataset.proxyClickBound = '1';
        el.addEventListener('click', (ev) => {
          if (ev.target === existingBtn) return;
          existingBtn.click();
        });
      }
    }
  });
}

async function searchChessComProfile() {
  const raw = document.getElementById('cc-username').value.trim();
  const statusEl = document.getElementById('cc-status');
  const cardEl = document.getElementById('cc-profile-card');
  const panelEl = document.getElementById('cc-games-panel');
  if (!raw) { statusEl.textContent = 'Wpisz nick gracza z Chess.com.'; return; }

  const user = raw.toLowerCase();
  statusEl.textContent = `Szukam profilu „${raw}”...`;
  cardEl.classList.remove('visible', 'expanded');
  panelEl.classList.add('hidden');
  State.ccProfile = null;
  State.ccGames = [];

  try {
    const [profRes, statsRes, archRes] = await Promise.all([
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(user)}`),
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(user)}/stats`),
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(user)}/games/archives`)
    ]);
    if (!profRes.ok) throw new Error('Nie znaleziono takiego gracza.');
    const profile = await profRes.json();
    const stats = statsRes.ok ? await statsRes.json() : {};
    const flag = countryToFlag(profile.country);
    State.ccProfile = { profile, stats, flag, user };

    renderRichProfileCard();
    renderGamesSkeleton();
    statusEl.textContent = `Pobieram ostatnie partie gracza ${profile.username}...`;

    if (!archRes.ok) throw new Error('Brak dostępu do archiwum.');
    const archives = (await archRes.json()).archives || [];
    let games = [];
    for (let i = archives.length - 1; i >= 0 && games.length < 40; i--) {
      const gRes = await fetch(archives[i]);
      if (!gRes.ok) continue;
      games = games.concat(((await gRes.json()).games || []).filter(g => g.pgn && g.rules === 'chess').reverse());
    }
    State.ccGames = games.slice(0, 40);
    if (!State.ccGames.length) throw new Error('Brak standardowych partii.');

    State.ccFilter = 'all';
    document.querySelectorAll('.cc-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.tc === 'all'));
    panelEl.classList.remove('hidden');
    renderRichProfileCard();
    renderChessComGamesList();
    statusEl.textContent = `Ostatnie partie (${State.ccGames.length}) — kliknij dowolną, aby uruchomić przegląd:`;
  } catch (err) {
    statusEl.textContent = 'Błąd: ' + err.message;
  }
}

async function loadGamesForSelectedProfile(forceOpen = true) {
  if (!State.ccProfile) return;
  const { profile, user } = State.ccProfile;
  const statusEl = document.getElementById('cc-status');
  const cardEl = document.getElementById('cc-profile-card');
  const panelEl = document.getElementById('cc-games-panel');

  if (State.ccGames.length > 0) {
    panelEl.classList.remove('hidden');
    cardEl.classList.add('expanded');
    renderRichProfileCard();
    renderChessComGamesList();
    return;
  }

  statusEl.textContent = `Pobieram ostatnie partie gracza ${profile.username}...`;
  cardEl.classList.add('expanded');
  renderGamesSkeleton();

  try {
    const archRes = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(user)}/games/archives`);
    if (!archRes.ok) throw new Error('Brak dostępu do archiwum.');
    const archives = (await archRes.json()).archives || [];
    let games = [];
    for (let i = archives.length - 1; i >= 0 && games.length < 40; i--) {
      const gRes = await fetch(archives[i]);
      if (!gRes.ok) continue;
      games = games.concat(((await gRes.json()).games || []).filter(g => g.pgn && g.rules === 'chess').reverse());
    }
    State.ccGames = games.slice(0, 40);
    if (!State.ccGames.length) throw new Error('Brak standardowych partii.');
    State.ccFilter = 'all';
    document.querySelectorAll('.cc-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.tc === 'all'));
    panelEl.classList.remove('hidden');
    renderRichProfileCard();
    renderChessComGamesList();
    statusEl.textContent = `Ostatnie partie (${State.ccGames.length}) — kliknij dowolną, aby uruchomić przegląd:`;
  } catch (err) {
    statusEl.textContent = 'Błąd: ' + err.message;
  }
}


function renderChessComGamesList() {
  const listEl = document.getElementById('cc-games-list');
  if (!State.ccProfile) return;
  const { profile, flag, user } = State.ccProfile;
  const filtered = State.ccFilter === 'all' ? State.ccGames : State.ccGames.filter(g => g.time_class === State.ccFilter);
  listEl.innerHTML = '';
  if (!filtered.length) { listEl.innerHTML = `<div class="panel-hint" style="padding:10px 4px;">Brak partii w tym tempie.</div>`; return; }

  filtered.forEach((g) => {
    const isWhite = g.white.username.toLowerCase() === user;
    const userRes = isWhite ? g.white.result : g.black.result;
    const outcome = userRes === 'win' ? 'win' : (['agreed','stalemate','repetition','insufficient','50move','timevsinsufficient'].includes(userRes) ? 'draw' : 'loss');
    const item = document.createElement('div');
    item.className = 'cc-game-item';
    item.innerHTML = `
      <div class="cc-game-players">
        <span>⬜ ${escapeHtml(g.white.username)} (${g.white.rating}) vs ⬛ ${escapeHtml(g.black.username)} (${g.black.rating})</span>
        <span class="cc-game-sub">${g.time_class.toUpperCase()} &bull; ${formatClockDisplay(parseTimeControlInitial(g.time_control))} &bull; ${g.end_time ? new Date(g.end_time * 1000).toLocaleDateString('pl-PL') : ''}</span>
      </div>
      <span class="cc-result-pill ${outcome}">${outcome === 'win' ? 'Wygrana' : outcome === 'draw' ? 'Remis' : 'Przegrana'}</span>`;
    item.addEventListener('click', () => {
      analyzeGamePgn(g.pgn, {
        white: g.white.username, black: g.black.username,
        whiteElo: String(g.white.rating || ''), blackElo: String(g.black.rating || ''),
        whiteAvatar: isWhite ? (profile.avatar || null) : null, blackAvatar: !isWhite ? (profile.avatar || null) : null,
        whiteFlag: isWhite ? flag : '🌍', blackFlag: !isWhite ? flag : '🌍',
        timeControl: g.time_control, flip: !isWhite,
        whiteResult: g.white.result || '', blackResult: g.black.result || ''
      });
    });
    listEl.appendChild(item);
  });
  decorateChessComGamesList();
}

function bindBoardRightClickDrawing() {
  els.wrapper.addEventListener('contextmenu', (e) => e.preventDefault());
  els.board.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button !== 2) return;
    const sqEl = e.target.closest('.square');
    if (!sqEl) return;
    e.preventDefault();
    State.rmbStart = sqEl.dataset.sq;
    State.rmbCurrent = sqEl.dataset.sq;
    State.rmbColor = pickRmbColor(e);
    renderArrowsOnly();
  });
  window.addEventListener('pointermove', (e) => {
    if (!State.rmbStart) return;
    const sqEl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.square');
    const sq = sqEl ? sqEl.dataset.sq : null;
    if (sq && sq !== State.rmbCurrent) { State.rmbCurrent = sq; renderArrowsOnly(); }
  });
  window.addEventListener('pointerup', (e) => {
    if (!State.rmbStart || e.button !== 2) return;
    const sqEl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.square');
    const endSq = (sqEl && sqEl.dataset.sq) || State.rmbCurrent || State.rmbStart;
    const startSq = State.rmbStart, col = State.rmbColor;
    State.rmbStart = null; State.rmbCurrent = null;
    if (startSq === endSq) {
      const idx = State.userCircles.findIndex(c => c.sq === endSq);
      if (idx !== -1) State.userCircles.splice(idx, 1);
      else State.userCircles.push({ sq: endSq, color: col });
    } else {
      const idx = State.userArrows.findIndex(a => a.from === startSq && a.to === endSq);
      if (idx !== -1) State.userArrows.splice(idx, 1);
      else State.userArrows.push({ from: startSq, to: endSq, color: col });
    }
    renderArrowsOnly();
  });
}

function bindEvents() {
  bindBoardRightClickDrawing();
  PuzzleTrainer.bind();
  observePuzzleCompletion();
  ensureStepNextNavButton();

  document.getElementById('btn-open-home').addEventListener('click', () => {
    cancelKeyJumpAnim();
    if (typeof ModesHub !== 'undefined' && ModesHub.isActive()) ModesHub.exit('hub');
    else if (PuzzleTrainer.isActive()) PuzzleTrainer.exit('hub');
    else { exitLineExplorer(); switchMode('hub'); }
  });

  document.querySelectorAll('.home-tab').forEach((tab) => {
    tab.addEventListener('click', () => setHomeTab(tab.dataset.tab));
  });

  document.getElementById('btn-fetch-cc').addEventListener('click', searchChessComProfile);
  document.getElementById('cc-username').addEventListener('keydown', (e) => { if (e.key === 'Enter') searchChessComProfile(); });
  document.getElementById('cc-profile-card').addEventListener('click', loadGamesForSelectedProfile);
  document.getElementById('cc-filter-row').addEventListener('click', (e) => {
    const btn = e.target.closest('.cc-filter-btn');
    if (!btn) return;
    State.ccFilter = btn.dataset.tc;
    document.querySelectorAll('.cc-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderRichProfileCard();
    renderChessComGamesList();
  });

  document.getElementById('pgn-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { document.getElementById('pgn-input').value = reader.result; };
    reader.readAsText(file);
  });

  document.getElementById('btn-analyze-pgn').addEventListener('click', () => {
    const pgn = document.getElementById('pgn-input').value.trim();
    if (!pgn) { alert('Wklej zapis PGN albo wczytaj plik PGN.'); return; }
    analyzeGamePgn(pgn, { flip: false });
  });

  document.getElementById('btn-start-review').addEventListener('click', () => {
    switchMode('review');
    if (State.currentIndex === 0 && State.moves.length > 0) goToMove(1, true);
  });

  document.getElementById('sum-class-rows').addEventListener('click', (e) => {
    const btn = e.target.closest('.class-count-btn.clickable');
    if (!btn) return;
    const targetPly = parseInt(btn.dataset.jump, 10);
    if (!isNaN(targetPly) && targetPly > 0) { switchMode('review'); goToMove(targetPly, true); }
  });

  document.getElementById('btn-to-summary').addEventListener('click', () => {
    cancelKeyJumpAnim();
    if (State.moves.length > 0) switchMode('summary');
  });
  document.getElementById('btn-nav-first').addEventListener('click', () => {
    cancelKeyJumpAnim();
    switchMode('review');
    goToMove(0, false);
  });
  document.getElementById('btn-nav-prev').addEventListener('click', () => {
    cancelKeyJumpAnim();
    switchMode('review');
    if (State.lineState) renderLineExplorerStep(State.lineState.step - 1, true);
    else goToMove(State.currentIndex - 1, true);
  });
  document.getElementById('btn-nav-next').addEventListener('click', () => {
    switchMode('review');
    if (State.lineState) renderLineExplorerStep(State.lineState.step + 1, true);
    else animateToNextKeyMove();
  });
  document.getElementById('btn-nav-last').addEventListener('click', () => {
    cancelKeyJumpAnim();
    switchMode('review');
    goToMove(State.positions.length - 1, true);
  });

  document.getElementById('btn-flip').addEventListener('click', () => {
    State.flipped = !State.flipped;
    State.hoverFx = null;
    if (PuzzleTrainer.isActive()) { renderBoard(false); return; }
    if (typeof ModesHub !== 'undefined' && ModesHub.isActive()) { renderBoard(false); return; }
    if (State.lineState) { renderLineExplorerStep(State.lineState.step, false); return; }
    const entry = getActiveEntry();
    const ev = State.exploring && State.exploreEval ? State.exploreEval : (entry ? entry.evalAfter : (State.moves[0]?.evalBefore || { cp: 0, mate: null }));
    renderEvalBar(ev.cp, ev.mate);
    if (entry && !State.exploring) refreshEntryPanel(entry);
    renderBoard(false);
  });

  document.getElementById('btn-sound').addEventListener('click', (e) => {
    const next = !SoundFX.isEnabled();
    SoundFX.setEnabled(next);
    e.currentTarget.style.opacity = next ? '1' : '0.4';
  });

  document.getElementById('btn-settings').addEventListener('click', (e) => { e.stopPropagation(); document.getElementById('settings-popover').classList.toggle('open'); });
  document.addEventListener('click', (e) => {
    const pop = document.getElementById('settings-popover');
    if (!pop.contains(e.target) && !e.target.closest('#btn-settings')) pop.classList.remove('open');
  });

  document.getElementById('theme-select').addEventListener('change', (e) => {
    document.body.classList.remove('theme-wood', 'theme-tournament');
    if (e.target.value === 'wood') document.body.classList.add('theme-wood');
    if (e.target.value === 'tournament') document.body.classList.add('theme-tournament');
  });

  document.getElementById('depth-select').addEventListener('change', (e) => { document.getElementById('depth-select-quick').value = e.target.value; });
  document.getElementById('depth-select-quick').addEventListener('change', (e) => { document.getElementById('depth-select').value = e.target.value; });

  document.getElementById('btn-toggle-extra-rows').addEventListener('click', (e) => {
    const extras = document.querySelectorAll('.extra-row');
    const isCollapsed = extras.length && extras[0].classList.contains('collapsed');
    extras.forEach(r => r.classList.toggle('collapsed', !isCollapsed));
    e.currentTarget.style.transform = isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)';
  });

  els.btnShowBest.addEventListener('click', () => {
    State.showBestArrow = !State.showBestArrow;
    els.btnShowBest.classList.toggle('active-best', State.showBestArrow);
    renderArrowsOnly();
  });

  els.btnPlayLine.addEventListener('click', playBestContinuation);
  els.btnReturnGame.addEventListener('click', returnToGame);
  if (els.btnAskWhy) {
    els.btnAskWhy.addEventListener('click', () => {
      const open = els.deepBox.classList.toggle('open');
      els.btnAskWhy.classList.toggle('active-details', open);
    });
  }

  const reviewView = document.getElementById('view-review');
  bindCoachInlineHover(document.getElementById('review-coach-text'));
  if (els.deepBox) bindCoachInlineHover(els.deepBox);

  document.getElementById('btn-toggle-explore').addEventListener('click', () => {
    cancelKeyJumpAnim();
    if (typeof ModesHub !== 'undefined' && ModesHub.isActive()) { ModesHub.exit('hub'); return; }
    if (PuzzleTrainer.isActive()) { PuzzleTrainer.exit('summary'); return; }
    switchMode(State.moves.length === 0 ? 'hub' : (State.mode === 'summary' ? 'review' : 'summary'));
  });

  document.getElementById('eval-graph').addEventListener('click', (e) => {
    if (!State.moves.length) return;
    cancelKeyJumpAnim();
    const rect = e.currentTarget.getBoundingClientRect();
    switchMode('review');
    goToMove(Math.round(((e.clientX - rect.left) / rect.width) * State.moves.length), true);
  });

  window.addEventListener('keydown', (e) => {
    if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === 'f' || e.key === 'F') { document.getElementById('btn-flip').click(); return; }
    if (PuzzleTrainer.isActive()) {
      if (e.key === 'Escape') PuzzleTrainer.exit('review');
      return;
    }
    if (typeof ModesHub !== 'undefined' && ModesHub.isActive()) {
      if (e.key === 'Escape') ModesHub.exit('tasks');
      return;
    }
    if (e.key === 'Escape' && State.lineState) { returnToGame(); return; }
    if (!State.moves.length) return;
    if (e.key === 'ArrowRight') {
      cancelKeyJumpAnim();
      switchMode('review');
      if (State.lineState) renderLineExplorerStep(State.lineState.step + 1, true);
      else goToMove(State.currentIndex + 1, true);
    } else if (e.key === 'ArrowLeft') {
      cancelKeyJumpAnim();
      switchMode('review');
      if (State.lineState) renderLineExplorerStep(State.lineState.step - 1, true);
      else goToMove(State.currentIndex - 1, true);
    } else if (e.key === 'Home') {
      cancelKeyJumpAnim();
      switchMode('review');
      goToMove(0, false);
    } else if (e.key === 'End') {
      cancelKeyJumpAnim();
      switchMode('review');
      goToMove(State.positions.length - 1, true);
    }
  });
}

(async function boot() {
  injectExtraStyles();
  removeQaAndAiPanels();
  enhanceActionButtons();
  ensureStartHubViews();
  ensurePuzzleButtons();
  ensureMaterialContainers();
  ensureEvalTooltip();
  ensureAnimationSettingToggle();
  MobileLayout.sync();
  window.addEventListener('resize', () => { MobileLayout.sync(); snapBoardToMultipleOf8(); });
  requestAnimationFrame(snapBoardToMultipleOf8);
  State.positions = [new Chess().fen()];
  State.clocksAtPly = [{ w: 600, b: 600 }];
  setCoachMood('neutral');
  bindEvents();
  if (typeof Accounts !== 'undefined') Accounts.init();
  if (typeof ModesHub !== 'undefined') ModesHub.bind();
  if (typeof Accounts !== 'undefined') {
    Accounts.onAuthChange(() => {
      updatePuzzleButtons(false);
      renderStartHubView();
      renderTasksHubView();
      if (!Accounts.isLoggedIn()) {
        if (typeof ModesHub !== 'undefined' && ModesHub.isActive()) ModesHub.exit('hub');
        if (PuzzleTrainer.isActive()) PuzzleTrainer.exit('review');
      }
    });
  }
  switchMode('hub');
  renderEvalBar(0, null);
  renderBoard(false);
  await EngineHub.init();
})();