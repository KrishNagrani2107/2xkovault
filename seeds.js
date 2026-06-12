(function () {
  var SEEDS = [

    // ── Ahri + Ekko ──────────────────────────────────────────────────────
    {
      id: 1001, chars: ['ahri', 'ekko'], fuse: 'double-down',
      title: '3 Simple Double Down Tag Combos',
      videoUrl: 'https://www.youtube.com/watch?v=vqgyTnDoWV0',
      videoMode: 'url', username: 'Community', submittedAt: 1726000000000
    },
    {
      id: 1002, chars: ['ahri', 'ekko'], fuse: 'double-down',
      title: 'Ahri / Ekko Touch of Death BNB',
      videoUrl: 'https://www.youtube.com/watch?v=uigtnJ802ys',
      videoMode: 'url', username: 'Community', submittedAt: 1726010000000
    },
    {
      id: 1003, chars: ['ahri', 'ekko'], fuse: 'freestyle',
      title: 'Ahri + Ekko Full Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=JT95uQx1wnA',
      videoMode: 'url', username: 'Community', submittedAt: 1726020000000
    },
    {
      id: 1055, chars: ['ahri', 'ekko'], fuse: 'freestyle',
      title: 'Ekko + Ahri Combo w/ Input Display',
      videoUrl: 'https://www.youtube.com/watch?v=VGxaW78-Z0U',
      videoMode: 'url', username: 'Community', submittedAt: 1726025000000
    },
    {
      id: 1060, chars: ['ahri', 'ekko'], fuse: '2x-assist',
      title: 'Ekko / Ahri Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=eOjpmSFD6Fs',
      videoMode: 'url', username: 'Community', submittedAt: 1726030000000
    },

    // ── Ekko + Yasuo ──────────────────────────────────────────────────────
    {
      id: 1026, chars: ['ekko', 'yasuo'], fuse: 'freestyle',
      title: 'Ekko / Yasuo Freestyle Combo — 1,037 Damage',
      videoUrl: 'https://www.youtube.com/watch?v=luSiEWUFMM0',
      videoMode: 'url', username: 'Community', submittedAt: 1726040000000
    },
    {
      id: 1027, chars: ['ekko', 'yasuo'], fuse: 'sidekick',
      title: 'Yasuo Solo TOD — 966 Damage (Sidekick Fuse)',
      videoUrl: 'https://www.youtube.com/watch?v=dd-s-gcFUf0',
      videoMode: 'url', username: 'Community', submittedAt: 1726045000000
    },
    {
      id: 1028, chars: ['ekko', 'yasuo'], fuse: 'juggernaut',
      title: 'Yasuo Touch of Death — 100% Damage',
      videoUrl: 'https://www.youtube.com/watch?v=toQqVGrdhMU',
      videoMode: 'url', username: 'Community', submittedAt: 1726050000000
    },
    {
      id: 1029, chars: ['ekko', 'yasuo'], fuse: 'freestyle',
      title: 'Ekko + Yasuo Combo Tutorial',
      videoUrl: 'https://www.youtube.com/watch?v=nKckVQD89cI',
      videoMode: 'url', username: 'Community', submittedAt: 1726055000000
    },
    {
      id: 1023, chars: ['ekko', 'yasuo'], fuse: '2x-assist',
      title: 'Yasuo Combo Guide — Beginner to Advanced',
      videoUrl: 'https://www.youtube.com/watch?v=VzCa5DaBO_g',
      videoMode: 'url', username: 'Community', submittedAt: 1726060000000
    },
    {
      id: 1024, chars: ['ekko', 'yasuo'], fuse: 'freestyle',
      title: 'Yasuo Advanced Midscreen Combo w/ Notations',
      videoUrl: 'https://www.youtube.com/watch?v=w4ZxwtLfXBk',
      videoMode: 'url', username: 'Community', submittedAt: 1726065000000
    },

    // ── Teemo + Yasuo ─────────────────────────────────────────────────────
    {
      id: 1025, chars: ['teemo', 'yasuo'], fuse: 'freestyle',
      title: 'Teemo + Yasuo Corner Combo — 984 DMG',
      videoUrl: 'https://www.youtube.com/watch?v=kZKASlqmPIM',
      videoMode: 'url', username: 'Community', submittedAt: 1726070000000
    },
    {
      id: 1030, chars: ['teemo', 'yasuo'], fuse: 'freestyle',
      title: 'Teemo + Yasuo Consistent BnB (4 Shrooms, w/ Notations)',
      videoUrl: 'https://www.youtube.com/watch?v=Xwq7dygvxSM',
      videoMode: 'url', username: 'Community', submittedAt: 1726075000000
    },
    {
      id: 1031, chars: ['teemo', 'yasuo'], fuse: 'juggernaut',
      title: 'Teemo + Yasuo TOD Combo',
      videoUrl: 'https://www.youtube.com/watch?v=48g6tlBhBvU',
      videoMode: 'url', username: 'Community', submittedAt: 1726080000000
    },

    // ── Vi + Yasuo ────────────────────────────────────────────────────────
    {
      id: 1004, chars: ['vi', 'yasuo'], fuse: 'sidekick',
      title: 'Vi + Yasuo Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=ELVES0vavRc',
      videoMode: 'url', username: 'Community', submittedAt: 1726085000000
    },
    {
      id: 1005, chars: ['vi', 'yasuo'], fuse: 'freestyle',
      title: 'Yasuo Combos Ranked Easy to Hard',
      videoUrl: 'https://www.youtube.com/watch?v=JKcf1Ff0b3Q',
      videoMode: 'url', username: 'Community', submittedAt: 1726090000000
    },

    // ── Vi + Jinx ─────────────────────────────────────────────────────────
    {
      id: 1032, chars: ['jinx', 'vi'], fuse: 'sidekick',
      title: 'Vi + Jinx Sidekick TOD — 1,146 MAX DMG (w/ Tutorial)',
      videoUrl: 'https://www.youtube.com/watch?v=Kq65YSIyYU8',
      videoMode: 'url', username: 'Community', submittedAt: 1726095000000
    },
    {
      id: 1033, chars: ['jinx', 'vi'], fuse: 'double-down',
      title: 'Vi + Jinx TOD Combo (Beta)',
      videoUrl: 'https://www.youtube.com/watch?v=uBpcb_IswJo',
      videoMode: 'url', username: 'Community', submittedAt: 1726100000000
    },
    {
      id: 1034, chars: ['jinx', 'vi'], fuse: 'freestyle',
      title: 'Vi + Jinx Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=S-Dc1fvNydY',
      videoMode: 'url', username: 'Community', submittedAt: 1726105000000
    },

    // ── Darius + Vi ───────────────────────────────────────────────────────
    {
      id: 1035, chars: ['darius', 'vi'], fuse: 'double-down',
      title: 'Vi + Darius 1,000 Damage TOD (2+1 Bar)',
      videoUrl: 'https://www.youtube.com/watch?v=TuHSu8LPEnQ',
      videoMode: 'url', username: 'Community', submittedAt: 1726110000000
    },
    {
      id: 1036, chars: ['darius', 'vi'], fuse: 'double-down',
      title: 'Darius / Vi Tag Combo Compendium Vol. 1',
      videoUrl: 'https://www.youtube.com/watch?v=BJMzDsE487Q',
      videoMode: 'url', username: 'Community', submittedAt: 1726115000000
    },
    {
      id: 1037, chars: ['darius', 'vi'], fuse: 'juggernaut',
      title: 'Landing Combos with Darius — Juggernaut Fuse',
      videoUrl: 'https://www.youtube.com/watch?v=2szjPTurVr4',
      videoMode: 'url', username: 'Community', submittedAt: 1726120000000
    },

    // ── Darius + Jinx ─────────────────────────────────────────────────────
    {
      id: 1006, chars: ['darius', 'jinx'], fuse: 'double-down',
      title: 'Darius Double Super + Jinx — 735 Damage',
      videoUrl: 'https://www.youtube.com/watch?v=YzpPcGJ0Opw',
      videoMode: 'url', username: 'Community', submittedAt: 1726125000000
    },
    {
      id: 1007, chars: ['darius', 'jinx'], fuse: 'juggernaut',
      title: 'Universal Combos Darius & Jinx',
      videoUrl: 'https://www.youtube.com/watch?v=sy9q3w42vYI',
      videoMode: 'url', username: 'Community', submittedAt: 1726130000000
    },

    // ── Braum + Caitlyn ───────────────────────────────────────────────────
    {
      id: 1008, chars: ['braum', 'caitlyn'], fuse: 'teamfight',
      title: 'Braum + Caitlyn Big Damage Corner Combo',
      videoUrl: 'https://www.youtube.com/watch?v=diH8uTQY8Mg',
      videoMode: 'url', username: 'Community', submittedAt: 1726135000000
    },
    {
      id: 1009, chars: ['braum', 'caitlyn'], fuse: 'freestyle',
      title: 'Ultimate Caitlyn Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=zT_1HQDDwOM',
      videoMode: 'url', username: 'Community', submittedAt: 1726140000000
    },

    // ── Braum + Darius ────────────────────────────────────────────────────
    {
      id: 1019, chars: ['braum', 'darius'], fuse: 'double-down',
      title: 'Braum & Darius Double Down TOD Combo',
      videoUrl: 'https://www.youtube.com/watch?v=v-7S1SdNz8s',
      videoMode: 'url', username: 'Community', submittedAt: 1726145000000
    },
    {
      id: 1020, chars: ['braum', 'darius'], fuse: 'juggernaut',
      title: 'Team Thicc Boys — Darius & Braum Synergy',
      videoUrl: 'https://www.youtube.com/watch?v=Ic9mU3NSqHM',
      videoMode: 'url', username: 'Community', submittedAt: 1726150000000
    },
    {
      id: 1038, chars: ['braum', 'darius'], fuse: 'juggernaut',
      title: 'Braum 978 Damage Corner Combo (Juggernaut)',
      videoUrl: 'https://www.youtube.com/watch?v=B0g4CKCGnME',
      videoMode: 'url', username: 'Community', submittedAt: 1726155000000
    },
    {
      id: 1039, chars: ['braum', 'darius'], fuse: 'freestyle',
      title: 'Braum Combo Tutorial — Insane Damage',
      videoUrl: 'https://www.youtube.com/watch?v=pblaZfGsnnY',
      videoMode: 'url', username: 'Community', submittedAt: 1726160000000
    },
    {
      id: 1040, chars: ['braum', 'darius'], fuse: 'freestyle',
      title: 'Max Damage Unbreakable Braum Corner 2L Combo',
      videoUrl: 'https://www.youtube.com/watch?v=9SafSmCMGCc',
      videoMode: 'url', username: 'Community', submittedAt: 1726165000000
    },

    // ── Vi + Warwick ──────────────────────────────────────────────────────
    {
      id: 1041, chars: ['vi', 'warwick'], fuse: 'freestyle',
      title: 'Vi + Warwick Electric Combo — Big Damage',
      videoUrl: 'https://www.youtube.com/watch?v=iA3ztDlKTOE',
      videoMode: 'url', username: 'Community', submittedAt: 1726170000000
    },
    {
      id: 1042, chars: ['vi', 'warwick'], fuse: 'juggernaut',
      title: 'Warwick TOD Combo',
      videoUrl: 'https://www.youtube.com/watch?v=Rh1VmQv5PJQ',
      videoMode: 'url', username: 'Community', submittedAt: 1726175000000
    },
    {
      id: 1043, chars: ['vi', 'warwick'], fuse: 'freestyle',
      title: 'Warwick Combo Guide — Optimal Damage Routes',
      videoUrl: 'https://www.youtube.com/watch?v=SqXUrX4t7iQ',
      videoMode: 'url', username: 'Community', submittedAt: 1726180000000
    },

    // ── Caitlyn + Warwick ─────────────────────────────────────────────────
    {
      id: 1044, chars: ['caitlyn', 'warwick'], fuse: 'double-down',
      title: 'Caitlyn + Warwick Corner TOD — 1,201 Damage',
      videoUrl: 'https://www.youtube.com/shorts/BVW-nWfslc4',
      videoMode: 'url', username: 'Community', submittedAt: 1726185000000
    },
    {
      id: 1045, chars: ['caitlyn', 'warwick'], fuse: 'freestyle',
      title: 'Warwick Combo Cheatsheet',
      videoUrl: 'https://www.youtube.com/watch?v=F7oMcR3MtPw',
      videoMode: 'url', username: 'Community', submittedAt: 1726190000000
    },
    {
      id: 1046, chars: ['caitlyn', 'warwick'], fuse: 'freestyle',
      title: 'Warwick Combo Tutorial — Insane Damage',
      videoUrl: 'https://www.youtube.com/watch?v=9TFESbx2eKE',
      videoMode: 'url', username: 'Community', submittedAt: 1726195000000
    },

    // ── Akali + Ekko ──────────────────────────────────────────────────────
    {
      id: 1022, chars: ['akali', 'ekko'], fuse: 'freestyle',
      title: 'Akali Combo Tutorial — Insane Damage',
      videoUrl: 'https://www.youtube.com/watch?v=9cmhS1pwXU4',
      videoMode: 'url', username: 'Community', submittedAt: 1726200000000
    },
    {
      id: 1047, chars: ['akali', 'ekko'], fuse: 'freestyle',
      title: 'Akali Advanced Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=ow-YH4WNXW8',
      videoMode: 'url', username: 'Community', submittedAt: 1726205000000
    },
    {
      id: 1048, chars: ['akali', 'ekko'], fuse: 'double-down',
      title: 'Akali Combo Trials',
      videoUrl: 'https://www.youtube.com/watch?v=dRW-Sf25ZM0',
      videoMode: 'url', username: 'Community', submittedAt: 1726210000000
    },

    // ── Akali + Warwick ───────────────────────────────────────────────────
    {
      id: 1010, chars: ['akali', 'warwick'], fuse: 'freestyle',
      title: 'Akali + Warwick High Level Gameplay',
      videoUrl: 'https://www.youtube.com/watch?v=WFNaUjAvRi0',
      videoMode: 'url', username: 'Community', submittedAt: 1726215000000
    },
    {
      id: 1011, chars: ['akali', 'warwick'], fuse: 'double-down',
      title: 'Ultimate Akali Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=w2Fv2OAlZLo',
      videoMode: 'url', username: 'Community', submittedAt: 1726220000000
    },

    // ── Akali + Caitlyn ───────────────────────────────────────────────────
    {
      id: 1049, chars: ['akali', 'caitlyn'], fuse: 'double-down',
      title: 'Akali + Caitlyn Midscreen Command Grab Double Down Super',
      videoUrl: 'https://www.youtube.com/watch?v=JDxQJ1RqGQQ',
      videoMode: 'url', username: 'Community', submittedAt: 1726225000000
    },

    // ── Blitzcrank + Jinx ─────────────────────────────────────────────────
    {
      id: 1014, chars: ['blitzcrank', 'jinx'], fuse: 'double-down',
      title: 'Blitzcrank + Jinx 47 Hit — 818 Damage Midscreen',
      videoUrl: 'https://www.youtube.com/watch?v=CwUYUa7fJy4',
      videoMode: 'url', username: 'Community', submittedAt: 1726230000000
    },
    {
      id: 1015, chars: ['blitzcrank', 'jinx'], fuse: 'teamfight',
      title: 'Jinx & Blitzcrank Combo Compendium',
      videoUrl: 'https://www.youtube.com/watch?v=v3_Kv9PPd38',
      videoMode: 'url', username: 'Community', submittedAt: 1726235000000
    },
    {
      id: 1016, chars: ['blitzcrank', 'jinx'], fuse: 'freestyle',
      title: 'Blitzcrank + Jinx Feels ILLEGAL — Top 8',
      videoUrl: 'https://www.youtube.com/watch?v=MYVzS2eBeYY',
      videoMode: 'url', username: 'Community', submittedAt: 1726240000000
    },
    {
      id: 1056, chars: ['blitzcrank', 'jinx'], fuse: 'juggernaut',
      title: 'Jinx Fury Combo — 905-983 Damage TOD',
      videoUrl: 'https://www.youtube.com/watch?v=VYo520o6i8g',
      videoMode: 'url', username: 'Community', submittedAt: 1726245000000
    },
    {
      id: 1057, chars: ['blitzcrank', 'jinx'], fuse: '2x-assist',
      title: 'Jinx Combo Routing — Decent Damage Tutorial',
      videoUrl: 'https://www.youtube.com/watch?v=TJqeVIljrg4',
      videoMode: 'url', username: 'Community', submittedAt: 1726250000000
    },
    {
      id: 1058, chars: ['blitzcrank', 'jinx'], fuse: 'freestyle',
      title: 'Jinx Combo Tutorial — Insane Damage',
      videoUrl: 'https://www.youtube.com/watch?v=AOYD4zGOCxU',
      videoMode: 'url', username: 'Community', submittedAt: 1726255000000
    },

    // ── Blitzcrank + Thresh ───────────────────────────────────────────────
    {
      id: 1050, chars: ['blitzcrank', 'thresh'], fuse: 'sidekick',
      title: 'Thresh + Blitzcrank vs Senna/Ekko — Pro Match',
      videoUrl: 'https://www.youtube.com/watch?v=qyhlQIQw5Do',
      videoMode: 'url', username: 'Community', submittedAt: 1726260000000
    },
    {
      id: 1051, chars: ['blitzcrank', 'thresh'], fuse: 'freestyle',
      title: 'Ultimate Thresh Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=13F06gXz_H4',
      videoMode: 'url', username: 'Community', submittedAt: 1726265000000
    },
    {
      id: 1052, chars: ['blitzcrank', 'thresh'], fuse: 'freestyle',
      title: 'Blitzcrank — High Damage Optimal Combos',
      videoUrl: 'https://www.youtube.com/watch?v=xGq1OViGAEY',
      videoMode: 'url', username: 'Community', submittedAt: 1726270000000
    },

    // ── Blitzcrank + Ekko ─────────────────────────────────────────────────
    {
      id: 1053, chars: ['blitzcrank', 'ekko'], fuse: 'freestyle',
      title: 'Ekko + Blitzcrank Combo Practice',
      videoUrl: 'https://www.youtube.com/watch?v=RU88eZ0F59o',
      videoMode: 'url', username: 'Community', submittedAt: 1726275000000
    },

    // ── Ekko + Teemo ──────────────────────────────────────────────────────
    {
      id: 1017, chars: ['ekko', 'teemo'], fuse: 'freestyle',
      title: 'Ekko & Teemo Are Destroying Ranked',
      videoUrl: 'https://www.youtube.com/watch?v=ems2lBbl89A',
      videoMode: 'url', username: 'Community', submittedAt: 1726280000000
    },
    {
      id: 1018, chars: ['ekko', 'teemo'], fuse: 'double-down',
      title: 'Ultimate Teemo Advanced Combo Guide',
      videoUrl: 'https://www.youtube.com/watch?v=kBi-RWgJ8B0',
      videoMode: 'url', username: 'Community', submittedAt: 1726285000000
    },
    {
      id: 1059, chars: ['ekko', 'teemo'], fuse: 'teamfight',
      title: 'Supernoon vs Inzem — Teemo/Ekko Mirror Match',
      videoUrl: 'https://www.youtube.com/watch?v=olMC_6nyatc',
      videoMode: 'url', username: 'Community', submittedAt: 1726290000000
    },

    // ── Senna + Thresh ────────────────────────────────────────────────────
    {
      id: 1012, chars: ['senna', 'thresh'], fuse: 'sidekick',
      title: 'Senna & Thresh Abilities, Supers & Combos',
      videoUrl: 'https://www.youtube.com/watch?v=khB8-9SYuiQ',
      videoMode: 'url', username: 'Community', submittedAt: 1726295000000
    },
    {
      id: 1013, chars: ['senna', 'thresh'], fuse: 'freestyle',
      title: 'Thresh Combo Guide for Beginners',
      videoUrl: 'https://www.youtube.com/watch?v=f7XTKG0hsO4',
      videoMode: 'url', username: 'Community', submittedAt: 1726300000000
    },
    {
      id: 1021, chars: ['senna', 'thresh'], fuse: '2x-assist',
      title: 'SonicFox + Inzem (Senna/Thresh) vs Semiij — Day 1 Pro Match',
      videoUrl: 'https://www.youtube.com/watch?v=kGLJLzl8AcY',
      videoMode: 'url', username: 'Community', submittedAt: 1726305000000
    },

    // ── Ahri + Senna ──────────────────────────────────────────────────────
    {
      id: 1054, chars: ['ahri', 'senna'], fuse: 'sidekick',
      title: 'SonicFox Senna/Ahri Mirror — Pro Match',
      videoUrl: 'https://www.youtube.com/watch?v=4jypGx-0Gyo',
      videoMode: 'url', username: 'Community', submittedAt: 1726310000000
    }

  ];

  try {
    var existing = JSON.parse(localStorage.getItem('2xko_combos') || '[]');
    var existingIds = new Set(existing.map(function (c) { return c.id; }));
    var toAdd = SEEDS.filter(function (c) { return !existingIds.has(c.id); });
    if (toAdd.length > 0) {
      localStorage.setItem('2xko_combos', JSON.stringify(existing.concat(toAdd)));
    }
  } catch (e) {}
})();
