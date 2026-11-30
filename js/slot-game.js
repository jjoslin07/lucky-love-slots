// ============================================================
// Main slot machine controller & UI manager + bootstrap
// Part of Bubu & Dudu Lucky Love Slots (load order matters - see HTML)
// ============================================================

/********************************************************************
 * 7. MAIN SLOT MACHINE CONTROLLER & UI MANAGER
 ********************************************************************/
class BubuDuduSlotGame {
  constructor() {
    this.audio = new AudioSynthesizer();
    this.rng = new WeightedRNG(GAME_CONFIG.symbols);

    // Load saved balance or default to 500
    const savedCoins = parseInt(localStorage.getItem('bubuDuduCoins'), 10);
    this.balance = Number.isFinite(savedCoins) && savedCoins >= 10
      ? savedCoins
      : GAME_CONFIG.startingBalance;

    // 💞 Love Meter (persistent progression toward the Free Spins bonus)
    const savedLove = parseInt(localStorage.getItem('bubuDuduLove'), 10);
    this.loveMeter = Number.isFinite(savedLove)
      ? Math.min(GAME_CONFIG.loveMeterMax, Math.max(0, savedLove))
      : 0;

    // Love Frenzy free spins state
    this.freeSpinsRemaining = 0;
    this.bonusTotalWon = 0;
    this.wasFreeSpin = false;

    // 💎 Progressive jackpot pot (persistent across sessions)
    const savedPot = parseFloat(localStorage.getItem('bubuDuduJackpot'));
    this.jackpotPot = Number.isFinite(savedPot) && savedPot >= GAME_CONFIG.jackpotBasePot
      ? savedPot
      : GAME_CONFIG.jackpotBasePot;

    // 🍬 Treat Pick bonus round state
    this.bonusRoundActive = false;
    this.bonusTreats = [];
    this.bonusPicked = [];
    this.bonusPicksLeft = 0;

    // 🧋 Free Treats session limit (resets when the browser tab/session closes)
    const savedTreatsUsed = parseInt(sessionStorage.getItem('bubuDuduTreatsUsed'), 10);
    this.treatsUsed = Number.isFinite(savedTreatsUsed) && savedTreatsUsed >= 0
      ? Math.min(GAME_CONFIG.freeTreatMaxPerSession, savedTreatsUsed)
      : 0;

    // 💔 Game Over state (out of coins AND out of free treats)
    this.gameOver = false;

    this.betIndex = GAME_CONFIG.defaultBetIndex;
    this.lastWin = 0;
    this.isSpinning = false;
    this.autoSpinActive = false;
    this.turboMode = false;
    this.autoSpinTimer = null;
    this.coinAnimFrame = null;

    // Current 5x3 visible symbol grid
    this.currentGrid = [
      [GAME_CONFIG.symbols[1], GAME_CONFIG.symbols[0], GAME_CONFIG.symbols[3]],
      [GAME_CONFIG.symbols[4], GAME_CONFIG.symbols[0], GAME_CONFIG.symbols[5]],
      [GAME_CONFIG.symbols[2], GAME_CONFIG.symbols[0], GAME_CONFIG.symbols[6]],
      [GAME_CONFIG.symbols[7], GAME_CONFIG.symbols[8], GAME_CONFIG.symbols[1]],
      [GAME_CONFIG.symbols[3], GAME_CONFIG.symbols[5], GAME_CONFIG.symbols[4]]
    ];

    this.cacheDOM();
    this.populatePaytableModal();
    this.updateJackpotUI();
    this.renderMascot('idle', 'Cozy Time 💕', 'Tap SPIN or press Spacebar for sweet treats with Bubu & Dudu!');
    this.renderInitialReels();
    this.updateStatsUI();
    this.updateFreeTreatsUI();
    this.updateLoveMeterUI();
    this.bindEvents();
  }

  get currentBet() {
    return GAME_CONFIG.betOptions[this.betIndex];
  }

