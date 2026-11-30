# 🐼💖🐻 Bubu & Dudu: Lucky Love Slots

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-FF6B93?style=for-the-badge)

**Bubu & Dudu Lucky Love Slots** is a cozy, kawaii-themed 5x3 slot machine web game built entirely with vanilla JavaScript, HTML5, and CSS3. It's a zero-dependency project (no build tools, no `npm`) organized into small, focused files — see the [project layout](#-architecture--tech-stack) below. The game features 9 hand-crafted slot symbols across **10 paylines**, a **progressive MEGA LOVE Jackpot**, a scatter-triggered **Treat Pick bonus round** that awards free spins, a persistent **Love Meter** progression system with Love Frenzy free spins, a procedural Web Audio API sound synthesizer, and an interactive mascot stage where Bubu and Dudu dynamically react to every spin, win, and head pat.

![Bubu & Dudu Lucky Love Slots — gameplay screenshot](screenshots/gameplay.png)

---

## ✨ Key Features

* **🎨 100% Custom Inline SVG Artwork:** Zero external image files required. All 9 slot symbols and the multi-pose Bubu & Dudu mascot stage are hand-crafted with scalable vector graphics.
* **🎭 Interactive Mascot Stage:** Bubu and Dudu change facial expressions, animations, and dialogue bubbles in real time based on game state (`idle`, `spinning`, `win`, `jackpot`, `miss`, and `refill`). Click or tap the bears directly to pet them!
* **🎰 5x3 Grid & 10 Active Paylines:** Classic left-to-right matching across the Top/Middle/Bottom rows plus V Smile, ^ Frown, Zigzag A/B, Step Down/Up, and Center Wave patterns. Wilds substitute and extend runs. Hover or tap the numbered badges (`1`–`10`) beside the reels to preview payline paths.
* **💎 Progressive MEGA LOVE Jackpot:** The *Bubu & Dudu Hug* symbol is a pure wild — landing **5 Hugs on any payline** wins the entire progressive pot. The pot starts at `1,000` coins and grows by **2% of every paid bet**, persists across sessions via `localStorage`, resets to base after a win, and pays **double during free spins**.
* **🍬 Treat Pick Bonus Round (Scatter):** The *Love Letter* is the scatter — landing **3+ anywhere on the grid** opens the Treat Pick round: choose 3 of 6 hidden treats for prizes of **free spins** or instant coin bonuses. Free spins won here auto-play with all wins doubled.
* **💞 Special Win Mechanics:**
  * **Wild Hug Substitution:** The *Bubu & Dudu Hug* symbol substitutes for any symbol on a payline (no self-payouts — its only prize is the MEGA LOVE Jackpot).
  * **Couple Harmony Bonus:** A payline made up **entirely of Bubu & Dudu faces** (both bears present, no wilds) pays a rare `5x Total Bet`.
* **💘 Love Meter & Free Spins (LOVE FRENZY):** Every spin fills the persistent **Love Meter** — and bigger wins fill it much faster! When it reaches 100%, Bubu & Dudu trigger **Love Frenzy**: **2 free spins with ALL wins doubled (x2)**. Free spins never cost Love Coins, auto-continue until they run out, and end with a bonus total summary. The meter persists across sessions via `localStorage`.
* **🎵 Synthesized Kawaii Audio Engine:** Uses the native browser **Web Audio API** to generate bubble arpeggios, woody reel-stop pops, and celebratory win fanfares without loading external `.mp3` or `.wav` assets.
* **⚡ Quality-of-Life Controls:**
  * **Auto-Spin & Turbo Mode:** Toggle continuous spins or speed up reel animations.
  * **Persistent Economy:** Automatically saves your *Love Coins* balance to `localStorage`.
  * **Free Treats Top-Up (Limited):** The **+ Free Treats** button grants an instant `+250` Love Coins boost, but is limited to **10 uses per browser session** (the jar counter resets when the tab closes). Run out of coins with an empty treat jar and it's **GAME OVER 💔** — tap PLAY AGAIN for a fresh run.

---

## 🍰 Symbol Paytable & Multipliers

Matches are evaluated **left-to-right** along each of the 10 paylines; wild Hugs substitute for any symbol and extend runs. Payouts multiply your **Total Bet**:

| Symbol | Name | Role / Type | 3x | 4x | 5x |
| :--- | :--- | :--- | ---: | ---: | ---: |
| 🐼💖🐻 | **Bubu & Dudu Hug** | `WILD` / Jackpot Symbol | — | — | 💎 **MEGA LOVE JACKPOT** (progressive pot) |
| 🐼🎀 | **Sweet Bubu** | High Tier (Panda w/ Bow Tie) | 4x | 8x | 20x |
| 🐻🍯 | **Cozy Dudu** | High Tier (Brown Bear) | 2.5x | 6x | 15x |
| 🧋✨ | **Boba Milk Tea** | Mid Tier (Favorite Drink) | 1.5x | 4x | 10x |
| 🍑🌸 | **Sweet Peach** | Mid Tier (Juicy Treat) | 1x | 3x | 8x |
| 🍰🍓 | **Strawberry Cake** | Low Tier (Shortcake Slice) | 1x | 2x | 5x |
| 💌💕 | **Love Letter** | `SCATTER` — no line payouts | 3+ anywhere → 🍬 Treat Pick bonus round |
| 🍩✨ | **Sweet Donut** | Low Tier (Sprinkle Treat) | 1x | 2x | 5x |
| 🍪💛 | **Butter Cookie** | Low Tier (Choco Chip Biscuit) | 1x | 2x | 5x |

