const LocalEngine = (() => {
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
  const PST = {
    p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,27,27,10,5,5, 0,0,0,22,22,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
    n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
    b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
    r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
    q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
    k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
  };

  function evaluate(game) {
    if (game.in_checkmate()) return game.turn() === 'w' ? -99999 : 99999;
    if (game.in_draw() || game.in_stalemate() || game.in_threefold_repetition()) return 0;
    const b = game.board();
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p) continue;
        const idx = p.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
        const v = VAL[p.type] + (PST[p.type][idx] || 0);
        score += p.color === 'w' ? v : -v;
      }
    }
    return game.turn() === 'w' ? score : -score;
  }

  function orderMoves(moves) {
    return moves.sort((a, b) => {
      const sa = (a.captured ? VAL[a.captured] * 10 - VAL[a.piece] : 0) + (a.promotion ? 800 : 0) + (a.san.includes('+') ? 60 : 0);
      const sb = (b.captured ? VAL[b.captured] * 10 - VAL[b.piece] : 0) + (b.promotion ? 800 : 0) + (b.san.includes('+') ? 60 : 0);
      return sb - sa;
    });
  }

  function quiesce(game, alpha, beta, qd) {
    const stand = evaluate(game);
    if (stand >= beta) return beta;
    if (stand > alpha) alpha = stand;
    if (qd <= 0) return alpha;
    const caps = orderMoves(game.moves({ verbose: true }).filter(m => m.captured || m.promotion));
    for (let i = 0; i < caps.length; i++) {
      game.move(caps[i]);
      const sc = -quiesce(game, -beta, -alpha, qd - 1);
      game.undo();
      if (sc >= beta) return beta;
      if (sc > alpha) alpha = sc;
    }
    return alpha;
  }

  function negamax(game, depth, alpha, beta) {
    if (game.in_checkmate()) return -90000 - depth * 100;
    if (game.in_draw() || game.in_stalemate()) return 0;
    if (depth <= 0) return quiesce(game, alpha, beta, 3);
    const moves = orderMoves(game.moves({ verbose: true }));
    let best = -Infinity;
    for (let i = 0; i < moves.length; i++) {
      game.move(moves[i]);
      const val = -negamax(game, depth - 1, -beta, -alpha);
      game.undo();
      if (val > best) best = val;
      if (val > alpha) alpha = val;
      if (alpha >= beta) break;
    }
    return best;
  }

  function analyze(fen, depth = 3) {
    const game = new Chess(fen);
    const turnSign = game.turn() === 'w' ? 1 : -1;
    if (game.game_over()) {
      const mate = game.in_checkmate() ? (game.turn() === 'w' ? -1 : 1) : null;
      return { lines: [], cp: mate ? mate * 10000 : 0, mate, depth: 0, engineName: 'Lokalny' };
    }
    const moves = orderMoves(game.moves({ verbose: true }));
    const scored = [];
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      game.move(m);
      const sc = game.in_checkmate() ? 95000 : -negamax(game, Math.max(1, depth - 1), -100000, 100000);
      const replyMoves = game.game_over() ? [] : orderMoves(game.moves({ verbose: true })).slice(0, 1);
      const pv = [m.from + m.to + (m.promotion || '')];
      if (replyMoves.length) pv.push(replyMoves[0].from + replyMoves[0].to + (replyMoves[0].promotion || ''));
      game.undo();
      const whiteCp = sc * turnSign;
      const isMate = Math.abs(sc) > 80000;
      const mateIn = isMate ? (sc > 0 ? 1 : -1) * turnSign : null;
      scored.push({
        uci: m.from + m.to + (m.promotion || ''),
        san: m.san,
        cp: isMate ? (whiteCp > 0 ? 10000 : -10000) : Math.max(-3500, Math.min(3500, whiteCp)),
        mate: mateIn,
        pv
      });
    }
    scored.sort((a, b) => (b.cp - a.cp) * turnSign);
    const top = scored.slice(0, 3);
    return {
      lines: top,
      cp: top[0] ? top[0].cp : 0,
      mate: top[0] ? top[0].mate : null,
      depth,
      engineName: 'Lokalny Alpha-Beta'
    };
  }

  return { analyze };
})();

