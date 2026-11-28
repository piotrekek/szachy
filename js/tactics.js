function detectForkDetails(fenAfter, moveObj) {
  const gAfter = new Chess(fenAfter);
  if (seeOnSquare(gAfter, moveObj.to, 0) > 0) return { isFork: false, isStrong: false, targets: [] };

  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const attackerVal = PIECE_VAL[moveObj.piece];
  const raw = findDirectTargetsFromSquare(fenAfter, moveObj.to, moveObj.piece, moveObj.color);

  const enriched = raw.map(t => {
    const defended = t.type === 'k' ? false : isSquareDefendedByColor(fenAfter, t.sq, enemy);
    const higherVal = t.type === 'k' || t.val > attackerVal;
    const isRealThreat = t.type === 'k' || !defended || higherVal;
    return {
      sq: t.sq,
      piece: t.type,
      val: t.val,
      defended,
      higherVal,
      isRealThreat,
      text: `${pf(t.type, 'acc')} na ${t.sq}`
    };
  });

  const nonPawnTargets = enriched.filter(t => t.piece !== 'p');
  const strongTargets = enriched.filter(t => t.isRealThreat && (t.piece !== 'p' || !t.defended));

  if (strongTargets.length >= 2 && strongTargets.some(t => t.val >= 3)) {
    const hasLowerAttacker = strongTargets.filter(t => t.higherVal).length >= 2;
    const hasTwoUndefended = strongTargets.filter(t => !t.defended && t.val >= 3).length >= 2;
    const hasCheckAndTarget = strongTargets.some(t => t.piece === 'k') && strongTargets.some(t => t.piece !== 'k' && (!t.defended || t.higherVal) && t.val >= 3);
    if (hasLowerAttacker || hasTwoUndefended || hasCheckAndTarget) {
      return { isFork: true, isStrong: true, targets: strongTargets };
    }
  }

  if (nonPawnTargets.length >= 2) {
    return { isFork: true, isStrong: false, targets: nonPawnTargets };
  }

  return { isFork: false, isStrong: false, targets: [] };
}

function detectPinOrSkewer(fenAfter, moveObj) {
  if (!['b', 'r', 'q'].includes(moveObj.piece)) return { pin: null, skewer: null };
  const g = new Chess(fenAfter);
  if (seeOnSquare(g, moveObj.to, 0) > 0) return { pin: null, skewer: null };

  const b = g.board();
  const origin = sqToRC(moveObj.to);
  const dirs = [];
  if (moveObj.piece === 'b' || moveObj.piece === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
  if (moveObj.piece === 'r' || moveObj.piece === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);

  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const pinnerVal = PIECE_VAL[moveObj.piece];
  let pin = null;
  let skewer = null;

  for (const [dr, dc] of dirs) {
    let r = origin.r + dr;
    let c = origin.c + dc;
    let first = null;
    let second = null;
    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      const p = b[r][c];
      if (p) {
        if (!first) {
          if (p.color !== enemy) break;
          first = { ...p, sq: rcToSq(r, c) };
        } else {
          if (p.color === enemy) second = { ...p, sq: rcToSq(r, c) };
          break;
        }
      }
      r += dr;
      c += dc;
    }
    if (!first || !second || first.type === 'p') continue;
    const firstCanTakePinner = g.moves({ square: first.sq, verbose: true }).some(m => m.to === moveObj.to);
    const v1 = first.type === 'k' ? 100 : PIECE_VAL[first.type];
    const v2 = second.type === 'k' ? 100 : PIECE_VAL[second.type];

    if (!firstCanTakePinner && !pin) {
      const isAbsolutePin = second.type === 'k' && v1 >= 3;
      const isStrongRelativePin = second.type !== 'k' && v2 > pinnerVal && v2 >= v1 + 2;
      if (isAbsolutePin || isStrongRelativePin) {
        pin = { from: moveObj.to, target: first, behind: second };
      }
    }
    if (!firstCanTakePinner && !skewer && second.type !== 'p') {
      const isStrongSkewer = (first.type === 'k' && v2 >= 3) || (v1 > pinnerVal && v1 > v2 && v2 >= 3);
      if (isStrongSkewer) {
        skewer = { from: moveObj.to, target: first, behind: second };
      }
    }
  }
  return { pin, skewer };
}

function findDiscoveredCheckInfo(fenAfter, moveObj) {
  const gAfter = new Chess(fenAfter);
  if (!gAfter.in_check()) return null;
  const b = gAfter.board();
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const kingSq = findKingSquare(b, enemy);
  if (!kingSq) return null;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== moveObj.color) continue;
      if (!['b', 'r', 'q'].includes(p.type)) continue;
      const sq = rcToSq(r, c);
      if (sq === moveObj.to) continue;
      if (isDirectAttack(b, sq, p.type, kingSq)) {
        return { attackerSq: sq, attackerType: p.type, kingSq };
      }
    }
  }
  return null;
}

function detectDoubleCheck(fenAfter, moveObj) {
  const gAfter = new Chess(fenAfter);
  if (!gAfter.in_check()) return null;
  const b = gAfter.board();
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const kingSq = findKingSquare(b, enemy);
  if (!kingSq) return null;
  const checkers = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== moveObj.color) continue;
      const sq = rcToSq(r, c);
      if (p.type === 'p') {
        const kRC = sqToRC(kingSq);
        const dir = moveObj.color === 'w' ? -1 : 1;
        if (kRC.r - r === dir && Math.abs(kRC.c - c) === 1) checkers.push({ sq, type: p.type });
      } else if (isDirectAttack(b, sq, p.type, kingSq)) {
        checkers.push({ sq, type: p.type });
      }
    }
  }
  return checkers.length >= 2 ? { checkers, kingSq } : null;
}

function findDiscoveredAttackInfo(fenBefore, fenAfter, moveObj) {
  const gBefore = new Chess(fenBefore);
  const gAfter = new Chess(fenAfter);
  const bBefore = gBefore.board();
  const bAfter = gAfter.board();
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const attacks = [];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = bAfter[r][c];
      if (!p || p.color !== moveObj.color) continue;
      if (!['b', 'r', 'q'].includes(p.type)) continue;
      const sq = rcToSq(r, c);
      if (sq === moveObj.to) continue;
      const targetsNow = findDirectTargetsFromSquare(fenAfter, sq, p.type, moveObj.color)
        .filter(t => t.val >= 3 || t.type === 'k');
      for (const t of targetsNow) {
        const wasAlreadyAttacking = isDirectAttack(bBefore, sq, p.type, t.sq);
        if (!wasAlreadyAttacking) {
          const valuable = t.type === 'k' || t.val > PIECE_VAL[p.type] || !isSquareDefendedByColor(fenAfter, t.sq, enemy);
          if (valuable) {
            attacks.push({
              attackerSq: sq,
              attackerType: p.type,
              targetSq: t.sq,
              targetType: t.type,
              targetVal: t.val
            });
          }
        }
      }
    }
  }
  return attacks.sort((a, b) => b.targetVal - a.targetVal)[0] || null;
}

function detectDiscoveredBattery(fenAfter, moveObj) {
  const g = new Chess(fenAfter);
  const b = g.board();
  const mover = moveObj.color;
  const enemy = mover === 'w' ? 'b' : 'w';
  const origin = sqToRC(moveObj.to);

  if (['b', 'r', 'q'].includes(moveObj.piece)) {
    const dirs = [];
    if (moveObj.piece === 'b' || moveObj.piece === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
    if (moveObj.piece === 'r' || moveObj.piece === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);

    for (const [dr, dc] of dirs) {
      let r = origin.r + dr, c = origin.c + dc;
      let blocker = null, target = null, behind = null;
      while (r >= 0 && r < 8 && c >= 0 && c < 8) {
        const p = b[r][c];
        if (p) {
          if (!blocker) {
            if (p.color !== mover || p.type === 'k') break;
            blocker = { ...p, sq: rcToSq(r, c) };
          } else if (!target) {
            if (p.color !== enemy) break;
            target = { ...p, sq: rcToSq(r, c) };
          } else {
            if (p.color === enemy) behind = { ...p, sq: rcToSq(r, c) };
            break;
          }
        }
        r += dr;
        c += dc;
      }
      if (blocker && target && (target.type === 'k' || PIECE_VAL[target.type] >= 3 || (behind && behind.type === 'k'))) {
        return { backSq: moveObj.to, backType: moveObj.piece, blocker, target, behind };
      }
    }
  }

  const allDirs = [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
  for (const [dr, dc] of allDirs) {
    const isDiag = dr !== 0 && dc !== 0;
    let r = origin.r - dr, c = origin.c - dc;
    let backSlider = null;
    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      const p = b[r][c];
      if (p) {
        const matchesRay = p.color === mover && (p.type === 'q' || (isDiag ? p.type === 'b' : p.type === 'r'));
        if (matchesRay) backSlider = { ...p, sq: rcToSq(r, c) };
        break;
      }
      r -= dr;
      c -= dc;
    }
    if (!backSlider) continue;
    let r2 = origin.r + dr, c2 = origin.c + dc;
    let target = null, behind = null;
    while (r2 >= 0 && r2 < 8 && c2 >= 0 && c2 < 8) {
      const p = b[r2][c2];
      if (p) {
        if (!target) {
          if (p.color !== enemy) break;
          target = { ...p, sq: rcToSq(r2, c2) };
        } else {
          if (p.color === enemy) behind = { ...p, sq: rcToSq(r2, c2) };
          break;
        }
      }
      r2 += dr;
      c2 += dc;
    }
    if (target && (target.type === 'k' || PIECE_VAL[target.type] >= 5)) {
      return { backSq: backSlider.sq, backType: backSlider.type, blocker: { type: moveObj.piece, sq: moveObj.to, color: mover }, target, behind };
    }
  }
  return null;
}

function detectOverloadedDefender(fenAfter, moveObj) {
  const g = new Chess(fenAfter);
  const b = g.board();
  const mover = moveObj.color;
  const enemy = mover === 'w' ? 'b' : 'w';
  const attackedEnemySquares = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== enemy || p.type === 'k' || PIECE_VAL[p.type] < 3) continue;
      const sq = rcToSq(r, c);
      if (isSquareDefendedByColor(fenAfter, sq, mover)) attackedEnemySquares.push({ sq, type: p.type });
    }
  }
  if (attackedEnemySquares.length < 2) return null;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const def = b[r][c];
      if (!def || def.color !== enemy || def.type === 'p' || def.type === 'k') continue;
      const dSq = rcToSq(r, c);
      const guarded = attackedEnemySquares.filter(t => t.sq !== dSq && isDirectAttack(b, dSq, def.type, t.sq));
      if (guarded.length >= 2) return { defenderSq: dSq, defenderType: def.type, targets: guarded.slice(0, 2) };
    }
  }
  return null;
}

function detectDeflectionOrDecoy(fenBefore, fenAfter, moveObj, evalAfter) {
  const pv = evalAfter && evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].pv : [];
  if (pv.length < 2) return { deflection: null, decoy: null };
  const g = new Chess(fenAfter);
  const m0 = g.move({ from: pv[0].slice(0,2), to: pv[0].slice(2,4), promotion: pv[0][4] || 'q' });
  if (!m0) return { deflection: null, decoy: null };

  if (m0.captured && m0.to === moveObj.to && PIECE_VAL[moveObj.piece] >= 3) {
    const m1 = g.move({ from: pv[1].slice(0,2), to: pv[1].slice(2,4), promotion: pv[1][4] || 'q' });
    if (m1) {
      if (g.in_checkmate() || (m1.captured && PIECE_VAL[m1.captured] >= 5 && m1.to !== moveObj.to)) {
        return { deflection: { targetType: m0.piece, fromSq: m0.from, luredTo: m0.to }, decoy: null };
      }
      if (g.in_check() && (m0.piece === 'k' || m0.piece === 'q')) {
        return { deflection: null, decoy: { luredType: m0.piece, sq: m0.to } };
      }
    }
  }

  const targets = findDirectTargetsFromSquare(fenAfter, moveObj.to, moveObj.piece, moveObj.color)
    .filter(t => t.val >= 3 && t.type !== 'k');
  for (const t of targets) {
    if (t.sq === m0.from && !m0.captured) {
      const m1 = g.move({ from: pv[1].slice(0,2), to: pv[1].slice(2,4), promotion: pv[1][4] || 'q' });
      if (m1 && (g.in_checkmate() || (m1.captured && PIECE_VAL[m1.captured] >= 3))) {
        return { deflection: { targetType: t.type, fromSq: t.sq, luredTo: m0.to }, decoy: null };
      }
    }
  }
  return { deflection: null, decoy: null };
}

function detectZwischenzug(prevMoveObj, moveObj, fenAfter, cls) {
  if (!prevMoveObj || !prevMoveObj.captured || PIECE_VAL[prevMoveObj.captured] < 3) return false;
  if (moveObj.to === prevMoveObj.to || !['best', 'great', 'brilliant', 'excellent'].includes(cls)) return false;
  const gAfter = new Chess(fenAfter);
  if (gAfter.in_check()) return true;
  return Boolean(moveObj.captured && PIECE_VAL[moveObj.captured] >= PIECE_VAL[prevMoveObj.captured]);
}

function detectDoubledRooks(fenAfter, moveObj) {
  if (moveObj.piece !== 'r') return null;
  const g = new Chess(fenAfter);
  const b = g.board();
  const origin = sqToRC(moveObj.to);
  for (let r = 0; r < 8; r++) {
    if (r === origin.r) continue;
    const p = b[r][origin.c];
    if (p && p.color === moveObj.color && p.type === 'r') {
      const otherSq = rcToSq(r, origin.c);
      if (isDirectAttack(b, moveObj.to, 'r', otherSq)) return { otherSq, file: moveObj.to[0] };
    }
  }
  return null;
}

function detectQueenBishopBattery(fenAfter, moveObj) {
  if (moveObj.piece !== 'q' && moveObj.piece !== 'b') return null;
  const g = new Chess(fenAfter);
  const b = g.board();
  const partnerType = moveObj.piece === 'q' ? 'b' : 'q';
  const origin = sqToRC(moveObj.to);
  for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
    let r = origin.r + dr, c = origin.c + dc;
    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      const p = b[r][c];
      if (p) {
        if (p.color === moveObj.color && p.type === partnerType) return { partnerSq: rcToSq(r, c), partnerType };
        break;
      }
      r += dr;
      c += dc;
    }
  }
  return null;
}

function detectPawnBreak(fenBefore, fenAfter, moveObj) {
  if (moveObj.piece !== 'p' || moveObj.captured) return false;
  const gAfter = new Chess(fenAfter);
  const hitsEnemyPawn = findDirectTargetsFromSquare(fenAfter, moveObj.to, 'p', moveObj.color).some(t => t.type === 'p');
  if (!hitsEnemyPawn) return false;
  const rankNum = parseInt(moveObj.to[1], 10);
  const advanced = (moveObj.color === 'w' && rankNum >= 4) || (moveObj.color === 'b' && rankNum <= 5);
  return advanced && seeOnSquare(gAfter, moveObj.to, 0) === 0;
}

function detectWeakSquareOutpost(fenAfter, moveObj) {
  if (!['n', 'b'].includes(moveObj.piece)) return false;
  const rc = sqToRC(moveObj.to);
  const inEnemyHalf = (moveObj.color === 'w' && rc.r <= 3) || (moveObj.color === 'b' && rc.r >= 4);
  if (!inEnemyHalf) return false;
  const g = new Chess(fenAfter);
  if (seeOnSquare(g, moveObj.to, 0) > 0) return false;
  const b = g.board();
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const rStart = moveObj.color === 'w' ? 0 : rc.r + 1;
  const rEnd = moveObj.color === 'w' ? rc.r - 1 : 7;
  for (let r = rStart; r <= rEnd; r++) {
    for (const dc of [-1, 1]) {
      const cc = rc.c + dc;
      if (cc >= 0 && cc < 8 && b[r][cc] && b[r][cc].type === 'p' && b[r][cc].color === enemy) return false;
    }
  }
  return true;
}

function detectStructureDamage(fenBefore, fenAfter, moveObj) {
  if (!moveObj.captured || PIECE_VAL[moveObj.captured] < 3) return false;
  const gAfter = new Chess(fenAfter);
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const pawnRecaps = gAfter.moves({ verbose: true }).filter(m => m.to === moveObj.to && m.piece === 'p' && m.captured);
  if (!pawnRecaps.length) return false;
  if (gAfter.moves({ verbose: true }).some(m => m.to === moveObj.to && m.piece !== 'p' && m.captured)) return false;
  const col = moveObj.to.charCodeAt(0) - 97;
  const b = gAfter.board();
  for (let r = 0; r < 8; r++) {
    if (b[r][col] && b[r][col].type === 'p' && b[r][col].color === enemy) return true;
  }
  return false;
}

function detectKingOpposition(fenAfter, moveObj, isEndgame) {
  if (!isEndgame || moveObj.piece !== 'k') return false;
  const g = new Chess(fenAfter);
  const oppKingSq = findKingSquare(g.board(), moveObj.color === 'w' ? 'b' : 'w');
  if (!oppKingSq) return false;
  const a = sqToRC(moveObj.to), k = sqToRC(oppKingSq);
  return (a.r === k.r && Math.abs(a.c - k.c) === 2) || (a.c === k.c && Math.abs(a.r - k.r) === 2);
}

function detectBlockade(fenAfter, moveObj) {
  if (moveObj.piece === 'p' || moveObj.piece === 'k') return null;
  const g = new Chess(fenAfter);
  const b = g.board();
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const rc = sqToRC(moveObj.to);
  const enemyPawnRow = enemy === 'w' ? rc.r + 1 : rc.r - 1;
  if (enemyPawnRow < 0 || enemyPawnRow > 7) return null;
  const p = b[enemyPawnRow][rc.c];
  if (!p || p.color !== enemy || p.type !== 'p') return null;
  const pawnSq = rcToSq(enemyPawnRow, rc.c);
  const rStart = enemy === 'w' ? 0 : enemyPawnRow + 1;
  const rEnd = enemy === 'w' ? enemyPawnRow - 1 : 7;
  for (let r = rStart; r <= rEnd; r++) {
    for (let c = Math.max(0, rc.c - 1); c <= Math.min(7, rc.c + 1); c++) {
      if (b[r][c] && b[r][c].type === 'p' && b[r][c].color === moveObj.color) return null;
    }
  }
  return { pawnSq };
}

function detectKingAttackStorm(fenAfter, moveObj) {
  if (moveObj.piece === 'k') return null;
  const g = new Chess(fenAfter);
  const b = g.board();
  const oppKingSq = findKingSquare(b, moveObj.color === 'w' ? 'b' : 'w');
  if (!oppKingSq) return null;
  const kRC = sqToRC(oppKingSq), toRC = sqToRC(moveObj.to);
  if (Math.max(Math.abs(kRC.r - toRC.r), Math.abs(kRC.c - toRC.c)) > 2) return null;
  let nearbyAllies = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== moveObj.color || p.type === 'k' || p.type === 'p') continue;
      if (Math.max(Math.abs(kRC.r - r), Math.abs(kRC.c - c)) <= 3) nearbyAllies++;
    }
  }
  return nearbyAllies >= 3 ? { oppKingSq } : null;
}

function detectLuft(fenBefore, fenAfter, moveObj) {
  if (moveObj.piece !== 'p' || moveObj.captured) return false;
  const isW = moveObj.color === 'w';
  if (moveObj.from[1] !== (isW ? '2' : '7') || moveObj.to[1] !== (isW ? '3' : '6')) return false;
  if (!['g', 'h'].includes(moveObj.from[0])) return false;
  const b = new Chess(fenBefore).board();
  const kSq = findKingSquare(b, moveObj.color);
  if (!kSq || !(isW ? ['g1', 'h1'] : ['g8', 'h8']).includes(kSq)) return false;
  const pawnRow = isW ? 6 : 1;
  return Boolean(b[pawnRow][5]?.type === 'p' && b[pawnRow][6]?.type === 'p' && b[pawnRow][7]?.type === 'p');
}

function detectBackRank(fenAfter, moveObj) {
  const g = new Chess(fenAfter);
  if ((!g.in_check() && !g.in_checkmate()) || !['r', 'q'].includes(moveObj.piece)) return false;
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const backRow = enemy === 'b' ? 0 : 7;
  const pawnRow = enemy === 'b' ? 1 : 6;
  const b = g.board();
  let kingC = -1;
  for (let c = 0; c < 8; c++) {
    if (b[backRow][c] && b[backRow][c].type === 'k' && b[backRow][c].color === enemy) { kingC = c; break; }
  }
  if (kingC === -1 || sqToRC(moveObj.to).r !== backRow) return false;
  let blockers = 0;
  for (let dc = -1; dc <= 1; dc++) {
    const cc = kingC + dc;
    if (cc >= 0 && cc < 8 && b[pawnRow][cc] && b[pawnRow][cc].color === enemy) blockers++;
  }
  return blockers >= 2;
}

