(function () {
  "use strict";

  const container = document.getElementById("sceneContainer");

  const hud = document.getElementById("hud");
  const hudPlayerNameEl = document.getElementById("hudPlayerName");
  const hudScoreEl = document.getElementById("hudScore");
  const hudTotalCoinsEl = document.getElementById("hudTotalCoins");
  const hudStatusEl = document.getElementById("hudStatus");
  const pauseBtn = document.getElementById("pauseBtn");
  const muteBtn = document.getElementById("muteBtn");

  const screens = {
    loading: document.getElementById("loadingScreen"),
    login: document.getElementById("loginScreen"),
    welcome: document.getElementById("welcomeScreen"),
    store: document.getElementById("storeScreen"),
    menu: document.getElementById("menuScreen"),
    paused: document.getElementById("pauseScreen"),
    gameover: document.getElementById("gameOverScreen"),
    ad: document.getElementById("adOverlay")
  };

  const loadingBar = document.getElementById("loadingBar");
  const loadingPercent = document.getElementById("loadingPercent");
  const loadingStepText = document.getElementById("loadingStepText");

  const loginForm = document.getElementById("loginForm");
  const playerNameInput = document.getElementById("playerNameInput");
  const guestLoginBtn = document.getElementById("guestLoginBtn");

  const homePlayerNameEl = document.getElementById("homePlayerName");
  const homeBestScoreEl = document.getElementById("homeBestScore");
  const homeTotalCoinsEl = document.getElementById("homeTotalCoins");
  const welcomeStartBtn = document.getElementById("welcomeStartBtn");
  const welcomeStoreBtn = document.getElementById("welcomeStoreBtn");
  const lobbySettingsBtn = document.getElementById("lobbySettingsBtn");
  const lobbySettingsPanel = document.getElementById("lobbySettingsPanel");
  const settingsSoundBtn = document.getElementById("settingsSoundBtn");
  const settingsSoundStatus = document.getElementById("settingsSoundStatus");
  const settingsLoginBtn = document.getElementById("settingsLoginBtn");

  const storeCoinsEl = document.getElementById("storeCoins");
  const storeItemsList = document.getElementById("storeItemsList");
  const storePlayBtn = document.getElementById("storePlayBtn");
  const storeBackBtn = document.getElementById("storeBackBtn");
  const tabButtons = Array.prototype.slice.call(document.querySelectorAll(".tab-btn"));

  const menuLevelEl = document.getElementById("menuLevel");
  const menuBestScoreEl = document.getElementById("menuBestScore");
  const menuTotalCoinsEl = document.getElementById("menuTotalCoins");
  const menuMissionText = document.getElementById("menuMissionText");
  const soundToggle = document.getElementById("soundToggle");
  const menuLoginBtn = document.getElementById("menuLoginBtn");
  const menuStoreBtn = document.getElementById("menuStoreBtn");
  const menuStartBtn = document.getElementById("menuStartBtn");
  const menuBackBtn = document.getElementById("menuBackBtn");

  const resumeBtn = document.getElementById("resumeBtn");
  const pauseRestartBtn = document.getElementById("pauseRestartBtn");
  const pauseMenuBtn = document.getElementById("pauseMenuBtn");

  const goScoreEl = document.getElementById("goScore");
  const goRunCoinsEl = document.getElementById("goRunCoins");
  const goLevelEl = document.getElementById("goLevel");
  const reviveInfoText = document.getElementById("reviveInfoText");
  const watchAdBtn = document.getElementById("watchAdBtn");
  const restartBtn = document.getElementById("restartBtn");
  const goStoreBtn = document.getElementById("goStoreBtn");
  const goMenuBtn = document.getElementById("goMenuBtn");

  const adCountdownText = document.getElementById("adCountdownText");
  const adProgressBar = document.getElementById("adProgressBar");

  const ROAD_TILE_LENGTH = 50;
  const ROAD_WIDTH = 10.2;
  const LANE_X = [-3.0, 0, 3.0];

  const BMW_MODEL_FILE = "./bmw.glb";
  const LAMP_MODEL_FILE = "./lamp.glb";
  const BGM_CANDIDATES = [
    "./background.mpeg",
    "background.mpeg",
    "./assets/background.mpeg",
    "assets/background.mpeg",
    "./audio/background.mpeg",
    "audio/background.mpeg"
  ];

  const API_BASE_URL =
    window.location.port === "5500"
      ? "http://127.0.0.1:5000"
      : window.location.origin;

  const LEVEL_SCORE_STEP = 30000;
  const PORTAL_MIN_GAP = 25000;
  const PORTAL_MAX_GAP = 30000;
  const RARE_DIAMOND_MIN_SCORE = 58000;
  const RARE_DIAMOND_MAX_SCORE = 64000;

  const ITEM_SPACING_MIN_SCORE = 5000;
  const ITEM_SPACING_MAX_SCORE = 15000;

  const WORD_MEANINGS_LIST = [
    { word: "APPLE", meaning: "Red fruit" },
    { word: "BOY", meaning: "Young male" },
    { word: "CAT", meaning: "Pet animal" },
    { word: "SUN", meaning: "Bright star" },
    { word: "CAR", meaning: "Fast vehicle" },
    { word: "SKY", meaning: "Open space" },
    { word: "TREE", meaning: "Green plant" },
    { word: "STAR", meaning: "Night light" }
  ];

  const LAMP_MAGNET_DURATION = 12.0;
  const LAMP_PULL_RADIUS = 38.0;
  const BOOSTER_DURATION = 6.0;
  const BOOSTER_PRICE = 600;
  const MAX_BOOSTER_USES_PER_RUN = 3;
  const TYRE_JUMP_BUFF_DURATION = 12.0;
  const NORMAL_JUMP_VELOCITY = 11.2;
  const REVIVE_CIRCLE_SECONDS = 7;

  const MYSTERY_BOX_PRICE = 500;
  const MISSION_SKIP_COIN_COST = 1200;
  const FREE_BOX_COOLDOWN_MS = 24 * 60 * 60 * 1000;
  const LOGIN_REWARD_COOLDOWN_MS = 24 * 60 * 60 * 1000;
  const TOTAL_MISSIONS_COUNT = 35;

  const DAILY_LOGIN_REWARDS = [
    { day: 1, coins: 350, diamonds: 0, boosters: 0, label: "350 🪙" },
    { day: 2, coins: 600, diamonds: 0, boosters: 1, label: "600 🪙 + 1 🚀" },
    { day: 3, coins: 900, diamonds: 1, boosters: 0, label: "900 🪙 + 1 💎" },
    { day: 4, coins: 1200, diamonds: 0, boosters: 1, label: "1,200 🪙 + 1 🚀" },
    { day: 5, coins: 1600, diamonds: 2, boosters: 0, label: "1,600 🪙 + 2 💎" },
    { day: 6, coins: 2000, diamonds: 1, boosters: 1, label: "2,000 🪙 + 1 💎 + 1 🚀" },
    { day: 7, coins: 3000, diamonds: 3, boosters: 2, label: "3,000 🪙 + 3 💎 + 2 🚀" }
  ];

  const ROAD_THEMES = {
    night: {
      id: "night",
      next: "ice",
      label: "NIGHT",
      sky: 0x050914,
      fog: 0x091122,
      hemiSky: 0x60a5fa,
      hemiGround: 0x0f172a,
      hemiInt: 1.25,
      dirColor: 0xcbd5e1,
      dirInt: 1.75,
      roadTint: 0x1e293b,
      bankTint: 0x334155,
      edgeColor: 0xf59e0b,
      dividerColor: 0xfbbf24,
      vergeColor: 0x0f291e,
      roughness: 0.9,
      metalness: 0.1,
      showClouds: true,
      showDarkCloudStars: true,
      showSun: false,
      iceRain: false
    },
    ice: {
      id: "ice",
      next: "sunlight",
      label: "ICE",
      sky: 0x7dd3fc,
      fog: 0xbae6fd,
      hemiSky: 0xf0f9ff,
      hemiGround: 0xcbd5e1,
      hemiInt: 1.95,
      dirColor: 0xe0f2fe,
      dirInt: 2.35,
      roadTint: 0x7dd3fc,
      bankTint: 0xe0f2fe,
      edgeColor: 0x0284c7,
      dividerColor: 0xffffff,
      vergeColor: 0xe2e8f0,
      roughness: 0.2,
      metalness: 0.25,
      showClouds: true,
      showDarkCloudStars: false,
      showSun: false,
      iceRain: true
    },
    sunlight: {
      id: "sunlight",
      next: "night",
      label: "DAY",
      sky: 0x38bdf8,
      fog: 0xbae6fd,
      hemiSky: 0xffffff,
      hemiGround: 0x92400e,
      hemiInt: 2.05,
      dirColor: 0xfffbeb,
      dirInt: 2.95,
      roadTint: 0xd97706,
      bankTint: 0xf59e0b,
      edgeColor: 0xfef08a,
      dividerColor: 0xffffff,
      vergeColor: 0x15803d,
      roughness: 0.82,
      metalness: 0.08,
      showClouds: true,
      showDarkCloudStars: false,
      showSun: true,
      iceRain: false
    }
  };

  function getRandomItemSpacingGap() {
    return (
      ITEM_SPACING_MIN_SCORE +
      Math.floor(Math.random() * (ITEM_SPACING_MAX_SCORE - ITEM_SPACING_MIN_SCORE + 1))
    );
  }

  function getNextPortalGap() {
    return PORTAL_MIN_GAP + Math.floor(Math.random() * (PORTAL_MAX_GAP - PORTAL_MIN_GAP + 1));
  }

  function hslToHexNumber(h, s, l) {
    s /= 100;
    l /= 100;
    const k = function (n) { return (n + h / 30) % 12; };
    const a = s * Math.min(l, 1 - l);
    const f = function (n) {
      const val = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return Math.round(255 * val);
    };
    return (f(0) << 16) + (f(8) << 8) + f(4);
  }

  function buildCustomColors150Plus() {
    const hues = [
      { name: "Alpine White", h: 210, s: 12 },
      { name: "Jet Black", h: 220, s: 10 },
      { name: "M Crimson", h: 350, s: 86 },
      { name: "Sunset Orange", h: 24, s: 90 },
      { name: "Speed Gold", h: 46, s: 92 },
      { name: "Acid Lime", h: 86, s: 82 },
      { name: "Emerald", h: 148, s: 78 },
      { name: "Cyan Pulse", h: 186, s: 88 },
      { name: "M Sapphire", h: 214, s: 88 },
      { name: "Indigo Night", h: 242, s: 82 },
      { name: "Violet Drift", h: 274, s: 84 },
      { name: "Neon Rose", h: 326, s: 86 },
      { name: "Bronze Copper", h: 32, s: 64 }
    ];
    const finishes = ["Gloss", "Metallic", "Matte", "Pearl"];
    const list = [];
    let idx = 0;
    const total = hues.length * 12;
    const diamondStartIdx = total - 15;

    for (let hi = 0; hi < hues.length; hi++) {
      for (let si = 0; si < 12; si++) {
        const lightness = 18 + si * 6.2;
        const hex = hslToHexNumber(hues[hi].h, hues[hi].s, lightness);
        const finish = finishes[(hi + si) % finishes.length];
        const hexStr = "#" + hex.toString(16).padStart(6, "0").toUpperCase();
        const isDiamondRare = idx >= diamondStartIdx;

        let currency = "coins";
        let price = 20000;
        if (isDiamondRare) {
          currency = "diamonds";
          const dPos = idx - diamondStartIdx;
          price = Math.round((50 + (dPos / 14) * 150) / 5) * 5;
        } else {
          const ratio = diamondStartIdx > 1 ? idx / (diamondStartIdx - 1) : 0;
          const rawPrice = 20000 + ratio * 180000;
          price = idx === 0 ? 20000 : Math.round(rawPrice / 1000) * 1000;
        }

        list.push({
          id: "bmw_paint_" + (idx + 1),
          name: (isDiamondRare ? "👑 " : "") + hues[hi].name + " #" + (idx + 1),
          color: hex,
          finish: finish,
          currency: currency,
          isRare: isDiamondRare,
          price: price,
          desc: (isDiamondRare ? "RARE • " : "") + finish + " • " + hexStr
        });
        idx += 1;
      }
    }
    return list;
  }

  const CUSTOM_PAINT_COLOURS = buildCustomColors150Plus();

  function build35Missions() {
    const raw = [
      { type: "run_score", target: 15000, label: "Score 15,000 in one run" },
      { type: "open_free_box", target: 1, label: "Open 1 Free Mystery Box" },
      { type: "run_coins", target: 200, label: "Collect 200 coins in one run" },
      { type: "run_coins", target: 450, label: "Collect 450 coins in one run" },
      { type: "jumps", target: 15, label: "Jump 15 times" },
      { type: "run_score", target: 25000, label: "Score 25,000 in one run" },
      { type: "open_box", target: 2, label: "Open 2 Mystery Boxes" },
      { type: "lane_changes", target: 30, label: "Switch lanes 30 times" },
      { type: "run_coins", target: 800, label: "Collect 800 coins in one run" },
      { type: "magnets", target: 2, label: "Pick up 2 Coin Magnets" },
      { type: "run_score", target: 40000, label: "Score 40,000 in one run" },
      { type: "slides", target: 15, label: "Slide 15 times" },
      { type: "portals", target: 1, label: "Pass through 1 Theme Portal" },
      { type: "run_coins", target: 1200, label: "Collect 1,200 coins in one run" },
      { type: "open_box", target: 3, label: "Open 3 Mystery Boxes" },
      { type: "jumps", target: 35, label: "Jump 35 times" },
      { type: "run_score", target: 60000, label: "Score 60,000 in one run" },
      { type: "total_coins", target: 4000, label: "Collect 4,000 coins total" },
      { type: "magnets", target: 4, label: "Pick up 4 Coin Magnets" },
      { type: "lane_changes", target: 65, label: "Switch lanes 65 times" },
      { type: "run_coins", target: 1800, label: "Collect 1,800 coins in one run" },
      { type: "portals", target: 2, label: "Pass through 2 Theme Portals" },
      { type: "slides", target: 30, label: "Slide 30 times" },
      { type: "run_score", target: 85000, label: "Score 85,000 in one run" },
      { type: "open_box", target: 5, label: "Open 5 Mystery Boxes" },
      { type: "total_coins", target: 10000, label: "Collect 10,000 coins total" },
      { type: "run_coins", target: 2500, label: "Collect 2,500 coins in one run" },
      { type: "magnets", target: 6, label: "Pick up 6 Coin Magnets" },
      { type: "portals", target: 3, label: "Pass through 3 Theme Portals" },
      { type: "run_score", target: 110000, label: "Score 1,10,000 in one run" },
      { type: "jumps", target: 65, label: "Jump 65 times" },
      { type: "open_box", target: 6, label: "Open 6 Mystery Boxes" },
      { type: "run_coins", target: 3500, label: "Collect 3,500 coins in one run" },
      { type: "total_coins", target: 20000, label: "Collect 20,000 coins total" },
      { type: "run_score", target: 150000, label: "Score 1,50,000 in one run" }
    ];
    return raw.slice(0, TOTAL_MISSIONS_COUNT).map(function (m, idx) {
      return {
        id: "m_" + (idx + 1),
        index: idx,
        type: m.type,
        target: m.target,
        label: m.label
      };
    });
  }

  const ALL_35_MISSIONS = build35Missions();

  const STORE_ITEMS = {
    colors: CUSTOM_PAINT_COLOURS,
    characters: CUSTOM_PAINT_COLOURS,
    trails: [
      { id: "none_trail", name: "Clean", price: 0, desc: "No ring", color: 0x38bdf8 },
      { id: "ember_trail", name: "Ember", price: 90, desc: "Gold accent", color: 0xfb923c },
      { id: "void_trail", name: "Void", price: 200, desc: "Violet accent", color: 0xa855f7 }
    ],
    skills: [
      { id: "eye_core_1", name: "Core", price: 0, desc: "1.0x", eyeGainMult: 1, obsessionMult: 1.5 },
      { id: "eye_overdrive", name: "Overdrive", price: 180, desc: "1.3x", eyeGainMult: 1.3, obsessionMult: 1.75 },
      { id: "obsession_surge", name: "Surge", price: 320, desc: "2.0x", eyeGainMult: 1.45, obsessionMult: 2.0 }
    ]
  };

  const MAX_REVIVES_PER_RUN = 2;
  const STORAGE_KEY = "sky_pulse_bmw_glb_final_v25";

  function generateClientPlayerId() {
    const rnd = Math.random().toString(36).slice(2, 10);
    return "sp_" + rnd;
  }

  const ProfileService = {
    data: {
      playerId: "",
      playerName: "Runner",
      contact: "",
      level: 1,
      bestScore: 0,
      totalCoins: 0,
      totalDiamonds: 0,
      soundEnabled: true,
      voiceEnabled: false,
      voicePack: "muted",
      ownedIds: ["bmw_paint_1", "none_trail", "eye_core_1"],
      equippedCharacter: "bmw_paint_1",
      equippedTrail: "none_trail",
      equippedSkill: "eye_core_1",
      missionLevel: 1,
      completedMissionIds: [],
      missionProgress: {},
      lastFreeBoxAt: 0,
      lastLoginRewardAt: 0,
      loginStreakDay: 0,
      boxesOpenedTotal: 0,
      boosterStock: 0,
      wordIndex: 0,
      wordLetterIndex: 0,
      endRunMysteryBoxes: 0
    },
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) this.data = Object.assign({}, this.data, JSON.parse(raw));
        if (!this.data.playerId || typeof this.data.playerId !== "string") {
          this.data.playerId = generateClientPlayerId();
        }
        if (typeof this.data.contact !== "string") {
          this.data.contact = "";
        }
        if (typeof this.data.soundEnabled !== "boolean") {
          this.data.soundEnabled = true;
        }
        this.data.voiceEnabled = false;
        this.data.voicePack = "muted";

        if (!Number.isFinite(this.data.level) || this.data.level < 1) {
          this.data.level = 1;
        } else {
          this.data.level = Math.floor(this.data.level);
        }
        if (!Number.isFinite(this.data.missionLevel) || this.data.missionLevel < 1) {
          this.data.missionLevel = 1;
        }
        if (!Number.isFinite(this.data.boosterStock) || this.data.boosterStock < 0) {
          this.data.boosterStock = 0;
        } else {
          this.data.boosterStock = Math.floor(this.data.boosterStock);
        }
        if (!Number.isFinite(this.data.lastLoginRewardAt)) {
          this.data.lastLoginRewardAt = 0;
        }
        if (!Number.isFinite(this.data.loginStreakDay) || this.data.loginStreakDay < 0) {
          this.data.loginStreakDay = 0;
        } else {
          this.data.loginStreakDay = Math.floor(this.data.loginStreakDay);
        }
        if (!Number.isFinite(this.data.wordIndex) || this.data.wordIndex < 0) {
          this.data.wordIndex = 0;
        } else {
          this.data.wordIndex = Math.floor(this.data.wordIndex) % WORD_MEANINGS_LIST.length;
        }
        const activeWordObj = WORD_MEANINGS_LIST[this.data.wordIndex] || WORD_MEANINGS_LIST[0];
        if (!Number.isFinite(this.data.wordLetterIndex) || this.data.wordLetterIndex < 0) {
          this.data.wordLetterIndex = 0;
        } else {
          this.data.wordLetterIndex = Math.min(
            activeWordObj.word.length - 1,
            Math.floor(this.data.wordLetterIndex)
          );
        }
        if (!Number.isFinite(this.data.endRunMysteryBoxes) || this.data.endRunMysteryBoxes < 0) {
          this.data.endRunMysteryBoxes = 0;
        } else {
          this.data.endRunMysteryBoxes = Math.floor(this.data.endRunMysteryBoxes);
        }
        if (!Array.isArray(this.data.completedMissionIds)) {
          this.data.completedMissionIds = [];
        }
        if (!this.data.missionProgress || typeof this.data.missionProgress !== "object") {
          this.data.missionProgress = {};
        }
        if (!Number.isFinite(this.data.lastFreeBoxAt)) {
          this.data.lastFreeBoxAt = 0;
        }
        if (this.data.ownedIds.indexOf("bmw_paint_1") === -1) {
          this.data.ownedIds.push("bmw_paint_1");
        }
        const validPaint = CUSTOM_PAINT_COLOURS.some(function (c) {
          return c.id === this.data.equippedCharacter;
        }, this);
        if (!validPaint) {
          this.data.equippedCharacter = "bmw_paint_1";
        }
      } catch (e) {}
    },
    save() {
      this.data.voiceEnabled = false;
      this.data.voicePack = "muted";
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {}
      this.syncToServer();
    },
    async loginOrSync(playerName, contactValue) {
      const clean = (playerName || "").trim().slice(0, 18) || "Runner";
      const contactClean = (contactValue || "").trim().slice(0, 64);
      const isNewContact = contactClean && contactClean.toLowerCase() !== (this.data.contact || "").toLowerCase();

      this.data.playerName = clean;
      if (contactClean) {
        this.data.contact = contactClean;
      }
      if (!this.data.playerId) {
        this.data.playerId = generateClientPlayerId();
      }
      this.data.voiceEnabled = false;
      this.data.voicePack = "muted";

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {}

      try {
        const res = await fetch(API_BASE_URL + "/api/profile/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            playerId: isNewContact ? "" : this.data.playerId,
            playerName: clean,
            contact: this.data.contact,
            profile: this.data
          })
        });
        if (res.ok) {
          const payload = await res.json();
          if (payload && payload.profile) {
            const keepSound = typeof payload.profile.soundEnabled === "boolean"
              ? payload.profile.soundEnabled
              : this.data.soundEnabled;
            this.data = Object.assign({}, this.data, payload.profile, {
              playerId: payload.playerId || payload.profile.playerId || this.data.playerId,
              playerName: payload.playerName || clean,
              contact: payload.profile.contact || this.data.contact,
              soundEnabled: keepSound,
              voiceEnabled: false,
              voicePack: "muted"
            });
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
            } catch (e) {}
          }
        }
      } catch (e) {}
      syncUI();
      refreshLiveChampionBanner();
    },
    async syncToServer() {
      try {
        await fetch(API_BASE_URL + "/api/profile/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            playerId: this.data.playerId,
            playerName: this.data.playerName,
            contact: this.data.contact,
            profile: this.data
          })
        });
      } catch (e) {}
    }
  };
  ProfileService.load();

  let liveTopOne = null;
  let liveMyRank = null;
  let championBannerEl = null;

  function ensureLoginContactInput() {
    if (!loginForm || document.getElementById("playerContactInput")) return;
    const contactInput = document.createElement("input");
    contactInput.id = "playerContactInput";
    contactInput.type = "text";
    contactInput.placeholder = "Email or Mobile Number (save account)";
    contactInput.autocomplete = "email tel";
    contactInput.value = ProfileService.data.contact || "";
    contactInput.style.cssText = [
      "width:100%",
      "margin-top:8px",
      "padding:10px 12px",
      "border-radius:10px",
      "border:1px solid rgba(148,163,184,0.35)",
      "background:rgba(15,23,42,0.85)",
      "color:#f8fafc",
      "font-size:13px",
      "box-sizing:border-box"
    ].join(";");

    if (playerNameInput && playerNameInput.parentElement) {
      playerNameInput.insertAdjacentElement("afterend", contactInput);
    } else {
      loginForm.insertBefore(contactInput, loginForm.firstChild);
    }
  }

  function renderChampionBanner() {
    if (!championBannerEl) return;
    if (!liveTopOne) {
      championBannerEl.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:#cbd5e1;">' +
          '<span>👑 <b>#1 CHAMPION:</b> Abhi koi record nahi</span>' +
          '<span style="color:#38bdf8;font-weight:800;">ID: ' + (ProfileService.data.playerId || "sp_runner") + "</span>" +
        "</div>";
      return;
    }

    const isChampMe =
      liveTopOne.playerId && liveTopOne.playerId === ProfileService.data.playerId;
    const rankLabel = liveMyRank ? "#" + liveMyRank : "50+";

    championBannerEl.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;">' +
        '<div style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
          '<span style="color:#fde047;font-weight:900;">👑 #1: ' + liveTopOne.playerName + "</span>" +
          (isChampMe ? ' <span style="color:#4ade80;font-weight:900;">(YOU)</span>' : "") +
          '<span style="color:#94a3b8;font-size:10px;"> • ' + (liveTopOne.playerId || "") + "</span>" +
        "</div>" +
        '<div style="white-space:nowrap;font-weight:900;color:#4ade80;">' +
          formatCoins(liveTopOne.bestScore) +
          ' <span style="color:#38bdf8;font-size:10px;">• You ' + rankLabel + "</span>" +
        "</div>" +
      "</div>";
  }

  async function refreshLiveChampionBanner() {
    try {
      const url =
        API_BASE_URL +
        "/api/leaderboard?limit=50&sort=score&playerId=" +
        encodeURIComponent(ProfileService.data.playerId || "") +
        "&player=" +
        encodeURIComponent(ProfileService.data.playerName || "");
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok) {
        liveTopOne = data.topOne || (Array.isArray(data.entries) ? data.entries[0] : null);
        if (typeof data.myRank === "number") liveMyRank = data.myRank;
        renderChampionBanner();
      }
    } catch (e) {}
  }

  function isDailyLoginRewardClaimable() {
    const last = Number(ProfileService.data.lastLoginRewardAt || 0);
    return Date.now() - last >= LOGIN_REWARD_COOLDOWN_MS;
  }

  function getTodayLoginRewardConfig() {
    const streak = Math.max(0, Math.floor(ProfileService.data.loginStreakDay || 0));
    const idx = streak % DAILY_LOGIN_REWARDS.length;
    return DAILY_LOGIN_REWARDS[idx];
  }

  function claimDailyLoginReward() {
    if (!isDailyLoginRewardClaimable()) return;
    const cfg = getTodayLoginRewardConfig();
    ProfileService.data.lastLoginRewardAt = Date.now();
    ProfileService.data.loginStreakDay = Number(ProfileService.data.loginStreakDay || 0) + 1;
    ProfileService.data.totalCoins = (ProfileService.data.totalCoins || 0) + (cfg.coins || 0);
    ProfileService.data.totalDiamonds = (ProfileService.data.totalDiamonds || 0) + (cfg.diamonds || 0);
    ProfileService.data.boosterStock = (ProfileService.data.boosterStock || 0) + (cfg.boosters || 0);
    ProfileService.save();
    AudioEngine.sfxMysteryReveal();
    triggerScreenFlash("rgba(74, 222, 128, 0.3)");
    showMissionToast("🎁 Day " + cfg.day + " Reward Claimed: " + cfg.label + "!");
    syncUI();
  }

  function getCurrentWordEntry() {
    const idx = Math.max(0, Math.floor(ProfileService.data.wordIndex || 0)) % WORD_MEANINGS_LIST.length;
    return WORD_MEANINGS_LIST[idx];
  }

  function getNextTargetLetterChar() {
    const entry = getCurrentWordEntry();
    const lIdx = Math.max(0, Math.min(entry.word.length - 1, Math.floor(ProfileService.data.wordLetterIndex || 0)));
    return entry.word.charAt(lIdx);
  }

  function renderWordProgressBadge() {
    const entry = getCurrentWordEntry();
    const lIdx = Math.max(0, Math.min(entry.word.length, Math.floor(ProfileService.data.wordLetterIndex || 0)));
    let out = "";
    for (let i = 0; i < entry.word.length; i++) {
      const ch = entry.word.charAt(i);
      out += i < lIdx ? "[" + ch + "]" : ch;
    }
    return out + " (" + entry.meaning + ")";
  }

  function onWordLetterCollected(collectedChar) {
    const entry = getCurrentWordEntry();
    const expected = getNextTargetLetterChar();
    if (collectedChar !== expected) return;

    const nextIdx = (ProfileService.data.wordLetterIndex || 0) + 1;
    if (nextIdx >= entry.word.length) {
      ProfileService.data.endRunMysteryBoxes = (ProfileService.data.endRunMysteryBoxes || 0) + 1;
      ProfileService.data.wordIndex = ((ProfileService.data.wordIndex || 0) + 1) % WORD_MEANINGS_LIST.length;
      ProfileService.data.wordLetterIndex = 0;
      ProfileService.save();
      AudioEngine.sfxMysteryReveal();
      showMissionToast("📖 " + entry.word + " Complete! Mystery Box Ready at Run End!");
    } else {
      ProfileService.data.wordLetterIndex = nextIdx;
      ProfileService.save();
      AudioEngine.sfxCoin();
      showMissionToast("🔤 Got '" + collectedChar + "' • Next: " + getNextTargetLetterChar() + " (" + renderWordProgressBadge() + ")");
    }
    updateHud();
    syncUI();
  }

  function getScoreMultiplier() {
    return Math.max(1, Math.floor(ProfileService.data.missionLevel || 1));
  }

  function getActiveMissionSet() {
    const startIdx = ((ProfileService.data.missionLevel || 1) - 1) * 3;
    if (startIdx >= ALL_35_MISSIONS.length) return [];
    return ALL_35_MISSIONS.slice(startIdx, startIdx + 3);
  }

  function isMissionDone(mId) {
    return ProfileService.data.completedMissionIds.indexOf(mId) !== -1;
  }

  function getMissionCurrentValue(m) {
    if (isMissionDone(m.id)) return m.target;
    const saved = Number(ProfileService.data.missionProgress[m.id] || 0);
    if (m.type === "run_coins") return Math.max(saved, Math.floor(runCoins));
    if (m.type === "run_score") return Math.max(saved, Math.floor(score));
    return saved;
  }

  let missionToastEl = null;
  let missionToastTimer = null;
  let screenFlashEl = null;
  let screenFlashTimer = null;

  function triggerScreenFlash(colorRgba) {
    if (!screenFlashEl) {
      screenFlashEl = document.createElement("div");
      screenFlashEl.style.cssText = [
        "position:fixed",
        "inset:0",
        "z-index:210",
        "pointer-events:none",
        "opacity:0",
        "transition:opacity 0.22s ease-out"
      ].join(";");
      document.body.appendChild(screenFlashEl);
    }
    screenFlashEl.style.background = colorRgba || "rgba(250, 204, 21, 0.34)";
    screenFlashEl.style.opacity = "1";
    if (screenFlashTimer) clearTimeout(screenFlashTimer);
    screenFlashTimer = setTimeout(function () {
      if (screenFlashEl) screenFlashEl.style.opacity = "0";
    }, 140);
  }

  function showMissionToast(text) {
    if (!missionToastEl) {
      missionToastEl = document.createElement("div");
      missionToastEl.style.cssText = [
        "position:fixed",
        "top:64px",
        "left:50%",
        "transform:translateX(-50%) translateY(-10px)",
        "z-index:200",
        "background:linear-gradient(135deg,#0f172a,#1e293b)",
        "border:1px solid #38bdf8",
        "color:#f8fafc",
        "padding:8px 16px",
        "border-radius:999px",
        "font-size:12px",
        "font-weight:800",
        "max-width:92vw",
        "text-align:center",
        "box-shadow:0 10px 26px rgba(0,0,0,0.45)",
        "opacity:0",
        "pointer-events:none",
        "transition:opacity 0.25s ease, transform 0.25s ease"
      ].join(";");
      document.body.appendChild(missionToastEl);
    }
    missionToastEl.textContent = text;
    missionToastEl.style.opacity = "1";
    missionToastEl.style.transform = "translateX(-50%) translateY(0)";
    if (missionToastTimer) clearTimeout(missionToastTimer);
    missionToastTimer = setTimeout(function () {
      if (missionToastEl) {
        missionToastEl.style.opacity = "0";
        missionToastEl.style.transform = "translateX(-50%) translateY(-10px)";
      }
    }, 2400);
  }

  function advanceMissionLevelIfSetCompleted() {
    const updatedSet = getActiveMissionSet();
    if (updatedSet.length > 0 && updatedSet.every(function (m) { return isMissionDone(m.id); })) {
      const maxMissionLevel = Math.ceil(ALL_35_MISSIONS.length / 3);
      if ((ProfileService.data.missionLevel || 1) <= maxMissionLevel) {
        ProfileService.data.missionLevel = (ProfileService.data.missionLevel || 1) + 1;
        AudioEngine.sfxMysteryReveal();
        showMissionToast("🔥 Multiplier Upgraded to " + getScoreMultiplier() + "x!");
        return true;
      }
    }
    return false;
  }

  function recordMissionEvent(type, amount, isAbsolute) {
    const activeSet = getActiveMissionSet();
    if (!activeSet.length) return;
    let changed = false;

    for (let i = 0; i < activeSet.length; i++) {
      const m = activeSet[i];
      if (isMissionDone(m.id)) continue;
      const matchesType = m.type === type || (type === "open_free_box" && m.type === "open_box");
      if (!matchesType) continue;

      const prev = Number(ProfileService.data.missionProgress[m.id] || 0);
      const next = isAbsolute ? Math.max(prev, amount) : prev + amount;
      if (next !== prev) {
        ProfileService.data.missionProgress[m.id] = next;
        changed = true;
      }
      if (next >= m.target) {
        ProfileService.data.missionProgress[m.id] = m.target;
        ProfileService.data.completedMissionIds.push(m.id);
        changed = true;
        AudioEngine.sfxCoin();
        showMissionToast("🎯 Mission Complete: " + m.label);
      }
    }

    if (advanceMissionLevelIfSetCompleted()) {
      changed = true;
    }

    if (changed) {
      ProfileService.save();
      syncUI();
    }
  }

  function skipMissionById(missionId) {
    if (!missionId || isMissionDone(missionId)) return;
    if ((ProfileService.data.totalCoins || 0) < MISSION_SKIP_COIN_COST) {
      showMissionToast("⚠️ Need " + formatCoins(MISSION_SKIP_COIN_COST) + " 🪙 to skip");
      return;
    }
    const targetObj = ALL_35_MISSIONS.find(function (m) { return m.id === missionId; });
    ProfileService.data.totalCoins -= MISSION_SKIP_COIN_COST;
    ProfileService.data.completedMissionIds.push(missionId);
    if (targetObj) {
      ProfileService.data.missionProgress[missionId] = targetObj.target;
    }
    advanceMissionLevelIfSetCompleted();
    ProfileService.save();
    AudioEngine.sfxCoin();
    showMissionToast("⏭️ Mission Skipped (-" + formatCoins(MISSION_SKIP_COIN_COST) + " 🪙)");
    syncUI();
  }

  function isFreeBoxReady() {
    const last = Number(ProfileService.data.lastFreeBoxAt || 0);
    return Date.now() - last >= FREE_BOX_COOLDOWN_MS;
  }

  function formatRemainingTime(ms) {
    const sec = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return (
      String(h).padStart(2, "0") + "h " +
      String(m).padStart(2, "0") + "m " +
      String(s).padStart(2, "0") + "s"
    );
  }

  let storeGlbHostEl = null;
  let storeGlbRenderer = null;
  let storeGlbScene = null;
  let storeGlbCamera = null;
  let storeGlbCarRig = null;
  let storeStickyHeaderEl = null;
  let storeEquippedBarEl = null;
  let storePreviewBarEl = null;

  let crateModalOverlayEl = null;
  let crate3DHostEl = null;
  let crate3DRenderer = null;
  let crate3DScene = null;
  let crate3DCamera = null;
  let crate3DGroup = null;
  let crate3DLidPivot = null;
  let crate3DRingMesh = null;
  let crateBurstSparks3D = [];
  let crateTapBtnEl = null;
  let crateResultCardEl = null;
  let crateClaimNextBtnEl = null;
  let crateCloseBtnEl = null;
  let crateModalOpen = false;
  let crateBurstPhase = 0;
  let crateTapLocked = false;
  let cratePendingMode = "free";
  let mysteryCooldownTimerId = null;

  let missionPageOverlayEl = null;
  let missionPageBodyEl = null;
  let missionPageOpen = false;
  let pauseMissionBarEl = null;
  let boosterStoreAreaBoxEl = null;
  let boosterTriggerBtnEl = null;
  let gameOverWordRewardBarEl = null;

  let leaderboardPageOverlayEl = null;
  let leaderboardPageBodyEl = null;
  let leaderboardPageOpen = false;
  let leaderboardSortMode = "score";

  let circleWrapEl = null;
  let circleRingEl = null;
  let circleNumEl = null;
  let circleLoseLobbyBtn = null;

  let doubleCoinsBarEl = null;
  let doubleCoinsBtn = null;

  let circleIntervalId = null;
  let circleSecondsLeft = REVIVE_CIRCLE_SECONDS;
  let posterRevealTimerId = null;
  let countUpRafId = null;
  let doubleCoinsClaimed = false;

  let gameState = "loading";
  let activeStoreTab = "colors";
  let previewPaintId = null;
  let score = 0;
  let levelUpsInRun = 0;
  let runCoins = 0;
  let lampMagnetTimer = 0;
  let prevLampMagnetTimer = 0;
  let boosterTimer = 0;
  let boosterUsesInRun = 0;
  let tyreJumpTimer = 0;
  let nextTyreScoreMilestone = 6000;
  let nextLampScoreMilestone = 8500;
  let nextWordLetterScoreMilestone = 5500;
  let revivesUsed = 0;
  let eyePower = 25;
  let eyeFocusTimer = 0;
  let obsessionMeter = 0;
  let obsessionActive = false;
  let speed = 31;
  let spawnTimer = 0.85;
  let rareDiamondSpawnedInBand = false;
  let shakeTimer = 0;
  let lobbyOrbitAngle = 0.45;
  let adTimerId = null;

  const player = {
    targetLane: 1,
    laneX: LANE_X[1],
    y: 0,
    vy: 0,
    isJumping: false,
    isSliding: false,
    slideTimer: 0,
    invulnTimer: 0
  };

  async function submitScoreToLeaderboard(runScoreVal, runCoinsVal, runLevelVal) {
    try {
      const res = await fetch(API_BASE_URL + "/api/score/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerId: ProfileService.data.playerId,
          playerName: ProfileService.data.playerName || "Runner",
          contact: ProfileService.data.contact || "",
          score: Math.floor(runScoreVal || 0),
          coins: Math.floor(runCoinsVal || 0),
          level: Math.floor(runLevelVal || 1),
          profile: ProfileService.data
        })
      });
      if (res.ok) {
        const payload = await res.json();
        if (payload && payload.ok) {
          if (payload.topOne) liveTopOne = payload.topOne;
          if (typeof payload.myRank === "number") liveMyRank = payload.myRank;
          renderChampionBanner();
        }
      }
    } catch (e) {}
  }

  function ensureLeaderboardPage() {
    if (leaderboardPageOverlayEl) return;

    leaderboardPageOverlayEl = document.createElement("div");
    leaderboardPageOverlayEl.id = "dedicatedLeaderboardPage";
    leaderboardPageOverlayEl.style.cssText = [
      "display:none",
      "position:fixed",
      "inset:0",
      "z-index:175",
      "background:rgba(2,6,23,0.86)",
      "backdrop-filter:blur(5px)",
      "align-items:center",
      "justify-content:center",
      "padding:14px",
      "overflow-y:auto"
    ].join(";");

    leaderboardPageBodyEl = document.createElement("div");
    leaderboardPageBodyEl.style.cssText = [
      "width:100%",
      "max-width:410px",
      "max-height:88vh",
      "overflow-y:auto",
      "border-radius:18px",
      "padding:13px 14px",
      "background:linear-gradient(160deg,#0f172a,#1e293b)",
      "border:1px solid rgba(250,204,21,0.48)",
      "box-shadow:0 20px 44px rgba(0,0,0,0.75)",
      "color:#f8fafc",
      "text-align:left"
    ].join(";");

    leaderboardPageOverlayEl.appendChild(leaderboardPageBodyEl);
    document.body.appendChild(leaderboardPageOverlayEl);
  }

  function closeLeaderboardPage() {
    leaderboardPageOpen = false;
    if (leaderboardPageOverlayEl) leaderboardPageOverlayEl.style.display = "none";
  }

  async function renderLeaderboardPageContent() {
    ensureLeaderboardPage();
    if (!leaderboardPageBodyEl) return;

    const currentPlayer = ProfileService.data.playerName || "Runner";
    const currentId = ProfileService.data.playerId || "";

    leaderboardPageBodyEl.innerHTML = [
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid rgba(148,163,184,0.2);">',
      '<span style="font-size:13px;font-weight:900;color:#fde047;">🏆 LIVE TOP 50 LEADERBOARD</span>',
      '<div style="display:flex;align-items:center;gap:6px;">',
      '<button type="button" id="refreshLeaderboardBtn" style="padding:3px 8px;border-radius:8px;border:1px solid rgba(56,189,248,0.4);background:rgba(15,23,42,0.9);color:#7dd3fc;font-size:10px;font-weight:800;cursor:pointer;">↻</button>',
      '<button type="button" id="closeLeaderboardPageBtn" style="padding:3px 9px;border-radius:8px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;font-size:11px;font-weight:900;cursor:pointer;">✕</button>',
      "</div>",
      "</div>",
      '<div id="championSpotlightBox" style="margin-top:8px;padding:8px 10px;border-radius:12px;background:linear-gradient(135deg,rgba(250,204,21,0.16),rgba(15,23,42,0.92));border:1px solid rgba(250,204,21,0.5);font-size:11px;color:#fde047;font-weight:800;">👑 Loading #1 Champion...</div>',
      '<div style="display:flex;gap:6px;margin-top:8px;">',
      '<button type="button" data-lb-sort="score" style="flex:1;padding:6px 8px;border-radius:9px;border:1px solid ' +
        (leaderboardSortMode === "score" ? "#facc15" : "rgba(148,163,184,0.28)") +
        ";background:" +
        (leaderboardSortMode === "score" ? "rgba(250,204,21,0.2)" : "rgba(2,6,23,0.75)") +
        ";color:" +
        (leaderboardSortMode === "score" ? "#fde047" : "#cbd5e1") +
        ';font-size:10px;font-weight:800;cursor:pointer;">⚡ Best Score</button>',
      '<button type="button" data-lb-sort="coins" style="flex:1;padding:6px 8px;border-radius:9px;border:1px solid ' +
        (leaderboardSortMode === "coins" ? "#facc15" : "rgba(148,163,184,0.28)") +
        ";background:" +
        (leaderboardSortMode === "coins" ? "rgba(250,204,21,0.2)" : "rgba(2,6,23,0.75)") +
        ";color:" +
        (leaderboardSortMode === "coins" ? "#fde047" : "#cbd5e1") +
        ';font-size:10px;font-weight:800;cursor:pointer;">🪙 Coins</button>',
      '<button type="button" data-lb-sort="level" style="flex:1;padding:6px 8px;border-radius:9px;border:1px solid ' +
        (leaderboardSortMode === "level" ? "#facc15" : "rgba(148,163,184,0.28)") +
        ";background:" +
        (leaderboardSortMode === "level" ? "rgba(250,204,21,0.2)" : "rgba(2,6,23,0.75)") +
        ";color:" +
        (leaderboardSortMode === "level" ? "#fde047" : "#cbd5e1") +
        ';font-size:10px;font-weight:800;cursor:pointer;">📈 Level</button>',
      "</div>",
      '<div id="leaderboardRowsContainer" style="margin-top:10px;padding:14px;text-align:center;font-size:12px;color:#94a3b8;">Loading Top 50...</div>'
    ].join("");

    const closeBtn = leaderboardPageBodyEl.querySelector("#closeLeaderboardPageBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeLeaderboardPage);

    const refBtn = leaderboardPageBodyEl.querySelector("#refreshLeaderboardBtn");
    if (refBtn) refBtn.addEventListener("click", renderLeaderboardPageContent);

    leaderboardPageBodyEl.querySelectorAll("[data-lb-sort]").forEach(function (b) {
      b.addEventListener("click", function () {
        leaderboardSortMode = b.getAttribute("data-lb-sort") || "score";
        renderLeaderboardPageContent();
      });
    });

    const spotBox = leaderboardPageBodyEl.querySelector("#championSpotlightBox");
    const rowsHost = leaderboardPageBodyEl.querySelector("#leaderboardRowsContainer");
    if (!rowsHost) return;

    try {
      const res = await fetch(
        API_BASE_URL +
          "/api/leaderboard?limit=50&sort=" +
          encodeURIComponent(leaderboardSortMode) +
          "&playerId=" +
          encodeURIComponent(currentId) +
          "&player=" +
          encodeURIComponent(currentPlayer)
      );
      const data = await res.json();
      const entries = Array.isArray(data.entries) ? data.entries.slice(0, 50) : [];
      const champ = data.topOne || entries[0] || null;
      if (champ) liveTopOne = champ;

      if (spotBox) {
        if (champ) {
          spotBox.innerHTML =
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
              '<span>👑 TOP #1: ' + champ.playerName + ' <span style="font-size:9px;color:#cbd5e1;">(' + (champ.playerId || "") + ")</span></span>" +
              '<span style="color:#4ade80;">⚡ ' + formatCoins(champ.bestScore) + "</span>" +
            "</div>";
        } else {
          spotBox.textContent = "👑 TOP #1: Abhi koi champion set nahi hai";
        }
      }

      if (!entries.length) {
        rowsHost.style.textAlign = "center";
        rowsHost.innerHTML =
          '<div style="padding:12px;color:#94a3b8;">Abhi koi score nahi hai. Ek run khelo aur #1 bano!</div>';
        return;
      }

      rowsHost.style.textAlign = "left";
      rowsHost.style.padding = "0";

      const topHtml = entries.map(function (item) {
        const isMe =
          (currentId && item.playerId === currentId) ||
          String(item.playerName || "").toLowerCase() === currentPlayer.trim().toLowerCase();
        const isChampRow = item.rank === 1;
        const medal =
          item.rank === 1 ? "👑 #1" : item.rank === 2 ? "🥈 #2" : item.rank === 3 ? "🥉 #3" : "#" + item.rank;
        const metricText =
          leaderboardSortMode === "coins"
            ? "🪙 " + formatCoins(item.totalCoins)
            : leaderboardSortMode === "level"
              ? "Lv." + item.level + " • " + formatCoins(item.bestScore)
              : formatCoins(item.bestScore);

        const rowBg = isChampRow
          ? "rgba(250,204,21,0.14)"
          : isMe
            ? "rgba(56,189,248,0.2)"
            : "rgba(2,6,23,0.72)";
        const rowBorder = isChampRow
          ? "rgba(250,204,21,0.55)"
          : isMe
            ? "#38bdf8"
            : "rgba(148,163,184,0.16)";

        return [
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;margin-bottom:5px;border-radius:11px;background:' +
            rowBg +
            ";border:1px solid " +
            rowBorder +
            ';font-size:11px;">',
          '<span style="font-weight:900;color:#fde047;min-width:44px;">' + medal + "</span>",
          '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">',
          '<span style="font-weight:800;color:#f8fafc;">' + item.playerName + "</span>",
          (isMe ? ' <span style="font-size:9px;color:#38bdf8;font-weight:900;">(YOU)</span>' : ""),
          ' <span style="font-size:9px;color:#64748b;">' + (item.playerId || "") + "</span>",
          "</span>",
          '<span style="font-weight:900;color:#4ade80;white-space:nowrap;">' + metricText + "</span>",
          "</div>"
        ].join("");
      }).join("");

      const inTop50 = entries.some(function (e) {
        return (
          (currentId && e.playerId === currentId) ||
          String(e.playerName || "").toLowerCase() === currentPlayer.trim().toLowerCase()
        );
      });

      let bottomPlayerCard = "";
      if (!inTop50) {
        const exactRank = Number(data.myRank) > 0 ? Number(data.myRank) : 51;
        const myBest = data.myEntry ? Number(data.myEntry.bestScore || 0) : Number(ProfileService.data.bestScore || 0);
        const myLvl = data.myEntry ? Number(data.myEntry.level || 1) : Number(ProfileService.data.level || 1);

        bottomPlayerCard = [
          '<div style="margin-top:8px;padding:8px 10px;border-radius:12px;background:rgba(15,23,42,0.96);border:1px solid rgba(56,189,248,0.55);font-size:11px;">',
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">',
          '<span style="font-size:9px;font-weight:900;color:#38bdf8;letter-spacing:0.5px;">50+ RANK • YOUR POSITION (' + currentId + ")</span>",
          '<span style="font-size:10px;font-weight:900;color:#fde047;">Rank #' + exactRank + "</span>",
          "</div>",
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">',
          '<span style="font-weight:800;color:#f8fafc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
            currentPlayer +
            " (YOU)</span>",
          '<span style="font-weight:900;color:#4ade80;white-space:nowrap;">' +
            formatCoins(myBest) +
            " • Lv." +
            myLvl +
            "</span>",
          "</div>",
          "</div>"
        ].join("");
      }

      rowsHost.innerHTML = topHtml + bottomPlayerCard;
    } catch (e) {
      rowsHost.style.textAlign = "center";
      rowsHost.innerHTML =
        '<div style="padding:12px;color:#f87171;">Server connect nahi ho pa raha—check karein <code>server.py</code> chal raha hai ya nahi.</div>';
    }
  }

  function openLeaderboardPage() {
    ensureLeaderboardPage();
    closeMissionPage();
    setLobbySettingsOpen(false);
    leaderboardPageOpen = true;
    if (leaderboardPageOverlayEl) leaderboardPageOverlayEl.style.display = "flex";
    renderLeaderboardPageContent();
  }

  function runAdThenOpenFreeCrate() {
    AudioEngine.init();
    if (crateModalOpen) closeMysteryCrateModal();
    clearPosterTimers();
    stopReviveCircleTimer();
    clearActiveAdTimer();

    const prevGameState = gameState === "ad" ? "welcome" : gameState;
    gameState = "ad";
    showScreen("ad");

    let elapsed = 0;
    const totalMs = 2000;
    const stepMs = 60;
    if (adProgressBar) adProgressBar.style.width = "0%";
    if (adCountdownText) adCountdownText.textContent = "Ad 2s...";

    adTimerId = setInterval(function () {
      elapsed += stepMs;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      const secLeft = Math.max(1, Math.ceil((totalMs - elapsed) / 1000));
      if (adProgressBar) adProgressBar.style.width = pct + "%";
      if (adCountdownText) adCountdownText.textContent = "Ad " + secLeft + "s...";
      if (elapsed >= totalMs) {
        clearActiveAdTimer();
        ProfileService.data.lastFreeBoxAt = Date.now() - FREE_BOX_COOLDOWN_MS;
        ProfileService.save();
        gameState = prevGameState;
        showScreen(prevGameState);
        openMysteryCrateModal("free");
      }
    }, stepMs);
  }

  function buyOrActivate2xBooster() {
    if (gameState !== "playing") return;
    if (boosterTimer > 0) {
      showMissionToast("⚡ 2x Booster already active!");
      return;
    }
    if (boosterUsesInRun >= MAX_BOOSTER_USES_PER_RUN) {
      showMissionToast("⛔ Max " + MAX_BOOSTER_USES_PER_RUN + " Booster uses reached in this run");
      return;
    }

    if ((ProfileService.data.boosterStock || 0) > 0) {
      ProfileService.data.boosterStock -= 1;
    } else {
      if ((ProfileService.data.totalCoins || 0) < BOOSTER_PRICE) {
        showMissionToast("⚠️ Need " + BOOSTER_PRICE + " 🪙 for 2x Booster");
        return;
      }
      ProfileService.data.totalCoins -= BOOSTER_PRICE;
    }

    boosterUsesInRun += 1;
    boosterTimer = BOOSTER_DURATION;
    player.invulnTimer = Math.max(player.invulnTimer, 0.35);
    ProfileService.save();
    AudioEngine.sfxMysteryReveal();
    triggerScreenFlash("rgba(251, 146, 60, 0.28)");
    if (playerGroup) {
      spawnBurstParticles(new window.THREE.Vector3(player.laneX, player.y + 1.0, 0), 0xfb923c, 26);
    }
    showMissionToast(
      "🚀 2X BOOSTER ON (" + boosterUsesInRun + "/" + MAX_BOOSTER_USES_PER_RUN + " used)!"
    );
    updateHud();
    syncUI();
  }

  function smashTreeWithBooster(obsIdx) {
    const obs = obstacles3D[obsIdx];
    if (!obs) return;
    const smashPos = obs.mesh.position.clone();
    smashPos.y = 1.2;
    if (scene && obs.mesh) scene.remove(obs.mesh);
    obstacles3D.splice(obsIdx, 1);

    boosterTimer = 0;
    shakeTimer = 0.36;
    player.invulnTimer = Math.max(player.invulnTimer, 1.15);
    score += 120 * getScoreMultiplier();
    checkAndApply30kLevelUp();
    spawnBurstParticles(smashPos, 0xf97316, 28);
    spawnBurstParticles(smashPos, 0x22c55e, 18);
    triggerScreenFlash("rgba(239, 68, 68, 0.32)");
    AudioEngine.sfxMysteryReveal();
    showMissionToast("💥 TREE SMASHED! Booster Broken — Run Continues!");
    updateHud();
    syncUI();
  }

  function setLobbySettingsOpen(open) {
    if (!lobbySettingsPanel) return;
    if (open) {
      lobbySettingsPanel.classList.remove("hidden");
      if (lobbySettingsBtn) lobbySettingsBtn.setAttribute("aria-expanded", "true");
    } else {
      lobbySettingsPanel.classList.add("hidden");
      if (lobbySettingsBtn) lobbySettingsBtn.setAttribute("aria-expanded", "false");
    }
  }

  function openMissionPage() {
    ensureCustomUI();
    closeLeaderboardPage();
    setLobbySettingsOpen(false);
    missionPageOpen = true;
    renderMissionPageContent();
    if (missionPageOverlayEl) missionPageOverlayEl.style.display = "flex";
  }

  function closeMissionPage() {
    missionPageOpen = false;
    if (missionPageOverlayEl) missionPageOverlayEl.style.display = "none";
  }

  function getPaintById(id) {
    return (
      CUSTOM_PAINT_COLOURS.find(function (c) { return c.id === id; }) ||
      CUSTOM_PAINT_COLOURS[0]
    );
  }

  function getEquippedPaint() {
    return getPaintById(ProfileService.data.equippedCharacter);
  }

  function getDisplayedCarPaint() {
    if (gameState === "store" && previewPaintId) {
      return getPaintById(previewPaintId);
    }
    return getEquippedPaint();
  }

  function getEquippedObj(category, key, fallbackId) {
    const list = STORE_ITEMS[category] || [];
    return (
      list.find(function (i) { return i.id === ProfileService.data[key]; }) ||
      list.find(function (i) { return i.id === fallbackId; }) ||
      list[0]
    );
  }

  function getLevelAdjustedSpeed(currentScore) {
    const lvlBonus = Math.max(0, (ProfileService.data.level || 1) - 1) * 1.4;
    return Math.min(82, 31 + lvlBonus + Math.max(0, currentScore) * 0.004);
  }

  function checkAndApply30kLevelUp() {
    const earnedInRun = Math.floor(Math.max(0, score) / LEVEL_SCORE_STEP);
    if (earnedInRun > levelUpsInRun) {
      const diff = earnedInRun - levelUpsInRun;
      levelUpsInRun = earnedInRun;
      ProfileService.data.level = (ProfileService.data.level || 1) + diff;
      ProfileService.save();
    }
  }

  const AudioEngine = {
    ctx: null,
    bgmAudio: null,
    candidateIndex: 0,
    isPlaying: false,

    init() {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) this.ctx = new AC();
        }
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(function () {});
        }
      } catch (e) {}
      this.ensureBgm(true);
    },

    buildAudioElement(srcUrl) {
      const audio = new Audio();
      audio.src = srcUrl;
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.5;
      audio.playsInline = true;

      const self = this;
      audio.addEventListener("playing", function () {
        self.isPlaying = true;
      });
      audio.addEventListener("pause", function () {
        self.isPlaying = false;
      });
      audio.addEventListener("error", function () {
        self.isPlaying = false;
        if (ProfileService.data.soundEnabled && self.candidateIndex + 1 < BGM_CANDIDATES.length) {
          self.candidateIndex += 1;
          const nextUrl = BGM_CANDIDATES[self.candidateIndex];
          self.bgmAudio = self.buildAudioElement(nextUrl);
          self.tryPlayCurrent(false);
        }
      });

      return audio;
    },

    ensureBgm(userInitiated) {
      if (!ProfileService.data.soundEnabled) {
        this.pauseBgm();
        return;
      }
      if (!this.bgmAudio) {
        this.bgmAudio = this.buildAudioElement(BGM_CANDIDATES[self.candidateIndex] || "./background.mpeg");
      }
      this.tryPlayCurrent(Boolean(userInitiated));
    },

    tryPlayCurrent() {
      if (!this.bgmAudio || !ProfileService.data.soundEnabled) return;
      const self = this;
      try {
        this.bgmAudio.muted = false;
        this.bgmAudio.volume = 0.5;
        const p = this.bgmAudio.play();
        if (p && typeof p.then === "function") {
          p.then(function () {
            self.isPlaying = true;
          }).catch(function () {
            self.isPlaying = false;
          });
        }
      } catch (e) {
        self.isPlaying = false;
      }
    },

    pauseBgm() {
      this.isPlaying = false;
      if (this.bgmAudio) {
        try {
          this.bgmAudio.pause();
        } catch (e) {}
      }
    },

    syncBgmState() {
      if (ProfileService.data.soundEnabled) {
        this.ensureBgm(false);
      } else {
        this.pauseBgm();
      }
    },

    toggleSound() {
      ProfileService.data.soundEnabled = !ProfileService.data.soundEnabled;
      ProfileService.save();
      if (ProfileService.data.soundEnabled) {
        this.init();
      } else {
        this.pauseBgm();
      }
      syncUI();
    },

    sfxCoin() {
      if (!ProfileService.data.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(1380, now + 0.09);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      } catch (e) {}
    },

    sfxMysteryReveal() {
      if (!ProfileService.data.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        const now = this.ctx.currentTime;
        notes.forEach(function (freq, idx) {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.075);
          gain.gain.setValueAtTime(0.1, now + idx * 0.075);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.075 + 0.28);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + idx * 0.075);
          osc.stop(now + idx * 0.075 + 0.29);
        }, this);
      } catch (e) {}
    }
  };

  function ensureStoreGlbShowcase(paintObj) {
    if (!hasThree || !storeGlbHostEl) return;
    const T = window.THREE;
    const paint = paintObj || CUSTOM_PAINT_COLOURS[0];
    const isMobile = (window.innerWidth || 1280) < 640;
    const width = Math.max(220, storeGlbHostEl.clientWidth || 420);
    const height = isMobile ? 100 : 118;

    if (!storeGlbRenderer) {
      storeGlbScene = new T.Scene();
      storeGlbScene.background = new T.Color(0x090f1d);

      storeGlbCamera = new T.PerspectiveCamera(42, width / height, 0.1, 100);
      storeGlbCamera.position.set(3.4, 2.05, 4.4);
      storeGlbCamera.lookAt(0, 0.65, 0);

      storeGlbRenderer = new T.WebGLRenderer({ antialias: true, alpha: false });
      storeGlbRenderer.setSize(width, height);
      storeGlbRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      storeGlbHostEl.innerHTML = "";
      storeGlbHostEl.appendChild(storeGlbRenderer.domElement);

      const hemi = new T.HemisphereLight(0xf8fafc, 0x1e293b, 1.85);
      storeGlbScene.add(hemi);

      const keyLight = new T.DirectionalLight(0xffffff, 2.4);
      keyLight.position.set(5, 8, 6);
      storeGlbScene.add(keyLight);

      const rimLight = new T.DirectionalLight(0x7dd3fc, 1.15);
      rimLight.position.set(-5, 4, -5);
      storeGlbScene.add(rimLight);

      const pad = new T.Mesh(
        new T.CylinderGeometry(2.5, 2.65, 0.12, 36),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.6 })
      );
      pad.position.y = -0.06;
      storeGlbScene.add(pad);
    } else {
      storeGlbRenderer.setSize(width, height);
      storeGlbCamera.aspect = width / height;
      storeGlbCamera.updateProjectionMatrix();
    }

    if (storeGlbCarRig) {
      storeGlbScene.remove(storeGlbCarRig);
      storeGlbCarRig = null;
    }
    storeGlbCarRig = buildBmwCarRig(paint);
    storeGlbScene.add(storeGlbCarRig);
    storeGlbRenderer.render(storeGlbScene, storeGlbCamera);
  }

  function updateStoreTopMeta(paintObj) {
    const paint = paintObj || CUSTOM_PAINT_COLOURS[0];
    const metaEl = document.getElementById("storeStickyCarMeta");
    const balEl = document.getElementById("storeWalletBalances");
    const currIcon = paint.currency === "diamonds" ? "💎" : "🪙";
    if (metaEl) {
      metaEl.textContent =
        paint.name + " • " + currIcon + " " + Number(paint.price || 0).toLocaleString("en-IN");
    }
    if (balEl) {
      balEl.textContent =
        "🪙 " + formatCoins(ProfileService.data.totalCoins) +
        "  |  💎 " + formatCoins(ProfileService.data.totalDiamonds);
    }
  }

  function renderEquippedItemsBar() {
    if (!storeEquippedBarEl) return;
    const eqPaint = getEquippedPaint();
    const eqTrail = getEquippedObj("trails", "equippedTrail", "none_trail");
    const eqSkill = getEquippedObj("skills", "equippedSkill", "eye_core_1");
    const swatchHex = typeof eqPaint.color === "number"
      ? "#" + eqPaint.color.toString(16).padStart(6, "0")
      : "#38bdf8";

    storeEquippedBarEl.innerHTML = [
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px;">',
      '<span style="font-size:10px;font-weight:900;letter-spacing:0.6px;color:#38bdf8;">⚡ EQUIPPED ITEMS</span>',
      '<span style="font-size:10px;color:#fb923c;font-weight:800;">Word: ' + renderWordProgressBadge() + "</span>",
      "</div>",
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">',
      '<button type="button" data-eq-focus="colors" style="display:flex;align-items:center;gap:6px;padding:5px 7px;border-radius:10px;background:rgba(2,6,23,0.8);border:1px solid rgba(56,189,248,0.38);color:#f8fafc;cursor:pointer;text-align:left;">',
      '<span style="width:13px;height:13px;border-radius:50%;flex-shrink:0;background:' + swatchHex + ';border:1px solid rgba(255,255,255,0.55);"></span>',
      '<span style="min-width:0;line-height:1.15;">',
      '<span style="display:block;font-size:9px;color:#94a3b8;">CAR</span>',
      '<span style="display:block;font-size:10px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + eqPaint.name + "</span>",
      "</span>",
      "</button>",
      '<button type="button" data-eq-focus="trails" style="display:flex;align-items:center;gap:6px;padding:5px 7px;border-radius:10px;background:rgba(2,6,23,0.8);border:1px solid rgba(251,146,60,0.38);color:#f8fafc;cursor:pointer;text-align:left;">',
      '<span style="font-size:12px;flex-shrink:0;">✨</span>',
      '<span style="min-width:0;line-height:1.15;">',
      '<span style="display:block;font-size:9px;color:#94a3b8;">ACCENT</span>',
      '<span style="display:block;font-size:10px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + eqTrail.name + "</span>",
      "</span>",
      "</button>",
      '<button type="button" data-eq-focus="skills" style="display:flex;align-items:center;gap:6px;padding:5px 7px;border-radius:10px;background:rgba(2,6,23,0.8);border:1px solid rgba(250,204,21,0.38);color:#f8fafc;cursor:pointer;text-align:left;">',
      '<span style="font-size:12px;flex-shrink:0;">⚡</span>',
      '<span style="min-width:0;line-height:1.15;">',
      '<span style="display:block;font-size:9px;color:#94a3b8;">BOOST</span>',
      '<span style="display:block;font-size:10px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + eqSkill.name + "</span>",
      "</span>",
      "</button>",
      "</div>"
    ].join("");

    storeEquippedBarEl.querySelectorAll("[data-eq-focus]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const tabKey = btn.getAttribute("data-eq-focus") || "colors";
        activeStoreTab = tabKey;
        if (tabKey === "colors") previewPaintId = ProfileService.data.equippedCharacter;
        tabButtons.forEach(function (b) {
          const bt = (b.getAttribute("data-tab") || "").toLowerCase();
          if (bt === tabKey || (tabKey === "colors" && bt === "characters")) {
            b.classList.add("active");
          } else {
            b.classList.remove("active");
          }
        });
        renderStore();
      });
    });
  }

  function spawnCrateBurstSparks() {
    if (!crate3DScene || !window.THREE) return;
    const T = window.THREE;
    while (crateBurstSparks3D.length > 0) {
      crate3DScene.remove(crateBurstSparks3D.pop().mesh);
    }
    const colors = [0xfacc15, 0x38bdf8, 0xf43f5e, 0x4ade80, 0xfb923c];
    for (let i = 0; i < 28; i++) {
      const m = new T.Mesh(
        new T.OctahedronGeometry(0.13, 0),
        new T.MeshBasicMaterial({ color: colors[i % colors.length] })
      );
      m.position.set(0, 1.05, 0);
      const ang = (i / 28) * Math.PI * 2;
      const spd = 2.6 + (i % 5) * 0.9;
      crate3DScene.add(m);
      crateBurstSparks3D.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: 2.2 + (i % 4) * 1.1,
        vz: Math.sin(ang) * spd,
        life: 0.95
      });
    }
  }

  function ensureCrate3DScene() {
    if (!hasThree || !crate3DHostEl) return;
    const T = window.THREE;
    const w = Math.max(180, crate3DHostEl.clientWidth || 240);
    const h = 156;

    if (!crate3DRenderer) {
      crate3DScene = new T.Scene();
      crate3DScene.background = new T.Color(0x070d1a);

      crate3DCamera = new T.PerspectiveCamera(44, w / h, 0.1, 60);
      crate3DCamera.position.set(0, 2.3, 4.7);
      crate3DCamera.lookAt(0, 0.9, 0);

      crate3DRenderer = new T.WebGLRenderer({ antialias: true, alpha: false });
      crate3DRenderer.setSize(w, h);
      crate3DRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      crate3DHostEl.innerHTML = "";
      crate3DHostEl.appendChild(crate3DRenderer.domElement);

      const hemi = new T.HemisphereLight(0xfef08a, 0x1e293b, 1.95);
      crate3DScene.add(hemi);

      const dir = new T.DirectionalLight(0xffffff, 2.6);
      dir.position.set(4, 7, 5);
      crate3DScene.add(dir);

      const floor = new T.Mesh(
        new T.CylinderGeometry(1.85, 2.05, 0.12, 32),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.65 })
      );
      floor.position.y = -0.06;
      crate3DScene.add(floor);

      const ringGeo = new T.RingGeometry(1.45, 1.66, 36);
      ringGeo.rotateX(-Math.PI / 2);
      crate3DRingMesh = new T.Mesh(
        ringGeo,
        new T.MeshBasicMaterial({ color: 0xfacc15, side: T.DoubleSide, transparent: true, opacity: 0.72 })
      );
      crate3DRingMesh.position.y = 0.02;
      crate3DScene.add(crate3DRingMesh);

      crate3DGroup = new T.Group();
      const bodyMat = new T.MeshStandardMaterial({
        color: 0xd97706,
        emissive: 0x78350f,
        emissiveIntensity: 0.35,
        roughness: 0.28,
        metalness: 0.75
      });
      const trimMat = new T.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xeab308,
        emissiveIntensity: 0.3,
        roughness: 0.2,
        metalness: 0.88
      });

      const baseBox = new T.Mesh(new T.BoxGeometry(1.45, 1.15, 1.45), bodyMat);
      baseBox.position.y = 0.575;
      crate3DGroup.add(baseBox);

      const vertBand = new T.Mesh(new T.BoxGeometry(0.24, 1.17, 1.48), trimMat);
      vertBand.position.y = 0.575;
      crate3DGroup.add(vertBand);

      const horizBand = new T.Mesh(new T.BoxGeometry(1.48, 1.17, 0.24), trimMat);
      horizBand.position.y = 0.575;
      crate3DGroup.add(horizBand);

      crate3DLidPivot = new T.Group();
      crate3DLidPivot.position.set(0, 1.15, -0.725);

      const lidMesh = new T.Mesh(new T.BoxGeometry(1.56, 0.26, 1.56), bodyMat);
      lidMesh.position.set(0, 0.13, 0.725);
      crate3DLidPivot.add(lidMesh);

      const lidCross1 = new T.Mesh(new T.BoxGeometry(0.26, 0.29, 1.59), trimMat);
      lidCross1.position.set(0, 0.14, 0.725);
      crate3DLidPivot.add(lidCross1);

      const lidCross2 = new T.Mesh(new T.BoxGeometry(1.59, 0.29, 0.26), trimMat);
      lidCross2.position.set(0, 0.14, 0.725);
      crate3DLidPivot.add(lidCross2);

      const gemTop = new T.Mesh(new T.OctahedronGeometry(0.24, 0), new T.MeshBasicMaterial({ color: 0x38bdf8 }));
      gemTop.position.set(0, 0.36, 0.725);
      crate3DLidPivot.add(gemTop);

      crate3DGroup.add(crate3DLidPivot);
      crate3DScene.add(crate3DGroup);
    } else {
      crate3DRenderer.setSize(w, h);
      crate3DCamera.aspect = w / h;
      crate3DCamera.updateProjectionMatrix();
    }
  }

  function rollMysteryBoxReward() {
    const unownedPaints = CUSTOM_PAINT_COLOURS.filter(function (c) {
      return ProfileService.data.ownedIds.indexOf(c.id) === -1;
    });

    const roll = Math.random();

    if (roll < 0.42) {
      const coinWin = [250, 450, 750, 1100][Math.floor(Math.random() * 4)];
      ProfileService.data.totalCoins = (ProfileService.data.totalCoins || 0) + coinWin;
      return {
        rarity: "COIN DROP",
        badgeColor: "#facc15",
        icon: "🪙",
        title: "+" + formatCoins(coinWin) + " Coins",
        sub: "Coins added to your wallet!"
      };
    }

    if (roll < 0.66) {
      const boostCount = Math.random() < 0.65 ? 1 : 2;
      ProfileService.data.boosterStock = (ProfileService.data.boosterStock || 0) + boostCount;
      return {
        rarity: "RARE 2X BOOSTER",
        badgeColor: "#fb923c",
        icon: "🚀💥",
        title: "+" + boostCount + " Rare 2x Booster" + (boostCount > 1 ? "s" : ""),
        sub: "600 🪙 value • Max " + MAX_BOOSTER_USES_PER_RUN + " uses per run"
      };
    }

    if (roll < 0.88) {
      const diaWin = Math.random() < 0.6 ? 2 : 3;
      ProfileService.data.totalDiamonds = (ProfileService.data.totalDiamonds || 0) + diaWin;
      return {
        rarity: "DIAMOND DROP",
        badgeColor: "#22d3ee",
        icon: "💎",
        title: "+" + diaWin + " Diamonds",
        sub: "Diamonds added to your balance!"
      };
    }

    if (unownedPaints.length > 0) {
      const pickedPaint = unownedPaints[Math.floor(Math.random() * unownedPaints.length)];
      ProfileService.data.ownedIds.push(pickedPaint.id);
      ProfileService.data.equippedCharacter = pickedPaint.id;
      previewPaintId = pickedPaint.id;
      return {
        rarity: pickedPaint.isRare ? "RARE CAR COLOUR" : "CAR COLOUR UNLOCK",
        badgeColor: pickedPaint.isRare ? "#f43f5e" : "#a855f7",
        icon: "🎨🚘",
        title: pickedPaint.name,
        sub: "Occasional paint drop unlocked & equipped!"
      };
    }

    const fallbackCoins = 900;
    ProfileService.data.totalCoins = (ProfileService.data.totalCoins || 0) + fallbackCoins;
    return {
      rarity: "BONUS COINS",
      badgeColor: "#facc15",
      icon: "🪙",
      title: "+" + formatCoins(fallbackCoins) + " Coins",
      sub: "All car colours already owned — bonus coins granted!"
    };
  }

  function refreshCrateTapButtonState() {
    if (!crateTapBtnEl) return;
    if (crateTapLocked) {
      crateTapBtnEl.disabled = true;
      crateTapBtnEl.textContent = "⚡ POPPING 3D CRATE...";
      return;
    }
    if (cratePendingMode === "word_end") {
      const wCount = ProfileService.data.endRunMysteryBoxes || 0;
      crateTapBtnEl.disabled = wCount <= 0;
      crateTapBtnEl.textContent = wCount > 0
        ? "👆 OPEN WORD BOX (" + wCount + " EARNED)"
        : "✓ ALL WORD BOXES CLAIMED";
      return;
    }
    if (cratePendingMode === "ad") {
      crateTapBtnEl.disabled = false;
      crateTapBtnEl.textContent = "🎬 WATCH AD & OPEN CRATE";
      return;
    }
    if (cratePendingMode === "free") {
      const ready = isFreeBoxReady();
      crateTapBtnEl.disabled = !ready;
      crateTapBtnEl.textContent = ready ? "👆 TAP TO OPEN (DAILY FREE)" : "⏳ DAILY FREE LOCKED";
    } else {
      const canAfford = (ProfileService.data.totalCoins || 0) >= MYSTERY_BOX_PRICE;
      crateTapBtnEl.disabled = !canAfford;
      crateTapBtnEl.textContent = canAfford
        ? "👆 TAP TO OPEN (" + formatCoins(MYSTERY_BOX_PRICE) + " 🪙)"
        : "⚠️ NEED " + formatCoins(MYSTERY_BOX_PRICE) + " 🪙";
    }
  }

  function openMysteryCrateModal(mode) {
    ensureCustomUI();
    cratePendingMode = mode || (isFreeBoxReady() ? "free" : "paid");
    crateModalOpen = true;
    crateTapLocked = false;
    crateBurstPhase = 0;

    if (crate3DLidPivot) crate3DLidPivot.rotation.x = 0;
    if (crate3DGroup) {
      crate3DGroup.position.set(0, 0, 0);
      crate3DGroup.scale.set(1, 1, 1);
    }
    if (crateResultCardEl) crateResultCardEl.style.display = "none";
    if (crateClaimNextBtnEl) crateClaimNextBtnEl.style.display = "none";

    refreshCrateTapButtonState();
    if (crateModalOverlayEl) crateModalOverlayEl.style.display = "flex";
    ensureCrate3DScene();
  }

  function closeMysteryCrateModal() {
    crateModalOpen = false;
    crateTapLocked = false;
    crateBurstPhase = 0;
    if (crateModalOverlayEl) crateModalOverlayEl.style.display = "none";
  }

  function handleTapToOpen3DCrate() {
    if (crateTapLocked) return;
    if (cratePendingMode === "ad") {
      runAdThenOpenFreeCrate();
      return;
    }

    let countedAsBoxOpen = true;

    if (cratePendingMode === "word_end") {
      if ((ProfileService.data.endRunMysteryBoxes || 0) <= 0) {
        refreshCrateTapButtonState();
        return;
      }
      ProfileService.data.endRunMysteryBoxes -= 1;
      countedAsBoxOpen = false;
    } else if (cratePendingMode === "free") {
      if (!isFreeBoxReady()) {
        showMissionToast("⏳ Daily free box cooldown still active");
        refreshCrateTapButtonState();
        return;
      }
      ProfileService.data.lastFreeBoxAt = Date.now();
    } else {
      if ((ProfileService.data.totalCoins || 0) < MYSTERY_BOX_PRICE) {
        showMissionToast("⚠️ Need " + formatCoins(MYSTERY_BOX_PRICE) + " 🪙");
        refreshCrateTapButtonState();
        return;
      }
      ProfileService.data.totalCoins -= MYSTERY_BOX_PRICE;
    }

    crateTapLocked = true;
    crateBurstPhase = 0.01;
    spawnCrateBurstSparks();
    triggerScreenFlash("rgba(250, 204, 21, 0.35)");
    if (countedAsBoxOpen) {
      ProfileService.data.boxesOpenedTotal = (ProfileService.data.boxesOpenedTotal || 0) + 1;
    }
    ProfileService.save();
    refreshCrateTapButtonState();
    syncUI();

    setTimeout(function () {
      const reward = rollMysteryBoxReward();
      ProfileService.save();
      if (countedAsBoxOpen) {
        recordMissionEvent(cratePendingMode === "free" ? "open_free_box" : "open_box", 1, false);
      }
      AudioEngine.sfxMysteryReveal();
      spawnCrateBurstSparks();

      if (crateResultCardEl) {
        crateResultCardEl.style.display = "block";
        crateResultCardEl.style.borderColor = reward.badgeColor;
        crateResultCardEl.innerHTML = [
          '<div style="font-size:10px;font-weight:900;letter-spacing:0.8px;color:' + reward.badgeColor + ';">✦ ' + reward.rarity + " ✦</div>",
          '<div style="font-size:16px;font-weight:900;color:#ffffff;margin:2px 0;">' + reward.icon + " " + reward.title + "</div>",
          '<div style="font-size:11px;color:#cbd5e1;">' + reward.sub + "</div>"
        ].join("");
      }

      if (crateClaimNextBtnEl) {
        if (cratePendingMode === "word_end" && (ProfileService.data.endRunMysteryBoxes || 0) > 0) {
          crateClaimNextBtnEl.style.display = "inline-flex";
          crateClaimNextBtnEl.textContent = "🎁 Open Next Word Box (" + ProfileService.data.endRunMysteryBoxes + " left)";
        } else if (cratePendingMode !== "word_end") {
          const anotherFree = isFreeBoxReady();
          const anotherPaid = (ProfileService.data.totalCoins || 0) >= MYSTERY_BOX_PRICE;
          if (anotherFree || anotherPaid) {
            cratePendingMode = anotherFree ? "free" : "paid";
            crateClaimNextBtnEl.style.display = "inline-flex";
            crateClaimNextBtnEl.textContent = anotherFree
              ? "🎁 Open Another (DAILY FREE)"
              : "🎁 Open Another (" + formatCoins(MYSTERY_BOX_PRICE) + " 🪙)";
          } else {
            crateClaimNextBtnEl.style.display = "none";
          }
        } else {
          crateClaimNextBtnEl.style.display = "none";
        }
      }

      crateTapLocked = false;
      refreshCrateTapButtonState();
      rebuildPlayer();
      if (gameState === "store") renderStore();
      syncUI();
    }, 520);
  }

  function buildMissionListOnlyHTML() {
    const mult = getScoreMultiplier();
    const activeSet = getActiveMissionSet();
    const doneTotal = ProfileService.data.completedMissionIds.length;
    const canAffordSkip = (ProfileService.data.totalCoins || 0) >= MISSION_SKIP_COIN_COST;
    const wordBoxes = ProfileService.data.endRunMysteryBoxes || 0;

    let bodyHtml = "";
    if (!activeSet.length) {
      bodyHtml =
        '<div style="font-size:11px;font-weight:800;color:#4ade80;padding:4px 0;">🏆 All 35 Missions Complete!</div>';
    } else {
      bodyHtml = activeSet.map(function (m) {
        const cur = Math.min(m.target, getMissionCurrentValue(m));
        const done = isMissionDone(m.id) || cur >= m.target;
        const pct = Math.min(100, Math.round((cur / Math.max(1, m.target)) * 100));
        const skipBtnHtml = done
          ? ""
          : '<button type="button" data-skip-mission="' + m.id + '" ' +
            (canAffordSkip ? "" : "disabled ") +
            'style="margin-left:6px;padding:2px 6px;border-radius:6px;border:1px solid rgba(250,204,21,0.45);background:' +
            (canAffordSkip ? "rgba(250,204,21,0.16)" : "rgba(30,41,59,0.7)") +
            ";color:" + (canAffordSkip ? "#fde047" : "#64748b") +
            ';font-size:10px;font-weight:800;cursor:' + (canAffordSkip ? "pointer" : "not-allowed") + ';white-space:nowrap;">Skip ' +
            formatCoins(MISSION_SKIP_COIN_COST) + " 🪙</button>";

        return [
          '<div style="margin-top:6px;">',
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11px;color:' + (done ? "#4ade80" : "#e2e8f0") + ';font-weight:700;">',
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + (done ? "✅ " : "🎯 ") + m.label + "</span>",
          '<span style="display:flex;align-items:center;white-space:nowrap;">',
          "<span>" + formatCoins(cur) + "/" + formatCoins(m.target) + "</span>",
          skipBtnHtml,
          "</span>",
          "</div>",
          '<div style="height:5px;border-radius:999px;background:#1e293b;overflow:hidden;margin-top:3px;">',
          '<div style="height:100%;width:' + pct + '%;background:' + (done ? "#22c55e" : "#38bdf8") + ';transition:width 0.25s ease;"></div>',
          "</div>",
          "</div>"
        ].join("");
      }).join("");
    }

    const wordRowHtml = [
      '<div style="margin-top:7px;padding:6px 8px;border-radius:9px;background:rgba(2,6,23,0.72);border:1px solid rgba(56,189,248,0.28);display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;">',
      '<span style="color:#7dd3fc;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📖 ' + renderWordProgressBadge() + "</span>",
      '<span style="color:#facc15;font-weight:900;white-space:nowrap;">🎁 ' + wordBoxes + "</span>",
      "</div>"
    ].join("");

    return [
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">',
      '<span style="font-size:11px;font-weight:900;color:#f8fafc;">🎯 MISSIONS (' + doneTotal + "/" + TOTAL_MISSIONS_COUNT + ")</span>",
      '<span style="background:linear-gradient(135deg,#facc15,#f59e0b);color:#0f172a;font-size:10px;font-weight:900;padding:2px 7px;border-radius:999px;white-space:nowrap;">' + mult + "x</span>",
      "</div>",
      bodyHtml,
      wordRowHtml
    ].join("");
  }

  function renderMissionPageContent() {
    if (!missionPageBodyEl) return;
    const freeReady = isFreeBoxReady();
    const leftFreeMs = FREE_BOX_COOLDOWN_MS - (Date.now() - Number(ProfileService.data.lastFreeBoxAt || 0));
    const canAfford500 = (ProfileService.data.totalCoins || 0) >= MYSTERY_BOX_PRICE;

    const claimableLogin = isDailyLoginRewardClaimable();
    const todayCfg = getTodayLoginRewardConfig();
    const streak = Number(ProfileService.data.loginStreakDay || 0);
    const activeDayIdx = streak % DAILY_LOGIN_REWARDS.length;
    const leftLoginMs = LOGIN_REWARD_COOLDOWN_MS - (Date.now() - Number(ProfileService.data.lastLoginRewardAt || 0));

    const daysGridHtml = DAILY_LOGIN_REWARDS.map(function (d, idx) {
      const done = !claimableLogin ? idx <= activeDayIdx : idx < activeDayIdx;
      const current = claimableLogin && idx === activeDayIdx;
      const borderCol = current ? "#4ade80" : done ? "rgba(56,189,248,0.45)" : "rgba(148,163,184,0.2)";
      const bgCol = current ? "rgba(22,163,74,0.24)" : "rgba(2,6,23,0.72)";
      const dayCol = current ? "#86efac" : "#94a3b8";

      return (
        '<div style="padding:5px 3px;border-radius:9px;border:1px solid ' + borderCol + ";background:" + bgCol + ';text-align:center;">' +
          '<div style="font-size:9px;font-weight:900;color:' + dayCol + ';">D' + d.day + (done ? " ✓" : "") + "</div>" +
          '<div style="font-size:8.5px;font-weight:800;color:#f8fafc;margin-top:2px;line-height:1.15;">' + d.label + "</div>" +
        "</div>"
      );
    }).join("");

    const loginStatusText = claimableLogin
      ? "Day " + todayCfg.day + " Ready"
      : "Next: " + formatRemainingTime(leftLoginMs);

    const loginBtnBg = claimableLogin
      ? "linear-gradient(135deg,#22c55e,#16a34a);color:#ffffff;"
      : "rgba(51,65,85,0.85);color:#94a3b8;";

    const loginBtnLabel = claimableLogin
      ? "🎁 CLAIM DAY " + todayCfg.day + " (" + todayCfg.label + ")"
      : "✓ CLAIMED TODAY (" + formatRemainingTime(leftLoginMs) + ")";

    const freeBoxSubText = freeReady ? "READY NOW" : formatRemainingTime(leftFreeMs);
    const paidBoxOpacity = canAfford500 ? "1" : "0.75";
    const crateOpenMode = freeReady ? "free" : "paid";

    missionPageBodyEl.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid rgba(148,163,184,0.2);">' +
        '<span style="font-size:13px;font-weight:900;color:#38bdf8;">🎯 MISSION HUB & REWARDS</span>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span style="font-size:11px;font-weight:900;color:#facc15;">🪙 ' + formatCoins(ProfileService.data.totalCoins) + "</span>" +
          '<button type="button" id="closeMissionPageBtn" style="padding:3px 9px;border-radius:8px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;font-size:11px;font-weight:900;cursor:pointer;">✕</button>' +
        "</div>" +
      "</div>" +

      '<div style="margin-top:9px;padding:9px 10px;border-radius:12px;background:rgba(2,6,23,0.68);border:1px solid rgba(56,189,248,0.28);">' +
        buildMissionListOnlyHTML() +
      "</div>" +

      '<div style="margin-top:9px;padding:9px 10px;border-radius:12px;background:rgba(2,6,23,0.72);border:1px solid rgba(250,204,21,0.35);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px;">' +
          '<span style="font-size:11px;font-weight:900;color:#fde047;">📦 ONE MYSTERY CRATE (3 MODES)</span>' +
          '<button type="button" data-open-crate-modal="' + crateOpenMode + '" style="padding:4px 9px;border-radius:8px;border:none;background:linear-gradient(135deg,#facc15,#f59e0b);color:#0f172a;font-size:10px;font-weight:900;cursor:pointer;">3D CRATE</button>' +
        "</div>" +
        '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">' +
          '<button type="button" id="hubAdBoxBtn" style="padding:7px 6px;border-radius:10px;border:1px solid rgba(250,204,21,0.6);background:rgba(250,204,21,0.16);color:#fde047;font-size:10px;font-weight:900;cursor:pointer;line-height:1.25;">🎬 AD BOX<br><span style="font-size:9px;color:#fef9c3;">Watch & Open</span></button>' +
          '<button type="button" id="hubFreeBoxBtn" style="padding:7px 6px;border-radius:10px;border:1px solid rgba(56,189,248,0.6);background:rgba(56,189,248,0.16);color:#7dd3fc;font-size:10px;font-weight:900;cursor:pointer;line-height:1.25;">🎁 DAILY FREE<br><span style="font-size:9px;color:#e0f2fe;">' + freeBoxSubText + "</span></button>" +
          '<button type="button" id="hubPaid500BoxBtn" style="padding:7px 6px;border-radius:10px;border:1px solid rgba(74,222,128,0.6);background:rgba(74,222,128,0.16);color:#86efac;font-size:10px;font-weight:900;cursor:pointer;line-height:1.25;opacity:' + paidBoxOpacity + ';">💎 ' + MYSTERY_BOX_PRICE + ' 🪙<br><span style="font-size:9px;color:#dcfce7;">Coin Crate</span></button>' +
        "</div>" +
      "</div>" +

      '<div style="margin-top:9px;padding:9px 10px;border-radius:12px;background:rgba(2,6,23,0.72);border:1px solid rgba(74,222,128,0.38);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">' +
          '<span style="font-size:11px;font-weight:900;color:#4ade80;">🗓️ DAILY LOGIN REWARD</span>' +
          '<span style="font-size:10px;font-weight:800;color:#cbd5e1;">' + loginStatusText + "</span>" +
        "</div>" +
        '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-bottom:8px;">' + daysGridHtml + "</div>" +
        '<button type="button" id="hubClaimLoginRewardBtn" ' + (claimableLogin ? "" : "disabled ") + 'style="width:100%;padding:8px 10px;border-radius:10px;border:none;font-size:11px;font-weight:900;cursor:' + (claimableLogin ? "pointer" : "not-allowed") + ";background:" + loginBtnBg + '">' +
          loginBtnLabel +
        "</button>" +
      "</div>";

    bindMissionBarActions(missionPageBodyEl);

    const closeBtn = missionPageBodyEl.querySelector("#closeMissionPageBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeMissionPage);

    const adBtn = missionPageBodyEl.querySelector("#hubAdBoxBtn");
    if (adBtn) adBtn.addEventListener("click", function () {
      closeMissionPage();
      runAdThenOpenFreeCrate();
    });

    const freeBtn = missionPageBodyEl.querySelector("#hubFreeBoxBtn");
    if (freeBtn) freeBtn.addEventListener("click", function () {
      AudioEngine.init();
      openMysteryCrateModal("free");
    });

    const paidBtn = missionPageBodyEl.querySelector("#hubPaid500BoxBtn");
    if (paidBtn) paidBtn.addEventListener("click", function () {
      AudioEngine.init();
      openMysteryCrateModal("paid");
    });

    const loginBtn = missionPageBodyEl.querySelector("#hubClaimLoginRewardBtn");
    if (loginBtn) loginBtn.addEventListener("click", claimDailyLoginReward);
  }

  function bindMissionBarActions(hostEl) {
    if (!hostEl) return;
    hostEl.querySelectorAll("[data-skip-mission]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const mId = btn.getAttribute("data-skip-mission");
        skipMissionById(mId);
      });
    });
    const crateBtn = hostEl.querySelector("[data-open-crate-modal]");
    if (crateBtn) {
      crateBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        AudioEngine.init();
        const mode = crateBtn.getAttribute("data-open-crate-modal") === "free" ? "free" : "paid";
        openMysteryCrateModal(mode);
      });
    }
  }

  function renderGameOverWordRewardBar() {
    if (!gameOverWordRewardBarEl) return;
    const boxes = ProfileService.data.endRunMysteryBoxes || 0;
    const wordStatus = renderWordProgressBadge();
    if (boxes > 0) {
      gameOverWordRewardBarEl.style.display = "block";
      gameOverWordRewardBarEl.innerHTML = [
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">',
        '<div style="font-size:11px;font-weight:900;color:#fde047;">🎁 Word Mystery Box Ready (' + boxes + ")</div>",
        '<button id="claimWordEndBoxBtn" type="button" style="padding:5px 10px;border-radius:9px;border:none;background:linear-gradient(135deg,#facc15,#f59e0b);color:#0f172a;font-size:11px;font-weight:900;cursor:pointer;">OPEN BOX</button>',
        "</div>",
        '<div style="font-size:10px;color:#cbd5e1;margin-top:3px;">Progress: ' + wordStatus + "</div>"
      ].join("");
      const btn = gameOverWordRewardBarEl.querySelector("#claimWordEndBoxBtn");
      if (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          AudioEngine.init();
          openMysteryCrateModal("word_end");
        });
      }
    } else {
      gameOverWordRewardBarEl.style.display = "block";
      gameOverWordRewardBarEl.innerHTML =
        '<div style="font-size:11px;font-weight:800;color:#94a3b8;">📖 Word: ' + wordStatus + "</div>";
    }
  }

  function renderMissionPanels() {
    if (missionPageOpen) {
      renderMissionPageContent();
    }
    if (pauseMissionBarEl) {
      pauseMissionBarEl.innerHTML = buildMissionListOnlyHTML();
      bindMissionBarActions(pauseMissionBarEl);
    }
    renderGameOverWordRewardBar();

    const showInGameStoreBooster = gameState === "playing";
    if (boosterStoreAreaBoxEl) {
      boosterStoreAreaBoxEl.style.display = showInGameStoreBooster ? "inline-flex" : "none";
    }
    if (boosterTriggerBtnEl) {
      const leftUses = Math.max(0, MAX_BOOSTER_USES_PER_RUN - boosterUsesInRun);
      const stock = ProfileService.data.boosterStock || 0;
      const active = boosterTimer > 0;
      const maxedOut = leftUses <= 0 && !active;

      boosterTriggerBtnEl.style.display = showInGameStoreBooster ? "inline-flex" : "none";
      boosterTriggerBtnEl.disabled = maxedOut;

      if (active) {
        boosterTriggerBtnEl.textContent = "🚀 2X " + Math.ceil(boosterTimer) + "s";
      } else if (maxedOut) {
        boosterTriggerBtnEl.textContent = "🚀 2X (0/" + MAX_BOOSTER_USES_PER_RUN + ")";
      } else if (stock > 0) {
        boosterTriggerBtnEl.textContent = "🚀 2X x" + stock + " (" + leftUses + "/" + MAX_BOOSTER_USES_PER_RUN + ")";
      } else {
        boosterTriggerBtnEl.textContent = "🚀 2X " + BOOSTER_PRICE + "🪙 (" + leftUses + "/" + MAX_BOOSTER_USES_PER_RUN + ")";
      }
      boosterTriggerBtnEl.style.borderColor = active
        ? "rgba(251,146,60,0.95)"
        : maxedOut
          ? "rgba(148,163,184,0.35)"
          : "rgba(250,204,21,0.65)";
    }
  }

  function applyMobileResponsiveStyles() {
    const isMobile = (window.innerWidth || 1280) < 640;
    if (pauseMissionBarEl) {
      pauseMissionBarEl.style.padding = isMobile ? "8px 10px" : "10px 12px";
    }
    if (storeEquippedBarEl) {
      storeEquippedBarEl.style.padding = isMobile ? "6px 8px" : "7px 10px";
    }
    if (boosterTriggerBtnEl) {
      boosterTriggerBtnEl.style.padding = isMobile ? "4px 8px" : "5px 10px";
      boosterTriggerBtnEl.style.fontSize = isMobile ? "10px" : "11px";
    }
    [welcomeStartBtn, welcomeStoreBtn, lobbySettingsBtn].forEach(function (btn) {
      if (btn) {
        btn.style.minHeight = isMobile ? "42px" : "";
        btn.style.fontSize = isMobile ? "13px" : "";
      }
    });
  }

  function applyPaintToLiveViews(paintId) {
    previewPaintId = paintId;
    rebuildPlayer();
    const activePaint = getDisplayedCarPaint();
    ensureStoreGlbShowcase(activePaint);
    updateStoreTopMeta(activePaint);
  }

  function openColorStore() {
    setLobbySettingsOpen(false);
    closeMissionPage();
    closeLeaderboardPage();
    activeStoreTab = "colors";
    previewPaintId = ProfileService.data.equippedCharacter;
    tabButtons.forEach(function (b) {
      const t = (b.getAttribute("data-tab") || "").toLowerCase();
      if (t === "colors") b.classList.add("active");
      else b.classList.remove("active");
    });
    gameState = "store";
    showScreen("store");
    applyPaintToLiveViews(previewPaintId);
  }

  function findStoreAnchorInPlaying() {
    if (!hud) return null;
    const groups = hud.querySelectorAll(".hud-group");
    if (groups.length >= 2) return groups[groups.length - 1];
    return groups[0] || hud;
  }

  function ensureCustomUI() {
    ensureLoginContactInput();

    if (screens.welcome && !championBannerEl) {
      const wCard = screens.welcome.querySelector(".card") || screens.welcome;
      championBannerEl = document.createElement("div");
      championBannerEl.id = "liveChampionBanner";
      championBannerEl.style.cssText = [
        "margin:8px 0",
        "padding:7px 10px",
        "border-radius:11px",
        "background:rgba(15,23,42,0.88)",
        "border:1px solid rgba(250,204,21,0.38)",
        "text-align:left",
        "cursor:pointer"
      ].join(";");
      championBannerEl.addEventListener("click", function (e) {
        e.stopPropagation();
        openLeaderboardPage();
      });
      if (welcomeStartBtn && welcomeStartBtn.parentElement) {
        welcomeStartBtn.parentElement.insertBefore(championBannerEl, welcomeStartBtn);
      } else {
        wCard.insertBefore(championBannerEl, wCard.firstChild);
      }
      renderChampionBanner();
    }

    if (!missionPageOverlayEl) {
      missionPageOverlayEl = document.createElement("div");
      missionPageOverlayEl.id = "dedicatedMissionHubPage";
      missionPageOverlayEl.style.cssText = [
        "display:none",
        "position:fixed",
        "inset:0",
        "z-index:165",
        "background:rgba(2,6,23,0.84)",
        "backdrop-filter:blur(5px)",
        "align-items:center",
        "justify-content:center",
        "padding:14px",
        "overflow-y:auto"
      ].join(";");

      missionPageBodyEl = document.createElement("div");
      missionPageBodyEl.style.cssText = [
        "width:100%",
        "max-width:390px",
        "max-height:88vh",
        "overflow-y:auto",
        "border-radius:18px",
        "padding:13px 14px",
        "background:linear-gradient(160deg,#0f172a,#1e293b)",
        "border:1px solid rgba(56,189,248,0.48)",
        "box-shadow:0 20px 44px rgba(0,0,0,0.75)",
        "text-align:left"
      ].join(";");

      missionPageOverlayEl.appendChild(missionPageBodyEl);
      document.body.appendChild(missionPageOverlayEl);
    }

    ensureLeaderboardPage();

    if (screens.welcome && !document.getElementById("lobbyMissionTriggerBtn")) {
      const missionBtn = document.createElement("button");
      missionBtn.id = "lobbyMissionTriggerBtn";
      missionBtn.type = "button";
      missionBtn.title = "Missions, Mystery Box & Daily Login Reward";
      missionBtn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "justify-content:center",
        "width:34px",
        "height:34px",
        "border-radius:999px",
        "border:1px solid rgba(56,189,248,0.65)",
        "background:rgba(15,23,42,0.92)",
        "color:#fde047",
        "font-size:15px",
        "cursor:pointer",
        "box-shadow:0 6px 18px rgba(0,0,0,0.4)"
      ].join(";");
      missionBtn.textContent = "🎯";
      missionBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        openMissionPage();
      });

      const lbBtn = document.createElement("button");
      lbBtn.id = "lobbyLeaderboardTriggerBtn";
      lbBtn.type = "button";
      lbBtn.title = "Live Top 50 Leaderboard";
      lbBtn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "justify-content:center",
        "width:34px",
        "height:34px",
        "border-radius:999px",
        "border:1px solid rgba(250,204,21,0.65)",
        "background:rgba(15,23,42,0.92)",
        "color:#fde047",
        "font-size:15px",
        "cursor:pointer",
        "box-shadow:0 6px 18px rgba(0,0,0,0.4)"
      ].join(";");
      lbBtn.textContent = "🏆";
      lbBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        openLeaderboardPage();
      });

      if (homePlayerNameEl && homePlayerNameEl.parentElement) {
        const wrapper = document.createElement("div");
        wrapper.style.cssText = "display:inline-flex;align-items:center;gap:6px;";
        homePlayerNameEl.parentElement.insertBefore(wrapper, homePlayerNameEl);
        wrapper.appendChild(homePlayerNameEl);
        wrapper.appendChild(missionBtn);
        wrapper.appendChild(lbBtn);
      } else {
        missionBtn.style.position = "fixed";
        missionBtn.style.top = "14px";
        missionBtn.style.right = "56px";
        missionBtn.style.zIndex = "75";
        lbBtn.style.position = "fixed";
        lbBtn.style.top = "14px";
        lbBtn.style.right = "14px";
        lbBtn.style.zIndex = "75";
        screens.welcome.appendChild(missionBtn);
        screens.welcome.appendChild(lbBtn);
      }
    }

    if (!boosterTriggerBtnEl) {
      boosterTriggerBtnEl = document.createElement("button");
      boosterTriggerBtnEl.id = "inGameStore2xBoosterBtn";
      boosterTriggerBtnEl.type = "button";
      boosterTriggerBtnEl.title = "Buy / Use Rare 2x Smash Booster (Key B • Max 3/run)";
      boosterTriggerBtnEl.style.cssText = [
        "display:none",
        "align-items:center",
        "justify-content:center",
        "padding:5px 10px",
        "border-radius:999px",
        "border:1px solid rgba(250,204,21,0.65)",
        "background:linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.95))",
        "color:#fde047",
        "font-size:11px",
        "font-weight:900",
        "cursor:pointer",
        "box-shadow:0 6px 16px rgba(0,0,0,0.4)",
        "white-space:nowrap"
      ].join(";");
      boosterTriggerBtnEl.addEventListener("click", function (e) {
        e.stopPropagation();
        buyOrActivate2xBooster();
      });
    }

    const hudRightGroup = findStoreAnchorInPlaying();
    if (hudRightGroup) {
      if (!boosterStoreAreaBoxEl || boosterStoreAreaBoxEl.parentElement !== hudRightGroup) {
        boosterStoreAreaBoxEl = document.createElement("div");
        boosterStoreAreaBoxEl.id = "storeAreaBoosterSlot";
        boosterStoreAreaBoxEl.style.cssText = "display:none;align-items:center;gap:4px;";
        hudRightGroup.insertBefore(boosterStoreAreaBoxEl, hudRightGroup.firstChild);
      }
      if (boosterTriggerBtnEl.parentElement !== boosterStoreAreaBoxEl) {
        boosterStoreAreaBoxEl.appendChild(boosterTriggerBtnEl);
      }
    }

    if (screens.paused && !pauseMissionBarEl) {
      const pauseCard = screens.paused.querySelector(".card") || screens.paused;
      pauseMissionBarEl = document.createElement("div");
      pauseMissionBarEl.id = "pauseMissionBar";
      pauseMissionBarEl.style.cssText = [
        "margin:8px 0 10px 0",
        "padding:10px 12px",
        "border-radius:14px",
        "background:rgba(15,23,42,0.92)",
        "border:1px solid rgba(56,189,248,0.38)",
        "text-align:left"
      ].join(";");
      if (resumeBtn && resumeBtn.parentElement) {
        resumeBtn.parentElement.insertBefore(pauseMissionBarEl, resumeBtn);
      } else {
        pauseCard.appendChild(pauseMissionBarEl);
      }
    }

    if (screens.store && !storeStickyHeaderEl) {
      const storeCard = screens.store.querySelector(".card") || screens.store;
      if (storeCard !== screens.store) {
        storeCard.style.background = "rgba(15, 23, 42, 0.9)";
        storeCard.style.backdropFilter = "blur(6px)";
      }

      storeStickyHeaderEl = document.createElement("div");
      storeStickyHeaderEl.id = "storeStickyHeader";
      storeStickyHeaderEl.style.cssText = [
        "position:sticky",
        "top:0",
        "z-index:20",
        "padding:6px 0",
        "background:rgba(15,23,42,0.97)",
        "border-bottom:1px solid rgba(148,163,184,0.2)"
      ].join(";");

      const carBox = document.createElement("div");
      carBox.style.cssText = [
        "border-radius:14px",
        "overflow:hidden",
        "border:1px solid rgba(56,189,248,0.4)",
        "background:#090f1d"
      ].join(";");

      const topMetaRow = document.createElement("div");
      topMetaRow.style.cssText =
        "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 10px;font-size:11px;font-weight:800;color:#f8fafc;background:rgba(2,6,23,0.82);";
      const metaSpan = document.createElement("span");
      metaSpan.id = "storeStickyCarMeta";
      const balSpan = document.createElement("span");
      balSpan.id = "storeWalletBalances";
      balSpan.style.cssText = "color:#facc15;font-size:11px;white-space:nowrap;";
      topMetaRow.appendChild(metaSpan);
      topMetaRow.appendChild(balSpan);

      storeGlbHostEl = document.createElement("div");
      storeGlbHostEl.id = "storeGlbHost";
      storeGlbHostEl.style.cssText = "width:100%;height:118px;";

      carBox.appendChild(topMetaRow);
      carBox.appendChild(storeGlbHostEl);

      storeEquippedBarEl = document.createElement("div");
      storeEquippedBarEl.id = "storeEquippedBar";
      storeEquippedBarEl.style.cssText = [
        "margin-top:7px",
        "padding:7px 10px",
        "border-radius:12px",
        "background:rgba(15,23,42,0.95)",
        "border:1px solid rgba(56,189,248,0.32)"
      ].join(";");

      storePreviewBarEl = document.createElement("div");
      storePreviewBarEl.id = "storeLivePreviewBar";
      storePreviewBarEl.style.display = "none";

      storeStickyHeaderEl.appendChild(carBox);
      storeStickyHeaderEl.appendChild(storeEquippedBarEl);
      storeStickyHeaderEl.appendChild(storePreviewBarEl);

      if (storeItemsList && storeItemsList.parentElement) {
        storeItemsList.parentElement.insertBefore(storeStickyHeaderEl, storeItemsList);
      } else {
        storeCard.insertBefore(storeStickyHeaderEl, storeCard.firstChild);
      }

      if (!mysteryCooldownTimerId) {
        mysteryCooldownTimerId = setInterval(function () {
          renderMissionPanels();
          if (crateModalOpen) refreshCrateTapButtonState();
        }, 1000);
      }

      const activePaint = getDisplayedCarPaint();
      ensureStoreGlbShowcase(activePaint);
      updateStoreTopMeta(activePaint);
      renderEquippedItemsBar();
    }

    if (!crateModalOverlayEl) {
      crateModalOverlayEl = document.createElement("div");
      crateModalOverlayEl.id = "mysteryCrateModalOverlay";
      crateModalOverlayEl.style.cssText = [
        "display:none",
        "position:fixed",
        "inset:0",
        "z-index:175",
        "background:rgba(2,6,23,0.82)",
        "backdrop-filter:blur(5px)",
        "align-items:center",
        "justify-content:center",
        "padding:14px"
      ].join(";");

      const modalCard = document.createElement("div");
      modalCard.style.cssText = [
        "width:100%",
        "max-width:340px",
        "border-radius:18px",
        "padding:12px 14px",
        "background:linear-gradient(160deg,#0f172a,#1e1b4b)",
        "border:1px solid rgba(250,204,21,0.55)",
        "box-shadow:0 20px 44px rgba(0,0,0,0.7)",
        "text-align:center"
      ].join(";");

      const headRow = document.createElement("div");
      headRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;";
      headRow.innerHTML = '<span style="font-size:12px;font-weight:900;color:#fde047;">📦 MYSTERY CRATE</span>';

      crateCloseBtnEl = document.createElement("button");
      crateCloseBtnEl.type = "button";
      crateCloseBtnEl.textContent = "✕";
      crateCloseBtnEl.style.cssText =
        "padding:2px 8px;border-radius:8px;border:1px solid rgba(148,163,184,0.35);background:rgba(15,23,42,0.85);color:#e2e8f0;font-size:11px;font-weight:800;cursor:pointer;";
      crateCloseBtnEl.addEventListener("click", closeMysteryCrateModal);
      headRow.appendChild(crateCloseBtnEl);

      crate3DHostEl = document.createElement("div");
      crate3DHostEl.style.cssText =
        "width:100%;height:156px;border-radius:14px;overflow:hidden;border:1px solid rgba(250,204,21,0.35);background:#070d1a;";

      crateTapBtnEl = document.createElement("button");
      crateTapBtnEl.type = "button";
      crateTapBtnEl.style.cssText = [
        "margin-top:10px",
        "width:100%",
        "padding:10px 14px",
        "border-radius:12px",
        "border:none",
        "background:linear-gradient(135deg,#facc15,#f59e0b)",
        "color:#0f172a",
        "font-size:13px",
        "font-weight:900",
        "cursor:pointer",
        "box-shadow:0 8px 20px rgba(250,204,21,0.3)"
      ].join(";");
      crateTapBtnEl.addEventListener("click", handleTapToOpen3DCrate);

      crateResultCardEl = document.createElement("div");
      crateResultCardEl.style.cssText = [
        "display:none",
        "margin-top:10px",
        "padding:9px 11px",
        "border-radius:12px",
        "background:rgba(2,6,23,0.9)",
        "border:1px solid #facc15"
      ].join(";");

      crateClaimNextBtnEl = document.createElement("button");
      crateClaimNextBtnEl.type = "button";
      crateClaimNextBtnEl.style.cssText = [
        "display:none",
        "margin-top:8px",
        "width:100%",
        "justify-content:center",
        "padding:8px 12px",
        "border-radius:10px",
        "border:1px solid rgba(56,189,248,0.5)",
        "background:rgba(15,23,42,0.9)",
        "color:#38bdf8",
        "font-size:11px",
        "font-weight:900",
        "cursor:pointer"
      ].join(";");
      crateClaimNextBtnEl.addEventListener("click", handleTapToOpen3DCrate);

      modalCard.appendChild(headRow);
      modalCard.appendChild(crate3DHostEl);
      modalCard.appendChild(crateTapBtnEl);
      modalCard.appendChild(crateResultCardEl);
      modalCard.appendChild(crateClaimNextBtnEl);
      crateModalOverlayEl.appendChild(modalCard);
      document.body.appendChild(crateModalOverlayEl);
    }

    const goCard = screens.gameover ? screens.gameover.querySelector(".card") : null;

    if (goCard && !gameOverWordRewardBarEl) {
      gameOverWordRewardBarEl = document.createElement("div");
      gameOverWordRewardBarEl.id = "gameOverWordRewardBar";
      gameOverWordRewardBarEl.style.cssText = [
        "margin:0 auto 10px auto",
        "padding:8px 10px",
        "border-radius:12px",
        "background:rgba(15,23,42,0.92)",
        "border:1px solid rgba(250,204,21,0.4)",
        "text-align:left"
      ].join(";");
      if (reviveInfoText && reviveInfoText.parentElement) {
        reviveInfoText.parentElement.insertBefore(gameOverWordRewardBarEl, reviveInfoText);
      } else {
        goCard.appendChild(gameOverWordRewardBarEl);
      }
    }

    if (goRunCoinsEl && !doubleCoinsBtn) {
      const coinStatBox = goRunCoinsEl.closest(".stat-box");
      if (coinStatBox && coinStatBox.parentElement) {
        doubleCoinsBarEl = document.createElement("div");
        doubleCoinsBarEl.style.cssText = [
          "margin-bottom:12px",
          "display:flex",
          "justify-content:center",
          "opacity:0",
          "transform:translateY(8px)",
          "transition:opacity 0.28s ease, transform 0.28s ease"
        ].join(";");

        doubleCoinsBtn = document.createElement("button");
        doubleCoinsBtn.type = "button";
        doubleCoinsBtn.className = "chip-btn";
        doubleCoinsBtn.style.cssText = "padding:7px 14px;font-size:12px;background:#1e293b;color:#facc15;border-color:rgba(250,204,21,0.45);";
        doubleCoinsBtn.textContent = "2X 🪙";
        doubleCoinsBtn.addEventListener("click", handleOptionalDoubleCoins);

        doubleCoinsBarEl.appendChild(doubleCoinsBtn);
        coinStatBox.parentElement.insertAdjacentElement("afterend", doubleCoinsBarEl);
      }
    }

    if (goCard && !circleWrapEl) {
      circleWrapEl = document.createElement("div");
      circleWrapEl.id = "reviveCircleBox";
      circleWrapEl.style.cssText = [
        "display:none",
        "margin:0 auto 12px auto",
        "padding:10px 12px",
        "border-radius:15px",
        "background:rgba(30,41,59,0.88)",
        "border:1px solid rgba(255,255,255,0.14)"
      ].join(";");

      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;";

      const svgHolder = document.createElement("div");
      svgHolder.style.cssText = "position:relative;width:58px;height:58px;display:flex;align-items:center;justify-content:center;";
      svgHolder.innerHTML = [
        '<svg width="58" height="58" viewBox="0 0 64 64" style="transform:rotate(-90deg);">',
        '<circle cx="32" cy="32" r="26" fill="none" stroke="#334155" stroke-width="6"></circle>',
        '<circle id="reviveCircleProgress" cx="32" cy="32" r="26" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" stroke-dasharray="163.36" stroke-dashoffset="0"></circle>',
        "</svg>",
        '<span id="reviveCircleNum" style="position:absolute;font-size:14px;font-weight:900;color:#f8fafc;">7s</span>'
      ].join("");

      const infoCol = document.createElement("div");
      infoCol.style.cssText = "text-align:left;";

      circleLoseLobbyBtn = document.createElement("button");
      circleLoseLobbyBtn.type = "button";
      circleLoseLobbyBtn.className = "chip-btn";
      circleLoseLobbyBtn.textContent = "🏠 Lobby";
      circleLoseLobbyBtn.addEventListener("click", handleLoseAndReturnLobby);

      infoCol.appendChild(circleLoseLobbyBtn);
      row.appendChild(svgHolder);
      row.appendChild(infoCol);
      circleWrapEl.appendChild(row);

      if (reviveInfoText && reviveInfoText.parentElement) {
        reviveInfoText.parentElement.insertBefore(circleWrapEl, reviveInfoText.nextSibling);
      } else {
        goCard.appendChild(circleWrapEl);
      }

      circleRingEl = circleWrapEl.querySelector("#reviveCircleProgress");
      circleNumEl = circleWrapEl.querySelector("#reviveCircleNum");
    }

    renderChampionBanner();
    renderMissionPanels();
    renderEquippedItemsBar();
    applyMobileResponsiveStyles();
  }

  function clearPosterTimers() {
    if (posterRevealTimerId !== null) { clearTimeout(posterRevealTimerId); posterRevealTimerId = null; }
    if (countUpRafId !== null) { cancelAnimationFrame(countUpRafId); countUpRafId = null; }
  }

  function stopReviveCircleTimer() {
    if (circleIntervalId !== null) { clearInterval(circleIntervalId); circleIntervalId = null; }
    if (circleWrapEl) circleWrapEl.style.display = "none";
  }

  function clearActiveAdTimer() {
    if (adTimerId !== null) { clearInterval(adTimerId); adTimerId = null; }
  }

  function handleLoseAndReturnLobby() {
    clearPosterTimers();
    stopReviveCircleTimer();
    clearActiveAdTimer();
    previewPaintId = null;
    gameState = "welcome";
    showScreen("welcome");
    rebuildPlayer();
    refreshLiveChampionBanner();
  }

  function startReviveCircleTimer() {
    ensureCustomUI();
    stopReviveCircleTimer();

    const revivesLeft = Math.max(0, MAX_REVIVES_PER_RUN - revivesUsed);
    if (revivesLeft <= 0 || !circleWrapEl) return;

    circleSecondsLeft = REVIVE_CIRCLE_SECONDS;
    circleWrapEl.style.display = "block";
    const circumference = 2 * Math.PI * 26;

    function renderCircle() {
      if (circleNumEl) circleNumEl.textContent = circleSecondsLeft + "s";
      if (circleRingEl) {
        const ratio = Math.max(0, circleSecondsLeft / REVIVE_CIRCLE_SECONDS);
        circleRingEl.style.strokeDashoffset = String(circumference * (1 - ratio));
      }
    }

    renderCircle();
    circleIntervalId = setInterval(function () {
      circleSecondsLeft -= 1;
      renderCircle();
      if (circleSecondsLeft <= 0) {
        if (circleIntervalId !== null) { clearInterval(circleIntervalId); circleIntervalId = null; }
        if (circleNumEl) circleNumEl.textContent = "0s";
        if (watchAdBtn) watchAdBtn.style.display = "none";
      }
    }, 1000);
  }

  function handleOptionalDoubleCoins() {
    if (doubleCoinsClaimed || runCoins <= 0) return;
    doubleCoinsClaimed = true;
    const bonusCoins = runCoins;
    runCoins *= 2;
    ProfileService.data.totalCoins = (ProfileService.data.totalCoins || 0) + bonusCoins;
    ProfileService.save();

    if (goRunCoinsEl) goRunCoinsEl.textContent = runCoins;
    if (doubleCoinsBtn) {
      doubleCoinsBtn.disabled = true;
      doubleCoinsBtn.textContent = "2X ✓";
    }
    AudioEngine.sfxCoin();
    syncUI();
  }

  function revealAfterCoinsShown() {
    if (doubleCoinsBarEl) {
      doubleCoinsBarEl.style.opacity = "1";
      doubleCoinsBarEl.style.transform = "translateY(0)";
    }
  }

  function animateEndPosterSequence(finalScore, finalCoins) {
    ensureCustomUI();
    clearPosterTimers();

    if (doubleCoinsBarEl) {
      doubleCoinsBarEl.style.opacity = "0";
      doubleCoinsBarEl.style.transform = "translateY(8px)";
    }

    const startTime = performance.now();
    const duration = 520;

    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      if (goScoreEl) goScoreEl.textContent = Math.floor(finalScore * eased);
      if (goRunCoinsEl) goRunCoinsEl.textContent = Math.floor(finalCoins * eased);
      if (t < 1) {
        countUpRafId = requestAnimationFrame(tick);
      } else {
        countUpRafId = null;
        if (goScoreEl) goScoreEl.textContent = Math.floor(finalScore);
        if (goRunCoinsEl) goRunCoinsEl.textContent = Math.floor(finalCoins);
        posterRevealTimerId = setTimeout(function () {
          posterRevealTimerId = null;
          revealAfterCoinsShown();
        }, 180);
      }
    }

    countUpRafId = requestAnimationFrame(tick);
  }

  const hasThree = typeof window.THREE !== "undefined";
  const hasGLTFLoader = hasThree && typeof window.THREE.GLTFLoader === "function";

  let scene = null;
  let camera = null;
  let renderer = null;
  let hemiLight = null;
  let dirLight = null;
  let sunMesh = null;
  let playerGroup = null;
  let playerCarRig = null;
  let cachedRoadTexture = null;
  let loadedBmwTemplate = null;
  let loadedLampTemplate = null;

  let activeRoadTheme = "night";
  let nextPortalScoreMilestone = getNextPortalGap();
  let runAnimPhase = 0;

  const roadTiles = [];
  const sideLamps3D = [];
  const stationaryClouds3D = [];
  const darkCloudStars3D = [];
  const iceRainPieces3D = [];
  const obstacles3D = [];
  const tyrePickups3D = [];
  const wordLetters3D = [];
  const coins3D = [];
  const diamonds3D = [];
  const lampPickups3D = [];
  const mirrorPortals3D = [];
  const burstParticles3D = [];

  function loadGLBWithAnimations(url) {
    return new Promise(function (resolve) {
      if (!hasGLTFLoader) { resolve(null); return; }
      const loader = new window.THREE.GLTFLoader();
      loader.load(
        url,
        function (gltf) {
          if (!gltf || !gltf.scene) { resolve(null); return; }
          gltf.scene.traverse(function (obj) {
            if (obj.isMesh) {
              obj.frustumCulled = false;
              obj.castShadow = false;
              obj.receiveShadow = false;
              if (obj.material) {
                obj.material.side = window.THREE.DoubleSide;
              }
            }
          });
          resolve({
            scene: gltf.scene,
            animations: Array.isArray(gltf.animations) ? gltf.animations : []
          });
        },
        undefined,
        function () { resolve(null); }
      );
    });
  }

  function buildFallbackBmwRig(paintObj) {
    const T = window.THREE;
    const carRoot = new T.Group();
    const paint = paintObj || CUSTOM_PAINT_COLOURS[0];
    const isMatte = paint.finish === "Matte";
    const isPearl = paint.finish === "Pearl";

    const bodyMat = new T.MeshStandardMaterial({
      color: paint.color || 0xf8fafc,
      roughness: isMatte ? 0.68 : isPearl ? 0.16 : 0.24,
      metalness: isMatte ? 0.12 : isPearl ? 0.85 : 0.72
    });
    const trimDarkMat = new T.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.55 });
    const glassMat = new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.1, metalness: 0.85 });
    const chromeMat = new T.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.15, metalness: 0.92 });
    const headlightMat = new T.MeshBasicMaterial({ color: 0xfef9c3 });
    const taillightMat = new T.MeshBasicMaterial({ color: 0xef4444 });

    const lowerBody = new T.Mesh(new T.BoxGeometry(1.88, 0.54, 4.1), bodyMat);
    lowerBody.position.set(0, 0.56, 0);
    lowerBody.userData.isCarPaintPart = true;
    carRoot.add(lowerBody);

    const hood = new T.Mesh(new T.BoxGeometry(1.78, 0.18, 1.35), bodyMat);
    hood.position.set(0, 0.84, -1.25);
    hood.rotation.x = 0.06;
    hood.userData.isCarPaintPart = true;
    carRoot.add(hood);

    const trunk = new T.Mesh(new T.BoxGeometry(1.8, 0.16, 0.95), bodyMat);
    trunk.position.set(0, 0.84, 1.48);
    trunk.rotation.x = -0.05;
    trunk.userData.isCarPaintPart = true;
    carRoot.add(trunk);

    const cabin = new T.Mesh(new T.BoxGeometry(1.56, 0.52, 1.95), glassMat);
    cabin.position.set(0, 1.06, 0.05);
    carRoot.add(cabin);

    const roof = new T.Mesh(new T.BoxGeometry(1.5, 0.08, 1.45), bodyMat);
    roof.position.set(0, 1.33, 0.08);
    roof.userData.isCarPaintPart = true;
    carRoot.add(roof);

    const diffuser = new T.Mesh(new T.BoxGeometry(1.82, 0.18, 0.24), trimDarkMat);
    diffuser.position.set(0, 0.34, 2.02);
    carRoot.add(diffuser);

    [-0.24, 0.24].forEach(function (gx) {
      const grille = new T.Mesh(new T.BoxGeometry(0.36, 0.22, 0.08), chromeMat);
      grille.position.set(gx, 0.62, -2.06);
      carRoot.add(grille);
    });

    [-0.68, 0.68].forEach(function (hx) {
      const lamp = new T.Mesh(new T.BoxGeometry(0.38, 0.14, 0.08), headlightMat);
      lamp.position.set(hx, 0.68, -2.05);
      carRoot.add(lamp);
    });

    [-0.68, 0.68].forEach(function (tx) {
      const tail = new T.Mesh(new T.BoxGeometry(0.42, 0.15, 0.08), taillightMat);
      tail.position.set(tx, 0.72, 2.05);
      carRoot.add(tail);
    });

    const wheels = [];
    [[-0.96, 0.38, -1.25], [0.96, 0.38, -1.25], [-0.96, 0.38, 1.25], [0.96, 0.38, 1.25]].forEach(function (wc) {
      const wGroup = new T.Group();
      wGroup.position.set(wc[0], wc[1], wc[2]);
      const tire = new T.Mesh(new T.CylinderGeometry(0.38, 0.38, 0.28, 18), trimDarkMat);
      tire.rotation.z = Math.PI / 2;
      wGroup.add(tire);
      const rim = new T.Mesh(new T.CylinderGeometry(0.23, 0.23, 0.3, 14), chromeMat);
      rim.rotation.z = Math.PI / 2;
      wGroup.add(rim);
      carRoot.add(wGroup);
      wheels.push(wGroup);
    });

    carRoot.userData.wheels = wheels;
    return carRoot;
  }

  function normalizeBmwTemplate(rawScene) {
    const T = window.THREE;
    const holder = new T.Group();
    if (!rawScene) return null;

    const copy = rawScene.clone(true);
    copy.rotation.y = Math.PI;
    copy.updateMatrixWorld(true);

    const box = new T.Box3().setFromObject(copy);
    const size = new T.Vector3();
    box.getSize(size);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 4.2 / maxDim;
    copy.scale.multiplyScalar(scale);
    copy.updateMatrixWorld(true);

    const sBox = new T.Box3().setFromObject(copy);
    const sCenter = new T.Vector3();
    sBox.getCenter(sCenter);

    copy.position.x -= sCenter.x;
    copy.position.z -= sCenter.z;
    copy.position.y -= sBox.min.y;

    copy.traverse(function (obj) {
      if (obj.isMesh && obj.material) {
        const matName = ((obj.material.name || "") + " " + (obj.name || "")).toLowerCase();
        const isGlassOrLightOrTire =
          matName.indexOf("glass") !== -1 ||
          matName.indexOf("window") !== -1 ||
          matName.indexOf("tire") !== -1 ||
          matName.indexOf("wheel") !== -1 ||
          matName.indexOf("rim") !== -1 ||
          matName.indexOf("light") !== -1 ||
          matName.indexOf("lamp") !== -1 ||
          matName.indexOf("headlight") !== -1 ||
          matName.indexOf("taillight") !== -1 ||
          matName.indexOf("brake") !== -1;

        if (!isGlassOrLightOrTire) {
          obj.material = obj.material.clone();
          obj.userData.isCarPaintPart = true;
        }
      }
    });

    holder.add(copy);
    return holder;
  }

  function applyPaintToCarRig(carRig, paintObj) {
    if (!carRig || !paintObj) return;
    const isMatte = paintObj.finish === "Matte";
    const isPearl = paintObj.finish === "Pearl";

    carRig.traverse(function (obj) {
      if (obj.isMesh && obj.userData && obj.userData.isCarPaintPart && obj.material && obj.material.color) {
        obj.material.color.setHex(paintObj.color || 0xf8fafc);
        if (typeof obj.material.roughness === "number") {
          obj.material.roughness = isMatte ? 0.68 : isPearl ? 0.16 : 0.25;
        }
        if (typeof obj.material.metalness === "number") {
          obj.material.metalness = isMatte ? 0.12 : isPearl ? 0.85 : 0.7;
        }
        obj.material.needsUpdate = true;
      }
    });
  }

  function buildBmwCarRig(paintObj) {
    const paint = paintObj || CUSTOM_PAINT_COLOURS[0];
    let rig = null;
    if (loadedBmwTemplate) {
      rig = loadedBmwTemplate.clone(true);
      rig.traverse(function (obj) {
        if (obj.isMesh && obj.material) {
          obj.material = obj.material.clone();
          obj.userData.isCarPaintPart = Boolean(obj.userData.isCarPaintPart);
        }
      });
    } else {
      rig = buildFallbackBmwRig(paint);
    }
    applyPaintToCarRig(rig, paint);
    return rig;
  }

  function animateCarRig(carRig, dt, phase, isMoving, steerVal) {
    if (!carRig || !carRig.userData) return;
    const wheels = carRig.userData.wheels || [];
    const spinDelta = isMoving ? dt * (phase * 0.45) : dt * 0.6;
    const frontSteer = Math.max(-0.28, Math.min(0.28, steerVal * 0.22));

    for (let i = 0; i < wheels.length; i++) {
      const w = wheels[i];
      if (w.children[0]) w.children[0].rotation.x -= spinDelta;
      if (w.children[1]) w.children[1].rotation.x -= spinDelta;
      if (i < 2) w.rotation.y = frontSteer;
    }
  }

  function normalizeLampTemplate(rawLamp) {
    const T = window.THREE;
    const holder = new T.Group();
    if (rawLamp) {
      const copy = rawLamp.clone(true);
      copy.updateMatrixWorld(true);
      const box = new T.Box3().setFromObject(copy);
      const size = new T.Vector3();
      box.getSize(size);
      const scale = 5.2 / Math.max(size.y, size.x, size.z, 0.001);
      copy.scale.multiplyScalar(scale);
      copy.updateMatrixWorld(true);
      const sBox = new T.Box3().setFromObject(copy);
      const sCenter = new T.Vector3();
      sBox.getCenter(sCenter);
      copy.position.x -= sCenter.x;
      copy.position.z -= sCenter.z;
      copy.position.y -= sBox.min.y;
      holder.add(copy);
      return holder;
    }
    const pole = new T.Mesh(
      new T.CylinderGeometry(0.11, 0.15, 4.8, 12),
      new T.MeshStandardMaterial({ color: 0x475569, roughness: 0.6, metalness: 0.4 })
    );
    pole.position.y = 2.4;
    holder.add(pole);
    return holder;
  }

  function buildSideLampInstance(sideSign) {
    const template = loadedLampTemplate || normalizeLampTemplate(null);
    const lamp = template.clone(true);
    lamp.rotation.y = sideSign < 0 ? 0 : Math.PI;
    lamp.scale.multiplyScalar(0.95);
    return lamp;
  }

  function rebuildStationaryClouds() {
    if (!scene || !window.THREE) return;
    while (stationaryClouds3D.length > 0) scene.remove(stationaryClouds3D.pop());
    const T = window.THREE;
    const isNight = activeRoadTheme === "night";
    const cloudMat = new T.MeshStandardMaterial({
      color: isNight ? 0x1e293b : 0xffffff,
      roughness: 0.92,
      metalness: 0.05,
      transparent: true,
      opacity: isNight ? 0.92 : 0.9
    });
    const placements = [
      [-28, 22, -135], [26, 24, -145], [-14, 27, -165],
      [18, 25, -175], [-38, 20, -110], [36, 21, -115],
      [0, 29, -155], [-22, 26, -185], [22, 26, -185]
    ];
    placements.forEach(function (pos) {
      const grp = new T.Group();
      const p1 = new T.Mesh(new T.SphereGeometry(4.4, 14, 12), cloudMat);
      p1.scale.set(1.6, 0.65, 0.95);
      const p2 = new T.Mesh(new T.SphereGeometry(3.4, 14, 12), cloudMat);
      p2.scale.set(1.35, 0.58, 0.85);
      p2.position.set(3.8, -0.3, 0.2);
      const p3 = new T.Mesh(new T.SphereGeometry(3.1, 14, 12), cloudMat);
      p3.scale.set(1.25, 0.55, 0.85);
      p3.position.set(-3.6, -0.4, -0.2);
      grp.add(p1); grp.add(p2); grp.add(p3);
      grp.position.set(pos[0], pos[1], pos[2]);
      grp.visible = Boolean((ROAD_THEMES[activeRoadTheme] || {}).showClouds);
      scene.add(grp);
      stationaryClouds3D.push(grp);
    });
  }

  function rebuildDarkCloudStars() {
    if (!scene || !window.THREE) return;
    while (darkCloudStars3D.length > 0) scene.remove(darkCloudStars3D.pop().mesh);
    const T = window.THREE;
    const starColors = [0xffffff, 0xfef08a, 0xbae6fd, 0xfde68a];

    for (let i = 0; i < 120; i++) {
      const mat = new T.MeshBasicMaterial({
        color: starColors[i % starColors.length],
        transparent: true,
        opacity: 0.85
      });
      const star = new T.Mesh(new T.OctahedronGeometry(0.24 + (i % 3) * 0.1, 0), mat);
      const spreadX = ((i * 37) % 120) - 60;
      const skyY = 17 + ((i * 7) % 24);
      const skyZ = -85 - ((i * 19) % 135);
      star.position.set(spreadX, skyY, skyZ);
      star.visible = activeRoadTheme === "night";
      scene.add(star);
      darkCloudStars3D.push({
        mesh: star,
        phase: i * 0.73,
        speed: 2.2 + (i % 5) * 0.65
      });
    }
  }

  function rebuildIceRain() {
    if (!scene || !window.THREE) return;
    while (iceRainPieces3D.length > 0) scene.remove(iceRainPieces3D.pop().mesh);
    const T = window.THREE;
    const iceMat = new T.MeshStandardMaterial({
      color: 0xe0f2fe, emissive: 0x7dd3fc, emissiveIntensity: 0.25,
      roughness: 0.15, metalness: 0.35, transparent: true, opacity: 0.85
    });
    for (let i = 0; i < 65; i++) {
      const piece = new T.Mesh(new T.OctahedronGeometry(0.14 + (i % 3) * 0.04, 0), iceMat);
      piece.position.set(((i * 17) % 34) - 17, (i * 1.7) % 18, -((i * 11) % 95) + 5);
      piece.visible = false;
      scene.add(piece);
      iceRainPieces3D.push({ mesh: piece, fallSpeed: 6.5 + (i % 4) * 1.8, spinSpeed: 2.0 + (i % 3) * 1.1 });
    }
  }

  function makeSingleLanePortalTexture(targetMode) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext("2d");
    const isIce = targetMode === "ice";
    ctx.fillStyle = isIce ? "#0c4a6e" : targetMode === "sunlight" ? "#713f12" : "#0f172a";
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = isIce ? "#7dd3fc" : "#fde047";
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 88);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 25px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(isIce ? "❄️" : targetMode === "sunlight" ? "☀️" : "🌙", 128, 50);
    const tex = new window.THREE.CanvasTexture(canvas);
    tex.colorSpace = window.THREE.SRGBColorSpace;
    return tex;
  }

  function buildSingleLaneMirrorMesh(targetMode) {
    const T = window.THREE;
    const grp = new T.Group();
    const isIce = targetMode === "ice";
    const frameColor = isIce ? 0x38bdf8 : targetMode === "sunlight" ? 0xfacc15 : 0x94a3b8;
    const glassColor = isIce ? 0xbae6fd : targetMode === "sunlight" ? 0xfef08a : 0xcbd5e1;

    [-1.22, 1.22].forEach(function (px) {
      const post = new T.Mesh(new T.BoxGeometry(0.16, 3.2, 0.22), new T.MeshStandardMaterial({ color: frameColor, metalness: 0.85, roughness: 0.2 }));
      post.position.set(px, 1.6, 0);
      grp.add(post);
    });
    const topFrame = new T.Mesh(new T.BoxGeometry(2.6, 0.18, 0.22), new T.MeshStandardMaterial({ color: frameColor, metalness: 0.85, roughness: 0.2 }));
    topFrame.position.set(0, 3.22, 0);
    grp.add(topFrame);
    const glass = new T.Mesh(
      new T.BoxGeometry(2.26, 2.98, 0.08),
      new T.MeshStandardMaterial({
        color: glassColor, emissive: frameColor, emissiveIntensity: 0.42,
        metalness: 0.92, roughness: 0.08, transparent: true, opacity: 0.56
      })
    );
    glass.position.set(0, 1.6, 0);
    grp.add(glass);
    const tag = new T.Mesh(new T.PlaneGeometry(1.6, 0.65), new T.MeshBasicMaterial({ map: makeSingleLanePortalTexture(targetMode), side: T.DoubleSide }));
    tag.position.set(0, 3.72, 0.08);
    grp.add(tag);
    return grp;
  }

  function applyRoadTheme(themeId) {
    const cfg = ROAD_THEMES[themeId] || ROAD_THEMES.night;
    activeRoadTheme = cfg.id;
    if (scene && window.THREE) {
      scene.background = new window.THREE.Color(cfg.sky);
      scene.fog = new window.THREE.FogExp2(cfg.fog, 0.0042);
      if (hemiLight) { hemiLight.color.setHex(cfg.hemiSky); hemiLight.groundColor.setHex(cfg.hemiGround); hemiLight.intensity = cfg.hemiInt; }
      if (dirLight) { dirLight.color.setHex(cfg.dirColor); dirLight.intensity = cfg.dirInt; }
      if (sunMesh) sunMesh.visible = Boolean(cfg.showSun);
      iceRainPieces3D.forEach(function (piece) { piece.mesh.visible = Boolean(cfg.iceRain); });
    }
    rebuildStationaryClouds();
    rebuildDarkCloudStars();
    rebuildRoadTiles();
  }

  function buildWordLetterMesh(letterChar) {
    const T = window.THREE;
    const grp = new T.Group();

    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 116, 116);
    ctx.fillStyle = "#fde047";
    ctx.font = "bold 74px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(letterChar || "A").charAt(0).toUpperCase(), 64, 68);

    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;

    const badge = new T.Mesh(
      new T.BoxGeometry(1.18, 1.18, 0.24),
      new T.MeshStandardMaterial({
        map: tex,
        emissive: 0x0284c7,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.45
      })
    );
    grp.add(badge);
    return grp;
  }

  function buildDiamondMesh() {
    const T = window.THREE;
    const grp = new T.Group();
    const gem = new T.Mesh(new T.OctahedronGeometry(0.62, 0), new T.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.75, roughness: 0.15, metalness: 0.65 }));
    gem.scale.set(0.95, 1.35, 0.95);
    grp.add(gem);
    return grp;
  }

  function buildTyrePickupMesh() {
    const T = window.THREE;
    const grp = new T.Group();
    const tireMat = new T.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.55,
      metalness: 0.25
    });
    const rimMat = new T.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.25,
      metalness: 0.75
    });

    const tire = new T.Mesh(new T.TorusGeometry(0.52, 0.22, 14, 24), tireMat);
    tire.rotation.y = Math.PI / 2;
    grp.add(tire);

    const hub = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.3, 16), rimMat);
    hub.rotation.z = Math.PI / 2;
    grp.add(hub);

    return grp;
  }

  function buildMagnetLampMesh(scaleFactor) {
    const T = window.THREE;
    const s = scaleFactor || 1.15;
    const lamp = new T.Group();
    const goldMat = new T.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.85 });
    const base = new T.Mesh(new T.CylinderGeometry(0.36 * s, 0.46 * s, 0.14 * s, 18), goldMat);
    base.position.y = 0.07 * s;
    lamp.add(base);
    const belly = new T.Mesh(new T.SphereGeometry(0.42 * s, 18, 14), goldMat);
    belly.scale.set(1.25, 0.75, 0.92);
    belly.position.y = 0.34 * s;
    lamp.add(belly);
    return lamp;
  }

  function spawnBurstParticles(originPos, colorHex, count) {
    if (!scene || !window.THREE) return;
    const T = window.THREE;
    const total = count || 20;
    for (let i = 0; i < total; i++) {
      const p = new T.Mesh(new T.OctahedronGeometry(0.15, 0), new T.MeshBasicMaterial({ color: colorHex || 0xfacc15 }));
      p.position.copy(originPos);
      const angle = (i / total) * Math.PI * 2;
      const spread = 3.2 + (i % 5) * 1.3;
      burstParticles3D.push({ mesh: p, vx: Math.cos(angle) * spread, vy: 3.0 + (i % 6) * 1.0, vz: Math.sin(angle) * spread, life: 1.1 });
      scene.add(p);
    }
  }

  function getRoadTexture() {
    if (cachedRoadTexture || !window.THREE) return cachedRoadTexture;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3200; i++) {
      const x = (i * 79) % 256;
      const y = (i * 149) % 256;
      const r = i % 7 === 0 ? 3 : 2;
      if (i % 3 === 0) ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
      else if (i % 3 === 1) ctx.fillStyle = "rgba(15, 23, 42, 0.18)";
      else ctx.fillStyle = "rgba(148, 163, 184, 0.12)";
      ctx.fillRect(x, y, r, r);
    }
    const tex = new window.THREE.CanvasTexture(canvas);
    tex.wrapS = window.THREE.RepeatWrapping;
    tex.wrapT = window.THREE.RepeatWrapping;
    tex.repeat.set(3, 8);
    tex.colorSpace = window.THREE.SRGBColorSpace;
    cachedRoadTexture = tex;
    return cachedRoadTexture;
  }

  function buildTreeMesh(scaleFactor, isObstacle) {
    const T = window.THREE;
    const tree = new T.Group();
    const s = scaleFactor || 1.0;

    const trunk = new T.Mesh(
      new T.CylinderGeometry(0.18 * s, 0.26 * s, 1.3 * s, 12),
      new T.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.88 })
    );
    trunk.position.y = 0.65 * s;
    tree.add(trunk);

    const crown1 = new T.Mesh(
      new T.ConeGeometry(1.18 * s, 2.0 * s, 14),
      new T.MeshStandardMaterial({ color: isObstacle ? 0x15803d : 0x166534, roughness: 0.72 })
    );
    crown1.position.y = 1.95 * s;
    tree.add(crown1);

    const crown2 = new T.Mesh(
      new T.ConeGeometry(0.9 * s, 1.65 * s, 14),
      new T.MeshStandardMaterial({ color: isObstacle ? 0x16a34a : 0x22c55e, roughness: 0.68 })
    );
    crown2.position.y = 2.85 * s;
    tree.add(crown2);

    return tree;
  }

  function buildThemedRoadTile() {
    const T = window.THREE;
    const cfg = ROAD_THEMES[activeRoadTheme] || ROAD_THEMES.night;
    const tile = new T.Group();
    const roadTex = getRoadTexture();

    const road = new T.Mesh(
      new T.BoxGeometry(ROAD_WIDTH, 0.26, ROAD_TILE_LENGTH),
      new T.MeshStandardMaterial({ map: roadTex || null, color: cfg.roadTint, roughness: cfg.roughness, metalness: cfg.metalness })
    );
    road.position.set(0, -0.13, -ROAD_TILE_LENGTH * 0.5);
    tile.add(road);

    [-5.35, 5.35].forEach(function (bankX) {
      const bank = new T.Mesh(
        new T.BoxGeometry(0.65, 0.34, ROAD_TILE_LENGTH),
        new T.MeshStandardMaterial({ map: roadTex || null, color: cfg.bankTint, roughness: cfg.roughness, metalness: cfg.metalness })
      );
      bank.position.set(bankX, -0.11, -ROAD_TILE_LENGTH * 0.5);
      tile.add(bank);
    });

    [-4.65, 4.65].forEach(function (edgeX) {
      const edgeBorder = new T.Mesh(new T.BoxGeometry(0.18, 0.035, ROAD_TILE_LENGTH), new T.MeshStandardMaterial({ color: cfg.edgeColor, roughness: 0.85 }));
      edgeBorder.position.set(edgeX, 0.018, -ROAD_TILE_LENGTH * 0.5);
      tile.add(edgeBorder);
    });

    [-1.5, 1.5].forEach(function (divX) {
      for (let z = -3.5; z > -ROAD_TILE_LENGTH; z -= 8.33) {
        const marker = new T.Mesh(new T.BoxGeometry(0.11, 0.028, 3.8), new T.MeshStandardMaterial({ color: cfg.dividerColor, roughness: 0.8 }));
        marker.position.set(divX, 0.016, z);
        tile.add(marker);
      }
    });

    [-10.2, 10.2].forEach(function (sideX) {
      const verge = new T.Mesh(new T.BoxGeometry(9.2, 0.2, ROAD_TILE_LENGTH), new T.MeshStandardMaterial({ color: cfg.vergeColor, roughness: 0.9 }));
      verge.position.set(sideX, -0.15, -ROAD_TILE_LENGTH * 0.5);
      tile.add(verge);
    });

    return tile;
  }

  function rebuildSideProps() {
    if (!scene || !window.THREE) return;
    while (sideLamps3D.length > 0) scene.remove(sideLamps3D.pop());
    for (let z = 12; z >= -180; z -= 16) {
      [-6.4, 6.4].forEach(function (sideX) {
        const lamp = buildSideLampInstance(sideX);
        lamp.position.set(sideX, 0, z);
        scene.add(lamp);
        sideLamps3D.push(lamp);
      });
    }
  }

  function rebuildPlayer() {
    if (!scene || !window.THREE) return;
    if (playerGroup) {
      scene.remove(playerGroup);
      playerGroup = null;
      playerCarRig = null;
    }

    const activePaint = getDisplayedCarPaint();

    playerGroup = new window.THREE.Group();
    playerCarRig = buildBmwCarRig(activePaint);
    playerGroup.add(playerCarRig);

    scene.add(playerGroup);
    updateStoreTopMeta(activePaint);
    renderEquippedItemsBar();
    if (gameState === "store") {
      ensureStoreGlbShowcase(activePaint);
    }
  }

  function rebuildRoadTiles() {
    if (!scene) return;
    while (roadTiles.length > 0) scene.remove(roadTiles.pop());
    for (let i = 0; i < 5; i++) {
      const tile = buildThemedRoadTile();
      tile.position.z = ROAD_TILE_LENGTH - i * ROAD_TILE_LENGTH;
      scene.add(tile);
      roadTiles.push(tile);
    }
    rebuildSideProps();
  }

  function init3D() {
    if (!hasThree || !container) return;
    const T = window.THREE;
    const cfg = ROAD_THEMES[activeRoadTheme] || ROAD_THEMES.night;

    scene = new T.Scene();
    scene.background = new T.Color(cfg.sky);
    scene.fog = new T.FogExp2(cfg.fog, 0.0042);

    camera = new T.PerspectiveCamera(58, (window.innerWidth || 1280) / Math.max(1, window.innerHeight || 720), 0.1, 420);
    camera.position.set(0, 3.6, 7.6);
    camera.lookAt(0, 1.25, -15);

    renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth || 1280, window.innerHeight || 720);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    hemiLight = new T.HemisphereLight(cfg.hemiSky, cfg.hemiGround, cfg.hemiInt);
    scene.add(hemiLight);

    dirLight = new T.DirectionalLight(cfg.dirColor, cfg.dirInt);
    dirLight.position.set(14, 28, 12);
    scene.add(dirLight);

    sunMesh = new T.Mesh(new T.SphereGeometry(7.5, 24, 20), new T.MeshBasicMaterial({ color: 0xfef08a, fog: false }));
    sunMesh.position.set(22, 30, -210);
    sunMesh.visible = false;
    scene.add(sunMesh);

    rebuildStationaryClouds();
    rebuildDarkCloudStars();
    rebuildIceRain();
    rebuildPlayer();
    rebuildRoadTiles();

    window.addEventListener("resize", function () {
      if (!camera || !renderer) return;
      const w = window.innerWidth || 1280;
      const h = Math.max(1, window.innerHeight || 720);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      applyMobileResponsiveStyles();
      if (gameState === "store" && storeGlbHostEl) {
        ensureStoreGlbShowcase(getDisplayedCarPaint());
      }
      if (crateModalOpen && crate3DHostEl) {
        ensureCrate3DScene();
      }
    });
  }

  async function loadAssets() {
    if (!hasThree) return;
    if (loadingStepText) loadingStepText.textContent = "Loading 3D...";
    const results = await Promise.all([
      loadGLBWithAnimations(BMW_MODEL_FILE),
      loadGLBWithAnimations(LAMP_MODEL_FILE)
    ]);
    loadedBmwTemplate = normalizeBmwTemplate(results[0] ? results[0].scene : null);
    loadedLampTemplate = normalizeLampTemplate(results[1] ? results[1].scene : null);
    rebuildPlayer();
    rebuildRoadTiles();
  }

  function clearEntities() {
    obstacles3D.forEach(function (o) { if (scene) scene.remove(o.mesh); });
    obstacles3D.length = 0;
    tyrePickups3D.forEach(function (t) { if (scene) scene.remove(t.mesh); });
    tyrePickups3D.length = 0;
    wordLetters3D.forEach(function (w) { if (scene) scene.remove(w.mesh); });
    wordLetters3D.length = 0;
    coins3D.forEach(function (c) { if (scene) scene.remove(c.mesh); });
    coins3D.length = 0;
    diamonds3D.forEach(function (d) { if (scene) scene.remove(d.mesh); });
    diamonds3D.length = 0;
    lampPickups3D.forEach(function (l) { if (scene) scene.remove(l.mesh); });
    lampPickups3D.length = 0;
    mirrorPortals3D.forEach(function (m) { if (scene) scene.remove(m.mesh); });
    mirrorPortals3D.length = 0;
    burstParticles3D.forEach(function (p) { if (scene) scene.remove(p.mesh); });
    burstParticles3D.length = 0;
  }

  function formatCoins(amount) {
    return Number(amount || 0).toLocaleString("en-IN");
  }

  function renderStore() {
    if (!storeItemsList) return;
    if (storeCoinsEl) storeCoinsEl.textContent = Math.floor(ProfileService.data.totalCoins);
    renderEquippedItemsBar();

    const isColorTab = activeStoreTab === "colors" || activeStoreTab === "characters";
    const items = isColorTab ? CUSTOM_PAINT_COLOURS : (STORE_ITEMS[activeStoreTab] || []);
    const equipProp = isColorTab
      ? "equippedCharacter"
      : activeStoreTab === "trails" ? "equippedTrail" : "equippedSkill";

    storeItemsList.innerHTML = "";
    items.forEach(function (item) {
      const owned = ProfileService.data.ownedIds.indexOf(item.id) !== -1;
      const equipped = ProfileService.data[equipProp] === item.id;
      const isPreviewed = isColorTab && previewPaintId === item.id;
      const isDiamondItem = item.currency === "diamonds";
      const currIcon = isDiamondItem ? "💎" : "🪙";

      const card = document.createElement("div");
      card.className = "store-card" + (equipped || isPreviewed ? " equipped" : "");
      card.style.background = item.isRare
        ? "linear-gradient(160deg, rgba(30,27,75,0.92), rgba(15,23,42,0.92))"
        : "rgba(15, 23, 42, 0.88)";
      if (item.isRare && !equipped && !isPreviewed) {
        card.style.borderColor = "rgba(34, 211, 238, 0.45)";
      }

      if (isColorTab) {
        card.style.cursor = "pointer";
        const previewThisColour = function () {
          if (previewPaintId !== item.id) {
            applyPaintToLiveViews(item.id);
            renderStore();
          }
        };
        card.onmouseenter = previewThisColour;
        card.onclick = previewThisColour;
      }

      if (isColorTab && typeof item.color === "number") {
        const swatch = document.createElement("div");
        const hexCss = "#" + item.color.toString(16).padStart(6, "0");
        swatch.style.cssText =
          "width:100%;height:32px;border-radius:10px;margin-bottom:6px;background:" +
          hexCss +
          ";border:1px solid rgba(255,255,255,0.35);";
        card.appendChild(swatch);
      }

      const title = document.createElement("div");
      title.className = "store-card-title";
      title.textContent = item.name;

      const desc = document.createElement("div");
      desc.className = "store-card-desc";
      desc.textContent = item.desc;

      const price = document.createElement("div");
      price.className = "store-card-price";
      if (isDiamondItem && !owned) price.style.color = "#22d3ee";
      price.textContent = owned
        ? (equipped ? "✓" : "○")
        : currIcon + " " + formatCoins(item.price);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "store-action-btn" + (equipped ? " equipped-btn" : "");

      if (equipped) {
        btn.textContent = "✓";
        btn.onclick = function (e) {
          e.stopPropagation();
          if (isColorTab) {
            applyPaintToLiveViews(item.id);
            renderStore();
          }
        };
      } else if (owned) {
        btn.textContent = "Use";
        btn.onclick = function (e) {
          e.stopPropagation();
          ProfileService.data[equipProp] = item.id;
          if (isColorTab) previewPaintId = item.id;
          ProfileService.save();
          rebuildPlayer();
          renderStore();
          syncUI();
        };
      } else {
        const balance = isDiamondItem
          ? (ProfileService.data.totalDiamonds || 0)
          : (ProfileService.data.totalCoins || 0);
        const canAfford = balance >= item.price;
        btn.textContent = currIcon + " " + formatCoins(item.price);
        if (isDiamondItem && canAfford) {
          btn.style.background = "linear-gradient(135deg,#06b6d4,#2563eb)";
          btn.style.color = "#ffffff";
        }
        btn.disabled = !canAfford;
        btn.onclick = function (e) {
          e.stopPropagation();
          if (isDiamondItem) {
            if ((ProfileService.data.totalDiamonds || 0) < item.price) return;
            ProfileService.data.totalDiamonds -= item.price;
          } else {
            if ((ProfileService.data.totalCoins || 0) < item.price) return;
            ProfileService.data.totalCoins -= item.price;
          }
          ProfileService.data.ownedIds.push(item.id);
          ProfileService.data[equipProp] = item.id;
          if (isColorTab) previewPaintId = item.id;
          ProfileService.save();
          AudioEngine.sfxCoin();
          rebuildPlayer();
          renderStore();
          syncUI();
        };
      }

      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(price);
      card.appendChild(btn);
      storeItemsList.appendChild(card);
    });

    const activePaint = getDisplayedCarPaint();
    ensureStoreGlbShowcase(activePaint);
    updateStoreTopMeta(activePaint);
  }

  function syncUI() {
    ensureCustomUI();
    const p = ProfileService.data;
    const isSound = Boolean(p.soundEnabled);
    const mult = getScoreMultiplier();

    if (hudPlayerNameEl) hudPlayerNameEl.textContent = p.playerName + " • " + mult + "x";
    if (homePlayerNameEl) homePlayerNameEl.textContent = p.playerName + " (" + mult + "x)";
    if (homeBestScoreEl) homeBestScoreEl.textContent = Math.floor(p.bestScore);
    if (homeTotalCoinsEl) homeTotalCoinsEl.textContent = Math.floor(p.totalCoins);

    if (menuLevelEl) menuLevelEl.textContent = p.level || 1;
    if (menuBestScoreEl) menuBestScoreEl.textContent = Math.floor(p.bestScore);
    if (menuTotalCoinsEl) menuTotalCoinsEl.textContent = Math.floor(p.totalCoins);
    if (storeCoinsEl) storeCoinsEl.textContent = Math.floor(p.totalCoins);
    if (menuMissionText) {
      menuMissionText.textContent = "Lv." + (p.level || 1) + " • " + renderWordProgressBadge();
    }

    if (soundToggle) soundToggle.checked = isSound;
    if (muteBtn) muteBtn.textContent = isSound ? "🔊" : "🔇";
    if (settingsSoundStatus) settingsSoundStatus.textContent = isSound ? "ON" : "OFF";

    renderChampionBanner();
    renderMissionPanels();
    renderEquippedItemsBar();
    if (crateModalOpen) refreshCrateTapButtonState();
    applyMobileResponsiveStyles();
  }

  function showScreen(name) {
    if (name !== "ad") clearActiveAdTimer();
    if (name !== "gameover") { clearPosterTimers(); stopReviveCircleTimer(); }
    if (name !== "store") previewPaintId = null;
    if (name !== "welcome") {
      setLobbySettingsOpen(false);
    }

    Object.keys(screens).forEach(function (key) {
      if (screens[key]) screens[key].classList.remove("active");
    });
    syncUI();
    if (name === "store") renderStore();
    if (name === "welcome") refreshLiveChampionBanner();
    if (hud) {
      if (name === "playing" || name === "paused" || name === "gameover" || name === "ad") hud.classList.remove("hidden");
      else hud.classList.add("hidden");
    }
    if (screens[name]) screens[name].classList.add("active");
    rebuildPlayer();
    AudioEngine.syncBgmState();
  }

  function updateHud() {
    if (hudScoreEl) hudScoreEl.textContent = Math.floor(score);
    if (hudTotalCoinsEl) hudTotalCoinsEl.textContent = Math.floor(runCoins);
    if (hudStatusEl) {
      const mult = getScoreMultiplier();
      const targetCh = getNextTargetLetterChar();
      if (boosterTimer > 0) hudStatusEl.textContent = "🚀 2X " + Math.ceil(boosterTimer) + "s";
      else if (tyreJumpTimer > 0) hudStatusEl.textContent = "🛞 PASS " + Math.ceil(tyreJumpTimer) + "s";
      else if (lampMagnetTimer > 0) hudStatusEl.textContent = "🧲 " + Math.ceil(lampMagnetTimer) + "s";
      else hudStatusEl.textContent = mult + "x • '" + targetCh + "'";
    }
  }

  function addEyePower(amount) {
    const s = getEquippedObj("skills", "equippedSkill", "eye_core_1");
    eyePower = Math.max(0, Math.min(100, eyePower + amount * 1.2 * (s.eyeGainMult || 1)));
  }

  function startNewRun() {
    setLobbySettingsOpen(false);
    closeMissionPage();
    closeLeaderboardPage();
    clearActiveAdTimer();
    clearPosterTimers();
    stopReviveCircleTimer();
    clearEntities();
    AudioEngine.init();

    previewPaintId = null;
    activeRoadTheme = "night";
    nextPortalScoreMilestone = getNextPortalGap();
    runAnimPhase = 0;

    rebuildPlayer();
    applyRoadTheme("night");

    score = 0;
    levelUpsInRun = 0;
    runCoins = 0;
    lampMagnetTimer = 0;
    prevLampMagnetTimer = 0;
    boosterTimer = 0;
    boosterUsesInRun = 0;
    tyreJumpTimer = 0;
    nextTyreScoreMilestone = getRandomItemSpacingGap();
    nextLampScoreMilestone = getRandomItemSpacingGap() + 2500;
    nextWordLetterScoreMilestone = getRandomItemSpacingGap();
    revivesUsed = 0;
    doubleCoinsClaimed = false;
    eyePower = 25;
    eyeFocusTimer = 0;
    obsessionMeter = 0;
    obsessionActive = false;
    speed = getLevelAdjustedSpeed(0);
    spawnTimer = 0.85;
    rareDiamondSpawnedInBand = false;
    shakeTimer = 0;

    player.targetLane = 1;
    player.laneX = LANE_X[1];
    player.y = 0;
    player.vy = 0;
    player.isJumping = false;
    player.isSliding = false;
    player.slideTimer = 0;
    player.invulnTimer = 1.2;

    gameState = "playing";
    updateHud();
    showScreen("playing");
  }

  function triggerGameOver() {
    shakeTimer = 0.42;
    obsessionActive = false;
    obsessionMeter = 0;
    lampMagnetTimer = 0;
    prevLampMagnetTimer = 0;
    boosterTimer = 0;
    tyreJumpTimer = 0;

    if (playerGroup) {
      spawnBurstParticles(
        new window.THREE.Vector3(player.laneX, player.y + 0.9, 0),
        0x22c55e,
        24
      );
    }

    checkAndApply30kLevelUp();
    recordMissionEvent("run_coins", Math.floor(runCoins), true);
    recordMissionEvent("run_score", Math.floor(score), true);

    const finalScore = Math.floor(score);
    const finalCoins = Math.floor(runCoins);
    if (finalScore > ProfileService.data.bestScore) ProfileService.data.bestScore = finalScore;
    ProfileService.save();
    submitScoreToLeaderboard(finalScore, finalCoins, ProfileService.data.level || 1);

    if (goLevelEl) goLevelEl.textContent = ProfileService.data.level || 1;

    const revivesLeft = Math.max(0, MAX_REVIVES_PER_RUN - revivesUsed);
    if (reviveInfoText) reviveInfoText.textContent = revivesLeft + " / " + MAX_REVIVES_PER_RUN;
    if (watchAdBtn) {
      watchAdBtn.style.display = revivesLeft > 0 ? "inline-block" : "none";
      watchAdBtn.textContent = "↻ (" + revivesLeft + ")";
    }

    ensureCustomUI();
    if (doubleCoinsBtn) {
      doubleCoinsBtn.disabled = doubleCoinsClaimed || finalCoins <= 0;
      doubleCoinsBtn.style.display = finalCoins > 0 ? "inline-flex" : "none";
      doubleCoinsBtn.textContent = doubleCoinsClaimed ? "2X ✓" : "2X 🪙";
    }

    gameState = "gameover";
    showScreen("gameover");
    animateEndPosterSequence(finalScore, finalCoins);

    if (revivesLeft > 0) startReviveCircleTimer();
    else stopReviveCircleTimer();
  }

  function startReviveAdFlow() {
    const revivesLeft = MAX_REVIVES_PER_RUN - revivesUsed;
    if (revivesLeft <= 0) return;
    clearPosterTimers();
    stopReviveCircleTimer();
    clearActiveAdTimer();
    gameState = "ad";
    showScreen("ad");

    let elapsed = 0;
    const totalMs = 2200;
    const stepMs = 60;
    if (adProgressBar) adProgressBar.style.width = "0%";
    if (adCountdownText) adCountdownText.textContent = "2s...";

    adTimerId = setInterval(function () {
      elapsed += stepMs;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      const secLeft = Math.max(1, Math.ceil((totalMs - elapsed) / 1000));
      if (adProgressBar) adProgressBar.style.width = pct + "%";
      if (adCountdownText) adCountdownText.textContent = secLeft + "s...";
      if (elapsed >= totalMs) {
        clearActiveAdTimer();
        completeRevive();
      }
    }, stepMs);
  }

  function completeRevive() {
    revivesUsed += 1;
    for (let i = obstacles3D.length - 1; i >= 0; i--) {
      if (obstacles3D[i].mesh.position.z > -38 && obstacles3D[i].mesh.position.z < 12) {
        scene.remove(obstacles3D[i].mesh);
        obstacles3D.splice(i, 1);
      }
    }
    player.y = 0;
    player.vy = 0;
    player.isJumping = false;
    player.isSliding = false;
    player.invulnTimer = 2.4;
    gameState = "playing";
    updateHud();
    showScreen("playing");
  }

  function activateSingleLaneMirror(portalEntry, idx) {
    if (!portalEntry || portalEntry.triggered) return;
    portalEntry.triggered = true;
    const targetMode = portalEntry.targetMode;
    applyRoadTheme(targetMode);
    recordMissionEvent("portals", 1, false);

    spawnBurstParticles(
      new window.THREE.Vector3(LANE_X[portalEntry.lane], 1.8, portalEntry.mesh.position.z),
      targetMode === "ice" ? 0x38bdf8 : targetMode === "sunlight" ? 0xfacc15 : 0x94a3b8,
      22
    );

    if (scene && portalEntry.mesh) scene.remove(portalEntry.mesh);
    if (typeof idx === "number" && idx >= 0 && idx < mirrorPortals3D.length) mirrorPortals3D.splice(idx, 1);
    updateHud();
  }

  function spawnPortalLaneCoinHint(laneIdx, portalZ) {
    if (!scene || !window.THREE) return;
    const T = window.THREE;
    [-14, -9.5, -5, 5, 9.5].forEach(function (dz) {
      const coinMesh = new T.Mesh(
        new T.CylinderGeometry(0.42, 0.42, 0.14, 18),
        new T.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65 })
      );
      coinMesh.rotation.z = Math.PI / 2;
      coinMesh.position.set(LANE_X[laneIdx], 0.85, portalZ + dz);
      scene.add(coinMesh);
      coins3D.push({ mesh: coinMesh, lane: laneIdx, magnetized: false });
    });
  }

  function spawnSingleLaneMirror(laneIdx) {
    if (!scene || !window.THREE) return;
    const currentCfg = ROAD_THEMES[activeRoadTheme] || ROAD_THEMES.night;
    const targetMode = currentCfg.next || "ice";
    const portalZ = -115;
    const mesh = buildSingleLaneMirrorMesh(targetMode);
    mesh.position.set(LANE_X[laneIdx], 0, portalZ);
    scene.add(mesh);
    mirrorPortals3D.push({ mesh: mesh, lane: laneIdx, targetMode: targetMode, triggered: false });
    spawnPortalLaneCoinHint(laneIdx, portalZ);
  }

  function spawnRareDiamond(laneIdx) {
    if (!scene || !window.THREE) return;
    const mesh = buildDiamondMesh();
    mesh.position.set(LANE_X[laneIdx], 1.15, -118);
    scene.add(mesh);
    diamonds3D.push({ mesh: mesh, lane: laneIdx });
  }

  function spawnWordLetterPickup(laneIdx) {
    if (!scene || !window.THREE) return;
    const ch = getNextTargetLetterChar();
    const mesh = buildWordLetterMesh(ch);
    mesh.position.set(LANE_X[laneIdx], 1.05, -118);
    scene.add(mesh);
    wordLetters3D.push({ mesh: mesh, lane: laneIdx, letter: ch });
  }

  function spawnTyrePickup(laneIdx) {
    if (!scene || !window.THREE) return;
    const mesh = buildTyrePickupMesh();
    mesh.position.set(LANE_X[laneIdx], 0.72, -118);
    scene.add(mesh);
    tyrePickups3D.push({ mesh: mesh, lane: laneIdx });
  }

  function spawnMagnetLampPickup(laneIdx) {
    if (!scene || !window.THREE) return;
    const mesh = buildMagnetLampMesh(1.18);
    mesh.position.set(LANE_X[laneIdx], 0.95, -118);
    scene.add(mesh);
    lampPickups3D.push({ mesh: mesh, lane: laneIdx });
  }

  function spawnWave3D() {
    if (!scene || !window.THREE) return;
    const T = window.THREE;
    const lanes = [0, 1, 2].sort(function () { return Math.random() - 0.5; });
    const obsCount = Math.random() < 0.65 ? 1 : 2;
    const chosen = lanes.slice(0, obsCount);

    chosen.forEach(function (laneIdx) {
      const treeObs = buildTreeMesh(0.95, true);
      treeObs.position.set(LANE_X[laneIdx], 0, -115);
      scene.add(treeObs);
      obstacles3D.push({ mesh: treeObs, lane: laneIdx, nearMissAwarded: false });
    });

    const safeLanes = lanes.slice(obsCount);
    const pickupLane = safeLanes.length > 0 ? safeLanes[0] : chosen[0];
    let specialSpawnedThisWave = false;

    if (score >= nextPortalScoreMilestone && mirrorPortals3D.length === 0) {
      nextPortalScoreMilestone = Math.floor(score) + getNextPortalGap();
      spawnSingleLaneMirror(pickupLane);
      specialSpawnedThisWave = true;
    }

    if (!specialSpawnedThisWave && score >= nextWordLetterScoreMilestone && wordLetters3D.length === 0) {
      nextWordLetterScoreMilestone = Math.floor(score) + getRandomItemSpacingGap();
      spawnWordLetterPickup(pickupLane);
      specialSpawnedThisWave = true;
    }

    if (!specialSpawnedThisWave && score >= nextTyreScoreMilestone && tyrePickups3D.length === 0) {
      nextTyreScoreMilestone = Math.floor(score) + getRandomItemSpacingGap();
      spawnTyrePickup(pickupLane);
      specialSpawnedThisWave = true;
    }

    if (!specialSpawnedThisWave && score >= nextLampScoreMilestone && lampPickups3D.length === 0) {
      nextLampScoreMilestone = Math.floor(score) + getRandomItemSpacingGap();
      spawnMagnetLampPickup(pickupLane);
      specialSpawnedThisWave = true;
    }

    if (!specialSpawnedThisWave && !rareDiamondSpawnedInBand && score >= RARE_DIAMOND_MIN_SCORE && score <= RARE_DIAMOND_MAX_SCORE) {
      rareDiamondSpawnedInBand = true;
      spawnRareDiamond(pickupLane);
    }

    for (let c = 0; c < 5; c++) {
      const coinLaneIdx = c % 2 === 0 ? pickupLane : lanes[(c + 1) % lanes.length];
      const coinMesh = new T.Mesh(
        new T.CylinderGeometry(0.42, 0.42, 0.14, 18),
        new T.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.55 })
      );
      coinMesh.rotation.z = Math.PI / 2;
      coinMesh.position.set(LANE_X[coinLaneIdx], 0.85, -115 - c * 4.5);
      scene.add(coinMesh);
      coins3D.push({ mesh: coinMesh, lane: coinLaneIdx, magnetized: false });
    }
  }

  function updateParticles(dt) {
    if (!scene) return;
    for (let i = burstParticles3D.length - 1; i >= 0; i--) {
      const p = burstParticles3D[i];
      p.life -= dt;
      p.vy -= 9.5 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += dt * 6;
      p.mesh.rotation.y += dt * 6;
      if (p.life <= 0) { scene.remove(p.mesh); burstParticles3D.splice(i, 1); }
    }
  }

  function updateTwinklingStars(timeSec) {
    if (activeRoadTheme !== "night") return;
    for (let i = 0; i < darkCloudStars3D.length; i++) {
      const st = darkCloudStars3D[i];
      const twinkle = 0.5 + 0.5 * Math.sin(timeSec * st.speed + st.phase);
      const s = 0.65 + twinkle * 0.75;
      st.mesh.scale.set(s, s, s);
      if (st.mesh.material) {
        st.mesh.material.opacity = 0.28 + twinkle * 0.72;
      }
    }
  }

  function updateIceRain(dt) {
    const cfg = ROAD_THEMES[activeRoadTheme];
    if (!cfg || !cfg.iceRain) return;
    for (let i = 0; i < iceRainPieces3D.length; i++) {
      const piece = iceRainPieces3D[i];
      piece.mesh.position.y -= piece.fallSpeed * dt;
      piece.mesh.rotation.x += piece.spinSpeed * dt;
      piece.mesh.rotation.y += piece.spinSpeed * 0.8 * dt;
      if (piece.mesh.position.y < 0.2) piece.mesh.position.y = 16 + (i % 5) * 1.4;
    }
  }

  function collectCoin(idx, mult) {
    const c = coins3D[idx];
    runCoins += 1;
    ProfileService.data.totalCoins += 1;
    score += 15 * mult;
    checkAndApply30kLevelUp();
    recordMissionEvent("run_coins", Math.floor(runCoins), true);
    recordMissionEvent("total_coins", 1, false);
    recordMissionEvent("run_score", Math.floor(score), true);
    obsessionMeter = Math.min(100, obsessionMeter + 8);
    addEyePower(8);
    AudioEngine.sfxCoin();
    scene.remove(c.mesh);
    coins3D.splice(idx, 1);
  }

  function updateCrate3DPreview(dt, nowSec) {
    if (!crateModalOpen || !crate3DRenderer || !crate3DScene || !crate3DCamera || !crate3DGroup) return;

    for (let i = crateBurstSparks3D.length - 1; i >= 0; i--) {
      const sp = crateBurstSparks3D[i];
      sp.life -= dt;
      sp.vy -= 8.5 * dt;
      sp.mesh.position.x += sp.vx * dt;
      sp.mesh.position.y += sp.vy * dt;
      sp.mesh.position.z += sp.vz * dt;
      sp.mesh.rotation.x += dt * 7;
      sp.mesh.rotation.y += dt * 7;
      if (sp.life <= 0) {
        crate3DScene.remove(sp.mesh);
        crateBurstSparks3D.splice(i, 1);
      }
    }

    if (crateBurstPhase > 0) {
      crateBurstPhase += dt * 2.8;
      const p = Math.min(1, crateBurstPhase);
      if (crate3DLidPivot) {
        crate3DLidPivot.rotation.x = -p * 1.55;
      }
      const bounce = Math.sin(p * Math.PI) * 0.42;
      crate3DGroup.position.y = Math.max(0, bounce);
      const sc = 1 + Math.sin(p * Math.PI) * 0.18;
      crate3DGroup.scale.set(sc, sc, sc);
      if (crateBurstPhase >= 1.35) crateBurstPhase = 0;
    } else {
      crate3DGroup.rotation.y += dt * 1.15;
      crate3DGroup.position.y = Math.sin(nowSec * 3.2) * 0.08;
      if (crate3DLidPivot) {
        crate3DLidPivot.rotation.x = Math.sin(nowSec * 4.5) * 0.06;
      }
    }

    if (crate3DRingMesh) {
      crate3DRingMesh.rotation.z += dt * 1.6;
    }

    crate3DRenderer.render(crate3DScene, crate3DCamera);
  }

  function update(dt) {
    if (!hasThree || !scene || !renderer || !camera) return;
    const nowSec = performance.now() * 0.001;
    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
    updateParticles(dt);
    updateTwinklingStars(nowSec);
    updateCrate3DPreview(dt, nowSec);

    if (gameState !== "playing" && gameState !== "paused") {
      lobbyOrbitAngle += dt * 0.45;
      if (playerGroup) {
        playerGroup.visible = true;
        playerGroup.position.set(0, 0, 0);
        playerGroup.rotation.set(0, Math.sin(lobbyOrbitAngle) * 0.35, 0);
        playerGroup.scale.set(1, 1, 1);
        animateCarRig(playerCarRig, dt, lobbyOrbitAngle * 6, false, Math.sin(lobbyOrbitAngle) * 0.4);
      }

      if (gameState === "store" && storeGlbRenderer && storeGlbScene && storeGlbCamera && storeGlbCarRig) {
        storeGlbCarRig.rotation.y = lobbyOrbitAngle * 0.9;
        animateCarRig(storeGlbCarRig, dt, lobbyOrbitAngle * 6, false, Math.sin(lobbyOrbitAngle) * 0.25);
        storeGlbRenderer.render(storeGlbScene, storeGlbCamera);
      }

      camera.fov = 56;
      camera.updateProjectionMatrix();
      camera.position.set(Math.sin(lobbyOrbitAngle) * 4.4, 2.5, 6.2);
      camera.lookAt(0, 0.85, 0);
      renderer.render(scene, camera);
      return;
    }

    if (gameState === "paused") { renderer.render(scene, camera); return; }

    updateIceRain(dt);
    prevLampMagnetTimer = lampMagnetTimer;
    if (lampMagnetTimer > 0) lampMagnetTimer = Math.max(0, lampMagnetTimer - dt);
    if (boosterTimer > 0) boosterTimer = Math.max(0, boosterTimer - dt);
    if (tyreJumpTimer > 0) tyreJumpTimer = Math.max(0, tyreJumpTimer - dt);

    if (prevLampMagnetTimer > 0 && lampMagnetTimer === 0) {
      for (let i = 0; i < coins3D.length; i++) {
        coins3D[i].magnetized = false;
      }
    }

    if (eyeFocusTimer > 0) eyeFocusTimer = Math.max(0, eyeFocusTimer - dt);

    obsessionMeter = Math.min(100, obsessionMeter + dt * 6.5);
    if (!obsessionActive && obsessionMeter >= 100) obsessionActive = true;
    if (obsessionActive) {
      obsessionMeter -= dt * 11;
      if (obsessionMeter <= 0) { obsessionMeter = 0; obsessionActive = false; }
    }

    const skillObj = getEquippedObj("skills", "equippedSkill", "eye_core_1");
    const targetBaseSpeed = getLevelAdjustedSpeed(score);
    const focusFactor = eyeFocusTimer > 0 ? 0.62 : 1.0;
    const obsBoost = obsessionActive ? 1.1 : 1.0;
    const booster2xMult = boosterTimer > 0 ? 2.0 : 1.0;
    speed = Math.min(135, targetBaseSpeed * focusFactor * obsBoost * booster2xMult);

    const moveDist = speed * dt;
    const missionMult = getScoreMultiplier();
    const mult = (obsessionActive ? skillObj.obsessionMult || 1.5 : 1.0) * missionMult * (boosterTimer > 0 ? 1.5 : 1.0);
    score += moveDist * 1.45 * mult;
    checkAndApply30kLevelUp();
    recordMissionEvent("run_score", Math.floor(score), true);
    addEyePower(dt * 3.5);

    for (let i = 0; i < roadTiles.length; i++) roadTiles[i].position.z += moveDist;
    for (let i = 0; i < roadTiles.length; i++) {
      const tile = roadTiles[i];
      if (tile.position.z > ROAD_TILE_LENGTH * 1.5) {
        let minZ = Infinity;
        for (let j = 0; j < roadTiles.length; j++) { if (roadTiles[j].position.z < minZ) minZ = roadTiles[j].position.z; }
        tile.position.z = minZ - ROAD_TILE_LENGTH;
      }
    }

    for (let t = 0; t < sideLamps3D.length; t++) {
      const lamp = sideLamps3D[t];
      lamp.position.z += moveDist;
      if (lamp.position.z > 16) {
        let minLampZ = Infinity;
        for (let k = 0; k < sideLamps3D.length; k++) { if (sideLamps3D[k].position.z < minLampZ) minLampZ = sideLamps3D[k].position.z; }
        lamp.position.z = minLampZ - 16;
      }
    }

    player.laneX += (LANE_X[player.targetLane] - player.laneX) * Math.min(1, dt * 15);

    if (player.isJumping) {
      player.vy -= 26 * dt;
      player.y += player.vy * dt;
      if (player.y <= 0) { player.y = 0; player.vy = 0; player.isJumping = false; }
    }
    if (player.isSliding) {
      player.slideTimer -= dt;
      if (player.slideTimer <= 0) player.isSliding = false;
    }
    if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);

    runAnimPhase += dt * (speed * 0.45);
    if (playerGroup) {
      const blinkSkip = player.invulnTimer > 0 && Math.floor(player.invulnTimer * 16) % 2 === 0;
      playerGroup.visible = !blinkSkip;
      const steerOffset = LANE_X[player.targetLane] - player.laneX;
      playerGroup.position.set(player.laneX, player.y, 0);
      playerGroup.rotation.y = steerOffset * 0.12;
      playerGroup.rotation.z = -steerOffset * 0.055;
      playerGroup.scale.y = player.isSliding ? 0.72 : 1.0;

      animateCarRig(playerCarRig, dt, runAnimPhase, true, steerOffset);
    }

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnWave3D();
      const speedRatio = Math.max(0, (speed - 31) / 51);
      spawnTimer = Math.max(0.76, 1.42 - speedRatio * 0.55) + Math.random() * 0.24;
    }

    for (let m = mirrorPortals3D.length - 1; m >= 0; m--) {
      const mp = mirrorPortals3D[m];
      mp.mesh.position.z += moveDist;
      const pz = mp.mesh.position.z;
      const px = mp.mesh.position.x;
      if (pz >= -3.0 && pz <= 3.5 && (Math.abs(px - player.laneX) < 2.1 || Math.abs(px - LANE_X[player.targetLane]) < 1.35)) {
        activateSingleLaneMirror(mp, m);
        continue;
      }
      if (pz > 15) { scene.remove(mp.mesh); mirrorPortals3D.splice(m, 1); }
    }

    for (let wl = wordLetters3D.length - 1; wl >= 0; wl--) {
      const wItem = wordLetters3D[wl];
      wItem.mesh.position.z += moveDist;
      wItem.mesh.rotation.y += dt * 3.1;
      wItem.mesh.position.y = 1.05 + Math.sin(performance.now() * 0.006 + wl) * 0.14;

      if (
        Math.abs(wItem.mesh.position.z) < 2.0 &&
        Math.abs(wItem.mesh.position.x - player.laneX) < 1.55 &&
        Math.abs(wItem.mesh.position.y - (player.y + 0.95)) < 1.85
      ) {
        spawnBurstParticles(wItem.mesh.position, 0x38bdf8, 20);
        scene.remove(wItem.mesh);
        wordLetters3D.splice(wl, 1);
        onWordLetterCollected(wItem.letter);
        continue;
      }
      if (wItem.mesh.position.z > 14) { scene.remove(wItem.mesh); wordLetters3D.splice(wl, 1); }
    }

    for (let tp = tyrePickups3D.length - 1; tp >= 0; tp--) {
      const tr = tyrePickups3D[tp];
      tr.mesh.position.z += moveDist;
      tr.mesh.rotation.z += dt * 4.5;
      tr.mesh.position.y = 0.72 + Math.sin(performance.now() * 0.007 + tp) * 0.14;

      if (
        Math.abs(tr.mesh.position.z) < 2.1 &&
        Math.abs(tr.mesh.position.x - player.laneX) < 1.55 &&
        Math.abs(tr.mesh.position.y - (player.y + 0.85)) < 1.85
      ) {
        tyreJumpTimer = TYRE_JUMP_BUFF_DURATION;
        spawnBurstParticles(tr.mesh.position, 0x38bdf8, 18);
        AudioEngine.sfxCoin();
        showMissionToast("🛞 Tyre Picked! Normal Jump + 12s Tree Pass");
        scene.remove(tr.mesh);
        tyrePickups3D.splice(tp, 1);
        updateHud();
        continue;
      }
      if (tr.mesh.position.z > 14) { scene.remove(tr.mesh); tyrePickups3D.splice(tp, 1); }
    }

    for (let d = diamonds3D.length - 1; d >= 0; d--) {
      const dm = diamonds3D[d];
      dm.mesh.position.z += moveDist;
      dm.mesh.rotation.y += dt * 3.8;
      if (Math.abs(dm.mesh.position.z) < 1.85 && Math.abs(dm.mesh.position.x - player.laneX) < 1.45 && Math.abs(dm.mesh.position.y - (player.y + 1.05)) < 1.65) {
        ProfileService.data.totalDiamonds = (ProfileService.data.totalDiamonds || 0) + 1;
        ProfileService.save();
        score += 350 * mult;
        checkAndApply30kLevelUp();
        addEyePower(20);
        spawnBurstParticles(dm.mesh.position, 0x22d3ee, 24);
        scene.remove(dm.mesh);
        diamonds3D.splice(d, 1);
        continue;
      }
      if (dm.mesh.position.z > 14) { scene.remove(dm.mesh); diamonds3D.splice(d, 1); }
    }

    for (let l = lampPickups3D.length - 1; l >= 0; l--) {
      const lp = lampPickups3D[l];
      lp.mesh.position.z += moveDist;
      lp.mesh.rotation.y += dt * 2.8;
      lp.mesh.position.y = 0.95 + Math.sin(performance.now() * 0.006 + l) * 0.16;
      if (Math.abs(lp.mesh.position.z) < 2.0 && Math.abs(lp.mesh.position.x - player.laneX) < 1.55 && Math.abs(lp.mesh.position.y - (player.y + 0.95)) < 1.85) {
        lampMagnetTimer = LAMP_MAGNET_DURATION;
        recordMissionEvent("magnets", 1, false);
        spawnBurstParticles(lp.mesh.position, 0xfacc15, 22);
        scene.remove(lp.mesh);
        lampPickups3D.splice(l, 1);
        updateHud();
        continue;
      }
      if (lp.mesh.position.z > 14) { scene.remove(lp.mesh); lampPickups3D.splice(l, 1); }
    }

    const targetY = player.y + 0.85;
    for (let i = coins3D.length - 1; i >= 0; i--) {
      const c = coins3D[i];
      c.mesh.rotation.y += dt * 4.5;

      if (lampMagnetTimer <= 0 && c.magnetized) {
        c.magnetized = false;
      }

      const toX = player.laneX - c.mesh.position.x;
      const toY = targetY - c.mesh.position.y;
      const toZ = 0 - c.mesh.position.z;
      const dist = Math.sqrt(toX * toX + toY * toY + toZ * toZ);

      if (lampMagnetTimer > 0 && dist < LAMP_PULL_RADIUS) c.magnetized = true;

      if (c.magnetized && lampMagnetTimer > 0 && dist > 0.001) {
        const pullSpeed = Math.max(speed * 1.45, 56);
        const step = Math.min(dist, pullSpeed * dt);
        c.mesh.position.x += (toX / dist) * step;
        c.mesh.position.y += (toY / dist) * step + 1.8 * dt;
        c.mesh.position.z += (toZ / dist) * step;
        if (dist < 1.85) { collectCoin(i, mult); continue; }
      } else {
        c.mesh.position.z += moveDist;
        const nearCurrentX = Math.abs(c.mesh.position.x - player.laneX) < 1.65;
        const nearTargetLaneX = Math.abs(c.mesh.position.x - LANE_X[player.targetLane]) < 1.35;
        const nearZ = Math.abs(c.mesh.position.z) < 2.35;
        const nearY = Math.abs(c.mesh.position.y - targetY) < 2.0;

        if (nearZ && (nearCurrentX || nearTargetLaneX) && nearY) {
          collectCoin(i, mult);
          continue;
        }
      }
      if (c.mesh.position.z > 15) { scene.remove(c.mesh); coins3D.splice(i, 1); }
    }

    for (let i = obstacles3D.length - 1; i >= 0; i--) {
      const obs = obstacles3D[i];
      obs.mesh.position.z += moveDist;
      obs.mesh.position.y = 0;

      const oz = obs.mesh.position.z;
      const dx = Math.abs(obs.mesh.position.x - player.laneX);

      if (!obs.nearMissAwarded && oz > 2.2 && dx < 2.2) {
        obs.nearMissAwarded = true;
        score += 25 * mult;
        checkAndApply30kLevelUp();
        addEyePower(7);
      }

      if (oz >= -2.3 && oz <= 2.1 && dx < 1.32 && player.invulnTimer <= 0) {
        if (boosterTimer > 0) {
          smashTreeWithBooster(i);
          continue;
        }
        const treeClearHeight = tyreJumpTimer > 0 ? 1.55 : 3.45;
        if (player.y < treeClearHeight) {
          triggerGameOver();
          renderer.render(scene, camera);
          return;
        }
      }

      if (oz > 16) { scene.remove(obs.mesh); obstacles3D.splice(i, 1); }
    }

    const targetFov = boosterTimer > 0 ? 68 : obsessionActive ? 64 : eyeFocusTimer > 0 ? 53 : 58 + Math.min(5, (speed - 31) * 0.11);
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 8);
    camera.updateProjectionMatrix();

    const shakeX = shakeTimer > 0 ? (Math.random() - 0.5) * 0.55 : 0;
    const shakeY = shakeTimer > 0 ? (Math.random() - 0.5) * 0.45 : 0;
    camera.position.set(player.laneX * 0.55 + shakeX, 3.6 + player.y * 0.35 + shakeY, 7.6);
    camera.lookAt(player.laneX * 0.4, 1.25 + player.y * 0.25, -15);

    updateHud();
    renderer.render(scene, camera);
  }

  function moveLane(delta) {
    const next = Math.max(0, Math.min(2, player.targetLane + delta));
    if (next !== player.targetLane) {
      player.targetLane = next;
      recordMissionEvent("lane_changes", 1, false);
    }
  }
  function triggerJump() {
    if (!player.isJumping) {
      player.isJumping = true;
      player.isSliding = false;
      player.vy = NORMAL_JUMP_VELOCITY;
      recordMissionEvent("jumps", 1, false);
    }
  }
  function triggerSlide() {
    if (!player.isJumping) {
      player.isSliding = true;
      player.slideTimer = 0.65;
      recordMissionEvent("slides", 1, false);
    }
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const clean = (playerNameInput ? playerNameInput.value : "").trim().slice(0, 18) || "Runner";
      const contactEl = document.getElementById("playerContactInput");
      const contactVal = (contactEl ? contactEl.value : "").trim().slice(0, 64);
      AudioEngine.init();
      gameState = "welcome";
      showScreen("welcome");
      await ProfileService.loginOrSync(clean, contactVal);
    });
  }
  if (guestLoginBtn) {
    guestLoginBtn.addEventListener("click", async function () {
      AudioEngine.init();
      gameState = "welcome";
      showScreen("welcome");
      await ProfileService.loginOrSync("Guest", "");
    });
  }

  if (lobbySettingsBtn) {
    lobbySettingsBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      closeMissionPage();
      closeLeaderboardPage();
      const isHidden = lobbySettingsPanel ? lobbySettingsPanel.classList.contains("hidden") : true;
      setLobbySettingsOpen(isHidden);
    });
  }
  if (settingsSoundBtn) {
    settingsSoundBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      AudioEngine.toggleSound();
    });
  }
  if (settingsLoginBtn) {
    settingsLoginBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setLobbySettingsOpen(false);
      if (playerNameInput) playerNameInput.value = ProfileService.data.playerName === "Guest" ? "" : ProfileService.data.playerName;
      const contactEl = document.getElementById("playerContactInput");
      if (contactEl) contactEl.value = ProfileService.data.contact || "";
      gameState = "login";
      showScreen("login");
    });
  }
  if (menuLoginBtn) {
    menuLoginBtn.addEventListener("click", function () {
      if (playerNameInput) playerNameInput.value = ProfileService.data.playerName === "Guest" ? "" : ProfileService.data.playerName;
      const contactEl = document.getElementById("playerContactInput");
      if (contactEl) contactEl.value = ProfileService.data.contact || "";
      gameState = "login";
      showScreen("login");
    });
  }

  document.addEventListener("click", function (e) {
    if (lobbySettingsPanel && !lobbySettingsPanel.classList.contains("hidden")) {
      const insidePanel = lobbySettingsPanel.contains(e.target);
      const insideBtn = lobbySettingsBtn && lobbySettingsBtn.contains(e.target);
      if (!insidePanel && !insideBtn) setLobbySettingsOpen(false);
    }
  });

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeStoreTab = btn.getAttribute("data-tab") || "colors";
      tabButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderStore();
    });
  });

  if (welcomeStartBtn) welcomeStartBtn.addEventListener("click", startNewRun);
  if (welcomeStoreBtn) welcomeStoreBtn.addEventListener("click", function () { AudioEngine.init(); openColorStore(); });

  if (storePlayBtn) storePlayBtn.addEventListener("click", startNewRun);
  if (storeBackBtn) storeBackBtn.addEventListener("click", function () { gameState = "welcome"; showScreen("welcome"); });

  if (menuStoreBtn) menuStoreBtn.addEventListener("click", function () { AudioEngine.init(); openColorStore(); });
  if (menuStartBtn) menuStartBtn.addEventListener("click", startNewRun);
  if (menuBackBtn) menuBackBtn.addEventListener("click", function () { gameState = "welcome"; showScreen("welcome"); });

  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      if (gameState === "playing") { gameState = "paused"; showScreen("paused"); }
      else if (gameState === "paused") { gameState = "playing"; showScreen("playing"); }
    });
  }
  if (resumeBtn) resumeBtn.addEventListener("click", function () { if (gameState === "paused") { gameState = "playing"; showScreen("playing"); } });
  if (pauseRestartBtn) pauseRestartBtn.addEventListener("click", startNewRun);
  if (pauseMenuBtn) pauseMenuBtn.addEventListener("click", function () { gameState = "welcome"; showScreen("welcome"); });

  if (watchAdBtn) watchAdBtn.addEventListener("click", startReviveAdFlow);
  if (restartBtn) restartBtn.addEventListener("click", startNewRun);
  if (goStoreBtn) goStoreBtn.addEventListener("click", function () { AudioEngine.init(); openColorStore(); });
  if (goMenuBtn) goMenuBtn.addEventListener("click", function () { gameState = "welcome"; showScreen("welcome"); });

  if (soundToggle) {
    soundToggle.addEventListener("change", function () {
      ProfileService.data.soundEnabled = soundToggle.checked;
      ProfileService.save();
      AudioEngine.syncBgmState();
      syncUI();
    });
  }
  if (muteBtn) {
    muteBtn.addEventListener("click", function () { AudioEngine.toggleSound(); });
  }

  function unlockMusicOnce() {
    if (ProfileService.data.soundEnabled) {
      AudioEngine.init();
      AudioEngine.syncBgmState();
    }
  }
  window.addEventListener("pointerdown", unlockMusicOnce, { passive: true });

  let touchStartX = 0;
  let lastTapTime = 0;

  window.addEventListener("touchstart", function (e) {
    unlockMusicOnce();
    if (!e.touches || !e.touches.length) return;
    const t = e.touches[0];
    touchStartX = t.clientX;
    const now = Date.now();
    if (gameState === "playing" && now - lastTapTime < 280) {
      if (t.clientX < window.innerWidth * 0.42) moveLane(-1);
      else if (t.clientX > window.innerWidth * 0.58) moveLane(1);
      else triggerJump();
    }
    lastTapTime = now;
  }, { passive: true });

  window.addEventListener("touchend", function (e) {
    if (gameState !== "playing" || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 36) {
      if (dx < 0) moveLane(-1);
      else moveLane(1);
    }
  }, { passive: true });

  window.addEventListener("keydown", function (e) {
    unlockMusicOnce();
    if (e.key === "Escape") {
      if (crateModalOpen) { closeMysteryCrateModal(); return; }
      if (missionPageOpen) { closeMissionPage(); return; }
      if (leaderboardPageOpen) { closeLeaderboardPage(); return; }
      if (lobbySettingsPanel && !lobbySettingsPanel.classList.contains("hidden")) {
        setLobbySettingsOpen(false);
        return;
      }
    }
    if (gameState !== "playing") return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") moveLane(-1);
    else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") moveLane(1);
    else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") { e.preventDefault(); triggerJump(); }
    else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") { e.preventDefault(); triggerSlide(); }
    else if (e.key === "b" || e.key === "B") buyOrActivate2xBooster();
  });

  let lastFrameTime = performance.now();
  function mainLoop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;
    update(dt);
    requestAnimationFrame(mainLoop);
  }

  async function boot() {
    ensureCustomUI();
    syncUI();
    init3D();
    requestAnimationFrame(mainLoop);
    if (loadingBar) loadingBar.style.width = "40%";
    if (loadingPercent) loadingPercent.textContent = "40%";
    await loadAssets();
    if (loadingBar) loadingBar.style.width = "100%";
    if (loadingPercent) loadingPercent.textContent = "100%";
    gameState = "login";
    showScreen("login");
    await ProfileService.loginOrSync(ProfileService.data.playerName || "Runner", ProfileService.data.contact || "");
  }

  boot();
})();
(function applyComingSoonLeaderboardAndBoosterCoinFix() {
  // 1. Animated "Coming Soon" CSS inject
  if (!document.getElementById("spComingSoonAnimStyle")) {
    const style = document.createElement("style");
    style.id = "spComingSoonAnimStyle";
    style.textContent = `
      @keyframes spComingSoonFloat {
        0%, 100% { transform: translateY(0px) scale(1); }
        50% { transform: translateY(-6px) scale(1.03); }
      }
      @keyframes spComingSoonGlow {
        0%, 100% { box-shadow: 0 0 18px rgba(56, 189, 248, 0.35), 0 0 36px rgba(250, 204, 21, 0.18); }
        50% { box-shadow: 0 0 28px rgba(250, 204, 21, 0.55), 0 0 48px rgba(56, 189, 248, 0.35); }
      }
      .sp-coming-soon-card {
        animation: spComingSoonFloat 2.1s ease-in-out infinite, spComingSoonGlow 2.1s ease-in-out infinite;
        border: 1px solid rgba(250, 204, 21, 0.65) !important;
        background: linear-gradient(135deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.96)) !important;
        border-radius: 16px !important;
        padding: 20px 16px !important;
        text-align: center !important;
        margin: 10px 0 !important;
      }
      .sp-coming-soon-title {
        font-size: 20px;
        font-weight: 900;
        letter-spacing: 0.6px;
        background: linear-gradient(90deg, #38bdf8, #facc15, #4ade80);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        margin-bottom: 6px;
      }
      .sp-coming-soon-sub {
        font-size: 12px;
        font-weight: 700;
        color: #cbd5e1;
      }
    `;
    document.head.appendChild(style);
  }

  function renderAnimatedComingSoon(targetEl) {
    if (!targetEl) return;
    targetEl.innerHTML = `
      <div class="sp-coming-soon-card">
        <div class="sp-coming-soon-title">🚀 Coming Soon!</div>
        <div class="sp-coming-soon-sub">Live Leaderboard jald aa raha hai — tab tak apna best score banao!</div>
      </div>
    `;
  }

  // Common leaderboard containers / modals hook
  const lbIds = [
    "leaderboardList",
    "leaderboardBody",
    "leaderboardModalBody",
    "leaderboardContent",
    "topOneBanner",
    "championBanner"
  ];

  function refreshAllLeaderboardViews() {
    lbIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) renderAnimatedComingSoon(el);
    });
  }

  // Jab bhi leaderboard open / click ho, animated Coming Soon dikhe
  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("button, [role='button'], a, div");
      if (!btn) return;
      const txt = (btn.textContent || "").toLowerCase();
      const idOrCls = `${btn.id || ""} ${btn.className || ""}`.toLowerCase();
      if (txt.includes("leaderboard") || idOrCls.includes("leaderboard")) {
        setTimeout(refreshAllLeaderboardViews, 30);
      }
    },
    true
  );

  // Agar global renderLeaderboard function exist karta hai toh use Coming Soon par redirect karo
  if (typeof window.renderLeaderboard === "function") {
    window.renderLeaderboard = function () {
      refreshAllLeaderboardViews();
    };
  }
  if (typeof window.openLeaderboard === "function") {
    const origOpenLb = window.openLeaderboard;
    window.openLeaderboard = function (...args) {
      try { origOpenLb.apply(this, args); } catch (_) {}
      setTimeout(refreshAllLeaderboardViews, 30);
    };
  }

  // 2. Speed Booster coin collection fix (high speed par coin skip na ho)
  setInterval(() => {
    try {
      const car = window.car || window.playerCar || window.bmwCar;
      const coinsArr = window.coins || window.coinList || window.activeCoins;
      if (!car || !car.position || !Array.isArray(coinsArr) || coinsArr.length === 0) return;

      const isBoostActive = Boolean(
        window.speedBoostActive ||
        window.isBoosting ||
        window.boosterActive ||
        (typeof window.boostTimer === "number" && window.boostTimer > 0)
      );

      if (!isBoostActive) return;

      const pickupRadiusSq = 3.2 * 3.2; // Booster ke dauran slightly generous pickup radius
      for (let i = coinsArr.length - 1; i >= 0; i--) {
        const c = coinsArr[i];
        if (!c || c.collected) continue;
        const pos = c.position || (c.mesh && c.mesh.position);
        if (!pos) continue;

        const dx = pos.x - car.position.x;
        const dz = pos.z - car.position.z;
        const distSq = dx * dx + dz * dz;

        if (distSq <= pickupRadiusSq) {
          c.collected = true;
          if (c.mesh && c.mesh.parent) {
            c.mesh.parent.remove(c.mesh);
          }
          if (typeof window.collectCoin === "function") {
            window.collectCoin(c, i);
          } else if (typeof window.addCoins === "function") {
            window.addCoins(1);
          } else if (typeof window.runCoins === "number") {
            window.runCoins += 1;
          }
          coinsArr.splice(i, 1);
        }
      }
    } catch (_) {}
  }, 50);
})();