const EngineHub = (() => {
  let worker = null;
  let useStockfish = false;
  let engineLabel = 'Stockfish';
  let pendingResolve = null;
  let exactLines = {};
  let boundLines = {};
  let reachedDepth = 0;
  let activeTurnSign = 1;
  let searchTimer = null;

  function setStatus(txt, ok = true) {
    const el = document.getElementById('engine-status-pill');
    const tag = document.getElementById('analysis-engine-tag');
    if (el) {
      el.textContent = txt;
      el.style.color = ok ? '#96bc4b' : '#f7c631';
    }
    if (tag) {
      tag.textContent = txt;
      tag.style.color = ok ? '#96bc4b' : '#f7c631';
    }
  }

  function handshakeWorker(w, timeoutMs) {
    return new Promise((resolve) => {
      const to = setTimeout(() => resolve(false), timeoutMs);
      w.onmessage = (e) => {
        const line = String(e.data || '');
        if (line.includes('uciok')) {
          w.postMessage('setoption name MultiPV value 3');
          w.postMessage('setoption name Hash value 32');
          w.postMessage('isready');
        } else if (line.includes('readyok')) {
          clearTimeout(to);
          resolve(true);
        }
      };
      w.onerror = () => {
        clearTimeout(to);
        resolve(false);
      };
      w.postMessage('uci');
    });
  }

  async function tryLocalWorker(path) {
    try {
      const res = await fetch(path, { method: 'HEAD' });
      const ct = res.headers.get('content-type') || '';
      if (!res.ok || ct.includes('text/html')) return null;
      const w = new Worker(path);
      const ok = await handshakeWorker(w, 12000);
      if (ok) return w;
      w.terminate();
      return null;
    } catch (e) {
      return null;
    }
  }

  async function tryNnueWorker(jsUrl, wasmUrl) {
    try {
      const res = await fetch(jsUrl);
      if (!res.ok) return null;
      const jsCode = await res.text();
      if (!jsCode || jsCode.length < 10000) return null;
      const patch = `
        (function() {
          var targetWasm = ${JSON.stringify(wasmUrl)};
          var origFetch = self.fetch.bind(self);
          self.fetch = function(input, init) {
            var url = typeof input === 'string' ? input : (input && input.url ? input.url : '');
            if (url.indexOf('.wasm') !== -1) return origFetch(targetWasm, { mode: 'cors' });
            return origFetch(input, init);
          };
          var origOpen = self.XMLHttpRequest && self.XMLHttpRequest.prototype.open;
          if (origOpen) {
            self.XMLHttpRequest.prototype.open = function(method, url) {
              if (typeof url === 'string' && url.indexOf('.wasm') !== -1) arguments[1] = targetWasm;
              return origOpen.apply(this, arguments);
            };
          }
        })();
      `;
      const blob = new Blob([patch + '\n' + jsCode], { type: 'application/javascript' });
      const blobUrl = URL.createObjectURL(blob);
      const w = new Worker(blobUrl);
      const ok = await handshakeWorker(w, 15000);
      if (ok) return w;
      w.terminate();
      URL.revokeObjectURL(blobUrl);
      return null;
    } catch (e) {
      return null;
    }
  }

  async function tryPureJsWorker(url) {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const code = await res.text();
      if (!code || code.length < 50000) return null;
      const blob = new Blob([code], { type: 'application/javascript' });
      const w = new Worker(URL.createObjectURL(blob));
      const ok = await handshakeWorker(w, 5000);
      if (ok) return w;
      w.terminate();
      return null;
    } catch (e) {
      return null;
    }
  }

  async function init() {
    const localFiles = [
      { path: './stockfish-19-lite-single.js', label: 'Stockfish 19 NNUE Lite (lokalny)' },
      { path: './stockfish-18-lite-single.js', label: 'Stockfish 18 NNUE Lite (lokalny)' }
    ];
    for (const lf of localFiles) {
      const w = await tryLocalWorker(lf.path);
      if (w) {
        worker = w;
        useStockfish = true;
        engineLabel = lf.label;
        worker.onmessage = handleMsg;
        setStatus(`${engineLabel} (Multi-PV 3)`, true);
        return true;
      }
    }

    const nnueCandidates = [
      {
        js: 'https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-lite-single.js',
        wasm: 'https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-lite-single.wasm',
        label: 'Stockfish 19 NNUE Lite'
      },
      {
        js: 'https://unpkg.com/stockfish@19.0.1/bin/stockfish-19-lite-single.js',
        wasm: 'https://unpkg.com/stockfish@19.0.1/bin/stockfish-19-lite-single.wasm',
        label: 'Stockfish 19 NNUE Lite'
      }
    ];
    for (const c of nnueCandidates) {
      const w = await tryNnueWorker(c.js, c.wasm);
      if (w) {
        worker = w;
        useStockfish = true;
        engineLabel = c.label;
        worker.onmessage = handleMsg;
        setStatus(`${engineLabel} (Multi-PV 3)`, true);
        return true;
      }
    }

    const legacyUrls = [
      'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js',
      'https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js'
    ];
    for (const url of legacyUrls) {
      const w = await tryPureJsWorker(url);
      if (w) {
        worker = w;
        useStockfish = true;
        engineLabel = 'Stockfish 10';
        worker.onmessage = handleMsg;
        setStatus(`${engineLabel} (Multi-PV 3)`, true);
        return true;
      }
    }

    useStockfish = false;
    engineLabel = 'Lokalny Alpha-Beta';
    setStatus('Tryb offline: silnik lokalny', false);
    return false;
  }

  function resetGame() {
    if (useStockfish && worker) {
      worker.postMessage('ucinewgame');
    }
    return Promise.resolve();
  }

  function handleMsg(e) {
    const line = String(e.data || '');
    if (line.startsWith('info ') && line.includes(' score ') && line.includes(' pv ')) {
      const isBound = line.includes('upperbound') || line.includes('lowerbound');
      const dMatch = line.match(/\bdepth (\d+)/);
      const curD = dMatch ? parseInt(dMatch[1], 10) : 0;
      const mpvMatch = line.match(/multipv (\d+)/);
      const idx = mpvMatch ? parseInt(mpvMatch[1], 10) : 1;
      const cpMatch = line.match(/score cp (-?\d+)/);
      const mateMatch = line.match(/score mate (-?\d+)/);
      const pvMatch = line.match(/ pv (.+)$/);
      if (pvMatch) {
        const pv = pvMatch[1].trim().split(/\s+/).slice(0, 14);
        let cp = 0;
        let mate = null;
        if (mateMatch) {
          mate = parseInt(mateMatch[1], 10) * activeTurnSign;
          cp = mate > 0 ? 10000 : -10000;
        } else if (cpMatch) {
          cp = parseInt(cpMatch[1], 10) * activeTurnSign;
        }
        const entry = { uci: pv[0], cp, mate, pv, depth: curD };
        if (!isBound) {
          if (curD > reachedDepth) reachedDepth = curD;
          exactLines[idx] = entry;
        } else {
          boundLines[idx] = entry;
        }
      }
    } else if (line.startsWith('bestmove')) {
      if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
      const ordered = [
        exactLines[1] || boundLines[1],
        exactLines[2] || boundLines[2],
        exactLines[3] || boundLines[3]
      ].filter(Boolean);
      const res = {
        lines: ordered,
        cp: ordered[0] ? ordered[0].cp : 0,
        mate: ordered[0] ? ordered[0].mate : null,
        depth: reachedDepth || (ordered[0] ? ordered[0].depth : 0),
        engineName: engineLabel
      };
      const fn = pendingResolve;
      pendingResolve = null;
      if (fn) fn(res);
    }
  }

  function analyze(fen, mode = 'standard') {
    const g = new Chess(fen);
    if (g.game_over()) {
      const m = g.in_checkmate() ? (g.turn() === 'w' ? -1 : 1) : null;
      return Promise.resolve({ lines: [], cp: m ? m * 10000 : 0, mate: m, depth: 0, engineName: engineLabel });
    }
    if (!useStockfish || !worker) {
      const d = (mode === 'deep' || mode === 'ultra') ? 3 : 2;
      return new Promise((resolve) => {
        setTimeout(() => resolve(LocalEngine.analyze(fen, d)), 6);
      });
    }
    const sfDepth = mode === 'branch' ? 10 : mode === 'fast' ? 12 : mode === 'ultra' ? 19 : mode === 'deep' ? 18 : 15;
    const timeoutMs = mode === 'branch' ? 1400 : mode === 'fast' ? 4000 : mode === 'ultra' ? 9000 : mode === 'deep' ? 12000 : 7500;
    return new Promise((resolve) => {
      if (pendingResolve) {
        worker.postMessage('stop');
        pendingResolve({ lines: [], cp: 0, mate: null, depth: reachedDepth, engineName: engineLabel });
      }
      exactLines = {};
      boundLines = {};
      reachedDepth = 0;
      activeTurnSign = g.turn() === 'w' ? 1 : -1;
      pendingResolve = resolve;
      worker.postMessage('position fen ' + fen);
      worker.postMessage('go depth ' + sfDepth);
      searchTimer = setTimeout(() => {
        if (pendingResolve) worker.postMessage('stop');
      }, timeoutMs);
    });
  }

  return { init, resetGame, newGame: resetGame, analyze, isStockfish: () => useStockfish, getLabel: () => engineLabel };
})();