function detectSmotheredMate(fenAfter, moveObj) {
  if (moveObj.piece !== 'n') return false;
  const g = new Chess(fenAfter);
  if (!g.in_checkmate()) return false;
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const b = g.board();
  const kSq = findKingSquare(b, enemy);
  if (!kSq) return false;
  const { r: kr, c: kc } = sqToRC(kSq);
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = kr + dr, nc = kc + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && (!b[nr][nc] || b[nr][nc].color !== enemy)) return false;
    }
  }
  return true;
}

function isPassedPawnMove(fenAfter, moveObj) {
  if (moveObj.piece !== 'p') return false;
  const rc = sqToRC(moveObj.to);
  if ((moveObj.color === 'w' && rc.r > 3) || (moveObj.color === 'b' && rc.r < 4)) return false;
  const b = new Chess(fenAfter).board();
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const rStart = moveObj.color === 'w' ? 0 : rc.r + 1;
  const rEnd = moveObj.color === 'w' ? rc.r - 1 : 7;
  for (let r = rStart; r <= rEnd; r++) {
    for (let c = Math.max(0, rc.c - 1); c <= Math.min(7, rc.c + 1); c++) {
      if (b[r][c] && b[r][c].type === 'p' && b[r][c].color === enemy) return false;
    }
  }
  return true;
}

function detectTrappedPieceAfterRefutation(fenAfterRef, victimColor, focusSq = null) {
  const g = new Chess(fenAfterRef);
  if (g.turn() !== victimColor || g.in_check()) return null;
  const b = g.board();
  const attackerColor = victimColor === 'w' ? 'b' : 'w';
  const candidates = [];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p || p.color !== victimColor || PIECE_VAL[p.type] < 3) continue;
      const sq = rcToSq(r, c);
      const isAttacked = isSquareDefendedByColor(fenAfterRef, sq, attackerColor);
      if (!isAttacked && sq !== focusSq) continue;

      const pieceMoves = g.moves({ square: sq, verbose: true });
      const unsafeEscapes = [];
      let hasSafeEscape = false;

      for (const em of pieceMoves) {
        g.move(em);
        const capVal = em.captured ? PIECE_VAL[em.captured] : 0;
        const lossOnDest = seeOnSquare(g, em.to, 0);
        g.undo();
        if (lossOnDest - capVal <= 1) { hasSafeEscape = true; break; }
        unsafeEscapes.push(em.to);
      }

      if (!hasSafeEscape && (isAttacked || pieceMoves.length > 0)) {
        candidates.push({
          piece: p.type, sq, val: PIECE_VAL[p.type], isAttacked,
          unsafeEscapes: [...new Set(unsafeEscapes)].slice(0, 4), isFocus: sq === focusSq
        });
      }
    }
  }

  candidates.sort((a, b) => {
    if (b.isFocus !== a.isFocus) return (b.isFocus ? 1 : 0) - (a.isFocus ? 1 : 0);
    if (b.isAttacked !== a.isAttacked) return (b.isAttacked ? 1 : 0) - (a.isAttacked ? 1 : 0);
    return b.val - a.val;
  });
  return candidates[0] || null;
}

function detectPieceSacrifice(fenBefore, moveObj, fenAfter, evalAfter, moverRating) {
  const mover = moveObj.color;
  const beforeG = new Chess(fenBefore);
  const afterG = new Chess(fenAfter);
  const legalOppCaps = afterG.moves({ verbose: true }).filter(m => m.captured);
  const canOppLegallyTakeSq = (sq) => legalOppCaps.some(m => m.to === sq);

  const movedPieceOnBoard = afterG.get(moveObj.to);
  const actualMovedType = movedPieceOnBoard ? movedPieceOnBoard.type : moveObj.piece;
  const movedPieceVal = PIECE_VAL[actualMovedType];
  const capturedVal = moveObj.captured ? PIECE_VAL[moveObj.captured] : 0;

  const candidates = [];
  if (movedPieceVal >= 3 && canOppLegallyTakeSq(moveObj.to)) {
    const movedSqLoss = seeOnSquare(afterG, moveObj.to, 0);
    if (movedSqLoss >= 2 && (movedPieceVal - capturedVal) >= 2) {
      candidates.push({ isSacrifice: true, piece: actualMovedType, square: moveObj.to, sacrificedValue: movedSqLoss, isMovedPiece: true });
    }
  }

  const hangingNow = findHangingPiecesForSide(fenAfter, mover);
  const hangingBefore = findHangingPiecesForSide(fenBefore, mover);
  const beforeGainMap = {};
  hangingBefore.forEach(h => { beforeGainMap[h.sq] = h.gain; });

  for (const h of hangingNow) {
    if (h.sq === moveObj.to || !canOppLegallyTakeSq(h.sq)) continue;
    const realOnAfter = afterG.get(h.sq);
    if (!realOnAfter || realOnAfter.color !== mover || PIECE_VAL[realOnAfter.type] < 3) continue;
    const wasThere = beforeG.get(h.sq);
    if (!wasThere || wasThere.color !== mover || wasThere.type !== realOnAfter.type) continue;
    const netIncrease = h.gain - (beforeGainMap[h.sq] || 0);
    if (netIncrease >= 2 || (h.gain >= 3 && moverRating < 1000 && !beforeG.in_check())) {
      candidates.push({ isSacrifice: true, piece: realOnAfter.type, square: h.sq, sacrificedValue: h.gain, isMovedPiece: false });
    }
  }

  if (!candidates.length) return { isSacrifice: false, piece: null, square: null, sacrificedValue: 0, isMovedPiece: false };

  const oppBestUci = evalAfter && evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].uci : null;
  if (oppBestUci && oppBestUci.length >= 4) {
    const pvHit = candidates.find(c => c.square === oppBestUci.slice(2, 4));
    if (pvHit) return pvHit;
  }

  candidates.sort((a, b) => (b.sacrificedValue !== a.sacrificedValue) ? (b.sacrificedValue - a.sacrificedValue) : ((b.isMovedPiece ? 1 : 0) - (a.isMovedPiece ? 1 : 0)));
  return candidates[0];
}

function evaluateBrilliantEligibility(ctx) {
  const {
    sac, isSimpleRecapture, legalCount, isTopMove, epLoss, cpLoss,
    wpAfter, afterCpForMover, wpSecond, secondCpForMover,
    secondGap, evalAfter, fenAfter, moveObj, rating
  } = ctx;

  if (!sac || !sac.isSacrifice || PIECE_VAL[sac.piece] < 3 || sac.sacrificedValue < 2) return { isBrilliant: false, downgradeToGreat: false };
  if (isSimpleRecapture || legalCount <= 1) return { isBrilliant: false, downgradeToGreat: false };

  const maxEpLoss = rating < 1000 ? 0.020 : 0.012;
  if (!isTopMove && (epLoss > maxEpLoss || cpLoss > 25)) return { isBrilliant: false, downgradeToGreat: false };

  const gAfter = new Chess(fenAfter);
  if (!gAfter.moves({ verbose: true }).some(m => m.to === sac.square && m.captured)) return { isBrilliant: false, downgradeToGreat: false };

  const sign = moveObj.color === 'w' ? 1 : -1;
  const hasForcedMate = evalAfter.mate !== null && evalAfter.mate * sign > 0;
  const cpAdvantageOverSecond = afterCpForMover - secondCpForMover;
  const isUniquelyStrong = hasForcedMate || secondGap >= 0.13 || cpAdvantageOverSecond >= 135;

  if (!isUniquelyStrong) return { isBrilliant: false, downgradeToGreat: false };
  if (!hasForcedMate && wpSecond >= 84 && secondCpForMover >= 400) return { isBrilliant: false, downgradeToGreat: false };
  if (!hasForcedMate && (wpAfter < 50 || afterCpForMover < 20)) return { isBrilliant: false, downgradeToGreat: false };

  const pv = evalAfter && evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].pv : [];
  const pvSim = simulatePvExchange(fenAfter, pv, moveObj.color, 12);
  const deliversWin = hasForcedMate || (afterCpForMover >= 520 && secondCpForMover <= 180);

  if (deliversWin || pvSim.netDeltaAfterExchange >= 3) return { isBrilliant: true, downgradeToGreat: false };
  return { isBrilliant: false, downgradeToGreat: true };
}

function classifyMove(ctx) {
  const {
    moveObj, prevMoveObj, prevCls, fenBefore, fenAfter,
    evalBefore, evalAfter, inBook, isGambitBook, legalCount, moverRating
  } = ctx;

  const mover = moveObj.color;
  const sign = mover === 'w' ? 1 : -1;
  const enemy = mover === 'w' ? 'b' : 'w';
  const rating = parseInt(moverRating, 10) || 1200;

  const uciPlayed = moveObj.from + moveObj.to + (moveObj.promotion || '');
  const lines = evalBefore.lines || [];
  const bestLine = lines[0] || null;
  const secondLine = lines[1] || null;
  const isTopMove = Boolean(bestLine && bestLine.uci === uciPlayed);

  const wpBefore = mover === 'w'
    ? winProbFromCp(evalBefore.cp, evalBefore.mate, rating)
    : 100 - winProbFromCp(evalBefore.cp, evalBefore.mate, rating);
  const wpAfterRaw = mover === 'w'
    ? winProbFromCp(evalAfter.cp, evalAfter.mate, rating)
    : 100 - winProbFromCp(evalAfter.cp, evalAfter.mate, rating);

  const wpAfter = isTopMove ? Math.max(wpAfterRaw, wpBefore) : wpAfterRaw;
  const epLoss = isTopMove ? 0 : Math.max(0, (wpBefore - wpAfter) / 100);
  const beforeCpForMover = evalBefore.cp * sign;
  const afterCpForMover = isTopMove ? Math.max(evalAfter.cp * sign, beforeCpForMover) : evalAfter.cp * sign;
  const cpLoss = isTopMove ? 0 : Math.max(0, beforeCpForMover - afterCpForMover);

  const wpSecond = secondLine
    ? (mover === 'w' ? winProbFromCp(secondLine.cp, secondLine.mate, rating) : 100 - winProbFromCp(secondLine.cp, secondLine.mate, rating))
    : Math.max(0, wpBefore - 18);
  const secondCpForMover = secondLine ? secondLine.cp * sign : beforeCpForMover - 200;
  const secondGap = (wpBefore - wpSecond) / 100;

  const isSimpleRecapture = Boolean(prevMoveObj && prevMoveObj.captured && moveObj.captured && moveObj.to === prevMoveObj.to);
  const isEqualValueCapture = Boolean(moveObj.captured && PIECE_VAL[moveObj.captured] >= PIECE_VAL[moveObj.piece]);
  const isEqualTrade = Boolean(isEqualValueCapture && isSimpleRecapture);

  const gAfter = new Chess(fenAfter);
  const causedStalemate = gAfter.in_stalemate();

  const baseMeta = {
    epLoss, cpLoss, wpBefore, wpAfter, beforeCpForMover, afterCpForMover,
    secondGap, secondCpForMover, isSimpleRecapture, isEqualValueCapture, isEqualTrade,
    causedStalemate: null, missedMateIn: null, missedFreePiece: null, isForced: false,
    lostMateAllowed: false, alreadyDeadLost: false, alreadyBeingMated: false,
    allowedMate: false, walkedIntoMate3: false
  };

  if (legalCount === 1 && !gAfter.in_checkmate()) {
    return { ...baseMeta, cls: 'forced', epLoss: 0, cpLoss: 0, sac: { isSacrifice: false, piece: null, square: null, sacrificedValue: 0, isMovedPiece: false }, isForced: true };
  }

  if (causedStalemate) {
    if (beforeCpForMover >= 250 || (evalBefore.mate !== null && evalBefore.mate * sign > 0)) {
      return { ...baseMeta, cls: 'blunder', epLoss: Math.max(epLoss, 0.45), cpLoss: Math.max(cpLoss, 500), sac: { isSacrifice: false }, causedStalemate: 'blunder' };
    }
    if (beforeCpForMover <= -250 || (evalBefore.mate !== null && evalBefore.mate * sign < 0)) {
      return { ...baseMeta, cls: 'great', epLoss: 0, cpLoss: 0, sac: { isSacrifice: false }, causedStalemate: 'save' };
    }
  }

  const sac = detectPieceSacrifice(fenBefore, moveObj, fenAfter, evalAfter, rating);
  const hangingAfter = filterRealHangingAfterMove(findHangingPiecesForSide(fenAfter, mover), moveObj);
  const blunderedMaterial = !isTopMove && !isEqualTrade && hangingAfter.length > 0 && cpLoss >= 140 && afterCpForMover < 450;

  const hadForcedMate = evalBefore.mate !== null && evalBefore.mate * sign > 0;
  const stillHasForcedMate = evalAfter.mate !== null && evalAfter.mate * sign > 0;
  const mateBeforeDist = hadForcedMate ? Math.abs(evalBefore.mate) : null;
  const mateAfterDist = stillHasForcedMate ? Math.abs(evalAfter.mate) : null;

  const alreadyBeingMated = evalBefore.mate !== null && evalBefore.mate * sign < 0;
  const mateBeforeAgainstDist = alreadyBeingMated ? Math.abs(evalBefore.mate) : null;
  const alreadyDeadLost = alreadyBeingMated || beforeCpForMover <= -600 || wpBefore <= 7;
  const mateAgainstAfter = evalAfter.mate !== null && evalAfter.mate * sign < 0;
  const mateAfterAgainstDist = mateAgainstAfter ? Math.abs(evalAfter.mate) : null;
  const allowedForcedMate = mateAgainstAfter && !alreadyBeingMated;

  const walkedIntoMate3 = Boolean(
    !isTopMove && legalCount > 1 && mateAgainstAfter && mateAfterAgainstDist !== null && mateAfterAgainstDist <= 3 &&
    (!alreadyBeingMated || (mateBeforeAgainstDist !== null && mateBeforeAgainstDist > 3))
  );

  const missedMateIn = (!isTopMove && hadForcedMate && mateBeforeDist <= 3 && (!stillHasForcedMate || mateAfterDist > mateBeforeDist + 2)) ? mateBeforeDist : null;

  const oppHangingBefore = findHangingPiecesForSide(fenBefore, enemy);
  let missedFreePiece = null;
  if (!isTopMove && oppHangingBefore.length > 0 && bestLine) {
    const bestTargetSq = bestLine.uci.slice(2, 4);
    const matchingHang = oppHangingBefore.find(h => h.sq === bestTargetSq && h.gain >= 2);
    if (matchingHang && moveObj.to !== bestTargetSq && cpLoss >= 160) missedFreePiece = matchingHang;
  }

  const isTakingAlreadyHanging = Boolean(moveObj.captured && oppHangingBefore.some(h => h.sq === moveObj.to && h.gain >= 2));
  const isCollectingForkedPiece = Boolean(
    moveObj.captured && PIECE_VAL[moveObj.captured] >= 3 &&
    (moveObj.piece === 'p' || PIECE_VAL[moveObj.captured] > PIECE_VAL[moveObj.piece]) &&
    seeOnSquare(new Chess(fenBefore), moveObj.to, 0) >= 2
  );

  const enriched = { ...baseMeta, sac, missedMateIn, missedFreePiece, alreadyDeadLost, alreadyBeingMated, allowedMate: allowedForcedMate, walkedIntoMate3 };

  if (walkedIntoMate3) return { ...enriched, cls: 'blunder', epLoss: Math.max(epLoss, 0.4), cpLoss: Math.max(cpLoss, 600) };
  if (mateAgainstAfter && alreadyDeadLost) {
    if (isTopMove) return { ...enriched, cls: 'best', epLoss: 0, cpLoss: 0 };
    return { ...enriched, cls: alreadyBeingMated ? 'inaccuracy' : 'mistake', epLoss: Math.min(epLoss, 0.14), lostMateAllowed: true };
  }
  if (allowedForcedMate) return { ...enriched, cls: 'blunder', epLoss: Math.max(epLoss, 0.35), cpLoss: Math.max(cpLoss, 500) };
  if (missedMateIn !== null) {
    return wpAfter < 58
      ? { ...enriched, cls: 'blunder', epLoss: Math.max(epLoss, 0.35), cpLoss: Math.max(cpLoss, 500) }
      : { ...enriched, cls: 'miss', epLoss: Math.max(epLoss, 0.16), cpLoss: Math.max(cpLoss, 250) };
  }
  if (inBook && isGambitBook && epLoss <= 0.36 && cpLoss <= 420) return { ...enriched, cls: 'book', epLoss: 0, cpLoss: 0 };

  const oppJustBlundered = prevCls === 'blunder' || prevCls === 'mistake';
  if (missedFreePiece && !blunderedMaterial) return { ...enriched, cls: 'miss', epLoss: Math.max(epLoss, 0.15) };
  if (!isTopMove && oppJustBlundered && !blunderedMaterial && cpLoss >= 190 && wpAfter >= 35) return { ...enriched, cls: 'miss', epLoss: Math.max(epLoss, 0.15) };
  if (inBook && epLoss <= 0.09 && cpLoss <= 110) return { ...enriched, cls: 'book', epLoss: 0, cpLoss: 0 };

  const brillCheck = evaluateBrilliantEligibility({
    sac, isSimpleRecapture, legalCount, isTopMove, epLoss, cpLoss,
    wpAfter, afterCpForMover, wpSecond, secondCpForMover, secondGap, evalAfter, fenAfter, moveObj, rating
  });
  if (brillCheck.isBrilliant) return { ...enriched, cls: 'brilliant' };
  if (brillCheck.downgradeToGreat) return { ...enriched, cls: 'great' };

  const isObviousTradeOrRecapture = isSimpleRecapture || isEqualTrade || isTakingAlreadyHanging || isCollectingForkedPiece ||
    (moveObj.captured && PIECE_VAL[moveObj.captured] >= PIECE_VAL[moveObj.piece] && secondGap < 0.34);

  if (legalCount > 1 && !isObviousTradeOrRecapture && (isTopMove || (epLoss <= 0.010 && cpLoss <= 15)) && secondGap >= 0.18 && wpAfter >= 45 && !(wpSecond >= 86 && secondCpForMover >= 500)) {
    return { ...enriched, cls: 'great' };
  }
  if (isTopMove || (epLoss <= 0.004 && cpLoss <= 12 && !blunderedMaterial)) return { ...enriched, cls: 'best' };
  if (!blunderedMaterial && epLoss <= 0.020 && cpLoss < 55) return { ...enriched, cls: 'excellent' };
  if (!blunderedMaterial && epLoss <= 0.050 && cpLoss < 95) return { ...enriched, cls: 'good' };
  if (epLoss <= 0.100 && !blunderedMaterial && cpLoss < 175) return { ...enriched, cls: 'inaccuracy' };
  if (wpBefore >= 68 && secondGap >= 0.16 && epLoss >= 0.12 && epLoss <= 0.24 && wpAfter >= 38 && !blunderedMaterial) return { ...enriched, cls: 'miss' };
  const lostWinningPos = beforeCpForMover >= 250 && afterCpForMover <= 40;
  const positionClearlyLostAfter = afterCpForMover <= -250;
  const severeBlunderDrop = (epLoss >= 0.24 && (positionClearlyLostAfter || lostWinningPos)) ||
    (cpLoss >= 320 && (positionClearlyLostAfter || lostWinningPos));
  const realMaterialBlunder = blunderedMaterial && cpLoss >= 230 && (afterCpForMover <= -200 || lostWinningPos);
  if (!alreadyDeadLost && (severeBlunderDrop || realMaterialBlunder)) return { ...enriched, cls: 'blunder' };
  return { ...enriched, cls: 'mistake' };
}

function makeKw(label, cls, arrows = [], highlights = []) {
  const payload = encodeURIComponent(JSON.stringify({ arrows, highlights }));
  return `<span class="coach-kw ${cls || ''}" data-fx="${payload}">${label}</span>`;
}

function makeBranchPlayBtn(baseFen, uciList, titleLabel) {
  if (!baseFen || !uciList || !uciList.length) return '';
  const payload = encodeURIComponent(JSON.stringify({ fen: baseFen, pv: uciList.slice(0, 12), title: titleLabel || 'Wariant' }));
  return `<button type="button" class="branch-play-btn" data-branch-play="${payload}" title="Otwórz ten scenariusz na szachownicy">▶ Pokaż</button>`;
}

function makeMoreBlock(htmlContent) {
  if (!htmlContent) return '';
  return `<button type="button" class="coach-more-btn" aria-expanded="false" title="Kliknij, aby rozwinąć uzasadnienie">•••</button><div class="coach-more-content">${htmlContent}</div>`;
}

function isMyMove(moveObj) {
  const myColor = State.flipped ? 'b' : 'w';
  return moveObj.color === myColor;
}