* **🐼+🐻 Couple Harmony:** A payline consisting *entirely* of Bubu & Dudu faces (both bears present, no wilds) pays a rare **5x Total Bet** on top of any line win.
* **💎 MEGA LOVE Jackpot:** 5 Hugs on any payline wins the full progressive pot (starts at `1,000`, +2% of every paid bet; doubled during free spins).

---

## ⚖️ Balance Tuning (measured)

Symbol weights and bonus values live in `GAME_CONFIG` and were tuned, then verified two ways: a full-loop Monte-Carlo simulation of the complete game state machine (love meter, free-spin queues, scatter bonus, progressive pot) **and** a headless-Chrome harness that drives the real `WeightedRNG` + `PaylineEvaluator` code directly:

* **Total RTP ≈ 99.6%** — ~86.4% from base line/harmony wins, ~2.0% returned via the progressive jackpot (it pays back its own 2% funding), ~2.2% from Treat Pick coin prizes, and ~9.0% from free-spin wins (Love Frenzy + bonus-round spins).
* **Hit frequency ≈ 28.6%** on paid spins — a deliberate trade-off for the richer 5-reel feature set; wins are smaller but jackpots, harmony lines, and two independent free-spin sources keep the session exciting.
* **Love Frenzy** triggers roughly every **57 paid spins**; the **Treat Pick** bonus lands about once per **~180 spins**; the MEGA LOVE Jackpot is a true long-shot at ~once per **400,000 spins**, which is why it's progressive.

## 🎯 Active Paylines

10 paylines across the 5x3 grid (rows per reel, left → right):

1. **Middle Row** `[1,1,1,1,1]`
2. **Top Row** `[0,0,0,0,0]`
3. **Bottom Row** `[2,2,2,2,2]`
4. **V Smile** `[0,1,2,1,0]`
5. **^ Frown** `[2,1,0,1,2]`
6. **Zigzag A** `[0,1,0,1,0]`
7. **Zigzag B** `[2,1,2,1,2]`
8. **Step Down** `[0,0,1,2,2]`
9. **Step Up** `[2,2,1,0,0]`
10. **Center Wave** `[1,0,1,2,1]`

---

## 🚀 Getting Started

The project has zero dependencies and needs no build tools or package managers (`npm`, `webpack`, etc.).

### Option 1: Direct Browser Launch
1. Clone the repository:
   ```bash
   git clone https://github.com/jjoslin07/lucky-love-slots.git
   ```
2. Navigate into the project folder and double-click `bubu_dudu_lucky_love_slots.html` to open it in any modern web browser (keep the `css/` and `js/` folders next to it — they're loaded via plain relative paths, so no server is required).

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
* **Adjust Bet:** Use the `-` / `+` buttons or click the quick-bet pills (`10`, `25`, `50`, `100`, `500`).
* **Preview Paylines:** Hover over or click the numbered badges (`1`–`10`) on either side of the slot cabinet.
* **Pet Bubu & Dudu:** Click the mascot stage above the reels while idle to trigger a cute animation and floating heart particles.
* **Toggle Fast Spin:** Click the **⚡ Normal / Turbo ON** button in the top bar.
* **Mute/Unmute Audio:** Click the **🔊 SFX On / Muted** button in the top bar.

---

## 🛠️ Architecture & Tech Stack

### Project Layout

```
lucky-love-slots/
├── bubu_dudu_lucky_love_slots.html   # Markup + asset wiring (no inline logic)
├── css/
│   └── style.css                     # Custom styles, keyframes & mascot animations
├── js/
│   ├── svg-art.js                    # SVG artwork registry (all slot symbol vector art)
│   ├── mascot-renderer.js            # Mascot stage renderer (dynamic Bubu & Dudu poses)
│   ├── game-config.js                # GAME_CONFIG: weights, payouts, paylines, bonus rules
│   ├── audio-synthesizer.js          # Web Audio API sound synthesizer
│   ├── weighted-rng.js               # Weighted RNG (5x3 grid generation)
│   ├── payline-evaluator.js          # Left-to-right evaluator (wilds, jackpot, scatter)
│   └── slot-game.js                  # Main controller & UI manager + bootstrap
├── screenshots/
│   └── gameplay.png                  # Screenshot used in this README
└── README.md
```

The scripts are plain classic `<script>` tags loaded in dependency order (no ES modules), so the game works both from a local web server and by double-clicking the HTML file directly.

### Tech Stack

* **HTML5 & CSS3:** Custom keyframe animations, 3D tactile kawaii button styling, and responsive mobile/desktop scaling.
* **Tailwind CSS (CDN):** Utility-first layout and responsive grid alignment.
* **Vanilla JavaScript (ES6+):**
  * `SVG_ART` & `MascotRenderer`: Modular vector graphics dictionary and state-driven mascot pose generator.
  * `WeightedRNG`: Weighted probability engine generating the 5x3 outcome grid; governs symbol frequency and RTP balance.
  * `PaylineEvaluator`: Left-to-right matrix evaluator with wild substitution, Couple Harmony detection, scatter counting, and progressive-jackpot line detection.
  * `AudioSynthesizer`: Oscillator-based sound generator built on `window.AudioContext`.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Created for fun, learning, and cozy vibes!