  cacheDOM() {
    this.reelStrips = [];
    this.reelCols = [];
    for (let r = 0; r < 5; r++) {
      this.reelStrips.push(document.getElementById(`reelStrip${r}`));
      this.reelCols.push(document.getElementById(`reelCol${r}`));
    }
    this.paylineOverlay = document.getElementById('paylineOverlay');
    this.balanceDisplay = document.getElementById('balanceDisplay');
    this.betDisplay = document.getElementById('betDisplay');
    this.lastWinDisplay = document.getElementById('lastWinDisplay');
    this.winTickerText = document.getElementById('winTickerText');

    this.mascotStage = document.getElementById('mascotStage');
    this.mascotArtwork = document.getElementById('mascotArtwork');
    this.mascotBadge = document.getElementById('mascotBadge');
    this.mascotSpeech = document.getElementById('mascotSpeech');

    this.btnSpin = document.getElementById('btnSpin');
    this.spinBtnText = document.getElementById('spinBtnText');
    this.btnAutoSpin = document.getElementById('btnAutoSpin');
    this.autoSpinText = document.getElementById('autoSpinText');
    this.btnBetDown = document.getElementById('btnBetDown');
    this.btnBetUp = document.getElementById('btnBetUp');
    this.betPills = document.querySelectorAll('.bet-pill');

    this.btnPaytable = document.getElementById('btnPaytable');
    this.paytableModal = document.getElementById('paytableModal');
    this.btnCloseModal = document.getElementById('btnCloseModal');
    this.paytableGrid = document.getElementById('paytableGrid');
    this.paylineDiagrams = document.getElementById('paylineDiagrams');

    this.btnFreeTreats = document.getElementById('btnFreeTreats');
    this.treatsLeftLabel = document.getElementById('treatsLeftLabel');

    // 💔 Game Over overlay & Play Again button
    this.gameOverOverlay = document.getElementById('gameOverOverlay');
    this.btnPlayAgain = document.getElementById('btnPlayAgain');
    this.btnTurbo = document.getElementById('btnTurbo');
    this.turboLabel = document.getElementById('turboLabel');
    this.btnSound = document.getElementById('btnSound');
    this.soundIcon = document.getElementById('soundIcon');
    this.soundLabel = document.getElementById('soundLabel');
    this.particleLayer = document.getElementById('particleLayer');

    // 💞 Love Meter & Free Spins UI
    this.loveMeterWrap = document.getElementById('loveMeterWrap');
    this.loveMeterFill = document.getElementById('loveMeterFill');
    this.loveMeterLabel = document.getElementById('loveMeterLabel');
    this.reelWindow = document.getElementById('reelWindow');

    // 💎 Jackpot & 🍬 Treat Pick bonus round UI
    this.jackpotAmount = document.getElementById('jackpotAmount');
    this.bonusModal = document.getElementById('bonusModal');
    this.treatGrid = document.getElementById('treatGrid');
    this.btnCollectBonus = document.getElementById('btnCollectBonus');
    this.bonusProgress = document.getElementById('bonusProgress');
  }

  populatePaytableModal() {
    this.paytableGrid.innerHTML = GAME_CONFIG.symbols.map(sym => {
      let payoutHtml;
      if (sym.isWild) {
        payoutHtml = `<div class="mt-1 flex gap-1.5 flex-wrap"><span class="bg-[#FFE4EC] border border-[#5C3A21] rounded-lg px-2 py-0.5 font-display text-xs text-[#E85D82]">WILD — completes any line</span><span class="bg-[#FFD166] border border-[#5C3A21] rounded-lg px-2 py-0.5 font-display text-xs">5 in a row = 💎 JACKPOT</span></div>`;
      } else if (sym.payouts === null) {
        payoutHtml = `<div class="mt-1 inline-block bg-[#FFE4EC] border border-[#5C3A21] rounded-lg px-2 py-0.5 font-display text-xs text-[#E85D82]">SCATTER — 3+ anywhere triggers Treat Pick</div>`;
      } else {
        payoutHtml = `<div class="mt-1 flex gap-1.5 flex-wrap">` + [3, 4, 5].map(n => {
          if (sym.id === 'hug' && n === 5) {
            return `<span class="bg-[#FFD166] border border-[#5C3A21] rounded-lg px-2 py-0.5 font-display text-xs">5x = 💎 JACKPOT</span>`;
          }
          const v = sym.payouts[n];
          return v ? `<span class="bg-[#FFE4EC] border border-[#5C3A21] rounded-lg px-2 py-0.5 font-display text-xs text-[#E85D82]">${n}x = ${v}x Bet</span>` : '';
        }).join('') + `</div>`;
      }
      return `
      <div class="flex items-center gap-3 bg-white border-2 border-[#5C3A21] rounded-2xl p-2.5 shadow-[0_3px_0_#5C3A21]">
        <div class="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 overflow-hidden" style="background:${sym.bg}">
          ${SVG_ART[sym.id]}
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-display text-sm text-[#5C3A21] truncate">${sym.name}</div>
          <div class="text-[11px] font-bold text-[#8B5A36]">${sym.tag}</div>
          ${payoutHtml}
        </div>
      </div>`;
    }).join('');
    this.renderPaylineDiagrams();
  }

  renderPaylineDiagrams() {
    this.paylineDiagrams.innerHTML = GAME_CONFIG.paylines.map(line => {
      const rowsHtml = [0, 1, 2].map(row => {
        return `<div class="flex gap-0.5">` + line.rows.map(reelRow =>
          reelRow === row
            ? `<span class="h-2 w-2 rounded-sm" style="background:${line.color}"></span>`
            : `<span class="h-2 w-2 rounded-sm bg-gray-200"></span>`
        ).join('') + `</div>`;
      }).join('');
      return `
        <div class="bg-white border-2 border-[#5C3A21] rounded-xl p-2">
          <div class="font-display mb-1" style="color:${line.color}">Line ${line.id}</div>
          <div class="w-14 mx-auto">${rowsHtml}</div>
          <div class="mt-1 text-[10px] truncate max-w-full">${line.name}</div>
        </div>`;
    }).join('');
  }

  getCellHeight() {
    return window.innerWidth <= 640 ? 82 : 100;
  }

  createSymbolCellHTML(sym, reelIdx = null, rowIdx = null) {
    const cellAttr = (reelIdx !== null && rowIdx !== null)
      ? `data-cell="${reelIdx}-${rowIdx}"`
      : '';
    return `
      <div class="symbol-cell">
        <div class="symbol-card" ${cellAttr} style="background:${sym.bg}">
          ${SVG_ART[sym.id]}
        </div>
      </div>
    `;
  }

