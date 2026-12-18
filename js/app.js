/* ==========================================================================
   Storm Island: Math Quest / L'île de la tempête — Core App Controller
   - 100% browser-local persistence in localStorage ("storm_island_save_v1")
   - Zero external API calls, zero login, zero forced timers, zero autoplay audio
   - Supports EN / EN+FR / FR switching, 32 Quests, Playable Tutorial,
     Drone Lab, Badges Gallery, Scratchpad Canvas, and Curriculum Map
   ========================================================================== */
(function (global) {
  "use strict";

  var SAVE_KEY = "storm_island_save_v1";
  var DATA = null;
  var state = null;
  var activeView = "map";
  var activeMissionId = "M01";
  var activeDroneLevelId = "DL01";
  var activeDroneController = null;
  var tutorialController = null;
  var tutorialStep = 1;
  var tutorialCrateSolved = false;
  var tutorialDroneWon = false;

  function defaultState() {
    return {
      nickname: "Roman",
      lang: "bi", // "en" | "bi" | "fr"
      tutorialDone: false,
      currentMissionId: "M01",
      solvedItems: {},       // { "M01": { "F1": true, ... } }
      completedMissions: {}, // { "M01": true }
      bossStars: {},         // { "M01": true }
      confidence: {},        // { "M01": "rock-solid" }
      droneWins: {},         // { "DL01": true }
      earnedBadges: {},      // { "badge_tutorial": true, "M01": true, "R1": true, "APEX": true }
    };
  }

  function loadState() {
    var base = defaultState();
    try {
      var raw = global.localStorage.getItem(SAVE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        for (var k in base) {
          if (Object.prototype.hasOwnProperty.call(parsed, k) && parsed[k] !== undefined) {
            base[k] = parsed[k];
          }
        }
      }
    } catch (e) {}
    return base;
  }

  function saveState() {
    try {
      global.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {}
    updateBadgeCounter();
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMission(id) {
    for (var i = 0; i < DATA.missions.length; i++) {
      if (DATA.missions[i].id === id) return DATA.missions[i];
    }
    return DATA.missions[0];
  }

  function getRegion(id) {
    for (var i = 0; i < DATA.regions.length; i++) {
      if (DATA.regions[i].id === id) return DATA.regions[i];
    }
    return DATA.regions[0];
  }

  function getDroneLevel(id) {
    for (var i = 0; i < DATA.droneLevels.length; i++) {
      if (DATA.droneLevels[i].id === id) return DATA.droneLevels[i];
    }
    return DATA.droneLevels[0];
  }

  function computeNextMissionId() {
    for (var i = 0; i < DATA.missions.length; i++) {
      var m = DATA.missions[i];
      if (!state.completedMissions[m.id]) return m.id;
    }
    return "M32";
  }

  function t(en, fr) {
    if (state.lang === "en") return en;
    if (state.lang === "fr") return fr;
    return en + " / " + fr;
  }

  function updateBadgeCounter() {
    var count = 0;
    for (var k in state.earnedBadges) {
      if (state.earnedBadges[k]) count++;
    }
    var el = document.getElementById("nav-badge-count");
    if (el) el.textContent = String(count);
  }

  function evaluateMissionBadges(missionId) {
    var m = getMission(missionId);
    var solved = state.solvedItems[missionId] || {};
    var coreKeys = ["F1", "F2", "F3", "F4", "Q1", "Q2", "Q3", "Q4", "Q5", "S1", "S2"];
    var allCore = true;
    for (var i = 0; i < coreKeys.length; i++) {
      if (!solved[coreKeys[i]]) {
        allCore = false;
        break;
      }
    }
    if (allCore) {
      state.completedMissions[missionId] = true;
      state.earnedBadges[missionId] = true;
      state.currentMissionId = computeNextMissionId();
    }
    if (solved["C1"]) {
      state.bossStars[missionId] = true;
    }
    // Check regional seals & Apex Vault
    for (var rIdx = 0; rIdx < DATA.regions.length; rIdx++) {
      var reg = DATA.regions[rIdx];
      var regDone = true;
      for (var mIdx = 0; mIdx < reg.missions.length; mIdx++) {
        if (!state.completedMissions[reg.missions[mIdx]]) {
          regDone = false;
          break;
        }
      }
      if (regDone) state.earnedBadges[reg.id] = true;
    }
    if (state.completedMissions["M32"] && state.earnedBadges["R1"] && state.earnedBadges["R2"] && state.earnedBadges["R3"] && state.earnedBadges["R4"]) {
      state.earnedBadges["APEX"] = true;
    }
    saveState();
  }

  function normalizeInputVariants(str) {
    var s = String(str || "").trim().toLowerCase();
    s = s.replace(/\s+/g, " ");
    var variants = [s];
    variants.push(s.replace(/\s+/g, "")); // 8 621 -> 8621
    variants.push(s.replace(/(\d),(\d{3})\b/g, "$1$2")); // 8,621 -> 8621
    variants.push(s.replace(/,/g, "."));  // 0,7 -> 0.7
    variants.push(s.replace(/,/g, ".").replace(/\s+/g, ""));
    variants.push(s.replace(/\$/g, "").trim()); // $14 or 14 $ -> 14
    variants.push(s.replace(/\$/g, "").replace(/\s+/g, ""));
    return variants;
  }

  function checkAnswer(q, userRaw) {
    var uVars = normalizeInputVariants(userRaw);
    if (!uVars[0]) return false;
    var accepts = q.accept || [q.answer];
    for (var i = 0; i < accepts.length; i++) {
      var aVars = normalizeInputVariants(accepts[i]);
      for (var u = 0; u < uVars.length; u++) {
        for (var a = 0; a < aVars.length; a++) {
          if (uVars[u] && uVars[u] === aVars[a]) return true;
        }
      }
    }
    return false;
  }

  function setView(viewName, opts) {
    activeView = viewName;
    if (opts && opts.missionId) {
      activeMissionId = opts.missionId;
      state.currentMissionId = opts.missionId;
      saveState();
    }
    if (opts && opts.droneLevelId) {
      activeDroneLevelId = opts.droneLevelId;
    }

    var views = ["map", "tutorial", "quest", "drone", "badges", "curriculum"];
    for (var i = 0; i < views.length; i++) {
      var sec = document.getElementById("view-" + views[i]);
      if (sec) sec.hidden = views[i] !== viewName;
    }

    var tabs = document.querySelectorAll(".nav-tab");
    for (var tIdx = 0; tIdx < tabs.length; tIdx++) {
      var dv = tabs[tIdx].getAttribute("data-view");
      tabs[tIdx].classList.toggle("is-active", dv === viewName);
    }

    if (activeDroneController && viewName !== "drone") {
      activeDroneController.destroy();
      activeDroneController = null;
    }
    if (tutorialController && viewName !== "tutorial") {
      tutorialController.destroy();
      tutorialController = null;
    }

    if (viewName === "map") renderMap();
    else if (viewName === "tutorial") renderTutorial();
    else if (viewName === "quest") renderQuest(activeMissionId);
    else if (viewName === "drone") renderDroneView(activeDroneLevelId);
    else if (viewName === "badges") renderBadges();
    else if (viewName === "curriculum") renderCurriculum();

    global.scrollTo({ top: 0, behavior: "instant" in global ? "instant" : "auto" });
  }

  function renderHeaderLabels() {
    document.getElementById("lbl-explorer").textContent = t("Explorer:", "Explorateur :");
    document.getElementById("btn-play-tutorial").textContent = "🎓 " + t("Play Tutorial", "Jouer le tutoriel");
    document.getElementById("tab-map").innerHTML = "🗺️ " + t("Island Map", "Carte de l’île");
    document.getElementById("tab-quest").innerHTML = "🎯 " + t("Active Quest", "Quête active") + " (" + activeMissionId + ")";
    document.getElementById("tab-drone").innerHTML = "🚁 " + t("Drone Lab", "Labo Drone");
    document.getElementById("tab-curriculum").innerHTML = "📚 " + t("Curriculum & Downloads", "Programme et téléchargements");

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].classList.toggle("is-active", langBtns[i].getAttribute("data-lang") === state.lang);
    }
    updateBadgeCounter();
  }

  /* ---------------- 1. ISLAND MAP VIEW ---------------- */
  function renderMap() {
    var sec = document.getElementById("view-map");
    var nextId = computeNextMissionId();
    var nextMission = getMission(nextId);
    var doneCount = 0;
    for (var i = 0; i < DATA.missions.length; i++) {
      if (state.completedMissions[DATA.missions[i].id]) doneCount++;
    }
    var pct = Math.round((doneCount / DATA.missions.length) * 100);
    var nick = esc(state.nickname || "Roman");

    var regionsHtml = "";
    for (var r = 0; r < DATA.regions.length; r++) {
      var reg = DATA.regions[r];
      var nodesHtml = "";
      for (var mIdx = 0; mIdx < reg.missions.length; mIdx++) {
        var m = getMission(reg.missions[mIdx]);
        var isDone = !!state.completedMissions[m.id];
        var isNext = m.id === nextId && !isDone;
        var hasBoss = !!state.bossStars[m.id];
        var titleStr = state.lang === "fr" ? m.title_fr : (state.lang === "en" ? m.title_en : m.title_en + " / " + m.title_fr);
        nodesHtml +=
          '<button type="button" class="mission-node ' + (isDone ? "is-done" : isNext ? "is-next" : "") + '" data-open-mission="' + m.id + '">' +
            '<div class="node-top">' +
              '<span style="color:' + reg.theme_color + ';">Week ' + m.week + ' • ' + m.id + '</span>' +
              '<span>' + (isDone ? "✅" : isNext ? "▶ NEXT" : "🔓") + (hasBoss ? " ⭐" : "") + '</span>' +
            '</div>' +
            '<div class="node-title">' + esc(titleStr) + '</div>' +
            '<div style="font-size:0.75rem;color:#475569;">' +
              esc(m.expectations_taught.join(", ")) + (m.drone_link ? " • 🚁 " + m.drone_link : "") +
            '</div>' +
          '</button>';
      }

      regionsHtml +=
        '<article class="region-card">' +
          '<div class="region-head" style="background:' + reg.bg_tint + ';">' +
            '<img src="' + reg.image + '" alt="' + esc(reg.name_en) + '"/>' +
            '<div>' +
              '<span class="badge-pill" style="background:' + reg.theme_color + ';color:#fff;">Region ' + reg.num + '</span>' +
              '<h2 class="region-title">' + esc(t(reg.name_en, reg.name_fr)) + '</h2>' +
              '<p style="margin:4px 0 0 0;color:#475569;font-size:0.9rem;">' + esc(t(reg.subtitle_en, reg.subtitle_fr)) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="region-missions-grid">' + nodesHtml + '</div>' +
        '</article>';
    }

    var continueLabel = state.lang === "fr"
      ? "🚀 Continuer la quête : " + nextId + " — " + nextMission.title_fr
      : (state.lang === "en"
          ? "🚀 Continue Quest: " + nextId + " — " + nextMission.title_en
          : "🚀 Continue Quest / Continuer la quête : " + nextId);

    sec.innerHTML =
      '<div class="hero-card">' +
        '<div>' +
          '<h1>' + esc(t("Welcome to Storm Island, " + nick + "!", "Bienvenue sur l’Île Tempête, " + nick + " !")) + '</h1>' +
          '<p class="hero-sub">' + esc(t(
            "32 weekly Ontario Grade 4 math missions, Kestrel-9 drone coding, untimed fact drops, and the Apex Storm Vault. Everything saves locally in your browser!",
            "32 missions hebdomadaires de 4ᵉ année (Ontario), programmation du drone Crécerelle-9, faits sans chrono et Coffre final. Tout reste enregistré dans ton navigateur !"
          )) + '</p>' +
          '<div style="font-size:0.85rem;font-weight:800;margin-bottom:4px;">' + doneCount + ' / 32 Missions Complete (' + pct + '%)</div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="hero-cta-row">' +
            '<button type="button" id="btn-continue-quest" class="btn-continue-big">' + esc(continueLabel) + '</button>' +
            '<button type="button" id="btn-map-tutorial" class="btn-tutorial-secondary">' +
              (state.tutorialDone ? "🎓 " + esc(t("Replay Tutorial", "Rejouer le tutoriel")) : "🎓 " + esc(t("Start Short Tutorial", "Démarrer le tutoriel"))) +
            '</button>' +
          '</div>' +
        '</div>' +
        '<img class="hero-art" src="assets/images/storm_island_cover.jpg" alt="Storm Island Map Overview"/>' +
      '</div>' +
      regionsHtml;

    sec.querySelector("#btn-continue-quest").addEventListener("click", function () {
      setView("quest", { missionId: nextId });
    });
    sec.querySelector("#btn-map-tutorial").addEventListener("click", function () {
      tutorialStep = 1;
      setView("tutorial");
    });
    var nodes = sec.querySelectorAll("[data-open-mission]");
    for (var n = 0; n < nodes.length; n++) {
      nodes[n].addEventListener("click", function () {
        setView("quest", { missionId: this.getAttribute("data-open-mission") });
      });
    }
  }

  /* ---------------- 2. PLAYABLE TUTORIAL VIEW ---------------- */
  function renderTutorial() {
    var sec = document.getElementById("view-tutorial");
    var nick = esc(state.nickname || "Roman");
    var tutLevel = {
      id: "TUTORIAL",
      mission_ref: "M01",
      title_en: "Mini Drone Training",
      title_fr: "Mini-entraînement du drone",
      expectation: "C3.1",
      grid_size: 4,
      start: [0, 0],
      targets: [[2, 1]],
      hazards: [[0, 1], [1, 1]],
      allowed_blocks: ["RIGHT", "UP", "DOWN", "LEFT"],
      brief_en: "Step 1: Click '+ Add Move: Right' TWICE, then '+ Add Move: Up'. Step 2: Click 'Test 1 Move' to watch Kestrel-9 take 1 square! Step 3: Click 'Fly Whole Route' to grab the crate at (2, 1)!",
      brief_fr: "Étape 1 : Clique 2 fois sur « + Ajouter : Droite », puis sur « + Ajouter : Haut ». Étape 2 : Clique sur « Tester 1 mouvement » ! Étape 3 : Clique sur « Voler tout le trajet » !",
      hint_en: "Queue order: RIGHT → RIGHT → UP takes Kestrel-9 from (0,0) to (1,0) → (2,0) → (2,1), avoiding the storms!",
      hint_fr: "Ordre : DROITE → DROITE → HAUT mène Crécerelle-9 de (0,0) à (2,1) sans toucher les tempêtes !",
      badge_name_en: "Island Recruit",
      badge_name_fr: "Recrue de l'île",
    };

    sec.innerHTML =
      '<div class="tutorial-box">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<h1 style="margin:0;font-size:1.35rem;">🎓 ' + esc(t("Storm Island Interactive Tutorial (Step " + tutorialStep + "/3)", "Tutoriel interactif de l’Île Tempête (Étape " + tutorialStep + "/3)")) + '</h1>' +
          '<button type="button" class="util-btn" id="btn-tut-back-map">← ' + esc(t("Back to Map", "Retour à la carte")) + '</button>' +
        '</div>' +
        '<div id="tut-body"></div>' +
      '</div>';

    sec.querySelector("#btn-tut-back-map").addEventListener("click", function () {
      setView("map");
    });

    var body = sec.querySelector("#tut-body");

    if (tutorialStep === 1) {
      body.innerHTML =
        '<p><strong>' + esc(t("Welcome, " + nick + "! Let's test two superpowers: Bilingual Read-Aloud and Supply-Drop Math.", "Bienvenue, " + nick + " ! Testons la lecture audio bilingue et une caisse de ravitaillement.")) + '</strong></p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
          '<button type="button" class="speak-btn" id="btn-tut-speak-en">🔊 Test Read EN</button>' +
          '<button type="button" class="speak-btn" id="btn-tut-speak-fr">🔊 Tester Lire FR</button>' +
        '</div>' +
        '<div class="question-card ' + (tutorialCrateSolved ? "is-solved" : "") + '">' +
          '<div class="q-header"><span class="q-badge">STARTER CRATE</span><span>Untimed / Sans chrono</span></div>' +
          '<p><strong>EN:</strong> Kestrel-9 carries 3 supply packs with 4 batteries in each pack. How many batteries in total? (3 × 4 = ?)</p>' +
          '<p style="color:#0F5132;"><strong>FR :</strong> Crécerelle-9 transporte 3 paquets de 4 piles chacun. Combien de piles au total ? (3 × 4 = ?)</p>' +
          '<div class="q-input-row">' +
            '<input type="text" id="tut-crate-input" class="q-text-input" placeholder="Answer / Réponse" value="' + (tutorialCrateSolved ? "12" : "") + '"/>' +
            '<button type="button" id="tut-crate-check" class="btn-check-ans">' + esc(t("Unlock Crate", "Ouvrir la caisse")) + '</button>' +
            '<button type="button" id="tut-crate-hint" class="hint-btn">💡 Hint / Indice</button>' +
          '</div>' +
          '<div id="tut-crate-hint-box" class="hint-drawer" hidden>Think 3 groups of 4: 4 + 4 + 4 = 12! / 3 groupes de 4 = 12 !</div>' +
          '<div id="tut-crate-fb" class="feedback-msg ' + (tutorialCrateSolved ? "ok" : "") + '" ' + (tutorialCrateSolved ? "" : "hidden") + '>✅ 3 × 4 = 12! Crate unlocked!</div>' +
        '</div>' +
        '<div style="text-align:right;"><button type="button" id="btn-tut-next-2" class="btn-continue-big" style="padding:10px 20px;font-size:1rem;">Next: Fly Kestrel-9 →</button></div>';

      body.querySelector("#btn-tut-speak-en").addEventListener("click", function () {
        global.StormTTS.speakText("Welcome to Storm Island! 3 times 4 equals 12 batteries.", "en", this);
      });
      body.querySelector("#btn-tut-speak-fr").addEventListener("click", function () {
        global.StormTTS.speakText("Bienvenue sur l’Île Tempête ! 3 fois 4 égale 12 piles.", "fr", this);
      });
      body.querySelector("#tut-crate-hint").addEventListener("click", function () {
        var hb = body.querySelector("#tut-crate-hint-box");
        hb.hidden = !hb.hidden;
      });
      body.querySelector("#tut-crate-check").addEventListener("click", function () {
        var val = body.querySelector("#tut-crate-input").value.trim();
        var fb = body.querySelector("#tut-crate-fb");
        fb.hidden = false;
        if (val === "12") {
          tutorialCrateSolved = true;
          fb.className = "feedback-msg ok";
          fb.textContent = "✅ Awesome! 3 × 4 = 12! You are ready for Drone Training.";
        } else {
          fb.className = "feedback-msg retry";
          fb.textContent = "Not yet — try Hint or skip-count 4, 8, ... You can retry as many times as you like!";
        }
      });
      body.querySelector("#btn-tut-next-2").addEventListener("click", function () {
        tutorialStep = 2;
        renderTutorial();
      });
    } else if (tutorialStep === 2) {
      body.innerHTML =
        '<p><strong>' + esc(t("Practice coding Kestrel-9! Remember the 3 controls: 1) '+ Add Move' adds blocks, 2) 'Test 1 Move' steps one square, 3) 'Fly Whole Route' runs everything.", "Pratique le codage de Crécerelle-9 ! 1) « + Ajouter » ajoute des blocs, 2) « Tester 1 mouvement » avance d'une case, 3) « Voler tout le trajet » lance la route complète.")) + '</strong></p>' +
        '<div id="tut-drone-mount"></div>' +
        '<div style="display:flex;justify-content:space-between;margin-top:14px;">' +
          '<button type="button" id="btn-tut-prev-1" class="util-btn">← Step 1</button>' +
          '<button type="button" id="btn-tut-next-3" class="btn-continue-big" style="padding:10px 20px;font-size:1rem;">Claim Recruit Badge →</button>' +
        '</div>';

      tutorialController = global.StormDroneLab.createController({
        container: body.querySelector("#tut-drone-mount"),
        level: tutLevel,
        getLang: function () { return state.lang; },
        onWin: function () {
          tutorialDroneWon = true;
        },
      });
      body.querySelector("#btn-tut-prev-1").addEventListener("click", function () {
        tutorialStep = 1;
        renderTutorial();
      });
      body.querySelector("#btn-tut-next-3").addEventListener("click", function () {
        tutorialStep = 3;
        state.tutorialDone = true;
        state.earnedBadges["badge_tutorial"] = true;
        saveState();
        renderTutorial();
      });
    } else {
      body.innerHTML =
        '<div style="text-align:center;padding:16px;">' +
          DATA.tutorialBadgeSvg +
          '<h2 style="margin:8px 0;">🏅 ' + esc(t("Badge Unlocked: Island Recruit!", "Écusson débloqué : Recrue de l’île !")) + '</h2>' +
          '<p>' + esc(t("Your progress is saved safely in your browser. Ready to launch Mission 1?", "Tes progrès sont enregistrés dans ton navigateur. Prêt à lancer la Mission 1 ?")) + '</p>' +
          '<button type="button" id="btn-tut-launch-m1" class="btn-continue-big">🚀 ' + esc(t("Launch Mission M01!", "Lancer la Mission M01 !")) + '</button>' +
        '</div>';
      body.querySelector("#btn-tut-launch-m1").addEventListener("click", function () {
        setView("quest", { missionId: "M01" });
      });
    }
  }

  /* ---------------- 3. INTERACTIVE QUEST VIEW ---------------- */
  function setupScratchpadCanvas(canvas) {
    var ctx = canvas.getContext("2d");
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || 520));
    var h = 180;
    canvas.width = w;
    canvas.height = h;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0D2238";
    var drawing = false;

    function pos(ev) {
      var r = canvas.getBoundingClientRect();
      var clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      var clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
      return {
        x: ((clientX - r.left) / r.width) * canvas.width,
        y: ((clientY - r.top) / r.height) * canvas.height,
      };
    }

    function start(ev) {
      drawing = true;
      var p = pos(ev);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ev.preventDefault();
    }
    function move(ev) {
      if (!drawing) return;
      var p = pos(ev);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ev.preventDefault();
    }
    function stop() {
      drawing = false;
    }
    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    global.addEventListener("mouseup", stop);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    canvas.addEventListener("touchend", stop);
  }

  function renderQuestionCard(m, q, sectionTag, isBoss) {
    var solved = !!(state.solvedItems[m.id] && state.solvedItems[m.id][q.id]);
    var pEn = '<p style="margin:4px 0;"><strong>EN:</strong> ' + esc(q.prompt_en) + "</p>";
    var pFr = '<p style="margin:4px 0;color:#0F5132;"><strong>FR :</strong> ' + esc(q.prompt_fr) + "</p>";
    var promptsHtml = state.lang === "en" ? pEn : (state.lang === "fr" ? pFr : pEn + pFr);

    var inputHtml = "";
    if (q.input_type === "mc") {
      var choicesEn = q.choices_en || [];
      var choicesFr = q.choices_fr || [];
      var btns = "";
      for (var c = 0; c < choicesEn.length; c++) {
        var lbl = state.lang === "fr" ? (choicesFr[c] || choicesEn[c]) : (state.lang === "en" ? choicesEn[c] : choicesEn[c] + (choicesFr[c] && choicesFr[c] !== choicesEn[c] ? " / " + choicesFr[c] : ""));
        btns += '<button type="button" class="mc-option-btn" data-mc-qid="' + q.id + '" data-mc-val="' + esc(choicesEn[c]) + '">' + esc(lbl) + "</button>";
      }
      inputHtml = '<div class="q-mc-grid">' + btns + "</div>";
    } else {
      var placeholder = state.lang === "fr" ? "Écris ta réponse ici..." : "Type your answer here...";
      inputHtml =
        '<div class="q-input-row">' +
          '<input type="text" class="q-text-input" id="input-' + q.id + '" placeholder="' + placeholder + '" value="' + (solved ? esc(state.lang === "fr" && q.answer_fr ? q.answer_fr : q.answer) : "") + '"/>' +
          '<button type="button" class="btn-check-ans" data-check-qid="' + q.id + '">' + esc(t("Check Answer", "Vérifier")) + "</button>" +
        "</div>";
    }

    var expBadge = q.expectation ? '<span class="badge-pill">' + esc(q.expectation) + "</span>" : "";
    var solDisp = state.lang === "fr" ? q.solution_fr : (state.lang === "en" ? q.solution_en : q.solution_en + " | " + q.solution_fr);

    return (
      '<div class="question-card ' + (solved ? "is-solved" : "") + (isBoss ? " is-boss" : "") + '" id="card-' + q.id + '">' +
        '<div class="q-header">' +
          '<div><span class="q-badge">' + q.id + '</span> <span style="font-weight:800;font-size:0.85rem;">' + esc(sectionTag) + '</span> ' + expBadge + '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button type="button" class="speak-btn" data-q-speak="en" data-qid="' + q.id + '">🔊 EN</button>' +
            '<button type="button" class="speak-btn" data-q-speak="fr" data-qid="' + q.id + '">🔊 FR</button>' +
            '<button type="button" class="hint-btn" data-q-hint="' + q.id + '">💡 ' + esc(t("Hint", "Indice")) + '</button>' +
            '<button type="button" class="util-btn" data-q-pad="' + q.id + '">✏️ ' + esc(t("Scratchpad", "Brouillon")) + '</button>' +
          '</div>' +
        '</div>' +
        promptsHtml +
        inputHtml +
        '<div class="hint-drawer" id="hint-' + q.id + '" hidden></div>' +
        '<div class="scratchpad-wrap" id="pad-wrap-' + q.id + '" hidden>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;font-size:0.8rem;">' +
            '<strong>' + esc(t("Drawing & Calculation Pad", "Espace de dessin et calcul")) + '</strong>' +
            '<button type="button" class="mini-btn" data-pad-clear="' + q.id + '">Clear / Effacer</button>' +
          '</div>' +
          '<canvas class="scratchpad-canvas" id="pad-canvas-' + q.id + '"></canvas>' +
        '</div>' +
        '<div class="feedback-msg ' + (solved ? "ok" : "") + '" id="fb-' + q.id + '" ' + (solved ? "" : "hidden") + '>' +
          (solved ? "✅ " + esc(solDisp) : "") +
        '</div>' +
      '</div>'
    );
  }

  function renderQuest(missionId) {
    var m = getMission(missionId);
    var r = getRegion(m.region);
    var sec = document.getElementById("view-quest");
    var allItems = [].concat(m.fact_drop.items, m.practice, [m.check_stuck, m.revisit, m.challenge]);
    var itemById = {};
    for (var i = 0; i < allItems.length; i++) itemById[allItems[i].id] = allItems[i];

    var stepsEn = m.worked_example.steps_en.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    var stepsFr = m.worked_example.steps_fr.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");

    var workedHtml = "";
    if (state.lang === "en") {
      workedHtml = '<div class="worked-box"><h3>Worked Example</h3><p><b>Idea:</b> ' + esc(m.concept_en) + "</p><p><b>Problem:</b> " + esc(m.worked_example.problem_en) + "</p><ol>" + stepsEn + "</ol></div>";
    } else if (state.lang === "fr") {
      workedHtml = '<div class="worked-box fr"><h3>Exemple guidé</h3><p><b>Idée clé :</b> ' + esc(m.concept_fr) + "</p><p><b>Problème :</b> " + esc(m.worked_example.problem_fr) + "</p><ol>" + stepsFr + "</ol></div>";
    } else {
      workedHtml =
        '<div class="worked-dual">' +
          '<div class="worked-box"><h3>EN • Worked Example</h3><p><b>Idea:</b> ' + esc(m.concept_en) + "</p><p><b>Problem:</b> " + esc(m.worked_example.problem_en) + "</p><ol>" + stepsEn + "</ol></div>" +
          '<div class="worked-box fr"><h3>FR • Exemple guidé</h3><p><b>Idée clé :</b> ' + esc(m.concept_fr) + "</p><p><b>Problème :</b> " + esc(m.worked_example.problem_fr) + "</p><ol>" + stepsFr + "</ol></div>" +
        '</div>';
    }

    var factHtml = m.fact_drop.items.map(function (q) {
      return renderQuestionCard(m, q, t("Power-Cell Fact Drop (Untimed)", "Faits numériques (Sans chrono)"), false);
    }).join("");

    var practiceHtml = m.practice.map(function (q) {
      return renderQuestionCard(m, q, t("Field Practice", "Pratique sur le terrain"), false);
    }).join("");

    var confVal = state.confidence[m.id] || "";
    var isDone = !!state.completedMissions[m.id];

    var prevBtn = m.week > 1 ? '<button type="button" class="util-btn" id="btn-prev-mission">← M' + String(m.week - 1).padStart(2, "0") + "</button>" : "";
    var nextBtn = m.week < 32 ? '<button type="button" class="btn-check-ans" id="btn-next-mission">M' + String(m.week + 1).padStart(2, "0") + " →</button>" : "";
    var droneBtn = m.drone_link ? '<button type="button" class="btn-tutorial-secondary" id="btn-open-paired-drone">🚁 Open Drone Lab ' + esc(m.drone_link) + "</button>" : "";

    sec.innerHTML =
      '<div class="quest-panel" style="border-top:6px solid ' + r.theme_color + ';">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">' +
          '<div>' +
            '<span class="badge-pill" style="background:' + r.theme_color + ';color:#fff;">Week ' + m.week + ' • ' + m.id + '</span> ' +
            '<span class="badge-pill">' + esc(m.expectations_taught.join(", ")) + '</span> ' +
            (isDone ? '<span class="badge-pill" style="background:#16A34A;color:#fff;">🏅 Completed!</span>' : "") +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="util-btn" id="btn-quest-map">🗺️ Map</button>' +
            prevBtn + nextBtn + droneBtn +
          '</div>' +
        '</div>' +
        '<h1 style="margin:4px 0;">' + esc(t(m.title_en, m.title_fr)) + '</h1>' +
        '<p style="margin:6px 0 10px 0;">' + esc(t(m.story_en, m.story_fr)) + '</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
          '<button type="button" class="speak-btn" id="btn-speak-en">🔊 Read Mission EN</button>' +
          '<button type="button" class="speak-btn" id="btn-speak-fr">🔊 Lire la mission FR</button>' +
        '</div>' +
        workedHtml +
        '<div class="diagram-box">' + m.diagram_svg + '</div>' +
      '</div>' +

      '<div class="quest-panel">' +
        '<h2 style="margin:0 0 6px 0;">⚡ ' + esc(t("Power-Cell Fact Drop (Untimed — No Clock!)", "Largage de faits numériques (Sans chronomètre !)")) + '</h2>' +
        '<p style="margin:0 0 12px 0;color:#475569;"><strong>' + esc(t("Strategy:", "Stratégie :")) + '</strong> ' + esc(t(m.fact_drop.strategy_en, m.fact_drop.strategy_fr)) + '</p>' +
        factHtml +
      '</div>' +

      '<div class="quest-panel">' +
        '<h2 style="margin:0 0 12px 0;">🧭 ' + esc(t("Field Practice (Q1–Q5)", "Pratique sur le terrain (Q1–Q5)")) + '</h2>' +
        practiceHtml +
      '</div>' +

      '<div class="quest-panel">' +
        '<h2 style="margin:0 0 12px 0;">🔋 ' + esc(t("Check What Stuck, Revisit & Boss Challenge", "Vérifie ce que tu as retenu, révision et défi Boss")) + '</h2>' +
        renderQuestionCard(m, m.check_stuck, t("Check What Stuck", "Ce qui est retenu"), false) +
        '<div style="margin:-6px 0 14px 0;padding:10px;border-radius:10px;background:#F0FDFA;border:1px solid #99F6E4;">' +
          '<strong>' + esc(t("Confidence Check:", "Auto-évaluation :")) + '</strong> ' +
          '<button type="button" class="util-btn ' + (confVal === "learning" ? "is-selected" : "") + '" data-conf="learning">🔋 Still learning / En cours</button> ' +
          '<button type="button" class="util-btn ' + (confVal === "hint" ? "is-selected" : "") + '" data-conf="hint">🔋🔋 With a hint / Avec indice</button> ' +
          '<button type="button" class="util-btn ' + (confVal === "solid" ? "is-selected" : "") + '" data-conf="solid">🔋🔋🔋 Rock solid! / Maîtrisé !</button>' +
        '</div>' +
        renderQuestionCard(m, m.revisit, t("Spiral Revisit (" + (m.revisit.from_mission || "") + ")", "Révision en spirale (" + (m.revisit.from_mission || "") + ")"), false) +
        renderQuestionCard(m, m.challenge, t("Optional Storm Boss Challenge", "Défi facultatif du Boss"), true) +
      '</div>';

    // Wire header buttons
    sec.querySelector("#btn-quest-map").addEventListener("click", function () { setView("map"); });
    if (m.week > 1) {
      sec.querySelector("#btn-prev-mission").addEventListener("click", function () {
        setView("quest", { missionId: "M" + String(m.week - 1).padStart(2, "0") });
      });
    }
    if (m.week < 32) {
      sec.querySelector("#btn-next-mission").addEventListener("click", function () {
        setView("quest", { missionId: "M" + String(m.week + 1).padStart(2, "0") });
      });
    }
    if (m.drone_link) {
      sec.querySelector("#btn-open-paired-drone").addEventListener("click", function () {
        setView("drone", { droneLevelId: m.drone_link });
      });
    }

    // Briefing Read-Aloud EN & FR buttons
    sec.querySelector("#btn-speak-en").addEventListener("click", function () {
      var fullEn = m.title_en + ". " + m.story_en + " " + m.concept_en + " Example: " + m.worked_example.problem_en;
      global.StormTTS.speakText(fullEn, "en", this);
    });
    sec.querySelector("#btn-speak-fr").addEventListener("click", function () {
      var fullFr = m.title_fr + ". " + m.story_fr + " " + m.concept_fr + " Exemple : " + m.worked_example.problem_fr;
      global.StormTTS.speakText(fullFr, "fr", this);
    });

    // Per-question speak buttons
    var qSpk = sec.querySelectorAll("[data-q-speak]");
    for (var qs = 0; qs < qSpk.length; qs++) {
      qSpk[qs].addEventListener("click", function () {
        var lang = this.getAttribute("data-q-speak");
        var q = itemById[this.getAttribute("data-qid")];
        global.StormTTS.speakText(lang === "fr" ? q.prompt_fr : q.prompt_en, lang, this);
      });
    }

    // Progressive 2-stage hints
    var hintClicks = {};
    var qHints = sec.querySelectorAll("[data-q-hint]");
    for (var qh = 0; qh < qHints.length; qh++) {
      qHints[qh].addEventListener("click", function () {
        var qid = this.getAttribute("data-q-hint");
        var q = itemById[qid];
        var box = sec.querySelector("#hint-" + qid);
        hintClicks[qid] = (hintClicks[qid] || 0) + 1;
        box.hidden = false;
        var h1 = t(q.hint1_en, q.hint1_fr);
        var h2 = t(q.hint2_en, q.hint2_fr);
        if (hintClicks[qid] === 1) {
          box.innerHTML = "<strong>💡 Hint 1:</strong> " + esc(h1) + ' <span style="color:#475569;font-size:0.8rem;">(Click Hint again for Hint 2)</span>';
        } else {
          box.innerHTML = "<strong>💡 Hint 1:</strong> " + esc(h1) + "<br/><strong>💡 Hint 2:</strong> " + esc(h2);
        }
      });
    }

    // Scratchpad toggles
    var pads = sec.querySelectorAll("[data-q-pad]");
    for (var qp = 0; qp < pads.length; qp++) {
      pads[qp].addEventListener("click", function () {
        var qid = this.getAttribute("data-q-pad");
        var wrap = sec.querySelector("#pad-wrap-" + qid);
        wrap.hidden = !wrap.hidden;
        if (!wrap.hidden && !wrap.dataset.init) {
          wrap.dataset.init = "1";
          setupScratchpadCanvas(sec.querySelector("#pad-canvas-" + qid));
        }
      });
    }
    var clears = sec.querySelectorAll("[data-pad-clear]");
    for (var pc = 0; pc < clears.length; pc++) {
      clears[pc].addEventListener("click", function () {
        var cv = sec.querySelector("#pad-canvas-" + this.getAttribute("data-pad-clear"));
        if (cv) cv.getContext("2d").clearRect(0, 0, cv.width, cv.height);
      });
    }

    function markSolved(qid) {
      if (!state.solvedItems[m.id]) state.solvedItems[m.id] = {};
      state.solvedItems[m.id][qid] = true;
      evaluateMissionBadges(m.id);
      var card = sec.querySelector("#card-" + qid);
      if (card) card.classList.add("is-solved");
      var q = itemById[qid];
      var fb = sec.querySelector("#fb-" + qid);
      fb.hidden = false;
      fb.className = "feedback-msg ok";
      fb.textContent = "✅ " + (state.lang === "fr" ? q.solution_fr : (state.lang === "en" ? q.solution_en : q.solution_en + " | " + q.solution_fr));
    }

    // Text answer check
    var checks = sec.querySelectorAll("[data-check-qid]");
    for (var ch = 0; ch < checks.length; ch++) {
      checks[ch].addEventListener("click", function () {
        var qid = this.getAttribute("data-check-qid");
        var q = itemById[qid];
        var val = sec.querySelector("#input-" + qid).value;
        if (checkAnswer(q, val)) {
          markSolved(qid);
        } else {
          var fb = sec.querySelector("#fb-" + qid);
          fb.hidden = false;
          fb.className = "feedback-msg retry";
          fb.textContent = t(
            "Not quite yet — use 💡 Hint or the ✏️ Scratchpad, then retry! (No timer, unlimited tries)",
            "Pas tout à fait — utilise 💡 Indice ou le ✏️ Brouillon, puis réessaie !"
          );
        }
      });
    }

    // MC option check
    var mcs = sec.querySelectorAll("[data-mc-qid]");
    for (var mc = 0; mc < mcs.length; mc++) {
      mcs[mc].addEventListener("click", function () {
        var qid = this.getAttribute("data-mc-qid");
        var val = this.getAttribute("data-mc-val");
        var q = itemById[qid];
        var siblings = sec.querySelectorAll('[data-mc-qid="' + qid + '"]');
        for (var s = 0; s < siblings.length; s++) siblings[s].classList.remove("is-selected");
        this.classList.add("is-selected");
        if (checkAnswer(q, val)) {
          markSolved(qid);
        } else {
          var fb = sec.querySelector("#fb-" + qid);
          fb.hidden = false;
          fb.className = "feedback-msg retry";
          fb.textContent = t("Good try! Check the 💡 Hint and pick another option.", "Bel essai ! Regarde l'indice 💡 et essaie un autre choix.");
        }
      });
    }

    // Confidence battery
    var confBtns = sec.querySelectorAll("[data-conf]");
    for (var cb = 0; cb < confBtns.length; cb++) {
      confBtns[cb].addEventListener("click", function () {
        state.confidence[m.id] = this.getAttribute("data-conf");
        saveState();
        renderQuest(m.id);
      });
    }
  }

  /* ---------------- 4. DRONE LAB VIEW ---------------- */
  function renderDroneView(levelId) {
    var sec = document.getElementById("view-drone");
    var lvl = getDroneLevel(levelId);
    var selectorBtns = DATA.droneLevels.map(function (dl) {
      var won = !!state.droneWins[dl.id];
      var isAct = dl.id === lvl.id;
      return '<button type="button" class="nav-tab ' + (isAct ? "is-active" : "") + '" data-dl-id="' + dl.id + '">' +
        (won ? "✅ " : "🚁 ") + dl.id + " (" + dl.mission_ref + ")</button>";
    }).join("");

    sec.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">' + selectorBtns + '</div>' +
      '<div id="drone-mount"></div>';

    var dlBtns = sec.querySelectorAll("[data-dl-id]");
    for (var i = 0; i < dlBtns.length; i++) {
      dlBtns[i].addEventListener("click", function () {
        activeDroneLevelId = this.getAttribute("data-dl-id");
        renderDroneView(activeDroneLevelId);
      });
    }

    if (activeDroneController) activeDroneController.destroy();
    activeDroneController = global.StormDroneLab.createController({
      container: sec.querySelector("#drone-mount"),
      level: lvl,
      getLang: function () { return state.lang; },
      onWin: function (wonLevel) {
        state.droneWins[wonLevel.id] = true;
        saveState();
      },
    });
  }

  /* ---------------- 5. BADGES GALLERY ---------------- */
  function renderBadges() {
    var sec = document.getElementById("view-badges");
    var tiles = DATA.badges.map(function (b) {
      var earned = !!state.earnedBadges[b.id];
      var boss = !!state.bossStars[b.id];
      return (
        '<div class="badge-tile ' + (earned ? "is-earned" : "is-locked") + '">' +
          b.svg +
          '<div style="font-weight:900;font-size:0.9rem;margin-top:6px;">' + esc(t(b.name_en, b.name_fr)) + '</div>' +
          '<div style="font-size:0.75rem;color:#475569;">' + (earned ? "✅ Unlocked" + (boss ? " + ⭐ Boss!" : "") : "🔒 Locked") + '</div>' +
        '</div>'
      );
    }).join("");

    var droneTiles = DATA.droneLevels.map(function (dl) {
      var won = !!state.droneWins[dl.id];
      return (
        '<div class="badge-tile ' + (won ? "is-earned" : "is-locked") + '">' +
          '<div style="font-size:2rem;line-height:1.1;">🚁</div>' +
          '<div style="font-weight:900;font-size:0.86rem;margin-top:4px;">' + esc(dl.id + ": " + t(dl.badge_name_en, dl.badge_name_fr)) + '</div>' +
          '<div style="font-size:0.75rem;color:#475569;">' + (won ? "✅ Flown" : "🔒 Flight Pending") + '</div>' +
        '</div>'
      );
    }).join("");

    var apexBanner = state.earnedBadges["APEX"]
      ? '<div style="background:#0D2238;color:#FDE047;border:3px solid #FACC15;border-radius:14px;padding:14px;margin-bottom:14px;text-align:center;font-weight:900;font-size:1.1rem;">🏆 APEX STORM VAULT UNLOCKED! / COFFRE DE LA TEMPÊTE DÉVERROUILLÉ !</div>'
      : "";

    sec.innerHTML =
      '<div class="quest-panel">' +
        apexBanner +
        '<h1 style="margin:0 0 6px 0;">🏅 ' + esc(t("Storm Island Badge Vault", "Coffre des écussons de l’Île Tempête")) + '</h1>' +
        '<p style="margin:0 0 14px 0;color:#475569;">' + esc(t("Earn 38 crests across the Tutorial, 32 Weekly Missions, 4 Island Regions, and the Final Apex Vault!", "Gagne 38 écussons : Tutoriel, 32 missions, 4 régions et le Coffre final Apex !")) + '</p>' +
        '<div class="badges-grid">' + tiles + '</div>' +
      '</div>' +
      '<div class="quest-panel">' +
        '<h2 style="margin:0 0 8px 0;">🚁 ' + esc(t("Kestrel-9 Drone Pilot Wings (8 Levels)", "Ailes de pilote Crécerelle-9 (8 niveaux)")) + '</h2>' +
        '<div class="badges-grid">' + droneTiles + '</div>' +
      '</div>';
  }

  /* ---------------- 6. CURRICULUM & DOWNLOADS VIEW ---------------- */
  function renderCurriculum() {
    var sec = document.getElementById("view-curriculum");
    var rows = DATA.curriculumMatrix.map(function (e) {
      var taughtChips = e.taught_in.map(function (mid) {
        return '<button type="button" class="mission-chip-btn" data-jump-mission="' + mid + '">★ ' + mid + "</button>";
      }).join("");
      var pracChips = e.practised_in.slice(0, 8).map(function (mid) {
        return '<button type="button" class="mission-chip-btn" style="background:#F0FDF4;border-color:#86EFAC;" data-jump-mission="' + mid + '">' + mid + "</button>";
      }).join("") + (e.practised_in.length > 8 ? ' <span style="font-size:0.75rem;color:#64748B;">(+ all 32)</span>' : "");

      return (
        "<tr>" +
          "<td><strong>" + esc(e.code) + "</strong></td>" +
          "<td>" + esc(t(e.strand_en, e.strand_fr)) + "</td>" +
          "<td>" + esc(t(e.title_en, e.title_fr)) + "</td>" +
          "<td>" + taughtChips + "</td>" +
          "<td>" + pracChips + "</td>" +
        "</tr>"
      );
    }).join("");

    sec.innerHTML =
      '<div class="quest-panel">' +
        '<h1 style="margin:0 0 8px 0;">📦 ' + esc(t("Printables, Offline ZIP & Local Save Backup", "Cahiers imprimables, ZIP hors-ligne et sauvegarde locale")) + '</h1>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
          '<a class="btn-continue-big" style="text-decoration:none;padding:10px 16px;font-size:0.9rem;" href="downloads/Storm_Island_Math_Quest_Workbook.pdf" download>📘 Student Workbook PDF</a>' +
          '<a class="btn-tutorial-secondary" style="text-decoration:none;padding:10px 16px;font-size:0.9rem;" href="downloads/Storm_Island_Teaching_Guide_and_Answer_Key.pdf" download>📗 Teaching Guide & Answer Key PDF</a>' +
          '<a class="btn-tutorial-secondary" style="text-decoration:none;padding:10px 16px;font-size:0.9rem;" href="downloads/Storm_Island_Math_Quest_Offline_Editable.zip" download>💾 Offline Editable Site ZIP</a>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:10px;border-top:1px solid #CBD5E1;">' +
          '<button type="button" class="util-btn" id="btn-export-save">⬇️ Export Browser Progress (.json)</button>' +
          '<label class="util-btn" style="display:inline-block;">⬆️ Import Progress <input type="file" id="input-import-save" accept=".json" hidden/></label>' +
          '<button type="button" class="util-btn" style="color:#B91C1C;" id="btn-reset-save">↺ Reset Progress</button>' +
        '</div>' +
      '</div>' +
      '<div class="quest-panel">' +
        '<h2 style="margin:0 0 10px 0;">Ontario Grade 4 Curriculum Map (All 50 Expectations)</h2>' +
        '<div style="overflow-x:auto;"><table class="curr-table"><thead><tr><th>Code</th><th>Strand</th><th>Expectation</th><th>Taught (★)</th><th>Practised / Spiralled (↻)</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '</div>';

    var jBtns = sec.querySelectorAll("[data-jump-mission]");
    for (var i = 0; i < jBtns.length; i++) {
      jBtns[i].addEventListener("click", function () {
        setView("quest", { missionId: this.getAttribute("data-jump-mission") });
      });
    }
    sec.querySelector("#btn-export-save").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "storm_island_progress.json";
      a.click();
    });
    sec.querySelector("#input-import-save").addEventListener("change", function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var imported = JSON.parse(reader.result);
          state = Object.assign(defaultState(), imported);
          saveState();
          document.getElementById("nickname-input").value = state.nickname;
          renderHeaderLabels();
          setView("map");
        } catch (err) {}
      };
      reader.readAsText(file);
    });
    sec.querySelector("#btn-reset-save").addEventListener("click", function () {
      if (global.confirm("Reset all local Storm Island progress? / Réinitialiser les progrès locaux ?")) {
        state = defaultState();
        saveState();
        document.getElementById("nickname-input").value = state.nickname;
        renderHeaderLabels();
        setView("map");
      }
    });
  }

  /* ---------------- BOOT ---------------- */
  function boot() {
    DATA = global.STORM_ISLAND_DATA;
    if (!DATA) {
      document.getElementById("view-map").innerHTML = "<p>Missing missions-data.js</p>";
      return;
    }
    state = loadState();
    activeMissionId = state.currentMissionId || computeNextMissionId();

    var nickInput = document.getElementById("nickname-input");
    nickInput.value = state.nickname || "Roman";
    nickInput.addEventListener("input", function () {
      state.nickname = this.value.trim() || "Roman";
      saveState();
      if (activeView === "map") renderMap();
    });

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var l = 0; l < langBtns.length; l++) {
      langBtns[l].addEventListener("click", function () {
        state.lang = this.getAttribute("data-lang");
        saveState();
        renderHeaderLabels();
        setView(activeView);
      });
    }

    var tabs = document.querySelectorAll(".nav-tab");
    for (var tIdx = 0; tIdx < tabs.length; tIdx++) {
      tabs[tIdx].addEventListener("click", function () {
        setView(this.getAttribute("data-view"));
      });
    }

    document.getElementById("btn-play-tutorial").addEventListener("click", function () {
      tutorialStep = 1;
      setView("tutorial");
    });

    document.getElementById("btn-tts-stop").addEventListener("click", function () {
      global.StormTTS.stopSpeaking();
    });

    renderHeaderLabels();
    setView("map");
  }

  document.addEventListener("DOMContentLoaded", boot);
})(window);
