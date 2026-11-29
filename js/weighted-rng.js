// ============================================================
// Weighted RNG (grid generation)
// Part of Bubu & Dudu Lucky Love Slots (load order matters - see HTML)
// ============================================================

/********************************************************************
 * 5. WEIGHTED RNG (Random Number Generator)
 ********************************************************************/
class WeightedRNG {
  constructor(symbols) {
    this.symbols = symbols;
    this.totalWeight = symbols.reduce((acc, sym) => acc + sym.weight, 0);
  }

  pickSymbol() {
    let roll = Math.random() * this.totalWeight;
    for (const sym of this.symbols) {
      if (roll < sym.weight) {
        return sym;
      }
      roll -= sym.weight;
    }
    return this.symbols[this.symbols.length - 1];
  }

  /**
   * Generates a 5x3 outcome matrix: matrix[reelIndex][rowIndex]
   */
  generateGrid() {
    const grid = [];
    for (let reel = 0; reel < 5; reel++) {
      grid.push([this.pickSymbol(), this.pickSymbol(), this.pickSymbol()]);
    }
    return grid;
  }
}