  renderInitialReels() {
    for (let r = 0; r < 5; r++) {
      const strip = this.reelStrips[r];
      strip.style.transition = 'none';
      strip.style.transform = 'translateY(0px)';
      strip.innerHTML = [0, 1, 2]
        .map(rowIdx => this.createSymbolCellHTML(this.currentGrid[r][rowIdx], r, rowIdx))
        .join('');
    }
  }

  renderMascot(mood, badgeText, speechText) {
    this.mascotArtwork.className = `w-44 h-24 sm:w-52 sm:h-28 flex items-center justify-center mascot-${mood === 'jackpot' || mood === 'refill' ? 'win' : mood}`;
    this.mascotArtwork.innerHTML = MascotRenderer.getSVG(mood);
    this.mascotBadge.textContent = badgeText;
    this.mascotSpeech.textContent = speechText;
  }

  updateStatsUI() {
    this.balanceDisplay.textContent = this.balance.toLocaleString();
    this.betDisplay.textContent = (this.freeSpinsRemaining > 0 || this.wasFreeSpin) ? 'FREE' : this.currentBet;
    this.lastWinDisplay.textContent = this.lastWin.toLocaleString();

    localStorage.setItem('bubuDuduCoins', this.balance);

    // Highlight active quick-bet pill
    this.betPills.forEach(pill => {
      const val = parseInt(pill.dataset.bet, 10);
      if (val === this.currentBet) {
        pill.className = 'bet-pill px-2.5 py-1 rounded-xl font-display text-xs sm:text-sm border-2 border-[#5C3A21] bg-[#FF85A2] text-white transition';
      } else {
        pill.className = 'bet-pill px-2.5 py-1 rounded-xl font-display text-xs sm:text-sm border-2 border-transparent hover:border-[#5C3A21] text-[#5C3A21] transition';
      }
    });

    // Pulse "+ Free Treats" button if low on coins (only while treats remain)
    if (this.balance < this.currentBet && this.treatsRemaining() > 0) {
      this.btnFreeTreats.classList.add('animate-bounce');
    } else {
      this.btnFreeTreats.classList.remove('animate-bounce');
    }
  }

  async spin() {
    if (this.isSpinning || this.bonusRoundActive || this.gameOver) return;

    const consumingFree = this.freeSpinsRemaining > 0;

    // Check if player has enough Love Coins (free spins never need a bet!)
    if (!consumingFree && this.balance < this.currentBet) {
      const treatsLeft = this.treatsRemaining();
      if (treatsLeft <= 0) {
        // Out of coins AND out of free treats → GAME OVER
        this.triggerGameOver();
        return;
      }
      this.audio.playBoop();
      this.renderMascot(
        'miss',
        'Out of Treats! 🧋',
        `Oops! Not enough Love Coins for this bet. ${treatsLeft} free treat${treatsLeft === 1 ? '' : 's'} left — tap "+ Free Treats" above or lower your bet!`
      );
      this.winTickerText.textContent = `💡 Tap "+ Free Treats" at the top for +${GAME_CONFIG.freeTreatTopUp} free Love Coins (${treatsLeft} left this session)!`;
      if (this.autoSpinActive) this.toggleAutoSpin(false);
      return;
    }

    this.isSpinning = true;
    this.clearPaylineOverlay();
    this.setControlsDisabled(true);

    // Consume a free spin or deduct the regular bet
    if (consumingFree) {
      this.freeSpinsRemaining--;
      this.wasFreeSpin = true;
    } else {
      this.wasFreeSpin = false;
      this.balance -= this.currentBet;
      // 💎 Fund the progressive jackpot from every paid bet
      this.jackpotPot += this.currentBet * GAME_CONFIG.jackpotContributionRate;
      localStorage.setItem('bubuDuduJackpot', String(this.jackpotPot));
      this.updateJackpotUI();
    }
    this.updateFreeSpinGlow();
    this.updateStatsUI();

    this.audio.playSpinStart();
    this.renderMascot(
      'spinning',
      'Spinning!! ✨',
      'Bubu & Dudu are cheering for a big sweet combo!! 🐾💖'
    );
    this.winTickerText.textContent = '✨ Good luck! Watching the reels spin... ✨';

    // Generate new target 3x3 outcome grid
    const nextGrid = this.rng.generateGrid();
    const cellHeight = this.getCellHeight();

    // Build scrolling strip for each reel and animate with staggered stop times
    const spinPromises = [0, 1, 2, 3, 4].map(reelIdx => {
      return new Promise(resolve => {
        const strip = this.reelStrips[reelIdx];
        const fillerCount = this.turboMode ? 6 + reelIdx * 2 : 10 + reelIdx * 3;
        const durationMs = this.turboMode ? 400 + reelIdx * 120 : 800 + reelIdx * 220;

        // Construct DOM strip: [Target3Rows (top), ...RandomFillers, Current3Rows (bottom)]
        // Starting at bottom and translating to Y=0 so reels roll TOP-TO-BOTTOM naturally!
        let stripHTML = '';
        // Top 3 rows: final landing symbols
        for (let row = 0; row < 3; row++) {
          stripHTML += this.createSymbolCellHTML(nextGrid[reelIdx][row], reelIdx, row);
        }
        // Middle filler symbols
        for (let f = 0; f < fillerCount; f++) {
          stripHTML += this.createSymbolCellHTML(this.rng.pickSymbol());
        }
        // Bottom 3 rows: previous visible symbols
        for (let row = 0; row < 3; row++) {
          stripHTML += this.createSymbolCellHTML(this.currentGrid[reelIdx][row]);
        }

        const totalMovedCells = fillerCount + 3;
        const startOffsetPx = -totalMovedCells * cellHeight;

        strip.style.transition = 'none';
        strip.innerHTML = stripHTML;
        strip.style.transform = `translateY(${startOffsetPx}px)`;

        // Force reflow before applying transition
        void strip.offsetHeight;

        strip.style.transition = `transform ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1)`;
        strip.style.transform = 'translateY(0px)';

        setTimeout(() => {
          this.audio.playReelStop(reelIdx);
          // Clean up strip so only the 3 landed rows remain in DOM
          strip.style.transition = 'none';
          strip.innerHTML = [0, 1, 2]
            .map(row => this.createSymbolCellHTML(nextGrid[reelIdx][row], reelIdx, row))
            .join('');
          strip.style.transform = 'translateY(0px)';
          resolve();
        }, durationMs + 30);
      });
    });

    await Promise.all(spinPromises);

    this.currentGrid = nextGrid;
    this.evaluateSpinOutcome();
  }