function analyzeConcreteStrategicEffect(fenBefore, moveObj, fenAfter, phase) {
  const gBefore = new Chess(fenBefore);
  const gAfter = new Chess(fenAfter);
  const bAfter = gAfter.board();
  const mover = moveObj.color;
  const enemy = mover === 'w' ? 'b' : 'w';
  const baseArrow = [{ from: moveObj.from, to: moveObj.to, color: 'rgba(129, 182, 76, 0.95)' }];
  const rcTo = sqToRC(moveObj.to);

  const battery = detectDiscoveredBattery(fenAfter, moveObj);
  if (battery) {
    const targetTxt = battery.target.type === 'k' ? `króla na ${battery.target.sq}` : `${pf(battery.target.type, 'acc')} na ${battery.target.sq}`;
    return {
      kind: 'discovered_battery',
      text: `ustawia baterię za ${pf(battery.blocker.type, 'ins')} (${battery.blocker.sq}) na ${targetTxt} i grozi biciem lub szachem z odkrycia`,
      arrows: [...baseArrow, { from: battery.backSq, to: battery.target.sq, color: 'rgba(255, 164, 89, 0.92)' }],
      highlights: [{ sq: battery.blocker.sq, color: 'rgba(92, 139, 176, 0.36)' }, { sq: battery.target.sq, color: 'rgba(250, 65, 45, 0.38)' }]
    };
  }

  const directTargets = findDirectTargetsFromSquare(fenAfter, moveObj.to, moveObj.piece, mover);
  const tempoTarget = directTargets
    .filter(t => t.type !== 'k' && PIECE_VAL[t.type] > PIECE_VAL[moveObj.piece] && PIECE_VAL[t.type] >= 5)
    .sort((a, b) => b.val - a.val)[0];
  if (tempoTarget && seeOnSquare(gAfter, moveObj.to, 0) === 0) {
    return {
      kind: 'tempo_attack',
      text: `atakuje ${pf(tempoTarget.type, 'acc')} na ${tempoTarget.sq} z zyskiem cennego tempa`,
      arrows: [...baseArrow, { from: moveObj.to, to: tempoTarget.sq, color: 'rgba(255, 164, 89, 0.92)' }],
      highlights: [{ sq: tempoTarget.sq, color: 'rgba(255, 164, 89, 0.38)' }]
    };
  }

  let freedBishopSq = null;
  if (moveObj.piece === 'p') {
    for (const bSq of (mover === 'w' ? ['c1', 'f1'] : ['c8', 'f8'])) {
      const bp = gAfter.get(bSq);
      if (bp && bp.type === 'b' && bp.color === mover) {
        if (new Chess(flipFenTurn(fenAfter)).moves({ square: bSq }).length > gBefore.moves({ square: bSq }).length + 1) {
          freedBishopSq = bSq;
          break;
        }
      }
    }
  }

  if (moveObj.piece === 'p' && !moveObj.captured && ['c4', 'd4', 'e4', 'c5', 'd5', 'e5'].includes(moveObj.to)) {
    const centralPawnHit = directTargets.find(t => t.type === 'p' && ['c', 'd', 'e', 'f'].includes(t.sq[0]));
    const pushDir = mover === 'w' ? -1 : 1;
    const nextPushSq = rcToSq(rcTo.r + pushDir, rcTo.c);
    let nextPushQueenThreat = null;
    if (nextPushSq && !gAfter.get(nextPushSq)) {
      const gPush = new Chess(flipFenTurn(fenAfter));
      const pm = gPush.move({ from: moveObj.to, to: nextPushSq });
      if (pm) {
        nextPushQueenThreat = findDirectTargetsFromSquare(gPush.fen(), nextPushSq, 'p', mover)
          .find(t => t.type === 'q' || t.type === 'n');
      }
    }

    if (centralPawnHit) {
      const extras = [];
      const arrs = [...baseArrow, { from: moveObj.to, to: centralPawnHit.sq, color: 'rgba(255, 164, 89, 0.9)' }];
      const hls = [{ sq: centralPawnHit.sq, color: 'rgba(255, 164, 89, 0.36)' }];
      if (freedBishopSq) {
        extras.push(`uwalnia gońca z ${freedBishopSq}`);
        hls.push({ sq: freedBishopSq, color: 'rgba(92, 139, 176, 0.34)' });
      }
      if (nextPushQueenThreat && nextPushQueenThreat.type === 'q') {
        extras.push(`grozi pchnięciem ${nextPushSq} z tempem na hetmana (${nextPushQueenThreat.sq})`);
        arrs.push({ from: moveObj.to, to: nextPushSq, color: 'rgba(129, 182, 76, 0.72)' });
        hls.push({ sq: nextPushQueenThreat.sq, color: 'rgba(250, 65, 45, 0.32)' });
      }
      const tail = extras.length ? `, ${extras.join(' oraz ')}` : ' i otwiera linie dla swoich figur';
      return {
        kind: 'central_strike',
        text: `uderza w centrum na piona ${centralPawnHit.sq}${tail}`,
        arrows: arrs,
        highlights: hls
      };
    }

    if (['d4', 'e4', 'd5', 'e5'].includes(moveObj.to)) {
      const bPart = freedBishopSq ? ` i otwiera przekątną dla gońca z ${freedBishopSq}` : ' i zdobywa przestrzeń dla figur';
      return {
        kind: 'seize_center',
        text: `przejmuje kontrolę nad centrum (${moveObj.to})${bPart}`,
        arrows: baseArrow,
        highlights: [{ sq: moveObj.to, color: 'rgba(129, 182, 76, 0.38)' }]
      };
    }
  }

  if (freedBishopSq) {
    const homeRank = mover === 'w' ? '1' : '8';
    return {
      kind: 'open_bishop',
      text: `otwiera przekątną dla gońca z ${freedBishopSq}, przyspieszając wyjście figur z ${homeRank}. linii`,
      arrows: [...baseArrow, { from: freedBishopSq, to: moveObj.from, color: 'rgba(92, 139, 176, 0.85)' }],
      highlights: [{ sq: freedBishopSq, color: 'rgba(92, 139, 176, 0.36)' }, { sq: moveObj.to, color: 'rgba(129, 182, 76, 0.34)' }]
    };
  }

  const enemyAdvanceDir = enemy === 'w' ? -1 : 1;
  const enemyPawnBehindSq = rcToSq(rcTo.r - enemyAdvanceDir, rcTo.c);
  if (enemyPawnBehindSq) {
    const ep = gAfter.get(enemyPawnBehindSq);
    const isAdvancedEnemyPawn = (enemy === 'w' && parseInt(enemyPawnBehindSq[1], 10) >= 4) || (enemy === 'b' && parseInt(enemyPawnBehindSq[1], 10) <= 5);
    if (ep && ep.type === 'p' && ep.color === enemy && isAdvancedEnemyPawn) {
      return {
        kind: 'block_pawn',
        text: `blokuje ${apText('wrogi', 'p', 'acc')} na ${enemyPawnBehindSq} i nie pozwala mu wejść na ${moveObj.to}`,
        arrows: baseArrow,
        highlights: [{ sq: moveObj.to, color: 'rgba(129, 182, 76, 0.42)' }, { sq: enemyPawnBehindSq, color: 'rgba(255, 164, 89, 0.34)' }]
      };
    }
  }

  const ctrlSquares = getAttackedSquaresByPiece(fenAfter, moveObj.to, moveObj.piece, mover);

  for (const cSq of ctrlSquares) {
    const ally = gAfter.get(cSq);
    if (!ally || ally.color !== mover || ally.type === 'k') continue;
    const enemyAttackingAlly = (() => {
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const ep = bAfter[r][c];
        if (ep && ep.color === enemy && isDirectAttack(bAfter, rcToSq(r, c), ep.type, cSq)) return true;
      }
      return false;
    })();
    if (enemyAttackingAlly) {
      return {
        kind: 'defend_ally',
        text: `wzmacnia obronę ${apText('atakowany', ally.type, 'gen')} na ${cSq}`,
        arrows: [...baseArrow, { from: moveObj.to, to: cSq, color: 'rgba(92, 139, 176, 0.92)' }],
        highlights: [{ sq: cSq, color: 'rgba(129, 182, 76, 0.4)' }]
      };
    }
  }

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const ep = bAfter[r][c];
      if (!ep || ep.color !== enemy || !['n', 'b'].includes(ep.type)) continue;
      const eSq = rcToSq(r, c);
      const enemyReach = getAttackedSquaresByPiece(fenAfter, eSq, ep.type, enemy);
      const deniedSq = ctrlSquares.find(sq =>
        enemyReach.includes(sq) && !gAfter.get(sq) && ['c', 'd', 'e', 'f'].includes(sq[0]) &&
        ((mover === 'w' && ['3', '4', '5'].includes(sq[1])) || (mover === 'b' && ['4', '5', '6'].includes(sq[1])))
      );
      if (deniedSq) {
        return {
          kind: 'deny_square',
          text: `odbiera ${pf(ep.type, 'dat')} z ${eSq} aktywne pole skoku ${deniedSq}`,
          arrows: [...baseArrow, { from: moveObj.to, to: deniedSq, color: 'rgba(92, 139, 176, 0.9)' }],
          highlights: [{ sq: deniedSq, color: 'rgba(92, 139, 176, 0.42)' }, { sq: eSq, color: 'rgba(255, 164, 89, 0.3)' }]
        };
      }
    }
  }

  for (const cSq of ctrlSquares) {
    if (gAfter.get(cSq)) continue;
    if (!['d4', 'e4', 'd5', 'e5'].includes(cSq)) continue;
    const cRC = sqToRC(cSq);
    const src1 = rcToSq(cRC.r - enemyAdvanceDir, cRC.c);
    const p1 = src1 ? gAfter.get(src1) : null;
    if (p1 && p1.type === 'p' && p1.color === enemy) {
      return {
        kind: 'stop_break',
        text: `kontroluje centralne pole ${cSq} i powstrzymuje przełamanie pionem z ${src1}`,
        arrows: [...baseArrow, { from: moveObj.to, to: cSq, color: 'rgba(92, 139, 176, 0.9)' }],
        highlights: [{ sq: cSq, color: 'rgba(92, 139, 176, 0.42)' }, { sq: src1, color: 'rgba(255, 164, 89, 0.32)' }]
      };
    }
  }

  if (phase === 'endgame' && moveObj.piece === 'k') {
    let nearestPawnSq = null, bestDist = 99;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const p = bAfter[r][c];
      if (p && p.type === 'p') {
        const d = Math.abs(r - rcTo.r) + Math.abs(c - rcTo.c);
        if (d < bestDist) { bestDist = d; nearestPawnSq = rcToSq(r, c); }
      }
    }
    if (nearestPawnSq) {
      return {
        kind: 'king_endgame',
        text: `prowadzi króla w stronę kluczowych pionów przy ${nearestPawnSq}`,
        arrows: [...baseArrow, { from: moveObj.to, to: nearestPawnSq, color: 'rgba(129, 182, 76, 0.8)' }],
        highlights: [{ sq: moveObj.to, color: 'rgba(129, 182, 76, 0.4)' }, { sq: nearestPawnSq, color: 'rgba(255, 164, 89, 0.3)' }]
      };
    }
  }
  return null;
}

