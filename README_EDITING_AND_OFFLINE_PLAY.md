# Storm Island: Math Quest / L’île de la tempête
**Offline Play & Editing Guide / Guide d’utilisation hors ligne et de modification**

Prepared for **Roman V. Alexander** (Ontario Grade 4 / 4e année — TDSB French Immersion)

---

## 1. Play Completely Offline (No Internet, No Login)
1. Unzip this folder anywhere on your laptop (e.g., Desktop or Documents).
2. Open the extracted `storm-island-math-quest/` folder.
3. Double-click **`index.html`** to open it in Chrome, Safari, Edge, or Firefox.
4. Everything works 100% offline:
   - Your nickname and quest progress save automatically inside your browser (`localStorage`).
   - Nothing is ever sent over the internet, and no login or account is needed.
   - Use **Export Browser Progress (.json)** inside **Curriculum & Downloads** anytime to back up or move your save to another computer.

## 2. How to Edit Questions, Hints, or Styling
All files are plain, uncompressed, readable HTML, CSS, and JavaScript:
- `index.html` — Main page structure and header controls
- `css/styles.css` — Colours, layout, buttons, and typography
- `data/missions-data.js` — All 32 weekly missions, bilingual prompts, hints, worked examples, curriculum expectations, and 8 Drone Lab levels (stored as clean readable JSON assigned to `window.STORM_ISLAND_DATA`)
- `js/app.js` — Interactive quests, scratchpad canvas, language switcher (`EN` / `EN + FR` / `FR`), badges, and `localStorage` save engine
- `js/drone-lab.js` — Programmable Kestrel-9 (*Crécerelle-9*) coordinate grid simulator (`+ Add Move`, `Test 1 Move`, `Fly Whole Route`)
- `js/tts.js` — Bilingual `EN-CA` / `FR-CA` Web Speech API read-aloud controller
- `assets/images/` — Original Storm Island and region artwork

---

## En français (Utilisation hors ligne)
1. Décompresse ce dossier sur ton ordinateur.
2. Double-clique sur **`index.html`** pour lancer le jeu dans ton navigateur, sans connexion Internet ni compte requis.
3. Ton surnom et tes progrès restent enregistrés localement dans ton navigateur.
