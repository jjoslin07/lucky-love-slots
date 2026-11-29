// ============================================================
// Mascot stage renderer (dynamic Bubu & Dudu poses)
// Part of Bubu & Dudu Lucky Love Slots (load order matters - see HTML)
// ============================================================

/********************************************************************
 * 2. MASCOT STAGE RENDERER (Dynamic Bubu & Dudu Poses)
 ********************************************************************/
const MascotRenderer = {
  getSVG(mood = 'idle') {
    const isWin = mood === 'win' || mood === 'jackpot' || mood === 'refill';
    const isSpin = mood === 'spinning';
    const isMiss = mood === 'miss';

    // Eyes based on mood (Bubu = panda, Dudu = brown bear)
    const bubuEyes = isWin
      ? `<path d="M42 45 Q46 40 50 45" fill="none" stroke="#3B2A1F" stroke-width="2.8" stroke-linecap="round"/>
         <path d="M58 45 Q62 40 66 45" fill="none" stroke="#3B2A1F" stroke-width="2.8" stroke-linecap="round"/>`
      : isMiss
      ? `<path d="M42 46 L49 44 M59 44 L66 46" stroke="#3B2A1F" stroke-width="2.6" stroke-linecap="round"/>
         <circle cx="46" cy="47" r="2.5" fill="#3B2A1F"/>
         <circle cx="62" cy="47" r="2.5" fill="#3B2A1F"/>
         <path d="M40 51 Q39 56 42 56" fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/>`
      : `<circle cx="45" cy="45" r="3.6" fill="#3B2A1F"/>
         <circle cx="63" cy="45" r="3.6" fill="#3B2A1F"/>`;

    const duduEyes = isWin
      ? `<path d="M114 45 Q118 40 122 45" fill="none" stroke="#3B2A1F" stroke-width="2.8" stroke-linecap="round"/>
         <path d="M130 45 Q134 40 138 45" fill="none" stroke="#3B2A1F" stroke-width="2.8" stroke-linecap="round"/>`
      : isMiss
      ? `<path d="M114 46 L120 48 M132 48 L138 46" stroke="#3B2A1F" stroke-width="2.6" stroke-linecap="round"/>
         <circle cx="118" cy="49" r="2.5" fill="#3B2A1F"/>
         <circle cx="134" cy="49" r="2.5" fill="#3B2A1F"/>`
      : `<circle cx="117" cy="45" r="3.6" fill="#3B2A1F"/>
         <circle cx="135" cy="45" r="3.6" fill="#3B2A1F"/>`;

    // ω cat mouths (no nose, just like the original art); tongue-out when happy
    const mouthBubu = isWin || isSpin
      ? `<path d="M50 54 Q54 52.5 58 54 Q58 61 54 62 Q50 61 50 54 Z" fill="#3B2A1F"/>
         <ellipse cx="54" cy="59" rx="2.6" ry="2" fill="#FF7B9C"/>`
      : isMiss
      ? `<path d="M50 58 Q54 55 58 58" fill="none" stroke="#3B2A1F" stroke-width="2.4" stroke-linecap="round"/>`
      : `<path d="M50 56 Q52 59 54 56 Q56 59 58 56" fill="none" stroke="#3B2A1F" stroke-width="2.2" stroke-linecap="round"/>`;

    const mouthDudu = isWin || isSpin
      ? `<path d="M122 54 Q126 52.5 130 54 Q130 61 126 62 Q122 61 122 54 Z" fill="#3B2A1F"/>
         <ellipse cx="126" cy="59" rx="2.6" ry="2" fill="#FF7B9C"/>`
      : isMiss
      ? `<path d="M122 58 Q126 55 130 58" fill="none" stroke="#3B2A1F" stroke-width="2.4" stroke-linecap="round"/>`
      : `<path d="M122 56 Q124 59 126 56 Q128 59 130 56" fill="none" stroke="#3B2A1F" stroke-width="2.2" stroke-linecap="round"/>`;

    const centerDecoration = isWin
      ? `<path d="M90 30 C82 22 76 12 82 6 C86 2 90 5 90 9 C90 5 94 2 98 6 C104 12 98 22 90 30 Z" fill="#FF5C8A" stroke="#5C3A21" stroke-width="2.5"/>`
      : isSpin
      ? `<text x="90" y="24" text-anchor="middle" font-size="18">✨</text>`
      : `<text x="90" y="25" text-anchor="middle" font-size="15">💕</text>`;

    return `
      <svg viewBox="0 0 180 95" class="w-full h-full overflow-visible">
        <!-- Soft Ground Shadow -->
        <ellipse cx="90" cy="86" rx="68" ry="6" fill="#5C3A21" opacity="0.12"/>

        <!-- BUBU (Left - Panda with dark ears & signature bow tie; smaller than Dudu, leans in like the memes) -->
        <g transform="${isWin ? 'translate(8, 0) rotate(4 54 60)' : 'rotate(2.5 54 60)'}">
          <g transform="translate(54 60) scale(0.9) translate(-54 -60)">
            <!-- Dark Round Ears -->
            <circle cx="33" cy="22" r="8" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2.8"/>
            <circle cx="75" cy="22" r="8" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2.8"/>
            <!-- Chubby White Body -->
            <ellipse cx="54" cy="72" rx="22" ry="16" fill="#FFFFFF" stroke="#5C3A21" stroke-width="2.8"/>
            <!-- Tiny Black Feet (panda feet are black, like the originals) -->
            <ellipse cx="47" cy="91" rx="5" ry="4" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2"/>
            <ellipse cx="61" cy="91" rx="5" ry="4" fill="#3B2A1F" stroke="#5C3A21" stroke-width="2"/>
            <!-- Wide Rounded Head (reference shape) -->
            <path d="M 54 23 C 37 23 26 33 26 46 C 26 61 39 69 54 69 C 69 69 82 61 82 46 C 82 33 71 23 54 23 Z" fill="#FFFFFF" stroke="#5C3A21" stroke-width="3"/>
            <!-- Signature Bow Tie on the chest, well below the chin -->
            <path d="M54 71 L44 66.5 L44 75.5 Z" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M54 71 L64 66.5 L64 75.5 Z" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="54" cy="71" r="3" fill="#3B2A1F" stroke="#5C3A21" stroke-width="1.8"/>
            <!-- Pink Blush -->
            <ellipse cx="36" cy="51" rx="5" ry="3" fill="#FFAFC0" opacity="0.9"/>
            <ellipse cx="72" cy="51" rx="5" ry="3" fill="#FFAFC0" opacity="0.9"/>
            ${bubuEyes}
            ${mouthBubu}
            <!-- Arms (inner paw reaches out to hold Dudu's paw) -->
            <ellipse cx="${isSpin || isWin ? '28' : '32'}" cy="${isSpin || isWin ? '58' : '68'}" rx="7" ry="4.5" fill="#FFFFFF" stroke="#5C3A21" stroke-width="2.5" transform="rotate(${isSpin || isWin ? '-35 28 58' : '15 32 68'})"/>
            <ellipse cx="84" cy="63" rx="7" ry="4.5" fill="#FFFFFF" stroke="#5C3A21" stroke-width="2.5" transform="rotate(-25 84 63)"/>
          </g>
        </g>

        <!-- DUDU (Right - Brown Bear with dark inner ears & orange-yellow blush; leans in toward Bubu like the memes) -->
        <g transform="${isWin ? 'translate(-8, 0) rotate(-4 126 60)' : 'rotate(-2.5 126 60)'}">
          <!-- Round Ears with Dark Inner Ears -->
          <circle cx="106" cy="21" r="8" fill="#C89B76" stroke="#5C3A21" stroke-width="2.8"/>
          <circle cx="106" cy="21" r="5" fill="#4A2E1F"/>
          <circle cx="146" cy="21" r="8" fill="#C89B76" stroke="#5C3A21" stroke-width="2.8"/>
          <circle cx="146" cy="21" r="5" fill="#4A2E1F"/>
          <!-- Chubby Caramel Body -->
          <ellipse cx="126" cy="72" rx="22" ry="16" fill="#C89B76" stroke="#5C3A21" stroke-width="2.8"/>
          <!-- Stubby Feet -->
          <ellipse cx="119" cy="88" rx="5" ry="4" fill="#C89B76" stroke="#5C3A21" stroke-width="2"/>
          <ellipse cx="133" cy="88" rx="5" ry="4" fill="#C89B76" stroke="#5C3A21" stroke-width="2"/>
          <!-- Rounded Caramel Head (reference shape) -->
          <path d="M 126 22 C 110 22 100 32 100 46 C 100 60 112 70 126 70 C 140 70 152 60 152 46 C 152 32 142 22 126 22 Z" fill="#C89B76" stroke="#5C3A21" stroke-width="3"/>
          <!-- Orange-Yellow Blush -->
          <ellipse cx="108" cy="51" rx="5" ry="3" fill="#F5BC55" opacity="0.95"/>
          <ellipse cx="144" cy="51" rx="5" ry="3" fill="#F5BC55" opacity="0.95"/>
          ${duduEyes}
          ${mouthDudu}
          <!-- Arms (inner paw reaches out to hold Bubu's paw) -->
          <ellipse cx="96" cy="63" rx="7" ry="4.5" fill="#C89B76" stroke="#5C3A21" stroke-width="2.5" transform="rotate(25 96 63)"/>
          <ellipse cx="${isSpin || isWin ? '152' : '148'}" cy="${isSpin || isWin ? '58' : '68'}" rx="7" ry="4.5" fill="#C89B76" stroke="#5C3A21" stroke-width="2.5" transform="rotate(${isSpin || isWin ? '35 152 58' : '-15 148 68'})"/>
        </g>

        <!-- Center Floating Heart / Sparkle -->
        ${centerDecoration}
      </svg>
    `;
  }
};