  evaluateSpinOutcome() {
    let result = PaylineEvaluator.evaluate(this.currentGrid, this.currentBet);

    // 💘 Love Frenzy: every win pays DOUBLE during free spins
    if (this.wasFreeSpin && result.totalWin > 0) {
      result.totalWin *= GAME_CONFIG.freeSpinWinMultiplier;
      result.winningLines.forEach(w => { w.payout *= GAME_CONFIG.freeSpinWinMultiplier; });
    }

    // 💎 Progressive MEGA LOVE JACKPOT: pay out the pot and reset it (doubled during free spins)
    let jackpotWon = 0;
    if (result.jackpotHit) {
      jackpotWon = Math.round(this.jackpotPot * (this.wasFreeSpin ? GAME_CONFIG.freeSpinWinMultiplier : 1));
      result.totalWin += jackpotWon;
      const jackpotLine = result.winningLines.find(w => w.payout === null);
      if (jackpotLine) jackpotLine.payout = jackpotWon;
      this.jackpotPot = GAME_CONFIG.jackpotBasePot;
      localStorage.setItem('bubuDuduJackpot', String(this.jackpotPot));
      this.updateJackpotUI();
    }

    if (result.totalWin > 0) {
      const isBigWin = result.totalWin >= this.currentBet * 8;
      this.audio.playWin(isBigWin);

      this.balance += result.totalWin;
      if (this.wasFreeSpin) this.bonusTotalWon += result.totalWin;
      this.animateCoinCountUp(result.totalWin);
      this.updateStatsUI();

      // Highlight winning cells & draw SVG paylines
      this.highlightWinningCells(result.winningCells);
      this.drawPaylines(result.winningLines.map(w => w.line));

      // Spawn floating heart/treat particles
      this.spawnCelebrationParticles(isBigWin ? 24 : 12);

      // Format ticker summary
      const summary = result.winningLines
        .map(w => `Line ${w.line.id}: ${w.label} (+${w.payout})`)
        .join(' • ');
      this.winTickerText.textContent = `🎉 WIN +${result.totalWin} Coins! (${summary})`;

      if (result.jackpotHit) {
        this.renderMascot(
          'jackpot',
          '💎 MEGA LOVE JACKPOT!! 💖',
          `UNBELIEVABLE!! 5 Hugs in a row — you won the ${jackpotWon.toLocaleString()} Love Coin Mega Jackpot!!! 🥳✨`
        );
      } else if (isBigWin) {
        this.renderMascot(
          'jackpot',
          'MEGA LOVE WIN!! 💖',
          `YAY!! Bubu & Dudu are hugging tight! You won ${result.totalWin} Love Coins!! 🥳✨`
        );
      } else {
        this.renderMascot(
          'win',
          'Sweet Win! 🍰',
          `Hooray! You won ${result.totalWin} Love Coins! Treat time for Bubu & Dudu! 💕`
        );
      }
    } else {
      // Miss state
      const missMessages = [
        'Aww, so close! Dudu is patting Bubu for extra luck on the next spin! 🥺💕',
        'No match this time, but Bubu still believes in your lucky paws! 🐾',
        'Almost had it! Let’s spin again for sweet boba & strawberry cake! 🧋🍰'
      ];
      const msg = missMessages[Math.floor(Math.random() * missMessages.length)];
      this.renderMascot('miss', 'Try Again 🥺', msg);
      this.winTickerText.textContent = '💫 No winning line this spin — try another spin!';
    }

    // 💞 Fill the Love Meter from this spin (base gain + win bonus; frozen during free spins)
    if (!this.wasFreeSpin) {
      let loveGain = GAME_CONFIG.loveMeterBaseGain;
      if (result.totalWin > 0) {
        const winMult = result.totalWin / this.currentBet;
        loveGain += Math.min(GAME_CONFIG.loveMeterWinGainCap, Math.floor(winMult));
      }
      this.addLove(loveGain);
    }

    this.isSpinning = false;
    this.setControlsDisabled(false);

    // 🍬 Scatter trigger -> Treat Pick bonus round (pauses everything until collected)
    if (result.scatterCount >= GAME_CONFIG.scatterTriggerCount && !this.bonusRoundActive) {
      this.openBonusRound();
      return;
    }

    // 💘 If the meter just filled, kick off the first free spin automatically
    if (!this.wasFreeSpin && this.freeSpinsRemaining > 0) {
      this.autoSpinTimer = setTimeout(() => {
        if (!this.isSpinning && !this.bonusRoundActive) this.spin();
      }, this.turboMode ? 700 : 1600);
      return;
    }

    // 💘 Love Frenzy: bonus spins auto-continue until they run out
    if (this.wasFreeSpin) {
      if (this.freeSpinsRemaining > 0) {
        const remaining = this.freeSpinsRemaining;
        this.winTickerText.textContent += ` 💘 ${remaining} free spin${remaining === 1 ? '' : 's'} left — wins pay x2!`;
        this.autoSpinTimer = setTimeout(() => {
          if (!this.isSpinning && !this.bonusRoundActive) this.spin();
        }, this.turboMode ? 700 : 1400);
      } else {
        // Bonus just ended: fall through so Auto Spin resumes below.
        this.endLoveFrenzy();
      }
    }

    // Schedule next spin if Auto Spin is enabled (also resumes after Love Frenzy)
    if (this.autoSpinActive) {
      this.autoSpinTimer = setTimeout(() => {
        if (this.autoSpinActive && !this.isSpinning) {
          this.spin();
        }
      }, this.turboMode ? 550 : 1100);
    }
  }

