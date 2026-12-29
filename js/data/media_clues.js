// LAMMA (لمة) — Offline Visual Clue SVG Library (Zero text spoilers, crisp on all 4 themes)
window.LAMMA_VISUAL_CLUES = {
  // 1. Minecraft 3x3 Crafting Grid: Enchanting Table (Book + 2 Diamonds + 4 Obsidian)
  mc_enchanting: {
    caption: 'MINECRAFT 3×3 CRAFTING RECIPE',
    svg: `<svg viewBox="0 0 210 210" width="164" height="164" role="img" aria-label="Minecraft 3x3 crafting grid">
      <rect x="6" y="6" width="198" height="198" rx="16" fill="#C6C6C6" stroke="#555" stroke-width="4"/>
      <g fill="#8B8B8B" stroke="#5E5E5E" stroke-width="3">
        <rect x="18" y="18" width="54" height="54" rx="5"/><rect x="78" y="18" width="54" height="54" rx="5"/><rect x="138" y="18" width="54" height="54" rx="5"/>
        <rect x="18" y="78" width="54" height="54" rx="5"/><rect x="78" y="78" width="54" height="54" rx="5"/><rect x="138" y="78" width="54" height="54" rx="5"/>
        <rect x="18" y="138" width="54" height="54" rx="5"/><rect x="78" y="138" width="54" height="54" rx="5"/><rect x="138" y="138" width="54" height="54" rx="5"/>
      </g>
      <!-- Top-Center: Leather Book -->
      <g transform="translate(88,26)">
        <rect x="4" y="4" width="26" height="34" rx="3" fill="#7A4424" stroke="#3B1E0D" stroke-width="2.5"/>
        <rect x="9" y="8" width="18" height="26" rx="1.5" fill="#F2E6C9"/>
        <rect x="4" y="4" width="7" height="34" rx="2" fill="#5A2F16"/>
      </g>
      <!-- Mid-Left & Mid-Right: Diamonds -->
      <g fill="#4AEDD9" stroke="#147A74" stroke-width="2.5">
        <polygon points="45,87 60,101 45,122 30,101"/>
        <polygon points="165,87 180,101 165,122 150,101"/>
      </g>
      <!-- Mid-Center & Bottom Row: 4 Obsidian Blocks -->
      <g>
        <g transform="translate(85,85)"><rect width="40" height="40" rx="4" fill="#1C122B" stroke="#090512" stroke-width="2"/><rect x="7" y="7" width="9" height="9" fill="#462B6E"/><rect x="24" y="21" width="10" height="10" fill="#321D52"/><rect x="19" y="8" width="7" height="7" fill="#5B398F"/></g>
        <g transform="translate(25,145)"><rect width="40" height="40" rx="4" fill="#1C122B" stroke="#090512" stroke-width="2"/><rect x="6" y="10" width="10" height="8" fill="#462B6E"/><rect x="22" y="22" width="10" height="10" fill="#5B398F"/></g>
        <g transform="translate(85,145)"><rect width="40" height="40" rx="4" fill="#1C122B" stroke="#090512" stroke-width="2"/><rect x="10" y="6" width="9" height="9" fill="#5B398F"/><rect x="20" y="24" width="11" height="9" fill="#462B6E"/></g>
        <g transform="translate(145,145)"><rect width="40" height="40" rx="4" fill="#1C122B" stroke="#090512" stroke-width="2"/><rect x="8" y="8" width="10" height="10" fill="#462B6E"/><rect x="24" y="18" width="9" height="11" fill="#5B398F"/></g>
      </g>
    </svg>`
  },

  // 2. Minecraft 3x3 Crafting Grid: Beacon (5 Glass + Nether Star + 3 Obsidian)
  mc_beacon: {
    caption: 'MINECRAFT 3×3 CRAFTING RECIPE',
    svg: `<svg viewBox="0 0 210 210" width="164" height="164" role="img" aria-label="Minecraft beacon crafting grid">
      <rect x="6" y="6" width="198" height="198" rx="16" fill="#C6C6C6" stroke="#555" stroke-width="4"/>
      <g fill="#8B8B8B" stroke="#5E5E5E" stroke-width="3">
        <rect x="18" y="18" width="54" height="54" rx="5"/><rect x="78" y="18" width="54" height="54" rx="5"/><rect x="138" y="18" width="54" height="54" rx="5"/>
        <rect x="18" y="78" width="54" height="54" rx="5"/><rect x="78" y="78" width="54" height="54" rx="5"/><rect x="138" y="78" width="54" height="54" rx="5"/>
        <rect x="18" y="138" width="54" height="54" rx="5"/><rect x="78" y="138" width="54" height="54" rx="5"/><rect x="138" y="138" width="54" height="54" rx="5"/>
      </g>
      <!-- 5 Glass Blocks -->
      <g fill="#DDF5FA" fill-opacity="0.72" stroke="#8CC4D4" stroke-width="2.5">
        <rect x="25" y="25" width="40" height="40" rx="3"/><rect x="85" y="25" width="40" height="40" rx="3"/><rect x="145" y="25" width="40" height="40" rx="3"/>
        <rect x="25" y="85" width="40" height="40" rx="3"/><rect x="145" y="85" width="40" height="40" rx="3"/>
      </g>
      <!-- Center: Glowing 4-Point Nether Star -->
      <path d="M105,83 L111,98 L126,105 L111,112 L105,127 L99,112 L84,105 L99,98 Z" fill="#FFF7C2" stroke="#D9A81E" stroke-width="2.5"/>
      <!-- Bottom Row: 3 Obsidian -->
      <g fill="#1C122B" stroke="#090512" stroke-width="2">
        <rect x="25" y="145" width="40" height="40" rx="4"/><rect x="85" y="145" width="40" height="40" rx="4"/><rect x="145" y="145" width="40" height="40" rx="4"/>
      </g>
      <g fill="#5B398F">
        <rect x="33" y="153" width="9" height="9"/><rect x="97" y="160" width="10" height="10"/><rect x="155" y="154" width="10" height="9"/>
      </g>
    </svg>`
  },

  // 3. Flag: Seychelles (5 radiating diagonal rays)
  flag_seychelles: {
    caption: 'WORLD FLAG VISUAL CLUE',
    svg: `<svg viewBox="0 0 300 180" width="240" height="144" role="img" aria-label="Mystery national flag">
      <clipPath id="cl-sey"><rect x="4" y="4" width="292" height="172" rx="14"/></clipPath>
      <g clip-path="url(#cl-sey)">
        <rect x="0" y="0" width="300" height="180" fill="#003D88"/>
        <polygon points="0,180 100,0 200,0" fill="#FCD856"/>
        <polygon points="0,180 200,0 300,0 300,60" fill="#D62828"/>
        <polygon points="0,180 300,60 300,120" fill="#FFFFFF"/>
        <polygon points="0,180 300,120 300,180" fill="#007A3D"/>
      </g>
      <rect x="4" y="4" width="292" height="172" rx="14" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="3"/>
    </svg>`
  },

  // 4. Flag: Estonia (Blue / Black / White)
  flag_estonia: {
    caption: 'WORLD FLAG VISUAL CLUE',
    svg: `<svg viewBox="0 0 300 180" width="240" height="144" role="img" aria-label="Mystery national flag">
      <clipPath id="cl-est"><rect x="4" y="4" width="292" height="172" rx="14"/></clipPath>
      <g clip-path="url(#cl-est)">
        <rect x="0" y="0" width="300" height="60" fill="#0072CE"/>
        <rect x="0" y="60" width="300" height="60" fill="#111111"/>
        <rect x="0" y="120" width="300" height="60" fill="#FFFFFF"/>
      </g>
      <rect x="4" y="4" width="292" height="172" rx="14" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="3"/>
    </svg>`
  },

  // 5. Flag: Nepal (Unique Double-Pennant Shape)
  flag_nepal: {
    caption: 'UNIQUE NATIONAL FLAG SILHOUETTE',
    svg: `<svg viewBox="0 0 220 190" width="176" height="152" role="img" aria-label="Double-pennant flag">
      <polygon points="36,14 176,84 94,84 184,176 36,176" fill="#DC143C" stroke="#003893" stroke-width="10" stroke-linejoin="miter"/>
      <circle cx="74" cy="138" r="15" fill="#FFFFFF"/>
      <path d="M58,64 A16,16 0 0,0 90,64 A12,12 0 0,1 58,64 Z" fill="#FFFFFF"/>
    </svg>`
  },

  // 6. Formula 1 Circuit Silhouette: Suzuka (The Only Figure-8 Crossover Track!)
  f1_suzuka: {
    caption: 'FORMULA 1 CIRCUIT SILHOUETTE',
    svg: `<svg viewBox="0 0 320 175" width="260" height="142" role="img" aria-label="Formula 1 figure-8 track outline">
      <rect x="4" y="4" width="312" height="167" rx="16" fill="#161C28" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <path d="M276,66 L220,96 C206,104 196,92 184,84 L132,48 C108,30 62,32 42,56 C26,76 34,112 62,118 C92,124 114,104 134,88 L178,60 C196,48 220,56 238,44 C260,30 288,44 276,66 Z" fill="none" stroke="#DF4826" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Crossover Bridge Highlight -->
      <circle cx="156" cy="68" r="11" fill="none" stroke="#F5C35B" stroke-width="2.5" stroke-dasharray="4 3"/>
      <circle cx="232" cy="89" r="5" fill="#FFFFFF"/>
    </svg>`
  },

  // 7. Formula 1 Circuit Silhouette: Spa-Francorchamps
  f1_spa: {
    caption: 'FORMULA 1 CIRCUIT SILHOUETTE',
    svg: `<svg viewBox="0 0 320 175" width="260" height="142" role="img" aria-label="Formula 1 circuit outline">
      <rect x="4" y="4" width="312" height="167" rx="16" fill="#161C28" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <path d="M56,126 L76,92 C86,74 108,42 152,34 L228,32 C258,32 276,56 264,78 C252,98 224,96 206,106 C188,116 176,142 146,142 L94,138 C76,138 64,148 52,138 C46,133 50,130 56,126 Z" fill="none" stroke="#E59B14" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="76" cy="92" r="6" fill="#DF4826" stroke="#FFFFFF" stroke-width="2"/>
    </svg>`
  },

  // 8. Brand Logo Visual: Mitsubishi (3 Red Diamonds — zero text!)
  logo_mitsubishi: {
    caption: 'MYSTERY BRAND EMBLEM',
    svg: `<svg viewBox="0 0 220 180" width="180" height="148" role="img" aria-label="Three crimson diamonds logo">
      <rect x="6" y="6" width="208" height="168" rx="18" fill="#FFFFFF" stroke="rgba(0,0,0,0.12)" stroke-width="2.5"/>
      <g fill="#E60012">
        <polygon points="110,24 134,66 110,108 86,66"/>
        <polygon points="110,108 158,108 182,148 134,148"/>
        <polygon points="110,108 62,108 38,148 86,148"/>
      </g>
    </svg>`
  },

  // 9. Brand Logo Visual: Audi (4 Interlocking Rings — ask what the 4 rings represent!)
  logo_audi: {
    caption: 'AUTOMOTIVE EMBLEM VISUAL',
    svg: `<svg viewBox="0 0 300 130" width="245" height="106" role="img" aria-label="Four interlocking rings">
      <rect x="4" y="4" width="292" height="122" rx="16" fill="#181C24" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
      <g fill="none" stroke="#E8EDF4" stroke-width="7">
        <circle cx="78" cy="65" r="30"/><circle cx="126" cy="65" r="30"/><circle cx="174" cy="65" r="30"/><circle cx="222" cy="65" r="30"/>
      </g>
    </svg>`
  },

  // 10. Zelda Triforce Visual (Ask which virtue sits at each corner!)
  zelda_triforce: {
    caption: 'LEGEND OF ZELDA RELIC',
    svg: `<svg viewBox="0 0 220 185" width="176" height="148" role="img" aria-label="Three golden triangles">
      <rect x="6" y="6" width="208" height="173" rx="18" fill="#18202C"/>
      <g fill="#F4C430" stroke="#9C710A" stroke-width="3" stroke-linejoin="round">
        <polygon points="110,24 146,88 74,88"/>
        <polygon points="74,88 110,152 38,152"/>
        <polygon points="146,88 182,152 110,152"/>
      </g>
    </svg>`
  },

  // 11. Science Visual: Benzene Ring (C6H6 Aromatic Hexagon)
  science_benzene: {
    caption: 'CHEMISTRY MOLECULAR STRUCTURE',
    svg: `<svg viewBox="0 0 220 185" width="176" height="148" role="img" aria-label="Hexagonal aromatic chemical ring">
      <rect x="6" y="6" width="208" height="173" rx="18" fill="#FFFFFF" stroke="rgba(0,0,0,0.12)" stroke-width="2"/>
      <polygon points="110,28 164,59 164,123 110,154 56,123 56,59" fill="none" stroke="#2648C8" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="110" cy="91" r="35" fill="none" stroke="#2648C8" stroke-width="4.5" stroke-dasharray="10 7"/>
      <g fill="#1E1A16">
        <circle cx="110" cy="28" r="6"/><circle cx="164" cy="59" r="6"/><circle cx="164" cy="123" r="6"/>
        <circle cx="110" cy="154" r="6"/><circle cx="56" cy="123" r="6"/><circle cx="56" cy="59" r="6"/>
      </g>
    </svg>`
  },

  // 12. Space Visual: Saturn's Mysterious Hexagonal North-Pole Storm
  space_hexagon: {
    caption: 'PLANETARY STORM DIAGRAM',
    svg: `<svg viewBox="0 0 220 185" width="176" height="148" role="img" aria-label="Hexagonal polar storm on a gas giant">
      <rect x="6" y="6" width="208" height="173" rx="18" fill="#0F1524"/>
      <circle cx="110" cy="92" r="68" fill="#D9B77A" opacity="0.22"/>
      <circle cx="110" cy="92" r="56" fill="#C9A15E" opacity="0.35"/>
      <polygon points="110,44 152,68 152,116 110,140 68,116 68,68" fill="#E5B65C" fill-opacity="0.32" stroke="#F5C35B" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="110" cy="92" r="14" fill="#DF4826" opacity="0.85"/>
    </svg>`
  },

  // 13. TV Girl Iconic Split Aesthetic Card
  tvgirl_split: {
    caption: 'ALBUM ERA COLOR SIGNATURE',
    svg: `<svg viewBox="0 0 220 175" width="180" height="142" role="img" aria-label="Split neon blue and hot pink album palette">
      <clipPath id="cl-tvg"><rect x="6" y="6" width="208" height="163" rx="16"/></clipPath>
      <g clip-path="url(#cl-tvg)">
        <rect x="0" y="0" width="110" height="175" fill="#1877F2"/>
        <rect x="110" y="0" width="110" height="175" fill="#F0328C"/>
        <circle cx="88" cy="74" r="24" fill="#0B1933" opacity="0.85"/>
        <path d="M52,168 C52,126 112,120 118,168 Z" fill="#0B1933" opacity="0.85"/>
        <circle cx="136" cy="78" r="22" fill="#2A081A" opacity="0.85"/>
        <path d="M104,168 C110,124 166,124 172,168 Z" fill="#2A081A" opacity="0.85"/>
      </g>
      <rect x="6" y="6" width="208" height="163" rx="16" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="3"/>
    </svg>`
  },

  // 14. Tame Impala Currents-Inspired Optical Orb Visual
  tame_orb: {
    caption: 'PSYCHEDELIC ALBUM ART CLUE',
    svg: `<svg viewBox="0 0 240 175" width="196" height="142" role="img" aria-label="Metallic sphere disrupting flowing wave lines">
      <clipPath id="cl-tame"><rect x="6" y="6" width="228" height="163" rx="16"/></clipPath>
      <defs>
        <radialGradient id="tame-ball" cx="38%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="48%" stop-color="#B8C2CC"/>
          <stop offset="100%" stop-color="#2D3138"/>
        </radialGradient>
      </defs>
      <g clip-path="url(#cl-tame)">
        <rect x="0" y="0" width="240" height="175" fill="#1E1826"/>
        <g fill="none" stroke-width="4.5" opacity="0.85">
          <path d="M0,28 Q110,20 240,36" stroke="#8C4BE8"/>
          <path d="M0,48 Q108,24 240,56" stroke="#A65CF5"/>
          <path d="M0,72 Q90,34 240,80" stroke="#DF4826"/>
          <path d="M0,104 Q90,144 240,108" stroke="#E59B14"/>
          <path d="M0,130 Q108,154 240,132" stroke="#8C4BE8"/>
          <path d="M0,152 Q110,162 240,152" stroke="#6F40CF"/>
        </g>
        <circle cx="118" cy="88" r="34" fill="url(#tame-ball)" stroke="#111" stroke-width="2"/>
      </g>
      <rect x="6" y="6" width="228" height="163" rx="16" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2.5"/>
    </svg>`
  },

  // 15. Chess Mini-Board Visual (Knight Fork / L-Shape Puzzle)
  chess_knight: {
    caption: 'LOGIC & CHESS VISUAL',
    svg: `<svg viewBox="0 0 196 196" width="156" height="156" role="img" aria-label="4x4 chess board section">
      <rect x="6" y="6" width="184" height="184" rx="14" fill="#F0D9B5" stroke="#5A3E28" stroke-width="4"/>
      <g fill="#B58863">
        <rect x="52" y="10" width="46" height="46"/><rect x="144" y="10" width="42" height="46"/>
        <rect x="10" y="56" width="42" height="46"/><rect x="98" y="56" width="46" height="46"/>
        <rect x="52" y="102" width="46" height="46"/><rect x="144" y="102" width="42" height="46"/>
        <rect x="10" y="148" width="42" height="38"/><rect x="98" y="148" width="46" height="38"/>
      </g>
      <circle cx="75" cy="125" r="15" fill="#2648C8" stroke="#FFF" stroke-width="3"/>
      <path d="M75,110 L75,33 L121,33" fill="none" stroke="#DF4826" stroke-width="5" stroke-dasharray="6 5" stroke-linecap="round"/>
      <circle cx="121" cy="33" r="10" fill="#DF4826"/>
    </svg>`
  },

  // 16. Pokémon Master Ball Visual
  pokemon_ball: {
    caption: 'POKÉMON ITEM VISUAL',
    svg: `<svg viewBox="0 0 180 180" width="146" height="146" role="img" aria-label="Purple and pink Poké Ball">
      <circle cx="90" cy="90" r="72" fill="#FFFFFF" stroke="#1E1A16" stroke-width="6"/>
      <path d="M18,90 A72,72 0 0,1 162,90 Z" fill="#6F40CF" stroke="#1E1A16" stroke-width="6"/>
      <ellipse cx="52" cy="54" rx="18" ry="11" transform="rotate(-32 52 54)" fill="#E84E9A"/>
      <ellipse cx="128" cy="54" rx="18" ry="11" transform="rotate(32 128 54)" fill="#E84E9A"/>
      <rect x="18" y="83" width="144" height="14" fill="#1E1A16"/>
      <circle cx="90" cy="90" r="20" fill="#FFFFFF" stroke="#1E1A16" stroke-width="6"/>
      <circle cx="90" cy="90" r="9" fill="#E8EDF4" stroke="#1E1A16" stroke-width="3"/>
    </svg>`
  }
};
