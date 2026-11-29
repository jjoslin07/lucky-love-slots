// ============================================================
// Payline evaluator (left-to-right, wilds, jackpot, scatter)
// Part of Bubu & Dudu Lucky Love Slots (load order matters - see HTML)
// ============================================================

/********************************************************************
 * 6. PAYLINE EVALUATOR (Left-to-Right Matching, Wilds, Jackpot, Scatter)
 ********************************************************************/
class PaylineEvaluator {
  static evaluate(grid, totalBet) {
    const winningLines = [];
    const winningCells = new Set(); // format "reel-row"
    let totalWin = 0;
    let jackpotHit = false;

    for (const line of GAME_CONFIG.paylines) {
      const cells = line.rows.map((row, reel) => grid[reel][row]);

      // Case A: Progressive MEGA LOVE JACKPOT - all 5 reels are WILD on this line
      if (cells.every(s => s.isWild)) {
        jackpotHit = true;
        winningLines.push({
          line,
          symbol: GAME_CONFIG.symbols[0],
          payout: null, // filled in by the game with the current pot
          label: 'MEGA LOVE JACKPOT'
        });
        line.rows.forEach((r, c) => winningCells.add(`${c}-${r}`));
        continue;
      }

      // Case B: Left-to-right longest matching prefix (wilds substitute for target)
      let target = null;
      let count = 0;
      for (const s of cells) {
        if (s.isWild) { count++; continue; }
        if (target === null) { target = s.id; count++; }
        else if (s.id === target) count++;
        else break;
      }

      const symConfig = target !== null ? GAME_CONFIG.symbols.find(s => s.id === target) : null;
      if (symConfig && count >= 3 && symConfig.payouts) {
        const mult = symConfig.payouts[Math.min(count, 5)];
        if (mult) {
          const payout = Math.round(totalBet * mult);
          totalWin += payout;
          winningLines.push({
            line,
            symbol: symConfig,
            payout,
            label: `${count}x ${symConfig.name}`
          });
          for (let c = 0; c < count; c++) winningCells.add(`${c}-${line.rows[c]}`);
        }
      }

      // Case C: Couple Harmony - entire line is Bubu & Dudu faces (no wilds), both present
      const coupleIds = cells.map(s => s.id).filter(id => id === 'bubu' || id === 'dudu');
      if (!cells.some(s => s.isWild) && coupleIds.length === 5 &&
          coupleIds.includes('bubu') && coupleIds.includes('dudu')) {
        const payout = Math.round(totalBet * GAME_CONFIG.coupleHarmonyMultiplier);
        totalWin += payout;
        winningLines.push({
          line,
          symbol: GAME_CONFIG.symbols[0],
          payout,
          label: `Bubu & Dudu Harmony (${GAME_CONFIG.coupleHarmonyMultiplier}x)`
        });
        line.rows.forEach((r, c) => winningCells.add(`${c}-${r}`));
      }
    }

    // Scatter count (Love Letters anywhere on the grid) -> Treat Pick bonus trigger
    let scatterCount = 0;
    for (const reel of grid) {
      for (const s of reel) if (s.id === GAME_CONFIG.scatterSymbolId) scatterCount++;
    }

    return {
      totalWin,
      winningLines,
      winningCells: Array.from(winningCells),
      jackpotHit,
      scatterCount
    };
  }
}