  updateLoveMeterUI() {
    const pct = Math.round((this.loveMeter / GAME_CONFIG.loveMeterMax) * 100);
    if (this.freeSpinsRemaining > 0 || this.wasFreeSpin) {
      // During Love Frenzy the meter shows remaining bonus spins
      this.loveMeterFill.style.width = '100%';
      this.loveMeterLabel.textContent = `💘 ${this.freeSpinsRemaining} left`;
    } else {
      this.loveMeterFill.style.width = `${pct}%`;
      this.loveMeterLabel.textContent = `${pct}%`;
    }
    if (pct >= 80 && this.freeSpinsRemaining === 0) {
      this.loveMeterWrap.classList.add('love-meter-almost-full');
    } else {
      this.loveMeterWrap.classList.remove('love-meter-almost-full');
    }
  }

  addLove(amount) {
    if (this.wasFreeSpin || this.freeSpinsRemaining > 0) return; // meter frozen during the bonus
    this.loveMeter = Math.min(GAME_CONFIG.loveMeterMax, this.loveMeter + amount);
    localStorage.setItem('bubuDuduLove', String(this.loveMeter));
    this.updateLoveMeterUI();
    if (this.loveMeter >= GAME_CONFIG.loveMeterMax) {
      this.startLoveFrenzy();
    }
  }

  startLoveFrenzy() {
    this.loveMeter = 0;
    localStorage.setItem('bubuDuduLove', '0');
    this.freeSpinsRemaining = GAME_CONFIG.freeSpinCount;
    this.bonusTotalWon = 0;
    this.audio.playWin(true);
    this.updateFreeSpinGlow();
    this.spawnCelebrationParticles(30);
    this.renderMascot(
      'jackpot',
      'LOVE FRENZY!! 💘',
      `The Love Meter is FULL! Bubu & Dudu are gifting you ${GAME_CONFIG.freeSpinCount} FREE SPINS — every win pays DOUBLE!`
    );
    this.winTickerText.textContent = `💘 LOVE FRENZY STARTED! ${GAME_CONFIG.freeSpinCount} free spins with x2 wins incoming...`;
    this.updateLoveMeterUI();
  }

  endLoveFrenzy() {
    this.wasFreeSpin = false;
    this.updateFreeSpinGlow();
    this.updateStatsUI();
    this.renderMascot(
      'jackpot',
      'Bonus Complete! 🏆',
      `Your free spins are done — you won ${this.bonusTotalWon.toLocaleString()} Love Coins during them!! 💖`
    );
    this.winTickerText.textContent = `🏆 Free spins complete — bonus total: +${this.bonusTotalWon.toLocaleString()} Love Coins!`;
    this.updateLoveMeterUI();
  }

  updateFreeSpinGlow() {
    const active = this.freeSpinsRemaining > 0 || this.wasFreeSpin;
    this.reelWindow.classList.toggle('love-frenzy-active', active);
  }

  // 💎 Progressive jackpot display
  updateJackpotUI() {
    this.jackpotAmount.textContent = Math.round(this.jackpotPot).toLocaleString();
  }

  // 🍬 Treat Pick bonus round (scatter-triggered free spins)
  openBonusRound() {
    this.bonusRoundActive = true;
    const pool = [...GAME_CONFIG.bonusPrizePool];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    this.bonusTreats = pool;
    this.bonusPicked = [];
    this.bonusPicksLeft = GAME_CONFIG.bonusPickCount;

    const emojis = ['🍩', '🧋', '🍰', '🍪', '🍑', '💌'];
    this.treatGrid.innerHTML = emojis.map((e, i) => `<button class="treat-btn" data-treat="${i}">${e}</button>`).join('');
    this.bonusProgress.textContent = `Picks left: ${this.bonusPicksLeft}`;
    this.btnCollectBonus.classList.add('hidden');
    this.treatGrid.querySelectorAll('.treat-btn').forEach(btn => {
      btn.addEventListener('click', () => this.onTreatPick(parseInt(btn.dataset.treat, 10)));
    });

    this.setControlsDisabled(true);
    this.bonusModal.classList.remove('hidden');
    this.bonusModal.classList.add('flex');
    this.audio.playCoinTopUp();
  }