const PIECE_VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

function describeMoveNatural(fen, uci, form = 'inf') {
  if (!uci || uci.length < 4) return form === 'inf' ? 'wykonać ten ruch' : 'gra ten ruch';
  const g = new Chess(fen);
  const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
  if (!m) return uci;
  const isMate = g.in_checkmate();
  const isCheck = g.in_check();
  const v = {
    castle: form === '2nd' ? 'robisz' : form === '3rd' ? 'robi' : 'zrobić',
    mate: form === '2nd' ? 'matujesz' : form === '3rd' ? 'matuje' : 'zamatować',
    give: form === '2nd' ? 'dajesz' : form === '3rd' ? 'daje' : 'dać',
    promo: form === '2nd' ? 'promujesz' : form === '3rd' ? 'promuje' : 'promować',
    take: form === '2nd' ? 'zbijasz' : form === '3rd' ? 'zbija' : 'zbić',
    play: form === '2nd' ? 'grasz' : form === '3rd' ? 'gra' : 'zagrać'
  };
  if (m.flags.includes('k')) return `${v.castle} krótką roszadę`;
  if (m.flags.includes('q')) return `${v.castle} długą roszadę`;
  if (isMate) {
    return m.captured
      ? `${v.mate}, bijąc ${pf(m.captured, 'acc')} na ${m.to} ${pf(m.piece, 'ins')}`
      : `${v.give} mata ${pf(m.piece, 'ins')} na ${m.to}`;
  }
  if (m.promotion) {
    return `${v.promo} piona na ${m.to} na ${pf(m.promotion, 'acc')}`;
  }
  if (m.captured) {
    const chk = isCheck ? ' z szachem' : '';
    return `${v.take} ${pf(m.captured, 'acc')} na ${m.to} ${pf(m.piece, 'ins')}${chk}`;
  }
  if (isCheck) {
    return `${v.give} szacha ${pf(m.piece, 'ins')} na ${m.to}`;
  }
  return `${v.play} ${pf(m.piece, 'ins')} na ${m.to}`;
}

