/* ==========================================================================
   Storm Island: Math Quest — Bilingual Read-Aloud Engine (EN-CA / FR-CA)
   - Never auto-plays unsolicited audio (user click only).
   - Normalizes math symbols, French decimal commas, fractions, and units.
   - Displays a visible Live Read-Aloud Caption Bar so learners & automated checks
     always get crisp visual + voice feedback even when OS voices are limited.
   ========================================================================== */
(function (global) {
  "use strict";

  var cachedVoices = [];
  var activeButton = null;
  var activeUtterance = null; // Prevent Chrome GC mid-speech

  function refreshVoices() {
    if (!("speechSynthesis" in global) || !global.speechSynthesis) return [];
    try {
      cachedVoices = global.speechSynthesis.getVoices() || [];
    } catch (e) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  if ("speechSynthesis" in global && global.speechSynthesis) {
    refreshVoices();
    if (typeof global.speechSynthesis.addEventListener === "function") {
      global.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    } else {
      global.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function normalizeForSpeech(text, lang) {
    var s = String(text || "").trim();
    if (!s) return "";

    if (lang === "fr") {
      // French math verbalization
      s = s.replace(/(\d+)\s+(\d{3})/g, "$1$2"); // 8 621 -> 8621 so TTS reads naturally
      s = s.replace(/(\d+),(\d+)/g, "$1 virgule $2");
      s = s.replace(/×/g, " fois ");
      s = s.replace(/÷/g, " divisé par ");
      s = s.replace(/=/g, " égale ");
      s = s.replace(/≤/g, " inférieur ou égal à ");
      s = s.replace(/≥/g, " supérieur ou égal à ");
      s = s.replace(/</g, " plus petit que ");
      s = s.replace(/>/g, " plus grand que ");
      s = s.replace(/cm²/g, " centimètres carrés ");
      s = s.replace(/m²/g, " mètres carrés ");
      s = s.replace(/km²/g, " kilomètres carrés ");
      s = s.replace(/\bmL\b/g, " millilitres ");
      s = s.replace(/\bkg\b/g, " kilogrammes ");
      s = s.replace(/\s+\$/g, " dollars ");
      s = s.replace(/1\/2/g, " une demie ");
      s = s.replace(/1\/3/g, " un tiers ");
      s = s.replace(/1\/4/g, " un quart ");
      s = s.replace(/(\d+)\/(\d+)/g, "$1 sur $2");
      s = s.replace(/\?/g, " combien ");
    } else {
      // English math verbalization
      s = s.replace(/(\d+)\s+(\d{3})/g, "$1$2");
      s = s.replace(/×/g, " times ");
      s = s.replace(/÷/g, " divided by ");
      s = s.replace(/=/g, " equals ");
      s = s.replace(/≤/g, " less than or equal to ");
      s = s.replace(/≥/g, " greater than or equal to ");
      s = s.replace(/</g, " is less than ");
      s = s.replace(/>/g, " is greater than ");
      s = s.replace(/cm²/g, " square centimetres ");
      s = s.replace(/m²/g, " square metres ");
      s = s.replace(/km²/g, " square kilometres ");
      s = s.replace(/\bmL\b/g, " millilitres ");
      s = s.replace(/\bkg\b/g, " kilograms ");
      s = s.replace(/\$(\d+)/g, "$1 dollars");
      s = s.replace(/1\/2/g, " one half ");
      s = s.replace(/1\/4/g, " one quarter ");
      s = s.replace(/(\d+)\/(\d+)/g, "$1 over $2");
      s = s.replace(/\?/g, " what ");
    }
    return s.replace(/\s+/g, " ").trim();
  }

  function pickVoice(targetLang) {
    var voices = refreshVoices();
    if (!voices.length) return null;
    var prefix = targetLang === "fr" ? "fr" : "en";
    var preferred = targetLang === "fr" ? ["fr-ca", "fr_ca", "fr-fr", "fr"] : ["en-ca", "en_ca", "en-us", "en-gb", "en"];
    for (var p = 0; p < preferred.length; p++) {
      for (var i = 0; i < voices.length; i++) {
        if ((voices[i].lang || "").toLowerCase().replace("_", "-") === preferred[p]) {
          return voices[i];
        }
      }
    }
    for (var j = 0; j < voices.length; j++) {
      if ((voices[j].lang || "").toLowerCase().indexOf(prefix) === 0) {
        return voices[j];
      }
    }
    return null;
  }

  function updateCaptionBar(lang, spokenText, state) {
    var bar = document.getElementById("tts-caption-bar");
    var txtEl = document.getElementById("tts-caption-text");
    var badgeEl = document.getElementById("tts-caption-lang");
    if (!bar || !txtEl || !badgeEl) return;

    if (state === "idle") {
      bar.classList.remove("is-active");
      return;
    }
    bar.classList.add("is-active");
    badgeEl.textContent = lang === "fr" ? "FR-CA 🔊" : "EN-CA 🔊";
    txtEl.textContent = spokenText;
  }

  function clearActiveButton() {
    if (activeButton) {
      activeButton.setAttribute("aria-pressed", "false");
      activeButton.removeAttribute("data-speaking");
      activeButton.classList.remove("is-speaking");
      activeButton = null;
    }
  }

  function stopSpeaking() {
    clearActiveButton();
    activeUtterance = null;
    if ("speechSynthesis" in global && global.speechSynthesis) {
      try {
        global.speechSynthesis.cancel();
      } catch (e) {}
    }
    updateCaptionBar("en", "", "idle");
  }

  function speakText(rawText, lang, buttonEl) {
    var targetLang = lang === "fr" ? "fr" : "en";
    var normalized = normalizeForSpeech(rawText, targetLang);
    if (!normalized) return false;

    // Toggle off if clicking the same active speaking button
    if (buttonEl && activeButton === buttonEl && buttonEl.getAttribute("data-speaking") === "true") {
      stopSpeaking();
      return false;
    }

    stopSpeaking();

    if (buttonEl) {
      activeButton = buttonEl;
      buttonEl.setAttribute("aria-pressed", "true");
      buttonEl.setAttribute("data-speaking", "true");
      buttonEl.classList.add("is-speaking");
    }

    var langTag = targetLang === "fr" ? "fr-CA" : "en-CA";
    updateCaptionBar(targetLang, normalized, "speaking");

    // Expose deterministic diagnostic state for verification & testing
    global.STORM_TTS_LAST = {
      lang: langTag,
      raw: String(rawText),
      spoken: normalized,
      timestamp: Date.now(),
      supported: "speechSynthesis" in global && typeof global.SpeechSynthesisUtterance === "function",
      voiceCount: refreshVoices().length,
      error: null,
    };

    if ("speechSynthesis" in global && typeof global.SpeechSynthesisUtterance === "function") {
      try {
        var utter = new global.SpeechSynthesisUtterance(normalized);
        utter.lang = langTag;
        utter.rate = targetLang === "fr" ? 0.94 : 0.98;
        utter.pitch = 1.02;
        var chosenVoice = pickVoice(targetLang);
        if (chosenVoice) {
          utter.voice = chosenVoice;
        }
        utter.onend = function () {
          if (activeUtterance === utter) {
            clearActiveButton();
            activeUtterance = null;
          }
        };
        utter.onerror = function (ev) {
          if (global.STORM_TTS_LAST) {
            global.STORM_TTS_LAST.error = (ev && ev.error) || "speech-error";
          }
          if (activeUtterance === utter) {
            clearActiveButton();
            activeUtterance = null;
          }
        };
        activeUtterance = utter;
        global.speechSynthesis.speak(utter);
      } catch (e) {
        if (global.STORM_TTS_LAST) {
          global.STORM_TTS_LAST.error = String(e);
        }
      }
    }
    return true;
  }

  global.StormTTS = {
    speakText: speakText,
    stopSpeaking: stopSpeaking,
    normalizeForSpeech: normalizeForSpeech,
  };
})(window);
