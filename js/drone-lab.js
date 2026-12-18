/* ==========================================================================
   Storm Island: Math Quest — Interactive Drone Lab (Kestrel-9 / Crécerelle-9)
   Supports sequential, concurrent, repeating, and nested loop coding blocks.
   Explicitly separates:
     1) + Add Move Palette (appends blocks to queue)
     2) Test 1 Move (steps exactly one instruction for debugging)
     3) Fly Whole Route (resets and runs full program route)
   ========================================================================== */
(function (global) {
  "use strict";

  var BLOCK_META = {
    UP: { icon: "↑", en: "Up (+1 y)", fr: "Haut (+1 y)", dx: 0, dy: 1, scan: false },
    RIGHT: { icon: "→", en: "Right (+1 x)", fr: "Droite (+1 x)", dx: 1, dy: 0, scan: false },
    DOWN: { icon: "↓", en: "Down (-1 y)", fr: "Bas (-1 y)", dx: 0, dy: -1, scan: false },
    LEFT: { icon: "←", en: "Left (-1 x)", fr: "Gauche (-1 x)", dx: -1, dy: 0, scan: false },
    SCAN: { icon: "⚡", en: "Scan Beacon", fr: "Balayer balise", dx: 0, dy: 0, scan: true },
    MOVE_RIGHT_SCAN: { icon: "→⚡", en: "Right + Scan", fr: "Droite + Balayer", dx: 1, dy: 0, scan: true },
    MOVE_UP_SCAN: { icon: "↑⚡", en: "Up + Scan", fr: "Haut + Balayer", dx: 0, dy: 1, scan: true },
  };

  function cloneProgram(prog) {
    return JSON.parse(JSON.stringify(prog || []));
  }

  function flattenProgram(blocks, pathPrefix) {
    var steps = [];
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var path = (pathPrefix ? pathPrefix + "." : "") + i;
      if (b.type === "REPEAT") {
        var cnt = Math.max(1, Math.min(9, parseInt(b.count, 10) || 2));
        for (var r = 0; r < cnt; r++) {
          var sub = flattenProgram(b.body || [], path);
          for (var j = 0; j < sub.length; j++) {
            steps.push({
              action: sub[j].action,
              blockPath: sub[j].blockPath,
              rootIndex: pathPrefix ? parseInt(pathPrefix.split(".")[0], 10) : i,
            });
          }
        }
      } else if (BLOCK_META[b.type]) {
        steps.push({
          action: b.type,
          blockPath: path,
          rootIndex: pathPrefix ? parseInt(pathPrefix.split(".")[0], 10) : i,
        });
      }
    }
    return steps;
  }

  function hasRepeat(blocks) {
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i].type === "REPEAT") return true;
    }
    return false;
  }

  function hasNestedLoop(blocks, depth) {
    var d = depth || 0;
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i].type === "REPEAT") {
        if (d >= 1) return true;
        if (hasNestedLoop(blocks[i].body || [], d + 1)) return true;
      }
    }
    return false;
  }

  function createDroneController(opts) {
    var container = opts.container;
    var getLang = opts.getLang || function () { return "bi"; };
    var onWin = opts.onWin || function () {};
    var level = opts.level;
    var program = cloneProgram(level.starter_code || []);
    var selectedLoopPath = null; // null = append to root; string = append inside that REPEAT
    var simState = null;
    var flyTimer = null;

    function resetSim() {
      if (flyTimer) {
        clearInterval(flyTimer);
        flyTimer = null;
      }
      simState = {
        x: level.start[0],
        y: level.start[1],
        stepIdx: 0,
        steps: flattenProgram(program),
        visited: [[level.start[0], level.start[1]]],
        scanned: [],
        crashed: false,
        won: false,
        statusEn: "Ready at (" + level.start[0] + ", " + level.start[1] + "). Add moves, then Test 1 Move or Fly Whole Route!",
        statusFr: "Prêt en (" + level.start[0] + ", " + level.start[1] + "). Ajoute des mouvements, puis teste 1 mouvement ou vole tout le trajet !",
      };
    }

    function key(pt) {
      return pt[0] + "," + pt[1];
    }

    function isHazard(x, y) {
      var hz = level.hazards || [];
      for (var i = 0; i < hz.length; i++) {
        if (hz[i][0] === x && hz[i][1] === y) return true;
      }
      return false;
    }

    function isTarget(x, y) {
      var tg = level.targets || [];
      for (var i = 0; i < tg.length; i++) {
        if (tg[i][0] === x && tg[i][1] === y) return true;
      }
      return false;
    }

    function evaluateWin() {
      var tg = level.targets || [];
      for (var i = 0; i < tg.length; i++) {
        var tKey = key(tg[i]);
        if (level.require_scan) {
          var foundScan = false;
          for (var s = 0; s < simState.scanned.length; s++) {
            if (key(simState.scanned[s]) === tKey) foundScan = true;
          }
          if (!foundScan) return false;
        } else {
          var foundVisit = false;
          for (var v = 0; v < simState.visited.length; v++) {
            if (key(simState.visited[v]) === tKey) foundVisit = true;
          }
          if (!foundVisit) return false;
        }
      }
      return true;
    }

    function stepOnce() {
      if (!simState || simState.crashed) {
        resetSim();
      }
      if (simState.stepIdx === 0) {
        simState.steps = flattenProgram(program);
      }
      if (!simState.steps.length) {
        simState.statusEn = "Queue is empty! Click '+ Add Move' buttons first.";
        simState.statusFr = "La file est vide ! Clique d'abord sur « + Ajouter ».";
        render();
        return false;
      }
      if (simState.stepIdx >= simState.steps.length) {
        simState.statusEn = "Route finished at (" + simState.x + ", " + simState.y + "). Click Reset or Fly Whole Route to run again.";
        simState.statusFr = "Trajet terminé en (" + simState.x + ", " + simState.y + "). Clique sur Réinitialiser ou Voler tout le trajet.";
        render();
        return false;
      }

      var cur = simState.steps[simState.stepIdx];
      var meta = BLOCK_META[cur.action];
      var nx = simState.x + meta.dx;
      var ny = simState.y + meta.dy;
      var gs = level.grid_size || 8;

      if (nx < 0 || nx >= gs || ny < 0 || ny >= gs) {
        simState.crashed = true;
        simState.statusEn = "Step " + (simState.stepIdx + 1) + ": Kestrel-9 flew outside the grid! Edit your route and retry.";
        simState.statusFr = "Étape " + (simState.stepIdx + 1) + " : Crécerelle-9 est sorti de la grille ! Modifie ton code et réessaie.";
        render();
        return false;
      }

      simState.x = nx;
      simState.y = ny;
      simState.visited.push([nx, ny]);
      if (meta.scan) {
        simState.scanned.push([nx, ny]);
      }
      simState.stepIdx++;

      if (isHazard(nx, ny)) {
        simState.crashed = true;
        simState.statusEn = "Storm Reef hit at (" + nx + ", " + ny + ")! Use Test 1 Move to debug your route.";
        simState.statusFr = "Récif de tempête touché en (" + nx + ", " + ny + ") ! Utilise Tester 1 mouvement pour déboguer.";
        render();
        return false;
      }

      simState.statusEn = "Step " + simState.stepIdx + "/" + simState.steps.length + ": Kestrel-9 at (" + nx + ", " + ny + ")" + (meta.scan ? " + Scanned!" : ".");
      simState.statusFr = "Étape " + simState.stepIdx + "/" + simState.steps.length + " : Crécerelle-9 en (" + nx + ", " + ny + ")" + (meta.scan ? " + Balayé !" : ".");

      if (simState.stepIdx === simState.steps.length || evaluateWin()) {
        if (evaluateWin()) {
          if (level.require_repeat && !hasRepeat(program)) {
            simState.statusEn = "Reached targets, but this mission requires at least one REPEAT loop!";
            simState.statusFr = "Cibles atteintes, mais cette mission exige au moins une boucle RÉPÉTER !";
          } else if (level.require_nested && !hasNestedLoop(program)) {
            simState.statusEn = "Reached targets, but this mission requires a NESTED LOOP (a Repeat inside a Repeat)!";
            simState.statusFr = "Cibles atteintes, mais cette mission exige une BOUCLE IMBRIQUÉE !";
          } else {
            simState.won = true;
            simState.statusEn = "SUCCESS! All supply beacons reached! Badge unlocked: " + level.badge_name_en + "!";
            simState.statusFr = "BRAVO ! Toutes les balises atteintes ! Écusson débloqué : " + level.badge_name_fr + " !";
            if (flyTimer) {
              clearInterval(flyTimer);
              flyTimer = null;
            }
            onWin(level);
          }
        }
      }

      render();
      return !simState.crashed && !simState.won && simState.stepIdx < simState.steps.length;
    }

    function flyWholeRoute() {
      resetSim();
      if (!simState.steps.length) {
        simState.statusEn = "Queue is empty! Add moves using '+ Add Move' first.";
        simState.statusFr = "File vide ! Ajoute d'abord des blocs avec « + Ajouter ».";
        render();
        return;
      }
      render();
      flyTimer = setInterval(function () {
        var keepGoing = stepOnce();
        if (!keepGoing && flyTimer) {
          clearInterval(flyTimer);
          flyTimer = null;
        }
      }, 170);
    }

    function getTargetContainer(prog, path) {
      if (!path) return prog;
      var parts = path.split(".");
      var arr = prog;
      for (var i = 0; i < parts.length; i++) {
        var idx = parseInt(parts[i], 10);
        if (arr[idx] && arr[idx].type === "REPEAT") {
          arr = arr[idx].body;
        }
      }
      return arr;
    }

    function addMoveBlock(type) {
      var targetArr = getTargetContainer(program, selectedLoopPath);
      if (type === "REPEAT") {
        targetArr.push({ type: "REPEAT", count: 2, body: [] });
        // Auto-select this new loop so next clicks populate it cleanly
        var newIdx = targetArr.length - 1;
        selectedLoopPath = selectedLoopPath ? selectedLoopPath + "." + newIdx : String(newIdx);
      } else {
        targetArr.push({ type: type });
      }
      resetSim();
      render();
    }

    function undoMove() {
      var targetArr = getTargetContainer(program, selectedLoopPath);
      if (targetArr.length > 0) {
        targetArr.pop();
      } else if (selectedLoopPath) {
        selectedLoopPath = null;
        if (program.length > 0) program.pop();
      }
      resetSim();
      render();
    }

    function renderGridSvg() {
      var gs = level.grid_size || 8;
      var cell = 42;
      var pad = 30;
      var size = gs * cell + pad * 2;
      var parts = [];
      parts.push('<svg class="drone-grid-svg" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Drone Coordinate Grid">');
      parts.push('<rect x="0" y="0" width="' + size + '" height="' + size + '" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>');

      // Cells
      for (var r = 0; r < gs; r++) {
        for (var c = 0; c < gs; c++) {
          var gx = pad + c * cell;
          var gy = pad + (gs - 1 - r) * cell;
          var fill = (r + c) % 2 === 0 ? "#FFFFFF" : "#F1F5F9";
          if (isHazard(c, r)) fill = "#FEE2E2";
          else if (isTarget(c, r)) fill = "#FEF3C7";
          parts.push('<rect x="' + gx + '" y="' + gy + '" width="' + cell + '" height="' + cell + '" fill="' + fill + '" stroke="#CBD5E1" stroke-width="1"/>');
          if (isHazard(c, r)) {
            parts.push('<text x="' + (gx + cell / 2) + '" y="' + (gy + cell / 2 + 6) + '" text-anchor="middle" font-size="18">🌩️</text>');
          } else if (isTarget(c, r)) {
            var isDone = false;
            var arr = level.require_scan ? simState.scanned : simState.visited;
            for (var k = 0; k < arr.length; k++) {
              if (arr[k][0] === c && arr[k][1] === r) isDone = true;
            }
            parts.push('<circle cx="' + (gx + cell / 2) + '" cy="' + (gy + cell / 2) + '" r="13" fill="' + (isDone ? "#16A34A" : "#F97316") + '" stroke="#0D2238" stroke-width="1.5"/>');
            parts.push('<text x="' + (gx + cell / 2) + '" y="' + (gy + cell / 2 + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">' + (isDone ? "✓" : "📦") + '</text>');
          }
        }
      }

      // Mirror line if any
      if (typeof level.mirror_line_x === "number") {
        var mx = pad + (level.mirror_line_x + 0.5) * cell;
        parts.push('<line x1="' + mx + '" y1="' + (pad - 4) + '" x2="' + mx + '" y2="' + (pad + gs * cell + 4) + '" stroke="#0284C7" stroke-width="3" stroke-dasharray="6 4"/>');
      }

      // Axis labels
      for (var i = 0; i < gs; i++) {
        var ax = pad + i * cell + cell / 2;
        var ay = pad + (gs - 1 - i) * cell + cell / 2 + 4;
        parts.push('<text x="' + ax + '" y="' + (pad + gs * cell + 18) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#0D2238">' + i + '</text>');
        parts.push('<text x="' + (pad - 14) + '" y="' + ay + '" text-anchor="middle" font-size="12" font-weight="800" fill="#0D2238">' + i + '</text>');
      }

      // Flight trail
      if (simState.visited.length > 1) {
        var pts = [];
        for (var v = 0; v < simState.visited.length; v++) {
          var vx = pad + simState.visited[v][0] * cell + cell / 2;
          var vy = pad + (gs - 1 - simState.visited[v][1]) * cell + cell / 2;
          pts.push(vx + "," + vy);
        }
        parts.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="#0EA5A4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 4"/>');
      }

      // Drone Kestrel-9 at (simState.x, simState.y)
      var dx = pad + simState.x * cell + cell / 2;
      var dy = pad + (gs - 1 - simState.y) * cell + cell / 2;
      parts.push('<g transform="translate(' + dx + ',' + dy + ')">');
      parts.push('<circle cx="0" cy="0" r="16" fill="#0D2238" stroke="#5EEAD4" stroke-width="2.5"/>');
      parts.push('<rect x="-8" y="-6" width="16" height="12" rx="4" fill="#F97316"/>');
      parts.push('<circle cx="-3" cy="0" r="2" fill="#5EEAD4"/><circle cx="3" cy="0" r="2" fill="#5EEAD4"/>');
      parts.push('</g>');

      parts.push("</svg>");
      return parts.join("");
    }

    function renderBlocksHtml(blocks, prefix, depth) {
      var lang = getLang();
      if (!blocks.length && depth === 0) {
        return '<div class="queue-empty">' + (lang === "fr" ? "Aucun bloc pour l’instant. Clique sur les boutons « + Ajouter » à gauche !" : "No moves queued yet! Click the '+ Add Move' buttons on the left.") + "</div>";
      }
      var html = "";
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        var path = prefix ? prefix + "." + i : String(i);
        var activeStep = simState.steps[simState.stepIdx - 1];
        var isJustRan = activeStep && activeStep.blockPath === path;
        if (b.type === "REPEAT") {
          var isSel = selectedLoopPath === path;
          html += '<div class="code-block code-repeat ' + (isSel ? "is-selected-loop" : "") + '" data-loop-path="' + path + '">';
          html += '<div class="code-repeat-head">';
          html += '<span>🔁 REPEAT × <select class="loop-count-sel" data-count-path="' + path + '">';
          for (var n = 2; n <= 8; n++) {
            html += '<option value="' + n + '"' + (b.count === n ? " selected" : "") + ">" + n + "</option>";
          }
          html += '</select></span>';
          html += '<div class="loop-head-btns">';
          html += '<button type="button" class="mini-btn" data-select-loop="' + path + '">' + (isSel ? "✓ Target" : "+ Fill Inside") + "</button>";
          html += '<button type="button" class="mini-btn danger" data-del-path="' + path + '">✕</button>';
          html += "</div></div>";
          html += '<div class="code-repeat-body">';
          if (!b.body.length) {
            html += '<div class="queue-empty-sub">Click "+ Fill Inside" then click "+ Add Move" buttons!</div>';
          } else {
            html += renderBlocksHtml(b.body, path, depth + 1);
          }
          html += "</div></div>";
        } else {
          var m = BLOCK_META[b.type];
          var label = lang === "fr" ? m.fr : m.en;
          html += '<div class="code-block ' + (isJustRan ? "is-active-step" : "") + '">';
          html += '<span><b>' + m.icon + "</b> " + label + "</span>";
          html += '<button type="button" class="mini-btn danger" data-del-path="' + path + '">✕</button>';
          html += "</div>";
        }
      }
      return html;
    }

    function deleteByPath(path) {
      var parts = path.split(".");
      var arr = program;
      for (var i = 0; i < parts.length - 1; i++) {
        arr = arr[parseInt(parts[i], 10)].body;
      }
      arr.splice(parseInt(parts[parts.length - 1], 10), 1);
      if (selectedLoopPath === path) selectedLoopPath = null;
      resetSim();
      render();
    }

    function setRepeatCount(path, newCount) {
      var parts = path.split(".");
      var arr = program;
      for (var i = 0; i < parts.length - 1; i++) {
        arr = arr[parseInt(parts[i], 10)].body;
      }
      arr[parseInt(parts[parts.length - 1], 10)].count = newCount;
      resetSim();
      render();
    }

    function render() {
      var lang = getLang();
      var briefTxt = lang === "fr" ? level.brief_fr : (lang === "en" ? level.brief_en : level.brief_en + " / " + level.brief_fr);
      var statusTxt = lang === "fr" ? simState.statusFr : simState.statusEn;
      var targetLabel = selectedLoopPath
        ? (lang === "fr" ? "Ajout dans la boucle sélectionnée" : "Adding inside selected REPEAT loop") + ' (<button type="button" class="link-btn" id="btn-exit-loop">Exit to Main</button>)'
        : (lang === "fr" ? "Ajout à la file principale" : "Adding to main flight queue");

      var paletteButtons = "";
      var allowed = level.allowed_blocks || ["UP", "RIGHT", "DOWN", "LEFT"];
      for (var i = 0; i < allowed.length; i++) {
        var bk = allowed[i];
        if (bk === "REPEAT") {
          paletteButtons += '<button type="button" class="drone-add-btn is-loop" data-add-block="REPEAT">+ Add Loop: Repeat ×N / + Boucle Répéter</button>';
        } else if (BLOCK_META[bk]) {
          var bm = BLOCK_META[bk];
          var lbl = lang === "fr" ? "+ Ajouter : " + bm.icon + " " + bm.fr : "+ Add Move: " + bm.icon + " " + bm.en;
          paletteButtons += '<button type="button" class="drone-add-btn" data-add-block="' + bk + '">' + lbl + "</button>";
        }
      }

      container.innerHTML =
        '<div class="drone-lab-shell">' +
          '<div class="drone-brief">' +
            '<div><strong>' + level.id + ': ' + (lang === "fr" ? level.title_fr : level.title_en) + '</strong> <span class="badge-pill">' + level.expectation + '</span></div>' +
            '<p>' + briefTxt + '</p>' +
            '<div class="drone-tts-row">' +
              '<button type="button" class="speak-btn" id="btn-drone-speak-en">🔊 Read EN</button>' +
              '<button type="button" class="speak-btn" id="btn-drone-speak-fr">🔊 Lire FR</button>' +
              '<button type="button" class="hint-btn" id="btn-drone-hint">💡 Hint / Indice</button>' +
            '</div>' +
            '<div id="drone-hint-box" class="hint-drawer" hidden></div>' +
          '</div>' +

          '<div class="drone-workspace">' +
            '<div class="drone-stage">' +
              renderGridSvg() +
              '<div class="drone-coords-readout" id="drone-pos-readout">Kestrel-9: (' + simState.x + ', ' + simState.y + ') • Step ' + simState.stepIdx + '/' + simState.steps.length + '</div>' +
              '<div class="drone-status ' + (simState.won ? "is-win" : simState.crashed ? "is-crash" : "") + '" id="drone-status-banner">' + statusTxt + '</div>' +
            '</div>' +

            '<div class="drone-controls">' +
              '<div class="control-group group-add">' +
                '<div class="group-title">1. + ADD A MOVE / AJOUTER UN MOUVEMENT <span class="sub-target">' + targetLabel + '</span></div>' +
                '<div class="palette-grid" id="drone-add-palette">' + paletteButtons + '</div>' +
              '</div>' +

              '<div class="control-group group-run">' +
                '<div class="group-title">2 & 3. TEST ONE MOVE OR FLY WHOLE ROUTE / TESTER 1 MOUVEMENT OU VOLER TOUT LE TRAJET</div>' +
                '<div class="run-buttons-row">' +
                  '<button type="button" id="btn-drone-step" class="btn-step">' +
                    '<span class="btn-main">▶| Test 1 Move / Tester 1 mouvement</span>' +
                    '<span class="btn-sub">Runs ONLY the next single step to debug</span>' +
                  '</button>' +
                  '<button type="button" id="btn-drone-fly" class="btn-fly">' +
                    '<span class="btn-main">🚀 Fly Whole Route / Voler tout le trajet</span>' +
                    '<span class="btn-sub">Resets & runs your complete program</span>' +
                  '</button>' +
                '</div>' +
                '<div class="util-buttons-row">' +
                  '<button type="button" id="btn-drone-undo" class="util-btn">⌫ Remove Last</button>' +
                  '<button type="button" id="btn-drone-reset" class="util-btn">↺ Reset Drone</button>' +
                  '<button type="button" id="btn-drone-clear" class="util-btn">🗑️ Clear Queue</button>' +
                '</div>' +
              '</div>' +

              '<div class="control-group group-queue">' +
                '<div class="group-title">PROGRAM QUEUE / FILE DE PROGRAMME (' + simState.steps.length + ' total moves)</div>' +
                '<div class="queue-list" id="drone-queue-list">' + renderBlocksHtml(program, "", 0) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      // Wire events
      var addBtns = container.querySelectorAll("[data-add-block]");
      for (var a = 0; a < addBtns.length; a++) {
        addBtns[a].addEventListener("click", function () {
          addMoveBlock(this.getAttribute("data-add-block"));
        });
      }

      var delBtns = container.querySelectorAll("[data-del-path]");
      for (var d = 0; d < delBtns.length; d++) {
        delBtns[d].addEventListener("click", function (ev) {
          ev.stopPropagation();
          deleteByPath(this.getAttribute("data-del-path"));
        });
      }

      var selLoops = container.querySelectorAll("[data-select-loop]");
      for (var sl = 0; sl < selLoops.length; sl++) {
        selLoops[sl].addEventListener("click", function (ev) {
          ev.stopPropagation();
          var lp = this.getAttribute("data-select-loop");
          selectedLoopPath = selectedLoopPath === lp ? null : lp;
          render();
        });
      }

      var cntSels = container.querySelectorAll("[data-count-path]");
      for (var cs = 0; cs < cntSels.length; cs++) {
        cntSels[cs].addEventListener("change", function () {
          setRepeatCount(this.getAttribute("data-count-path"), parseInt(this.value, 10));
        });
      }

      var exitBtn = container.querySelector("#btn-exit-loop");
      if (exitBtn) {
        exitBtn.addEventListener("click", function () {
          selectedLoopPath = null;
          render();
        });
      }

      container.querySelector("#btn-drone-step").addEventListener("click", stepOnce);
      container.querySelector("#btn-drone-fly").addEventListener("click", flyWholeRoute);
      container.querySelector("#btn-drone-undo").addEventListener("click", undoMove);
      container.querySelector("#btn-drone-reset").addEventListener("click", function () {
        resetSim();
        render();
      });
      container.querySelector("#btn-drone-clear").addEventListener("click", function () {
        program = [];
        selectedLoopPath = null;
        resetSim();
        render();
      });

      container.querySelector("#btn-drone-speak-en").addEventListener("click", function () {
        global.StormTTS.speakText(level.brief_en, "en", this);
      });
      container.querySelector("#btn-drone-speak-fr").addEventListener("click", function () {
        global.StormTTS.speakText(level.brief_fr, "fr", this);
      });
      container.querySelector("#btn-drone-hint").addEventListener("click", function () {
        var box = container.querySelector("#drone-hint-box");
        box.hidden = !box.hidden;
        if (!box.hidden) {
          box.innerHTML = "<strong>EN:</strong> " + level.hint_en + "<br/><strong>FR:</strong> " + level.hint_fr;
        }
      });
    }

    resetSim();
    render();
    return {
      destroy: function () {
        if (flyTimer) clearInterval(flyTimer);
      },
      getPosition: function () {
        return { x: simState.x, y: simState.y, stepIdx: simState.stepIdx, won: simState.won };
      },
    };
  }

  global.StormDroneLab = {
    createController: createDroneController,
  };
})(window);