function winProbFromCp(cp, mate, rating = 1200) {
  if (mate !== null && mate !== undefined) return mate > 0 ? 100 : 0;
  const clamped = Math.max(-2500, Math.min(2500, cp));
  const elo = Math.max(400, Math.min(2600, parseInt(rating, 10) || 1200));
  const k = 0.00335 + ((elo - 400) / 2200) * 0.00065;
  return 50 + 50 * (2 / (1 + Math.exp(-k * clamped)) - 1);
}

function formatEval(cp, mate) {
  if (mate !== null && mate !== undefined) return (mate > 0 ? '+' : '-') + 'M' + Math.abs(mate);
  const v = (cp / 100).toFixed(1);
  return cp > 5 ? '+' + v : (cp < -5 ? v : '0.0');
}

function formatEvalTooltipText(cp, mate) {
  if (mate !== null && mate !== undefined) {
    const side = mate > 0 ? 'Białe' : 'Czarne';
    const d = Math.abs(mate);
    return `${side} mają mata w ${d} ${d === 1 ? 'ruchu' : 'ruchach'} (${formatEval(cp, mate)})`;
  }
  const absCp = Math.abs(cp || 0);
  const txt = formatEval(cp || 0, null);
  if (absCp < 25) return `Równa pozycja (${txt})`;
  const side = cp > 0 ? 'Białych' : 'Czarnych';
  if (absCp < 100) return `Lekka przewaga ${side} (${txt})`;
  if (absCp < 250) return `Wyraźna przewaga ${side} (${txt})`;
  if (absCp < 550) return `Duża przewaga ${side} (${txt})`;
  return `Wygrana przewaga ${side} (${txt})`;
}

