// LAMMA (لمة) — Core Game Engine, Ceramic Orbital Board, i18n (EN/AR) & Feud Blitz Controller
(function () {
  'use strict';

  // ==================== CONSTANTS & DATA ====================
  const ALL_CATEGORIES = [
    ...(window.VOLT_CATEGORIES_GAMING || []),
    ...(window.VOLT_CATEGORIES_POP || []),
    ...(window.VOLT_CATEGORIES_KNOWLEDGE || [])
  ];
  const CORE_BLITZ_DECK = window.VOLT_CORE_BLITZ || [];

  const I18N = {
    en: {
      settings: 'Settings',
      howToPlay: 'How to Play',
      partyEdition: 'PARTY HOST SHOWDOWN',
      heroTagline: 'Gather the room! Draft 6 real-photo packs, conquer the 6-ring board & crack the 1,000-pt Feud Core.',
      playNow: 'PLAY NOW',
      quickMatch: 'QUICK MATCH',
      specPacks: '53 Photo Packs',
      specPerks: '3 Lifelines',
      specCore: '1,000-pt Feud Core',
      home: 'Home',
      draftTitle: 'DRAFT 6 PACKS',
      draftSubtitle: 'Set your teams below, then pick 3 packs each to build the Orbital Ring',
      randomFill: 'Random Fill',
      clear: 'Clear',
      team1Label: 'TEAM 1',
      team2Label: 'TEAM 2',
      launchArena: 'LAUNCH ARENA',
      filterAll: 'All (53)',
      filterGaming: 'Gaming (18)',
      filterMusic: 'Music & Songs (7)',
      filterPop: 'Pop Culture (12)',
      filterKnowledge: 'World & Knowledge (16)',
      searchPlaceholder: 'Search 53 packs (Guess the Song, CAS, TV Girl, Tame Impala, F1)...',
      swap: 'Swap',
      undo: 'Undo',
      theme: 'Theme',
      rules: 'Rules',
      end: 'End',
      sectorLockLbl: 'SECTOR LOCK',
      arcSurgeLbl: 'ARC SURGE',
      streakLbl: 'STREAK',
      newDraft: 'NEW DRAFT',
      quickRematch: 'QUICK REMATCH',
      titleScreen: 'TITLE SCREEN',
      perkCallTitle: 'Call a Friend',
      perkCallSub: '60s pause & call timer',
      perkShotTitle: 'Second Shot',
      perkShotSub: 'Two guesses on this node',
      perkDoubleTitle: 'Double Down (2x)',
      perkDoubleSub: '2x win / -50% base on miss',
      officialAnswer: 'OFFICIAL ANSWER',
      useSecondShot: '1st Miss — Use 2nd Shot (15s)',
      passForSteal: 'Pass for Steal (15s)',
      revealAnswer: 'REVEAL ANSWER',
      burnTile: 'No One (Burn Tile)',
      shortcutHint: 'KEYS: [SPACE] REVEAL · [T] PAUSE · [1] TEAM 1 · [2] TEAM 2 · [0] BURN',
      onAirCall: 'ON AIR · CALL A FRIEND',
      replayRing: 'Replay Ring',
      hangUp: 'Hang Up & Return',
      swapSurvey: 'Swap Survey',
      potTotal: 'POT TOTAL',
      controllingTeam: 'CONTROLLING TEAM',
      strikesHint: 'STRIKES (3 = STEAL)',
      check: 'CHECK',
      strike: 'STRIKE',
      revealAll: 'Reveal All',
      feudPlaceholder: 'Type spoken answer & press Enter (spoiler-free host check)',
      settingsTitle: 'GAME SETTINGS',
      languageLabel: 'Interface Language',
      paletteLabel: 'Studio Palette',
      themeCeramic: 'Kiln Ceramic',
      themeSunlit: 'Sunlit Clay',
      themeStudio: 'Analog Mist',
      themeAstrolabe: 'Astrolabe',
      clockLabel: 'Question Clock',
      off: 'Off',
      firstPickLabel: 'First Pick',
      team1Short: 'Team 1',
      team2Short: 'Team 2',
      coinFlip: 'Coin Flip',
      sfxLabel: 'Game Sound FX',
      on: 'On',
      muted: 'Muted',
      saveClose: 'SAVE & CLOSE',
      guideEyebrow: 'QUICK GAME GUIDE',
      rulesTitle: 'HOW TO PLAY LAMMA',
      step1Title: 'Draft 6 Categories & Pick a Ring',
      step1Desc: 'Each team picks 3 photo packs (6 total) to build the wheel. Answer out loud before the host reveals the answer. Closer to the center = harder & worth more!',
      outerEasy: 'Outer · Easy',
      midMed: 'Mid · Medium',
      innerHard: 'Inner · Hard',
      step2Title: 'Trigger Board Combos & Streaks',
      comboSectorTitle: 'Sector Lock',
      comboSectorDesc: 'Win all 3 rings in one category',
      comboArcTitle: 'Arc Surge',
      comboArcDesc: 'Win 3 side-by-side tiles in one ring',
      comboStreakTitle: 'Hot Streak',
      comboStreakDesc: 'Win back-to-back to multiply points',
      step3Title: 'Use Your 3 Lifelines (Once Per Team)',
      guideCallDesc: 'Pauses the clock for a 60-second phone or Discord call.',
      guideShotDesc: 'Get a second guess (+15s) if your first answer misses.',
      guideDoubleDesc: 'Doubles your payout on a hit — but costs 50% base value if you miss!',
      step4Title: 'Crack the 1,000-pt Core Blitz Finale',
      step4Desc: 'Once 6 tiles are cleared (or tap the Core twice for Host Early Launch), the center opens a Family Feud Top-5 survey! Flip answers to build the pot — 3 Strikes hands the rival team a steal!',
      letsPlay: "GOT IT — LET'S PLAY!",
      slotWord: 'Slot',
      sfxOn: 'SFX: ON',
      sfxOff: 'SFX: OFF',
      sfxShortOn: 'SFX',
      sfxShortOff: 'Muted',
      pause: 'Pause',
      resume: 'Resume',
      pickTurn: (name) => `${name}'S PICK`,
      nodesCleared: (n) => `${n} / 18 NODES CLEARED`,
      payout: (n) => `PAYOUT: ${n.toLocaleString()} PTS`,
      gotIt: 'GOT IT',
      stoleIt: 'STOLE IT',
      hiddenSlot: 'HIDDEN SURVEY ANSWER — CLICK TO FLIP',
      awardPot: (pot, name) => `AWARD POT (+${pot}) TO ${name}`,
      champions: 'LAMMA CHAMPIONS',
      tieSub: 'DEAD HEAT SHOWDOWN',
      tieTitle: "IT'S A TIE!",
      winsTitle: (name) => `${name} WIN!`,
      winnerStamp: '★ WINNER',
      statNodes: 'Nodes Won',
      statStreak: 'Best Streak',
      statSectors: 'Sectors Locked',
      statArcs: 'Arc Surges',
      statCore: 'Core Blitz',
      statPerks: 'Perks Used',
      coreBlitz: 'CORE BLITZ',
      coreCleared: 'CORE CLEARED',
      coreUnlock: (c, t) => `${c}/${t} TO UNLOCK`,
      coreFeudPts: 'FEUD · 1,000 PTS',
      callChip: 'CALL',
      shotChip: '2ND SHOT',
      doubleChip: '2X',
      allTilesDone: 'ALL 18 TILES CLEARED! Ready for the Finale?',
      playCoreBlitz: 'PLAY CORE BLITZ',
      finishNow: 'FINISH & SHOW WINNER',
      finishCoreNone: 'End Core (No Pot)'
    },
    ar: {
      settings: 'الإعدادات',
      howToPlay: 'كيف تلعب',
      partyEdition: 'نسخة الجلسات والتحدي',
      heroTagline: 'اجمع أصحابك! اختر ٦ تصنيفات بصور حقيقية، سيطر على حلبة الحلقات واكسر التحدي النهائي!',
      playNow: 'العب الآن',
      quickMatch: 'جولة سريعة',
      specPacks: '٥٣ تصنيفاً',
      specPerks: '٣ وسائل مساعدة',
      specCore: 'تحدي ١,٠٠٠ نقطة',
      home: 'الرئيسية',
      draftTitle: 'اختر ٦ تصنيفات',
      draftSubtitle: 'سمِّ الفريقين واختر ألوانهما، ثم يختار كل فريق ٣ تصنيفات لبناء الحلبة',
      randomFill: 'اختيار عشوائي',
      clear: 'مسح',
      team1Label: 'الفريق الأول',
      team2Label: 'الفريق الثاني',
      launchArena: 'ابدأ الحلبة',
      filterAll: 'الكل (53)',
      filterGaming: 'الألعاب (18)',
      filterMusic: 'الموسيقى والأغاني (7)',
      filterPop: 'الأفلام والترفيه (12)',
      filterKnowledge: 'العالم والمعرفة العامة (16)',
      searchPlaceholder: 'ابحث في ٥٣ تصنيفاً (Guess the Song, CAS, TV Girl, Tame Impala)...',
      swap: 'تبديل الدور',
      undo: 'تراجع',
      theme: 'الألوان',
      rules: 'القواعد',
      end: 'إنهاء',
      sectorLockLbl: 'قفل القطاع',
      arcSurgeLbl: 'موجة القوس',
      streakLbl: 'السلسلة',
      newDraft: 'تشكيلة جديدة',
      quickRematch: 'إعادة سريعة',
      titleScreen: 'الشاشة الرئيسية',
      perkCallTitle: 'اتصل بصديق',
      perkCallSub: 'إيقاف المؤقت ومكالمة ٦٠ ثانية',
      perkShotTitle: 'فرصة ثانية',
      perkShotSub: 'محاولتان للإجابة على هذا السؤال',
      perkDoubleTitle: 'دبلها (2x)',
      perkDoubleSub: 'ضعف النقاط أو خصم ٥٠٪ عند الخطأ',
      officialAnswer: 'الإجابة الرسمية',
      useSecondShot: 'خطأ أول — فعّل الفرصة الثانية (15ث)',
      passForSteal: 'تمرير للسرقة (15ث)',
      revealAnswer: 'اكشف الإجابة',
      burnTile: 'لا أحد (حرق الخانة)',
      shortcutHint: 'الاختصارات: [SPACE] كشف · [T] إيقاف · [1] الفريق ١ · [2] الفريق ٢ · [0] حرق',
      onAirCall: 'على الهواء · اتصل بصديق',
      replayRing: 'إعادة الرنين',
      hangUp: 'إنهاء المكالمة والعودة',
      swapSurvey: 'تبديل السؤال',
      potTotal: 'مجموع النقاط',
      controllingTeam: 'الفريق المسيطر',
      strikesHint: 'الأخطاء (٣ = سرقة)',
      check: 'تحقق',
      strike: 'خطأ',
      revealAll: 'كشف الكل',
      feudPlaceholder: 'اكتب الإجابة واضغط Enter للتحقق بدون حرق',
      settingsTitle: 'إعدادات اللعبة',
      languageLabel: 'لغة الواجهة',
      paletteLabel: 'ألوان الستوديو',
      themeCeramic: 'سيراميك',
      themeSunlit: 'شمس الصباح',
      themeStudio: 'ستوديو رمادي',
      themeAstrolabe: 'ليالي السمر',
      clockLabel: 'مؤقت السؤال',
      off: 'إيقاف',
      firstPickLabel: 'البداية لـ',
      team1Short: 'الفريق ١',
      team2Short: 'الفريق ٢',
      coinFlip: 'قرعة',
      sfxLabel: 'المؤثرات الصوتية',
      on: 'تشغيل',
      muted: 'صامت',
      saveClose: 'حفظ وإغلاق',
      guideEyebrow: 'دليل اللعب السريع',
      rulesTitle: 'كيف تلعب لمة',
      step1Title: 'اختر ٦ تصنيفات وابدأ من الحلقات',
      step1Desc: 'يختار كل فريق ٣ تصنيفات لتكوين الحلبة. يجيب الفريق بصوت عالٍ قبل كشف الإجابة. كلما اقتربت من المركز زادت الصعوبة والنقاط!',
      outerEasy: 'خارجية · سهل',
      midMed: 'وسطى · متوسط',
      innerHard: 'داخلية · صعب',
      step2Title: 'اكسب مكافآت اللوحة والسلاسل',
      comboSectorTitle: 'قفل القطاع',
      comboSectorDesc: 'اربح الحلقات الثلاث في تصنيف واحد',
      comboArcTitle: 'موجة القوس',
      comboArcDesc: 'اربح ٣ خانات متجاورة في نفس الحلقة',
      comboStreakTitle: 'سلسلة الانتصارات',
      comboStreakDesc: 'إجابات متتالية تضاعف نقاطك',
      step3Title: 'استخدم وسائل المساعدة الثلاث (مرة لكل فريق)',
      guideCallDesc: 'يوقف الوقت ويفتح مؤقت ٦٠ ثانية للاتصال بصديق.',
      guideShotDesc: 'يمنحك محاولة ثانية (+١٥ ثانية) إذا أخطأت في الأولى.',
      guideDoubleDesc: 'يضاعف نقاط السؤال عند الفوز — ويخصم ٥٠٪ عند الخطأ!',
      step4Title: 'تحدي القلب النهائي (١,٠٠٠ نقطة)',
      step4Desc: 'يفتح بعد ٦ خانات (أو بالنقر مرتين للتشغيل المبكر). اخمن أشهر ٥ إجابات على طريقة فاميلي فيود — ٣ أخطاء تمنح الخصم فرصة السرقة!',
      letsPlay: 'فهمت — يلا نلعب!',
      slotWord: 'خانة',
      sfxOn: 'الصوت: يعمل',
      sfxOff: 'الصوت: صامت',
      sfxShortOn: 'الصوت',
      sfxShortOff: 'صامت',
      pause: 'إيقاف',
      resume: 'استئناف',
      pickTurn: (name) => `دور ${name}`,
      nodesCleared: (n) => `${n} / 18 خانة مكتملة`,
      payout: (n) => `النقاط: ${n.toLocaleString()}`,
      gotIt: 'أصاب',
      stoleIt: 'سرقها',
      hiddenSlot: 'إجابة مخفية — اضغط للكشف',
      awardPot: (pot, name) => `منح (+${pot}) لـ ${name}`,
      champions: 'أبطال لمة',
      tieSub: 'مواجهة متعادلة',
      tieTitle: 'تعادل!',
      winsTitle: (name) => `فوز ${name}!`,
      winnerStamp: '★ الفائز',
      statNodes: 'الخانات',
      statStreak: 'أفضل سلسلة',
      statSectors: 'القطاعات',
      statArcs: 'الأقواس',
      statCore: 'التحدي النهائي',
      statPerks: 'المساعدات',
      coreBlitz: 'التحدي النهائي',
      coreCleared: 'اكتمل التحدي',
      coreUnlock: (c, t) => `${c}/${t} للفتح`,
      coreFeudPts: 'فاميلي فيود · ١٠٠٠',
      callChip: 'اتصال',
      shotChip: 'فرصة ٢',
      doubleChip: 'دبل ٢×'
    }
  };

  const STUDIO_THEMES = [
    {
      id: 'ceramic',
      key: 'themeCeramic',
      svg: {
        platter: '#EAE3D5',
        platterStroke: 'rgba(30,26,22,0.16)',
        ring0a: '#FFFFFF',
        ring0b: '#FAF5EC',
        ring1a: '#F8EEDB',
        ring1b: '#F2E3C6',
        ring2a: '#F6DFB0',
        ring2b: '#EECF8F',
        grout: 'rgba(30,26,22,0.18)',
        ink: '#1E1A16',
        muted: '#665E54',
        burned: '#DDD4C3',
        plaqueBg: '#FFFEFA',
        plaqueBorder: 'rgba(30,26,22,0.16)',
        coreLockedA: '#FFFEFA',
        coreLockedB: '#EFE6D5',
        coreReadyA: '#F9CF68',
        coreReadyB: '#E59B14',
        coreReadyInk: '#1E1A16',
        gold: '#E59B14',
        goldInk: '#1E1A16',
        trackBg: '#DDD3C0',
        shadow: 'rgba(38,30,20,0.14)'
      }
    },
    {
      id: 'sunlit',
      key: 'themeSunlit',
      svg: {
        platter: '#EAD7BA',
        platterStroke: 'rgba(36,26,19,0.16)',
        ring0a: '#FFFDF8',
        ring0b: '#FBF2E2',
        ring1a: '#F7E6C8',
        ring1b: '#F0D8B1',
        ring2a: '#F5D396',
        ring2b: '#EBC076',
        grout: 'rgba(36,26,19,0.18)',
        ink: '#241A13',
        muted: '#705A49',
        burned: '#DFCAAE',
        plaqueBg: '#FFFDF8',
        plaqueBorder: 'rgba(36,26,19,0.16)',
        coreLockedA: '#FFFDF8',
        coreLockedB: '#EFE0C6',
        coreReadyA: '#F7C65B',
        coreReadyB: '#DE900E',
        coreReadyInk: '#241A13',
        gold: '#DE900E',
        goldInk: '#241A13',
        trackBg: '#DFCAAE',
        shadow: 'rgba(64,38,16,0.16)'
      }
    },
    {
      id: 'studio',
      key: 'themeStudio',
      svg: {
        platter: '#D9E0EA',
        platterStroke: 'rgba(23,32,42,0.15)',
        ring0a: '#FFFFFF',
        ring0b: '#F4F7FB',
        ring1a: '#EBEFF6',
        ring1b: '#E1E7F1',
        ring2a: '#FCE6C2',
        ring2b: '#F6D39A',
        grout: 'rgba(23,32,42,0.16)',
        ink: '#17202A',
        muted: '#5A6778',
        burned: '#CDD5E0',
        plaqueBg: '#FFFFFF',
        plaqueBorder: 'rgba(23,32,42,0.16)',
        coreLockedA: '#FFFFFF',
        coreLockedB: '#E2E8F0',
        coreReadyA: '#F6C65C',
        coreReadyB: '#D99210',
        coreReadyInk: '#17202A',
        gold: '#D99210',
        goldInk: '#17202A',
        trackBg: '#C8D0DC',
        shadow: 'rgba(18,28,42,0.13)'
      }
    },
    {
      id: 'astrolabe',
      key: 'themeAstrolabe',
      svg: {
        platter: '#0D121D',
        platterStroke: 'rgba(245,240,230,0.18)',
        ring0a: '#222D44',
        ring0b: '#1B2437',
        ring1a: '#293652',
        ring1b: '#212C43',
        ring2a: '#354464',
        ring2b: '#2A3752',
        grout: 'rgba(245,240,230,0.18)',
        ink: '#F5F0E6',
        muted: '#9BA5B8',
        burned: '#141B29',
        plaqueBg: '#1D263A',
        plaqueBorder: 'rgba(245,240,230,0.20)',
        coreLockedA: '#232E46',
        coreLockedB: '#171E30',
        coreReadyA: '#FAD172',
        coreReadyB: '#DEA130',
        coreReadyInk: '#141926',
        gold: '#ECB448',
        goldInk: '#141926',
        trackBg: '#27334C',
        shadow: 'rgba(3,6,12,0.48)'
      }
    }
  ];

  const COLOR_PRESETS = [
    { name: 'COBALT', hex: '#2648C8', dark: '#193296', ink: '#FFFEFA' },
    { name: 'TERRACOTTA', hex: '#DF4826', dark: '#A93014', ink: '#FFFEFA' },
    { name: 'SAGE', hex: '#158865', dark: '#0E6349', ink: '#FFFEFA' },
    { name: 'OCHRE', hex: '#E59B14', dark: '#AC7006', ink: '#1E1A16' },
    { name: 'MULBERRY', hex: '#A82967', dark: '#7D1B4B', ink: '#FFFEFA' },
    { name: 'IRIS', hex: '#6F40CF', dark: '#512B9E', ink: '#FFFEFA' },
    { name: 'AEGEAN', hex: '#0D8291', dark: '#09606B', ink: '#FFFEFA' },
    { name: 'CRIMSON', hex: '#C62337', dark: '#941727', ink: '#FFFEFA' }
  ];

  const GROUP_COLORS = {
    gaming: '#2648C8',
    music: '#A82967',
    pop: '#DF4826',
    knowledge: '#158865'
  };

  const CATEGORY_GROUPS = [
    {
      id: 'gaming',
      color: '#2648C8',
      en: 'GAMING',
      ar: 'الألعاب',
      subEn: 'Video games, esports, classics & sandboxes',
      subAr: 'ألعاب الفيديو والرياضات الإلكترونية والكلاسيكيات'
    },
    {
      id: 'music',
      color: '#A82967',
      en: 'MUSIC & SONGS',
      ar: 'الموسيقى والأغاني',
      subEn: 'Guess the Song (limited audio!), Cigarettes After Sex, TV Girl, Tame Impala & more',
      subAr: 'خمّن الأغنية (مقطع صوتي محدود!)، سيغاريتس أفتر سيكس، تي في غيرل وتيم إمبالا'
    },
    {
      id: 'pop',
      color: '#DF4826',
      en: 'POP CULTURE & MEDIA',
      ar: 'الأفلام والأنمي والترفيه',
      subEn: 'Anime, movies, series, superheroes & internet culture',
      subAr: 'الأنمي والأفلام والمسلسلات والأبطال الخارقين'
    },
    {
      id: 'knowledge',
      color: '#158865',
      en: 'WORLD & GENERAL KNOWLEDGE',
      ar: 'المعرفة العامة والعالم',
      subEn: 'General knowledge, cars, F1, sports, logos, science & geography',
      subAr: 'المعلومات العامة والسيارات وفورمولا ١ والرياضة والشعارات'
    }
  ];

  const RING_TIERS = [
    { ring: 0, pts: 200, name: 'OUTER RING', arName: 'الحلقة الخارجية', arcBonus: 300, rIn: 248, rOut: 312 },
    { ring: 1, pts: 400, name: 'MID RING', arName: 'الحلقة الوسطى', arcBonus: 500, rIn: 176, rOut: 240 },
    { ring: 2, pts: 600, name: 'INNER RING', arName: 'الحلقة الداخلية', arcBonus: 700, rIn: 104, rOut: 168 }
  ];
  const SECTOR_LOCK_BONUS = 400;
  const CORE_UNLOCK_THRESHOLD = 6;

  // Persistence
  const STORAGE_KEY = 'lamma_seen_qs_v1';
  const THEME_KEY = 'lamma_theme_v1';
  const LANG_KEY = 'lamma_lang_v1';

  let seenQuestions = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) seenQuestions = new Set(saved);
  } catch (_) {}

  let initialTheme = 'ceramic';
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (STUDIO_THEMES.some((t) => t.id === savedTheme)) initialTheme = savedTheme;
  } catch (_) {}

  let initialLang = 'en';
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'en' || savedLang === 'ar') initialLang = savedLang;
  } catch (_) {}

  function markSeenQuestion(key) {
    seenQuestions.add(key);
    try {
      const arr = Array.from(seenQuestions).slice(-400);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (_) {}
  }

  // ==================== STATE ====================
  const state = {
    screen: 'lobby',
    theme: initialTheme,
    lang: initialLang,
    settings: { timerSec: 30, starter: '0', sfx: true },
    draft: {
      teamPicks: [[], []],
      filter: 'all',
      search: ''
    },
    teams: [
      {
        name: 'TEAM ONE',
        color: COLOR_PRESETS[0],
        score: 0,
        streak: 0,
        bestStreak: 0,
        tilesWon: 0,
        sectorsLocked: 0,
        arcsCompleted: 0,
        corePts: 0,
        perks: { call: true, shot: true, double: true }
      },
      {
        name: 'TEAM TWO',
        color: COLOR_PRESETS[1],
        score: 0,
        streak: 0,
        bestStreak: 0,
        tilesWon: 0,
        sectorsLocked: 0,
        arcsCompleted: 0,
        corePts: 0,
        perks: { call: true, shot: true, double: true }
      }
    ],
    turn: 0,
    sectors: [],
    board: [],
    awardedBonuses: {},
    coreDone: false,
    coreWinner: null,
    lastTicker: 'Select any ring node to begin!',
    history: []
  };

  const displayedScores = [0, 0];
  let qModal = null;
  let qTimerId = null;
  let snippetRafId = null;
  let callTimerId = null;
  let coreModal = null;
  let confettiRafId = null;

  // Persistent Draft DOM cache (prevents tearing down 53 images & white-flashing on every pick!)
  let draftGridBuilt = false;
  const draftCardMap = new Map();
  const draftSectionMap = new Map();
  let draftEmptyEl = null;

  // ==================== HELPERS & I18N ====================
  const $ = (id) => document.getElementById(id);
  const tr = () => I18N[state.lang] || I18N.en;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stopConfetti() {
    if (confettiRafId) {
      cancelAnimationFrame(confettiRafId);
      confettiRafId = null;
    }
    const canvas = $('confetti-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function applyLanguage(lang, playSound = false) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, state.lang);
    } catch (_) {}

    const dict = tr();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    const searchEl = $('draft-search');
    if (searchEl) searchEl.placeholder = dict.searchPlaceholder;
    const feudInput = $('feud-guess-input');
    if (feudInput) feudInput.placeholder = dict.feudPlaceholder;

    // Sync Language segmented control
    const langSeg = $('lang-setting');
    if (langSeg) {
      langSeg.querySelectorAll('.seg-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.val === state.lang);
      });
    }

    // Sync theme pill text & SFX buttons
    const activeTheme = getActiveThemeObj();
    document.querySelectorAll('[data-theme-label]').forEach((el) => {
      el.textContent = dict[activeTheme.key] || activeTheme.id;
    });
    updateSfxButtons();

    if (state.screen === 'draft') renderDraft();
    if (state.screen === 'arena' && state.board.length) renderArena();
    if (qModal) updateQuestionModalUI();
    if (coreModal) renderCoreBlitz();

    if (playSound) {
      window.VoltAudio.toggle(state.lang === 'en');
    }
  }

  function getActiveThemeObj() {
    return STUDIO_THEMES.find((t) => t.id === state.theme) || STUDIO_THEMES[0];
  }

  function applyTheme(themeId, playSound = false) {
    const found = STUDIO_THEMES.find((t) => t.id === themeId) || STUDIO_THEMES[0];
    state.theme = found.id;
    document.documentElement.dataset.theme = found.id;
    try {
      localStorage.setItem(THEME_KEY, found.id);
    } catch (_) {}

    const label = tr()[found.key] || found.id;
    document.querySelectorAll('[data-theme-label]').forEach((el) => {
      el.textContent = label;
    });
    document.querySelectorAll('.theme-tile').forEach((tile) => {
      tile.classList.toggle('active', tile.dataset.themeChoice === found.id);
    });

    if (playSound) {
      window.VoltAudio.themeSwitch();
    }
    if (state.screen === 'arena' && state.board.length) {
      renderOrbitalSVG(countClearedNodes());
    }
  }

  function cycleTheme() {
    const idx = STUDIO_THEMES.findIndex((t) => t.id === state.theme);
    const next = STUDIO_THEMES[(idx + 1) % STUDIO_THEMES.length];
    applyTheme(next.id, true);
    showToast(`${tr().paletteLabel}: ${tr()[next.key]}`);
  }

  function getVoltageMultiplier(streak) {
    if (streak >= 2) return 1.5;
    if (streak === 1) return 1.25;
    return 1.0;
  }

  function showToast(msg) {
    const el = $('bonus-toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function hideToast() {
    clearTimeout(showToast._tid);
    $('bonus-toast').classList.remove('show');
  }

  function switchScreen(name) {
    if (name !== 'victory') stopConfetti();
    state.screen = name;
    ['lobby', 'draft', 'arena', 'victory'].forEach((s) => {
      const el = $('screen-' + s);
      const isTarget = s === name;
      el.classList.toggle('hidden', !isTarget);
      if (isTarget) {
        el.classList.remove('screen-enter');
        void el.offsetWidth;
        el.classList.add('screen-enter');
      }
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncTeamCssVars() {
    document.documentElement.style.setProperty('--t1', state.teams[0].color.hex);
    document.documentElement.style.setProperty('--t1-dark', state.teams[0].color.dark);
    document.documentElement.style.setProperty('--t1-ink', state.teams[0].color.ink);

    document.documentElement.style.setProperty('--t2', state.teams[1].color.hex);
    document.documentElement.style.setProperty('--t2-dark', state.teams[1].color.dark);
    document.documentElement.style.setProperty('--t2-ink', state.teams[1].color.ink);
  }

  function animateScoreDisplay(teamIdx, targetVal) {
    const el = $('hud-score-' + teamIdx);
    const startVal = displayedScores[teamIdx];
    if (startVal === targetVal) {
      el.textContent = targetVal.toLocaleString();
      return;
    }

    el.classList.remove('score-bump');
    void el.offsetWidth;
    el.classList.add('score-bump');

    const startTime = performance.now();
    const duration = 380;
    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = Math.round(startVal + (targetVal - startVal) * eased);
      displayedScores[teamIdx] = cur;
      el.textContent = cur.toLocaleString();
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        displayedScores[teamIdx] = targetVal;
        el.textContent = targetVal.toLocaleString();
      }
    }
    requestAnimationFrame(step);
  }

  function spawnScorePopup(teamIdx, delta) {
    if (!delta) return;
    const anchor = $('score-pop-' + teamIdx);
    if (!anchor) return;
    const pill = document.createElement('div');
    pill.className = 'score-float' + (delta < 0 ? ' neg' : '');
    pill.textContent = (delta > 0 ? '+' : '') + delta.toLocaleString();
    anchor.appendChild(pill);
    setTimeout(() => pill.remove(), 1150);
  }

  // Hover audio intentionally disabled per user preference (click & gameplay SFX only)

  // ==================== 1. LOBBY, SETTINGS & TEAM SWATCHES ====================
  function initTeamSwatches() {
    [0, 1].forEach((idx) => {
      const wrap = $('swatches-' + idx);
      wrap.innerHTML = '';
      COLOR_PRESETS.forEach((preset) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch' + (state.teams[idx].color.name === preset.name ? ' active' : '');
        btn.style.background = preset.hex;
        btn.title = preset.name;
        btn.setAttribute('aria-label', `Team ${idx + 1} color ${preset.name}`);
        btn.addEventListener('click', () => {
          window.VoltAudio.toggle(idx === 0);
          state.teams[idx].color = preset;
          syncTeamCssVars();
          $('setup-card-' + idx).style.setProperty('--team-accent', preset.hex);
          $('setup-badge-' + idx).textContent = preset.name;
          updateSwatchesActive();
          renderDraft();
        });
        wrap.appendChild(btn);
      });

      const input = $('input-team-' + idx);
      input.addEventListener('input', () => {
        readTeamNames();
        updateDraftHeadersOnly();
      });
    });
  }

  function updateSwatchesActive() {
    [0, 1].forEach((idx) => {
      const btns = $('swatches-' + idx).querySelectorAll('.swatch');
      btns.forEach((b, i) => {
        b.classList.toggle('active', COLOR_PRESETS[i].name === state.teams[idx].color.name);
      });
    });
  }

  function readTeamNames() {
    const n0 = $('input-team-0').value.trim();
    const n1 = $('input-team-1').value.trim();
    state.teams[0].name = (n0 || 'TEAM 1').toUpperCase();
    state.teams[1].name = (n1 || 'TEAM 2').toUpperCase();
    syncTeamCssVars();
  }

  function updateSfxButtons() {
    const on = state.settings.sfx;
    const dict = tr();
    $('btn-sfx-toggle').textContent = on ? dict.sfxOn : dict.sfxOff;
    const lobbySfx = $('btn-lobby-sfx');
    if (lobbySfx) {
      lobbySfx.classList.toggle('sfx-muted', !on);
      const txt = lobbySfx.querySelector('.sfx-pill-text');
      if (txt) txt.textContent = on ? dict.sfxShortOn : dict.sfxShortOff;
    }
    const sfxSeg = $('sfx-setting');
    if (sfxSeg) {
      sfxSeg.querySelectorAll('.seg-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.val === (on ? '1' : '0'));
      });
    }
  }

  function initLobbyAndModals() {
    initTeamSwatches();

    $('btn-lobby-theme').addEventListener('click', cycleTheme);
    $('btn-draft-theme').addEventListener('click', cycleTheme);
    $('btn-arena-theme').addEventListener('click', cycleTheme);

    $('theme-picker-grid').querySelectorAll('.theme-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        applyTheme(tile.dataset.themeChoice, true);
      });
    });

    $('btn-lobby-sfx').addEventListener('click', () => {
      state.settings.sfx = !state.settings.sfx;
      window.VoltAudio.setEnabled(state.settings.sfx);
      updateSfxButtons();
      if (state.settings.sfx) window.VoltAudio.toggle(true);
    });

    // Language toggle inside Settings
    bindSegControl('lang-setting', (val) => {
      applyLanguage(val, true);
    });

    bindSegControl('timer-setting', (val) => {
      state.settings.timerSec = Number(val);
    });
    bindSegControl('starter-setting', (val) => {
      state.settings.starter = val;
    });
    bindSegControl('sfx-setting', (val) => {
      state.settings.sfx = val === '1';
      window.VoltAudio.setEnabled(state.settings.sfx);
      updateSfxButtons();
    });

    $('btn-to-draft').addEventListener('click', () => {
      window.VoltAudio.screenTransition();
      readTeamNames();
      renderDraft();
      switchScreen('draft');
    });

    $('btn-quick-start').addEventListener('click', () => {
      window.VoltAudio.openNode();
      readTeamNames();
      autoFillDraft(true);
      startMatchFromDraft();
    });

    $('btn-lobby-rules').addEventListener('click', () => {
      hideToast();
      window.VoltAudio.modalOpen();
      $('modal-rules').classList.remove('hidden');
    });

    $('btn-lobby-settings').addEventListener('click', () => {
      hideToast();
      window.VoltAudio.modalOpen();
      $('modal-settings').classList.remove('hidden');
    });

    $('btn-arena-settings').addEventListener('click', () => {
      hideToast();
      window.VoltAudio.modalOpen();
      $('modal-settings').classList.remove('hidden');
    });

    $('btn-settings-close').addEventListener('click', () => {
      window.VoltAudio.modalClose();
      $('modal-settings').classList.add('hidden');
    });

    $('btn-settings-done').addEventListener('click', () => {
      window.VoltAudio.modalClose();
      $('modal-settings').classList.add('hidden');
    });

    ['modal-settings', 'modal-rules'].forEach((id) => {
      $(id).addEventListener('click', (e) => {
        if (e.target === $(id)) {
          window.VoltAudio.modalClose();
          $(id).classList.add('hidden');
        }
      });
    });
  }

  function bindSegControl(id, onChange) {
    const group = $(id);
    group.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.VoltAudio.toggle(true);
        group.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        onChange(btn.dataset.val);
      });
    });
  }

  // ==================== 2. CATEGORY DRAFT ====================
  function initDraft() {
    $('btn-draft-back').addEventListener('click', () => {
      window.VoltAudio.screenTransition();
      switchScreen('lobby');
    });

    $('btn-draft-clear').addEventListener('click', () => {
      window.VoltAudio.draftRemove();
      state.draft.teamPicks = [[], []];
      renderDraft();
    });

    $('btn-draft-random').addEventListener('click', () => {
      window.VoltAudio.draftPick(false);
      autoFillDraft(false);
      renderDraft();
    });

    $('btn-launch-arena').addEventListener('click', () => {
      window.VoltAudio.openNode();
      readTeamNames();
      startMatchFromDraft();
    });

    $('draft-filters').querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        window.VoltAudio.toggle(true);
        $('draft-filters').querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        state.draft.filter = tab.dataset.group;
        renderDraftGrid();
      });
    });

    $('draft-search').addEventListener('input', (e) => {
      state.draft.search = e.target.value.trim().toLowerCase();
      renderDraftGrid();
    });
  }

  function autoFillDraft(resetFirst) {
    if (resetFirst) state.draft.teamPicks = [[], []];
    const picked = new Set([...state.draft.teamPicks[0], ...state.draft.teamPicks[1]]);
    const pool = ALL_CATEGORIES.filter((c) => !picked.has(c.id));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    let idx = 0;
    while (state.draft.teamPicks[0].length < 3 && idx < pool.length) {
      state.draft.teamPicks[0].push(pool[idx++].id);
    }
    while (state.draft.teamPicks[1].length < 3 && idx < pool.length) {
      state.draft.teamPicks[1].push(pool[idx++].id);
    }
  }

  function updateDraftHeadersOnly() {
    $('draft-t0-head').textContent = `${state.teams[0].name} (${state.draft.teamPicks[0].length}/3)`;
    $('draft-t0-head').style.color = state.teams[0].color.hex;
    $('draft-t1-head').textContent = `${state.teams[1].name} (${state.draft.teamPicks[1].length}/3)`;
    $('draft-t1-head').style.color = state.teams[1].color.hex;
  }

  function getGroupBadgeLabel(group) {
    if (group === 'gaming') return 'GAMING';
    if (group === 'music') return 'MUSIC & SONGS';
    if (group === 'pop') return 'POP CULTURE';
    return 'KNOWLEDGE';
  }

  function renderDraftSlotsOnly() {
    updateDraftHeadersOnly();
    const slotLabel = tr().slotWord;

    [0, 1].forEach((teamIdx) => {
      const container = $(`draft-t${teamIdx}-slots`);
      container.innerHTML = '';
      for (let slot = 0; slot < 3; slot++) {
        const catId = state.draft.teamPicks[teamIdx][slot];
        const cat = ALL_CATEGORIES.find((c) => c.id === catId);
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'slot-pill' + (cat ? ' filled' : '');
        if (cat) {
          pill.style.background = state.teams[teamIdx].color.hex;
          pill.style.color = state.teams[teamIdx].color.ink;
          pill.innerHTML = `<span>${escapeHtml(cat.name)}</span><span style="opacity:0.78;margin-inline-start:4px;">&times;</span>`;
          pill.title = 'Click to remove';
          pill.addEventListener('click', () => {
            window.VoltAudio.draftRemove();
            state.draft.teamPicks[teamIdx].splice(slot, 1);
            syncDraftSelectionInPlace();
          });
        } else {
          pill.textContent = `${slotLabel} ${slot + 1}`;
          pill.disabled = true;
        }
        container.appendChild(pill);
      }
    });

    const ready = state.draft.teamPicks[0].length === 3 && state.draft.teamPicks[1].length === 3;
    $('btn-launch-arena').disabled = !ready;
  }

  function syncCardBadge(cat) {
    const entry = draftCardMap.get(cat.id);
    if (!entry) return;
    const { card, badgeSlot } = entry;
    const in0 = state.draft.teamPicks[0].includes(cat.id);
    const in1 = state.draft.teamPicks[1].includes(cat.id);

    card.classList.toggle('picked-0', in0);
    card.classList.toggle('picked-1', in1);

    const newHtml = in0
      ? `<span class="cat-badge picked-stamp" style="background:var(--t1);color:var(--t1-ink);">${escapeHtml(state.teams[0].name)}</span>`
      : in1
      ? `<span class="cat-badge picked-stamp" style="background:var(--t2);color:var(--t2-ink);">${escapeHtml(state.teams[1].name)}</span>`
      : `<span class="cat-badge">${getGroupBadgeLabel(cat.group)}</span>`;

    if (badgeSlot.innerHTML !== newHtml) {
      badgeSlot.innerHTML = newHtml;
    }
  }

  function syncDraftSelectionInPlace() {
    renderDraftSlotsOnly();
    ALL_CATEGORIES.forEach(syncCardBadge);
  }

  function ensureDraftGridBuilt() {
    if (draftGridBuilt) return;
    const grid = $('cat-grid');
    grid.innerHTML = '';
    draftCardMap.clear();
    draftSectionMap.clear();

    CATEGORY_GROUPS.forEach((grp) => {
      const items = ALL_CATEGORIES.filter((c) => c.group === grp.id);
      if (!items.length) return;

      const secHead = document.createElement('div');
      secHead.className = 'cat-section-head';
      secHead.style.setProperty('--sec-color', grp.color);
      secHead.innerHTML = `
        <div class="cat-section-title-wrap">
          <span class="cat-section-dot" aria-hidden="true"></span>
          <div>
            <div class="cat-section-title"></div>
            <div class="cat-section-sub"></div>
          </div>
        </div>
        <span class="cat-section-count"></span>
      `;
      grid.appendChild(secHead);
      draftSectionMap.set(grp.id, {
        el: secHead,
        titleEl: secHead.querySelector('.cat-section-title'),
        subEl: secHead.querySelector('.cat-section-sub'),
        countEl: secHead.querySelector('.cat-section-count')
      });

      items.forEach((cat) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'cat-card';
        card.dataset.catId = cat.id;

        card.innerHTML = `
          <div class="cat-group-bar group-${cat.group}"></div>
          <div class="cat-thumb-wrap">
            <img class="cat-thumb" src="${getCategoryImgSrc(cat.id)}" alt="${escapeHtml(cat.name)}" decoding="async" />
            <div class="cat-thumb-scrim"></div>
            <div class="cat-card-top"></div>
          </div>
          <div class="cat-body" dir="ltr">
            <div class="cat-name">${escapeHtml(cat.name)}</div>
            <div class="cat-tagline">${escapeHtml(cat.tagline)}</div>
          </div>
        `;

        const badgeSlot = card.querySelector('.cat-card-top');
        card.addEventListener('click', () => {
          const in0 = state.draft.teamPicks[0].includes(cat.id);
          const in1 = state.draft.teamPicks[1].includes(cat.id);
          if (in0) {
            window.VoltAudio.draftRemove();
            state.draft.teamPicks[0] = state.draft.teamPicks[0].filter((id) => id !== cat.id);
          } else if (in1) {
            window.VoltAudio.draftRemove();
            state.draft.teamPicks[1] = state.draft.teamPicks[1].filter((id) => id !== cat.id);
          } else {
            const target =
              state.draft.teamPicks[0].length <= state.draft.teamPicks[1].length
                ? state.draft.teamPicks[0].length < 3
                  ? 0
                  : -1
                : state.draft.teamPicks[1].length < 3
                ? 1
                : -1;
            if (target === -1) {
              window.VoltAudio.wrong();
              showToast(state.lang === 'ar' ? 'اكتملت الخانات الست! اضغط ابدأ الحلبة.' : 'All 6 slots filled! Click Launch Arena or remove a pack.');
              return;
            }
            window.VoltAudio.draftPick(target === 1);
            state.draft.teamPicks[target].push(cat.id);
          }
          // Subtle tactile pop on ONLY the clicked card (zero grid rebuild, zero white flash!)
          card.classList.remove('pick-pop');
          void card.offsetWidth;
          card.classList.add('pick-pop');
          syncDraftSelectionInPlace();
        });

        grid.appendChild(card);
        draftCardMap.set(cat.id, { card, badgeSlot, cat });
      });
    });

    draftEmptyEl = document.createElement('div');
    draftEmptyEl.className = 'hidden';
    draftEmptyEl.style.cssText = 'grid-column:1/-1; text-align:center; padding:36px; color:var(--ink-muted); font-weight:700;';
    grid.appendChild(draftEmptyEl);

    draftGridBuilt = true;
  }

  function renderDraft() {
    ensureDraftGridBuilt();
    syncDraftSelectionInPlace();
    renderDraftGrid();
  }

  function getCategoryImgSrc(catId) {
    if (window.VOLT_CATEGORY_IMAGES && window.VOLT_CATEGORY_IMAGES[catId]) {
      return window.VOLT_CATEGORY_IMAGES[catId];
    }
    return `assets/categories/${catId}.jpg`;
  }

  function matchesCategoryQuery(cat, q) {
    if (!q) return true;
    if (cat.name.toLowerCase().includes(q) || cat.tagline.toLowerCase().includes(q) || cat.id.toLowerCase().includes(q)) {
      return true;
    }
    const qs = cat.questions || {};
    return Object.values(qs).some((arr) =>
      Array.isArray(arr) &&
      arr.some((item) => (item.q || '').toLowerCase().includes(q) || (item.a || '').toLowerCase().includes(q))
    );
  }

  function renderDraftGrid() {
    ensureDraftGridBuilt();
    const q = state.draft.search;
    let totalVisible = 0;

    CATEGORY_GROUPS.forEach((grp) => {
      const sec = draftSectionMap.get(grp.id);
      if (!sec) return;
      const groupAllowed = state.draft.filter === 'all' || state.draft.filter === grp.id;
      let groupVisibleCount = 0;

      ALL_CATEGORIES.forEach((cat) => {
        if (cat.group !== grp.id) return;
        const entry = draftCardMap.get(cat.id);
        if (!entry) return;
        const show = groupAllowed && matchesCategoryQuery(cat, q);
        entry.card.classList.toggle('hidden', !show);
        if (show) {
          groupVisibleCount++;
          totalVisible++;
        }
      });

      sec.el.classList.toggle('hidden', groupVisibleCount === 0);
      if (groupVisibleCount > 0) {
        sec.titleEl.textContent = state.lang === 'ar' ? grp.ar : grp.en;
        sec.subEl.textContent = state.lang === 'ar' ? grp.subAr : grp.subEn;
        sec.countEl.textContent =
          state.lang === 'ar' ? `${groupVisibleCount} تصنيفات` : `${groupVisibleCount} PACKS`;
      }
    });

    if (draftEmptyEl) {
      draftEmptyEl.classList.toggle('hidden', totalVisible > 0);
      if (totalVisible === 0) {
        draftEmptyEl.textContent = `No categories match "${q}".`;
      }
    }
  }

  // ==================== 3. MATCH INITIALIZATION ====================
  function pickQuestionForTier(cat, tierPts) {
    const list = cat.questions[tierPts] || [];
    if (!list.length) return { q: 'Sample question', a: 'Sample answer', note: '' };
    const unseen = list.filter((item, idx) => !seenQuestions.has(`${cat.id}_${tierPts}_${idx}`));
    const chosenPool = unseen.length ? unseen : list;
    const picked = chosenPool[Math.floor(Math.random() * chosenPool.length)];
    const origIdx = list.indexOf(picked);
    markSeenQuestion(`${cat.id}_${tierPts}_${origIdx}`);
    return picked;
  }

  function startMatchFromDraft() {
    const ids = [];
    for (let i = 0; i < 3; i++) {
      if (state.draft.teamPicks[0][i]) ids.push(state.draft.teamPicks[0][i]);
      if (state.draft.teamPicks[1][i]) ids.push(state.draft.teamPicks[1][i]);
    }
    state.sectors = ids.map((id) => ALL_CATEGORIES.find((c) => c.id === id));

    state.teams.forEach((t, idx) => {
      t.score = 0;
      displayedScores[idx] = 0;
      t.streak = 0;
      t.bestStreak = 0;
      t.tilesWon = 0;
      t.sectorsLocked = 0;
      t.arcsCompleted = 0;
      t.corePts = 0;
      t.perks = { call: true, shot: true, double: true };
    });

    if (state.settings.starter === 'random') {
      state.turn = Math.random() < 0.5 ? 0 : 1;
    } else {
      state.turn = Number(state.settings.starter);
    }

    state.board = state.sectors.map((cat) =>
      RING_TIERS.map((tier) => ({
        owner: null,
        pts: tier.pts,
        question: pickQuestionForTier(cat, tier.pts)
      }))
    );

    state.awardedBonuses = {};
    state.coreDone = false;
    state.coreWinner = null;
    state.history = [];
    state.lastTicker =
      state.lang === 'ar'
        ? `${state.teams[state.turn].name} يفتتح الحلبة! اختر أي خانة للبدء.`
        : `${state.teams[state.turn].name} opens the board! Select any ring node.`;

    syncTeamCssVars();
    renderArena();
    switchScreen('arena');
  }

  // ==================== 4. ORBITAL BOARD ENGINE & GAMEY CERAMIC SVG ====================
  function pushUndoSnapshot() {
    const snap = JSON.stringify({
      teams: state.teams,
      turn: state.turn,
      board: state.board,
      awardedBonuses: state.awardedBonuses,
      coreDone: state.coreDone,
      coreWinner: state.coreWinner,
      lastTicker: state.lastTicker
    });
    state.history.push(snap);
    if (state.history.length > 25) state.history.shift();
  }

  function undoLastMove() {
    if (!state.history.length) return;
    window.VoltAudio.undo();
    const snap = JSON.parse(state.history.pop());
    state.teams = snap.teams;
    state.turn = snap.turn;
    state.board = snap.board;
    state.awardedBonuses = snap.awardedBonuses;
    state.coreDone = snap.coreDone;
    state.coreWinner = snap.coreWinner;
    state.lastTicker = state.lang === 'ar' ? 'تم التراجع عن آخر حركة.' : 'Reverted last move.';
    renderArena();
  }

  function countClearedNodes() {
    let count = 0;
    for (let s = 0; s < 6; s++) {
      for (let r = 0; r < 3; r++) {
        if (state.board[s][r].owner !== null) count++;
      }
    }
    return count;
  }

  function polarToXY(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function annularSectorPath(cx, cy, rIn, rOut, startDeg, endDeg) {
    const [x1, y1] = polarToXY(cx, cy, rOut, startDeg);
    const [x2, y2] = polarToXY(cx, cy, rOut, endDeg);
    const [x3, y3] = polarToXY(cx, cy, rIn, endDeg);
    const [x4, y4] = polarToXY(cx, cy, rIn, startDeg);
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    return [
      `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
      `A ${rOut} ${rOut} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
      `A ${rIn} ${rIn} 0 ${largeArc} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
      'Z'
    ].join(' ');
  }

  function renderArena() {
    const dict = tr();
    [0, 1].forEach((idx) => {
      const t = state.teams[idx];
      const hud = $('hud-' + idx);
      hud.style.setProperty('--hud-color', t.color.hex);
      hud.style.setProperty('--hud-dark', t.color.dark);
      hud.style.setProperty('--hud-ink', t.color.ink);
      hud.classList.toggle('active-turn', state.turn === idx);

      $('hud-name-' + idx).textContent = t.name;
      animateScoreDisplay(idx, t.score);

      const mult = getVoltageMultiplier(t.streak);
      const voltEl = $('hud-volt-' + idx);
      voltEl.className = 'voltage-badge' + (mult >= 1.5 ? ' overdrive' : mult > 1 ? ' hot' : '');
      voltEl.textContent = mult >= 1.5 ? '1.5x MAX' : mult > 1 ? '1.25x HOT' : '1.0x';

      const perksEl = $('hud-perks-' + idx);
      perksEl.innerHTML = `
        <span class="perk-chip ${t.perks.call ? '' : 'used'}">${dict.callChip}</span>
        <span class="perk-chip ${t.perks.shot ? '' : 'used'}">${dict.shotChip}</span>
        <span class="perk-chip ${t.perks.double ? '' : 'used'}">${dict.doubleChip}</span>
      `;
    });

    const cleared = countClearedNodes();
    $('turn-dot').style.background = state.teams[state.turn].color.hex;
    $('turn-text').textContent = dict.pickTurn(state.teams[state.turn].name);
    $('board-progress').textContent = dict.nodesCleared(cleared);
    $('btn-undo').disabled = state.history.length === 0;
    $('arena-ticker').textContent = state.lastTicker;

    const finaleBar = $('arena-finale-bar');
    if (finaleBar) {
      finaleBar.classList.toggle('hidden', !(cleared === 18 && !state.coreDone));
    }

    renderOrbitalSVG(cleared);
  }

  function getTeamMonogram(name, fallbackIdx) {
    const clean = String(name || '').trim().toUpperCase().replace(/[^A-Z0-9\u0600-\u06FF\s]/g, '');
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).slice(0, 2);
    }
    if (parts.length === 1 && parts[0].length >= 2) {
      return parts[0].slice(0, 2);
    }
    return `T${fallbackIdx + 1}`;
  }

  function renderOrbitalSVG(cleared) {
    const svg = $('orbital-svg');
    const pal = getActiveThemeObj().svg;
    const dict = tr();
    const cx = 380;
    const cy = 380;

    const t0Hex = state.teams[0].color.hex;
    const t0Dark = state.teams[0].color.dark;
    const t0Ink = state.teams[0].color.ink;
    const t0Mono = getTeamMonogram(state.teams[0].name, 0);

    const t1Hex = state.teams[1].color.hex;
    const t1Dark = state.teams[1].color.dark;
    const t1Ink = state.teams[1].color.ink;
    const t1Mono = getTeamMonogram(state.teams[1].name, 1);

    const fontDisplay = state.lang === 'ar' ? "'Tajawal', 'Lilita One', sans-serif" : "'Lilita One', 'Fredoka', sans-serif";
    const fontNum = "'Lilita One', 'Fredoka', sans-serif";

    // Zero SVG Gaussian blur filters (<feDropShadow>) -> instant <1ms render with ZERO buffering/lag!
    const defs = `
      <defs>
        <linearGradient id="lamma-orb-t0" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${t0Hex}" />
          <stop offset="100%" stop-color="${t0Dark}" />
        </linearGradient>
        <linearGradient id="lamma-orb-t1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${t1Hex}" />
          <stop offset="100%" stop-color="${t1Dark}" />
        </linearGradient>
        <linearGradient id="lamma-orb-open-0" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${pal.ring0a}" />
          <stop offset="100%" stop-color="${pal.ring0b}" />
        </linearGradient>
        <linearGradient id="lamma-orb-open-1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${pal.ring1a}" />
          <stop offset="100%" stop-color="${pal.ring1b}" />
        </linearGradient>
        <linearGradient id="lamma-orb-open-2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${pal.ring2a}" />
          <stop offset="100%" stop-color="${pal.ring2b}" />
        </linearGradient>
        <radialGradient id="lamma-orb-core-ready" cx="45%" cy="38%" r="65%">
          <stop offset="0%" stop-color="${pal.coreReadyA}" />
          <stop offset="100%" stop-color="${pal.coreReadyB}" />
        </radialGradient>
        <radialGradient id="lamma-orb-core-locked" cx="45%" cy="38%" r="68%">
          <stop offset="0%" stop-color="${pal.coreLockedA}" />
          <stop offset="100%" stop-color="${pal.coreLockedB}" />
        </radialGradient>
      </defs>
    `;

    // Fast vector ceramic base rim (no expensive blur filter)
    let markup =
      defs +
      `
      <circle cx="${cx}" cy="${cy + 9}" r="333" fill="${pal.shadow}" />
      <circle cx="${cx}" cy="${cy}" r="332" fill="${pal.platter}" stroke="${pal.platterStroke}" stroke-width="2.5" />
      <circle cx="${cx}" cy="${cy}" r="321" fill="none" stroke="${pal.grout}" stroke-width="1.2" stroke-dasharray="5 7" />
      <circle cx="${cx}" cy="${cy}" r="98" fill="${pal.platter}" stroke="${pal.grout}" stroke-width="1.8" />
    `;

    for (let s = 0; s < 6; s++) {
      const cat = state.sectors[s];
      const baseStart = -120 + s * 60;
      const baseEnd = baseStart + 60;
      const midDeg = baseStart + 30;
      const lockedBy0 = !!state.awardedBonuses[`sector_0_${s}`];
      const lockedBy1 = !!state.awardedBonuses[`sector_1_${s}`];
      const sectorLocked = lockedBy0 || lockedBy1;

      if (sectorLocked) {
        const haloPath = annularSectorPath(cx, cy, 315, 327, baseStart + 2, baseEnd - 2);
        markup += `<path d="${haloPath}" fill="${pal.gold}" opacity="0.95" />`;
      }

      for (let r = 0; r < 3; r++) {
        const tier = RING_TIERS[r];
        const cell = state.board[s][r];
        const gap = r === 2 ? 3.2 : r === 1 ? 2.4 : 1.9;
        const path = annularSectorPath(cx, cy, tier.rIn, tier.rOut, baseStart + gap, baseEnd - gap);

        const rMid = (tier.rIn + tier.rOut) / 2;
        const [tx, ty] = polarToXY(cx, cy, rMid, midDeg);

        if (cell.owner === 0 || cell.owner === 1) {
          const isT0 = cell.owner === 0;
          const fill = isT0 ? 'url(#lamma-orb-t0)' : 'url(#lamma-orb-t1)';
          const inkC = isT0 ? t0Ink : t1Ink;
          const mono = isT0 ? t0Mono : t1Mono;
          const badgeR = r === 2 ? 17.5 : 19.5;
          const monoSize = r === 2 ? 13 : 14.5;
          const crownStar =
            r === 2
              ? `<circle cx="${(tx + badgeR * 0.72).toFixed(1)}" cy="${(ty - badgeR * 0.72).toFixed(1)}" r="4.5" fill="${pal.gold}" stroke="${inkC}" stroke-width="1.2" />`
              : '';

          markup += `
            <g class="orbit-node claimed" data-sector="${s}" data-ring="${r}">
              <path d="${path}" fill="${fill}" stroke="rgba(255,255,255,0.42)" stroke-width="2" stroke-linejoin="round" />
              <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${badgeR}" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" />
              <text x="${tx.toFixed(1)}" y="${(ty + 5).toFixed(1)}" text-anchor="middle" fill="${inkC}" font-family="${fontNum}" font-size="${monoSize}" letter-spacing="0.03em" class="orbit-pts-text">${escapeHtml(mono)}</text>
              ${crownStar}
            </g>
          `;
        } else if (cell.owner === 'burned') {
          markup += `
            <g class="orbit-node burned" data-sector="${s}" data-ring="${r}">
              <path d="${path}" fill="${pal.burned}" stroke="${pal.grout}" stroke-width="1.5" stroke-linejoin="round" />
              <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="13" fill="none" stroke="${pal.muted}" stroke-width="2" opacity="0.55" />
              <line x1="${(tx - 8).toFixed(1)}" y1="${(ty - 8).toFixed(1)}" x2="${(tx + 8).toFixed(1)}" y2="${(ty + 8).toFixed(1)}" stroke="${pal.muted}" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />
            </g>
          `;
        } else {
          const fontSize = r === 0 ? 26 : r === 1 ? 24.5 : 22.5;
          markup += `
            <g class="orbit-node open" data-sector="${s}" data-ring="${r}">
              <path d="${path}" fill="url(#lamma-orb-open-${r})" stroke="${pal.grout}" stroke-width="1.8" stroke-linejoin="round" />
              <text x="${tx.toFixed(1)}" y="${(ty + 8.5).toFixed(1)}" text-anchor="middle" fill="${pal.ink}" font-family="${fontNum}" font-size="${fontSize}" font-weight="400" class="orbit-pts-text">${tier.pts}</text>
            </g>
          `;
        }
      }

      const isVertical = s === 0 || s === 3;
      const rad = (midDeg * Math.PI) / 180;
      const lx = isVertical ? cx : cx + Math.cos(rad) * 444;
      const ly = isVertical ? cy + Math.sin(rad) * 368 : cy + Math.sin(rad) * 358;
      const shortName = cat.name.length > 18 ? cat.name.slice(0, 17) + '…' : cat.name;
      const badgeW = Math.max(156, shortName.length * 10.2 + 54);
      const groupDotColor = GROUP_COLORS[cat.group] || '#2648C8';
      const plaqueFill = sectorLocked ? pal.gold : pal.plaqueBg;
      const plaqueText = sectorLocked ? pal.goldInk : pal.ink;

      markup += `
        <g style="pointer-events:none;">
          <rect x="${(lx - badgeW / 2).toFixed(1)}" y="${(ly - 16).toFixed(1)}" width="${badgeW.toFixed(1)}" height="40" rx="20" fill="${pal.shadow}" />
          <rect x="${(lx - badgeW / 2).toFixed(1)}" y="${(ly - 20).toFixed(1)}" width="${badgeW.toFixed(1)}" height="40" rx="20" fill="${plaqueFill}" stroke="${sectorLocked ? pal.gold : pal.plaqueBorder}" stroke-width="1.8" />
          <circle cx="${(lx - badgeW / 2 + 17).toFixed(1)}" cy="${ly.toFixed(1)}" r="4.8" fill="${sectorLocked ? pal.goldInk : groupDotColor}" />
          <text x="${(lx + 9).toFixed(1)}" y="${(ly + 5.5).toFixed(1)}" text-anchor="middle" fill="${plaqueText}" font-family="'Lilita One', 'Fredoka', sans-serif" font-size="14" letter-spacing="0.03em">${escapeHtml(shortName.toUpperCase())}</text>
          ${
            sectorLocked
              ? `
            <rect x="${(lx - 78).toFixed(1)}" y="${(ly - 44).toFixed(1)}" width="156" height="21" rx="10.5" fill="${pal.ink}" />
            <text x="${lx.toFixed(1)}" y="${(ly - 29.5).toFixed(1)}" text-anchor="middle" fill="${pal.gold}" font-family="'Lilita One', 'Fredoka', sans-serif" font-size="11" letter-spacing="0.05em">★ SECTOR LOCK +400</text>
          `
              : ''
          }
        </g>
      `;
    }

    // Arc Surge Golden Ribbons
    Object.keys(state.awardedBonuses).forEach((key) => {
      if (!key.startsWith('arc_')) return;
      const parts = key.split('_');
      const rIdx = Number(parts[2]);
      const sectorsList = state.awardedBonuses[key];
      if (!Array.isArray(sectorsList) || sectorsList.length < 3) return;
      const rMid = (RING_TIERS[rIdx].rIn + RING_TIERS[rIdx].rOut) / 2;
      const a0 = -120 + sectorsList[0] * 60 + 30;
      const a2 = a0 + 120;
      const [sx, sy] = polarToXY(cx, cy, rMid, a0);
      const [ex, ey] = polarToXY(cx, cy, rMid, a2);
      const arcD = `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${rMid} ${rMid} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      markup += `
        <path d="${arcD}" fill="none" stroke="${pal.plaqueBg}" stroke-width="11" stroke-linecap="round" stroke-dasharray="14 10" style="pointer-events:none;" opacity="0.92" />
        <path d="${arcD}" fill="none" stroke="${pal.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 10" style="pointer-events:none;" />
      `;
    });

    // Center CORE BLITZ Medallion
    const coreUnlocked = cleared >= CORE_UNLOCK_THRESHOLD;
    const progressRatio = Math.min(1, cleared / CORE_UNLOCK_THRESHOLD);

    let coreFill = 'url(#lamma-orb-core-locked)';
    let coreStroke = pal.plaqueBorder;
    let coreLine1 = dict.coreBlitz;
    let coreLine2 = dict.coreUnlock(cleared, CORE_UNLOCK_THRESHOLD);
    let coreTextColor = pal.ink;
    let coreCls = 'core-hub locked';

    if (state.coreDone) {
      coreFill = state.coreWinner === 0 ? 'url(#lamma-orb-t0)' : state.coreWinner === 1 ? 'url(#lamma-orb-t1)' : pal.burned;
      coreStroke = 'rgba(255,255,255,0.3)';
      coreLine1 = dict.coreCleared;
      coreLine2 = state.coreWinner !== null ? state.teams[state.coreWinner].name.slice(0, 12) : 'COMPLETE';
      coreTextColor = state.coreWinner === 0 ? t0Ink : state.coreWinner === 1 ? t1Ink : pal.ink;
      coreCls = 'core-hub';
    } else if (coreUnlocked) {
      coreFill = 'url(#lamma-orb-core-ready)';
      coreStroke = pal.gold;
      coreLine1 = dict.coreBlitz;
      coreLine2 = dict.coreFeudPts;
      coreTextColor = pal.coreReadyInk;
      coreCls = 'core-hub ready';
    }

    const auraRing =
      !state.coreDone && coreUnlocked
        ? `<circle cx="${cx}" cy="${cy}" r="94" fill="none" stroke="${pal.gold}" stroke-width="5.5" class="core-aura" />`
        : '';

    const ringCirc = (2 * Math.PI * 78).toFixed(1);
    const ringOffset = (2 * Math.PI * 78 * (1 - progressRatio)).toFixed(1);

    markup += `
      ${auraRing}
      <g id="core-hub-btn" class="${coreCls}">
        <circle cx="${cx}" cy="${cy + 4}" r="86" fill="${pal.shadow}" />
        <circle class="core-face" cx="${cx}" cy="${cy}" r="86" fill="${coreFill}" stroke="${coreStroke}" stroke-width="2.5" />
        ${!state.coreDone && !coreUnlocked ? `<circle cx="${cx}" cy="${cy}" r="78" fill="none" stroke="${pal.trackBg}" stroke-width="6" />` : ''}
        ${!state.coreDone && !coreUnlocked && cleared > 0 ? `<circle cx="${cx}" cy="${cy}" r="78" fill="none" stroke="${pal.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringOffset}" transform="rotate(-90 ${cx} ${cy})" />` : ''}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="${coreTextColor}" font-family="${fontDisplay}" font-size="${state.lang === 'ar' ? 16 : 20}" letter-spacing="0.03em">${escapeHtml(coreLine1)}</text>
        <text x="${cx}" y="${cy + 19}" text-anchor="middle" fill="${coreTextColor}" font-family="'Fredoka', 'Tajawal', sans-serif" font-size="12" font-weight="700" opacity="0.88">${escapeHtml(coreLine2)}</text>
      </g>
    `;

    svg.innerHTML = markup;

    svg.querySelectorAll('.orbit-node.open').forEach((node) => {
      node.addEventListener('click', () => {
        const s = Number(node.dataset.sector);
        const r = Number(node.dataset.ring);
        openQuestionModal(s, r);
      });
    });

    const coreBtn = $('core-hub-btn');
    if (coreBtn) {
      coreBtn.addEventListener('click', () => {
        if (state.coreDone) {
          window.VoltAudio.click();
          showToast(state.lang === 'ar' ? 'تم لعب التحدي النهائي بالفعل في هذه الجولة!' : 'Center Core Blitz has already been played this match!');
          return;
        }
        if (!coreUnlocked) {
          if (coreBtn.dataset.earlyArmed === '1') {
            openCoreBlitzModal();
            return;
          }
          window.VoltAudio.toggle(false);
          coreBtn.dataset.earlyArmed = '1';
          showToast(
            state.lang === 'ar'
              ? `يفتح التحدي بعد ${CORE_UNLOCK_THRESHOLD} خانات (متبقي ${CORE_UNLOCK_THRESHOLD - cleared}) — اضغط مرة أخرى للتشغيل المبكر!`
              : `Core unlocks at ${CORE_UNLOCK_THRESHOLD} nodes (${CORE_UNLOCK_THRESHOLD - cleared} left) — click Core again for Host Early Launch!`
          );
          return;
        }
        openCoreBlitzModal();
      });
    }
  }

  // ==================== 5. GEOMETRIC BONUS EVALUATOR ====================
  function evaluateBonusesForTeam(teamIdx) {
    const triggered = [];
    let bonusTotal = 0;

    for (let s = 0; s < 6; s++) {
      const key = `sector_${teamIdx}_${s}`;
      if (state.awardedBonuses[key]) continue;
      if (
        state.board[s][0].owner === teamIdx &&
        state.board[s][1].owner === teamIdx &&
        state.board[s][2].owner === teamIdx
      ) {
        state.awardedBonuses[key] = true;
        state.teams[teamIdx].score += SECTOR_LOCK_BONUS;
        state.teams[teamIdx].sectorsLocked += 1;
        bonusTotal += SECTOR_LOCK_BONUS;
        triggered.push(`SECTOR LOCK (${state.sectors[s].name}) +${SECTOR_LOCK_BONUS}!`);
      }
    }

    for (let r = 0; r < 3; r++) {
      const key = `arc_${teamIdx}_${r}`;
      if (state.awardedBonuses[key]) continue;
      for (let s = 0; s < 6; s++) {
        const s1 = (s + 1) % 6;
        const s2 = (s + 2) % 6;
        if (
          state.board[s][r].owner === teamIdx &&
          state.board[s1][r].owner === teamIdx &&
          state.board[s2][r].owner === teamIdx
        ) {
          const bonus = RING_TIERS[r].arcBonus;
          state.awardedBonuses[key] = [s, s1, s2];
          state.teams[teamIdx].score += bonus;
          state.teams[teamIdx].arcsCompleted += 1;
          bonusTotal += bonus;
          triggered.push(`ARC SURGE (${RING_TIERS[r].name}) +${bonus}!`);
          break;
        }
      }
    }

    return { triggered, bonusTotal };
  }

  // ==================== 6. QUESTION STAGE MODAL & PERKS ====================
  function calcLivePayout(forTeamIdx) {
    if (!qModal) return 0;
    const base = qModal.basePts;
    const isPickingTeam = forTeamIdx === qModal.pickingTeam;
    const volt = getVoltageMultiplier(state.teams[forTeamIdx].streak);
    let val = Math.round((base * volt) / 10) * 10;
    if (isPickingTeam && qModal.doubleDown) {
      val *= 2;
    }
    return val;
  }

  function stopSnippetVisual() {
    if (snippetRafId) {
      cancelAnimationFrame(snippetRafId);
      snippetRafId = null;
    }
    if (window.VoltAudio && window.VoltAudio.stopClue) {
      window.VoltAudio.stopClue();
    }
    const player = $('audio-clue-player');
    if (player) player.classList.remove('playing');
  }

  function refreshSnippetDeckUI() {
    if (!qModal || !qModal.isSnippet) return;
    const playBtn = $('btn-play-clue');
    const listensEl = $('snippet-listens-pill');
    const progFill = $('snippet-prog-fill');
    const timeEl = $('snippet-time-readout');
    if (!playBtn || !listensEl) return;

    const secStr = (qModal.snippetClipMs / 1000).toFixed(1);
    const unlocked = qModal.revealed;
    const playing = qModal.snippetPlaying;
    const left = qModal.snippetListensLeft;

    if (unlocked) {
      listensEl.textContent = state.lang === 'ar' ? 'إعادة مفتوحة' : 'REPLAY UNLOCKED';
      listensEl.classList.remove('empty');
    } else {
      listensEl.textContent =
        state.lang === 'ar'
          ? `${left} / ${qModal.snippetMaxListens} استماع متبقي`
          : left > 0
          ? `${left} / ${qModal.snippetMaxListens} LISTENS LEFT`
          : '0 LISTENS LEFT';
      listensEl.classList.toggle('empty', left <= 0);
    }

    const labelSpan = playBtn.querySelector('span');
    if (playing) {
      playBtn.disabled = true;
      if (labelSpan) labelSpan.textContent = state.lang === 'ar' ? 'جاري تشغيل المقطع...' : `PLAYING ${secStr}s CLIP...`;
    } else if (!unlocked && left <= 0) {
      playBtn.disabled = true;
      if (labelSpan) labelSpan.textContent = state.lang === 'ar' ? 'انتهت المحاولات' : 'NO LISTENS LEFT';
    } else {
      playBtn.disabled = false;
      if (labelSpan) {
        if (unlocked) {
          labelSpan.textContent = state.lang === 'ar' ? 'إعادة تشغيل المقطع' : `REPLAY ${secStr}s CLIP`;
        } else {
          labelSpan.textContent =
            state.lang === 'ar' ? `تشغيل مقطع (${secStr}ث)` : `PLAY ${secStr}s CLIP`;
        }
      }
    }

    if (!playing && progFill && timeEl && !qModal.snippetPlayedOnce) {
      progFill.style.transform = 'scaleX(0)';
      timeEl.textContent = `0.0s / ${secStr}s`;
    }
  }

  function renderQuestionMedia(qObj) {
    stopSnippetVisual();
    const stage = $('q-media-stage');
    const badge = $('q-style-badge');
    stage.innerHTML = '';
    stage.classList.add('hidden');
    badge.classList.add('hidden');
    badge.classList.remove('is-audio');

    if (qModal) {
      qModal.isSnippet = false;
      qModal.snippetPlaying = false;
      qModal.snippetPlayedOnce = false;
    }

    if (qObj.visual && window.LAMMA_VISUAL_CLUES && window.LAMMA_VISUAL_CLUES[qObj.visual]) {
      const clue = window.LAMMA_VISUAL_CLUES[qObj.visual];
      badge.textContent = state.lang === 'ar' ? 'سؤال صوري' : 'VISUAL CLUE';
      badge.classList.remove('hidden');
      stage.innerHTML = `
        <div class="visual-clue-frame">${clue.svg}</div>
        <div class="visual-clue-caption">${escapeHtml(clue.caption)}</div>
      `;
      stage.classList.remove('hidden');
    } else if (qObj.audio && qObj.snippet) {
      const clipMs = qObj.clipMs || 4000;
      const secStr = (clipMs / 1000).toFixed(1);
      if (qModal) {
        qModal.isSnippet = true;
        qModal.snippetClipMs = clipMs;
        qModal.snippetMaxListens = 2;
        qModal.snippetListensLeft = 2;
        qModal.snippetPlaying = false;
        qModal.snippetPlayedOnce = false;
      }

      badge.textContent = state.lang === 'ar' ? 'خمّن الأغنية · مقطع محدود' : 'GUESS THE SONG';
      badge.classList.add('is-audio');
      badge.classList.remove('hidden');

      stage.innerHTML = `
        <div class="song-snippet-deck" id="audio-clue-player">
          <div class="snippet-header">
            <span class="snippet-title-tag">
              <svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
              <span>${state.lang === 'ar' ? `مقطع صوتي محدود · ${secStr}ث` : `LIMITED AUDIO · ${secStr}s CLIP`}</span>
            </span>
            <span class="snippet-listens-pill tabular" id="snippet-listens-pill"></span>
          </div>
          <div class="snippet-controls-row">
            <button type="button" class="audio-clue-btn" id="btn-play-clue">
              <svg class="svg-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>
              <span>PLAY ${secStr}s CLIP</span>
            </button>
            <div class="audio-eq-bars" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
          <div class="snippet-progress-row">
            <div class="snippet-progress-track">
              <div class="snippet-progress-fill" id="snippet-prog-fill"></div>
            </div>
            <span class="snippet-time-readout tabular" id="snippet-time-readout">0.0s / ${secStr}s</span>
          </div>
        </div>
      `;
      stage.classList.remove('hidden');
      refreshSnippetDeckUI();

      const playBtn = $('btn-play-clue');
      const player = $('audio-clue-player');
      const progFill = $('snippet-prog-fill');
      const timeEl = $('snippet-time-readout');

      if (playBtn) {
        playBtn.addEventListener('click', () => {
          if (!qModal || qModal.snippetPlaying) return;
          if (!qModal.revealed && qModal.snippetListensLeft <= 0) return;

          if (!qModal.revealed) {
            qModal.snippetListensLeft = Math.max(0, qModal.snippetListensLeft - 1);
          }
          qModal.snippetPlaying = true;
          qModal.snippetPlayedOnce = true;
          if (player) player.classList.add('playing');
          refreshSnippetDeckUI();

          const startedAt = performance.now();
          const actualMs = window.VoltAudio.playClue(
            qObj.audio,
            () => {
              if (snippetRafId) {
                cancelAnimationFrame(snippetRafId);
                snippetRafId = null;
              }
              if (progFill) progFill.style.transform = 'scaleX(1)';
              if (timeEl) timeEl.textContent = `${secStr}s / ${secStr}s`;
              if (player) player.classList.remove('playing');
              if (qModal) {
                qModal.snippetPlaying = false;
                refreshSnippetDeckUI();
              }
            },
            clipMs
          ) || clipMs;

          function animateSnippetBar(now) {
            if (!qModal || !qModal.snippetPlaying) {
              snippetRafId = null;
              return;
            }
            const elapsed = Math.min(actualMs, Math.max(0, now - startedAt));
            const ratio = actualMs > 0 ? elapsed / actualMs : 1;
            if (progFill) progFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
            if (timeEl) timeEl.textContent = `${(elapsed / 1000).toFixed(1)}s / ${secStr}s`;
            if (elapsed < actualMs) {
              snippetRafId = requestAnimationFrame(animateSnippetBar);
            }
          }
          if (progFill) progFill.style.transform = 'scaleX(0)';
          snippetRafId = requestAnimationFrame(animateSnippetBar);
        });
      }
    } else if (qObj.audio) {
      badge.textContent = state.lang === 'ar' ? 'سؤال صوتي' : 'AUDIO CLUE';
      badge.classList.add('is-audio');
      badge.classList.remove('hidden');
      stage.innerHTML = `
        <div class="audio-clue-player" id="audio-clue-player">
          <button type="button" class="audio-clue-btn" id="btn-play-clue">
            <svg class="svg-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>
            <span>${state.lang === 'ar' ? 'تشغيل الصوت' : 'PLAY SOUND CLUE'}</span>
          </button>
          <div class="audio-eq-bars" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
      `;
      stage.classList.remove('hidden');
      const playBtn = $('btn-play-clue');
      const player = $('audio-clue-player');
      const triggerClue = () => {
        if (!player) return;
        player.classList.add('playing');
        window.VoltAudio.playClue(qObj.audio, () => {
          if (player) player.classList.remove('playing');
        });
      };
      if (playBtn) playBtn.addEventListener('click', triggerClue);
      // Auto-play short SFX sound clues gently 320ms after modal opens!
      setTimeout(() => {
        if (qModal && !$('modal-question').classList.contains('hidden')) triggerClue();
      }, 320);
    }
  }

  function openQuestionModal(sectorIdx, ringIdx) {
    hideToast();
    window.VoltAudio.openNode();
    const cat = state.sectors[sectorIdx];
    const cell = state.board[sectorIdx][ringIdx];
    const tier = RING_TIERS[ringIdx];

    qModal = {
      sectorIdx,
      ringIdx,
      pickingTeam: state.turn,
      basePts: tier.pts,
      revealed: false,
      doubleDown: false,
      secondShotActive: false,
      secondShotUsedOnce: false,
      stealMode: false,
      timeLeft: state.settings.timerSec,
      maxTime: state.settings.timerSec,
      remainingMs: state.settings.timerSec * 1000,
      maxMs: state.settings.timerSec * 1000,
      lastFrameAt: 0,
      timerPaused: false
    };

    $('q-cat-thumb').src = getCategoryImgSrc(cat.id);
    $('q-cat-thumb').alt = cat.name;
    $('q-cat-name').textContent = cat.name;
    $('q-tier-tag').textContent = `${state.lang === 'ar' ? tier.arName : tier.name} · ${tier.pts}`;
    $('q-text').textContent = cell.question.q;
    $('q-answer-val').textContent = cell.question.a;
    $('q-answer-note').textContent = cell.question.note || '';

    renderQuestionMedia(cell.question);

    $('q-answer-drawer').classList.add('hidden');
    $('q-pre-actions').classList.remove('hidden');
    $('q-post-actions').classList.add('hidden');
    $('call-overlay').classList.add('hidden');
    $('btn-steal-pass').classList.remove('hidden');

    updateQuestionModalUI();
    $('modal-question').classList.remove('hidden');
    startQuestionTimer(state.settings.timerSec);
  }

  function updateQuestionModalUI() {
    if (!qModal) return;
    const dict = tr();
    const activeTeamIdx = qModal.stealMode ? 1 - qModal.pickingTeam : qModal.pickingTeam;
    const p0 = calcLivePayout(0);
    const p1 = calcLivePayout(1);
    const activePay = activeTeamIdx === 0 ? p0 : p1;

    $('q-payout-pill').textContent = dict.payout(activePay);
    $('btn-timer-toggle').textContent = qModal.timerPaused ? dict.resume : dict.pause;

    const banners = [];
    const pickTeam = state.teams[qModal.pickingTeam];
    const mult = getVoltageMultiplier(pickTeam.streak);
    if (mult > 1 && !qModal.stealMode) {
      banners.push(`<span class="status-chip double">${escapeHtml(pickTeam.name)} STREAK ${mult}x</span>`);
    }
    if (qModal.doubleDown) {
      banners.push(`<span class="status-chip double">DOUBLE DOWN 2x (-${qModal.basePts / 2} ON MISS)</span>`);
    }
    if (qModal.secondShotActive) {
      banners.push(
        `<span class="status-chip shot">SECOND SHOT: ${qModal.secondShotUsedOnce ? 'FINAL SHOT (2 / 2)' : 'SHOT 1 OF 2'}</span>`
      );
    }
    if (qModal.stealMode) {
      const rival = state.teams[1 - qModal.pickingTeam];
      banners.push(`<span class="status-chip steal">STEAL ATTEMPT &mdash; ${escapeHtml(rival.name)}!</span>`);
    }
    $('q-status-banners').innerHTML = banners.join('');

    const perksLocked = qModal.revealed || qModal.stealMode;
    const tp = state.teams[qModal.pickingTeam].perks;

    $('perk-call').disabled = perksLocked || !tp.call;
    $('perk-shot').disabled = perksLocked || !tp.shot || qModal.secondShotActive;
    $('perk-shot').classList.toggle('armed', qModal.secondShotActive);
    $('perk-double').disabled = perksLocked || !tp.double || qModal.doubleDown;
    $('perk-double').classList.toggle('armed', qModal.doubleDown);

    $('btn-use-second-shot').classList.toggle(
      'hidden',
      !(qModal.secondShotActive && !qModal.secondShotUsedOnce && !qModal.revealed && !qModal.stealMode)
    );

    const t0Label = qModal.pickingTeam === 0 ? dict.gotIt : dict.stoleIt;
    const t1Label = qModal.pickingTeam === 1 ? dict.gotIt : dict.stoleIt;
    $('btn-award-0').textContent = `${state.teams[0].name} ${t0Label} (+${p0})`;
    $('btn-award-1').textContent = `${state.teams[1].name} ${t1Label} (+${p1})`;
  }

  function stopQuestionTimer() {
    if (qTimerId) {
      cancelAnimationFrame(qTimerId);
      qTimerId = null;
    }
  }

  // Silky 60fps continuous progress bar shrink (zero 1-second blops!)
  function startQuestionTimer(seconds) {
    stopQuestionTimer();
    const row = $('q-timer-row');
    if (!seconds || seconds <= 0) {
      row.classList.add('hidden');
      return;
    }
    row.classList.remove('hidden');
    qModal.maxTime = seconds;
    qModal.timeLeft = seconds;
    qModal.maxMs = seconds * 1000;
    qModal.remainingMs = seconds * 1000;
    qModal.timerPaused = false;
    qModal.lastFrameAt = performance.now();
    $('btn-timer-toggle').textContent = tr().pause;
    renderTimerVisual();

    function frame(now) {
      if (!qModal || qModal.revealed) {
        qTimerId = null;
        return;
      }
      if (!qModal.timerPaused) {
        const dt = Math.min(120, Math.max(0, now - qModal.lastFrameAt));
        qModal.remainingMs = Math.max(0, qModal.remainingMs - dt);
        const wholeSec = Math.ceil(qModal.remainingMs / 1000);

        if (wholeSec !== qModal.timeLeft) {
          qModal.timeLeft = wholeSec;
          if (wholeSec <= 0) {
            renderTimerVisual();
            window.VoltAudio.timeUp();
            qTimerId = null;
            return;
          }
          if (wholeSec <= 5) {
            window.VoltAudio.tick(true);
          } else if (wholeSec <= 10) {
            window.VoltAudio.tick(false);
          }
        }
        renderTimerVisual();
      }
      qModal.lastFrameAt = now;
      qTimerId = requestAnimationFrame(frame);
    }

    qTimerId = requestAnimationFrame(frame);
  }

  function renderTimerVisual() {
    if (!qModal) return;
    const ratio = qModal.maxMs > 0 ? Math.max(0, Math.min(1, qModal.remainingMs / qModal.maxMs)) : 0;
    const fill = $('q-timer-fill');
    const clock = $('q-timer-clock');
    fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    fill.className = 'timer-fill' + (qModal.timeLeft <= 5 ? ' danger' : qModal.timeLeft <= 10 ? ' warn' : '');
    clock.className = 'timer-clock tabular' + (qModal.timeLeft <= 5 ? ' danger' : '');
    clock.textContent = qModal.timeLeft > 0 ? `${qModal.timeLeft}s` : 'TIME!';
  }

  function revealAnswer() {
    if (!qModal || qModal.revealed) return;
    qModal.revealed = true;
    stopQuestionTimer();
    stopSnippetVisual();
    qModal.snippetPlaying = false;
    window.VoltAudio.reveal();
    $('q-answer-drawer').classList.remove('hidden');
    $('q-pre-actions').classList.add('hidden');
    $('q-post-actions').classList.remove('hidden');
    updateQuestionModalUI();
    refreshSnippetDeckUI();
  }

  function resolveQuestion(winnerIdx) {
    if (!qModal) return;
    pushUndoSnapshot();
    stopQuestionTimer();
    clearInterval(callTimerId);

    const { sectorIdx, ringIdx, pickingTeam, basePts, doubleDown } = qModal;
    const cell = state.board[sectorIdx][ringIdx];
    const catName = state.sectors[sectorIdx].name;

    let popups = [];

    if (winnerIdx === 0 || winnerIdx === 1) {
      const earned = calcLivePayout(winnerIdx);
      cell.owner = winnerIdx;
      state.teams[winnerIdx].score += earned;
      state.teams[winnerIdx].tilesWon += 1;
      state.teams[winnerIdx].streak += 1;
      if (state.teams[winnerIdx].streak > state.teams[winnerIdx].bestStreak) {
        state.teams[winnerIdx].bestStreak = state.teams[winnerIdx].streak;
      }

      if (winnerIdx !== pickingTeam) {
        state.teams[pickingTeam].streak = 0;
        if (doubleDown) {
          const pen = basePts / 2;
          state.teams[pickingTeam].score = Math.max(0, state.teams[pickingTeam].score - pen);
          popups.push([pickingTeam, -pen]);
        }
      }

      const { triggered: bonuses, bonusTotal } = evaluateBonusesForTeam(winnerIdx);
      popups.push([winnerIdx, earned + bonusTotal]);

      if (bonuses.length) {
        window.VoltAudio.bonusFanfare();
        showToast(`${state.teams[winnerIdx].name}: ${bonuses.join(' · ')}`);
      } else {
        window.VoltAudio.correct();
      }

      const verb = winnerIdx === pickingTeam ? 'claimed' : 'STOLE';
      state.lastTicker = `${state.teams[winnerIdx].name} ${verb} ${catName} ${basePts} (+${earned} pts)${
        bonuses.length ? ' — ' + bonuses.join(' & ') : ''
      }`;
    } else {
      window.VoltAudio.wrong();
      cell.owner = 'burned';
      state.teams[pickingTeam].streak = 0;
      let penaltyTxt = '';
      if (doubleDown) {
        const pen = basePts / 2;
        state.teams[pickingTeam].score = Math.max(0, state.teams[pickingTeam].score - pen);
        popups.push([pickingTeam, -pen]);
        penaltyTxt = ` (Double Down penalty: -${pen})`;
      }
      state.lastTicker = `${catName} ${basePts} burned — no points awarded${penaltyTxt}.`;
    }

    state.turn = 1 - pickingTeam;
    closeQuestionModal();
    renderArena();
    popups.forEach(([tIdx, delta]) => spawnScorePopup(tIdx, delta));
    checkAutoMatchEnd();
  }

  function closeQuestionModal() {
    stopQuestionTimer();
    stopSnippetVisual();
    clearInterval(callTimerId);
    qModal = null;
    $('modal-question').classList.add('hidden');
  }

  function initQuestionModalHandlers() {
    $('btn-q-close').addEventListener('click', () => {
      window.VoltAudio.modalClose();
      closeQuestionModal();
    });

    $('btn-timer-toggle').addEventListener('click', () => {
      if (!qModal) return;
      qModal.timerPaused = !qModal.timerPaused;
      qModal.lastFrameAt = performance.now();
      window.VoltAudio.toggle(!qModal.timerPaused);
      $('btn-timer-toggle').textContent = qModal.timerPaused ? tr().resume : tr().pause;
    });

    $('btn-timer-add').addEventListener('click', () => {
      if (!qModal) return;
      window.VoltAudio.nudge(true);
      qModal.remainingMs += 15000;
      qModal.maxMs = Math.max(qModal.maxMs, qModal.remainingMs);
      qModal.timeLeft = Math.ceil(qModal.remainingMs / 1000);
      qModal.maxTime = Math.ceil(qModal.maxMs / 1000);
      renderTimerVisual();
    });

    $('perk-call').addEventListener('click', () => {
      if (!qModal || !state.teams[qModal.pickingTeam].perks.call) return;
      state.teams[qModal.pickingTeam].perks.call = false;
      qModal.timerPaused = true;
      window.VoltAudio.callRing();
      updateQuestionModalUI();
      renderArena();

      $('call-question-recap').textContent = state.board[qModal.sectorIdx][qModal.ringIdx].question.q;
      let callSec = 60;
      $('call-clock').textContent = '60';
      $('call-overlay').classList.remove('hidden');

      clearInterval(callTimerId);
      callTimerId = setInterval(() => {
        callSec -= 1;
        $('call-clock').textContent = String(Math.max(0, callSec));
        if (callSec <= 5 && callSec > 0) window.VoltAudio.tick(true);
        if (callSec <= 0) {
          clearInterval(callTimerId);
          window.VoltAudio.timeUp();
        }
      }, 1000);
    });

    $('btn-call-ring').addEventListener('click', () => window.VoltAudio.callRing());
    $('btn-call-end').addEventListener('click', () => {
      window.VoltAudio.modalClose();
      clearInterval(callTimerId);
      $('call-overlay').classList.add('hidden');
      if (qModal) {
        qModal.timerPaused = false;
        qModal.lastFrameAt = performance.now();
        $('btn-timer-toggle').textContent = tr().pause;
      }
    });

    $('perk-shot').addEventListener('click', () => {
      if (!qModal || !state.teams[qModal.pickingTeam].perks.shot) return;
      state.teams[qModal.pickingTeam].perks.shot = false;
      qModal.secondShotActive = true;
      qModal.secondShotUsedOnce = false;
      window.VoltAudio.secondShot();
      updateQuestionModalUI();
      renderArena();
    });

    $('btn-use-second-shot').addEventListener('click', () => {
      if (!qModal || !qModal.secondShotActive || qModal.secondShotUsedOnce) return;
      qModal.secondShotUsedOnce = true;
      window.VoltAudio.wrong();
      setTimeout(() => window.VoltAudio.secondShot(), 220);
      if (state.settings.timerSec > 0) startQuestionTimer(15);
      updateQuestionModalUI();
    });

    $('perk-double').addEventListener('click', () => {
      if (!qModal || !state.teams[qModal.pickingTeam].perks.double) return;
      state.teams[qModal.pickingTeam].perks.double = false;
      qModal.doubleDown = true;
      window.VoltAudio.doubleDown();
      updateQuestionModalUI();
      renderArena();
    });

    $('btn-steal-pass').addEventListener('click', () => {
      if (!qModal || qModal.revealed) return;
      qModal.stealMode = true;
      window.VoltAudio.wrong();
      $('btn-steal-pass').classList.add('hidden');
      if (qModal.isSnippet) {
        stopSnippetVisual();
        qModal.snippetPlaying = false;
        qModal.snippetListensLeft = Math.max(1, qModal.snippetListensLeft);
        refreshSnippetDeckUI();
      }
      if (state.settings.timerSec > 0) startQuestionTimer(15);
      updateQuestionModalUI();
    });

    $('btn-reveal').addEventListener('click', revealAnswer);
    $('btn-award-0').addEventListener('click', () => resolveQuestion(0));
    $('btn-award-1').addEventListener('click', () => resolveQuestion(1));
    $('btn-award-none').addEventListener('click', () => resolveQuestion(null));
  }

  // ==================== 7. CENTER CORE BLITZ (FAMILY FEUD SHOWDOWN) ====================
  function openCoreBlitzModal() {
    hideToast();
    window.VoltAudio.bonusFanfare();
    const promptObj = CORE_BLITZ_DECK[Math.floor(Math.random() * CORE_BLITZ_DECK.length)];
    coreModal = {
      board: promptObj,
      revealed: [false, false, false, false, false],
      lastFlippedIdx: -1,
      strikes: 0,
      controllingTeam: state.turn,
      pot: 0
    };
    const fb = $('feud-feedback');
    fb.textContent =
      state.lang === 'ar'
        ? 'اضغط على أي خانة لكشفها يدوياً، أو اكتب الإجابة في الأعلى!'
        : 'Click any slot to flip manually, or type spoken guesses above!';
    fb.className = 'feud-feedback';
    renderCoreBlitz();
    $('modal-core').classList.remove('hidden');
    setTimeout(() => $('feud-guess-input').focus(), 140);
  }

  function renderCoreBlitz() {
    if (!coreModal) return;
    const dict = tr();
    $('feud-tag').textContent = `${dict.coreBlitz} · ${coreModal.board.tag}`;
    $('feud-prompt').textContent = coreModal.board.prompt;
    $('feud-pot').textContent = `${coreModal.pot.toLocaleString()} / 1,000 PTS`;

    $('feud-ctrl-0').textContent = state.teams[0].name;
    $('feud-ctrl-1').textContent = state.teams[1].name;
    $('feud-ctrl-0').classList.toggle('active', coreModal.controllingTeam === 0);
    $('feud-ctrl-1').classList.toggle('active', coreModal.controllingTeam === 1);

    const boxes = $('feud-strikes').querySelectorAll('.strike-box');
    boxes.forEach((b, i) => b.classList.toggle('hit', i < coreModal.strikes));

    const boardEl = $('feud-board');
    boardEl.innerHTML = '';
    coreModal.board.answers.forEach((ans, idx) => {
      const isRev = coreModal.revealed[idx];
      const justFlipped = isRev && coreModal.lastFlippedIdx === idx;
      const row = document.createElement('div');
      row.className = 'feud-slot' + (isRev ? ' revealed' : '') + (justFlipped ? ' just-flipped' : '');
      row.innerHTML = `
        <div class="feud-rank">#${idx + 1}</div>
        <div class="feud-slot-label ${isRev ? '' : 'masked'}" ${isRev ? 'dir="ltr"' : ''}>${isRev ? escapeHtml(ans.label) : dict.hiddenSlot}</div>
        <div class="feud-slot-pts tabular">${ans.pts}</div>
      `;
      row.addEventListener('click', () => {
        if (coreModal.revealed[idx]) return;
        flipFeudSlot(idx);
      });
      boardEl.appendChild(row);
    });

    $('btn-feud-award-0').textContent = dict.awardPot(coreModal.pot, state.teams[0].name);
    $('btn-feud-award-1').textContent = dict.awardPot(coreModal.pot, state.teams[1].name);
  }

  function flipFeudSlot(idx, addPoints = true) {
    if (!coreModal || coreModal.revealed[idx]) return;
    coreModal.revealed[idx] = true;
    coreModal.lastFlippedIdx = idx;
    if (addPoints) {
      coreModal.pot += coreModal.board.answers[idx].pts;
    }
    window.VoltAudio.feudFlip();
    const fb = $('feud-feedback');
    fb.textContent = `#${idx + 1} ON THE BOARD: ${coreModal.board.answers[idx].label} (+${coreModal.board.answers[idx].pts} PTS)!`;
    fb.className = 'feud-feedback tone-good';
    renderCoreBlitz();
  }

  function triggerFeudStrike() {
    if (!coreModal) return;
    window.VoltAudio.feudStrike();
    coreModal.strikes = Math.min(3, coreModal.strikes + 1);
    coreModal.lastFlippedIdx = -1;
    const splash = $('strike-splash');
    splash.classList.remove('hidden');
    clearTimeout(triggerFeudStrike._tid);
    triggerFeudStrike._tid = setTimeout(() => splash.classList.add('hidden'), 650);

    const fb = $('feud-feedback');
    if (coreModal.strikes >= 3) {
      const rival = state.teams[1 - coreModal.controllingTeam].name;
      fb.textContent = `3 STRIKES! ${rival} gets ONE SHOT to steal the ${coreModal.pot}-pt pot!`;
    } else {
      fb.textContent = `STRIKE ${coreModal.strikes} OF 3! Not on the board.`;
    }
    fb.className = 'feud-feedback tone-bad';
    renderCoreBlitz();
  }

  function checkFeudTextGuess() {
    if (!coreModal) return;
    const input = $('feud-guess-input');
    const raw = input.value.trim().toLowerCase().replace(/[^a-z0-9\s-]/g, '');
    if (!raw) return;
    input.value = '';

    let matchedIdx = -1;
    coreModal.board.answers.forEach((ans, idx) => {
      if (coreModal.revealed[idx] || matchedIdx !== -1) return;
      const targets = [ans.label.toLowerCase(), ...(ans.aliases || [])];
      const hit = targets.some((alias) => {
        const clean = alias.replace(/[^a-z0-9\s-]/g, '');
        return raw === clean || (raw.length >= 3 && clean.includes(raw)) || (clean.length >= 3 && raw.includes(clean));
      });
      if (hit) matchedIdx = idx;
    });

    if (matchedIdx !== -1) {
      flipFeudSlot(matchedIdx, true);
    } else {
      triggerFeudStrike();
    }
  }

  function awardCorePot(teamIdx) {
    if (!coreModal) return;
    pushUndoSnapshot();
    const pts = coreModal.pot;
    state.coreDone = true;
    state.coreWinner = teamIdx;
    state.teams[teamIdx].score += pts;
    state.teams[teamIdx].corePts = pts;
    state.lastTicker = `${state.teams[teamIdx].name} cracked the Core Blitz for +${pts} PTS!`;
    window.VoltAudio.bonusFanfare();
    showToast(`${state.teams[teamIdx].name} WON CORE BLITZ (+${pts} PTS)!`);
    coreModal = null;
    $('modal-core').classList.add('hidden');
    renderArena();
    if (pts > 0) spawnScorePopup(teamIdx, pts);
    checkAutoMatchEnd();
  }

  function initCoreBlitzHandlers() {
    $('btn-core-close').addEventListener('click', () => {
      const wasFullyRevealed = coreModal && coreModal.revealed.every(Boolean);
      window.VoltAudio.modalClose();
      coreModal = null;
      $('modal-core').classList.add('hidden');
      // If all 5 survey slots were already revealed and user closes Core Blitz, mark Core complete so the game finishes cleanly!
      if (wasFullyRevealed && !state.coreDone) {
        state.coreDone = true;
        state.coreWinner = null;
        renderArena();
        checkAutoMatchEnd();
      }
    });

    $('btn-core-reroll').addEventListener('click', () => {
      if (!coreModal) return;
      window.VoltAudio.toggle(true);
      const others = CORE_BLITZ_DECK.filter((b) => b.id !== coreModal.board.id);
      coreModal.board = others[Math.floor(Math.random() * others.length)] || CORE_BLITZ_DECK[0];
      coreModal.revealed = [false, false, false, false, false];
      coreModal.lastFlippedIdx = -1;
      coreModal.strikes = 0;
      coreModal.pot = 0;
      const fb = $('feud-feedback');
      fb.textContent = 'Swapped to a fresh Core Blitz survey!';
      fb.className = 'feud-feedback';
      renderCoreBlitz();
    });

    $('feud-ctrl-0').addEventListener('click', () => {
      if (!coreModal) return;
      window.VoltAudio.toggle(true);
      coreModal.controllingTeam = 0;
      coreModal.lastFlippedIdx = -1;
      renderCoreBlitz();
    });
    $('feud-ctrl-1').addEventListener('click', () => {
      if (!coreModal) return;
      window.VoltAudio.toggle(false);
      coreModal.controllingTeam = 1;
      coreModal.lastFlippedIdx = -1;
      renderCoreBlitz();
    });

    $('btn-feud-check').addEventListener('click', checkFeudTextGuess);
    $('feud-guess-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        checkFeudTextGuess();
      }
    });

    $('btn-feud-strike').addEventListener('click', triggerFeudStrike);

    $('btn-feud-reveal-all').addEventListener('click', () => {
      if (!coreModal) return;
      window.VoltAudio.reveal();
      coreModal.revealed = [true, true, true, true, true];
      coreModal.lastFlippedIdx = -1;
      const fb = $('feud-feedback');
      fb.textContent = 'All remaining survey answers revealed (pot unchanged).';
      fb.className = 'feud-feedback tone-gold';
      renderCoreBlitz();
    });

    $('btn-feud-award-0').addEventListener('click', () => awardCorePot(0));
    $('btn-feud-award-1').addEventListener('click', () => awardCorePot(1));

    $('btn-feud-skip').addEventListener('click', () => {
      if (!coreModal) return;
      pushUndoSnapshot();
      state.coreDone = true;
      state.coreWinner = null;
      state.lastTicker = 'Core Blitz finished — no pot awarded.';
      window.VoltAudio.modalClose();
      coreModal = null;
      $('modal-core').classList.add('hidden');
      renderArena();
      checkAutoMatchEnd();
    });
  }

  // ==================== 8. ARENA CONTROLS & VICTORY ====================
  function checkAutoMatchEnd() {
    if (countClearedNodes() === 18 && state.coreDone) {
      setTimeout(() => {
        if (state.screen === 'arena') showVictoryScreen();
      }, 650);
    }
  }

  function showVictoryScreen() {
    hideToast();
    window.VoltAudio.victory();
    const dict = tr();
    const s0 = state.teams[0].score;
    const s1 = state.teams[1].score;
    const winnerIdx = s0 > s1 ? 0 : s1 > s0 ? 1 : -1;

    if (winnerIdx === -1) {
      $('victory-sub').textContent = dict.tieSub;
      $('victory-title').textContent = dict.tieTitle;
    } else {
      $('victory-sub').textContent = dict.champions;
      $('victory-title').textContent = dict.winsTitle(state.teams[winnerIdx].name);
    }

    const cards = $('victory-cards');
    cards.innerHTML = [0, 1]
      .map((i) => {
        const t = state.teams[i];
        const isWin = i === winnerIdx;
        const perksUsed = 3 - (Number(t.perks.call) + Number(t.perks.shot) + Number(t.perks.double));
        return `
          <div class="v-team-card ${isWin ? 'winner' : ''}">
            ${isWin ? `<span class="v-winner-stamp">${dict.winnerStamp}</span>` : ''}
            <div class="v-team-name" style="color:${t.color.hex};">
              ${escapeHtml(t.name)}
            </div>
            <div class="v-big-score tabular">${t.score.toLocaleString()}</div>
            <div class="v-stats">
              <div>${dict.statNodes}: <strong>${t.tilesWon}</strong></div>
              <div>${dict.statStreak}: <strong>${t.bestStreak}</strong></div>
              <div>${dict.statSectors}: <strong>${t.sectorsLocked}</strong></div>
              <div>${dict.statArcs}: <strong>${t.arcsCompleted}</strong></div>
              <div>${dict.statCore}: <strong>+${t.corePts}</strong></div>
              <div>${dict.statPerks}: <strong>${perksUsed}/3</strong></div>
            </div>
          </div>
        `;
      })
      .join('');

    switchScreen('victory');
    launchConfetti();
  }

  function launchConfetti() {
    const canvas = $('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = [state.teams[0].color.hex, state.teams[1].color.hex, '#E59B14', '#DF4826', '#158865', '#2648C8'];
    const particles = Array.from({ length: 130 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.7,
      w: 7 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      vy: 2.3 + Math.random() * 4.4,
      vx: (Math.random() - 0.5) * 2.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
      round: Math.random() > 0.5,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      });
      frames++;
      if (frames < 210) {
        confettiRafId = requestAnimationFrame(tick);
      } else {
        confettiRafId = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    stopConfetti();
    confettiRafId = requestAnimationFrame(tick);
  }

  function initArenaHandlers() {
    $('btn-swap-turn').addEventListener('click', () => {
      window.VoltAudio.toggle(state.turn === 1);
      state.turn = 1 - state.turn;
      state.lastTicker = `Host switched pick to ${state.teams[state.turn].name}.`;
      renderArena();
    });

    $('btn-undo').addEventListener('click', undoLastMove);

    $('btn-rules').addEventListener('click', () => {
      hideToast();
      window.VoltAudio.modalOpen();
      $('modal-rules').classList.remove('hidden');
    });
    $('btn-rules-close').addEventListener('click', () => {
      window.VoltAudio.modalClose();
      $('modal-rules').classList.add('hidden');
    });
    $('btn-rules-done').addEventListener('click', () => {
      window.VoltAudio.modalClose();
      $('modal-rules').classList.add('hidden');
    });

    $('btn-sfx-toggle').addEventListener('click', () => {
      state.settings.sfx = !state.settings.sfx;
      window.VoltAudio.setEnabled(state.settings.sfx);
      updateSfxButtons();
      if (state.settings.sfx) window.VoltAudio.toggle(true);
    });

    $('btn-end-match').addEventListener('click', () => {
      showVictoryScreen();
    });

    $('btn-finale-blitz').addEventListener('click', () => {
      openCoreBlitzModal();
    });

    $('btn-finale-end').addEventListener('click', () => {
      showVictoryScreen();
    });

    document.querySelectorAll('.nudge-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = Number(btn.dataset.team);
        const delta = Number(btn.dataset.delta);
        window.VoltAudio.nudge(delta > 0);
        const prev = state.teams[t].score;
        state.teams[t].score = Math.max(0, prev + delta);
        const actual = state.teams[t].score - prev;
        state.lastTicker = `Host adjusted ${state.teams[t].name} (${delta > 0 ? '+' : ''}${delta} pts).`;
        renderArena();
        if (actual !== 0) spawnScorePopup(t, actual);
      });
    });

    $('btn-rematch-draft').addEventListener('click', () => {
      window.VoltAudio.screenTransition();
      state.draft.teamPicks = [[], []];
      renderDraft();
      switchScreen('draft');
    });

    $('btn-rematch-quick').addEventListener('click', () => {
      window.VoltAudio.openNode();
      autoFillDraft(true);
      startMatchFromDraft();
    });

    $('btn-victory-lobby').addEventListener('click', () => {
      window.VoltAudio.screenTransition();
      switchScreen('lobby');
    });

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (qModal && $('call-overlay').classList.contains('hidden')) {
        if (e.code === 'Space' && !qModal.revealed) {
          e.preventDefault();
          revealAnswer();
        } else if (e.key === 't' || e.key === 'T') {
          $('btn-timer-toggle').click();
        } else if (qModal.revealed && e.key === '1') {
          resolveQuestion(0);
        } else if (qModal.revealed && e.key === '2') {
          resolveQuestion(1);
        } else if (qModal.revealed && e.key === '0') {
          resolveQuestion(null);
        } else if (e.key === 'Escape') {
          window.VoltAudio.modalClose();
          closeQuestionModal();
        }
      } else if (e.key === 'Escape') {
        if (!$('modal-rules').classList.contains('hidden') || !$('modal-settings').classList.contains('hidden')) {
          window.VoltAudio.modalClose();
        }
        $('modal-rules').classList.add('hidden');
        $('modal-settings').classList.add('hidden');
      }
    });
  }

  // ==================== BOOT ====================
  syncTeamCssVars();
  applyTheme(state.theme, false);
  applyLanguage(state.lang, false);
  initLobbyAndModals();
  initDraft();
  initArenaHandlers();
  initQuestionModalHandlers();
  initCoreBlitzHandlers();
  updateSfxButtons();
})();