function describeReplyPurpose(fenAfter, evalAfter, moverColor) {
  const pv = evalAfter && evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].pv : [];
  if (!pv.length) return { tail: '', extraArrows: [], extraHl: [] };

  const g = new Chess(fenAfter);
  const u0 = pv[0];
  const m0 = g.move({ from: u0.slice(0, 2), to: u0.slice(2, 4), promotion: u0[4] || 'q' });
  if (!m0) return { tail: '', extraArrows: [], extraHl: [] };

  const oppColor = m0.color;
  const fenAfter0 = g.fen();
  const extraArrows = [];
  const extraHl = [];
  const pvSim = simulatePvExchange(fenAfter, pv, moverColor, 12);
  const realLoss = -pvSim.netDeltaAfterExchange;

  if (g.in_checkmate()) return { tail: ' i od razu dać mata', extraArrows, extraHl };

  const dblChk = detectDoubleCheck(fenAfter0, m0);
  if (dblChk) {
    dblChk.checkers.forEach(ch => extraArrows.push({ from: ch.sq, to: dblChk.kingSq, color: 'rgba(250, 65, 45, 0.94)' }));
    extraHl.push({ sq: dblChk.kingSq, color: 'rgba(250, 65, 45, 0.42)' });
    return { tail: `, dając zabójczy podwójny szach na króla`, extraArrows, extraHl };
  }

  const trapped = detectTrappedPieceAfterRefutation(fenAfter0, moverColor, null);
  if (trapped && trapped.isAttacked) {
    extraArrows.push({ from: m0.to, to: trapped.sq, color: 'rgba(255, 164, 89, 0.94)' });
    extraHl.push({ sq: trapped.sq, color: 'rgba(250, 65, 45, 0.42)' });
    trapped.unsafeEscapes.forEach(sq => extraHl.push({ sq, color: 'rgba(255, 164, 89, 0.28)' }));
    const escTxt = trapped.unsafeEscapes.length ? ` (pola ucieczki ${trapped.unsafeEscapes.join(', ')} są pod biciem)` : ' (nie ma ani jednego pola ucieczki)';
    return { tail: `, łapiąc ${pf(trapped.piece, 'acc')} na ${trapped.sq} w pułapkę${escTxt}`, extraArrows, extraHl };
  }

  const ps = detectPinOrSkewer(fenAfter0, m0);
  if (ps.pin) {
    extraArrows.push({ from: m0.to, to: ps.pin.target.sq, color: 'rgba(255, 164, 89, 0.92)' }, { from: ps.pin.target.sq, to: ps.pin.behind.sq, color: 'rgba(250, 65, 45, 0.82)' });
    extraHl.push({ sq: ps.pin.target.sq, color: 'rgba(255, 164, 89, 0.36)' });
    return { tail: `, wiążąc ${pf(ps.pin.target.type, 'acc')} na ${ps.pin.target.sq} do ${pf(ps.pin.behind.type, 'gen')}`, extraArrows, extraHl };
  }
  if (ps.skewer) {
    extraArrows.push({ from: m0.to, to: ps.skewer.target.sq, color: 'rgba(255, 164, 89, 0.92)' }, { from: ps.skewer.target.sq, to: ps.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.82)' });
    extraHl.push({ sq: ps.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.34)' });
    return { tail: `, wkręcając spaghetti przez ${pf(ps.skewer.target.type, 'acc')} na ${pf(ps.skewer.behind.type, 'acc')}`, extraArrows, extraHl };
  }

  const battery = detectDiscoveredBattery(fenAfter0, m0);
  if (battery) {
    extraArrows.push({ from: battery.backSq, to: battery.target.sq, color: 'rgba(255, 164, 89, 0.94)' });
    extraHl.push({ sq: battery.blocker.sq, color: 'rgba(92, 139, 176, 0.36)' }, { sq: battery.target.sq, color: 'rgba(250, 65, 45, 0.38)' });
    const tDesc = battery.target.type === 'k' ? `króla (${battery.target.sq})` : `${pf(battery.target.type, 'acc')} na ${battery.target.sq}`;
    const behindPart = battery.behind && battery.behind.type === 'k' ? ` z związaniem do króla na ${battery.behind.sq}` : '';
    return { tail: `, tworząc baterię z ${pf(battery.blocker.type, 'ins')} (${battery.blocker.sq}) na ${tDesc}${behindPart} i grożąc biciem z odkrycia`, extraArrows, extraHl };
  }

  const oppFork = detectForkDetails(fenAfter0, m0);
  if (oppFork.isStrong && oppFork.targets.length >= 2) {
    const t0 = oppFork.targets[0], t1 = oppFork.targets[1];
    extraArrows.push({ from: m0.to, to: t0.sq, color: 'rgba(255, 164, 89, 0.92)' }, { from: m0.to, to: t1.sq, color: 'rgba(255, 164, 89, 0.92)' });
    extraHl.push({ sq: t0.sq, color: 'rgba(255, 164, 89, 0.36)' }, { sq: t1.sq, color: 'rgba(255, 164, 89, 0.36)' });
    return { tail: `, zakładając mocne widełki na ${t0.text} oraz ${t1.text}`, extraArrows, extraHl };
  }

  if (m0.piece === 'p' && ['c4', 'd4', 'e4', 'c5', 'd5', 'e5'].includes(m0.to) && pvSim.steps.length >= 3) {
    const s1 = pvSim.steps[1];
    const s2 = pvSim.steps[2];
    if (s1 && s2 && s1.mv.captured && s1.mv.to === m0.to && s2.mv.captured && s2.mv.to === m0.to) {
      const s2Targets = findDirectTargetsFromSquare(s2.fenAfter, s2.mv.to, s2.mv.piece, oppColor);
      const queenOrRookHit = s2Targets.find(t => (t.type === 'q' || t.type === 'r') && PIECE_VAL[t.type] > PIECE_VAL[s2.mv.piece]);
      if (queenOrRookHit) {
        extraArrows.push({ from: s2.mv.from, to: s2.mv.to, color: 'rgba(129, 182, 76, 0.9)' }, { from: s2.mv.to, to: queenOrRookHit.sq, color: 'rgba(255, 164, 89, 0.92)' });
        extraHl.push({ sq: queenOrRookHit.sq, color: 'rgba(255, 164, 89, 0.38)' });
        return {
          tail: `, uderzając w centrum — po wymianie (${s1.mv.san} ${s2.mv.san}) ${pf(s2.mv.piece, 'nom')} wchodzi z tempem na ${pf(queenOrRookHit.type, 'acc')} na ${queenOrRookHit.sq}`,
          extraArrows,
          extraHl
        };
      }
      extraArrows.push({ from: s2.mv.from, to: s2.mv.to, color: 'rgba(129, 182, 76, 0.85)' });
      return {
        tail: `, rozbijając centrum — po wymianie (${s1.mv.san} ${s2.mv.san}) otwiera linie dla swoich figur i przejmuje inicjatywę`,
        extraArrows,
        extraHl
      };
    }
  }

  const targets = findDirectTargetsFromSquare(fenAfter0, m0.to, m0.piece, oppColor);
  const undefendedTargets = targets.filter(t => t.type !== 'k' && !isSquareDefendedByColor(fenAfter0, t.sq, moverColor));
  const undefValuable = undefendedTargets.filter(t => t.val >= 3);

  if (undefValuable.length >= 1) {
    const t = undefValuable[0];
    extraArrows.push({ from: m0.to, to: t.sq, color: 'rgba(255, 164, 89, 0.9)' });
    extraHl.push({ sq: t.sq, color: 'rgba(255, 164, 89, 0.36)' });
    return { tail: `, grożąc biciem ${apText('niebroniony', t.type, 'gen')} na ${t.sq}`, extraArrows, extraHl };
  }
  if (pvSim.steps.some((st, idx) => idx % 2 === 0 && st.isMate)) return { tail: `, wciągając króla w forsowną siatkę matową`, extraArrows, extraHl };
  if (realLoss >= 2) return { tail: `, co po serii wymian kończy się stratą materiału`, extraArrows, extraHl };
  if (realLoss === 1) return { tail: `, co po wymianach daje czystego piona przewagi`, extraArrows, extraHl };
  if (g.in_check()) return { tail: `, wyrywając tempo szachem i rozbijając koordynację`, extraArrows, extraHl };
  if (undefendedTargets.length >= 1) {
    const t = undefendedTargets[0];
    extraArrows.push({ from: m0.to, to: t.sq, color: 'rgba(255, 164, 89, 0.86)' });
    extraHl.push({ sq: t.sq, color: 'rgba(255, 164, 89, 0.34)' });
    return { tail: `, atakując ${apText('niebroniony', t.type, 'acc')} na ${t.sq}`, extraArrows, extraHl };
  }

  const matNow = materialBalance(fenAfter);
  const replyPhase = (matNow.w + matNow.b) <= 24 ? 'endgame' : ((matNow.w + matNow.b) >= 64 ? 'opening' : 'middlegame');
  const strat = analyzeConcreteStrategicEffect(fenAfter, m0, fenAfter0, replyPhase);
  if (strat) {
    extraArrows.push(...strat.arrows.slice(1));
    extraHl.push(...strat.highlights);
    return { tail: `, co ${strat.text}`, extraArrows, extraHl };
  }
  if (m0.captured) {
    return pvSim.steps.some(st => st.mv.captured === 'q')
      ? { tail: `, wymieniając hetmany i rozbijając strukturę na swoją korzyść`, extraArrows, extraHl }
      : { tail: `, otwierając centrum i poprawiając ustawienie swoich figur`, extraArrows, extraHl };
  }
  if (m0.piece === 'r' && isFileOpenForSide(g.board(), m0.to[0], oppColor)) {
    extraHl.push(...fileHighlights(m0.to[0], 'rgba(255, 164, 89, 0.24)'));
    return { tail: `, przejmując otwartą kolumnę ${m0.to[0]}`, extraArrows, extraHl };
  }
  if (isPassedPawnMove(fenAfter0, m0)) return { tail: `, puszczając do przodu wolnego piona`, extraArrows, extraHl };
  if (m0.flags.includes('k') || m0.flags.includes('q')) return { tail: `, chowając króla w bezpiecznym miejscu i łącząc wieże`, extraArrows, extraHl };
  return { tail: `, przejmując aktywność i spychając drugą stronę do obrony`, extraArrows, extraHl };
}

function detectCounterRefute(ctx) {
  const { prevEntry, moveObj, fenAfter, cls, wpAfter, evalAfter } = ctx;
  if (!prevEntry || !['best', 'great', 'excellent'].includes(cls) || wpAfter < 44) return null;

  const pm = prevEntry.motifsData;
  const prevTo = prevEntry.moveObj.to;
  const gAfter = new Chess(fenAfter);
  const sign = moveObj.color === 'w' ? 1 : -1;
  if (evalAfter.mate !== null && evalAfter.mate * sign < 0) return null;

  const capturedThreat = moveObj.captured && moveObj.to === prevTo;
  const gaveCheck = gAfter.in_check();
  const baseArrows = [{ from: moveObj.from, to: moveObj.to, color: 'rgba(27, 172, 166, 0.95)' }];
  const baseHl = [{ sq: moveObj.to, color: 'rgba(27, 172, 166, 0.36)' }];

  if (pm.forkInfo && pm.forkInfo.isStrong) {
    const oppStillHasBothTargets = !capturedThreat && !gaveCheck && (() => {
      const t = findDirectTargetsFromSquare(fenAfter, prevTo, prevEntry.moveObj.piece, prevEntry.moveObj.color)
        .filter(x => x.val >= 3 && !isSquareDefendedByColor(fenAfter, x.sq, moveObj.color));
      return t.length >= 2;
    })();
    if (capturedThreat || gaveCheck || !oppStillHasBothTargets) {
      return { type: 'fork', arrows: [...baseArrows, { from: moveObj.to, to: prevTo, color: 'rgba(129, 182, 76, 0.85)' }], highlights: [...baseHl, { sq: prevTo, color: 'rgba(255, 164, 89, 0.34)' }] };
    }
  }
  if (pm.skewer || pm.isSpaghetti) {
    if (capturedThreat || gaveCheck || filterRealHangingAfterMove(findHangingPiecesForSide(fenAfter, moveObj.color), moveObj).length === 0) {
      return { type: 'spaghetti', arrows: baseArrows, highlights: [...baseHl, { sq: prevTo, color: 'rgba(255, 164, 89, 0.3)' }] };
    }
  }
  if (pm.pin && (capturedThreat || moveObj.from === pm.pin.target.sq || moveObj.from === pm.pin.behind.sq || gaveCheck)) {
    return { type: 'pin', arrows: baseArrows, highlights: [...baseHl, { sq: pm.pin.from, color: 'rgba(255, 164, 89, 0.3)' }] };
  }
  const prevSign = prevEntry.moveObj.color === 'w' ? 1 : -1;
  if (prevEntry.evalAfter.mate !== null && prevEntry.evalAfter.mate * prevSign > 0) {
    return { type: 'mate', arrows: baseArrows, highlights: baseHl };
  }
  return null;
}

function detectRichMotifs(entryCtx) {
  const {
    ply, moveObj, prevEntry, fenBefore, fenAfter, evalBefore, evalAfter, cls, wpAfter,
    isSimpleRecapture, causedStalemate, missedMateIn, missedFreePiece, isForced, lostMateAllowed, historyMoves
  } = entryCtx;
  const gBefore = new Chess(fenBefore);
  const gAfter = new Chess(fenAfter);
  const bAfter = gAfter.board();
  const motifs = [];
  const enemy = moveObj.color === 'w' ? 'b' : 'w';
  const matAfter = materialBalance(fenAfter);
  const isEndgame = (matAfter.w + matAfter.b) <= 24;
  const prevMoveObj = prevEntry ? prevEntry.moveObj : null;

  if (isForced) motifs.push('forced');
  if (lostMateAllowed) motifs.push('lost_mate_allowed');
  if (missedMateIn) motifs.push('missed_mate');
  if (missedFreePiece) motifs.push('missed_free_piece');

  if (gAfter.in_checkmate()) motifs.push('mate');
  else if (gAfter.in_check()) motifs.push('check');
  if (detectSmotheredMate(fenAfter, moveObj)) motifs.push('smothered_mate');
  if (causedStalemate === 'blunder') motifs.push('stalemate_blunder');
  else if (causedStalemate === 'save') motifs.push('stalemate_save');

  if (moveObj.flags.includes('k') || moveObj.flags.includes('q')) motifs.push('castle');
  if (moveObj.promotion) motifs.push('promotion');
  if (moveObj.captured) motifs.push('capture');
  if (isSimpleRecapture) motifs.push('recapture');
  if (['e4','d4','e5','d5'].includes(moveObj.to)) motifs.push('center');
  if ((moveObj.piece === 'n' || moveObj.piece === 'b') && (moveObj.from[1] === '1' || moveObj.from[1] === '8')) motifs.push('develop');
  if (moveObj.piece === 'r' && ((moveObj.color === 'w' && moveObj.to[1] === '7') || (moveObj.color === 'b' && moveObj.to[1] === '2'))) motifs.push('seventh_rank');

  if (moveObj.piece === 'q' && ply <= 10 && !moveObj.captured && !gAfter.in_check()) motifs.push('early_queen');
  if (moveObj.piece === 'n' && ['a', 'h'].includes(moveObj.to[0]) && !moveObj.captured && !gAfter.in_check()) motifs.push('knight_rim');
  if (moveObj.piece === 'b' && (
    (moveObj.color === 'w' && ((moveObj.from === 'f1' && moveObj.to === 'g2') || (moveObj.from === 'c1' && moveObj.to === 'b2'))) ||
    (moveObj.color === 'b' && ((moveObj.from === 'f8' && moveObj.to === 'g7') || (moveObj.from === 'c8' && moveObj.to === 'b7')))
  )) motifs.push('fianchetto');

  if (moveObj.piece === 'n' && ['c', 'd', 'e', 'f'].includes(moveObj.to[0]) &&
      ((moveObj.color === 'w' && ['5', '6'].includes(moveObj.to[1])) || (moveObj.color === 'b' && ['4', '3'].includes(moveObj.to[1]))) &&
      isSupportedByPawn(bAfter, moveObj.to, moveObj.color) && seeOnSquare(gAfter, moveObj.to, 0) === 0) motifs.push('outpost');
  if (moveObj.piece === 'r' && !moveObj.captured && isFileOpenForSide(bAfter, moveObj.to[0], moveObj.color) && moveObj.from[0] !== moveObj.to[0]) motifs.push('open_file_rook');
  if (moveObj.piece === 'k' && isEndgame && !moveObj.flags.includes('k') && !moveObj.flags.includes('q') &&
      ['c', 'd', 'e', 'f'].includes(moveObj.to[0]) && ['3', '4', '5', '6'].includes(moveObj.to[1])) motifs.push('king_activity');

  const hangingBeforeSelf = findHangingPiecesForSide(fenBefore, moveObj.color);
  if (moveObj.piece !== 'p' && moveObj.piece !== 'k' && hangingBeforeSelf.some(h => h.sq === moveObj.from) && seeOnSquare(gAfter, moveObj.to, 0) === 0) motifs.push('saved_piece');
  if (moveObj.captured && PIECE_VAL[moveObj.piece] > PIECE_VAL[moveObj.captured] && seeOnSquare(gAfter, moveObj.to, 0) >= 2) motifs.push('bad_trade');

  const doubleCheckInfo = detectDoubleCheck(fenAfter, moveObj);
  if (doubleCheckInfo) motifs.push('double_check');

  const discInfo = findDiscoveredCheckInfo(fenAfter, moveObj);
  const discoveredCheck = Boolean(discInfo);
  if (discoveredCheck) motifs.push('discovered_check');

  const discAttack = findDiscoveredAttackInfo(fenBefore, fenAfter, moveObj);
  if (discAttack && !discoveredCheck) motifs.push('discovered_attack');

  const discoveredBattery = detectDiscoveredBattery(fenAfter, moveObj);
  if (discoveredBattery) motifs.push('discovered_battery');

  const overloaded = detectOverloadedDefender(fenAfter, moveObj);
  if (overloaded) motifs.push('overloaded_defender');

  const { deflection, decoy } = detectDeflectionOrDecoy(fenBefore, fenAfter, moveObj, evalAfter);
  if (deflection) motifs.push('deflection');
  if (decoy) motifs.push('decoy');

  const isZwischenzug = detectZwischenzug(prevMoveObj, moveObj, fenAfter, cls);
  if (isZwischenzug) motifs.push('zwischenzug');

  const doubledRooks = detectDoubledRooks(fenAfter, moveObj);
  if (doubledRooks) motifs.push('doubled_rooks');

  const qbBattery = detectQueenBishopBattery(fenAfter, moveObj);
  if (qbBattery) motifs.push('queen_bishop_battery');

  const isPawnBreak = detectPawnBreak(fenBefore, fenAfter, moveObj);
  if (isPawnBreak) motifs.push('pawn_break');

  const isWeakSquares = detectWeakSquareOutpost(fenAfter, moveObj);
  if (isWeakSquares) motifs.push('weak_squares');

  const isStructureDamage = detectStructureDamage(fenBefore, fenAfter, moveObj);
  if (isStructureDamage) motifs.push('structure_damage');

  const isKingOpposition = detectKingOpposition(fenAfter, moveObj, isEndgame);
  if (isKingOpposition) motifs.push('king_opposition');

  const blockade = detectBlockade(fenAfter, moveObj);
  if (blockade) motifs.push('blockade');

  const kingStorm = detectKingAttackStorm(fenAfter, moveObj);
  if (kingStorm) motifs.push('king_attack_storm');

  const isLuft = detectLuft(fenBefore, fenAfter, moveObj);
  if (isLuft) motifs.push('luft');

  const backRank = detectBackRank(fenAfter, moveObj);
  if (backRank) motifs.push('back_rank');

  const { pin, skewer } = detectPinOrSkewer(fenAfter, moveObj);
  if (pin) motifs.push('pin');
  if (skewer) motifs.push('skewer');

  const forkInfo = detectForkDetails(fenAfter, moveObj);
  if (forkInfo.isStrong) motifs.push('strong_fork');
  else if (forkInfo.isFork) motifs.push('fork');

  const hangingSelf = filterRealHangingAfterMove(findHangingPiecesForSide(fenAfter, moveObj.color), moveObj);
  const hangingOpp = findHangingPiecesForSide(fenAfter, enemy);
  const isSpaghetti = (hangingSelf.length >= 1 && hangingOpp.length >= 1) || (hangingSelf.length + hangingOpp.length >= 3);
  if (isSpaghetti) motifs.push('spaghetti');

  const matBefore = materialBalance(fenBefore);
  const myAdvBefore = moveObj.color === 'w' ? matBefore.diff : -matBefore.diff;
  const isSimplifyTrade = Boolean(isSimpleRecapture && myAdvBefore >= 2 && PIECE_VAL[moveObj.captured] >= 3);
  if (isSimplifyTrade) motifs.push('simplify_trade');
  if (isPassedPawnMove(fenAfter, moveObj)) motifs.push('passed_pawn');

  if (moveObj.piece === 'p' && ['f','g','h'].includes(moveObj.from[0]) && ply > 8 && ply < 34 && !isLuft) {
    const kb = gBefore.board();
    const kRow = moveObj.color === 'w' ? 7 : 0;
    if ((kb[kRow][6] && kb[kRow][6].type === 'k' && kb[kRow][6].color === moveObj.color) ||
        (kb[kRow][7] && kb[kRow][7].type === 'k' && kb[kRow][7].color === moveObj.color)) {
      motifs.push('king_shield_weak');
    }
  }

  let tempoLoss = false;
  if (ply <= 14 && !moveObj.captured && !gAfter.in_check() && ['n','b','q'].includes(moveObj.piece)) {
    if (historyMoves.some(hm => hm.color === moveObj.color && hm.to === moveObj.from && hm.piece === moveObj.piece)) {
      tempoLoss = true;
      motifs.push('tempo_loss');
    }
  }

  let missedTactic = null;
  const bestUci = evalBefore.lines[0] ? evalBefore.lines[0].uci : null;
  if (bestUci && bestUci !== (moveObj.from + moveObj.to + (moveObj.promotion || ''))) {
    const gBest = new Chess(fenBefore);
    const bm = gBest.move({ from: bestUci.slice(0,2), to: bestUci.slice(2,4), promotion: bestUci[4] || 'q' });
    if (bm) {
      const bp = detectPinOrSkewer(gBest.fen(), bm);
      if (bp.pin) missedTactic = { type: 'pin', name: 'związanie', from: bm.from, to: bm.to };
      else if (bp.skewer) missedTactic = { type: 'skewer', name: 'spaghetti', from: bm.from, to: bm.to };
      else if (detectForkDetails(gBest.fen(), bm).isStrong) missedTactic = { type: 'fork', name: 'mocne widełki', from: bm.from, to: bm.to };
      if (missedTactic) motifs.push('missed_tactic');
    }
  }

  const counterRefute = detectCounterRefute({ prevEntry, moveObj, fenAfter, cls, wpAfter, evalAfter });
  if (counterRefute) motifs.push('counter_refute');

  return {
    motifs, pin, skewer, forkInfo, forkTargets: forkInfo.targets,
    doubleCheckInfo, discoveredCheck, discInfo, discAttack, discoveredBattery,
    overloaded, deflection, decoy, isZwischenzug, doubledRooks, qbBattery,
    isPawnBreak, isWeakSquares, isStructureDamage, isKingOpposition,
    blockade, kingStorm, isLuft, backRank, hangingSelf, hangingOpp,
    isSpaghetti, isSimplifyTrade, tempoLoss, missedMateIn, missedFreePiece,
    missedTactic, counterRefute, wasInCheck: gBefore.in_check()
  };
}


function summarizePvPayoff(fenStart, pv, evalObj, sideColor, isMePerspective) {
  const pvSim = simulatePvExchange(fenStart, pv, sideColor, 12);
  const sign = sideColor === 'w' ? 1 : -1;
  const mateForSide = evalObj && evalObj.mate !== null && evalObj.mate * sign > 0 ? Math.abs(evalObj.mate) : null;
  const sideCp = evalObj ? evalObj.cp * sign : 0;
  const delta = pvSim.netDeltaAfterExchange;

  if (mateForSide) return { steps: pvSim.steps, delta, outcomeText: `wymuszając mata w ${mateForSide} ${mateForSide === 1 ? 'ruchu' : 'ruchach'}` };

  let extraPawnDrop = null;
  const lastStep = pvSim.steps[pvSim.steps.length - 1];
  if (lastStep && new Chess(lastStep.fenAfter).turn() === sideColor) {
    const gEnd = new Chess(lastStep.fenAfter);
    const freeCap = gEnd.moves({ verbose: true })
      .filter(m => m.captured && seeOnSquare(new Chess(lastStep.fenAfter), m.to, 0) >= PIECE_VAL[m.captured])
      .sort((a, b) => PIECE_VAL[b.captured] - PIECE_VAL[a.captured])[0];
    if (freeCap) extraPawnDrop = freeCap;
  }

  let decisiveStep = null;
  for (const st of pvSim.steps) {
    if (st.mv.color === sideColor && st.mv.captured && PIECE_VAL[st.mv.captured] >= 3) decisiveStep = st;
  }

  if (delta >= 7) return { steps: pvSim.steps, delta, outcomeText: `zdobywając decydującą przewagę (+${delta} pkt materiału, spada hetman)` };
  if (delta >= 4) return { steps: pvSim.steps, delta, outcomeText: `wychodząc na czysty plus o całą wieżę (+${delta} pkt materiału)` };
  if (delta >= 3) return { steps: pvSim.steps, delta, outcomeText: `zdobywając czystą figurę (+${delta} pkt materiału)` };
  if (delta >= 1 && extraPawnDrop) {
    return { steps: pvSim.steps, delta: delta + PIECE_VAL[extraPawnDrop.captured], outcomeText: `zostawiając ${apText('bezbronny', extraPawnDrop.captured, 'acc')} na ${extraPawnDrop.to} (wchodzi ${extraPawnDrop.san} i przewaga rośnie)` };
  }
  if (delta >= 1) return { steps: pvSim.steps, delta, outcomeText: `zdobywając ${delta === 1 ? 'czystego piona' : `${delta} piony`} przewagi${sideCp >= 300 ? ' i całkowicie rozbijając strukturę obrony' : ''}` };
  if (extraPawnDrop) return { steps: pvSim.steps, delta: PIECE_VAL[extraPawnDrop.captured], outcomeText: `po czym spada ${apText('bezbronny', extraPawnDrop.captured, 'nom')} na ${extraPawnDrop.to} (${extraPawnDrop.san}) z miażdżącą przewagą` };
  if (decisiveStep && sideCp >= 250) return { steps: pvSim.steps, delta, outcomeText: `przejmując pełną dominację na planszy (ocena ${formatEval(evalObj.cp, evalObj.mate)})` };
  return {
    steps: pvSim.steps, delta,
    outcomeText: isMePerspective
      ? `utrzymując pełną kontrolę i silną przewagę (${formatEval(evalObj ? evalObj.cp : 0, evalObj ? evalObj.mate : null)})`
      : `przejmując pełną kontrolę nad pozycją (${formatEval(evalObj ? evalObj.cp : 0, evalObj ? evalObj.mate : null)})`
  };
}

function formatLineStepsSnippet(steps, maxCount = 6) {
  return steps.slice(0, maxCount).map(st => st.mv.san).join(' → ');
}

function formatBranchFromEngine(branch, fenAfterSac, moverColor, isMe) {
  const { move, evalAfterCap, fenAfterCap } = branch;
  const sign = moverColor === 'w' ? 1 : -1;
  const pv = evalAfterCap && evalAfterCap.lines && evalAfterCap.lines[0] ? evalAfterCap.lines[0].pv : [];
  if (!pv.length) return null;

  const summary = summarizePvPayoff(fenAfterCap, pv, evalAfterCap, moverColor, isMe);
  const firstStep = summary.steps[0];
  if (!firstStep) return null;

  const capUci = move.from + move.to + (move.promotion || '');
  const fullBranchUci = [capUci, ...pv];
  const capArrow = { from: move.from, to: move.to, color: 'rgba(255, 164, 89, 0.88)' };
  const replyArrows = [capArrow, { from: firstStep.mv.from, to: firstStep.mv.to, color: 'rgba(27, 172, 166, 0.96)' }];
  const replyHl = [{ sq: firstStep.mv.to, color: 'rgba(27, 172, 166, 0.4)' }];
  if (summary.steps[2]) replyArrows.push({ from: summary.steps[2].mv.from, to: summary.steps[2].mv.to, color: 'rgba(129, 182, 76, 0.92)' });

  const firstVerb = describeMoveNatural(firstStep.fenBefore, firstStep.uci, isMe ? '2nd' : '3rd');
  const seqTrail = summary.steps.length >= 2 ? ` (${formatLineStepsSnippet(summary.steps, 5)})` : ` (${firstStep.mv.san})`;
  const mateDist = evalAfterCap.mate !== null && evalAfterCap.mate * sign > 0 ? Math.abs(evalAfterCap.mate) : null;
  const tail = mateDist ? ` — forsowny mat w ${mateDist}!` : ` — ${summary.outcomeText}.`;
  const playBtn = makeBranchPlayBtn(fenAfterSac, fullBranchUci, `Wariant po ${move.san}`);

  return `<strong>Jeśli ${isMe ? 'rywal zbije' : 'zbijesz'} ${pf(move.piece, 'ins')} (${makeKw(move.san, 'kw-warn', [capArrow])}):</strong> ${isMe ? '' : 'przeciwnik '}${makeKw(firstVerb, 'kw-info', replyArrows, replyHl)}${seqTrail}${tail}${playBtn}`;
}

function buildBrilliantDetailedHtml(entry, isMe) {
  const { fenBefore, fenAfter, evalBefore, evalAfter, moveObj, sac, wpBefore, wpAfter, motifsData, deepBranches } = entry;
  const mover = moveObj.color;
  const sacPieceType = sac && sac.piece ? sac.piece : moveObj.piece;
  const sacSq = sac && sac.square ? sac.square : moveObj.to;
  const sacArrows = sac && sac.square && sac.square !== moveObj.to
    ? [{ from: moveObj.from, to: moveObj.to, color: 'rgba(27, 172, 166, 0.95)' }, { from: moveObj.to, to: sac.square, color: 'rgba(255, 164, 89, 0.85)' }]
    : [{ from: moveObj.from, to: moveObj.to, color: 'rgba(27, 172, 166, 0.95)' }];
  const sacKw = makeKw(`poświęcenie ${pf(sacPieceType, 'gen')} na ${sacSq}`, 'kw-info', sacArrows, [{ sq: sacSq, color: 'rgba(27, 172, 166, 0.42)' }]);

  const gAfter = new Chess(fenAfter);
  const discAtk = motifsData.discAttack;
  const discChk = motifsData.discInfo;
  const directThreats = findDirectTargetsFromSquare(fenAfter, moveObj.to, moveObj.piece, mover).filter(t => t.val >= 3 && t.type !== 'k');

  const ideas = [];
  if (discChk) ideas.push(`odsłania szacha ${pf(discChk.attackerType, 'ins')} z ${discChk.attackerSq}`);
  if (discAtk) {
    const daArr = [{ from: moveObj.from, to: moveObj.to, color: 'rgba(27, 172, 166, 0.92)' }, { from: discAtk.attackerSq, to: discAtk.targetSq, color: 'rgba(250, 65, 45, 0.95)' }];
    ideas.push(`odsłania ${makeKw(`atak ${pf(discAtk.attackerType, 'gen')} z ${discAtk.attackerSq} na ${pf(discAtk.targetType, 'acc')} (${discAtk.targetSq})`, 'kw-danger', daArr, [{ sq: discAtk.targetSq, color: 'rgba(250, 65, 45, 0.38)' }])}`);
  }
  if (directThreats.length >= 1) ideas.push(`jednocześnie atakuje ${pf(directThreats[0].type, 'acc')} na ${directThreats[0].sq}`);
  if (gAfter.in_check() && !discChk) ideas.push(`daje forsownego szacha na ${moveObj.to}`);

  const rescueNote = wpBefore < 38 && wpAfter >= 48
    ? (isMe ? ' Ratujesz tym partię z przegranej!' : ' Przeciwnik wyrywa tym partię z opresji!')
    : '';
  const intro = ideas.length
    ? `${isMe ? 'Genialne' : 'Przeciwnik zagrał genialne'} ${sacKw}! Ruch ${moveObj.san} ${ideas.join(' oraz ')}.${rescueNote}`
    : `${isMe ? 'Genialne' : 'Przeciwnik zagrał genialne'} ${sacKw}! ${isMe ? 'Rzucasz' : 'Rzuca'} figurę pod bicie, tworząc nieodparte groźby.${rescueNote}`;

  const bullets = [];
  const captureBranches = (deepBranches && deepBranches.captures) ? deepBranches.captures : [];
  for (const br of captureBranches) {
    const html = formatBranchFromEngine(br, fenAfter, mover, isMe);
    if (html) bullets.push(html);
  }

  const linesAfter = evalAfter && evalAfter.lines ? evalAfter.lines : [];
  const mainLine = linesAfter[0];
  if (mainLine && mainLine.pv && mainLine.pv.length) {
    const summary = summarizePvPayoff(fenAfter, mainLine.pv, evalAfter, mover, isMe);
    const s0 = summary.steps[0], s1 = summary.steps[1];
    if (s0 && s1 && !captureBranches.some(b => b.move.san === s0.mv.san)) {
      const s0Arr = [{ from: s0.mv.from, to: s0.mv.to, color: 'rgba(255, 164, 89, 0.9)' }];
      const s1Arr = [{ from: s1.mv.from, to: s1.mv.to, color: 'rgba(27, 172, 166, 0.95)' }];
      if (summary.steps[3]) s1Arr.push({ from: summary.steps[3].mv.from, to: summary.steps[3].mv.to, color: 'rgba(129, 182, 76, 0.92)' });
      const playBtn = makeBranchPlayBtn(fenAfter, mainLine.pv, `Najlepsza obrona (${s0.mv.san})`);
      bullets.push(`<strong>Najlepsza obrona (${isMe ? 'rywal odmawia i musi' : 'odmawiasz i musisz'} ${makeKw(describeMoveNatural(s0.fenBefore, s0.uci, 'inf'), 'kw-warn', s0Arr)} — ${s0.mv.san}):</strong> wtedy ${isMe ? '' : 'przeciwnik '}${makeKw(describeMoveNatural(s1.fenBefore, s1.uci, isMe ? '2nd' : '3rd'), 'kw-info', s1Arr)} (${formatLineStepsSnippet(summary.steps.slice(1), 6)}), ${summary.outcomeText}.${playBtn}`);
    }
  }

  if (linesAfter[1] && linesAfter[1].pv && linesAfter[1].pv.length >= 2) {
    const altLine = linesAfter[1];
    const altSim = summarizePvPayoff(fenAfter, altLine.pv, altLine, mover, isMe);
    const a0 = altSim.steps[0], a1 = altSim.steps[1];
    if (a0 && a1 && !captureBranches.some(b => b.move.san === a0.mv.san) && (!mainLine || mainLine.uci !== altLine.uci)) {
      const a0Arr = [{ from: a0.mv.from, to: a0.mv.to, color: 'rgba(255, 164, 89, 0.86)' }];
      const a1Arr = [{ from: a1.mv.from, to: a1.mv.to, color: 'rgba(27, 172, 166, 0.94)' }];
      const playBtn = makeBranchPlayBtn(fenAfter, altLine.pv, `Alternatywa (${a0.mv.san})`);
      bullets.push(`<strong>Inna próba obrony (${makeKw(a0.mv.san, 'kw-warn', a0Arr)}):</strong> ${isMe ? '' : 'przeciwnik '}${makeKw(describeMoveNatural(a1.fenBefore, a1.uci, isMe ? '2nd' : '3rd'), 'kw-info', a1Arr)} (${formatLineStepsSnippet(altSim.steps.slice(1), 4)}) — ${altSim.outcomeText}.${playBtn}`);
    }
  }

  const secondBestBefore = evalBefore && evalBefore.lines && evalBefore.lines[1] ? evalBefore.lines[1] : null;
  if (secondBestBefore && secondBestBefore.pv && secondBestBefore.pv.length >= 2) {
    const sbSan = uciToSan(fenBefore, secondBestBefore.uci);
    const gSb = new Chess(fenBefore);
    gSb.move({ from: secondBestBefore.uci.slice(0,2), to: secondBestBefore.uci.slice(2,4), promotion: secondBestBefore.uci[4] || 'q' });
    const sbReply = uciToSan(gSb.fen(), secondBestBefore.pv[1]);
    const playBtn = makeBranchPlayBtn(fenBefore, secondBestBefore.pv, `Dlaczego nie ${sbSan}`);
    bullets.push(`<strong>Dlaczego nie zwykły ruch (np. ${makeKw(sbSan, 'kw-warn', [{ from: secondBestBefore.uci.slice(0,2), to: secondBestBefore.uci.slice(2,4), color: 'rgba(180, 180, 180, 0.85)' }])})?</strong> Dałby czas na ${sbReply} (ocena spadłaby do ${formatEval(secondBestBefore.cp, secondBestBefore.mate)}) i cały cios przepadłby bezpowrotnie.${playBtn}`);
  }

  const detailsHtml = bullets.length ? `<ul class="brilliant-detail-list">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : '';
  return `${intro}${makeMoreBlock(detailsHtml)}`;
}

function buildGreatDetailedHtml(entry, isMe) {
  const { fenBefore, fenAfter, evalBefore, evalAfter, moveObj, sac, wpBefore, wpAfter, motifsData, deepBranches } = entry;
  const mover = moveObj.color;
  const playedKw = makeKw(describeMoveNatural(fenBefore, moveObj.from + moveObj.to + (moveObj.promotion || ''), 'inf'), 'kw-info', [{ from: moveObj.from, to: moveObj.to, color: 'rgba(92, 139, 176, 0.95)' }], [{ sq: moveObj.to, color: 'rgba(92, 139, 176, 0.38)' }]);

  let intro = '';
  if (wpBefore < 45 && wpAfter >= 45) {
    intro = `${isMe ? 'Wspaniały ratunek!' : 'Przeciwnik znalazł jedyny ratunek!'} Trzeba było dokładnie ${playedKw} (${moveObj.san}) — każdy inny ruch przegrywał partię.`;
  } else if (sac && sac.isSacrifice) {
    const da = motifsData.discAttack;
    const extra = da ? ` i odsłania atak ${pf(da.attackerType, 'gen')} z ${da.attackerSq} na ${pf(da.targetType, 'acc')} (${da.targetSq})` : '';
    intro = `${isMe ? 'Wspaniałe zagranie taktyczne!' : 'Przeciwnik zagrał wspaniały ruch taktyczny!'} ${moveObj.san} zostawia ${pf(sac.piece, 'acc')} na ${sac.square} pod biciem${extra}, zmuszając do niezwykle precyzyjnej obrony.`;
  } else if (motifsData.forkInfo && motifsData.forkInfo.isStrong) {
    intro = `${isMe ? 'Wspaniały cios!' : 'Wspaniały cios rywala!'} Trzeba było ${playedKw} (${moveObj.san}), wbijając mocne widełki na ${motifsData.forkTargets.slice(0, 2).map(t => t.text).join(' i ')}.`;
  } else if (motifsData.discInfo) {
    intro = `${isMe ? 'Wspaniały szach z odsłony!' : 'Przeciwnik znalazł jedyny szach z odsłony!'} Ruch ${moveObj.san} odsłania ogień ${pf(motifsData.discInfo.attackerType, 'gen')} z ${motifsData.discInfo.attackerSq} na króla.`;
  } else {
    intro = `${isMe ? 'Wspaniały, jedyny ruch!' : 'Przeciwnik znalazł jedyny mocny ruch!'} Decyzja, żeby ${playedKw} (${moveObj.san}), jako jedyna utrzymuje pełną kontrolę nad pozycją.`;
  }

  const bullets = [];
  const captureBranches = (deepBranches && deepBranches.captures) ? deepBranches.captures : [];
  for (const br of captureBranches) {
    const html = formatBranchFromEngine(br, fenAfter, mover, isMe);
    if (html) bullets.push(html);
  }

  const linesAfter = evalAfter && evalAfter.lines ? evalAfter.lines : [];
  if (linesAfter[0] && linesAfter[0].pv && linesAfter[0].pv.length) {
    const mainSim = summarizePvPayoff(fenAfter, linesAfter[0].pv, evalAfter, mover, isMe);
    const s0 = mainSim.steps[0], s1 = mainSim.steps[1];
    if (s0 && s1 && !captureBranches.some(b => b.move.san === s0.mv.san)) {
      const s0Arr = [{ from: s0.mv.from, to: s0.mv.to, color: 'rgba(255, 164, 89, 0.88)' }];
      const s1Arr = [{ from: s1.mv.from, to: s1.mv.to, color: 'rgba(92, 139, 176, 0.96)' }];
      if (mainSim.steps[3]) s1Arr.push({ from: mainSim.steps[3].mv.from, to: mainSim.steps[3].mv.to, color: 'rgba(129, 182, 76, 0.92)' });
      const playBtn = makeBranchPlayBtn(fenAfter, linesAfter[0].pv, `Główna linia (${s0.mv.san})`);
      bullets.push(`<strong>Główna linia (po najlepszej obronie ${makeKw(describeMoveNatural(s0.fenBefore, s0.uci, 'inf'), 'kw-warn', s0Arr)} — ${s0.mv.san}):</strong> ${isMe ? '' : 'rywal '}${makeKw(describeMoveNatural(s1.fenBefore, s1.uci, isMe ? '2nd' : '3rd'), 'kw-info', s1Arr)} (${formatLineStepsSnippet(mainSim.steps.slice(1), 7)}), ${mainSim.outcomeText}.${playBtn}`);
    }
  }

  if (linesAfter[1] && linesAfter[1].pv && linesAfter[1].pv.length >= 2) {
    const altSim = summarizePvPayoff(fenAfter, linesAfter[1].pv, linesAfter[1], mover, isMe);
    const a0 = altSim.steps[0], a1 = altSim.steps[1];
    if (a0 && a1 && !captureBranches.some(b => b.move.san === a0.mv.san) && (!linesAfter[0] || linesAfter[0].uci !== linesAfter[1].uci)) {
      const a0Arr = [{ from: a0.mv.from, to: a0.mv.to, color: 'rgba(255, 164, 89, 0.84)' }];
      const a1Arr = [{ from: a1.mv.from, to: a1.mv.to, color: 'rgba(92, 139, 176, 0.94)' }];
      const playBtn = makeBranchPlayBtn(fenAfter, linesAfter[1].pv, `Wariant po ${a0.mv.san}`);
      bullets.push(`<strong>Gdyby zamiast tego poszło ${makeKw(a0.mv.san, 'kw-warn', a0Arr)}:</strong> wchodzi ${makeKw(describeMoveNatural(a1.fenBefore, a1.uci, isMe ? '2nd' : '3rd'), 'kw-info', a1Arr)} (${formatLineStepsSnippet(altSim.steps.slice(1), 5)}), ${altSim.outcomeText}.${playBtn}`);
    }
  }

  const secondLine = evalBefore && evalBefore.lines && evalBefore.lines[1] ? evalBefore.lines[1] : null;
  if (secondLine && secondLine.pv && secondLine.pv.length >= 2) {
    const sbUci = secondLine.uci;
    const sbSan = uciToSan(fenBefore, sbUci);
    const gAlt = new Chess(fenBefore);
    gAlt.move({ from: sbUci.slice(0,2), to: sbUci.slice(2,4), promotion: sbUci[4] || 'q' });
    const altOppUci = secondLine.pv[1];
    const altArr = [{ from: sbUci.slice(0,2), to: sbUci.slice(2,4), color: 'rgba(180, 180, 180, 0.8)' }, { from: altOppUci.slice(0,2), to: altOppUci.slice(2,4), color: 'rgba(250, 65, 45, 0.9)' }];
    const playBtn = makeBranchPlayBtn(fenBefore, secondLine.pv, `Dlaczego nie ${sbSan}`);
    bullets.push(`<strong>Dlaczego inne ruchy nie działały (np. ${makeKw(sbSan, 'kw-warn', altArr)})?</strong> Pozwalały od razu ${describeMoveNatural(gAlt.fen(), altOppUci, 'inf')} (${uciToSan(gAlt.fen(), altOppUci)}) i ocena spadała do <strong>${formatEval(secondLine.cp, secondLine.mate)}</strong>.${playBtn}`);
  }

  const detailsHtml = bullets.length ? `<ul class="great-detail-list">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : '';
  return `${intro}${makeMoreBlock(detailsHtml)}`;
}

function buildBlunderDetailListHtml(entry, isMe) {
  const { fenAfter, evalAfter, moveObj, deepBranches } = entry;
  const pv = evalAfter && evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].pv : [];
  if (!pv.length) return '';

  const oppColor = moveObj.color === 'w' ? 'b' : 'w';
  const oppSim = summarizePvPayoff(fenAfter, pv, evalAfter, oppColor, !isMe);
  if (!oppSim.steps.length) return '';

  const s0 = oppSim.steps[0], s1 = oppSim.steps[1] || null, s2 = oppSim.steps[2] || null;
  const bullets = [];

  const trapped = detectTrappedPieceAfterRefutation(s0.fenAfter, moveObj.color, moveObj.to);
  if (trapped) {
    const trapArr = [{ from: s0.mv.from, to: s0.mv.to, color: 'rgba(250, 65, 45, 0.95)' }, { from: s0.mv.to, to: trapped.sq, color: 'rgba(255, 164, 89, 0.95)' }];
    const trapHl = [{ sq: trapped.sq, color: 'rgba(250, 65, 45, 0.44)' }, ...trapped.unsafeEscapes.map(sq => ({ sq, color: 'rgba(255, 164, 89, 0.34)' }))];
    const escInfo = trapped.unsafeEscapes.length ? `każde pole ucieczki (${trapped.unsafeEscapes.join(', ')}) jest pod biciem` : 'nie ma ani jednego legalnego pola ucieczki';
    const playBtn = makeBranchPlayBtn(fenAfter, pv, `Pułapka po ${s0.mv.san}`);
    bullets.push(`<strong>Pułapka na figurę:</strong> po ${makeKw(`${describeMoveNatural(s0.fenBefore, s0.uci, 'inf')} (${s0.mv.san})`, 'kw-danger', trapArr, trapHl)} ${apText('uwieziony', trapped.piece, 'nom')} na <strong>${trapped.sq}</strong> nie ma wyjścia — ${escInfo}.${playBtn}`);
  }

  if (s1 && s2) {
    const seqArr = [{ from: s0.mv.from, to: s0.mv.to, color: 'rgba(250, 65, 45, 0.92)' }, { from: s2.mv.from, to: s2.mv.to, color: 'rgba(255, 164, 89, 0.94)' }];
    const playBtn = makeBranchPlayBtn(fenAfter, pv, `Kara po ${moveObj.san}`);
    bullets.push(`<strong>Przebieg kary (${makeKw(formatLineStepsSnippet(oppSim.steps, 7), 'kw-danger', seqArr, [{ sq: s2.mv.to, color: 'rgba(250, 65, 45, 0.36)' }])}):</strong> nawet jeśli ${isMe ? 'spróbujesz' : 'rywal spróbuje'} się bronić (${describeMoveNatural(s1.fenBefore, s1.uci, 'inf')} — ${s1.mv.san}), ${isMe ? 'rywal' : ''} ${describeMoveNatural(s2.fenBefore, s2.uci, isMe ? '3rd' : '2nd')} (${s2.mv.san}) i kończy ${oppSim.outcomeText}.${playBtn}`);
  } else if (s0 && !trapped) {
    const playBtn = makeBranchPlayBtn(fenAfter, pv, `Kara (${s0.mv.san})`);
    bullets.push(`<strong>Konsekwencja:</strong> po ${makeKw(s0.mv.san, 'kw-danger', [{ from: s0.mv.from, to: s0.mv.to, color: 'rgba(250, 65, 45, 0.94)' }], [{ sq: s0.mv.to, color: 'rgba(250, 65, 45, 0.36)' }])} ${isMe ? 'rywal wychodzi na wyraźny plus' : 'wychodzisz na ogromną przewagę'} — ${oppSim.outcomeText}.${playBtn}`);
  }

  if (deepBranches && deepBranches.blunderEscapeTests && deepBranches.blunderEscapeTests.length) {
    const test = deepBranches.blunderEscapeTests[0];
    const tArr = [{ from: test.escMove.from, to: test.escMove.to, color: 'rgba(255, 164, 89, 0.85)' }, { from: test.punMove.from, to: test.punMove.to, color: 'rgba(250, 65, 45, 0.95)' }];
    bullets.push(`<strong>Dlaczego ucieczka nie ratuje?</strong> Po próbie ucieczki ${makeKw(test.escMove.san, 'kw-warn', tArr)} od razu wchodzi ${test.punMove.san} (${describeMoveNatural(test.fenAfterEsc, test.punUci, 'inf')}).`);
  }

  return bullets.length ? `<ul class="blunder-detail-list">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : '';
}

function analyzePrevention(fenBefore, fenAfter, bestUci, evalAfter, m) {
  const pvAfter = evalAfter && evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].pv : [];
  if (!bestUci || bestUci.length < 4) return null;

  const gBest = new Chess(fenBefore);
  const bm = gBest.move({ from: bestUci.slice(0,2), to: bestUci.slice(2,4), promotion: bestUci[4] || 'q' });
  if (!bm) return null;

  const bestArrow = [{ from: bm.from, to: bm.to, color: 'rgba(129, 182, 76, 0.95)' }];
  const hangAfterBest = findHangingPiecesForSide(gBest.fen(), bm.color);
  const savedHang = m.hangingSelf.find(h => !hangAfterBest.some(hb => hb.sq === h.sq));

  if (pvAfter.length > 0) {
    const pvSim = simulatePvExchange(fenAfter, pvAfter, bm.color, 12);
    const ref0 = pvSim.steps[0] ? pvSim.steps[0].mv : null;
    if (ref0) {
      const refArrow = { from: ref0.from, to: ref0.to, color: 'rgba(250, 65, 45, 0.72)' };
      const gTest = new Chess(gBest.fen());
      const tryRef0 = gTest.move({ from: ref0.from, to: ref0.to, promotion: ref0.promotion || 'q' });

      if (pvSim.steps[0].isMate && (!tryRef0 || !gTest.in_checkmate())) {
        return { text: `zapobiegało natychmiastowemu matowi (${ref0.san})`, arrows: [...bestArrow, refArrow], highlights: [{ sq: ref0.to, color: 'rgba(250, 65, 45, 0.34)' }, { sq: bm.to, color: 'rgba(129, 182, 76, 0.38)' }] };
      }
      if (pvSim.steps.some((st, idx) => idx % 2 === 0 && st.isMate) && (!tryRef0 || !gTest.in_check())) {
        return { text: `powstrzymywało siatkę matową zaczynającą się od ${ref0.san}`, arrows: [...bestArrow, refArrow], highlights: [{ sq: ref0.to, color: 'rgba(250, 65, 45, 0.34)' }, { sq: bm.to, color: 'rgba(129, 182, 76, 0.38)' }] };
      }
      const batAfterRef = detectDiscoveredBattery(pvSim.steps[0].fenAfter, ref0);
      if (batAfterRef && (!tryRef0 || !detectDiscoveredBattery(gTest.fen(), tryRef0))) {
        return { text: `psuło groźną baterię z ${ref0.san} i nie pozwalało na atak z odkrycia`, arrows: [...bestArrow, refArrow], highlights: [{ sq: bm.to, color: 'rgba(129, 182, 76, 0.42)' }, { sq: ref0.to, color: 'rgba(255, 164, 89, 0.32)' }] };
      }
      const trappedAfterPlayed = detectTrappedPieceAfterRefutation(pvSim.steps[0].fenAfter, bm.color, null);
      if (trappedAfterPlayed && bm.from === trappedAfterPlayed.sq) {
        return { text: `uciekało ${pf(bm.piece, 'ins')} na bezpieczne pole ${bm.to}, zanim wpadło w pułapkę po ${ref0.san}`, arrows: [...bestArrow, refArrow], highlights: [{ sq: bm.to, color: 'rgba(129, 182, 76, 0.44)' }] };
      }
      if (!tryRef0) {
        return { text: `od razu uniemożliwiało przeciwnikowi zagranie ${ref0.san}`, arrows: [...bestArrow, refArrow], highlights: [{ sq: ref0.to, color: 'rgba(250, 65, 45, 0.3)' }, { sq: bm.to, color: 'rgba(129, 182, 76, 0.38)' }] };
      }
      if (pvSim.steps[0].isCheck && !gTest.in_check()) {
        return { text: `schodziło z linii szacha ${ref0.san} i psuło taktyczne groźby`, arrows: [...bestArrow, refArrow], highlights: [{ sq: ref0.to, color: 'rgba(255, 164, 89, 0.34)' }, { sq: bm.to, color: 'rgba(129, 182, 76, 0.38)' }] };
      }
      if (ref0.captured && (-pvSim.netDeltaAfterExchange) >= 1 && (!tryRef0.captured || seeOnSquare(new Chess(gBest.fen()), ref0.to, 0) < 1)) {
        return { text: `ratowało ${pf(ref0.captured, 'acc')} na ${ref0.to} przed utratą po ${ref0.san}`, arrows: [...bestArrow, refArrow], highlights: [{ sq: ref0.to, color: 'rgba(129, 182, 76, 0.42)' }] };
      }
      if (seeOnSquare(gTest, ref0.to, 0) >= PIECE_VAL[ref0.piece]) {
        return { text: `brało pod kontrolę pole ${ref0.to} i wykluczało ruch ${ref0.san}`, arrows: [...bestArrow, { from: bm.to, to: ref0.to, color: 'rgba(92, 139, 176, 0.9)' }], highlights: [{ sq: ref0.to, color: 'rgba(92, 139, 176, 0.38)' }] };
      }
    }
  }

  if (savedHang) {
    return { text: `zabezpieczało ${pf(savedHang.piece, 'acc')} na ${savedHang.sq} przed darmowym zbiciem`, arrows: [...bestArrow, { from: bm.to, to: savedHang.sq, color: 'rgba(92, 139, 176, 0.9)' }], highlights: [{ sq: savedHang.sq, color: 'rgba(129, 182, 76, 0.42)' }] };
  }
  if (gBest.in_check() && pvAfter.length > 0) {
    return { text: `wyprzedzało groźbę ${uciToSan(fenAfter, pvAfter[0])} własnym szachem z tempem`, arrows: bestArrow, highlights: [{ sq: bm.to, color: 'rgba(129, 182, 76, 0.42)' }] };
  }
  return null;
}

function analyzeConcreteBenefit(fenBefore, uci, hangingSelfBefore, phase = 'middlegame') {
  if (!uci || uci.length < 4) return { kind: 'active', reason: 'poprawiało współpracę figur', isConcrete: false, arrows: [], highlights: [] };
  const g = new Chess(fenBefore);
  const m = g.move({ from: uci.slice(0,2), to: uci.slice(2,4), promotion: uci[4] || 'q' });
  if (!m) return { kind: 'active', reason: 'utrzymywało równowagę', isConcrete: false, arrows: [], highlights: [] };

  const fenAfter = g.fen();
  const baseArrow = [{ from: m.from, to: m.to, color: 'rgba(129, 182, 76, 0.95)' }];
  const baseHl = [{ sq: m.to, color: 'rgba(129, 182, 76, 0.35)' }];

  if (g.in_checkmate()) return { kind: 'mate', reason: 'zamykało partię bez żadnej obrony', isConcrete: true, arrows: baseArrow, highlights: baseHl };
  if (hangingSelfBefore && hangingSelfBefore.some(h => h.sq === m.from) && seeOnSquare(g, m.to, 0) === 0) {
    return { kind: 'save', reason: `ratowało ${apText('zagrozony', m.piece, 'acc')} z pola ${m.from}`, isConcrete: true, arrows: baseArrow, highlights: [{ sq: m.from, color: 'rgba(255, 164, 89, 0.38)' }, { sq: m.to, color: 'rgba(129, 182, 76, 0.38)' }] };
  }
  const ps = detectPinOrSkewer(fenAfter, m);
  if (ps.pin) return { kind: 'pin', reason: `wiązało ${pf(ps.pin.target.type, 'acc')} do ${pf(ps.pin.behind.type, 'gen')}`, isConcrete: true, arrows: [...baseArrow, { from: m.to, to: ps.pin.target.sq, color: 'rgba(255, 164, 89, 0.92)' }, { from: ps.pin.target.sq, to: ps.pin.behind.sq, color: 'rgba(250, 65, 45, 0.85)' }], highlights: [{ sq: ps.pin.target.sq, color: 'rgba(255, 164, 89, 0.38)' }] };
  if (ps.skewer) return { kind: 'skewer', reason: `wkręcało spaghetti przez ${pf(ps.skewer.target.type, 'acc')} na ${pf(ps.skewer.behind.type, 'acc')}`, isConcrete: true, arrows: [...baseArrow, { from: m.to, to: ps.skewer.target.sq, color: 'rgba(255, 164, 89, 0.92)' }, { from: ps.skewer.target.sq, to: ps.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.85)' }], highlights: [{ sq: ps.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.35)' }] };

  const bf = detectForkDetails(fenAfter, m);
  if (bf.isStrong && bf.targets.length >= 2) {
    return { kind: 'fork', reason: `robiło mocne widełki na ${bf.targets[0].text} i ${bf.targets[1].text}`, isConcrete: true, arrows: [...baseArrow, { from: m.to, to: bf.targets[0].sq, color: 'rgba(27, 172, 166, 0.95)' }, { from: m.to, to: bf.targets[1].sq, color: 'rgba(27, 172, 166, 0.95)' }], highlights: [{ sq: bf.targets[0].sq, color: 'rgba(27, 172, 166, 0.35)' }, { sq: bf.targets[1].sq, color: 'rgba(27, 172, 166, 0.35)' }] };
  }

  if (m.captured) {
    const seeGain = seeOnSquare(new Chess(fenBefore), m.to, 0);
    if (PIECE_VAL[m.captured] >= 3 && seeGain >= 2) return { kind: 'capture_win', reason: `zdobywało cenny materiał bez strat`, isConcrete: true, arrows: baseArrow, highlights: baseHl };
    if (m.captured === 'p' && seeGain >= 1) {
      if (m.piece === 'r' && ((m.color === 'w' && m.to[1] === '7') || (m.color === 'b' && m.to[1] === '2'))) return { kind: 'seventh', reason: `wrywało się wieżą na przedostatni rząd i zgarniało czystego piona`, isConcrete: true, arrows: baseArrow, highlights: baseHl };
      if (phase === 'endgame') return { kind: 'endgame_pawn', reason: `dawało czystego piona przewagi i ułatwiało drogę do promocji`, isConcrete: true, arrows: baseArrow, highlights: baseHl };
      if (['f','g','h'].includes(m.to[0]) && ['2','7'].includes(m.to[1])) return { kind: 'king_attack', reason: `rozrywało osłonę pionową króla i dawało czystego piona`, isConcrete: true, arrows: baseArrow, highlights: baseHl };
      return { kind: 'capture_pawn', reason: `zdobywało czystego piona i psuło strukturę rywala`, isConcrete: true, arrows: baseArrow, highlights: baseHl };
    }
    return { kind: 'trade', reason: `zdejmowało aktywną figurę rywala na korzystnych warunkach`, isConcrete: true, arrows: baseArrow, highlights: baseHl };
  }

  if (g.in_check()) return { kind: 'check', reason: 'odbierało rywalowi tempo i zmuszało króla do niewygodnej obrony', isConcrete: true, arrows: baseArrow, highlights: baseHl };
  if (m.flags.includes('k') || m.flags.includes('q')) {
    const shelter = m.color === 'w' ? (m.flags.includes('k') ? ['f2','g2','h2','g1'] : ['a2','b2','c2','c1']) : (m.flags.includes('k') ? ['f7','g7','h7','g8'] : ['a7','b7','c7','c8']);
    return { kind: 'castle', reason: 'zabezpieczało króla za ścianą pionów i łączyło wieże', isConcrete: true, arrows: baseArrow, highlights: shelter.map(sq => ({ sq, color: 'rgba(129, 182, 76, 0.34)' })) };
  }
  if (phase === 'endgame' && isPassedPawnMove(fenAfter, m)) return { kind: 'passed_pawn', reason: `pchało groźnego wolnego piona w stronę promocji`, isConcrete: true, arrows: baseArrow, highlights: baseHl };

  const concreteStrat = analyzeConcreteStrategicEffect(fenBefore, m, fenAfter, phase);
  if (concreteStrat) return { kind: concreteStrat.kind, reason: concreteStrat.text, isConcrete: true, arrows: concreteStrat.arrows, highlights: concreteStrat.highlights };
  if (m.piece === 'r' && isFileOpenForSide(g.board(), m.to[0], m.color)) return { kind: 'open_file', reason: `przejmowało otwartą kolumnę ${m.to[0]} dla ciężkich figur`, isConcrete: true, arrows: baseArrow, highlights: fileHighlights(m.to[0]) };

  const afterSelfHang = findHangingPiecesForSide(fenAfter, m.color);
  if (hangingSelfBefore && hangingSelfBefore.length > 0 && afterSelfHang.length < hangingSelfBefore.length) {
    const saved = hangingSelfBefore[0];
    return { kind: 'defend', reason: `broniło ${apText('zagrozony', saved.piece, 'gen')} na ${saved.sq}`, isConcrete: true, arrows: [...baseArrow, { from: m.to, to: saved.sq, color: 'rgba(92, 139, 176, 0.92)' }], highlights: [{ sq: saved.sq, color: 'rgba(92, 139, 176, 0.38)' }] };
  }
  if (phase === 'opening' && (m.piece === 'n' || m.piece === 'b') && ['1','8'].includes(m.from[1])) {
    return { kind: 'develop', reason: `wyprowadzało ${pf(m.piece, 'acc')} z pierwszej linii i przyspieszało roszadę`, isConcrete: true, arrows: baseArrow, highlights: [{ sq: m.to, color: 'rgba(92, 139, 176, 0.38)' }] };
  }
  return { kind: 'active', reason: phase === 'endgame' ? `utrzymywało aktywność figur i pilnowało pól przemiany` : `poprawiało współpracę figur i broniło słabych punktów wokół ${m.to}`, isConcrete: false, arrows: baseArrow, highlights: baseHl };
}

function buildBetterWhyBlock(params) {
  const { fenBefore, fenAfter, bestUci, bestKw, bestSan, bestBenefit, evalBefore, evalAfter, m, phase, moveObj, isMe } = params;
  if (!bestUci || bestUci.length < 4) return '';

  const gBest = new Chess(fenBefore);
  const bm = gBest.move({ from: bestUci.slice(0,2), to: bestUci.slice(2,4), promotion: bestUci[4] || 'q' });
  if (!bm) return `${isMe ? 'Lepiej było' : 'Dla rywala lepiej było'} ${bestKw} (${bestSan}).`;

  const bestArrow = [{ from: bm.from, to: bm.to, color: 'rgba(129, 182, 76, 0.95)' }];
  const prevention = analyzePrevention(fenBefore, fenAfter, bestUci, evalAfter, m);
  const concreteStrat = analyzeConcreteStrategicEffect(fenBefore, bm, gBest.fen(), phase);

  let usedKind = bestBenefit.kind;
  let sentence1 = '';
  let usedPreventionInS1 = false;

  if (prevention && (!bestBenefit.isConcrete || bestBenefit.kind === 'active')) {
    sentence1 = `${isMe ? 'Lepiej było' : 'Przeciwnik miał lepszy ruch —'} ${bestKw} (${bestSan}), ponieważ ${makeKw(prevention.text, 'kw-info', prevention.arrows, prevention.highlights)}.`;
    usedKind = 'prevent';
    usedPreventionInS1 = true;
  } else {
    sentence1 = `${isMe ? 'Lepiej było' : 'Przeciwnik miał lepszy ruch —'} ${bestKw} (${bestSan}), ponieważ ${makeKw(bestBenefit.reason, 'kw-info', bestBenefit.arrows, bestBenefit.highlights)}.`;
  }

  let sentence2 = '';
  if (prevention && !usedPreventionInS1) {
    sentence2 = `Dodatkowo taki wybór ${makeKw(prevention.text, 'kw-warn', prevention.arrows, prevention.highlights)}.`;
  } else if (concreteStrat && concreteStrat.kind !== usedKind) {
    sentence2 = `Przy okazji taki ruch ${makeKw(concreteStrat.text, 'kw-info', concreteStrat.arrows, concreteStrat.highlights)}.`;
  } else if (phase === 'endgame') {
    if (bm.piece === 'k' && usedKind !== 'king_endgame') sentence2 = `W końcówce aktywny król sam pilnuje kluczowych pól przemiany i wspiera marsz pionów.`;
    else if (bm.piece === 'r' && usedKind !== 'open_file' && usedKind !== 'seventh') sentence2 = `W końcówce kluczowe jest utrzymanie ${makeKw(`aktywnej wieży na linii ${bm.to[0]}`, 'kw-info', bestArrow, fileHighlights(bm.to[0]))}, żeby nie dać się zepchnąć do obrony.`;
    else sentence2 = `W końcówce liczy się każde tempo — zachowujesz aktywność i nie ułatwiasz przeciwnikowi marszu pionów.`;
  } else if (phase === 'opening') {
    if ((bm.flags.includes('k') || bm.flags.includes('q')) && usedKind !== 'castle') sentence2 = `W debiucie szybkie schowanie króla pozwala bezpiecznie otworzyć środek i połączyć wieże.`;
    else if ((bm.piece === 'n' || bm.piece === 'b') && usedKind !== 'develop') sentence2 = `W otwarciu każda wyprowadzona figura przybliża roszadę i ułatwia walkę o środek.`;
    else sentence2 = `Na tym etapie debiutu nie tracisz tempa i utrzymujesz zdrową strukturę pionów.`;
  } else {
    if (bm.piece === 'r' && usedKind !== 'open_file' && usedKind !== 'seventh') sentence2 = `W grze środkowej wieża zyskuje aktywność na linii (${makeKw(`kolumnę ${bm.to[0]}`, 'kw-info', bestArrow, fileHighlights(bm.to[0]))}) i wywiera stały nacisk.`;
    else if (bm.piece === 'k') sentence2 = `Król schodzi z linii ognia na ${makeKw(`bezpieczniejsze pole ${bm.to}`, 'kw-info', bestArrow, [{ sq: bm.to, color: 'rgba(92, 139, 176, 0.4)' }])}, ograniczając taktyczne szanse rywala.`;
    else sentence2 = `W grze środkowej pozwala to utrzymać inicjatywę i lepiej skoordynować wszystkie figury.`;
  }

  let sentence3 = '';
  const pvRaw = evalBefore.lines[0] ? evalBefore.lines[0].pv : [];
  const pvList = pvToSanList(fenBefore, pvRaw);
  const sign = moveObj.color === 'w' ? 1 : -1;
  if (evalBefore.mate !== null && evalBefore.mate * sign > 0) {
    sentence3 = `Taka gra otwiera bezpośrednią drogę do forsownego mata bez żadnej obrony.`;
  } else if (pvRaw.length >= 3 && pvList.length >= 3) {
    const r1 = pvRaw[1], r2 = pvRaw[2];
    const contKw = makeKw(`kontynuować ruchem ${pvList[2]}`, '', [{ from: r1.slice(0,2), to: r1.slice(2,4), color: 'rgba(255, 164, 89, 0.82)' }, { from: r2.slice(0,2), to: r2.slice(2,4), color: 'rgba(129, 182, 76, 0.95)' }], [{ sq: r2.slice(2,4), color: 'rgba(129, 182, 76, 0.36)' }]);
    sentence3 = isMe ? `Po najlepszej odpowiedzi rywala (${pvList[1]}) możesz spokojnie ${contKw} i utrzymać kontrolę.` : `Po Twojej odpowiedzi (${pvList[1]}) przeciwnik mógł ${contKw} i pozostać w grze.`;
  } else if (pvRaw.length >= 2 && pvList.length >= 2) {
    const r1 = pvRaw[1];
    sentence3 = `Nawet po najsilniejszej odpowiedzi (${makeKw(pvList[1], 'kw-warn', [{ from: r1.slice(0,2), to: r1.slice(2,4), color: 'rgba(255, 164, 89, 0.9)' }])}) pozycja zostaje stabilna i bez strat.`;
  } else {
    sentence3 = isMe ? `Dzięki temu unikasz kłopotów w kolejnych ruchach i zachowujesz pełną kontrolę.` : `Dzięki temu przeciwnik uniknąłby natychmiastowych strat.`;
  }

  return [sentence1, sentence2, sentence3].filter(Boolean).join(' ');
}

function analyzeImmediateBadReason(entry, isMe) {
  const { fenAfter, evalAfter, moveObj } = entry;
  const pv = evalAfter && evalAfter.lines && evalAfter.lines[0] ? evalAfter.lines[0].pv : [];
  if (!pv.length) return '';

  const pvSim = simulatePvExchange(fenAfter, pv, moveObj.color, 12);
  if (!pvSim.steps.length) return '';

  const s0 = pvSim.steps[0], m0 = s0.mv;
  const realNetLoss = -pvSim.netDeltaAfterExchange;
  const seeOnM0 = m0.captured ? seeOnSquare(new Chess(fenAfter), m0.to, 0) : 0;
  const isEqualTradeRecap = Boolean(moveObj.captured && m0.captured && m0.to === moveObj.to && PIECE_VAL[moveObj.captured] >= PIECE_VAL[moveObj.piece]);

  const arr0 = [{ from: m0.from, to: m0.to, color: 'rgba(250, 65, 45, 0.95)' }];
  const hl0 = [{ sq: m0.to, color: 'rgba(250, 65, 45, 0.36)' }];
  const nat0 = describeMoveNatural(fenAfter, s0.uci, 'inf');
  const kw0 = makeKw(nat0, 'kw-danger', arr0, hl0);

  if (s0.isMate) return isMe ? `Pozwalasz rywalowi od razu ${kw0} (${m0.san}) i kończysz partię.` : `Przeciwnik podstawia mata — możesz od razu ${kw0} (${m0.san})!`;

  const trapped = detectTrappedPieceAfterRefutation(s0.fenAfter, moveObj.color, moveObj.to);
  if (trapped && trapped.isAttacked) {
    const tArr = [...arr0, { from: m0.to, to: trapped.sq, color: 'rgba(255, 164, 89, 0.95)' }];
    const tHl = [{ sq: trapped.sq, color: 'rgba(250, 65, 45, 0.44)' }, ...trapped.unsafeEscapes.map(sq => ({ sq, color: 'rgba(255, 164, 89, 0.32)' }))];
    return isMe
      ? `Ten ruch wpędza ${apText('twoj', trapped.piece, 'acc')} na ${trapped.sq} w pułapkę — rywal może ${makeKw(nat0, 'kw-danger', tArr, tHl)} (${m0.san}) i odciąć wszystkie drogi ucieczki.`
      : `Przeciwnik wpędził ${apText('swoj', trapped.piece, 'acc')} na ${trapped.sq} w pułapkę — możesz ${makeKw(nat0, 'kw-danger', tArr, tHl)} (${m0.san}) i zamknąć tę figurę!`;
  }

  const bat0 = detectDiscoveredBattery(s0.fenAfter, m0);
  if (bat0) {
    const bArr = [...arr0, { from: bat0.backSq, to: bat0.target.sq, color: 'rgba(255, 164, 89, 0.95)' }];
    const bHl = [{ sq: bat0.blocker.sq, color: 'rgba(92, 139, 176, 0.36)' }, { sq: bat0.target.sq, color: 'rgba(250, 65, 45, 0.4)' }];
    const tTxt = bat0.target.type === 'k' ? `króla na ${bat0.target.sq}` : `${pf(bat0.target.type, 'acc')} na ${bat0.target.sq}`;
    return isMe
      ? `Pozwalasz przeciwnikowi ${makeKw(nat0, 'kw-danger', bArr, bHl)} (${m0.san}), ustawiając baterię za ${pf(bat0.blocker.type, 'ins')} na ${tTxt} z groźbą bicia z odkrycia.`
      : `Przeciwnik pozwala Ci ${makeKw(nat0, 'kw-danger', bArr, bHl)} (${m0.san}), tworząc baterię za ${pf(bat0.blocker.type, 'ins')} na ${tTxt} i grożąc biciem z odkrycia.`;
  }

  if (m0.captured && !isEqualTradeRecap && PIECE_VAL[m0.captured] >= 3 && seeOnM0 >= 2 && realNetLoss >= 2) {
    return isMe ? `Pozwalasz przeciwnikowi od razu ${kw0} (${m0.san}), tracąc czysty materiał.` : `Przeciwnik pozwala Ci od razu ${kw0} (${m0.san}) i wygrać czysty materiał!`;
  }

  const ps0 = detectPinOrSkewer(s0.fenAfter, m0);
  if (ps0.pin) {
    const pArr = [{ from: m0.from, to: m0.to, color: 'rgba(250, 65, 45, 0.92)' }, { from: m0.to, to: ps0.pin.target.sq, color: 'rgba(255, 164, 89, 0.95)' }, { from: ps0.pin.target.sq, to: ps0.pin.behind.sq, color: 'rgba(250, 65, 45, 0.85)' }];
    return isMe
      ? `Pozwalasz rywalowi ${makeKw(nat0, 'kw-danger', pArr, [{ sq: ps0.pin.target.sq, color: 'rgba(255, 164, 89, 0.38)' }])} (${m0.san}), wiążąc ${apText('twoj', ps0.pin.target.type, 'acc')} do ${pf(ps0.pin.behind.type, 'gen')}.`
      : `Przeciwnik pozwala Ci ${makeKw(nat0, 'kw-danger', pArr, [{ sq: ps0.pin.target.sq, color: 'rgba(255, 164, 89, 0.38)' }])} (${m0.san}), wiążąc jego ${pf(ps0.pin.target.type, 'acc')} do ${pf(ps0.pin.behind.type, 'gen')}.`;
  }
  if (ps0.skewer) {
    const sArr = [{ from: m0.from, to: m0.to, color: 'rgba(250, 65, 45, 0.92)' }, { from: m0.to, to: ps0.skewer.target.sq, color: 'rgba(255, 164, 89, 0.95)' }, { from: ps0.skewer.target.sq, to: ps0.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.85)' }];
    return isMe
      ? `Pozwalasz rywalowi wkręcić spaghetti — może ${makeKw(nat0, 'kw-danger', sArr, hl0)} (${m0.san}), przebijając ${pf(ps0.skewer.target.type, 'acc')}.`
      : `Przeciwnik wpuszcza Cię w spaghetti — możesz ${makeKw(nat0, 'kw-danger', sArr, hl0)} (${m0.san}), przebijając ${pf(ps0.skewer.target.type, 'acc')}.`;
  }

  const fk0 = detectForkDetails(s0.fenAfter, m0);
  if (fk0.isStrong && fk0.targets.length >= 2) {
    const fArr = [{ from: m0.from, to: m0.to, color: 'rgba(250, 65, 45, 0.92)' }, { from: m0.to, to: fk0.targets[0].sq, color: 'rgba(255, 164, 89, 0.95)' }, { from: m0.to, to: fk0.targets[1].sq, color: 'rgba(255, 164, 89, 0.95)' }];
    const fHl = [{ sq: fk0.targets[0].sq, color: 'rgba(255, 164, 89, 0.38)' }, { sq: fk0.targets[1].sq, color: 'rgba(255, 164, 89, 0.38)' }];
    return isMe
      ? `Wpuszczasz rywala w mocne widełki — może ${makeKw(nat0, 'kw-danger', fArr, fHl)} (${m0.san}), atakując ${fk0.targets[0].text} i ${fk0.targets[1].text}.`
      : `Przeciwnik wpada w Twoje mocne widełki — możesz ${makeKw(nat0, 'kw-danger', fArr, fHl)} (${m0.san}), atakując ${fk0.targets[0].text} i ${fk0.targets[1].text}.`;
  }

  const mateStep = pvSim.steps.find((st, idx) => idx > 0 && idx % 2 === 0 && st.isMate);
  if (mateStep) {
    const arrM = [{ from: m0.from, to: m0.to, color: 'rgba(250, 65, 45, 0.92)' }, { from: mateStep.mv.from, to: mateStep.mv.to, color: 'rgba(255, 164, 89, 0.95)' }];
    return isMe ? `Wpuszczasz przeciwnika w forsowną siatkę matową zaczynającą się od ${makeKw(nat0, 'kw-danger', arrM, hl0)} (${m0.san}).` : `Przeciwnik wpadł w forsowną siatkę matową zaczynającą się od ${makeKw(nat0, 'kw-danger', arrM, hl0)} (${m0.san})!`;
  }

  if (isEqualTradeRecap) {
    const s2 = pvSim.steps[2];
    const afterExchange = s2 ? `, po czym przeciwnik przejmuje kontrolę (${s2.mv.san}) i wykorzystuje słabości` : `, co pozwala mu zaktywizować ${pf(m0.piece, 'acc')} z zyskiem tempa`;
    return isMe ? `Ta wymiana gra na rękę rywalowi — może ${kw0} (${m0.san})${afterExchange}.` : `Ta wymiana przeciwnika jest dla Ciebie świetna — możesz ${kw0} (${m0.san})${afterExchange}.`;
  }

  if (realNetLoss >= 2 && pvSim.steps.length >= 3) {
    const s2 = pvSim.steps[2];
    const arr2 = [{ from: m0.from, to: m0.to, color: 'rgba(250, 65, 45, 0.92)' }, { from: s2.mv.from, to: s2.mv.to, color: 'rgba(255, 164, 89, 0.95)' }];
    return isMe
      ? `Pozwalasz rywalowi ${makeKw(nat0, 'kw-danger', arr2, hl0)} (${m0.san}), a po wymianie ${describeMoveNatural(s2.fenBefore, s2.uci, 'inf')} i wyjść na czysty plus materialny.`
      : `Przeciwnik pozwala Ci ${makeKw(nat0, 'kw-danger', arr2, hl0)} (${m0.san}), a po wymianie ${describeMoveNatural(s2.fenBefore, s2.uci, 'inf')} i wygrać materiał.`;
  }

  if (m0.captured && realNetLoss >= 1) return isMe ? `Pozwalasz przeciwnikowi ${kw0} (${m0.san}), przez co po wymianach zostajesz z minusem materiału.` : `Przeciwnik pozwala Ci ${kw0} (${m0.san}) i wyjść z czystym zyskiem materiału.`;
  if (s0.isCheck) return isMe ? `Pozwalasz rywalowi wpaść z szachem (${kw0} / ${m0.san}) i przejąć inicjatywę.` : `Przeciwnik pozwala Ci wpaść z szachem (${kw0} / ${m0.san}) i przejąć inicjatywę.`;
  if (m0.promotion || (m0.piece === 'p' && ['2','7'].includes(m0.to[1]))) return isMe ? `Pozwalasz pionowi rywala uciec pod promocję — może od razu ${kw0} (${m0.san}).` : `Przeciwnik pozwala Twojemu pionowi uciec — możesz od razu ${kw0} (${m0.san}).`;
  return '';
}

function buildPlayedPraise(moveObj, m, isMe) {
  if (m.motifs.includes('castle')) return isMe ? 'Zabezpieczasz króla roszadą i szybko włączasz wieżę do gry.' : 'Przeciwnik zabezpiecza króla roszadą i włącza wieżę do gry.';
  if (m.motifs.includes('saved_piece')) return isMe ? `Wycofujesz ${apText('zagrozony', moveObj.piece, 'acc')} na bezpieczne pole ${moveObj.to}.` : `Rywal wycofuje ${apText('zagrozony', moveObj.piece, 'acc')} na bezpieczne pole ${moveObj.to}.`;
  if (m.motifs.includes('fianchetto')) return isMe ? `Ustawiasz gońca na długiej przekątnej (${moveObj.to}), gdzie świetnie wspiera atak i obronę.` : `Rywal ustawia gońca na długiej przekątnej (${moveObj.to}).`;
  if (m.motifs.includes('outpost')) return isMe ? `Stawiasz skoczka na mocnej placówce (${moveObj.to}) podpartej pionem.` : `Rywal stawia skoczka na mocnej placówce (${moveObj.to}) podpartej pionem.`;
  if (m.motifs.includes('open_file_rook')) return isMe ? `Wprowadzasz wieżę na otwartą kolumnę ${moveObj.to[0]}, zwiększając nacisk.` : `Rywal wprowadza wieżę na otwartą kolumnę ${moveObj.to[0]}.`;
  if (m.motifs.includes('king_activity')) return isMe ? `Aktywizujesz króla w końcówce na centralne pole ${moveObj.to}.` : `Przeciwnik aktywizuje króla w końcówce na pole ${moveObj.to}.`;
  if (moveObj.captured) return isMe ? `Zbijasz ${pf(moveObj.captured, 'acc')} na ${moveObj.to} i utrzymujesz solidny bilans.` : `Przeciwnik zbija ${pf(moveObj.captured, 'acc')} na ${moveObj.to} i utrzymuje równowagę.`;
  if (m.motifs.includes('check')) return isMe ? `Dajesz szacha ${pf(moveObj.piece, 'ins')} na ${moveObj.to}, utrzymując inicjatywę.` : `Rywal daje szacha ${pf(moveObj.piece, 'ins')} na ${moveObj.to}, utrzymując inicjatywę.`;
  if (m.motifs.includes('center')) return isMe ? `Zajmujesz ważne centralne pole ${moveObj.to} i budujesz przestrzeń.` : `Rywal zajmuje centralne pole ${moveObj.to} i buduje przestrzeń.`;
  if (m.motifs.includes('develop')) return isMe ? `Aktywnie wyprowadzasz ${pf(moveObj.piece, 'acc')} na ${moveObj.to}, poprawiając ustawienie armii.` : `Przeciwnik wyprowadza ${pf(moveObj.piece, 'acc')} na ${moveObj.to}.`;
  return isMe ? `Ustawiasz ${pf(moveObj.piece, 'acc')} na ${moveObj.to}, trzymając porządek i bezpieczną strukturę.` : `Przeciwnik ustawia ${pf(moveObj.piece, 'acc')} na ${moveObj.to}, trzymając stabilną strukturę.`;
}

function buildCoachExplanation(entry) {
  const {
    ply, san, cls, sac, evalBefore, evalAfter, moveObj, fenBefore, fenAfter,
    openingInfo, motifsData, legalCount, wpBefore, wpAfter, beforeCpForMover,
    cpLoss, lostMateAllowed, alreadyDeadLost, alreadyBeingMated, allowedMate,
    walkedIntoMate3, isGambitBook, isEqualValueCapture
  } = entry;

  const isMe = isMyMove(moveObj);
  const phase = getGamePhase(ply, fenBefore);
  const isEndgame = phase === 'endgame';
  const uciPlayed = moveObj.from + moveObj.to + (moveObj.promotion || '');
  const bestUci = evalBefore.lines[0] ? evalBefore.lines[0].uci : null;
  const bestSan = bestUci ? uciToSan(fenBefore, bestUci) : san;
  const bestNatural = bestUci ? describeMoveNatural(fenBefore, bestUci, 'inf') : san;
  const playedNat = describeMoveNatural(fenBefore, uciPlayed, 'inf');
  const played2nd = describeMoveNatural(fenBefore, uciPlayed, '2nd');
  const played3rd = describeMoveNatural(fenBefore, uciPlayed, '3rd');
  const bestArrow = bestUci ? [{ from: bestUci.slice(0,2), to: bestUci.slice(2,4), color: 'rgba(129, 182, 76, 0.95)' }] : [];
  const bestHl = bestUci ? [{ sq: bestUci.slice(2,4), color: 'rgba(129, 182, 76, 0.36)' }] : [];
  const playedArrow = [{ from: moveObj.from, to: moveObj.to, color: 'rgba(129, 182, 76, 0.95)' }];

  const pvBest = evalBefore.lines[0] ? pvToSanList(fenBefore, evalBefore.lines[0].pv, 10) : [];
  const pvAfter = evalAfter.lines[0] ? pvToSanList(fenAfter, evalAfter.lines[0].pv, 10) : [];
  const replyUci = evalAfter.lines[0] ? evalAfter.lines[0].uci : null;
  const replySan = replyUci ? uciToSan(fenAfter, replyUci) : 'obronę';
  const replyNatural = replyUci ? describeMoveNatural(fenAfter, replyUci, 'inf') : 'przejąć inicjatywę';

  const replyPurpose = describeReplyPurpose(fenAfter, evalAfter, moveObj.color);
  const replyArrows = (replyUci ? [{ from: replyUci.slice(0,2), to: replyUci.slice(2,4), color: 'rgba(250, 65, 45, 0.92)' }] : []).concat(replyPurpose.extraArrows);
  const replyHl = (replyUci ? [{ sq: replyUci.slice(2,4), color: 'rgba(250, 65, 45, 0.34)' }] : []).concat(replyPurpose.extraHl);

  const evalTxt = formatEval(evalAfter.cp, evalAfter.mate);
  const m = motifsData;
  const matAfter = materialBalance(fenAfter);
  const myMatDiff = moveObj.color === 'w' ? matAfter.diff : -matAfter.diff;

  const hangingSelfBefore = findHangingPiecesForSide(fenBefore, moveObj.color);
  const bestBenefit = analyzeConcreteBenefit(fenBefore, bestUci, hangingSelfBefore, phase);
  const badReason = ['inaccuracy', 'mistake', 'blunder'].includes(cls) ? analyzeImmediateBadReason({ fenAfter, evalAfter, moveObj, m }, isMe) : '';
  const playedPraise = buildPlayedPraise(moveObj, m, isMe);
  const bestKw = makeKw(bestNatural, '', bestArrow, bestHl);

  const betterWhyHtml = (['inaccuracy', 'mistake', 'miss', 'blunder'].includes(cls) || lostMateAllowed)
    ? buildBetterWhyBlock({ fenBefore, fenAfter, bestUci, bestKw, bestSan, bestBenefit, evalBefore, evalAfter, m, phase, moveObj, isMe })
    : '';

  const blunderDetails = (cls === 'blunder' && !m.motifs.includes('stalemate_blunder'))
    ? buildBlunderDetailListHtml(entry, isMe)
    : '';
  const combinedMoreHtml = blunderDetails
    ? `${blunderDetails}${betterWhyHtml ? `<div style="margin-top:7px;">${betterWhyHtml}</div>` : ''}`
    : betterWhyHtml;
  const moreBlock = makeMoreBlock(combinedMoreHtml);

  let altNote = '';
  if ((cls === 'good' || cls === 'excellent') && bestUci && bestUci !== uciPlayed && bestBenefit.isConcrete && cpLoss >= 32) {
    altNote = makeMoreBlock(`Ciekawą alternatywą było też ${bestKw} (${bestSan}), ponieważ ${makeKw(bestBenefit.reason, 'kw-info', bestBenefit.arrows, bestBenefit.highlights)}.`);
  }

  const pinArrows = m.pin ? [{ from: m.pin.from, to: m.pin.target.sq, color: 'rgba(255, 164, 89, 0.95)' }, { from: m.pin.target.sq, to: m.pin.behind.sq, color: 'rgba(250, 65, 45, 0.85)' }] : [];
  const pinHl = m.pin ? [{ sq: m.pin.target.sq, color: 'rgba(255, 164, 89, 0.38)' }, { sq: m.pin.behind.sq, color: 'rgba(250, 65, 45, 0.32)' }] : [];
  const skewerArrows = m.skewer ? [{ from: m.skewer.from, to: m.skewer.target.sq, color: 'rgba(255, 164, 89, 0.95)' }, { from: m.skewer.target.sq, to: m.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.85)' }] : [];
  const skewerHl = m.skewer ? [{ sq: m.skewer.target.sq, color: 'rgba(255, 164, 89, 0.38)' }, { sq: m.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.35)' }] : [];
  const forkArrows = m.forkTargets.length >= 2 ? m.forkTargets.slice(0, 2).map(t => ({ from: moveObj.to, to: t.sq, color: 'rgba(27, 172, 166, 0.95)' })) : [];
  const forkHl = m.forkTargets.length >= 2 ? m.forkTargets.slice(0, 2).map(t => ({ sq: t.sq, color: 'rgba(27, 172, 166, 0.36)' })) : [];

  const discArrows = m.discInfo
    ? [{ from: moveObj.from, to: moveObj.to, color: 'rgba(92, 139, 176, 0.95)' }, { from: m.discInfo.attackerSq, to: m.discInfo.kingSq, color: 'rgba(250, 65, 45, 0.95)' }]
    : [{ from: moveObj.from, to: moveObj.to, color: 'rgba(92, 139, 176, 0.95)' }];
  const discHl = m.discInfo ? [{ sq: m.discInfo.attackerSq, color: 'rgba(250, 65, 45, 0.34)' }, { sq: m.discInfo.kingSq, color: 'rgba(250, 65, 45, 0.42)' }, { sq: moveObj.to, color: 'rgba(92, 139, 176, 0.34)' }] : [];

  const dblCheckArrows = m.doubleCheckInfo ? m.doubleCheckInfo.checkers.map(ch => ({ from: ch.sq, to: m.doubleCheckInfo.kingSq, color: 'rgba(250, 65, 45, 0.95)' })) : [];
  const batArrows = m.discoveredBattery ? [{ from: moveObj.from, to: moveObj.to, color: 'rgba(129, 182, 76, 0.92)' }, { from: m.discoveredBattery.backSq, to: m.discoveredBattery.target.sq, color: 'rgba(255, 164, 89, 0.95)' }] : [];
  const batHl = m.discoveredBattery ? [{ sq: m.discoveredBattery.blocker.sq, color: 'rgba(92, 139, 176, 0.38)' }, { sq: m.discoveredBattery.target.sq, color: 'rgba(250, 65, 45, 0.38)' }] : [];
  const ovArrows = m.overloaded ? m.overloaded.targets.map(t => ({ from: m.overloaded.defenderSq, to: t.sq, color: 'rgba(255, 164, 89, 0.92)' })) : [];

  const h0 = m.hangingSelf[0] || null;
  const hArr = h0 ? [{ from: h0.from, to: h0.sq, color: 'rgba(250, 65, 45, 0.95)' }] : [];
  const hHl = h0 ? [{ sq: h0.sq, color: 'rgba(250, 65, 45, 0.4)' }] : [];

  const fp = m.missedFreePiece || null;
  const fpArr = fp ? [{ from: fp.from, to: fp.sq, color: 'rgba(27, 172, 166, 0.95)' }] : [];
  const fpHl = fp ? [{ sq: fp.sq, color: 'rgba(27, 172, 166, 0.4)' }] : [];

  const brilliantFullHtml = cls === 'brilliant' ? buildBrilliantDetailedHtml(entry, isMe) : '';
  const greatFullHtml = cls === 'great' ? buildGreatDetailedHtml(entry, isMe) : '';
  const counterKw = m.counterRefute ? makeKw(san, 'kw-info', m.counterRefute.arrows, m.counterRefute.highlights) : san;

  const ctx = {
    isMe, phase, ply, san, cls, sac, moveObj, m, legalCount, wpBefore, wpAfter, beforeCpForMover,
    isGambitBook: Boolean(isGambitBook), isEqualValueCapture: Boolean(isEqualValueCapture),
    counterRefute: m.counterRefute, counterKw, brilliantFullHtml, greatFullHtml,
    to: moveObj.to, openingName: openingInfo ? openingInfo.name : 'teoria debiutowa',
    wasInCheck: m.wasInCheck, isCastle: m.motifs.includes('castle'), isPromotion: m.motifs.includes('promotion'),
    isCheck: m.motifs.includes('check'), isCenter: m.motifs.includes('center'), isDevelop: m.motifs.includes('develop'),
    isEndgame, myMatDiff, alreadyDeadLost, alreadyBeingMated, allowedMate, walkedIntoMate3,
    mateAfterDist: evalAfter.mate !== null ? Math.abs(evalAfter.mate) : null,
    pieceNom: pf(moveObj.piece, 'nom'), pieceAcc: pf(moveObj.piece, 'acc'), pieceGen: pf(moveObj.piece, 'gen'), pieceIns: pf(moveObj.piece, 'ins'),
    threatenedPieceAcc: apText('zagrozony', moveObj.piece, 'acc'), moreValPieceAcc: apText('cenniejszy', moveObj.piece, 'acc'),
    capAcc: moveObj.captured ? pf(moveObj.captured, 'acc') : '', checkingCapAcc: moveObj.captured ? apText('szachujacy', moveObj.captured, 'acc') : '',
    playedNat, played2nd, played3rd, bestSan, replySan, playedPraise, altNote, badReason, moreBlock, bestKw,
    replyKw: makeKw(replyNatural, 'kw-danger', replyArrows, replyHl), replyWhyTail: replyPurpose.tail,
    forcedKw: makeKw('wymuszony', 'kw-info', [{ from: moveObj.from, to: moveObj.to, color: 'rgba(124, 139, 153, 0.95)' }], [{ sq: moveObj.to, color: 'rgba(124, 139, 153, 0.36)' }]),
    missedMateKw: m.missedMateIn ? makeKw(m.missedMateIn === 1 ? 'mata w 1 ruchu' : `forsownego mata w ${m.missedMateIn} ruchach`, 'kw-danger', bestArrow, bestHl) : '',
    fpFreeAcc: fp ? apText('darmowy', fp.piece, 'acc') : '', fpMyAcc: fp ? apText('twoj', fp.piece, 'acc') : '',
    fpSq: fp ? fp.sq : '', fpSan: fp ? fp.by : '', fpKw: fp ? makeKw(`zbić ${pf(fp.piece, 'acc')} na ${fp.sq} ${pf(fp.attacker, 'ins')}`, 'kw-info', fpArr, fpHl) : '',
    missedTacticName: m.missedTactic ? m.missedTactic.name : 'taktykę',
    hangKw: h0 ? makeKw(`${apText('niebroniony', h0.piece, 'acc')} na ${h0.sq}`, 'kw-danger', hArr, hHl) : '',
    blunderHangKw: makeKw('podstawka', 'kw-danger', hArr, hHl),
    hangNom: h0 ? pf(h0.piece, 'nom') : '', myHangNom: h0 ? apText('twoj', h0.piece, 'nom') : '',
    hangPronAcc: h0 ? piecePronAcc(h0.piece) : 'go', hangSq: h0 ? h0.sq : '', hangBy: h0 ? h0.by : '', hangAttIns: h0 ? pf(h0.attacker, 'ins') : '',
    spagKw: makeKw('szachowe spaghetti', 'kw-warn', replyArrows, replyHl), stalemateKw: makeKw('pat', 'kw-danger', [], []), stalemateSaveKw: makeKw('pata', 'kw-info', [], []),
    mateThreatKw: makeKw(`forsownego mata (${evalTxt})`, 'kw-danger', replyArrows, replyHl),
    pinKw: makeKw('związanie', 'kw-warn', pinArrows, pinHl),
    pinTargetNom: m.pin ? pf(m.pin.target.type, 'nom') : '', pinTargetNomCap: m.pin ? capFirst(pf(m.pin.target.type, 'nom')) : '',
    myPinTargetNom: m.pin ? apText('twoj', m.pin.target.type, 'nom') : '', myPinTargetAcc: m.pin ? apText('twoj', m.pin.target.type, 'acc') : '',
    pinTargetAcc: m.pin ? pf(m.pin.target.type, 'acc') : '', pinTargetSq: m.pin ? m.pin.target.sq : '', pinBehindSq: m.pin ? m.pin.behind.sq : '', pinBehindGen: m.pin ? pf(m.pin.behind.type, 'gen') : '',
    skewerKw: makeKw('spaghetti', 'kw-warn', skewerArrows, skewerHl),
    skewerTargetAcc: m.skewer ? pf(m.skewer.target.type, 'acc') : '', mySkewerTargetAcc: m.skewer ? apText('twoj', m.skewer.target.type, 'acc') : '',
    skewerBehindAcc: m.skewer ? pf(m.skewer.behind.type, 'acc') : '', skewerBehindNom: m.skewer ? pf(m.skewer.behind.type, 'nom') : '', skewerBehindSq: m.skewer ? m.skewer.behind.sq : '',
    strongForkKw: makeKw('mocne widełki', 'kw-info', forkArrows, forkHl), forkKw: makeKw('widełki', 'kw-info', forkArrows, forkHl),
    forkTargetsText: m.forkTargets.slice(0, 2).map(t => t.text).join(' oraz '),
    discKw: makeKw('szach z odsłony', 'kw-info', discArrows, discHl), discAttackerText: m.discInfo ? `${pf(m.discInfo.attackerType, 'nom')} z ${m.discInfo.attackerSq}` : 'odsłonięta figura',
    doubleCheckKw: makeKw('podwójny szach', 'kw-info', dblCheckArrows, m.doubleCheckInfo ? [{ sq: m.doubleCheckInfo.kingSq, color: 'rgba(250, 65, 45, 0.42)' }] : []),
    batteryKw: makeKw('bateria z groźbą odkrycia', 'kw-info', batArrows, batHl),
    batteryBlockerIns: m.discoveredBattery ? `${pf(m.discoveredBattery.blocker.type, 'ins')} (${m.discoveredBattery.blocker.sq})` : 'swoją figurą',
    batteryTargetIns: m.discoveredBattery ? `${pf(m.discoveredBattery.target.type, 'ins')} (${m.discoveredBattery.target.sq})` : 'celem',
    overloadKw: makeKw('przeciążonego obrońcę', 'kw-warn', ovArrows, m.overloaded ? [{ sq: m.overloaded.defenderSq, color: 'rgba(255, 164, 89, 0.4)' }] : []),
    overloadDefenderNom: m.overloaded ? capFirst(pf(m.overloaded.defenderType, 'nom')) : 'Obrońca', overloadDefenderSq: m.overloaded ? m.overloaded.defenderSq : '',
    deflectionKw: makeKw('odciągnięcie obrońcy', 'kw-info', playedArrow, m.deflection ? [{ sq: m.deflection.fromSq, color: 'rgba(255, 164, 89, 0.4)' }] : []),
    deflectTargetAcc: m.deflection ? pf(m.deflection.targetType, 'acc') : 'obrońcę',
    decoyKw: makeKw('zaciągnięcie', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(255, 164, 89, 0.4)' }]),
    zwischenzugKw: makeKw('ruch wtrącony (zwischenzug)', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(27, 172, 166, 0.4)' }]),
    doubledRooksKw: makeKw('zdwojenie wież', 'kw-info', playedArrow, fileHighlights(moveObj.to[0])),
    qbBatteryKw: makeKw('bateria hetman + goniec', 'kw-info', m.qbBattery ? [...playedArrow, { from: m.qbBattery.partnerSq, to: moveObj.to, color: 'rgba(92, 139, 176, 0.85)' }] : playedArrow, [{ sq: moveObj.to, color: 'rgba(92, 139, 176, 0.36)' }]),
    pawnBreakKw: makeKw('Przełamanie pionowe', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(129, 182, 76, 0.42)' }]),
    weakSqKw: makeKw('kontrola słabych pól', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(92, 139, 176, 0.4)' }]),
    structDmgKw: makeKw('rozbicie struktury pionów', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(255, 164, 89, 0.38)' }]),
    oppositionKw: makeKw('opozycja królów', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(129, 182, 76, 0.44)' }]),
    blockadeKw: makeKw('blokada wolnego piona', 'kw-info', playedArrow, m.blockade ? [{ sq: moveObj.to, color: 'rgba(92, 139, 176, 0.42)' }, { sq: m.blockade.pawnSq, color: 'rgba(255, 164, 89, 0.34)' }] : []),
    stormKw: makeKw('szturm na zamek króla', 'kw-warn', m.kingStorm ? [...playedArrow, { from: moveObj.to, to: m.kingStorm.oppKingSq, color: 'rgba(250, 65, 45, 0.85)' }] : playedArrow, m.kingStorm ? [{ sq: m.kingStorm.oppKingSq, color: 'rgba(250, 65, 45, 0.34)' }] : []),
    luftKw: makeKw('okienko dla króla (luft)', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(129, 182, 76, 0.36)' }]),
    mateKw: makeKw('Mat', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(129,182,76,0.4)' }]),
    backRankKw: makeKw('Mat na ostatniej linii', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(129,182,76,0.4)' }]),
    smotheredKw: makeKw('Mat duszony', 'kw-info', playedArrow, [{ sq: moveObj.to, color: 'rgba(129,182,76,0.4)' }])
  };

  let shortHtml = '';
  if (cls === 'brilliant') {
    shortHtml = brilliantFullHtml;
  } else if (cls === 'great' && !m.motifs.includes('stalemate_save') && !m.motifs.includes('mate')) {
    shortHtml = greatFullHtml;
  } else {
    let category = cls;
    if (cls === 'forced') category = 'forced';
    else if (m.motifs.includes('stalemate_blunder')) category = 'blunder';
    else if (m.motifs.includes('stalemate_save')) category = 'stalemateSave';
    else if (lostMateAllowed) category = 'lostMateAllowed';
    else if (m.motifs.includes('mate')) category = 'mate';
    else if (cls === 'book' || cls === 'miss' || cls === 'blunder') category = cls;
    else if ((cls === 'inaccuracy' || cls === 'mistake') && m.motifs.includes('early_queen')) category = 'earlyQueen';
    else if ((cls === 'inaccuracy' || cls === 'mistake') && m.motifs.includes('knight_rim')) category = 'knightRim';
    else if (cls === 'mistake' || cls === 'inaccuracy') category = cls;
    else if (m.doubleCheckInfo) category = 'doubleCheck';
    else if (m.discoveredCheck) category = 'discoveredCheck';
    else if (m.counterRefute) category = 'counterRefute';
    else if (m.isZwischenzug) category = 'zwischenzug';
    else if (m.forkInfo && m.forkInfo.isStrong) category = 'strongFork';
    else if (m.deflection) category = 'deflection';
    else if (m.decoy) category = 'decoy';
    else if (m.skewer) category = 'skewer';
    else if (m.pin) category = 'pin';
    else if (m.discoveredBattery) category = 'discoveredBattery';
    else if (m.overloaded) category = 'overloadedDefender';
    else if (m.forkInfo && m.forkInfo.isFork) category = 'fork';
    else if (m.isKingOpposition) category = 'kingOpposition';
    else if (m.blockade) category = 'blockade';
    else if (m.doubledRooks) category = 'doubledRooks';
    else if (m.qbBattery) category = 'queenBishopBattery';
    else if (m.isPawnBreak) category = 'pawnBreak';
    else if (m.isStructureDamage) category = 'structureDamage';
    else if (m.kingStorm) category = 'kingAttackStorm';
    else if (m.isLuft) category = 'luft';
    else if (m.isSimplifyTrade) category = 'exchangeSimplify';
    else if (m.motifs.includes('recapture') && moveObj.captured && (cls === 'best' || cls === 'excellent')) category = 'exchangeEqual';
    else if (m.motifs.includes('seventh_rank') && (cls === 'best' || cls === 'excellent')) category = 'seventhRank';
    else if (m.motifs.includes('passed_pawn') && (cls === 'best' || cls === 'excellent')) category = 'passedPawn';
    else if (m.isWeakSquares && (cls === 'best' || cls === 'excellent' || cls === 'good')) category = 'weakSquares';
    else if (m.motifs.includes('outpost') && (cls === 'best' || cls === 'excellent' || cls === 'good')) category = 'outpost';
    else if (m.motifs.includes('fianchetto') && (cls === 'best' || cls === 'excellent' || cls === 'good')) category = 'fianchetto';
    else if (m.motifs.includes('open_file_rook') && (cls === 'best' || cls === 'excellent' || cls === 'good')) category = 'openFileRook';
    else if (m.motifs.includes('saved_piece') && (cls === 'excellent' || cls === 'good')) category = 'savedPiece';
    else if (m.motifs.includes('king_activity') && (cls === 'best' || cls === 'excellent' || cls === 'good')) category = 'kingActivity';
    else if (m.motifs.includes('early_queen') && cls === 'good') category = 'earlyQueen';
    else if (m.motifs.includes('knight_rim') && cls === 'good') category = 'knightRim';

    shortHtml = selectCoachPhrase(category, ctx);
  }

  const tags = [];
  m.motifs.forEach((key) => { if (MOTIF_LABELS[key] && !tags.includes(MOTIF_LABELS[key])) tags.push(MOTIF_LABELS[key]); });

  const deepText = `
    <div><strong>Zagrany ruch:</strong> ${san} (${CLASS_META[cls].label}) &bull; <strong>Ocena:</strong> ${evalTxt}</div>
    <div style="margin-top:5px;"><strong>Najlepszy wariant:</strong> ${ctx.bestKw} (<span style="color:#96bc4b;">${pvBest.join(' ') || bestSan}</span>)</div>
    <div style="margin-top:5px;"><strong>${isMe ? 'Odpowiedź rywala' : 'Twoja odpowiedź'}:</strong> ${ctx.replyKw}${replyPurpose.tail} (${pvAfter.join(' ') || 'brak'})</div>
    ${tags.length ? `<div style="margin-top:5px;"><strong>Motywy:</strong> <span style="color:#b7d98b;">${tags.join(' • ')}</span></div>` : ''}
  `;

  return { shortHtml, deepText, bestSan, pvBest, pvAfter, tags, discArrows: m.discoveredCheck ? discArrows : null };
}

async function computeDeepBranchesForKeyMove(entry) {
  const branches = { captures: [], blunderEscapeTests: [] };

  if (entry.cls === 'brilliant' || entry.cls === 'great') {
    const deepAfter = await EngineHub.analyze(entry.fenAfter, 'ultra');
    if (deepAfter && deepAfter.lines && deepAfter.lines.length) entry.evalAfter = deepAfter;

    if (entry.sac && entry.sac.isSacrifice && entry.sac.square) {
      const gAfter = new Chess(entry.fenAfter);
      const legalCaps = gAfter.moves({ verbose: true }).filter(m => m.to === entry.sac.square && m.captured);
      const seenTypes = new Set();
      const distinctCaps = [];
      for (const cm of legalCaps) {
        if (!seenTypes.has(cm.piece)) { seenTypes.add(cm.piece); distinctCaps.push(cm); }
      }
      for (const cm of distinctCaps.slice(0, 2)) {
        const gCap = new Chess(entry.fenAfter);
        gCap.move(cm);
        const fenAfterCap = gCap.fen();
        const evalAfterCap = await EngineHub.analyze(fenAfterCap, 'branch');
        branches.captures.push({ move: cm, fenAfterCap, evalAfterCap });
      }
    }

    const recheck = evaluateBrilliantEligibility({
      sac: entry.sac, isSimpleRecapture: entry.isSimpleRecapture, legalCount: entry.legalCount,
      isTopMove: Boolean(entry.evalBefore.lines[0] && entry.evalBefore.lines[0].uci === (entry.moveObj.from + entry.moveObj.to + (entry.moveObj.promotion || ''))),
      epLoss: entry.epLoss, cpLoss: entry.cpLoss, wpAfter: entry.wpAfter,
      afterCpForMover: entry.evalAfter.cp * (entry.moveObj.color === 'w' ? 1 : -1),
      wpSecond: entry.wpBefore - (entry.secondGap || 0) * 100, secondCpForMover: entry.secondCpForMover || 0,
      secondGap: entry.secondGap || 0, evalAfter: entry.evalAfter, fenAfter: entry.fenAfter, moveObj: entry.moveObj,
      rating: parseInt(entry.moveObj.color === 'w' ? State.gameMeta.whiteElo : State.gameMeta.blackElo, 10) || 1200
    });
    if (entry.cls === 'brilliant' && !recheck.isBrilliant) entry.cls = 'great';
    else if (entry.cls === 'great' && recheck.isBrilliant) entry.cls = 'brilliant';
  } else if (entry.cls === 'blunder') {
    const pv = entry.evalAfter && entry.evalAfter.lines && entry.evalAfter.lines[0] ? entry.evalAfter.lines[0].pv : [];
    if (pv.length > 0) {
      const g0 = new Chess(entry.fenAfter);
      const m0 = g0.move({ from: pv[0].slice(0,2), to: pv[0].slice(2,4), promotion: pv[0][4] || 'q' });
      if (m0) {
        const fenAfter0 = g0.fen();
        const trapped = detectTrappedPieceAfterRefutation(fenAfter0, entry.moveObj.color, entry.moveObj.to);
        if (trapped) {
          const escMoves = g0.moves({ square: trapped.sq, verbose: true });
          if (escMoves.length > 0) {
            const em = escMoves[0];
            const gEsc = new Chess(fenAfter0);
            gEsc.move(em);
            const punCaps = gEsc.moves({ verbose: true }).filter(x => x.to === em.to && x.captured);
            if (punCaps.length > 0) {
              branches.blunderEscapeTests.push({ escMove: em, fenAfterEsc: gEsc.fen(), punMove: punCaps[0], punUci: punCaps[0].from + punCaps[0].to + (punCaps[0].promotion || '') });
            }
          }
        }
      }
    }
  }
  entry.deepBranches = branches;
}

function explainLineStep(fenBefore, moveObj, fenAfter, stepIdx) {
  const gAfter = new Chess(fenAfter);
  const isMe = isMyMove(moveObj);
  const actor = isMe ? '' : 'Przeciwnik ';
  const verbPhrase = describeMoveNatural(fenBefore, moveObj.from + moveObj.to + (moveObj.promotion || ''), isMe ? '2nd' : '3rd');
  const extraArrows = [];
  const extraHl = [{ sq: moveObj.to, color: isMe ? 'rgba(129, 182, 76, 0.36)' : 'rgba(255, 164, 89, 0.34)' }];

  let reason = '';
  const dblChk = detectDoubleCheck(fenAfter, moveObj);
  const discInfo = findDiscoveredCheckInfo(fenAfter, moveObj);
  const discAtk = findDiscoveredAttackInfo(fenBefore, fenAfter, moveObj);
  const battery = detectDiscoveredBattery(fenAfter, moveObj);
  const trapped = detectTrappedPieceAfterRefutation(fenAfter, moveObj.color === 'w' ? 'b' : 'w', null);

  if (gAfter.in_checkmate()) reason = 'i kończy partię matem!';
  else if (dblChk) {
    reason = '— daje podwójny szach i zmusza króla do natychmiastowej ucieczki!';
    dblChk.checkers.forEach(ch => extraArrows.push({ from: ch.sq, to: dblChk.kingSq, color: 'rgba(250, 65, 45, 0.94)', width: 15 }));
    extraHl.push({ sq: dblChk.kingSq, color: 'rgba(250, 65, 45, 0.42)' });
  } else if (discInfo) {
    reason = `— daje szacha z odsłony (${pf(discInfo.attackerType, 'nom')} z ${discInfo.attackerSq} atakuje króla)!`;
    extraArrows.push({ from: discInfo.attackerSq, to: discInfo.kingSq, color: 'rgba(250, 65, 45, 0.94)', width: 16 });
    extraHl.push({ sq: discInfo.attackerSq, color: 'rgba(250, 65, 45, 0.32)' }, { sq: discInfo.kingSq, color: 'rgba(250, 65, 45, 0.38)' });
  } else if (trapped && trapped.isAttacked) {
    reason = `— łapie ${pf(trapped.piece, 'acc')} na ${trapped.sq} w pułapkę bez bezpiecznej ucieczki!`;
    extraArrows.push({ from: moveObj.to, to: trapped.sq, color: 'rgba(250, 65, 45, 0.92)', width: 15 });
    extraHl.push({ sq: trapped.sq, color: 'rgba(250, 65, 45, 0.4)' });
  } else if (discAtk) {
    reason = `— odsłania atak ${pf(discAtk.attackerType, 'gen')} z ${discAtk.attackerSq} na ${pf(discAtk.targetType, 'acc')} (${discAtk.targetSq})!`;
    extraArrows.push({ from: discAtk.attackerSq, to: discAtk.targetSq, color: 'rgba(250, 65, 45, 0.9)', width: 15 });
    extraHl.push({ sq: discAtk.targetSq, color: 'rgba(250, 65, 45, 0.36)' });
  } else if (battery) {
    const tTxt = battery.target.type === 'k' ? `króla (${battery.target.sq})` : `${pf(battery.target.type, 'acc')} (${battery.target.sq})`;
    reason = `— tworzy baterię za ${pf(battery.blocker.type, 'ins')} na ${tTxt} z groźbą bicia z odkrycia!`;
    extraArrows.push({ from: battery.backSq, to: battery.target.sq, color: 'rgba(255, 164, 89, 0.92)', width: 15 });
    extraHl.push({ sq: battery.target.sq, color: 'rgba(250, 65, 45, 0.36)' });
  } else {
    const ps = detectPinOrSkewer(fenAfter, moveObj);
    if (ps.pin) {
      reason = `— zakłada związanie na ${pf(ps.pin.target.type, 'acc')} (${ps.pin.target.sq}).`;
      extraArrows.push({ from: moveObj.to, to: ps.pin.target.sq, color: 'rgba(255, 164, 89, 0.9)', width: 14 });
      extraHl.push({ sq: ps.pin.target.sq, color: 'rgba(255, 164, 89, 0.38)' });
    } else if (ps.skewer) {
      reason = `— wkręca spaghetti przez ${pf(ps.skewer.target.type, 'acc')} na ${pf(ps.skewer.behind.type, 'acc')}.`;
      extraArrows.push({ from: moveObj.to, to: ps.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.85)', width: 14 });
      extraHl.push({ sq: ps.skewer.behind.sq, color: 'rgba(250, 65, 45, 0.34)' });
    } else {
      const fk = detectForkDetails(fenAfter, moveObj);
      if (fk.isStrong && fk.targets.length >= 2) {
        reason = `— wbija mocne widełki na ${fk.targets[0].text} i ${fk.targets[1].text}!`;
        extraArrows.push({ from: moveObj.to, to: fk.targets[0].sq, color: 'rgba(27, 172, 166, 0.92)', width: 14 }, { from: moveObj.to, to: fk.targets[1].sq, color: 'rgba(27, 172, 166, 0.92)', width: 14 });
        extraHl.push({ sq: fk.targets[0].sq, color: 'rgba(27, 172, 166, 0.35)' }, { sq: fk.targets[1].sq, color: 'rgba(27, 172, 166, 0.35)' });
      } else if (gAfter.in_check()) reason = '— daje szacha i wymusza natychmiastową reakcję króla.';
      else if (moveObj.captured) reason = `— zdejmuje ${pf(moveObj.captured, 'acc')} i poprawia bilans na desce.`;
      else if (moveObj.flags.includes('k') || moveObj.flags.includes('q')) reason = '— chowa króla w bezpiecznym miejscu i łączy wieże.';
      else {
        const strat = analyzeConcreteStrategicEffect(fenBefore, moveObj, fenAfter, 'middlegame');
        if (strat) { reason = `— ${strat.text}.`; extraHl.push(...strat.highlights); }
        else if (moveObj.piece === 'r' && isFileOpenForSide(gAfter.board(), moveObj.to[0], moveObj.color)) { reason = `— przejmuje otwartą kolumnę ${moveObj.to[0]}.`; extraHl.push(...fileHighlights(moveObj.to[0], 'rgba(92, 139, 176, 0.25)')); }
        else reason = '— poprawia koordynację i kontroluje kluczowe pola.';
      }
    }
  }

  return { text: `<strong>Krok ${stepIdx + 1}:</strong> ${actor}${verbPhrase} (${moveObj.san}) ${reason}`, extraArrows, extraHl };
}