function uciToSan(fen, uci) {
  if (!uci || uci.length < 4) return '';
  const g = new Chess(fen);
  const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
  return m ? m.san : uci;
}

function pvToSanList(fen, pv, limit = 10) {
  const g = new Chess(fen);
  const out = [];
  for (const u of (pv || []).slice(0, limit)) {
    const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
    if (!m) break;
    out.push(m.san);
  }
  return out;
}

function materialBalance(fen) {
  const g = new Chess(fen);
  const b = g.board();
  let w = 0, bl = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p) continue;
      if (p.color === 'w') w += PIECE_VAL[p.type];
      else bl += PIECE_VAL[p.type];
    }
  }
  return { w, b: bl, diff: w - bl };
}

function getGamePhase(ply, fen) {
  const mat = materialBalance(fen);
  const total = mat.w + mat.b;
  if (total <= 24) return 'endgame';
  if (ply <= 16 && total >= 56) return 'opening';
  return 'middlegame';
}

function computeCapturedAndMaterial(fen) {
  const start = { q: 1, r: 2, b: 2, n: 2, p: 8 };
  const onBoard = {
    w: { q: 0, r: 0, b: 0, n: 0, p: 0 },
    b: { q: 0, r: 0, b: 0, n: 0, p: 0 }
  };
  const g = new Chess(fen);
  const b = g.board();
  let matW = 0, matB = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.type === 'k') continue;
      onBoard[p.color][p.type]++;
      if (p.color === 'w') matW += PIECE_VAL[p.type];
      else matB += PIECE_VAL[p.type];
    }
  }
  const capturedByWhite = {};
  const capturedByBlack = {};
  ['q', 'r', 'b', 'n', 'p'].forEach((t) => {
    capturedByWhite[t] = Math.max(0, start[t] - onBoard.b[t]);
    capturedByBlack[t] = Math.max(0, start[t] - onBoard.w[t]);
  });
  return {
    w: { captured: capturedByWhite, adv: matW > matB ? matW - matB : 0 },
    b: { captured: capturedByBlack, adv: matB > matW ? matB - matW : 0 }
  };
}