  onTreatPick(idx) {
    if (!this.bonusRoundActive || this.bonusPicksLeft <= 0) return;
    const btn = this.treatGrid.querySelector(`[data-treat="${idx}"]`);
    if (!btn || btn.disabled) return;

    const prize = this.bonusTreats[idx];
    this.bonusPicked.push(idx);
    btn.disabled = true;
    btn.classList.add('revealed');
    btn.textContent = prize.type === 'spins'
      ? `+${prize.value} SPIN${prize.value > 1 ? 'S' : ''}`
      : `+${prize.value}x BET`;
    this.bonusPicksLeft--;
    this.audio.playBoop();

    if (this.bonusPicksLeft <= 0) {
      this.bonusProgress.textContent = 'Sweet! Collect your prizes!';
      setTimeout(() => this.btnCollectBonus.classList.remove('hidden'), 650);
    } else {
      this.bonusProgress.textContent = `Picks left: ${this.bonusPicksLeft}`;
    }
  }

  collectBonusPrizes() {
    if (!this.bonusRoundActive) return;
    let spinsWon = 0;
    let coinsWon = 0;
    for (const i of this.bonusPicked) {
      const prize = this.bonusTreats[i];
      if (prize.type === 'spins') spinsWon += prize.value;
      else coinsWon += Math.round(this.currentBet * prize.value);
    }

    this.bonusRoundActive = false;
    this.bonusModal.classList.add('hidden');
    this.bonusModal.classList.remove('flex');
    if (coinsWon > 0) this.balance += coinsWon;
    if (spinsWon > 0) {
      this.freeSpinsRemaining += spinsWon;
      this.updateFreeSpinGlow();
    }
    this.setControlsDisabled(false);
    this.updateStatsUI();

    const parts = [];
    if (spinsWon > 0) parts.push(`${spinsWon} FREE SPIN${spinsWon > 1 ? 'S' : ''}`);
    if (coinsWon > 0) parts.push(`+${coinsWon.toLocaleString()} Love Coins`);
    this.renderMascot(
      'jackpot',
      'Treats Collected! 🍬',
      `Bubu & Dudu found ${parts.join(' and ') || 'a sweet surprise'} for you!! 💖`
    );
    this.winTickerText.textContent = `🍬 Treat Pick complete: ${parts.join(' + ') || 'no prizes'}!`;

    // Kick off the freshly won free spins (they auto-continue), or resume Auto Spin
    if (this.freeSpinsRemaining > 0) {
      this.autoSpinTimer = setTimeout(() => {
        if (!this.isSpinning && !this.bonusRoundActive) this.spin();
      }, this.turboMode ? 700 : 1400);
    } else if (this.autoSpinActive) {
      this.autoSpinTimer = setTimeout(() => {
        if (this.autoSpinActive && !this.isSpinning && !this.bonusRoundActive) this.spin();
      }, this.turboMode ? 550 : 1100);
    }
  }

