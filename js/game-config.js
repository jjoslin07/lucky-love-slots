// ============================================================
// Game configuration, symbol weights & paytable
// Part of Bubu & Dudu Lucky Love Slots (load order matters - see HTML)
// ============================================================

/********************************************************************
 * 3. GAME CONFIGURATION & WEIGHTED SYMBOL TABLE
 ********************************************************************/
const GAME_CONFIG = {
  startingBalance: 500,
  freeTreatTopUp: 250,
  freeTreatMaxPerSession: 10, // max + Free Treats clicks per browser session (sessionStorage)
  betOptions: [10, 25, 50, 100, 500],
  defaultBetIndex: 0,

  // 💎 Progressive Mega Love Jackpot (paid on 5x Hug on any payline)
  jackpotBasePot: 1000,            // pot resets to this after a win
  jackpotContributionRate: 0.02,   // % of each paid bet added to the pot

  // 💘 Love Meter & Free Spins (Love Frenzy) Bonus Configuration
  loveMeterMax: 100,          // meter capacity
  loveMeterBaseGain: 1,       // love gained per spin (regardless of outcome)
  loveMeterWinGainCap: 8,     // max extra love from a single win (= floor(winMult), capped)
  freeSpinCount: 2,           // free spins awarded when the meter fills
  freeSpinWinMultiplier: 2,   // all wins doubled during free spins

  // 🍬 Treat Pick Bonus Round (scatter-triggered)
  scatterSymbolId: 'letter',       // Love Letter is the scatter
  scatterTriggerCount: 3,          // 3+ anywhere on the grid triggers the round
  bonusPickCount: 3,               // treats the player may pick
  // Prize pool for Treat Pick (shuffled each trigger): free spins & coin prizes
  bonusPrizePool: [
    { type: 'spins', value: 2 },
    { type: 'spins', value: 2 },
    { type: 'spins', value: 1 },
    { type: 'spins', value: 1 },
    { type: 'coins', value: 5 },   // x Total Bet
    { type: 'coins', value: 3 }    // x Total Bet
  ],

  // 💞 Couple Harmony bonus (rare all-couple line, both bears present)
  coupleHarmonyMultiplier: 5,

  // 9 Kawaii Symbols with weights & left-to-right payout tables (3/4/5 of a kind, x Total Bet)
  symbols: [
    { id: 'hug', name: 'Bubu & Dudu Hug', tag: 'WILD / JACKPOT', isWild: true, weight: 6, bg: '#FFF0F5', payouts: null }, // pure wild; 5 in a row = MEGA LOVE JACKPOT
    { id: 'bubu', name: 'Sweet Bubu', tag: 'Panda (Bow Tie)', isWild: false, weight: 14, bg: '#FFF5F8', payouts: { 3: 4, 4: 8, 5: 20 } },
    { id: 'dudu', name: 'Cozy Dudu', tag: 'Brown Bear', isWild: false, weight: 15, bg: '#FFF8F0', payouts: { 3: 2.5, 4: 6, 5: 15 } },
    { id: 'boba', name: 'Boba Milk Tea', tag: 'Favorite Drink', isWild: false, weight: 15, bg: '#FDF6EC', payouts: { 3: 1.5, 4: 4, 5: 10 } },
    { id: 'peach', name: 'Sweet Peach', tag: 'Juicy Treat', isWild: false, weight: 17, bg: '#FFF0F3', payouts: { 3: 1, 4: 3, 5: 8 } },
    { id: 'cake', name: 'Strawberry Cake', tag: 'Shortcake Slice', isWild: false, weight: 18, bg: '#FFFBEB', payouts: { 3: 1, 4: 2, 5: 5 } },
    { id: 'letter', name: 'Love Letter', tag: 'SCATTER - Bonus Trigger', isWild: false, weight: 3, bg: '#F8FAFC', payouts: null }, // scatter only
    { id: 'donut', name: 'Sweet Donut', tag: 'Sprinkle Treat', isWild: false, weight: 19, bg: '#FFF5E9', payouts: { 3: 1, 4: 2, 5: 5 } },
    { id: 'cookie', name: 'Butter Cookie', tag: 'Choco Chip Biscuit', isWild: false, weight: 18, bg: '#FFFBEF', payouts: { 3: 1, 4: 2, 5: 5 } }
  ],

  // 10 Active Paylines across the 5x3 Grid: rows per reel [reel0..reel4]
  paylines: [
    { id: 1, name: 'Middle Row', rows: [1, 1, 1, 1, 1], color: '#FF6B93' },
    { id: 2, name: 'Top Row',    rows: [0, 0, 0, 0, 0], color: '#60A5FA' },
    { id: 3, name: 'Bottom Row', rows: [2, 2, 2, 2, 2], color: '#34D399' },
    { id: 4, name: 'V Smile',    rows: [0, 1, 2, 1, 0], color: '#A78BFA' },
    { id: 5, name: '^ Frown',    rows: [2, 1, 0, 1, 2], color: '#FBBF24' },
    { id: 6, name: 'Zigzag A',   rows: [0, 1, 0, 1, 0], color: '#F472B6' },
    { id: 7, name: 'Zigzag B',   rows: [2, 1, 2, 1, 2], color: '#38BDF8' },
    { id: 8, name: 'Step Down',  rows: [0, 0, 1, 2, 2], color: '#FB923C' },
    { id: 9, name: 'Step Up',    rows: [2, 2, 1, 0, 0], color: '#4ADE80' },
    { id: 10, name: 'Center Wave', rows: [1, 0, 1, 2, 1], color: '#E879F9' }
  ]
};