function sqToRC(sq) {
  return { r: 8 - parseInt(sq[1], 10), c: sq.charCodeAt(0) - 97 };
}

function rcToSq(r, c) {
  if (r < 0 || r > 7 || c < 0 || c > 7) return null;
  return String.fromCharCode(97 + c) + (8 - r);
}

function flipFenTurn(fen) {
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-';
  return parts.join(' ');
}

function seeOnSquare(chessObj, targetSq, depth = 0) {
  if (depth > 8) return 0;
  const caps = chessObj.moves({ verbose: true }).filter(m => m.to === targetSq && m.captured);
  if (!caps.length) return 0;
  caps.sort((a, b) => (a.piece === 'k' ? 100 : PIECE_VAL[a.piece]) - (b.piece === 'k' ? 100 : PIECE_VAL[b.piece]));
  const best = caps[0];
  const capVal = PIECE_VAL[best.captured] + (best.promotion ? 8 : 0);
  chessObj.move(best);
  const replyGain = seeOnSquare(chessObj, targetSq, depth + 1);
  chessObj.undo();
  return Math.max(0, capVal - replyGain);
}

function simulatePvExchange(fenStart, pv, moverColor, maxPlies = 12) {
  const g = new Chess(fenStart);
  const startMat = materialBalance(fenStart);
  const moverStart = moverColor === 'w' ? startMat.diff : -startMat.diff;
  const steps = [];

  for (let i = 0; i < Math.min((pv || []).length, maxPlies); i++) {
    const u = pv[i];
    const fenBefore = g.fen();
    const mv = g.move({ from: u.slice(0,2), to: u.slice(2,4), promotion: u[4] || 'q' });
    if (!mv) break;
    const fenAfter = g.fen();
    const matNow = materialBalance(fenAfter);
    const moverNow = moverColor === 'w' ? matNow.diff : -matNow.diff;
    steps.push({
      uci: u,
      mv,
      fenBefore,
      fenAfter,
      isCheck: g.in_check(),
      isMate: g.in_checkmate(),
      moverMatDelta: moverNow - moverStart
    });
  }

  let settledDelta = 0;
  if (steps.length > 0) {
    let pickIdx = steps.length - 1;
    while (pickIdx > 0 && steps[pickIdx].mv.captured && seeOnSquare(new Chess(steps[pickIdx].fenAfter), steps[pickIdx].mv.to, 0) >= PIECE_VAL[steps[pickIdx].mv.piece]) {
      pickIdx--;
    }
    settledDelta = steps[pickIdx].moverMatDelta;
    if (pickIdx === steps.length - 1 && steps[pickIdx].mv.captured) {
      const last = steps[pickIdx];
      const rec = seeOnSquare(new Chess(last.fenAfter), last.mv.to, 0);
      if (rec > 0) {
        settledDelta += (last.mv.color === moverColor ? -rec : rec);
      }
    }
  }

  return { steps, netDeltaAfterExchange: settledDelta };
}

function findHangingPiecesForSide(fen, victimColor) {
  const parts = fen.split(' ');
  const attackerColor = victimColor === 'w' ? 'b' : 'w';
  if (parts[1] !== attackerColor) {
    try {
      const checkOrig = new Chess(fen);
      if (checkOrig.in_check()) return [];
    } catch (e) {
      return [];
    }
  }
  const testFen = parts[1] === attackerColor ? fen : flipFenTurn(fen);
  let g;
  try { g = new Chess(testFen); } catch (e) { return []; }
  const oppMoves = g.moves({ verbose: true }).filter(m => m.captured);
  const bestMoveToSq = {};
  for (const m of oppMoves) {
    const valA = m.piece === 'k' ? 100 : PIECE_VAL[m.piece];
    if (!bestMoveToSq[m.to] || valA < bestMoveToSq[m.to].valA) {
      bestMoveToSq[m.to] = { move: m, valA };
    }
  }
  const hanging = [];
  for (const sq of Object.keys(bestMoveToSq)) {
    const m = bestMoveToSq[sq].move;
    const realPiece = g.get(sq);
    if (!realPiece || realPiece.color !== victimColor) continue;
    const capVal = PIECE_VAL[realPiece.type];
    if (capVal < 3) continue;
    const gain = seeOnSquare(g, sq, 0);
    if (gain >= 2) {
      hanging.push({ piece: realPiece.type, sq, gain, by: m.san, from: m.from, attacker: m.piece });
    }
  }
  return hanging.sort((a, b) => b.gain - a.gain);
}

