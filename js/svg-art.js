// ============================================================
// SVG artwork registry (all slot symbol vector art)
// Part of Bubu & Dudu Lucky Love Slots (load order matters - see HTML)
// ============================================================

/********************************************************************
 * 1. SVG ARTWORK REGISTRY (Expressive Custom Vector Illustrations)
 ********************************************************************/
const SVG_ART = {
  // 1. Bubu & Dudu Hug (Jackpot / Wild Symbol)
  // Meme-accurate: Bubu is the panda (dark ears + bow tie), Dudu is the brown bear
  hug: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <!-- Soft heart backdrop -->
      <path d="M50 88 C20 68 8 44 18 27 C26 14 42 16 50 28 C58 16 74 14 82 27 C92 44 80 68 50 88 Z" fill="#FFDCE7" stroke="#F2A9C3" stroke-width="2"/>
      <!-- Floating heart above the hug -->
      <path d="M50 27 C45.5 21.5 42.5 17.5 45 14.5 C47 12.3 49.8 14 50 16 C50.2 14 53 12.3 55 14.5 C57.5 17.5 54.5 21.5 50 27 Z" fill="#FF6B93" stroke="#E85D82" stroke-width="1.4"/>
      <circle cx="40" cy="15" r="1.6" fill="#FFB6C9"/>
      <circle cx="60" cy="15" r="1.6" fill="#FFB6C9"/>
      <!-- DUDU (Right - Brown Bear, drawn first so Bubu leans in front) -->
      <g transform="rotate(-8 60 46)">
        <circle cx="49" cy="35" r="6" fill="#C89B76" stroke="#5C3A21" stroke-width="2"/>
        <circle cx="49" cy="35" r="3.8" fill="#4A2E1F"/>
        <circle cx="71" cy="35" r="6" fill="#C89B76" stroke="#5C3A21" stroke-width="2"/>
        <circle cx="71" cy="35" r="3.8" fill="#4A2E1F"/>
        <ellipse cx="60" cy="66" rx="12" ry="11" fill="#C89B76" stroke="#5C3A21" stroke-width="2.4"/>
        <path d="M 60 31 C 48 31 44 37 44 46 C 44 55 50 61 60 61 C 70 61 76 55 76 46 C 76 37 72 31 60 31 Z" fill="#C89B76" stroke="#5C3A21" stroke-width="2.4"/>
        <!-- Happy closed eyes -->
        <path d="M51.5 44 Q54 41 56.5 44" fill="none" stroke="#3B2A1F" stroke-width="2" stroke-linecap="round"/>
        <path d="M63.5 44 Q66 41 68.5 44" fill="none" stroke="#3B2A1F" stroke-width="2" stroke-linecap="round"/>
        <!-- Tongue-out happy mouth -->
        <path d="M56.5 49 Q60 47.5 63.5 49 Q63.5 55 60 56 Q56.5 55 56.5 49 Z" fill="#3B2A1F"/>
        <ellipse cx="60" cy="53.5" rx="2.2" ry="1.8" fill="#FF7B9C"/>
        <!-- Warm orange-yellow blush -->
        <ellipse cx="70" cy="50" rx="3.5" ry="2.4" fill="#F5BC55" opacity="0.95"/>
      </g>
      <!-- BUBU (Left - Panda with dark ears & bow tie, in front) -->
      <g transform="rotate(8 40 46)">
        <circle cx="29" cy="35" r="6" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2"/>
        <circle cx="51" cy="35" r="6" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2"/>
        <ellipse cx="40" cy="66" rx="12" ry="11" fill="#FFFFFF" stroke="#5C3A21" stroke-width="2.4"/>
        <path d="M 40 32 C 28 32 23.5 38 23.5 46 C 23.5 55 30 61 40 61 C 50 61 56.5 55 56.5 46 C 56.5 38 52 32 40 32 Z" fill="#FFFFFF" stroke="#5C3A21" stroke-width="2.4"/>
        <!-- Happy closed eyes -->
        <path d="M31.5 44 Q34 41 36.5 44" fill="none" stroke="#3B2A1F" stroke-width="2" stroke-linecap="round"/>
        <path d="M43.5 44 Q46 41 48.5 44" fill="none" stroke="#3B2A1F" stroke-width="2" stroke-linecap="round"/>
        <!-- Tongue-out happy mouth -->
        <path d="M36.5 49 Q40 47.5 43.5 49 Q43.5 55 40 56 Q36.5 55 36.5 49 Z" fill="#3B2A1F"/>
        <ellipse cx="40" cy="53.5" rx="2.2" ry="1.8" fill="#FF7B9C"/>
        <!-- Pink blush -->
        <ellipse cx="30" cy="50" rx="3.5" ry="2.4" fill="#FFAFC0" opacity="0.9"/>
        <!-- Signature bow tie under the chin -->
        <path d="M40 61 L33 57.5 L33 64.5 Z" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M40 61 L47 57.5 L47 64.5 Z" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="40" cy="61" r="2.3" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.4"/>
      </g>
      <!-- Hugging paws wrapped around each other -->
      <ellipse cx="47" cy="58" rx="5" ry="3.6" fill="#C89B76" stroke="#5C3A21" stroke-width="2" transform="rotate(-28 47 58)"/>
      <ellipse cx="53" cy="62" rx="5" ry="3.6" fill="#FFFFFF" stroke="#5C3A21" stroke-width="2" transform="rotate(24 53 62)"/>
      <!-- WILD Ribbon Badge -->
      <rect x="20" y="76" width="60" height="17" rx="8.5" fill="#FFD166" stroke="#5C3A21" stroke-width="3"/>
      <text x="50" y="88" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="11.5" fill="#5C3A21">WILD HUG</text>
    </svg>
  `,

  // 2. Bubu - The Panda: white face, dark round ears, pink blush & his signature bow tie
  bubu: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <circle cx="50" cy="52" r="40" fill="#FFF0F5" stroke="#FFD3E0" stroke-width="2"/>
      <!-- Dark Round Panda Ears -->
      <circle cx="24" cy="27" r="10" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2.6"/>
      <circle cx="76" cy="27" r="10" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2.6"/>
      <!-- Wide Rounded Head (reference shape: flat top, full cheeks) -->
      <path d="M 50 27 C 32 27 18 38 18 53 C 18 70 33 81 50 81 C 67 81 82 70 82 53 C 82 38 68 27 50 27 Z" fill="#FFFFFF" stroke="#5C3A21" stroke-width="3"/>
      <!-- Simple Dot Eyes -->
      <circle cx="38" cy="49" r="3.6" fill="#3B2A1F"/>
      <circle cx="62" cy="49" r="3.6" fill="#3B2A1F"/>
      <!-- Soft Pink Blush -->
      <ellipse cx="24" cy="59" rx="6" ry="4.2" fill="#FFAFC0" opacity="0.9"/>
      <ellipse cx="76" cy="59" rx="6" ry="4.2" fill="#FFAFC0" opacity="0.9"/>
      <!-- Little ω Mouth -->
      <path d="M45 56 Q47.5 59 50 56 Q52.5 59 55 56" fill="none" stroke="#3B2A1F" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Signature Bow Tie -->
      <path d="M50 87 L37 80.5 L37 93.5 Z" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M50 87 L63 80.5 L63 93.5 Z" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="50" cy="87" r="3.2" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.8"/>
    </svg>
  `,

  // 3. Dudu - The Brown Bear: light caramel fur, dark inner ears, warm orange-yellow blush
  dudu: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <circle cx="50" cy="52" r="40" fill="#FFF3E6" stroke="#F3D9B8" stroke-width="2"/>
      <!-- Round Ears with Dark Inner Ears -->
      <circle cx="25" cy="27" r="10" fill="#C89B76" stroke="#5C3A21" stroke-width="2.6"/>
      <circle cx="25" cy="27" r="6" fill="#4A2E1F"/>
      <circle cx="75" cy="27" r="10" fill="#C89B76" stroke="#5C3A21" stroke-width="2.6"/>
      <circle cx="75" cy="27" r="6" fill="#4A2E1F"/>
      <!-- Rounded Caramel Head (reference shape) -->
      <path d="M 50 27 C 32 27 19 38 19 55 C 19 72 33 84 50 84 C 67 84 81 72 81 55 C 81 38 68 27 50 27 Z" fill="#C89B76" stroke="#5C3A21" stroke-width="3"/>
      <!-- Simple Dot Eyes -->
      <circle cx="38" cy="51" r="3.6" fill="#3B2A1F"/>
      <circle cx="62" cy="51" r="3.6" fill="#3B2A1F"/>
      <!-- Warm Orange-Yellow Blush -->
      <ellipse cx="24" cy="60" rx="6" ry="4.2" fill="#F5BC55" opacity="0.95"/>
      <ellipse cx="76" cy="60" rx="6" ry="4.2" fill="#F5BC55" opacity="0.95"/>
      <!-- Little ω Mouth -->
      <path d="M45 58 Q47.5 61 50 58 Q52.5 61 55 58" fill="none" stroke="#3B2A1F" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,

  // 4. Boba Milk Tea
  boba: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <!-- Chunky Straw -->
      <rect x="44" y="10" width="12" height="28" rx="4" fill="#FF85A2" stroke="#5C3A21" stroke-width="3" transform="rotate(8 50 20)"/>
      <!-- Dome Lid -->
      <path d="M26 36 C26 20 74 20 74 36 Z" fill="#FFFDF9" stroke="#5C3A21" stroke-width="3.2"/>
      <!-- Cup Rim -->
      <rect x="22" y="34" width="56" height="7" rx="3.5" fill="#FFE4EC" stroke="#5C3A21" stroke-width="3"/>
      <!-- Cup Body -->
      <polygon points="26,41 74,41 67,86 33,86" fill="#F5D0A9" stroke="#5C3A21" stroke-width="3.2" stroke-linejoin="round"/>
      <!-- Milk Wave Top -->
      <path d="M27 49 Q38 54 50 49 T73 49 L74 41 L26 41 Z" fill="#FFF8EE"/>
      <!-- Cute Kawaii Face on Cup -->
      <circle cx="41" cy="60" r="3" fill="#5C3A21"/>
      <circle cx="59" cy="60" r="3" fill="#5C3A21"/>
      <path d="M47 62 Q50 65 53 62" fill="none" stroke="#5C3A21" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="35" cy="62" rx="3.5" ry="2" fill="#FF85A2"/>
      <ellipse cx="65" cy="62" rx="3.5" ry="2" fill="#FF85A2"/>
      <!-- Tapioca Pearls -->
      <circle cx="39" cy="77" r="4" fill="#5C3A21"/>
      <circle cx="48" cy="79" r="4" fill="#5C3A21"/>
      <circle cx="57" cy="77" r="4" fill="#5C3A21"/>
      <circle cx="44" cy="72" r="3.5" fill="#5C3A21"/>
      <circle cx="54" cy="72" r="3.5" fill="#5C3A21"/>
    </svg>
  `,

  // 5. Sweet Kawaii Peach
  peach: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <!-- Green Leaves -->
      <path d="M50 24 C36 12 22 20 34 32 C40 36 46 30 50 24 Z" fill="#6EE7B7" stroke="#5C3A21" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 24 C64 12 78 20 66 32 C60 36 54 30 50 24 Z" fill="#34D399" stroke="#5C3A21" stroke-width="3" stroke-linejoin="round"/>
      <!-- Plump Peach Body -->
      <path d="M50 28 C28 18 14 42 20 64 C26 82 44 86 50 88 C56 86 74 82 80 64 C86 42 72 18 50 28 Z" fill="#FF9EBB" stroke="#5C3A21" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Peach Cleft Highlight -->
      <path d="M50 28 C44 40 44 55 48 68" fill="none" stroke="#FF7096" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Cute Face -->
      <circle cx="38" cy="56" r="3.2" fill="#5C3A21"/>
      <circle cx="62" cy="56" r="3.2" fill="#5C3A21"/>
      <path d="M46 59 Q50 63 54 59" fill="none" stroke="#5C3A21" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="31" cy="60" rx="4" ry="2.2" fill="#FF5C8A"/>
      <ellipse cx="69" cy="60" rx="4" ry="2.2" fill="#FF5C8A"/>
    </svg>
  `,

  // 6. Strawberry Shortcake
  cake: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <!-- Cake Sponge Base -->
      <polygon points="18,48 82,48 82,82 18,82" fill="#FDE68A" stroke="#5C3A21" stroke-width="3.2" stroke-linejoin="round"/>
      <!-- Strawberry Jam Middle Layer -->
      <rect x="20" y="62" width="60" height="7" fill="#FF6B93"/>
      <!-- Fluffy White Frosting Top -->
      <path d="M16 48 L52 24 L84 48 Q76 56 68 48 Q60 56 50 48 Q40 56 32 48 Q24 56 16 48 Z" fill="#FFFFFF" stroke="#5C3A21" stroke-width="3.2" stroke-linejoin="round"/>
      <!-- Whipped Cream Dollop & Strawberry on Top -->
      <ellipse cx="52" cy="26" rx="9" ry="5" fill="#FFFFFF" stroke="#5C3A21" stroke-width="2.8"/>
      <path d="M44 23 C44 10 60 10 60 23 C60 27 52 30 52 30 C52 30 44 27 44 23 Z" fill="#FF4D79" stroke="#5C3A21" stroke-width="2.8"/>
      <!-- Cute Face on Sponge -->
      <circle cx="40" cy="73" r="2.8" fill="#5C3A21"/>
      <circle cx="60" cy="73" r="2.8" fill="#5C3A21"/>
      <path d="M47 75 Q50 78 53 75" fill="none" stroke="#5C3A21" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,

  // 7. Love Letter
  letter: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <!-- Envelope Body -->
      <rect x="14" y="26" width="72" height="50" rx="8" fill="#FFFDF9" stroke="#5C3A21" stroke-width="3.5"/>
      <!-- Bottom Envelope Fold Lines -->
      <path d="M16 74 L44 50 M84 74 L56 50" stroke="#E5C1CD" stroke-width="3" stroke-linecap="round"/>
      <!-- Top Flap -->
      <path d="M15 28 L50 56 L85 28 Z" fill="#FFE4EC" stroke="#5C3A21" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Heart Wax Seal -->
      <path d="M50 64 C40 56 35 46 40 39 C44 34 48 36 50 40 C52 36 56 34 60 39 C65 46 60 56 50 64 Z" fill="#FF5C8A" stroke="#5C3A21" stroke-width="3"/>
      <!-- Cute Sparkles -->
      <circle cx="26" cy="38" r="2.5" fill="#FFD166"/>
      <circle cx="74" cy="38" r="2.5" fill="#FFD166"/>
    </svg>
  `,

  // 8. Sweet Donut (Low Tier Treat)
  donut: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <!-- Dough Ring -->
      <circle cx="50" cy="54" r="33" fill="#E8A765" stroke="#5C3A21" stroke-width="3.5"/>
      <!-- Pink Frosting with Wavy Edge -->
      <path d="M19 50 C19 31 33 21 50 21 C67 21 81 31 81 50 C81 56 74 59 69 54 C65 50 60 50 56 54 C52 58 46 58 42 54 C38 50 33 50 29 54 C25 58 19 56 19 50 Z" fill="#FFB6C9" stroke="#5C3A21" stroke-width="3"/>
      <!-- Center Hole -->
      <circle cx="50" cy="54" r="9.5" fill="#FFF5E9" stroke="#5C3A21" stroke-width="3"/>
      <!-- Colorful Sprinkles -->
      <rect x="30" y="30" width="7" height="3" rx="1.5" fill="#FFD166" transform="rotate(-24 33.5 31.5)"/>
      <rect x="58" y="27" width="7" height="3" rx="1.5" fill="#6EE7B7" transform="rotate(18 61.5 28.5)"/>
      <rect x="44" y="38" width="7" height="3" rx="1.5" fill="#A78BFA" transform="rotate(-10 47.5 39.5)"/>
      <rect x="66" y="42" width="7" height="3" rx="1.5" fill="#FFFFFF" transform="rotate(30 69.5 43.5)"/>
      <!-- Kawaii Face on the Dough -->
      <circle cx="38" cy="70" r="2.6" fill="#5C3A21"/>
      <circle cx="62" cy="70" r="2.6" fill="#5C3A21"/>
      <path d="M47 73 Q50 76 53 73" fill="none" stroke="#5C3A21" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="31" cy="73" rx="3.2" ry="2" fill="#FF85A2"/>
      <ellipse cx="69" cy="73" rx="3.2" ry="2" fill="#FF85A2"/>
    </svg>
  `,

  // 9. Butter Cookie (Low Tier Treat)
  cookie: `
    <svg viewBox="0 0 100 100" class="symbol-svg drop-shadow-sm">
      <!-- Golden Cookie Body -->
      <circle cx="50" cy="54" r="33" fill="#E8B36A" stroke="#5C3A21" stroke-width="3.5"/>
      <!-- Chocolate Chips in the Corners -->
      <circle cx="30" cy="38" r="4" fill="#5C3A21"/>
      <circle cx="69" cy="34" r="3.5" fill="#5C3A21"/>
      <circle cx="73" cy="66" r="4" fill="#5C3A21"/>
      <circle cx="28" cy="68" r="3.5" fill="#5C3A21"/>
      <!-- Kawaii Face -->
      <circle cx="42" cy="50" r="3" fill="#5C3A21"/>
      <circle cx="58" cy="50" r="3" fill="#5C3A21"/>
      <path d="M46 57 Q50 61 54 57" fill="none" stroke="#5C3A21" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="34" cy="56" rx="3.5" ry="2.2" fill="#FF85A2"/>
      <ellipse cx="66" cy="56" rx="3.5" ry="2.2" fill="#FF85A2"/>
    </svg>
  `
};
