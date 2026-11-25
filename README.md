# 🐼💖🐻 Bubu & Dudu: Lucky Love Slots

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-FF6B93?style=for-the-badge)

**Bubu & Dudu Lucky Love Slots** is a cozy, kawaii-themed 3x3 slot machine web game built entirely with vanilla JavaScript, HTML5, and CSS3. Designed as a zero-dependency, single-file application, it features custom inline SVG illustrations, a procedural Web Audio API sound synthesizer, and an interactive mascot stage where Bubu and Dudu dynamically react to every spin, win, and head pat!

---

## ✨ Key Features

* **🎨 100% Custom Inline SVG Artwork:** Zero external image files required. All 7 slot symbols and the multi-pose Bubu & Dudu mascot stage are hand-crafted with scalable vector graphics.
* **🎭 Interactive Mascot Stage:** Bubu and Dudu change facial expressions, animations, and dialogue bubbles in real time based on game state (`idle`, `spinning`, `win`, `jackpot`, `miss`, and `refill`). Click or tap the bears directly to pet them!
* **🎰 3x3 Grid & 5 Active Paylines:** Evaluates matches across the Top Row, Middle Row, Bottom Row, and both Diagonals. Hover or tap the numbered badges (`1`–`5`) beside the reels to preview payline paths.
* **💞 Special Win Mechanics:**
  * **Wild Hug Substitution:** The *Bubu & Dudu Hug* symbol substitutes for any symbol on a payline and awards the highest jackpot multiplier.
  * **Couple Harmony Bonus:** Landing any mixed combination of 3 *Bubu* and *Dudu* symbols on a payline triggers a special `3x` Harmony payout.
  * **Two-of-a-Kind (Middle Row):** Landing 2 matching symbols on the Middle Row pays `0.5x Total Bet` — wilds substitute! Small wins keep the love flowing.
* **💘 Love Meter & Free Spins (LOVE FRENZY):** Every spin fills the persistent **Love Meter** — and bigger wins fill it much faster! When it reaches 100%, Bubu & Dudu trigger **Love Frenzy**: **3 free spins with ALL wins doubled (x2)**. Free spins never cost Love Coins, auto-continue until they run out, and end with a bonus total summary. The meter persists across sessions via `localStorage`.
* **🎵 Synthesized Kawaii Audio Engine:** Uses the native browser **Web Audio API** to generate bubble arpeggios, woody reel-stop pops, and celebratory win fanfares without loading external `.mp3` or `.wav` assets.
* **⚡ Quality-of-Life Controls:**
  * **Auto-Spin & Turbo Mode:** Toggle continuous spins or speed up reel animations.
  * **Persistent Economy:** Automatically saves your *Love Coins* balance to `localStorage`.
  * **Free Treats Top-Up:** Never get stuck at zero—click the **+ Free Treats** button anytime for an instant `+250` Love Coins boost.

---

## 🍰 Symbol Paytable & Multipliers

All payouts multiply your **Total Bet** when matching 3 symbols along any of the 5 active paylines:

| Symbol | Name | Role / Type | 3-of-a-Kind Payout |
| :--- | :--- | :--- | :--- |
| 🐼💖🐻 | **Bubu & Dudu Hug** | `WILD` / Jackpot Symbol | **25x Total Bet** |
| 🐼🎀 | **Sweet Bubu** | High Tier (Panda w/ Bow Tie) | **10x Total Bet** |
| 🐻🍯 | **Cozy Dudu** | High Tier (Brown Bear) | **8x Total Bet** |
| 🧋✨ | **Boba Milk Tea** | Mid Tier (Favorite Drink) | **5x Total Bet** |
| 🍑🌸 | **Sweet Peach** | Mid Tier (Juicy Treat) | **3x Total Bet** |
| 🍰🍓 | **Strawberry Cake** | Low Tier (Shortcake Slice) | **2x Total Bet** |
| 💌💕 | **Love Letter** | Low Tier (Heart Note) | **1.5x Total Bet** |
| 🍩✨ | **Sweet Donut** | Low Tier (Sprinkle Treat) | **1.5x Total Bet** |
| 🍪💛 | **Butter Cookie** | Low Tier (Choco Chip Biscuit) | **1.5x Total Bet** |
| 🐼+🐻 | **Couple Harmony** | *Any 3 mixed Bubu & Dudu faces* | **3x Total Bet** |
| 🍩 | **Two-of-a-Kind** | *2 matching symbols on the Middle Row only (wilds substitute)* | **0.5x Total Bet** |

---

## ⚖️ Balance Tuning (measured)

Symbol weights and bonus values live in `GAME_CONFIG` and were tuned, then verified by full-loop simulation of the real game code (3,000,000 spins):

* **Total RTP ≈ 100%** — ~90.9% from base spins + ~8.8% from Love Frenzy free-spin value.
* **Hit frequency ≈ 51%** — Middle Row two-of-a-kind keeps small wins frequent for a cozy casual feel.
* **Love Frenzy** triggers roughly every **62 paid spins**; the 3-hug jackpot lands about once per **~2,600 spins**.

## 🎯 Active Paylines

1. **Payline 1 (Pink):** Middle Horizontal Row
2. **Payline 2 (Blue):** Top Horizontal Row
3. **Payline 3 (Green):** Bottom Horizontal Row
4. **Payline 4 (Purple):** Top-Left to Bottom-Right Diagonal
5. **Payline 5 (Gold):** Bottom-Left to Top-Right Diagonal

---

## 🚀 Getting Started

Because the entire game is self-contained inside a single HTML file, no build tools or package managers (`npm`, `webpack`, etc.) are required.

### Option 1: Direct Browser Launch
1. Clone the repository:
   ```bash
   git clone https://github.com/jjoslin07/lucky-love-slots.git
   ```
2. Navigate into the project folder and double-click `bubu_dudu_lucky_love_slots.html` to open it in any modern web browser.

### Option 2: Local Development Server
If you use VS Code, you can launch the game with the **Live Server** extension or run a quick Python server:
```bash
cd lucky-love-slots
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## 🎮 Controls & Shortcuts

* **Spin Reels:** Click the **SPIN!** button or press the `Spacebar` key.
* **Adjust Bet:** Use the `-` / `+` buttons or click the quick-bet pills (`10`, `25`, `50`, `100`).
* **Preview Paylines:** Hover over or click the numbered badges (`1`–`5`) on either side of the slot cabinet.
* **Pet Bubu & Dudu:** Click the mascot stage above the reels while idle to trigger a cute animation and floating heart particles.
* **Toggle Fast Spin:** Click the **⚡ Normal / Turbo ON** button in the top bar.
* **Mute/Unmute Audio:** Click the **🔊 SFX On / Muted** button in the top bar.

---

## 🛠️ Architecture & Tech Stack

* **HTML5 & CSS3:** Custom keyframe animations, 3D tactile kawaii button styling, and responsive mobile/desktop scaling.
* **Tailwind CSS (CDN):** Utility-first layout and responsive grid alignment.
* **Vanilla JavaScript (ES6+):**
  * `SVG_ART` & `MascotRenderer`: Modular vector graphics dictionary and state-driven mascot pose generator.
  * `WeightedRNG`: Weighted probability engine governing symbol frequency and Return-to-Player (RTP) balance.
  * `PaylineEvaluator`: Matrix evaluator supporting Wild substitutions and multi-line simultaneous payouts.
  * `AudioSynthesizer`: Oscillator-based sound generator built on `window.AudioContext`.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Created for fun, learning, and cozy vibes!