function filterRealHangingAfterMove(hangingList, moveObj) {
  const capVal = moveObj && moveObj.captured ? PIECE_VAL[moveObj.captured] : 0;
  return (hangingList || []).filter((h) => {
    if (moveObj && h.sq === moveObj.to && capVal > 0) {
      return (h.gain - capVal) >= 2;
    }
    return true;
  });
}

function isDirectAttack(board, fromSq, pieceType, targetSq) {
  const a = sqToRC(fromSq);
  const b = sqToRC(targetSq);
  const dr = b.r - a.r;
  const dc = b.c - a.c;
  if (pieceType === 'n') return (Math.abs(dr) === 2 && Math.abs(dc) === 1) || (Math.abs(dr) === 1 && Math.abs(dc) === 2);
  if (pieceType === 'p') return Math.abs(dc) === 1 && Math.abs(dr) === 1;
  if (pieceType === 'k') return Math.abs(dr) <= 1 && Math.abs(dc) <= 1;
  const isDiag = Math.abs(dr) === Math.abs(dc) && dr !== 0;
  const isOrtho = (dr === 0 || dc === 0) && (dr !== 0 || dc !== 0);
  if (pieceType === 'b' && !isDiag) return false;
  if (pieceType === 'r' && !isOrtho) return false;
  if (pieceType === 'q' && !isDiag && !isOrtho) return false;
  const sr = Math.sign(dr), sc = Math.sign(dc);
  let r = a.r + sr, c = a.c + sc;
  while (r !== b.r || c !== b.c) {
    if (board[r][c]) return false;
    r += sr;
    c += sc;
  }
  return true;
}

function findDirectTargetsFromSquare(fen, fromSq, pieceType, attackerColor) {
  const g = new Chess(fen);
  const b = g.board();
  const enemy = attackerColor === 'w' ? 'b' : 'w';
  const targets = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== enemy) continue;
      const sq = rcToSq(r, c);
      if (pieceType === 'p') {
        const a = sqToRC(fromSq);
        const dir = attackerColor === 'w' ? -1 : 1;
        if (r - a.r === dir && Math.abs(c - a.c) === 1) {
          targets.push({ sq, type: p.type, val: p.type === 'k' ? 100 : PIECE_VAL[p.type] });
        }
      } else if (isDirectAttack(b, fromSq, pieceType, sq)) {
        targets.push({ sq, type: p.type, val: p.type === 'k' ? 100 : PIECE_VAL[p.type] });
      }
    }
  }
  return targets.sort((a, b) => b.val - a.val);
}

function isSquareDefendedByColor(fen, targetSq, defenderColor) {
  const g = new Chess(fen);
  const b = g.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== defenderColor) continue;
      const sq = rcToSq(r, c);
      if (sq === targetSq) continue;
      if (p.type === 'p') {
        const t = sqToRC(targetSq);
        const dir = defenderColor === 'w' ? -1 : 1;
        if (t.r - r === dir && Math.abs(t.c - c) === 1) return true;
      } else if (isDirectAttack(b, sq, p.type, targetSq)) {
        return true;
      }
    }
  }
  return false;
}

function findKingSquare(board, color) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] && board[r][c].type === 'k' && board[r][c].color === color) {
        return rcToSq(r, c);
      }
    }
  }
  return null;
}