  animateCoinCountUp(targetWin) {
    // Cancel any in-flight count-up so rapid wins don't clobber each other
    if (this.coinAnimFrame) cancelAnimationFrame(this.coinAnimFrame);
    const startTime = performance.now();
    const duration = 550;
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      this.lastWin = Math.round(targetWin * progress);
      this.lastWinDisplay.textContent = this.lastWin.toLocaleString();
      if (progress < 1) {
        this.coinAnimFrame = requestAnimationFrame(step);
      } else {
        this.coinAnimFrame = null;
      }
    };
    this.coinAnimFrame = requestAnimationFrame(step);
  }

  highlightWinningCells(cellKeys) {
    cellKeys.forEach(key => {
      const el = document.querySelector(`[data-cell="${key}"]`);
      if (el) el.classList.add('winning-cell');
    });
  }

  clearPaylineOverlay() {
    this.paylineOverlay.innerHTML = '';
    document.querySelectorAll('.winning-cell').forEach(el => {
      el.classList.remove('winning-cell');
    });
  }

  drawPaylines(lines) {
    // Overlay viewBox is 500x300: reel centers at x=50+reel*100, row y = 50/150/250
    const rowY = [50, 150, 250];
    this.paylineOverlay.innerHTML = lines.map(line => {
      const pointsStr = line.rows.map((row, reel) => `${50 + reel * 100},${rowY[row]}`).join(' ');
      return `
        <g>
          <polyline
            points="${pointsStr}"
            fill="none"
            stroke="#5C3A21"
            stroke-width="10"
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity="0.85"
          />
          <polyline
            points="${pointsStr}"
            fill="none"
            stroke="${line.color}"
            stroke-width="6"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="payline-path"
          />
        </g>
      `;
    }).join('');
  }

  spawnCelebrationParticles(count = 14) {
    const emojis = ['💖', '💕', '✨', '🧋', '🍑', '🍰', '🌸', '💝'];
    const rect = this.mascotStage.getBoundingClientRect();

    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'floating-particle text-xl sm:text-2xl';
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];

      const x = rect.left + Math.random() * rect.width;
      const y = rect.top + rect.height * 0.6 + (Math.random() * 40 - 20);

      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.animationDelay = `${Math.random() * 0.35}s`;

      this.particleLayer.appendChild(span);
      setTimeout(() => span.remove(), 1850);
    }
  }

  setControlsDisabled(disabled) {
    this.btnSpin.disabled = disabled;
    this.btnBetDown.disabled = disabled;
    this.btnBetUp.disabled = disabled;
    this.betPills.forEach(p => (p.disabled = disabled));
  }

  // 🧋 Free Treats session limit helpers
  treatsRemaining() {
    return Math.max(0, GAME_CONFIG.freeTreatMaxPerSession - this.treatsUsed);
  }

  updateFreeTreatsUI() {
    const left = this.treatsRemaining();
    if (left > 0) {
      this.btnFreeTreats.disabled = false;
      this.btnFreeTreats.classList.remove('opacity-50', 'grayscale');
      this.treatsLeftLabel.textContent = `· ${left} left`;
    } else {
      this.btnFreeTreats.disabled = true;
      this.btnFreeTreats.classList.add('opacity-50', 'grayscale');
      this.treatsLeftLabel.textContent = '· none left';
    }
  }

  // 💔 Game Over: out of Love Coins AND no free treats remain in this session
  triggerGameOver() {
    if (this.gameOver) return;
    this.gameOver = true;
    this.toggleAutoSpin(false);
    this.setControlsDisabled(true);
    this.audio.playBoop();
    this.renderMascot(
      'miss',
      'GAME OVER 💔',
      "You're out of Love Coins AND the treat jar is empty... Bubu & Dudu are heartbroken! 🥺💕"
    );
    this.winTickerText.textContent = '💔 GAME OVER — no coins left and no free treats remain. Tap PLAY AGAIN to start a fresh run!';
    this.gameOverOverlay.classList.remove('hidden');
    this.gameOverOverlay.classList.add('flex');
  }

  // 💖 Play Again: fresh balance + full treat jar for a new run
  startNewRun() {
    this.treatsUsed = 0;
    sessionStorage.setItem('bubuDuduTreatsUsed', '0');
    this.balance = GAME_CONFIG.startingBalance;
    this.loveMeter = 0;
    localStorage.setItem('bubuDuduLove', '0');
    this.freeSpinsRemaining = 0;
    this.wasFreeSpin = false;
    this.gameOver = false;
    this.updateFreeTreatsUI();
    this.updateStatsUI();
    this.updateLoveMeterUI();
    this.setControlsDisabled(false);
    this.gameOverOverlay.classList.add('hidden');
    this.gameOverOverlay.classList.remove('flex');
    this.renderMascot(
      'idle',
      'Fresh Start! 🌸',
      `A brand new run with ${GAME_CONFIG.startingBalance} Love Coins and a full treat jar. Good luck! 💖`
    );
  }

  toggleAutoSpin(forceState = null) {
    this.autoSpinActive = forceState !== null ? forceState : !this.autoSpinActive;
    if (this.autoSpinTimer) {
      clearTimeout(this.autoSpinTimer);
      this.autoSpinTimer = null;
    }

    if (this.autoSpinActive) {
      this.btnAutoSpin.classList.remove('bg-[#FFFDF9]', 'text-[#5C3A21]');
      this.btnAutoSpin.classList.add('bg-[#FFD166]', 'text-[#5C3A21]');
      this.autoSpinText.textContent = 'STOP';
      if (!this.isSpinning) this.spin();
    } else {
      this.btnAutoSpin.classList.remove('bg-[#FFD166]');
      this.btnAutoSpin.classList.add('bg-[#FFFDF9]', 'text-[#5C3A21]');
      this.autoSpinText.textContent = 'AUTO';
    }
  }

  bindEvents() {
    // Spin Button
    this.btnSpin.addEventListener('click', () => this.spin());

    // Spacebar shortcut to spin
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && this.paytableModal.classList.contains('hidden')) {
        e.preventDefault();
        this.spin();
      }
    });

    // Auto Spin toggle
    this.btnAutoSpin.addEventListener('click', () => {
      this.audio.playBoop();
      this.toggleAutoSpin();
    });

    // Bet Down / Up
    this.btnBetDown.addEventListener('click', () => {
      if (this.isSpinning) return;
      this.audio.playBoop();
      this.betIndex = Math.max(0, this.betIndex - 1);
      this.updateStatsUI();
    });

    this.btnBetUp.addEventListener('click', () => {
      if (this.isSpinning) return;
      this.audio.playBoop();
      this.betIndex = Math.min(GAME_CONFIG.betOptions.length - 1, this.betIndex + 1);
      this.updateStatsUI();
    });

    // Quick Bet Pills
    this.betPills.forEach((pill, idx) => {
      pill.addEventListener('click', () => {
        if (this.isSpinning) return;
        this.audio.playBoop();
        this.betIndex = idx;
        this.updateStatsUI();
      });
    });

    // 🧋 Free Treats Top-Up Button (limited per browser session)
    this.btnFreeTreats.addEventListener('click', () => {
      if (this.gameOver) return;
      const left = this.treatsRemaining();
      if (left <= 0) {
        // Jar is empty: game over only if the player is actually stuck
        if (this.balance < this.currentBet && this.freeSpinsRemaining === 0) {
          this.triggerGameOver();
        } else {
          this.audio.playBoop();
          this.renderMascot(
            'miss',
            'No Treats Left 🧋',
            'The treat jar is empty for this session! Make your Love Coins count!'
          );
          this.winTickerText.textContent = '🚫 No free treats left this session — spend wisely!';
        }
        return;
      }
      this.treatsUsed++;
      sessionStorage.setItem('bubuDuduTreatsUsed', String(this.treatsUsed));
      this.audio.playCoinTopUp();
      this.balance += GAME_CONFIG.freeTreatTopUp;
      this.updateFreeTreatsUI();
      this.updateStatsUI();
      this.spawnCelebrationParticles(10);
      this.renderMascot(
        'refill',
        left === 1 ? 'Last Treat! 🧋' : 'Treat Refill! 🧋',
        `Yum!! Bubu & Dudu shared +${GAME_CONFIG.freeTreatTopUp} free Love Coins with you! ${left - 1 > 0 ? `${left - 1} treat${left - 1 === 1 ? '' : 's'} left this session.` : 'That was the last one... 💔'}`
      );
      this.winTickerText.textContent = `🧋 +${GAME_CONFIG.freeTreatTopUp} Free Love Coins added to your balance!`;
    });

    // 💔 Game Over → Play Again (fresh run: new balance + full treat jar)
    this.btnPlayAgain.addEventListener('click', () => {
      this.audio.playCoinTopUp();
      this.startNewRun();
    });

    // Interactive Mascot Stage Click (Pet Bubu & Dudu)
    this.mascotStage.addEventListener('click', () => {
      if (this.isSpinning) return;
      this.audio.playBoop();
      this.spawnCelebrationParticles(6);
      const cuddleLines = [
        'Hehe! Bubu & Dudu love head pats and warm hugs! 🐼💖🐻',
        'Dudu brought Bubu a sweet strawberry shortcake! 🍰✨',
        'Bubu is doing a happy panda dance for your next spin! 🐾💕'
      ];
      const pick = cuddleLines[Math.floor(Math.random() * cuddleLines.length)];
      this.renderMascot('win', 'Happy Bears! 🥰', pick);
    });

    // Payline Badges Hover / Click to Preview
    document.querySelectorAll('.payline-badge').forEach(badge => {
      const lineId = parseInt(badge.dataset.line, 10);
      const lineObj = GAME_CONFIG.paylines.find(l => l.id === lineId);

      badge.addEventListener('mouseenter', () => {
        if (this.isSpinning || !lineObj) return;
        this.drawPaylines([lineObj]);
        this.winTickerText.textContent = `🔍 Previewing Payline ${lineObj.id}: ${lineObj.name}`;
      });

      badge.addEventListener('mouseleave', () => {
        if (this.isSpinning) return;
        this.clearPaylineOverlay();
      });

      badge.addEventListener('click', () => {
        if (this.isSpinning || !lineObj) return;
        this.audio.playBoop();
        this.drawPaylines([lineObj]);
        this.winTickerText.textContent = `🔍 Payline ${lineObj.id}: ${lineObj.name}`;
      });
    });

    // Turbo Spin Toggle
    this.btnTurbo.addEventListener('click', () => {
      this.audio.playBoop();
      this.turboMode = !this.turboMode;
      this.turboLabel.textContent = this.turboMode ? 'Turbo ON' : 'Normal';
      this.btnTurbo.classList.toggle('bg-[#FFD166]', this.turboMode);
      this.btnTurbo.classList.toggle('bg-[#FFFDF9]', !this.turboMode);
    });

    // Sound Mute/Unmute Toggle
    this.btnSound.addEventListener('click', () => {
      this.audio.muted = !this.audio.muted;
      this.soundIcon.textContent = this.audio.muted ? '🔇' : '🔊';
      this.soundLabel.textContent = this.audio.muted ? 'Muted' : 'SFX On';
      if (!this.audio.muted) this.audio.playBoop();
    });

    // 🍬 Treat Pick bonus round — collect prizes & resume
    this.btnCollectBonus.addEventListener('click', () => {
      this.audio.playCoinTopUp();
      this.collectBonusPrizes();
    });

    // Paytable Modal Open / Close
    this.btnPaytable.addEventListener('click', () => {
      this.audio.playBoop();
      this.paytableModal.classList.remove('hidden');
      this.paytableModal.classList.add('flex');
    });

    this.btnCloseModal.addEventListener('click', () => {
      this.audio.playBoop();
      this.paytableModal.classList.add('hidden');
      this.paytableModal.classList.remove('flex');
    });

    this.paytableModal.addEventListener('click', (e) => {
      if (e.target === this.paytableModal) {
        this.paytableModal.classList.add('hidden');
        this.paytableModal.classList.remove('flex');
      }
    });

    // Handle Responsive Reel Height Recalculation
    window.addEventListener('resize', () => {
      if (!this.isSpinning) {
        // Rebuild strips at the new cell height; drop stale win highlights & beams first
        this.clearPaylineOverlay();
        this.renderInitialReels();
      }
    });
  }
}

// Initialize the game when the window loads
window.onload = function () {
  window.bubuDuduSlots = new BubuDuduSlotGame();
};