function getAttackedSquaresByPiece(fen, sq, pieceType, color) {
  const g = new Chess(fen);
  const b = g.board();
  const a = sqToRC(sq);
  const out = [];
  if (pieceType === 'p') {
    const dr = color === 'w' ? -1 : 1;
    [-1, 1].forEach(dc => {
      const s = rcToSq(a.r + dr, a.c + dc);
      if (s) out.push(s);
    });
    return out;
  }
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const target = rcToSq(r, c);
      if (target !== sq && isDirectAttack(b, sq, pieceType, target)) out.push(target);
    }
  }
  return out;
}

function isSupportedByPawn(board, sq, color) {
  const rc = sqToRC(sq);
  const pawnRow = color === 'w' ? rc.r + 1 : rc.r - 1;
  if (pawnRow < 0 || pawnRow > 7) return false;
  for (const dc of [-1, 1]) {
    const c = rc.c + dc;
    if (c >= 0 && c < 8 && board[pawnRow][c] && board[pawnRow][c].type === 'p' && board[pawnRow][c].color === color) {
      return true;
    }
  }
  return false;
}

function isFileOpenForSide(board, fileChar, color) {
  const col = fileChar.charCodeAt(0) - 97;
  for (let r = 0; r < 8; r++) {
    const p = board[r][col];
    if (p && p.type === 'p' && p.color === color) return false;
  }
  return true;
}

function fileHighlights(fileChar, color = 'rgba(92, 139, 176, 0.34)') {
  const out = [];
  for (let rank = 1; rank <= 8; rank++) {
    out.push({ sq: fileChar + rank, color });
  }
  return out;
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function parseClockToSeconds(str) {
  if (!str) return null;
  const parts = str.trim().split(':').map(Number);
  if (parts.some(isNaN)) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0];
}

function formatClockDisplay(seconds) {
  if (seconds === null || seconds === undefined || isNaN(seconds)) return '10:00';
  const s = Math.max(0, seconds);
  if (s >= 3600) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), rem = Math.floor(s % 60);
    return `${h}:${m < 10 ? '0' : ''}${m}:${rem < 10 ? '0' : ''}${rem}`;
  }
  if (s < 20) {
    const whole = Math.floor(s), tenths = Math.floor((s - whole) * 10);
    return `0:${whole < 10 ? '0' : ''}${whole}.${tenths}`;
  }
  const m = Math.floor(s / 60), rem = Math.floor(s % 60);
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

function parseTimeControlInitial(tc) {
  if (!tc) return 600;
  const first = String(tc).split('+')[0];
  const n = parseInt(first.includes('/') ? first.split('/')[1] : first, 10);
  return isNaN(n) ? 600 : n;
}

function extractPgnTag(pgn, tag) {
  const m = pgn.match(new RegExp(`\\[${tag}\\s+"([^"]*)"\\]`));
  return m ? m[1] : null;
}

function parsePgnWithClocks(pgnText) {
  let body = pgnText.replace(/^\[[^\]]*\]\s*$/gm, ' ');
  while (/\([^()]*\)/.test(body)) body = body.replace(/\([^()]*\)/g, ' ');
  const tokens = body.match(/\{[^}]*\}|\b\d+\.+(?:\s*\.\.\.)?|[A-Za-z0-9O+#=\-!?/]+/g) || [];
  const temp = new Chess();
  const parsed = [];
  for (const tok of tokens) {
    if (tok.startsWith('{')) {
      const m = tok.match(/\[%clk\s+([0-9:.]+)\]/);
      if (m && parsed.length > 0) parsed[parsed.length - 1].clockSec = parseClockToSeconds(m[1]);
      continue;
    }
    if (/^\d+\./.test(tok) || /^(1-0|0-1|1\/2-1\/2|\*|\$\d+)$/.test(tok)) continue;
    const mv = temp.move(tok.replace(/[!?]+$/g, ''), { sloppy: true });
    if (mv) parsed.push({ move: mv, clockSec: null });
  }
  return parsed;
}