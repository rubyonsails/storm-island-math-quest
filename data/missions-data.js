/* ==========================================================================
   Storm Island: Math Quest / L'île de la tempête — Editable Game Data
   Works directly via file:// or http:// (zero network fetch required).
   You can edit any mission prompt, hint, solution, or drone level below.
   ========================================================================== */
window.STORM_ISLAND_DATA = {
  "regions": [
    {
      "id": "R1",
      "num": 1,
      "name_en": "Coral Drop Bay",
      "name_fr": "Baie du Largage Corallien",
      "subtitle_en": "Whole Numbers, Patterns, First Coordinates & Geometric Foundations",
      "subtitle_fr": "Nombres naturels, suites, premières coordonnées et bases géométriques",
      "theme_color": "#0EA5A4",
      "accent_color": "#F97316",
      "bg_tint": "#E6F8F8",
      "image": "assets/images/region1_coral_bay.jpg",
      "missions": [
        "M01",
        "M02",
        "M03",
        "M04",
        "M05",
        "M06",
        "M07",
        "M08"
      ],
      "badge_id": "badge_r1",
      "badge_en": "Coral Bay Navigator",
      "badge_fr": "Navigateur de la Baie Corallienne"
    },
    {
      "id": "R2",
      "num": 2,
      "name_en": "Cyber-Canopy Jungle",
      "name_fr": "Jungle de la Cyber-Canopée",
      "subtitle_en": "Multi-Digit Operations, Algebra, Nested Drone Loops & Area Rates",
      "subtitle_fr": "Opérations multi-chiffres, algèbre, boucles imbriquées et taux",
      "theme_color": "#16A34A",
      "accent_color": "#0284C7",
      "bg_tint": "#ECFDF3",
      "image": "assets/images/region2_cyber_canopy.jpg",
      "missions": [
        "M09",
        "M10",
        "M11",
        "M12",
        "M13",
        "M14",
        "M15",
        "M16"
      ],
      "badge_id": "badge_r2",
      "badge_en": "Canopy Code Master",
      "badge_fr": "Maître du Code de la Canopée"
    },
    {
      "id": "R3",
      "num": 3,
      "name_en": "Frost-Peak Citadel",
      "name_fr": "Citadelle du Pic Givré",
      "subtitle_en": "Fractions, Decimal Tenths, Metric Benchmarks, Transformations & Time",
      "subtitle_fr": "Fractions, dixièmes décimaux, mesures métriques, transformations et temps",
      "theme_color": "#0284C7",
      "accent_color": "#0EA5A4",
      "bg_tint": "#EFF6FF",
      "image": "assets/images/region3_frost_peak.jpg",
      "missions": [
        "M17",
        "M18",
        "M19",
        "M20",
        "M21",
        "M22",
        "M23",
        "M24"
      ],
      "badge_id": "badge_r3",
      "badge_en": "Frost-Peak Tactician",
      "badge_fr": "Tacticien du Pic Givré"
    },
    {
      "id": "R4",
      "num": 4,
      "name_en": "Storm-Core Vault",
      "name_fr": "Cœur de la Tempête",
      "subtitle_en": "Data Literacy, Probability, Financial Literacy & Apex Vault Synthesis",
      "subtitle_fr": "Littératie statistique, probabilité, littératie financière et coffre final",
      "theme_color": "#D97706",
      "accent_color": "#0D2238",
      "bg_tint": "#FFFBEB",
      "image": "assets/images/region4_storm_vault.jpg",
      "missions": [
        "M25",
        "M26",
        "M27",
        "M28",
        "M29",
        "M30",
        "M31",
        "M32"
      ],
      "badge_id": "badge_r4",
      "badge_en": "Storm-Core Strategist",
      "badge_fr": "Stratège du Cœur de la Tempête"
    }
  ],
  "missions": [
    {
      "id": "M01",
      "week": 1,
      "region": "R1",
      "title_en": "Drop-Zone Beacons: Numbers to 10 000",
      "title_fr": "Balises de largage : Nombres jusqu’à 10 000",
      "expectations_taught": [
        "B1.1",
        "B2.2",
        "A1"
      ],
      "expectations_practised": [
        "B2.2"
      ],
      "processes": [
        "RR",
        "CM",
        "CN"
      ],
      "learning_skill": "Organization",
      "drone_link": null,
      "badge_code": "B1",
      "badge_en": "Beacon Builder",
      "badge_fr": "Bâtisseur de balises",
      "story_en": "Welcome to Coral Drop Bay! Kestrel-9 has touched down on Storm Island, and the coastal landing beacons need four-digit frequency codes up to 10 000 so supply crates land safely. Take a calm breath, organize your place-value columns, and power up the beacons!",
      "story_fr": "Bienvenue à la Baie du Largage Corallien ! Crécerelle-9 vient d’atterrir sur l’Île Tempête, et les balises côtières ont besoin de codes jusqu’à 10 000 pour guider les caisses de ravitaillement. Respire calmement, organise tes colonnes de valeur de position et active les balises !",
      "concept_en": "Every digit in a number up to 10 000 has a place value: thousands, hundreds, tens, and ones. Zero acts as a crucial placeholder when a column is empty (like the tens in 4 207). Write 4- and 5-digit numbers with a space (8 621, 10 000), and never say 'and' inside whole numbers in English.",
      "concept_fr": "Chaque chiffre d’un nombre jusqu’à 10 000 occupe une position : unité de mille, centaine, dizaine et unité. Le zéro sert de marqueur quand une colonne est vide (comme la dizaine dans 4 207). On laisse une espace dans les nombres de 4 ou 5 chiffres (8 621, 10 000).",
      "worked_example": {
        "problem_en": "Represent 4 207 in place-value blocks, expanded form, and English words.",
        "problem_fr": "Représente 4 207 en matériel de base dix, sous forme décomposée et en mots français.",
        "steps_en": [
          "Sort each digit into columns: 4 thousands, 2 hundreds, 0 tens, 7 ones.",
          "Write expanded form: 4 207 = 4 000 + 200 + 7 (zero tens means no tens value added).",
          "Write in words without 'and': four thousand two hundred seven."
        ],
        "steps_fr": [
          "Classe chaque chiffre : 4 unités de mille, 2 centaines, 0 dizaine, 7 unités.",
          "Écris la forme décomposée : 4 207 = 4 000 + 200 + 7 (0 dizaine).",
          "Écris en mots : quatre mille deux cent sept."
        ]
      },
      "diagram_spec": {
        "kind": "place_value_blocks",
        "th": 8,
        "hu": 6,
        "te": 2,
        "on": 1,
        "title": "8 621 = 8 000 + 600 + 20 + 1",
        "subtitle": "8 thousands + 6 hundreds + 2 tens + 1 one | 8 unités de mille + 6 centaines + 2 dizaines + 1 unité"
      },
      "vocab": [
        [
          "thousands",
          "unités de mille"
        ],
        [
          "place value",
          "valeur de position"
        ],
        [
          "expanded form",
          "forme décomposée"
        ],
        [
          "standard form",
          "forme symbolique"
        ]
      ],
      "fact_drop": {
        "focus_en": "2s, 5s, and 10s multiplication & division facts (untimed)",
        "focus_fr": "Faits de multiplication et de division par 2, 5 et 10 (sans chrono)",
        "strategy_en": "Double for ×2, take half of ×10 for ×5, and shift one place left for ×10. Use fact families for ÷!",
        "strategy_fr": "Double pour ×2, prends la moitié de ×10 pour ×5 et décale d’un rang pour ×10. Utilise la famille d’opérations pour ÷ !",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × 2 = ?",
            "prompt_fr": "7 × 2 = ?",
            "input_type": "text",
            "answer": "14",
            "answer_fr": "14",
            "accept": [
              "14"
            ],
            "hint1_en": "Multiplying by 2 is doubling the number.",
            "hint1_fr": "Multiplier par 2 revient à doubler le nombre.",
            "hint2_en": "Double 7: 7 + 7.",
            "hint2_fr": "Double de 7 : 7 + 7.",
            "solution_en": "7 × 2 = 14.",
            "solution_fr": "7 × 2 = 14."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "5 × 9 = ?",
            "prompt_fr": "5 × 9 = ?",
            "input_type": "text",
            "answer": "45",
            "answer_fr": "45",
            "accept": [
              "45"
            ],
            "hint1_en": "Find 10 × 9 first, then take half.",
            "hint1_fr": "Calcule d’abord 10 × 9, puis prends la moitié.",
            "hint2_en": "Half of 90 is 45 (or skip-count by 5s nine times).",
            "hint2_fr": "La moitié de 90 est 45 (ou compte par bonds de 5 neuf fois).",
            "solution_en": "5 × 9 = 45.",
            "solution_fr": "5 × 9 = 45."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "80 ÷ 10 = ?",
            "prompt_fr": "80 ÷ 10 = ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Think: how many tens make 80?",
            "hint1_fr": "Demande-toi : combien de dizaines font 80 ?",
            "hint2_en": "10 × ? = 80.",
            "hint2_fr": "10 × ? = 80.",
            "solution_en": "80 ÷ 10 = 8 because 8 × 10 = 80.",
            "solution_fr": "80 ÷ 10 = 8 car 8 × 10 = 80."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "35 ÷ 5 = ?",
            "prompt_fr": "35 ÷ 5 = ?",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Use the related 5s fact: 5 × ? = 35.",
            "hint1_fr": "Utilise le fait de 5 associé : 5 × ? = 35.",
            "hint2_en": "Count by 5s up to 35: 5, 10, 15, 20, 25, 30, 35.",
            "hint2_fr": "Compte par 5 jusqu’à 35 : 5, 10, 15, 20, 25, 30, 35.",
            "solution_en": "35 ÷ 5 = 7 because 5 × 7 = 35.",
            "solution_fr": "35 ÷ 5 = 7 car 5 × 7 = 35."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "B1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "Write the standard number for: 6 thousands + 4 hundreds + 3 tens + 9 ones.",
          "prompt_fr": "Écris en forme symbolique : 6 unités de mille + 4 centaines + 3 dizaines + 9 unités.",
          "input_type": "text",
          "answer": "6 439",
          "answer_fr": "6 439",
          "accept": [
            "6 439",
            "6439",
            "6,439"
          ],
          "hint1_en": "Place each digit in its column: Th | H | T | O.",
          "hint1_fr": "Place chaque chiffre dans sa colonne : UM | C | D | U.",
          "hint2_en": "6 in thousands, 4 in hundreds, 3 in tens, 9 in ones.",
          "hint2_fr": "6 aux unités de mille, 4 aux centaines, 3 aux dizaines, 9 aux unités.",
          "solution_en": "6 000 + 400 + 30 + 9 = 6 439.",
          "solution_fr": "6 000 + 400 + 30 + 9 = 6 439."
        },
        {
          "id": "Q2",
          "expectation": "B1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "Which beacon code matches 'four thousand two hundred seven'?",
          "prompt_fr": "Quel code de balise correspond à « quatre mille deux cent sept » ?",
          "input_type": "mc",
          "choices_en": [
            "4 270",
            "4 207",
            "4 027",
            "42 007"
          ],
          "choices_fr": [
            "4 270",
            "4 207",
            "4 027",
            "42 007"
          ],
          "answer": "4 207",
          "answer_fr": "4 207",
          "accept": [
            "4 207",
            "4207",
            "B",
            "b",
            "1"
          ],
          "hint1_en": "Listen for each place value: 4 thousand, 2 hundred, and 7 ones.",
          "hint1_fr": "Repère chaque valeur : 4 mille, 2 cent et 7 unités.",
          "hint2_en": "There are no tens, so put a 0 in the tens column!",
          "hint2_fr": "Il n’y a aucune dizaine : mets un 0 à la position des dizaines !",
          "solution_en": "4 thousands, 2 hundreds, 0 tens, 7 ones = 4 207.",
          "solution_fr": "4 unités de mille, 2 centaines, 0 dizaine, 7 unités = 4 207."
        },
        {
          "id": "Q3",
          "expectation": "B1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "In beacon code 7 583, what is the VALUE of the digit 5?",
          "prompt_fr": "Dans le code 7 583, quelle est la VALEUR du chiffre 5 ?",
          "input_type": "text",
          "answer": "500",
          "answer_fr": "500",
          "accept": [
            "500",
            "5 hundreds",
            "5 centaines"
          ],
          "hint1_en": "Check which column the 5 sits in (reading right to left: ones, tens, hundreds...).",
          "hint1_fr": "Vérifie la position du 5 (en partant de la droite : unités, dizaines, centaines...).",
          "hint2_en": "The 5 is in the hundreds column, so its value is 5 × 100.",
          "hint2_fr": "Le 5 est à la position des centaines, donc il vaut 5 × 100.",
          "solution_en": "The digit 5 is in the hundreds place, so its value is 500.",
          "solution_fr": "Le chiffre 5 est aux centaines : sa valeur est 500."
        },
        {
          "id": "Q4",
          "expectation": "B1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "Complete the expanded form: 5 094 = 5 000 + ___ + 4.",
          "prompt_fr": "Complète la forme décomposée : 5 094 = 5 000 + ___ + 4.",
          "input_type": "text",
          "answer": "90",
          "answer_fr": "90",
          "accept": [
            "90"
          ],
          "hint1_en": "The 0 is in the hundreds place, so skip hundreds and look at the tens digit.",
          "hint1_fr": "Le 0 est aux centaines : regarde maintenant le chiffre des dizaines.",
          "hint2_en": "9 tens = 9 × 10.",
          "hint2_fr": "9 dizaines = 9 × 10.",
          "solution_en": "The 9 is in the tens place, which equals 90.",
          "solution_fr": "Le 9 est à la position des dizaines, ce qui vaut 90."
        },
        {
          "id": "Q5",
          "expectation": "A1",
          "workspace_type": "dotgrid",
          "prompt_en": "You stay calm and organize your place-value chart for 3 400. Kestrel-9 drops 1 more thousand cube and 5 more tens rods. What is the new total?",
          "prompt_fr": "Tu gardes ton calme et tu organises le tableau de 3 400. Crécerelle-9 dépose 1 cube de mille et 5 bâtonnets de dizaine de plus. Quel est le nouveau total ?",
          "input_type": "mc",
          "choices_en": [
            "3 450",
            "4 405",
            "4 450",
            "4 900"
          ],
          "choices_fr": [
            "3 450",
            "4 405",
            "4 450",
            "4 900"
          ],
          "answer": "4 450",
          "answer_fr": "4 450",
          "accept": [
            "4 450",
            "4450",
            "C",
            "c",
            "2"
          ],
          "hint1_en": "Add 1 thousand (1 000) to the thousands column and 5 tens (50) to the tens column.",
          "hint1_fr": "Ajoute 1 unité de mille (1 000) et 5 dizaines (50) dans leurs colonnes.",
          "hint2_en": "3 400 + 1 000 = 4 400, then + 50.",
          "hint2_fr": "3 400 + 1 000 = 4 400, puis + 50.",
          "solution_en": "3 400 + 1 000 + 50 = 4 450.",
          "solution_fr": "3 400 + 1 000 + 50 = 4 450."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "B1.1",
        "workspace_type": "dotgrid",
        "prompt_en": "A drop-zone beacon stores 9 thousands, 3 hundreds, 0 tens, and 6 ones. Write this number.",
        "prompt_fr": "Une balise contient 9 unités de mille, 3 centaines, 0 dizaine et 6 unités. Écris ce nombre.",
        "input_type": "text",
        "answer": "9 306",
        "answer_fr": "9 306",
        "accept": [
          "9 306",
          "9306",
          "9,306"
        ],
        "hint1_en": "Write the 4 digits in order: thousands, hundreds, tens, ones.",
        "hint1_fr": "Écris les 4 chiffres dans l’ordre : mille, centaines, dizaines, unités.",
        "hint2_en": "Keep the 0 in the tens place so 9 stays in the thousands place.",
        "hint2_fr": "Garde le 0 aux dizaines pour que le 9 reste aux unités de mille.",
        "solution_en": "9 000 + 300 + 0 + 6 = 9 306.",
        "solution_fr": "9 000 + 300 + 0 + 6 = 9 306."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "G3 Bridge",
        "expectation": "B1.1",
        "workspace_type": "dotgrid",
        "prompt_en": "Grade 3 Bridge: Write the number with 8 hundreds, 0 tens, and 4 ones.",
        "prompt_fr": "Pont 3e année : Écris le nombre formé de 8 centaines, 0 dizaine et 4 unités.",
        "input_type": "text",
        "answer": "804",
        "answer_fr": "804",
        "accept": [
          "804"
        ],
        "hint1_en": "8 hundreds = 800, plus 4 ones.",
        "hint1_fr": "8 centaines = 800, plus 4 unités.",
        "hint2_en": "Put 0 in the tens column between 8 and 4.",
        "hint2_fr": "Mets un 0 à la position des dizaines entre 8 et 4.",
        "solution_en": "800 + 0 + 4 = 804.",
        "solution_fr": "800 + 0 + 4 = 804."
      },
      "challenge": {
        "id": "C1",
        "expectation": "B1.1",
        "workspace_type": "dotgrid",
        "prompt_en": "Storm Boss Riddle: Using the digits 3, 8, 1, and 6 each ONCE, build the GREATEST 4-digit EVEN number, then subtract 1 thousand from it. What number do you get?",
        "prompt_fr": "Défi du Boss : Avec les chiffres 3, 8, 1 et 6 utilisés chacun UNE fois, forme le PLUS GRAND nombre PAIR à 4 chiffres, puis soustrais 1 unité de mille. Quel nombre obtiens-tu ?",
        "input_type": "text",
        "answer": "7 316",
        "answer_fr": "7 316",
        "accept": [
          "7 316",
          "7316",
          "7,316"
        ],
        "hint1_en": "An even number must end in 6 or 8. Put 8 in the thousands place and save 6 for the ones place!",
        "hint1_fr": "Un nombre pair finit par 6 ou 8. Mets 8 aux unités de mille et garde 6 pour les unités !",
        "hint2_en": "Greatest even number is 8 316. Now subtract 1 000.",
        "hint2_fr": "Le plus grand nombre pair est 8 316. Soustrais maintenant 1 000.",
        "solution_en": "Greatest 4-digit even number from {3, 8, 1, 6} is 8 316. 8 316 − 1 000 = 7 316.",
        "solution_fr": "Le plus grand nombre pair avec {3, 8, 1, 6} est 8 316. 8 316 − 1 000 = 7 316."
      },
      "guide": {
        "explain_en": "In Grade 4, students extend 3-digit place value up to 10 000. Drawing a 4-column chart (Th | H | T | O) prevents students from skipping empty zero columns and connects directly to the Learning Skill of Organization and SEL confidence (A1).",
        "explain_fr": "En 4e année, on étend la valeur de position jusqu’à 10 000. Un tableau à 4 colonnes (UM | C | D | U) évite d’oublier les zéros marqueurs et développe le sens de l’organisation.",
        "mistakes": [
          {
            "watch_en": "Dropping zero placeholders (writing 4 270 or 427 instead of 4 207).",
            "watch_fr": "Oublier le zéro marqueur (écrire 4 270 ou 427 au lieu de 4 207).",
            "fix_en": "Label all 4 columns (Th H T O) first and fill any unmentioned column with 0.",
            "fix_fr": "Trace toujours les 4 colonnes (UM C D U) et mets 0 dans toute colonne vide."
          },
          {
            "watch_en": "Confusing a digit with its value (answering '5' instead of '500' in 7 583).",
            "watch_fr": "Confondre le chiffre et sa valeur (répondre « 5 » au lieu de « 500 » dans 7 583).",
            "fix_en": "Ask: '5 WHAT?' — 5 hundreds means 500.",
            "fix_fr": "Demande : « 5 QUOI ? » — 5 centaines vaut 500."
          }
        ],
        "pre_hints_en": [
          "Always read from left to right, checking all four columns: thousands, hundreds, tens, ones.",
          "In English whole numbers, leave out the word 'and' (say 'four thousand two hundred seven')."
        ],
        "pre_hints_fr": [
          "Lis toujours de gauche à droite en vérifiant les quatre colonnes : unités de mille, centaines, dizaines, unités.",
          "Laisse une espace entre les milliers et les centaines (ex. 8 621, 10 000)."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"8 621 = 8 000 + 600 + 20 + 1\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">8 621 = 8 000 + 600 + 20 + 1</text><text x=\"270\" y=\"36\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">8 thousands + 6 hundreds + 2 tens + 1 one | 8 unités de mille + 6 centaines + 2 dizaines + 1 unité</text><rect x=\"24\" y=\"44\" width=\"150\" height=\"110\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1.5\"/><text x=\"99.0\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#0D2238\">Thousands / Mille</text><text x=\"99.0\" y=\"147\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#F97316\">× 8</text><rect x=\"38\" y=\"67\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"38,67 44,62 66,62 60,67\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"70\" y=\"67\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"70,67 76,62 98,62 92,67\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"102\" y=\"67\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"102,67 108,62 130,62 124,67\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"134\" y=\"67\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"134,67 140,62 162,62 156,67\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"38\" y=\"99\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"38,99 44,94 66,94 60,99\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"70\" y=\"99\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"70,99 76,94 98,94 92,99\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"102\" y=\"99\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"102,99 108,94 130,94 124,99\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"134\" y=\"99\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#F97316\" fill-opacity=\"0.85\" stroke=\"#0D2238\" stroke-width=\"1\"/><polygon points=\"134,99 140,94 162,94 156,99\" fill=\"#FDBA74\" stroke=\"#0D2238\" stroke-width=\"0.8\"/><rect x=\"188\" y=\"44\" width=\"128\" height=\"110\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"1.5\"/><text x=\"252.0\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#0D2238\">Hundreds / Centaines</text><text x=\"252.0\" y=\"147\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0EA5A4\">× 6</text><rect x=\"202\" y=\"66\" width=\"26\" height=\"26\" rx=\"2\" fill=\"#0EA5A4\" fill-opacity=\"0.82\" stroke=\"#0D2238\" stroke-width=\"1\"/><line x1=\"215\" y1=\"66\" x2=\"215\" y2=\"92\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><line x1=\"202\" y1=\"79\" x2=\"228\" y2=\"79\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><rect x=\"237\" y=\"66\" width=\"26\" height=\"26\" rx=\"2\" fill=\"#0EA5A4\" fill-opacity=\"0.82\" stroke=\"#0D2238\" stroke-width=\"1\"/><line x1=\"250\" y1=\"66\" x2=\"250\" y2=\"92\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><line x1=\"237\" y1=\"79\" x2=\"263\" y2=\"79\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><rect x=\"272\" y=\"66\" width=\"26\" height=\"26\" rx=\"2\" fill=\"#0EA5A4\" fill-opacity=\"0.82\" stroke=\"#0D2238\" stroke-width=\"1\"/><line x1=\"285\" y1=\"66\" x2=\"285\" y2=\"92\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><line x1=\"272\" y1=\"79\" x2=\"298\" y2=\"79\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><rect x=\"202\" y=\"98\" width=\"26\" height=\"26\" rx=\"2\" fill=\"#0EA5A4\" fill-opacity=\"0.82\" stroke=\"#0D2238\" stroke-width=\"1\"/><line x1=\"215\" y1=\"98\" x2=\"215\" y2=\"124\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><line x1=\"202\" y1=\"111\" x2=\"228\" y2=\"111\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><rect x=\"237\" y=\"98\" width=\"26\" height=\"26\" rx=\"2\" fill=\"#0EA5A4\" fill-opacity=\"0.82\" stroke=\"#0D2238\" stroke-width=\"1\"/><line x1=\"250\" y1=\"98\" x2=\"250\" y2=\"124\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><line x1=\"237\" y1=\"111\" x2=\"263\" y2=\"111\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><rect x=\"272\" y=\"98\" width=\"26\" height=\"26\" rx=\"2\" fill=\"#0EA5A4\" fill-opacity=\"0.82\" stroke=\"#0D2238\" stroke-width=\"1\"/><line x1=\"285\" y1=\"98\" x2=\"285\" y2=\"124\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><line x1=\"272\" y1=\"111\" x2=\"298\" y2=\"111\" stroke=\"#FFFFFF\" stroke-width=\"0.7\"/><rect x=\"330\" y=\"44\" width=\"96\" height=\"110\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"1.5\"/><text x=\"378.0\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#0D2238\">Tens / Dizaines</text><text x=\"378.0\" y=\"147\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0284C7\">× 2</text><rect x=\"344\" y=\"68\" width=\"7\" height=\"58\" rx=\"2\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"0.9\"/><rect x=\"354\" y=\"68\" width=\"7\" height=\"58\" rx=\"2\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"0.9\"/><rect x=\"440\" y=\"44\" width=\"76\" height=\"110\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D97706\" stroke-width=\"1.5\"/><text x=\"478.0\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#0D2238\">Ones / Unités</text><text x=\"478.0\" y=\"147\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#D97706\">× 1</text><rect x=\"452\" y=\"72\" width=\"12\" height=\"12\" rx=\"2\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"0.9\"/></svg>"
    },
    {
      "id": "M02",
      "week": 2,
      "region": "R1",
      "title_en": "Radar Ranking & Shield Rounding",
      "title_fr": "Classement radar et arrondissement du bouclier",
      "expectations_taught": [
        "B1.2",
        "B1.3",
        "B2.2"
      ],
      "expectations_practised": [
        "B1.1",
        "B2.2"
      ],
      "processes": [
        "RP",
        "RF",
        "RR"
      ],
      "learning_skill": "Self-Regulation",
      "drone_link": null,
      "badge_code": "B2",
      "badge_en": "Radar Ranger",
      "badge_fr": "Éclaireur radar",
      "story_en": "Storm clouds are scrambling Coral Bay's coastal radar! Kestrel-9 needs you to rank incoming beacon altitudes from lowest to highest and round shield readings to the nearest ten, hundred, or thousand on the 0–10 000 number line.",
      "story_fr": "Les nuages d’orage brouillent le radar côtier ! Crécerelle-9 a besoin que tu classes les altitudes des balises en ordre croissant et que tu arrondisses les lectures du bouclier à la dizaine, à la centaine ou au millier près sur la droite numérique de 0 à 10 000.",
      "concept_en": "To compare numbers up to 10 000, line up place-value columns and compare from the GREATEST place (thousands) to the right. To round on a number line, find the two benchmarks and check the halfway point (5, 50, or 500): halfway or higher rounds UP; below halfway rounds DOWN.",
      "concept_fr": "Pour comparer des nombres jusqu’à 10 000, compare de gauche à droite en commençant par les unités de mille. Pour arrondir sur une droite numérique, repère le point milieu (5, 50 ou 500) : à la moitié ou plus, on arrondit vers le HAUT ; en dessous, vers le BAS.",
      "worked_example": {
        "problem_en": "Compare 6 490 and 6 940, then round 4 683 to the nearest thousand, hundred, and ten.",
        "problem_fr": "Compare 6 490 et 6 940, puis arrondis 4 683 au millier, à la centaine et à la dizaine près.",
        "steps_en": [
          "Compare thousands: both have 6. Compare hundreds: 4 hundreds < 9 hundreds, so 6 490 < 6 940.",
          "Round 4 683 to nearest thousand: between 4 000 and 5 000, halfway is 4 500. Since 4 683 > 4 500, it rounds to 5 000.",
          "Round 4 683 to nearest hundred (between 4 600 & 4 700 → 4 700) and nearest ten (between 4 680 & 4 690 → 4 680)."
        ],
        "steps_fr": [
          "Compare les unités de mille : 6 et 6 sont égaux. Compare les centaines : 4 < 9, donc 6 490 < 6 940.",
          "Arrondis 4 683 au millier près : entre 4 000 et 5 000, le milieu est 4 500. Comme 4 683 > 4 500 → 5 000.",
          "À la centaine près (entre 4 600 et 4 700) → 4 700. À la dizaine près (entre 4 680 et 4 690) → 4 680."
        ]
      },
      "diagram_spec": {
        "kind": "number_line",
        "title": "Compare & Round on 0–10 000 / Comparer et arrondir (0 à 10 000)",
        "start": 0,
        "end": 10000,
        "ticks": [
          0,
          2500,
          5000,
          7500,
          10000
        ],
        "tick_labels": [
          "0",
          "2 500",
          "5 000",
          "7 500",
          "10 000"
        ],
        "points": [
          {
            "val": 4683,
            "label": "4 683",
            "color": "#F97316"
          },
          {
            "val": 8240,
            "label": "8 240",
            "color": "#0EA5A4"
          }
        ],
        "footer": "4 683 ≈ 5 000 (1 000) • 4 700 (100) • 4 680 (10)  |  4 683 < 8 240"
      },
      "vocab": [
        [
          "compare",
          "comparer"
        ],
        [
          "round",
          "arrondir"
        ],
        [
          "number line",
          "droite numérique"
        ],
        [
          "nearest thousand",
          "au millier près"
        ]
      ],
      "fact_drop": {
        "focus_en": "4s (double-double) multiplication & ÷4 division facts",
        "focus_fr": "Faits de multiplication par 4 (double du double) et division par 4",
        "strategy_en": "To multiply by 4, double the number and double it again! To divide by 4, halve twice.",
        "strategy_fr": "Pour multiplier par 4, double le nombre puis double encore ! Pour diviser par 4, prends la moitié deux fois.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "4 × 6 = ?",
            "prompt_fr": "4 × 6 = ?",
            "input_type": "text",
            "answer": "24",
            "answer_fr": "24",
            "accept": [
              "24"
            ],
            "hint1_en": "Double 6 first, then double that result.",
            "hint1_fr": "Double d’abord 6, puis double encore le résultat.",
            "hint2_en": "Double 6 is 12; double 12 is 24.",
            "hint2_fr": "Double de 6 = 12 ; double de 12 = 24.",
            "solution_en": "4 × 6 = 24.",
            "solution_fr": "4 × 6 = 24."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "9 × 4 = ?",
            "prompt_fr": "9 × 4 = ?",
            "input_type": "text",
            "answer": "36",
            "answer_fr": "36",
            "accept": [
              "36"
            ],
            "hint1_en": "Double 9 = 18, then double 18!",
            "hint1_fr": "Double de 9 = 18, puis double 18 !",
            "hint2_en": "18 + 18 = 36.",
            "hint2_fr": "18 + 18 = 36.",
            "solution_en": "9 × 4 = 36.",
            "solution_fr": "9 × 4 = 36."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "32 ÷ 4 = ?",
            "prompt_fr": "32 ÷ 4 = ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Take half of 32, then half again!",
            "hint1_fr": "Prends la moitié de 32, puis la moitié encore !",
            "hint2_en": "Half of 32 is 16; half of 16 is 8.",
            "hint2_fr": "La moitié de 32 est 16 ; la moitié de 16 est 8.",
            "solution_en": "32 ÷ 4 = 8 because 4 × 8 = 32.",
            "solution_fr": "32 ÷ 4 = 8 car 4 × 8 = 32."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "28 ÷ 4 = ?",
            "prompt_fr": "28 ÷ 4 = ?",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Halve 28 twice, or think: 4 × ? = 28.",
            "hint1_fr": "Prends la moitié de 28 deux fois, ou pense : 4 × ? = 28.",
            "hint2_en": "Half of 28 is 14; half of 14 is 7.",
            "hint2_fr": "La moitié de 28 est 14 ; la moitié de 14 est 7.",
            "solution_en": "28 ÷ 4 = 7.",
            "solution_fr": "28 ÷ 4 = 7."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "B1.2",
          "workspace_type": "numberline",
          "prompt_en": "Order these beacon altitudes from LEAST to GREATEST: 7 095, 7 905, 6 999, 7 509.",
          "prompt_fr": "Ordonne ces altitudes en ordre CROISSANT : 7 095, 7 905, 6 999, 7 509.",
          "input_type": "mc",
          "choices_en": [
            "6 999, 7 095, 7 509, 7 905",
            "6 999, 7 509, 7 095, 7 905",
            "7 095, 7 509, 7 905, 6 999",
            "7 905, 7 509, 7 095, 6 999"
          ],
          "choices_fr": [
            "6 999, 7 095, 7 509, 7 905",
            "6 999, 7 509, 7 095, 7 905",
            "7 095, 7 509, 7 905, 6 999",
            "7 905, 7 509, 7 095, 6 999"
          ],
          "answer": "6 999, 7 095, 7 509, 7 905",
          "answer_fr": "6 999, 7 095, 7 509, 7 905",
          "accept": [
            "6 999, 7 095, 7 509, 7 905",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Start with the thousands digit: 6 thousand is smaller than 7 thousand.",
          "hint1_fr": "Commence par les unités de mille : 6 mille est plus petit que 7 mille.",
          "hint2_en": "Among the 7 000s, compare hundreds: 0 < 5 < 9.",
          "hint2_fr": "Parmi les 7 000, compare les centaines : 0 < 5 < 9.",
          "solution_en": "6 999 < 7 095 < 7 509 < 7 905.",
          "solution_fr": "6 999 < 7 095 < 7 509 < 7 905."
        },
        {
          "id": "Q2",
          "expectation": "B1.3",
          "workspace_type": "numberline",
          "prompt_en": "Round 3 742 to the nearest HUNDRED.",
          "prompt_fr": "Arrondis 3 742 à la CENTAINE près.",
          "input_type": "text",
          "answer": "3 700",
          "answer_fr": "3 700",
          "accept": [
            "3 700",
            "3700",
            "3,700"
          ],
          "hint1_en": "3 742 sits between 3 700 and 3 800 on the number line.",
          "hint1_fr": "3 742 se situe entre 3 700 et 3 800 sur la droite numérique.",
          "hint2_en": "The halfway mark is 3 750. Since 42 < 50, round down.",
          "hint2_fr": "Le point milieu est 3 750. Comme 42 < 50, on arrondit vers le bas.",
          "solution_en": "3 742 is closer to 3 700 than to 3 800, so it rounds to 3 700.",
          "solution_fr": "3 742 est plus près de 3 700 que de 3 800 : on obtient 3 700."
        },
        {
          "id": "Q3",
          "expectation": "B1.3",
          "workspace_type": "numberline",
          "prompt_en": "Round 6 518 to the nearest THOUSAND.",
          "prompt_fr": "Arrondis 6 518 au MILLIER près.",
          "input_type": "text",
          "answer": "7 000",
          "answer_fr": "7 000",
          "accept": [
            "7 000",
            "7000",
            "7,000"
          ],
          "hint1_en": "6 518 lies between 6 000 and 7 000.",
          "hint1_fr": "6 518 se trouve entre 6 000 et 7 000.",
          "hint2_en": "The halfway point is 6 500, and 6 518 is past halfway!",
          "hint2_fr": "Le milieu est 6 500, et 6 518 dépasse la moitié !",
          "solution_en": "6 518 ≥ 6 500, so it rounds up to 7 000.",
          "solution_fr": "6 518 ≥ 6 500, donc il s’arrondit vers le haut à 7 000."
        },
        {
          "id": "Q4",
          "expectation": "B1.3",
          "workspace_type": "numberline",
          "prompt_en": "Round 8 296 to the nearest TEN.",
          "prompt_fr": "Arrondis 8 296 à la DIZAINE près.",
          "input_type": "text",
          "answer": "8 300",
          "answer_fr": "8 300",
          "accept": [
            "8 300",
            "8300",
            "8,300"
          ],
          "hint1_en": "On the number line, 8 296 sits between 8 290 and 8 300.",
          "hint1_fr": "Sur la droite numérique, 8 296 est entre 8 290 et 8 300.",
          "hint2_en": "The ones digit is 6 (≥ 5), so 29 tens rounds up to 30 tens!",
          "hint2_fr": "Le chiffre des unités est 6 (≥ 5) : 29 dizaines s’arrondit à 30 dizaines !",
          "solution_en": "8 296 is only 4 away from 8 300, so to the nearest ten it rounds to 8 300.",
          "solution_fr": "8 296 est à seulement 4 de 8 300 : à la dizaine près, c’est 8 300."
        },
        {
          "id": "Q5",
          "expectation": "B1.2",
          "workspace_type": "numberline",
          "prompt_en": "Which radar comparison is TRUE?",
          "prompt_fr": "Quelle comparaison radar est VRAIE ?",
          "input_type": "mc",
          "choices_en": [
            "5 408 > 5 480",
            "8 120 < 8 099",
            "9 350 > 9 305",
            "4 999 > 5 000"
          ],
          "choices_fr": [
            "5 408 > 5 480",
            "8 120 < 8 099",
            "9 350 > 9 305",
            "4 999 > 5 000"
          ],
          "answer": "9 350 > 9 305",
          "answer_fr": "9 350 > 9 305",
          "accept": [
            "9 350 > 9 305",
            "C",
            "c",
            "2"
          ],
          "hint1_en": "Compare digit by digit from thousands down to ones.",
          "hint1_fr": "Compare chiffre par chiffre, des unités de mille aux unités.",
          "hint2_en": "In 9 350 vs 9 305, both start with 9 3__, then compare 5 tens vs 0 tens.",
          "hint2_fr": "Dans 9 350 et 9 305, les milliers et centaines sont égaux, puis 5 dizaines > 0 dizaine.",
          "solution_en": "9 350 > 9 305 because 5 tens is greater than 0 tens.",
          "solution_fr": "9 350 > 9 305 car 5 dizaines est plus grand que 0 dizaine."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "B1.3",
        "workspace_type": "numberline",
        "prompt_en": "Round the shield strength 2 465 to the nearest HUNDRED.",
        "prompt_fr": "Arrondis la force du bouclier 2 465 à la CENTAINE près.",
        "input_type": "text",
        "answer": "2 500",
        "answer_fr": "2 500",
        "accept": [
          "2 500",
          "2500",
          "2,500"
        ],
        "hint1_en": "2 465 is between 2 400 and 2 500.",
        "hint1_fr": "2 465 se situe entre 2 400 et 2 500.",
        "hint2_en": "Look at 65: is it greater than the halfway point 50?",
        "hint2_fr": "Regarde 65 : dépasse-t-il le point milieu 50 ?",
        "solution_en": "Since 2 465 > 2 450, it rounds up to 2 500.",
        "solution_fr": "Comme 2 465 > 2 450, il s’arrondit à 2 500."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M01",
        "expectation": "B1.1",
        "workspace_type": "dotgrid",
        "prompt_en": "Revisit M01: Write 'seven thousand thirty-four' in standard form.",
        "prompt_fr": "Révision M01 : Écris « sept mille trente-quatre » en forme symbolique.",
        "input_type": "text",
        "answer": "7 034",
        "answer_fr": "7 034",
        "accept": [
          "7 034",
          "7034",
          "7,034"
        ],
        "hint1_en": "Check all four columns: 7 thousands, __ hundreds, 3 tens, 4 ones.",
        "hint1_fr": "Vérifie les 4 colonnes : 7 mille, __ centaines, 3 dizaines, 4 unités.",
        "hint2_en": "Put a 0 in the empty hundreds place.",
        "hint2_fr": "Mets un 0 à la position vide des centaines.",
        "solution_en": "7 thousands + 0 hundreds + 3 tens + 4 ones = 7 034.",
        "solution_fr": "7 unités de mille + 0 centaine + 3 dizaines + 4 unités = 7 034."
      },
      "challenge": {
        "id": "C1",
        "expectation": "B1.3",
        "workspace_type": "numberline",
        "prompt_en": "Storm Boss Challenge: A submerged beacon's depth rounds to 6 400 when rounded to the nearest hundred, AND rounds to 6 450 when rounded to the nearest ten. What is the GREATEST whole number its depth could be?",
        "prompt_fr": "Défi du Boss : La profondeur d’une balise s’arrondit à 6 400 à la centaine près ET à 6 450 à la dizaine près. Quel est le PLUS GRAND nombre naturel possible ?",
        "input_type": "text",
        "answer": "6 449",
        "answer_fr": "6 449",
        "accept": [
          "6 449",
          "6449",
          "6,449"
        ],
        "hint1_en": "Numbers rounding to 6 450 (nearest ten) run from 6 445 to 6 454.",
        "hint1_fr": "Les nombres qui s’arrondissent à 6 450 à la dizaine près vont de 6 445 à 6 454.",
        "hint2_en": "Careful! What does 6 450 round to at the nearest HUNDRED? Stop just below 6 450!",
        "hint2_fr": "Attention ! À quoi s’arrondit 6 450 à la CENTAINE près ? Arrête-toi juste sous 6 450 !",
        "solution_en": "6 450 rounds UP to 6 500 at the nearest hundred, so the greatest valid depth is 6 449.",
        "solution_fr": "À la centaine près, 6 450 s’arrondit à 6 500 ; le plus grand nombre valide est donc 6 449."
      },
      "guide": {
        "explain_en": "Number lines make rounding visual rather than mechanical. When students sketch the two benchmark endpoints (like 6 000 and 7 000) and mark the halfway midpoint (6 500), they understand why rounding works instead of memorizing rhymes.",
        "explain_fr": "La droite numérique rend l’arrondissement concret. En traçant les deux bornes et le point milieu, l’élève comprend pourquoi un nombre s’arrondit vers le haut ou vers le bas.",
        "mistakes": [
          {
            "watch_en": "Comparing digits from right to left (thinking 7 099 > 7 500 because 99 > 00).",
            "watch_fr": "Comparer de droite à gauche (croire que 7 099 > 7 500).",
            "fix_en": "Always start at the leftmost place value (thousands, then hundreds).",
            "fix_fr": "Commence toujours par la colonne la plus à gauche (unités de mille, puis centaines)."
          },
          {
            "watch_en": "Forgetting to turn digits after the rounded place into zeros (e.g. writing 3 740 instead of 3 700).",
            "watch_fr": "Oublier de remplacer les chiffres à droite par des zéros.",
            "fix_en": "Ask: 'What are the two nearest hundreds on the number line?' Both end in 00!",
            "fix_fr": "Demande : « Quelles sont les deux centaines les plus proches ? » Elles finissent par 00 !"
          }
        ],
        "pre_hints_en": [
          "Always sketch a quick number line with the lower benchmark, halfway point, and upper benchmark.",
          "Pause and check your work calmly — Self-Regulation helps catch sneaky place-value errors!"
        ],
        "pre_hints_fr": [
          "Trace une droite numérique rapide avec la borne inférieure, le point milieu et la borne supérieure.",
          "Prends une pause pour relire ta réponse avec calme et autorégulation !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 162\" width=\"100%\" role=\"img\" aria-label=\"Compare &amp; Round on 0–10 000 / Comparer et arrondir (0 à 10 000)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"160\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"22\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Compare &amp; Round on 0–10 000 / Comparer et arrondir (0 à 10 000)</text><line x1=\"42\" y1=\"102\" x2=\"498\" y2=\"102\" stroke=\"#0D2238\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"505,102 496,97 496,107\" fill=\"#0D2238\"/><polygon points=\"35,102 44,97 44,107\" fill=\"#0D2238\"/><line x1=\"42.0\" y1=\"95\" x2=\"42.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"42.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><line x1=\"156.0\" y1=\"95\" x2=\"156.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"156.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">2 500</text><line x1=\"270.0\" y1=\"95\" x2=\"270.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"270.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">5 000</text><line x1=\"384.0\" y1=\"95\" x2=\"384.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"384.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">7 500</text><line x1=\"498.0\" y1=\"95\" x2=\"498.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"498.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">10 000</text><circle cx=\"255.5\" cy=\"102\" r=\"6.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><rect x=\"213.5\" y=\"66\" width=\"84\" height=\"18\" rx=\"6\" fill=\"#F97316\"/><text x=\"255.5\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">4 683</text><circle cx=\"417.7\" cy=\"102\" r=\"6.5\" fill=\"#0EA5A4\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><rect x=\"375.7\" y=\"66\" width=\"84\" height=\"18\" rx=\"6\" fill=\"#0EA5A4\"/><text x=\"417.7\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">8 240</text><text x=\"270\" y=\"150\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">4 683 ≈ 5 000 (1 000) • 4 700 (100) • 4 680 (10)  |  4 683 &lt; 8 240</text></svg>"
    },
    {
      "id": "M03",
      "week": 3,
      "region": "R1",
      "title_en": "Supply Crate Totals & Shield Drain",
      "title_fr": "Totaux des caisses et perte du bouclier",
      "expectations_taught": [
        "B2.4",
        "B2.1"
      ],
      "expectations_practised": [
        "B1.3",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RF",
        "ST"
      ],
      "learning_skill": "Responsibility",
      "drone_link": null,
      "badge_code": "B3",
      "badge_en": "Supply Quartermaster",
      "badge_fr": "Intendant des largages",
      "story_en": "Supply drops are arriving across Coral Drop Bay while storm waves chip away at the outpost shield! Use split-place addition, careful subtraction, and inverse checking to keep every crate inventory accurate up to 10 000.",
      "story_fr": "Des caisses de ravitaillement arrivent à la baie tandis que les vagues affaiblissent le bouclier ! Utilise l’addition décomposée, la soustraction soignée et la vérification inverse pour tenir l’inventaire exact jusqu’à 10 000.",
      "concept_en": "Addition and subtraction are INVERSE OPERATIONS: if a + b = c, then c − b = a and c − a = b. After adding or subtracting up to 10 000, use rounding to estimate reasonableness and use the inverse operation to verify your exact answer.",
      "concept_fr": "L’addition et la soustraction sont des OPÉRATIONS INVERSES : si a + b = c, alors c − b = a. Après un calcul jusqu’à 10 000, estime en arrondissant pour vérifier si la réponse est raisonnable, puis vérifie avec l’opération inverse.",
      "worked_example": {
        "problem_en": "Add 4 520 + 2 360 using place-value splits, then verify with subtraction.",
        "problem_fr": "Additionne 4 520 + 2 360 en décomposant, puis vérifie avec la soustraction.",
        "steps_en": [
          "Estimate first: 4 500 + 2 400 = 6 900.",
          "Add by place value: 4 520 + 2 000 = 6 520; + 300 = 6 820; + 60 = 6 880.",
          "Inverse check: 6 880 − 2 360 = 4 520 ✔ (Reasonable and exact!)."
        ],
        "steps_fr": [
          "Estime d’abord : 4 500 + 2 400 = 6 900.",
          "Additionne par valeur : 4 520 + 2 000 = 6 520 ; + 300 = 6 820 ; + 60 = 6 880.",
          "Vérification inverse : 6 880 − 2 360 = 4 520 ✔ (Raisonnable et exact !)."
        ]
      },
      "diagram_spec": {
        "kind": "area_array",
        "mode": "split_box",
        "title": "Split Addition & Inverse Check / Addition décomposée et vérification",
        "left_label": "4 520 +",
        "boxes": [
          {
            "top": "+ 2 000",
            "inside": "6 520",
            "color": "#CCFBF1"
          },
          {
            "top": "+ 300",
            "inside": "6 820",
            "color": "#E0F2FE"
          },
          {
            "top": "+ 60",
            "inside": "6 880",
            "color": "#FEF3C7"
          }
        ],
        "footer": "4 520 + 2 360 = 6 880  |  Inverse check: 6 880 − 2 360 = 4 520"
      },
      "vocab": [
        [
          "sum",
          "somme"
        ],
        [
          "difference",
          "différence"
        ],
        [
          "inverse operation",
          "opération inverse"
        ],
        [
          "estimate",
          "estimer"
        ]
      ],
      "fact_drop": {
        "focus_en": "8s (double-4s) multiplication & ÷8 division facts",
        "focus_fr": "Faits de multiplication par 8 (double des ×4) et division par 8",
        "strategy_en": "To multiply by 8, find ×4 and double it! To divide by 8, halve three times (÷2 → ÷2 → ÷2).",
        "strategy_fr": "Pour multiplier par 8, trouve ×4 puis double ! Pour diviser par 8, prends la moitié trois fois.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "8 × 6 = ?",
            "prompt_fr": "8 × 6 = ?",
            "input_type": "text",
            "answer": "48",
            "answer_fr": "48",
            "accept": [
              "48"
            ],
            "hint1_en": "Start with 4 × 6, then double it!",
            "hint1_fr": "Commence par 4 × 6, puis double le résultat !",
            "hint2_en": "4 × 6 = 24; double 24 is 48.",
            "hint2_fr": "4 × 6 = 24 ; double de 24 = 48.",
            "solution_en": "8 × 6 = 48.",
            "solution_fr": "8 × 6 = 48."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × 8 = ?",
            "prompt_fr": "7 × 8 = ?",
            "input_type": "text",
            "answer": "56",
            "answer_fr": "56",
            "accept": [
              "56"
            ],
            "hint1_en": "Remember the rhyme '5, 6, 7, 8: 56 = 7 × 8', or double 4 × 7 = 28!",
            "hint1_fr": "Double 4 × 7 = 28 pour obtenir 8 × 7 !",
            "hint2_en": "28 + 28 = 56.",
            "hint2_fr": "28 + 28 = 56.",
            "solution_en": "7 × 8 = 56.",
            "solution_fr": "7 × 8 = 56."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "64 ÷ 8 = ?",
            "prompt_fr": "64 ÷ 8 = ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Halve 64 three times: 32 → 16 → ...",
            "hint1_fr": "Divise 64 par 2 trois fois : 32 → 16 → ...",
            "hint2_en": "Half of 16 is 8 (and 8 × 8 = 64).",
            "hint2_fr": "La moitié de 16 est 8 (et 8 × 8 = 64).",
            "solution_en": "64 ÷ 8 = 8.",
            "solution_fr": "64 ÷ 8 = 8."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "40 ÷ 8 = ?",
            "prompt_fr": "40 ÷ 8 = ?",
            "input_type": "text",
            "answer": "5",
            "answer_fr": "5",
            "accept": [
              "5"
            ],
            "hint1_en": "Ask: 8 × ? = 40.",
            "hint1_fr": "Demande-toi : 8 × ? = 40.",
            "hint2_en": "Halve 40 three times: 20 → 10 → 5.",
            "hint2_fr": "Moitié de 40 trois fois : 20 → 10 → 5.",
            "solution_en": "40 ÷ 8 = 5.",
            "solution_fr": "40 ÷ 8 = 5."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "B2.4",
          "workspace_type": "dotgrid",
          "prompt_en": "Add the two supply crate weights: 3 475 + 2 846.",
          "prompt_fr": "Additionne les masses de deux caisses : 3 475 + 2 846.",
          "input_type": "text",
          "answer": "6 321",
          "answer_fr": "6 321",
          "accept": [
            "6 321",
            "6321",
            "6,321"
          ],
          "hint1_en": "Line up ones, tens, hundreds, and thousands carefully.",
          "hint1_fr": "Aligne bien les unités, dizaines, centaines et unités de mille.",
          "hint2_en": "5+6=11 (regroup 1 ten); 1+7+4=12 tens; 1+4+8=13 hundreds; 1+3+2=6 thousands.",
          "hint2_fr": "5+6=11 ; 1+7+4=12 dizaines ; 1+4+8=13 centaines ; 1+3+2=6 mille.",
          "solution_en": "3 475 + 2 846 = 6 321.",
          "solution_fr": "3 475 + 2 846 = 6 321."
        },
        {
          "id": "Q2",
          "expectation": "B2.4",
          "workspace_type": "dotgrid",
          "prompt_en": "Subtract the shield drain: 7 402 − 2 638.",
          "prompt_fr": "Soustrais la perte du bouclier : 7 402 − 2 638.",
          "input_type": "text",
          "answer": "4 764",
          "answer_fr": "4 764",
          "accept": [
            "4 764",
            "4764",
            "4,764"
          ],
          "hint1_en": "Check with inverse addition at the end! Note the 0 in the tens column.",
          "hint1_fr": "Regarde le 0 aux dizaines : fais un emprunt depuis les centaines !",
          "hint2_en": "Regroup 402 as 3 hundreds, 9 tens, 12 ones; then regroup 7 thousands to 6 thousands, 13 hundreds.",
          "hint2_fr": "402 devient 3 centaines, 9 dizaines, 12 unités ; puis 6 mille et 13 centaines.",
          "solution_en": "7 402 − 2 638 = 4 764 (check: 4 764 + 2 638 = 7 402).",
          "solution_fr": "7 402 − 2 638 = 4 764 (vérification : 4 764 + 2 638 = 7 402)."
        },
        {
          "id": "Q3",
          "expectation": "B2.1",
          "workspace_type": "dotgrid",
          "prompt_en": "A pilot calculated 8 150 − 3 475 = 4 675. Which equation uses the inverse relationship to check it?",
          "prompt_fr": "Un pilote calcule 8 150 − 3 475 = 4 675. Quelle équation utilise la relation inverse pour vérifier ?",
          "input_type": "mc",
          "choices_en": [
            "4 675 + 3 475 = 8 150",
            "8 150 + 3 475 = 11 625",
            "4 675 − 3 475 = 1 200",
            "8 150 + 4 675 = 12 825"
          ],
          "choices_fr": [
            "4 675 + 3 475 = 8 150",
            "8 150 + 3 475 = 11 625",
            "4 675 − 3 475 = 1 200",
            "8 150 + 4 675 = 12 825"
          ],
          "answer": "4 675 + 3 475 = 8 150",
          "answer_fr": "4 675 + 3 475 = 8 150",
          "accept": [
            "4 675 + 3 475 = 8 150",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Addition is the inverse of subtraction: add the two smaller parts to recover the whole.",
          "hint1_fr": "L’addition est l’inverse de la soustraction : additionne les deux parties pour retrouver le tout.",
          "hint2_en": "Add the difference (4 675) and the subtracted amount (3 475).",
          "hint2_fr": "Additionne la différence (4 675) et le nombre soustrait (3 475).",
          "solution_en": "4 675 + 3 475 = 8 150 verifies the subtraction!",
          "solution_fr": "4 675 + 3 475 = 8 150 confirme la soustraction !"
        },
        {
          "id": "Q4",
          "expectation": "B2.1",
          "workspace_type": "dotgrid",
          "prompt_en": "Coral Bay starts with 6 250 shield points. A squall drains 1 480 points, then Kestrel-9 delivers 2 350 recharge points. How many shield points does the bay have now?",
          "prompt_fr": "La baie commence avec 6 250 points de bouclier. Une rafale retire 1 480 points, puis Crécerelle-9 livre 2 350 points. Combien de points le bouclier a-t-il maintenant ?",
          "input_type": "text",
          "answer": "7 120",
          "answer_fr": "7 120",
          "accept": [
            "7 120",
            "7120",
            "7,120"
          ],
          "hint1_en": "Solve in two steps: subtract the drain first, then add the recharge.",
          "hint1_fr": "Procède en deux étapes : soustrais d’abord la perte, puis additionne la recharge.",
          "hint2_en": "6 250 − 1 480 = 4 770. Now add 2 350.",
          "hint2_fr": "6 250 − 1 480 = 4 770. Additionne ensuite 2 350.",
          "solution_en": "6 250 − 1 480 = 4 770; 4 770 + 2 350 = 7 120 shield points.",
          "solution_fr": "6 250 − 1 480 = 4 770 ; 4 770 + 2 350 = 7 120 points."
        },
        {
          "id": "Q5",
          "expectation": "B1.3",
          "workspace_type": "numberline",
          "prompt_en": "Before computing 3 892 + 4 127, round each number to the nearest THOUSAND to estimate the sum. What is the estimate?",
          "prompt_fr": "Avant de calculer 3 892 + 4 127, arrondis chaque nombre au MILLIER près pour estimer la somme. Quelle est l’estimation ?",
          "input_type": "mc",
          "choices_en": [
            "7 000",
            "8 000",
            "9 000",
            "10 000"
          ],
          "choices_fr": [
            "7 000",
            "8 000",
            "9 000",
            "10 000"
          ],
          "answer": "8 000",
          "answer_fr": "8 000",
          "accept": [
            "8 000",
            "8000",
            "B",
            "b",
            "1"
          ],
          "hint1_en": "Round 3 892 to the nearest thousand, then round 4 127 to the nearest thousand.",
          "hint1_fr": "Arrondis 3 892 au millier près, puis 4 127 au millier près.",
          "hint2_en": "4 000 + 4 000 = ?",
          "hint2_fr": "4 000 + 4 000 = ?",
          "solution_en": "3 892 ≈ 4 000 and 4 127 ≈ 4 000, so the estimated sum is 8 000.",
          "solution_fr": "3 892 ≈ 4 000 et 4 127 ≈ 4 000 : la somme estimée est 8 000."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "B2.4",
        "workspace_type": "dotgrid",
        "prompt_en": "Subtract across zeros carefully: 5 000 − 1 735.",
        "prompt_fr": "Soustrais soigneusement avec des zéros : 5 000 − 1 735.",
        "input_type": "text",
        "answer": "3 265",
        "answer_fr": "3 265",
        "accept": [
          "3 265",
          "3265",
          "3,265"
        ],
        "hint1_en": "Try counting up from 1 735 to 5 000, or subtract 1 from both: 4 999 − 1 734!",
        "hint1_fr": "Essaie de compter à rebours de 1 735 à 5 000, ou fais 4 999 − 1 734 !",
        "hint2_en": "4 999 − 1 734 = 3 265. Check: 3 265 + 1 735 = 5 000.",
        "hint2_fr": "4 999 − 1 734 = 3 265. Vérifie : 3 265 + 1 735 = 5 000.",
        "solution_en": "5 000 − 1 735 = 3 265.",
        "solution_fr": "5 000 − 1 735 = 3 265."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M02",
        "expectation": "B1.3",
        "workspace_type": "numberline",
        "prompt_en": "Revisit M02: Round 5 478 to the nearest HUNDRED.",
        "prompt_fr": "Révision M02 : Arrondis 5 478 à la CENTAINE près.",
        "input_type": "text",
        "answer": "5 500",
        "answer_fr": "5 500",
        "accept": [
          "5 500",
          "5500",
          "5,500"
        ],
        "hint1_en": "5 478 is between 5 400 and 5 500.",
        "hint1_fr": "5 478 se situe entre 5 400 et 5 500.",
        "hint2_en": "78 is greater than 50, so round up.",
        "hint2_fr": "78 dépasse 50, donc on arrondit vers le haut.",
        "solution_en": "5 478 rounds to 5 500.",
        "solution_fr": "5 478 s’arrondit à 5 500."
      },
      "challenge": {
        "id": "C1",
        "expectation": "B2.1",
        "workspace_type": "dotgrid",
        "prompt_en": "Storm Boss Challenge: Three beacons hold 9 500 energy cells in total. Beacon A holds 2 840 cells. Beacon B holds 750 MORE cells than Beacon A. How many cells are in Beacon C?",
        "prompt_fr": "Défi du Boss : Trois balises contiennent 9 500 cellules au total. La balise A a 2 840 cellules. La balise B a 750 cellules DE PLUS que la balise A. Combien de cellules y a-t-il dans la balise C ?",
        "input_type": "text",
        "answer": "3 070",
        "answer_fr": "3 070",
        "accept": [
          "3 070",
          "3070",
          "3,070"
        ],
        "hint1_en": "First find Beacon B: 2 840 + 750.",
        "hint1_fr": "Trouve d’abord la balise B : 2 840 + 750.",
        "hint2_en": "Beacon B = 3 590. Add A + B = 6 430, then subtract from 9 500.",
        "hint2_fr": "Balise B = 3 590. Additionne A + B = 6 430, puis soustrais de 9 500.",
        "solution_en": "Beacon B = 3 590; A + B = 6 430; Beacon C = 9 500 − 6 430 = 3 070.",
        "solution_fr": "Balise B = 3 590 ; A + B = 6 430 ; Balise C = 9 500 − 6 430 = 3 070."
      },
      "guide": {
        "explain_en": "Rather than rushing into vertical algorithms blindly, students estimate first and always verify subtraction with inverse addition. Subtracting across zeros (like 5 000 − 1 735) is often easiest using the 'subtract 1 from both' shift (4 999 − 1 734).",
        "explain_fr": "Avant de poser l’opération, l’élève estime puis vérifie sa soustraction par l’addition inverse. Pour soustraire avec des zéros (5 000 − 1 735), l’astuce d’enlever 1 aux deux nombres (4 999 − 1 734) évite les erreurs d’emprunt.",
        "mistakes": [
          {
            "watch_en": "Subtracting the smaller digit from the larger regardless of order (doing 8 − 2 instead of regrouping 2 − 8).",
            "watch_fr": "Soustraire toujours le petit chiffre du grand sans emprunter (faire 8 − 2 au lieu d’emprunter).",
            "fix_en": "Check top vs bottom in each column: 'More on the floor? Go next door and regroup!'",
            "fix_fr": "Vérifie chaque colonne : si le chiffre du haut est plus petit, emprunte à la colonne à gauche."
          },
          {
            "watch_en": "Stopping after step 1 of a two-step problem (reporting Beacon B instead of Beacon C).",
            "watch_fr": "S’arrêter après la première étape d’un problème à deux étapes.",
            "fix_en": "Underline the final question and check whether all numbers sum back to the total.",
            "fix_fr": "Souligne la question finale et vérifie que les parties redonnent le total."
          }
        ],
        "pre_hints_en": [
          "Estimate with rounded numbers before computing so wild mistakes jump out right away.",
          "Take Responsibility: verify every subtraction using inverse addition!"
        ],
        "pre_hints_fr": [
          "Estime avec des nombres arrondis avant de calculer pour repérer les erreurs.",
          "Fais preuve de responsabilité : vérifie chaque soustraction par l’addition inverse !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Split Addition &amp; Inverse Check / Addition décomposée et vérification\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Split Addition &amp; Inverse Check / Addition décomposée et vérification</text><text x=\"74\" y=\"89.0\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#F97316\">4 520 +</text><text x=\"152.7\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">+ 2 000</text><rect x=\"86.0\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#CCFBF1\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"152.7\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">6 520</text><text x=\"286.0\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">+ 300</text><rect x=\"219.3\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"286.0\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">6 820</text><text x=\"419.3\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">+ 60</text><rect x=\"352.7\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#FEF3C7\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"419.3\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">6 880</text><text x=\"270\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">4 520 + 2 360 = 6 880  |  Inverse check: 6 880 − 2 360 = 4 520</text></svg>"
    },
    {
      "id": "M04",
      "week": 4,
      "region": "R1",
      "title_en": "Signal Repeaters & Growing Pulse Waves",
      "title_fr": "Répéteurs de signal et suites croissantes",
      "expectations_taught": [
        "C1.1",
        "C1.3",
        "B2.2"
      ],
      "expectations_practised": [
        "B2.4",
        "B2.2"
      ],
      "processes": [
        "RP",
        "RR",
        "CN"
      ],
      "learning_skill": "Initiative",
      "drone_link": null,
      "badge_code": "B4",
      "badge_en": "Pulse Pattern Scout",
      "badge_fr": "Éclaireur de suites",
      "story_en": "The Coral Bay signal repeaters are broadcasting repeating beacon colours and growing pulse waves! Crack the pattern rules to predict upcoming flashes and catch missing terms before a squall blocks the signal.",
      "story_fr": "Les répéteurs de la baie diffusent des motifs répétés de couleurs et des suites croissantes d’impulsions ! Trouve les règles de régularité pour prédire les prochains signaux et retrouver les termes manquants.",
      "concept_en": "A REPEATING pattern cycles through a fixed core (like Teal, Coral, Sky). A GROWING or SHRINKING pattern changes by a rule from one term to the next (such as 'Start at 4, add 3 each time'). Always state BOTH the starting number AND the change rule!",
      "concept_fr": "Une SUITE À MOTIF RÉPÉTÉ reprend toujours le même noyau (ex. Turquoise, Corail, Bleu ciel). Une SUITE CROISSANTE ou décroissante suit une règle d’un terme à l’autre (ex. « Commencer à 4, ajouter 3 chaque fois »). Indique toujours le nombre de départ ET la règle !",
      "worked_example": {
        "problem_en": "Find Term 6 of the growing wave 4, 7, 10, 13, ... and identify the rule.",
        "problem_fr": "Trouve le 6e terme de la suite croissante 4, 7, 10, 13, ... et écris la règle.",
        "steps_en": [
          "Check the jump between consecutive terms: 4 → 7 (+3), 7 → 10 (+3), 10 → 13 (+3).",
          "State the full rule: Start at 4 and add 3 each time.",
          "Extend to Term 6: Term 4 = 13, Term 5 = 16, Term 6 = 19."
        ],
        "steps_fr": [
          "Observe le bond entre les termes : 4 → 7 (+3), 7 → 10 (+3), 10 → 13 (+3).",
          "Énonce la règle complète : Commencer à 4 et ajouter 3 chaque fois.",
          "Prolonge jusqu’au 6e rang : rang 4 = 13, rang 5 = 16, rang 6 = 19."
        ]
      },
      "diagram_spec": {
        "kind": "pattern_table",
        "mode": "pattern_table",
        "title": "Growing Pulse Signal / Suite croissante du signal",
        "terms": [
          [
            1,
            4
          ],
          [
            2,
            7
          ],
          [
            3,
            10
          ],
          [
            4,
            13
          ]
        ],
        "footer": "Rule / Règle : Start at 4, add 3 (+3) • Commencer à 4, +3"
      },
      "vocab": [
        [
          "growing pattern",
          "suite croissante"
        ],
        [
          "repeating pattern",
          "suite à motif répété"
        ],
        [
          "pattern rule",
          "règle de régularité"
        ],
        [
          "term",
          "terme"
        ]
      ],
      "fact_drop": {
        "focus_en": "Square multiplication facts (3×3 to 10×10) & square division",
        "focus_fr": "Faits carrés (de 3 × 3 à 10 × 10) et divisions carrées associées",
        "strategy_en": "Picture a square tile array with equal rows and columns! For division, ask: what number times itself gives the total?",
        "strategy_fr": "Imagine une grille carrée avec autant de rangées que de colonnes ! Pour diviser, quel nombre × lui-même donne le total ?",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 6 = ?",
            "prompt_fr": "6 × 6 = ?",
            "input_type": "text",
            "answer": "36",
            "answer_fr": "36",
            "accept": [
              "36"
            ],
            "hint1_en": "Think of 5 × 6 = 30, plus one more group of 6.",
            "hint1_fr": "Pense à 5 × 6 = 30, plus un autre groupe de 6.",
            "hint2_en": "30 + 6 = 36.",
            "hint2_fr": "30 + 6 = 36.",
            "solution_en": "6 × 6 = 36.",
            "solution_fr": "6 × 6 = 36."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "8 × 8 = ?",
            "prompt_fr": "8 × 8 = ?",
            "input_type": "text",
            "answer": "64",
            "answer_fr": "64",
            "accept": [
              "64"
            ],
            "hint1_en": "Find 4 × 8 = 32, then double it!",
            "hint1_fr": "Trouve 4 × 8 = 32, puis double le résultat !",
            "hint2_en": "32 + 32 = 64.",
            "hint2_fr": "32 + 32 = 64.",
            "solution_en": "8 × 8 = 64.",
            "solution_fr": "8 × 8 = 64."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "49 ÷ 7 = ?",
            "prompt_fr": "49 ÷ 7 = ?",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Which square fact equals 49?",
            "hint1_fr": "Quel fait carré donne 49 ?",
            "hint2_en": "7 × 7 = 49.",
            "hint2_fr": "7 × 7 = 49.",
            "solution_en": "49 ÷ 7 = 7 because 7 × 7 = 49.",
            "solution_fr": "49 ÷ 7 = 7 car 7 × 7 = 49."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "81 ÷ 9 = ?",
            "prompt_fr": "81 ÷ 9 = ?",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Which number multiplied by itself equals 81?",
            "hint1_fr": "Quel nombre multiplié par lui-même vaut 81 ?",
            "hint2_en": "9 × 9 = 81.",
            "hint2_fr": "9 × 9 = 81.",
            "solution_en": "81 ÷ 9 = 9.",
            "solution_fr": "81 ÷ 9 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "C1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "A repeater flashes in a repeating pattern: Teal, Teal, Coral, Sky, Teal, Teal, Coral, Sky... What colour is the 11th flash?",
          "prompt_fr": "Un répéteur clignote selon le motif répété : Turquoise, Turquoise, Corail, Bleu ciel... Quelle couleur sera le 11e flash ?",
          "input_type": "mc",
          "choices_en": [
            "Teal",
            "Coral",
            "Sky",
            "Gold"
          ],
          "choices_fr": [
            "Turquoise",
            "Corail",
            "Bleu ciel",
            "Or"
          ],
          "answer": "Coral",
          "answer_fr": "Corail",
          "accept": [
            "Coral",
            "Corail",
            "B",
            "b",
            "1"
          ],
          "hint1_en": "Find the repeating core length: 4 flashes per cycle.",
          "hint1_fr": "Trouve la longueur du noyau : 4 flashs par cycle.",
          "hint2_en": "Cycle 1 ends at 4, Cycle 2 ends at 8, then count 9 (Teal), 10 (Teal), 11 (...).",
          "hint2_fr": "Le 2e cycle finit à 8, puis compte 9 (Turquoise), 10 (Turquoise), 11 (...).",
          "solution_en": "4 + 4 + 3 = 11, so the 11th flash matches position 3 of the core: Coral.",
          "solution_fr": "4 + 4 + 3 = 11 : le 11e flash correspond au 3e élément du noyau, soit Corail."
        },
        {
          "id": "Q2",
          "expectation": "C1.3",
          "workspace_type": "dotgrid",
          "prompt_en": "Find the missing term in this growing pattern: 5, 11, 17, ___, 29, 35.",
          "prompt_fr": "Trouve le terme manquant dans cette suite croissante : 5, 11, 17, ___, 29, 35.",
          "input_type": "text",
          "answer": "23",
          "answer_fr": "23",
          "accept": [
            "23"
          ],
          "hint1_en": "Check the difference between 5 and 11, and between 11 and 17.",
          "hint1_fr": "Calcule la différence entre 5 et 11, puis entre 11 et 17.",
          "hint2_en": "The rule adds 6 each time. Compute 17 + 6 and verify + 6 = 29.",
          "hint2_fr": "La règle ajoute 6 chaque fois. Calcule 17 + 6 et vérifie + 6 = 29.",
          "solution_en": "17 + 6 = 23 (and 23 + 6 = 29 ✔).",
          "solution_fr": "17 + 6 = 23 (et 23 + 6 = 29 ✔)."
        },
        {
          "id": "Q3",
          "expectation": "C1.3",
          "workspace_type": "dotgrid",
          "prompt_en": "A pulse wave starts at 4 pulses (Term 1) and grows by 3 each term (4, 7, 10, 13, ...). How many pulses are at Term 7?",
          "prompt_fr": "Un signal commence à 4 impulsions (1er rang) et augmente de 3 chaque fois (4, 7, 10, 13, ...). Combien y en a-t-il au 7e rang ?",
          "input_type": "text",
          "answer": "22",
          "answer_fr": "22",
          "accept": [
            "22"
          ],
          "hint1_en": "List terms 4, 5, 6, 7 carefully by adding 3 each step.",
          "hint1_fr": "Écris les rangs 4, 5, 6 et 7 en ajoutant 3 à chaque étape.",
          "hint2_en": "Term 4 = 13, Term 5 = 16, Term 6 = 19, Term 7 = 19 + 3.",
          "hint2_fr": "Rang 4 = 13, rang 5 = 16, rang 6 = 19, rang 7 = 19 + 3.",
          "solution_en": "Term 5 = 16, Term 6 = 19, Term 7 = 22 pulses.",
          "solution_fr": "Rang 5 = 16, rang 6 = 19, rang 7 = 22 impulsions."
        },
        {
          "id": "Q4",
          "expectation": "C1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "Which pattern rule describes: 90, 82, 74, 66, ... ?",
          "prompt_fr": "Quelle règle décrit la suite : 90, 82, 74, 66, ... ?",
          "input_type": "mc",
          "choices_en": [
            "Start at 90, subtract 8 each time",
            "Start at 90, add 8 each time",
            "Start at 90, subtract 6 each time",
            "Start at 8, add 82 each time"
          ],
          "choices_fr": [
            "Commencer à 90, soustraire 8 chaque fois",
            "Commencer à 90, additionner 8 chaque fois",
            "Commencer à 90, soustraire 6 chaque fois",
            "Commencer à 8, additionner 82 chaque fois"
          ],
          "answer": "Start at 90, subtract 8 each time",
          "answer_fr": "Commencer à 90, soustraire 8 chaque fois",
          "accept": [
            "Start at 90, subtract 8 each time",
            "Commencer à 90, soustraire 8 chaque fois",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "The numbers are shrinking! Find how much decreases from 90 to 82.",
          "hint1_fr": "Les nombres diminuent ! Calcule l’écart entre 90 et 82.",
          "hint2_en": "90 − 8 = 82, 82 − 8 = 74, 74 − 8 = 66.",
          "hint2_fr": "90 − 8 = 82, 82 − 8 = 74, 74 − 8 = 66.",
          "solution_en": "Start at 90 and subtract 8 each time.",
          "solution_fr": "On commence à 90 et on soustrait 8 chaque fois."
        },
        {
          "id": "Q5",
          "expectation": "B2.4",
          "workspace_type": "dotgrid",
          "prompt_en": "Relay Tower 1 recorded 2 460 pulses and Tower 2 recorded 1 875 pulses. How many pulses did both towers record in total?",
          "prompt_fr": "La tour relais 1 a capté 2 460 impulsions et la tour 2 en a capté 1 875. Combien d’impulsions ont-elles captées au total ?",
          "input_type": "text",
          "answer": "4 335",
          "answer_fr": "4 335",
          "accept": [
            "4 335",
            "4335",
            "4,335"
          ],
          "hint1_en": "Estimate first: 2 500 + 1 900 = 4 400.",
          "hint1_fr": "Estime d’abord : 2 500 + 1 900 = 4 400.",
          "hint2_en": "2 460 + 1 000 = 3 460; + 800 = 4 260; + 75 = ?",
          "hint2_fr": "2 460 + 1 000 = 3 460 ; + 800 = 4 260 ; + 75 = ?",
          "solution_en": "2 460 + 1 875 = 4 335 pulses.",
          "solution_fr": "2 460 + 1 875 = 4 335 impulsions."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "C1.3",
        "workspace_type": "dotgrid",
        "prompt_en": "A growing pattern follows the rule: Start at 12, add 7 each time. What is the 5th term?",
        "prompt_fr": "Une suite suit la règle : Commencer à 12, ajouter 7 chaque fois. Quel est le 5e terme ?",
        "input_type": "text",
        "answer": "40",
        "answer_fr": "40",
        "accept": [
          "40"
        ],
        "hint1_en": "Write out terms 1 through 5: 12, 19, ...",
        "hint1_fr": "Écris les termes 1 à 5 : 12, 19, ...",
        "hint2_en": "12, 19, 26, 33, 33 + 7.",
        "hint2_fr": "12, 19, 26, 33, 33 + 7.",
        "solution_en": "Term 1=12, Term 2=19, Term 3=26, Term 4=33, Term 5=40.",
        "solution_fr": "Rang 1=12, rang 2=19, rang 3=26, rang 4=33, rang 5=40."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M03",
        "expectation": "B2.4",
        "workspace_type": "dotgrid",
        "prompt_en": "Revisit M03: A shield starts at 4 200 and drains by 1 650. How much shield power remains?",
        "prompt_fr": "Révision M03 : Un bouclier part à 4 200 et perd 1 650. Combien reste-t-il ?",
        "input_type": "text",
        "answer": "2 550",
        "answer_fr": "2 550",
        "accept": [
          "2 550",
          "2550",
          "2,550"
        ],
        "hint1_en": "Subtract 1 000 first, then 600, then 50.",
        "hint1_fr": "Soustrais d’abord 1 000, puis 600, puis 50.",
        "hint2_en": "4 200 − 1 000 = 3 200; 3 200 − 650 = 2 550.",
        "hint2_fr": "4 200 − 1 000 = 3 200 ; 3 200 − 650 = 2 550.",
        "solution_en": "4 200 − 1 650 = 2 550 (check: 2 550 + 1 650 = 4 200).",
        "solution_fr": "4 200 − 1 650 = 2 550 (vérification : 2 550 + 1 650 = 4 200)."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C1.3",
        "workspace_type": "dotgrid",
        "prompt_en": "Storm Boss Challenge: Kestrel-9 builds growing square beacons: Beacon 1 uses 1 tile (1×1), Beacon 2 uses 4 tiles (2×2), Beacon 3 uses 9 tiles (3×3), Beacon 4 uses 16 tiles (4×4). How many TOTAL tiles are needed to build Beacon 5 AND Beacon 6 together?",
        "prompt_fr": "Défi du Boss : Crécerelle-9 construit des balises carrées croissantes : Balise 1 = 1 tuile (1×1), Balise 2 = 4 tuiles (2×2), Balise 3 = 9 tuiles (3×3), Balise 4 = 16 tuiles (4×4). Combien de tuiles faut-il EN TOUT pour construire la Balise 5 ET la Balise 6 ensemble ?",
        "input_type": "text",
        "answer": "61",
        "answer_fr": "61",
        "accept": [
          "61",
          "61 tiles",
          "61 tuiles"
        ],
        "hint1_en": "Each beacon uses n × n tiles (square facts!).",
        "hint1_fr": "Chaque balise utilise n × n tuiles (faits carrés !).",
        "hint2_en": "Beacon 5 = 5 × 5 = 25 tiles; Beacon 6 = 6 × 6 = 36 tiles. Add them!",
        "hint2_fr": "Balise 5 = 5 × 5 = 25 tuiles ; Balise 6 = 6 × 6 = 36 tuiles. Additionne-les !",
        "solution_en": "25 + 36 = 61 tiles in total.",
        "solution_fr": "25 + 36 = 61 tuiles au total."
      },
      "guide": {
        "explain_en": "In Grade 4, students distinguish repeating patterns (cyclic cores) from growing/shrinking patterns (constant or multiplicative changes). Always require a complete rule that names both the starting number and what changes at each step.",
        "explain_fr": "En 4e année, l’élève distingue les suites à motif répété des suites croissantes ou décroissantes. Exige toujours une règle complète précisant le point de départ ET le changement à chaque rang.",
        "mistakes": [
          {
            "watch_en": "Writing only '+3' as the pattern rule without naming the starting number.",
            "watch_fr": "Écrire seulement « +3 » comme règle sans dire d’où on commence.",
            "fix_en": "Remind them: 1, 4, 7... and 4, 7, 10... both add 3, so we MUST say 'Start at 4, add 3'.",
            "fix_fr": "Rappelle-lui : sans le point de départ, on ne sait pas quelle suite construire !"
          },
          {
            "watch_en": "Adding 1 too many or 1 too few jumps when predicting Term 7.",
            "watch_fr": "Compter un bond de trop ou un bond de moins pour trouver le 7e rang.",
            "fix_en": "Label each term clearly (T1, T2, T3...) in a table or list before counting.",
            "fix_fr": "Numérote chaque terme (1, 2, 3...) dans une liste ou table avant d’additionner."
          }
        ],
        "pre_hints_en": [
          "Always check at least two consecutive gaps (T1→T2 and T2→T3) to confirm the rule.",
          "Show Initiative by drawing the next square beacon on the dot grid for the Boss Challenge!"
        ],
        "pre_hints_fr": [
          "Vérifie toujours au moins deux bonds consécutifs pour confirmer la règle.",
          "Fais preuve d’esprit d’initiative en dessinant les balises carrées sur la grille à points !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Growing Pulse Signal / Suite croissante du signal\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Growing Pulse Signal / Suite croissante du signal</text><rect x=\"34\" y=\"36\" width=\"472\" height=\"86\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><line x1=\"34\" y1=\"78\" x2=\"506\" y2=\"78\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"90\" y=\"62\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0EA5A4\">Term / Rang</text><text x=\"90\" y=\"106\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#F97316\">Value / Valeur</text><line x1=\"146.0\" y1=\"36\" x2=\"146.0\" y2=\"122\" stroke=\"#CBD5E1\"/><text x=\"191.0\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">1</text><text x=\"191.0\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">4</text><line x1=\"236.0\" y1=\"36\" x2=\"236.0\" y2=\"122\" stroke=\"#CBD5E1\"/><text x=\"281.0\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">2</text><text x=\"281.0\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">7</text><line x1=\"326.0\" y1=\"36\" x2=\"326.0\" y2=\"122\" stroke=\"#CBD5E1\"/><text x=\"371.0\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">3</text><text x=\"371.0\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">10</text><line x1=\"416.0\" y1=\"36\" x2=\"416.0\" y2=\"122\" stroke=\"#CBD5E1\"/><text x=\"461.0\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">4</text><text x=\"461.0\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">13</text><text x=\"270\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">Rule / Règle : Start at 4, add 3 (+3) • Commencer à 4, +3</text></svg>"
    },
    {
      "id": "M05",
      "week": 5,
      "region": "R1",
      "title_en": "Relay Tables & Tower Graphs",
      "title_fr": "Tables de valeurs et graphiques des tours",
      "expectations_taught": [
        "C1.2",
        "B2.2"
      ],
      "expectations_practised": [
        "C1.3",
        "B2.2"
      ],
      "processes": [
        "RR",
        "CM",
        "CN"
      ],
      "learning_skill": "Independent Work",
      "drone_link": null,
      "badge_code": "B5",
      "badge_en": "Graph Navigator",
      "badge_fr": "Navigateur de graphiques",
      "story_en": "The Coral Bay engineers track beacon strength using tables of values and tower graphs! Learn how to translate any growing pattern seamlessly between a rule, a table of values, and points on a coordinate graph.",
      "story_fr": "Les ingénieurs de la baie suivent la puissance des balises avec des tables de valeurs et des graphiques ! Apprends à traduire une suite croissante entre sa règle, sa table de valeurs et des points sur un graphique.",
      "concept_en": "A pattern can be shown in 3 ways: (1) Words/Rule, (2) a TABLE OF VALUES pairing each Term (x) with its Value (y), and (3) a GRAPH plotting each pair (x, y). Go ACROSS for Term (x), then UP for Value (y).",
      "concept_fr": "Une suite peut se représenter de 3 façons : (1) une Règle en mots, (2) une TABLE DE VALEURS reliant le Rang (x) à la Valeur (y), et (3) un GRAPHIQUE plaçant chaque couple (x, y). On va à DROITE pour x, puis en HAUT pour y.",
      "worked_example": {
        "problem_en": "Translate the rule 'Value = Term × 3' into a table of values and ordered pairs for Terms 1 to 4.",
        "problem_fr": "Traduis la règle « Valeur = Rang × 3 » en table de valeurs et en couples (x, y) pour les rangs 1 à 4.",
        "steps_en": [
          "Build a 2-row table: Term (x) = 1, 2, 3, 4; Value (y) = 3, 6, 9, 12.",
          "Write each column as an ordered pair (x, y): (1, 3), (2, 6), (3, 9), (4, 12).",
          "Plot each point: move x units right, then y units up — notice the points climb in a straight line!"
        ],
        "steps_fr": [
          "Construis la table : Rang (x) = 1, 2, 3, 4 ; Valeur (y) = 3, 6, 9, 12.",
          "Écris chaque paire comme couple (x, y) : (1, 3), (2, 6), (3, 9), (4, 12).",
          "Place chaque point : x vers la droite, puis y vers le haut — les points forment une ligne droite !"
        ]
      },
      "diagram_spec": {
        "kind": "cartesian_grid",
        "title": "Table to Graph / Table de valeurs → Graphique (× 3)",
        "max_xy": 12,
        "points": [
          {
            "x": 1,
            "y": 3,
            "label": "(1,3)",
            "color": "#F97316"
          },
          {
            "x": 2,
            "y": 6,
            "label": "(2,6)",
            "color": "#F97316"
          },
          {
            "x": 3,
            "y": 9,
            "label": "(3,9)",
            "color": "#F97316"
          },
          {
            "x": 4,
            "y": 12,
            "label": "(4,12)",
            "color": "#F97316"
          }
        ],
        "line_pts": [
          [
            1,
            3
          ],
          [
            2,
            6
          ],
          [
            3,
            9
          ],
          [
            4,
            12
          ]
        ],
        "side_notes": [
          "Term (x) -> Value (y) | Rang -> Valeur",
          "1 -> 3   |   2 -> 6",
          "3 -> 9   |   4 -> 12",
          "Rule / Règle : Value = Term × 3",
          "Each +1 right goes +3 up!"
        ]
      },
      "vocab": [
        [
          "table of values",
          "table de valeurs"
        ],
        [
          "graph",
          "graphique"
        ],
        [
          "horizontal axis (x)",
          "axe horizontal (x)"
        ],
        [
          "vertical axis (y)",
          "axe vertical (y)"
        ]
      ],
      "fact_drop": {
        "focus_en": "3s multiplication & ÷3 division facts",
        "focus_fr": "Faits de multiplication par 3 et division par 3",
        "strategy_en": "To multiply by 3, take double the number plus 1 more group (3 × n = 2 × n + n)! Invert for ÷3.",
        "strategy_fr": "Pour multiplier par 3, fais le double plus 1 autre groupe (3 × n = 2 × n + n) ! Inverse pour ÷3.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "3 × 7 = ?",
            "prompt_fr": "3 × 7 = ?",
            "input_type": "text",
            "answer": "21",
            "answer_fr": "21",
            "accept": [
              "21"
            ],
            "hint1_en": "Double 7 first, then add one more 7.",
            "hint1_fr": "Double d’abord 7, puis ajoute encore 7.",
            "hint2_en": "14 + 7 = 21.",
            "hint2_fr": "14 + 7 = 21.",
            "solution_en": "3 × 7 = 21.",
            "solution_fr": "3 × 7 = 21."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "9 × 3 = ?",
            "prompt_fr": "9 × 3 = ?",
            "input_type": "text",
            "answer": "27",
            "answer_fr": "27",
            "accept": [
              "27"
            ],
            "hint1_en": "Double 9 (= 18) plus 9, OR think 3 × 10 − 3.",
            "hint1_fr": "Double 9 (= 18) plus 9, ou fais 3 × 10 − 3.",
            "hint2_en": "30 − 3 = 27.",
            "hint2_fr": "30 − 3 = 27.",
            "solution_en": "9 × 3 = 27.",
            "solution_fr": "9 × 3 = 27."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "24 ÷ 3 = ?",
            "prompt_fr": "24 ÷ 3 = ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Think of the matching 3s fact: 3 × ? = 24.",
            "hint1_fr": "Pense au fait associé : 3 × ? = 24.",
            "hint2_en": "3 × 8 = 24.",
            "hint2_fr": "3 × 8 = 24.",
            "solution_en": "24 ÷ 3 = 8.",
            "solution_fr": "24 ÷ 3 = 8."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "18 ÷ 3 = ?",
            "prompt_fr": "18 ÷ 3 = ?",
            "input_type": "text",
            "answer": "6",
            "answer_fr": "6",
            "accept": [
              "6"
            ],
            "hint1_en": "Ask: 3 × ? = 18.",
            "hint1_fr": "Demande-toi : 3 × ? = 18.",
            "hint2_en": "Skip-count by 3s: 3, 6, 9, 12, 15, 18.",
            "hint2_fr": "Compte par bonds de 3 : 3, 6, 9, 12, 15, 18.",
            "solution_en": "18 ÷ 3 = 6.",
            "solution_fr": "18 ÷ 3 = 6."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "C1.2",
          "workspace_type": "dotgrid",
          "prompt_en": "A relay tower gains 5 bars per minute: Term 1 → 5, Term 2 → 10, Term 3 → 15. What value belongs with Term 6 in the table?",
          "prompt_fr": "Une tour gagne 5 barres par minute : Rang 1 → 5, Rang 2 → 10, Rang 3 → 15. Quelle valeur va au Rang 6 ?",
          "input_type": "text",
          "answer": "30",
          "answer_fr": "30",
          "accept": [
            "30"
          ],
          "hint1_en": "Notice the rule connects Term to Value by × 5.",
          "hint1_fr": "La règle relie le rang à la valeur par × 5.",
          "hint2_en": "6 × 5 = ?",
          "hint2_fr": "6 × 5 = ?",
          "solution_en": "Term 6 × 5 = 30.",
          "solution_fr": "Rang 6 × 5 = 30."
        },
        {
          "id": "Q2",
          "expectation": "C1.2",
          "workspace_type": "coordgrid",
          "prompt_en": "A table shows (1, 4), (2, 7), (3, 10). Which ordered pair (x, y) should be plotted next for Term 4?",
          "prompt_fr": "Une table montre (1, 4), (2, 7), (3, 10). Quel couple (x, y) faut-il placer au Rang 4 ?",
          "input_type": "mc",
          "choices_en": [
            "(4, 12)",
            "(4, 13)",
            "(13, 4)",
            "(5, 13)"
          ],
          "choices_fr": [
            "(4, 12)",
            "(4, 13)",
            "(13, 4)",
            "(5, 13)"
          ],
          "answer": "(4, 13)",
          "answer_fr": "(4, 13)",
          "accept": [
            "(4, 13)",
            "(4,13)",
            "B",
            "b",
            "1"
          ],
          "hint1_en": "Check how much y grows each step: 4 → 7 → 10.",
          "hint1_fr": "Regarde de combien y augmente : 4 → 7 → 10.",
          "hint2_en": "Add 3 to 10 for y, and put Term 4 as x first: (x, y).",
          "hint2_fr": "Ajoute 3 à 10 pour y, et écris d’abord le rang 4 pour x : (x, y).",
          "solution_en": "For Term 4, y = 10 + 3 = 13, so plot (4, 13).",
          "solution_fr": "Au rang 4, y = 10 + 3 = 13, donc on place (4, 13)."
        },
        {
          "id": "Q3",
          "expectation": "C1.2",
          "workspace_type": "coordgrid",
          "prompt_en": "A pattern graph passes through (1, 5), (2, 8), (3, 11), (4, 14). How much does y increase each time x increases by 1?",
          "prompt_fr": "Un graphique passe par (1, 5), (2, 8), (3, 11), (4, 14). De combien y augmente-t-il chaque fois que x augmente de 1 ?",
          "input_type": "text",
          "answer": "3",
          "answer_fr": "3",
          "accept": [
            "3",
            "+3"
          ],
          "hint1_en": "Subtract two neighbouring y-values: 8 − 5.",
          "hint1_fr": "Soustrais deux valeurs de y voisines : 8 − 5.",
          "hint2_en": "Check: 5 + 3 = 8, 8 + 3 = 11, 11 + 3 = 14.",
          "hint2_fr": "Vérifie : 5 + 3 = 8, 8 + 3 = 11, 11 + 3 = 14.",
          "solution_en": "y increases by 3 each time x increases by 1.",
          "solution_fr": "y augmente de 3 chaque fois que x augmente de 1."
        },
        {
          "id": "Q4",
          "expectation": "C1.2",
          "workspace_type": "dotgrid",
          "prompt_en": "Each Kestrel-9 trip carries 3 beacons, plus 2 already at base: Total = (Trips × 3) + 2. Which table matches 1, 2, 3 trips?",
          "prompt_fr": "Chaque vol porte 3 balises, plus 2 déjà à la base : Total = (Vols × 3) + 2. Quelle table correspond à 1, 2, 3 vols ?",
          "input_type": "mc",
          "choices_en": [
            "1→5, 2→8, 3→11",
            "1→3, 2→6, 3→9",
            "1→5, 2→7, 3→9",
            "1→6, 2→9, 3→12"
          ],
          "choices_fr": [
            "1→5, 2→8, 3→11",
            "1→3, 2→6, 3→9",
            "1→5, 2→7, 3→9",
            "1→6, 2→9, 3→12"
          ],
          "answer": "1→5, 2→8, 3→11",
          "answer_fr": "1→5, 2→8, 3→11",
          "accept": [
            "1→5, 2→8, 3→11",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Plug in 1 trip first: (1 × 3) + 2 = 5.",
          "hint1_fr": "Essaie d’abord 1 vol : (1 × 3) + 2 = 5.",
          "hint2_en": "For 2 trips: (2 × 3) + 2 = 8. For 3 trips: (3 × 3) + 2 = 11.",
          "hint2_fr": "Pour 2 vols : (2 × 3) + 2 = 8. Pour 3 vols : (3 × 3) + 2 = 11.",
          "solution_en": "1→5, 2→8, 3→11 matches (Trips × 3) + 2.",
          "solution_fr": "1→5, 2→8, 3→11 correspond à (Vols × 3) + 2."
        },
        {
          "id": "Q5",
          "expectation": "C1.3",
          "workspace_type": "dotgrid",
          "prompt_en": "Look at this shrinking table: (1, 24), (2, 21), (3, 18), (4, 15). What is y when x = 6?",
          "prompt_fr": "Observe cette table décroissante : (1, 24), (2, 21), (3, 18), (4, 15). Que vaut y quand x = 6 ?",
          "input_type": "text",
          "answer": "9",
          "answer_fr": "9",
          "accept": [
            "9"
          ],
          "hint1_en": "Find how much y decreases each step: 24 − 21 = 3.",
          "hint1_fr": "Trouve la diminution à chaque pas : 24 − 21 = 3.",
          "hint2_en": "At x = 5, y = 15 − 3 = 12. Subtract 3 once more for x = 6.",
          "hint2_fr": "À x = 5, y = 15 − 3 = 12. Soustrais encore 3 pour x = 6.",
          "solution_en": "x=5 → 12, x=6 → 9.",
          "solution_fr": "x=5 → 12, x=6 → 9."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "C1.2",
        "workspace_type": "coordgrid",
        "prompt_en": "A table follows the rule y = x × 4. Write the ordered pair (x, y) when x = 5.",
        "prompt_fr": "Une table suit la règle y = x × 4. Écris le couple (x, y) quand x = 5.",
        "input_type": "text",
        "answer": "(5, 20)",
        "answer_fr": "(5, 20)",
        "accept": [
          "(5, 20)",
          "(5,20)",
          "5, 20",
          "5,20"
        ],
        "hint1_en": "Calculate y = 5 × 4.",
        "hint1_fr": "Calcule y = 5 × 4.",
        "hint2_en": "Write x first and y second inside parentheses: (5, ?).",
        "hint2_fr": "Écris x en premier puis y entre parenthèses : (5, ?).",
        "solution_en": "5 × 4 = 20, so the ordered pair is (5, 20).",
        "solution_fr": "5 × 4 = 20, donc le couple est (5, 20)."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M04",
        "expectation": "C1.1",
        "workspace_type": "dotgrid",
        "prompt_en": "Revisit M04: In the growing pattern 2, 5, 8, 11, ..., how much is added each time?",
        "prompt_fr": "Révision M04 : Dans la suite croissante 2, 5, 8, 11, ..., combien ajoute-t-on chaque fois ?",
        "input_type": "text",
        "answer": "3",
        "answer_fr": "3",
        "accept": [
          "3",
          "+3"
        ],
        "hint1_en": "Find the jump from 2 to 5.",
        "hint1_fr": "Trouve le bond de 2 à 5.",
        "hint2_en": "5 − 2 = 3 (check: 5 + 3 = 8, 8 + 3 = 11).",
        "hint2_fr": "5 − 2 = 3 (vérifie : 5 + 3 = 8, 8 + 3 = 11).",
        "solution_en": "3 is added each time.",
        "solution_fr": "On ajoute 3 chaque fois."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C1.2",
        "workspace_type": "coordgrid",
        "prompt_en": "Storm Boss Challenge: Two drones start recording beacons at Minute 1. Drone A follows: 2, 6, 10, ... (+4 per minute). Drone B follows: 10, 12, 14, ... (+2 per minute). At which Minute will BOTH drones have the exact same number of beacons?",
        "prompt_fr": "Défi du Boss : Deux drones comptent des balises dès la Minute 1. Drone A : 2, 6, 10, ... (+4 par minute). Drone B : 10, 12, 14, ... (+2 par minute). À quelle Minute les DEUX drones auront-ils exactement le même nombre de balises ?",
        "input_type": "text",
        "answer": "5",
        "answer_fr": "5",
        "accept": [
          "5",
          "Minute 5",
          "minute 5",
          "5 minutes",
          "rang 5"
        ],
        "hint1_en": "Build a two-column table for Minutes 1, 2, 3, 4, 5 showing both A and B.",
        "hint1_fr": "Construis une table pour les Minutes 1, 2, 3, 4, 5 avec A et B.",
        "hint2_en": "Min 3: A=10, B=14. Min 4: A=14, B=16. Try Minute 5!",
        "hint2_fr": "Min 3 : A=10, B=14. Min 4 : A=14, B=16. Essaie Minute 5 !",
        "solution_en": "At Minute 5, Drone A = 18 and Drone B = 18!",
        "solution_fr": "À la Minute 5, Drone A = 18 et Drone B = 18 !"
      },
      "guide": {
        "explain_en": "Connecting tables of values directly to points (x, y) prepares students for coordinate planes and linear relationships. Always emphasize that Term (x) goes along the horizontal axis and Value (y) goes up the vertical axis.",
        "explain_fr": "Relier la table de valeurs aux couples (x, y) prépare l’élève au plan cartésien. Rappelle-lui que le Rang (x) se lit horizontalement et la Valeur (y) verticalement.",
        "mistakes": [
          {
            "watch_en": "Swapping x and y when plotting ordered pairs (plotting (1, 3) at (3, 1)).",
            "watch_fr": "Inverser x et y en plaçant un couple (placer (1, 3) en (3, 1)).",
            "fix_en": "Use the memory phrase: 'Walk along the runway (x), then fly UP (y)!'",
            "fix_fr": "Astuce : « Roule d’abord sur la piste (x), puis décolle vers le haut (y) ! »"
          },
          {
            "watch_en": "Confusing the change (+3) with the full rule when there is a starting offset like (Trips × 3) + 2.",
            "watch_fr": "Oublier la valeur de départ dans une règle comme (Vols × 3) + 2.",
            "fix_en": "Always test Term 1 in the table before trusting a shortcut.",
            "fix_fr": "Teste toujours le Rang 1 dans ta table avant de valider la règle."
          }
        ],
        "pre_hints_en": [
          "Use the worked example table to guide your own table of values step by step (Independent Work).",
          "Double-check that your ordered pairs always put Term (x) before Value (y)."
        ],
        "pre_hints_fr": [
          "Appuie-toi sur la table de l’exemple guidé pour bâtir ta propre table de valeurs en autonomie.",
          "Vérifie toujours que le Rang (x) vient avant la Valeur (y) dans chaque couple (x, y)."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 172\" width=\"100%\" role=\"img\" aria-label=\"Table to Graph / Table de valeurs → Graphique (× 3)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"170\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Table to Graph / Table de valeurs → Graphique (× 3)</text><line x1=\"64.0\" y1=\"32\" x2=\"64.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"152.0\" x2=\"184\" y2=\"152.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"64.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><text x=\"57\" y=\"155.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><line x1=\"74.0\" y1=\"32\" x2=\"74.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"142.0\" x2=\"184\" y2=\"142.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"74.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><text x=\"57\" y=\"145.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><line x1=\"84.0\" y1=\"32\" x2=\"84.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"132.0\" x2=\"184\" y2=\"132.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"84.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><text x=\"57\" y=\"135.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><line x1=\"94.0\" y1=\"32\" x2=\"94.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"122.0\" x2=\"184\" y2=\"122.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"94.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><text x=\"57\" y=\"125.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><line x1=\"104.0\" y1=\"32\" x2=\"104.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"112.0\" x2=\"184\" y2=\"112.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"104.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><text x=\"57\" y=\"115.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><line x1=\"114.0\" y1=\"32\" x2=\"114.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"102.0\" x2=\"184\" y2=\"102.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"114.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><text x=\"57\" y=\"105.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><line x1=\"124.0\" y1=\"32\" x2=\"124.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"92.0\" x2=\"184\" y2=\"92.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"124.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><text x=\"57\" y=\"95.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><line x1=\"134.0\" y1=\"32\" x2=\"134.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"82.0\" x2=\"184\" y2=\"82.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"144.0\" y1=\"32\" x2=\"144.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"72.0\" x2=\"184\" y2=\"72.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"154.0\" y1=\"32\" x2=\"154.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"62.0\" x2=\"184\" y2=\"62.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"154.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">9</text><text x=\"57\" y=\"65.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">9</text><line x1=\"164.0\" y1=\"32\" x2=\"164.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"52.0\" x2=\"184\" y2=\"52.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"174.0\" y1=\"32\" x2=\"174.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"42.0\" x2=\"184\" y2=\"42.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"184.0\" y1=\"32\" x2=\"184.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"32.0\" x2=\"184\" y2=\"32.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"184.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">12</text><text x=\"57\" y=\"35.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">12</text><line x1=\"64\" y1=\"152\" x2=\"190\" y2=\"152\" stroke=\"#0D2238\" stroke-width=\"2\"/><line x1=\"64\" y1=\"152\" x2=\"64\" y2=\"26\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"194\" y=\"156\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">x</text><text x=\"61\" y=\"22\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">y</text><polyline points=\"74.0,122.0 84.0,92.0 94.0,62.0 104.0,32.0\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"2.2\"/><circle cx=\"74.0\" cy=\"122.0\" r=\"4.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"80.0\" y=\"118.0\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">(1,3)</text><circle cx=\"84.0\" cy=\"92.0\" r=\"4.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"90.0\" y=\"88.0\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">(2,6)</text><circle cx=\"94.0\" cy=\"62.0\" r=\"4.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"100.0\" y=\"58.0\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">(3,9)</text><circle cx=\"104.0\" cy=\"32.0\" r=\"4.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"110.0\" y=\"28.0\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">(4,12)</text><rect x=\"235\" y=\"34\" width=\"286\" height=\"122\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/><text x=\"247\" y=\"54\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Term (x) -&gt; Value (y) | Rang -&gt; Valeur</text><text x=\"247\" y=\"76\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1 -&gt; 3   |   2 -&gt; 6</text><text x=\"247\" y=\"98\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">3 -&gt; 9   |   4 -&gt; 12</text><text x=\"247\" y=\"120\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Rule / Règle : Value = Term × 3</text><text x=\"247\" y=\"142\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Each +1 right goes +3 up!</text></svg>"
    },
    {
      "id": "M06",
      "week": 6,
      "region": "R1",
      "title_en": "Drone Boot-Up: Sequential & Concurrent Flight",
      "title_fr": "Démarrage du drone : Vol séquentiel et simultané",
      "expectations_taught": [
        "C3.1",
        "E1.2",
        "B2.2"
      ],
      "expectations_practised": [
        "C1.2",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RR",
        "ST"
      ],
      "learning_skill": "Initiative",
      "drone_link": "DL01",
      "badge_code": "B6",
      "badge_en": "Drone Cadet",
      "badge_fr": "Cadet du drone",
      "story_en": "Time to boot up Kestrel-9 in the Drone Lab (DL01)! Plot first-quadrant coordinates (x, y) across Coral Drop Bay, write sequential step-by-step flight code, and trigger concurrent Move + Scan events to gather beacon telemetry while flying!",
      "story_fr": "C’est l’heure de démarrer Crécerelle-9 dans le Labo Drone (DL01) ! Place des coordonnées (x, y) dans le premier quadrant, écris du code séquentiel étape par étape et active des événements simultanés Mouvement + Balayage pendant le vol !",
      "concept_en": "In the FIRST QUADRANT coordinate plane, (x, y) means start at (0, 0), move x units RIGHT, then y units UP. SEQUENTIAL code executes blocks one after another in order. CONCURRENT events run two actions at the exact same time (like moving right AND scanning).",
      "concept_fr": "Dans le PREMIER QUADRANT du plan cartésien, (x, y) veut dire partir de (0, 0), aller x unités à DROITE, puis y unités vers le HAUT. Les événements SÉQUENTIELS s’exécutent un après l’autre ; les événements SIMULTANÉS font deux actions en même temps (ex. avancer ET balayer).",
      "worked_example": {
        "problem_en": "Fly Kestrel-9 sequentially from (1, 1) to (4, 3) around storm reefs at (2, 1), (3, 2), and (4, 2).",
        "problem_fr": "Pilote Crécerelle-9 de (1, 1) à (4, 3) en contournant les récifs en (2, 1), (3, 2) et (4, 2).",
        "steps_en": [
          "Check (1, 1): 1 right, 1 up. Reef (2, 1) blocks going right first!",
          "Go UP twice first: (1, 1) → (1, 2) → (1, 3).",
          "Go RIGHT three times: (1, 3) → (2, 3) → (3, 3) → (4, 3). Safe arrival!"
        ],
        "steps_fr": [
          "Observe (1, 1) : 1 à droite, 1 en haut. Le récif (2, 1) bloque la droite !",
          "Monte d’abord 2 fois : (1, 1) → (1, 2) → (1, 3).",
          "Va ensuite 3 fois à droite : (1, 3) → (2, 3) → (3, 3) → (4, 3). Arrivée réussie !"
        ]
      },
      "diagram_spec": {
        "kind": "cartesian_grid",
        "title": "Kestrel-9 Flight Path / Trajet de Crécerelle-9 : (1, 1) → (4, 3)",
        "max_xy": 7,
        "points": [
          {
            "x": 1,
            "y": 1,
            "label": "Start (1,1)",
            "color": "#0EA5A4"
          },
          {
            "x": 1,
            "y": 3,
            "label": "(1,3)",
            "color": "#0284C7"
          },
          {
            "x": 4,
            "y": 3,
            "label": "Drop (4,3)",
            "color": "#F97316"
          }
        ],
        "arrows": [
          {
            "x1": 1,
            "y1": 1,
            "x2": 1,
            "y2": 3,
            "color": "#0284C7"
          },
          {
            "x1": 1,
            "y1": 3,
            "x2": 4,
            "y2": 3,
            "color": "#0284C7"
          }
        ],
        "side_notes": [
          "x = right (droite), y = up (haut)",
          "Sequential / Séquentiel :",
          "1) UP × 2 / HAUT × 2 → (1, 3)",
          "2) RIGHT × 3 / DROITE × 3 → (4, 3)",
          "Concurrent: Move + Scan together!"
        ]
      },
      "vocab": [
        [
          "coordinates (x, y)",
          "coordonnées (x, y)"
        ],
        [
          "first quadrant",
          "premier quadrant"
        ],
        [
          "sequential events",
          "événements séquentiels"
        ],
        [
          "concurrent events",
          "événements simultanés"
        ]
      ],
      "fact_drop": {
        "focus_en": "6s (double-3s) multiplication & ÷6 division facts",
        "focus_fr": "Faits de multiplication par 6 (double des ×3) et division par 6",
        "strategy_en": "To multiply by 6, compute ×3 then double it (or do 5 × n + n)! Use fact families for ÷6.",
        "strategy_fr": "Pour multiplier par 6, calcule ×3 puis double (ou 5 × n + n) ! Utilise les familles de faits pour ÷6.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 4 = ?",
            "prompt_fr": "6 × 4 = ?",
            "input_type": "text",
            "answer": "24",
            "answer_fr": "24",
            "accept": [
              "24"
            ],
            "hint1_en": "Double 3 × 4 = 12!",
            "hint1_fr": "Double 3 × 4 = 12 !",
            "hint2_en": "12 + 12 = 24.",
            "hint2_fr": "12 + 12 = 24.",
            "solution_en": "6 × 4 = 24.",
            "solution_fr": "6 × 4 = 24."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 7 = ?",
            "prompt_fr": "6 × 7 = ?",
            "input_type": "text",
            "answer": "42",
            "answer_fr": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "Find 3 × 7 = 21, then double it!",
            "hint1_fr": "Trouve 3 × 7 = 21, puis double !",
            "hint2_en": "Double 21 is 42 (or 5×7 + 7 = 35 + 7).",
            "hint2_fr": "Le double de 21 est 42 (ou 35 + 7).",
            "solution_en": "6 × 7 = 42.",
            "solution_fr": "6 × 7 = 42."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "48 ÷ 6 = ?",
            "prompt_fr": "48 ÷ 6 = ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Ask: 6 × ? = 48.",
            "hint1_fr": "Demande-toi : 6 × ? = 48.",
            "hint2_en": "Think 6 × 8 = 48 (double 3×8 = 24).",
            "hint2_fr": "Pense 6 × 8 = 48 (double de 3×8 = 24).",
            "solution_en": "48 ÷ 6 = 8.",
            "solution_fr": "48 ÷ 6 = 8."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "54 ÷ 6 = ?",
            "prompt_fr": "54 ÷ 6 = ?",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Think: 6 × 10 = 60, one group of 6 less is 54!",
            "hint1_fr": "Pense : 6 × 10 = 60, un groupe de 6 en moins donne 54 !",
            "hint2_en": "6 × 9 = 54.",
            "hint2_fr": "6 × 9 = 54.",
            "solution_en": "54 ÷ 6 = 9.",
            "solution_fr": "54 ÷ 6 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "E1.2",
          "workspace_type": "coordgrid",
          "prompt_en": "Kestrel-9 starts at (2, 1), flies 3 units RIGHT and 4 units UP. What are its new coordinates (x, y)?",
          "prompt_fr": "Crécerelle-9 part de (2, 1), vole 3 unités à DROITE et 4 unités vers le HAUT. Quelles sont ses nouvelles coordonnées (x, y) ?",
          "input_type": "text",
          "answer": "(5, 5)",
          "answer_fr": "(5, 5)",
          "accept": [
            "(5, 5)",
            "(5,5)",
            "5, 5",
            "5,5"
          ],
          "hint1_en": "RIGHT adds to x; UP adds to y.",
          "hint1_fr": "DROITE s’ajoute à x ; HAUT s’ajoute à y.",
          "hint2_en": "x = 2 + 3, y = 1 + 4.",
          "hint2_fr": "x = 2 + 3, y = 1 + 4.",
          "solution_en": "(2 + 3, 1 + 4) = (5, 5).",
          "solution_fr": "(2 + 3, 1 + 4) = (5, 5)."
        },
        {
          "id": "Q2",
          "expectation": "E1.2",
          "workspace_type": "coordgrid",
          "prompt_en": "Starting from (0, 0), how do you plot point (6, 2) on the first-quadrant coordinate plane?",
          "prompt_fr": "En partant de (0, 0), comment places-tu le point (6, 2) dans le premier quadrant du plan cartésien ?",
          "input_type": "mc",
          "choices_en": [
            "6 units right, 2 units up",
            "2 units right, 6 units up",
            "6 units up, 2 units left",
            "6 units down, 2 units right"
          ],
          "choices_fr": [
            "6 unités à droite, 2 unités vers le haut",
            "2 unités à droite, 6 unités vers le haut",
            "6 unités vers le haut, 2 unités à gauche",
            "6 unités vers le bas, 2 unités à droite"
          ],
          "answer": "6 units right, 2 units up",
          "answer_fr": "6 unités à droite, 2 unités vers le haut",
          "accept": [
            "6 units right, 2 units up",
            "6 unités à droite, 2 unités vers le haut",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "The first number (6) is x (horizontal); the second number (2) is y (vertical).",
          "hint1_fr": "Le premier nombre (6) est x (horizontal) ; le deuxième (2) est y (vertical).",
          "hint2_en": "Go along x first (right 6), then up y (up 2).",
          "hint2_fr": "Avance d’abord sur x (6 à droite), puis monte sur y (2 en haut).",
          "solution_en": "(6, 2) means 6 units right, then 2 units up.",
          "solution_fr": "(6, 2) signifie 6 unités à droite, puis 2 unités vers le haut."
        },
        {
          "id": "Q3",
          "expectation": "C3.1",
          "workspace_type": "coordgrid",
          "prompt_en": "Kestrel-9 runs this sequential code from (1, 1): UP, UP, RIGHT, RIGHT, RIGHT, DOWN. Where does it land?",
          "prompt_fr": "Crécerelle-9 exécute ce code séquentiel depuis (1, 1) : HAUT, HAUT, DROITE, DROITE, DROITE, BAS. Où arrive-t-il ?",
          "input_type": "text",
          "answer": "(4, 2)",
          "answer_fr": "(4, 2)",
          "accept": [
            "(4, 2)",
            "(4,2)",
            "4, 2",
            "4,2"
          ],
          "hint1_en": "Track x and y after each move: UP×2 takes (1, 1) to (1, 3).",
          "hint1_fr": "Suis x et y à chaque bloc : HAUT×2 mène de (1, 1) à (1, 3).",
          "hint2_en": "RIGHT×3 moves (1, 3) to (4, 3), then DOWN moves 1 unit down on y.",
          "hint2_fr": "DROITE×3 mène de (1, 3) à (4, 3), puis BAS descend de 1 sur y.",
          "solution_en": "(1, 1) → (1, 3) → (4, 3) → (4, 2).",
          "solution_fr": "(1, 1) → (1, 3) → (4, 3) → (4, 2)."
        },
        {
          "id": "Q4",
          "expectation": "C3.1",
          "workspace_type": "coordgrid",
          "prompt_en": "Which drone instruction is a CONCURRENT event?",
          "prompt_fr": "Quelle instruction du drone est un événement SIMULTANÉ ?",
          "input_type": "mc",
          "choices_en": [
            "MOVE_RIGHT + SCAN at the same time",
            "Go UP, wait, then go RIGHT",
            "Go LEFT 3 squares, then land",
            "Power off after landing"
          ],
          "choices_fr": [
            "DROITE + BALAYAGE en même temps",
            "Monter, attendre, puis aller à droite",
            "Aller 3 cases à gauche, puis atterrir",
            "Éteindre le drone après l’atterrissage"
          ],
          "answer": "MOVE_RIGHT + SCAN at the same time",
          "answer_fr": "DROITE + BALAYAGE en même temps",
          "accept": [
            "MOVE_RIGHT + SCAN at the same time",
            "DROITE + BALAYAGE en même temps",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Concurrent means two actions happening together simultaneously.",
          "hint1_fr": "Simultané veut dire deux actions qui se passent en même temps.",
          "hint2_en": "Look for the block that combines moving and scanning at once!",
          "hint2_fr": "Cherche le bloc qui combine déplacement et balayage en même temps !",
          "solution_en": "MOVE_RIGHT + SCAN executes two actions simultaneously (concurrently).",
          "solution_fr": "DROITE + BALAYAGE exécute deux actions en même temps (simultanément)."
        },
        {
          "id": "Q5",
          "expectation": "C1.2",
          "workspace_type": "coordgrid",
          "prompt_en": "Starting from (0, 0), every step adds 1 to x and 2 to y: Step 1 → (1, 2), Step 2 → (2, 4), Step 3 → (3, 6). What are Kestrel-9's coordinates at Step 5?",
          "prompt_fr": "Depuis (0, 0), chaque étape ajoute 1 à x et 2 à y : Étape 1 → (1, 2), Étape 2 → (2, 4), Étape 3 → (3, 6). Où est-il à l’Étape 5 ?",
          "input_type": "text",
          "answer": "(5, 10)",
          "answer_fr": "(5, 10)",
          "accept": [
            "(5, 10)",
            "(5,10)",
            "5, 10",
            "5,10"
          ],
          "hint1_en": "Notice y is always double x (y = 2 × x).",
          "hint1_fr": "Remarque que y vaut toujours le double de x (y = 2 × x).",
          "hint2_en": "At Step 5, x = 5 and y = 5 × 2.",
          "hint2_fr": "À l’Étape 5, x = 5 et y = 5 × 2.",
          "solution_en": "At Step 5, Kestrel-9 reaches (5, 10).",
          "solution_fr": "À l’Étape 5, Crécerelle-9 atteint (5, 10)."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "E1.2",
        "workspace_type": "coordgrid",
        "prompt_en": "From (4, 5), Kestrel-9 translates 2 units LEFT and 3 units DOWN. Write its new coordinates (x, y).",
        "prompt_fr": "Depuis (4, 5), Crécerelle-9 glisse de 2 unités à GAUCHE et 3 unités vers le BAS. Écris ses nouvelles coordonnées (x, y).",
        "input_type": "text",
        "answer": "(2, 2)",
        "answer_fr": "(2, 2)",
        "accept": [
          "(2, 2)",
          "(2,2)",
          "2, 2",
          "2,2"
        ],
        "hint1_en": "LEFT subtracts from x; DOWN subtracts from y.",
        "hint1_fr": "GAUCHE se soustrait de x ; BAS se soustrait de y.",
        "hint2_en": "x = 4 − 2, y = 5 − 3.",
        "hint2_fr": "x = 4 − 2, y = 5 − 3.",
        "solution_en": "(4 − 2, 5 − 3) = (2, 2).",
        "solution_fr": "(4 − 2, 5 − 3) = (2, 2)."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M05",
        "expectation": "C1.2",
        "workspace_type": "dotgrid",
        "prompt_en": "Revisit M05: In a table of values where Value = Term × 6, what is the Value at Term 4?",
        "prompt_fr": "Révision M05 : Dans une table où Valeur = Rang × 6, quelle est la Valeur au Rang 4 ?",
        "input_type": "text",
        "answer": "24",
        "answer_fr": "24",
        "accept": [
          "24"
        ],
        "hint1_en": "Substitute Term = 4 into Term × 6.",
        "hint1_fr": "Remplace Rang par 4 dans Rang × 6.",
        "hint2_en": "4 × 6 = ?",
        "hint2_fr": "4 × 6 = ?",
        "solution_en": "4 × 6 = 24.",
        "solution_fr": "4 × 6 = 24."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C3.1",
        "workspace_type": "coordgrid",
        "prompt_en": "Storm Boss Challenge (DL02 Preview!): Kestrel-9 starts at (0, 2) to scan beacons at (2, 2) and (5, 4). It runs: RIGHT, MOVE_RIGHT_SCAN, UP, UP, MOVE_RIGHT_SCAN, RIGHT, RIGHT. Oops! At which WRONG coordinates (x, y) did the second scan actually trigger?",
        "prompt_fr": "Défi du Boss (Aperçu DL02 !) : Crécerelle-9 part de (0, 2) pour balayer (2, 2) et (5, 4). Il exécute : DROITE, DROITE+BALAYAGE, HAUT, HAUT, DROITE+BALAYAGE, DROITE, DROITE. Oups ! À quelles MAUVAISES coordonnées (x, y) le deuxième balayage s’est-il déclenché ?",
        "input_type": "text",
        "answer": "(3, 4)",
        "answer_fr": "(3, 4)",
        "accept": [
          "(3, 4)",
          "(3,4)",
          "3, 4",
          "3,4"
        ],
        "hint1_en": "Step through one block at a time from (0, 2) like 'Test 1 Move' in the Drone Lab!",
        "hint1_fr": "Avance bloc par bloc depuis (0, 2) comme « Tester 1 mouvement » dans le Labo Drone !",
        "hint2_en": "RIGHT → (1,2); MOVE_RIGHT_SCAN → (2,2) [Scan 1]; UP, UP → (2,4); next MOVE_RIGHT_SCAN lands on...",
        "hint2_fr": "DROITE → (1,2) ; DROITE+BALAYAGE → (2,2) [Balayage 1] ; HAUT, HAUT → (2,4) ; le prochain DROITE+BALAYAGE arrive en...",
        "solution_en": "The second MOVE_RIGHT_SCAN moved from (2, 4) to (3, 4) and scanned at (3, 4) too early!",
        "solution_fr": "Le 2e DROITE+BALAYAGE a avancé de (2, 4) à (3, 4) et balayé en (3, 4) trop tôt !"
      },
      "guide": {
        "explain_en": "Mission M06 links directly to Drone Lab DL01 (and previews DL02). Encourage students to trace code one move at a time on paper or with 'Test 1 Move' before running the full flight — this builds systematic debugging habits early.",
        "explain_fr": "La mission M06 est liée au Labo Drone DL01 (et prépare DL02). Encourage l’élève à suivre le code case par case avant de lancer le vol complet pour développer le réflexe de débogage.",
        "mistakes": [
          {
            "watch_en": "Counting the starting square (1, 1) as 'Step 1' instead of counting hops between grid lines.",
            "watch_fr": "Compter la case de départ (1, 1) comme le premier pas au lieu de compter les déplacements.",
            "fix_en": "Draw arrows from intersection to intersection: 1 arrow = 1 move.",
            "fix_fr": "Trace des flèches d’un point à l’autre : 1 flèche = 1 déplacement."
          },
          {
            "watch_en": "Putting MOVE_RIGHT_SCAN before moving into position (scanning too early!).",
            "watch_fr": "Placer DROITE+BALAYAGE trop tôt dans la séquence.",
            "fix_en": "Remember MOVE_RIGHT_SCAN moves 1 right FIRST/WITH the scan — use it on the final step onto the beacon.",
            "fix_fr": "Rappelle-toi que DROITE+BALAYAGE déplace d’une case à droite en balayant : utilise-le sur le dernier pas vers la balise."
          }
        ],
        "pre_hints_en": [
          "Open Drone Lab DL01 right after reading the worked example to test your route live!",
          "Take Initiative: experiment with 'Test 1 Move' whenever a route behaves unexpectedly."
        ],
        "pre_hints_fr": [
          "Ouvre le Labo Drone DL01 après l’exemple guidé pour tester ton trajet en direct !",
          "Fais preuve d’initiative : utilise « Tester 1 mouvement » pour déboguer chaque étape."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 172\" width=\"100%\" role=\"img\" aria-label=\"Kestrel-9 Flight Path / Trajet de Crécerelle-9 : (1, 1) → (4, 3)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"170\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Kestrel-9 Flight Path / Trajet de Crécerelle-9 : (1, 1) → (4, 3)</text><line x1=\"64.0\" y1=\"32\" x2=\"64.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"152.0\" x2=\"184\" y2=\"152.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"64.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><text x=\"57\" y=\"155.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><line x1=\"81.1\" y1=\"32\" x2=\"81.1\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"134.9\" x2=\"184\" y2=\"134.9\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"81.1\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><text x=\"57\" y=\"137.9\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><line x1=\"98.3\" y1=\"32\" x2=\"98.3\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"117.7\" x2=\"184\" y2=\"117.7\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"98.3\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><text x=\"57\" y=\"120.7\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><line x1=\"115.4\" y1=\"32\" x2=\"115.4\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"100.6\" x2=\"184\" y2=\"100.6\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"115.4\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><text x=\"57\" y=\"103.6\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><line x1=\"132.6\" y1=\"32\" x2=\"132.6\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"83.4\" x2=\"184\" y2=\"83.4\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"132.6\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><text x=\"57\" y=\"86.4\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><line x1=\"149.7\" y1=\"32\" x2=\"149.7\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"66.3\" x2=\"184\" y2=\"66.3\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"149.7\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><text x=\"57\" y=\"69.3\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><line x1=\"166.9\" y1=\"32\" x2=\"166.9\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"49.1\" x2=\"184\" y2=\"49.1\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"166.9\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><text x=\"57\" y=\"52.1\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><line x1=\"184.0\" y1=\"32\" x2=\"184.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"32.0\" x2=\"184\" y2=\"32.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"184.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">7</text><text x=\"57\" y=\"35.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">7</text><line x1=\"64\" y1=\"152\" x2=\"190\" y2=\"152\" stroke=\"#0D2238\" stroke-width=\"2\"/><line x1=\"64\" y1=\"152\" x2=\"64\" y2=\"26\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"194\" y=\"156\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">x</text><text x=\"61\" y=\"22\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">y</text><line x1=\"81.1\" y1=\"134.9\" x2=\"81.1\" y2=\"100.6\" stroke=\"#0284C7\" stroke-width=\"2.2\" stroke-dasharray=\"4 2\"/><line x1=\"81.1\" y1=\"100.6\" x2=\"132.6\" y2=\"100.6\" stroke=\"#0284C7\" stroke-width=\"2.2\" stroke-dasharray=\"4 2\"/><circle cx=\"81.1\" cy=\"134.9\" r=\"4.5\" fill=\"#0EA5A4\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"87.1\" y=\"130.9\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">Start (1,1)</text><circle cx=\"81.1\" cy=\"100.6\" r=\"4.5\" fill=\"#0284C7\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"87.1\" y=\"96.6\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">(1,3)</text><circle cx=\"132.6\" cy=\"100.6\" r=\"4.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"138.6\" y=\"96.6\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">Drop (4,3)</text><rect x=\"235\" y=\"34\" width=\"286\" height=\"122\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/><text x=\"247\" y=\"54\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">x = right (droite), y = up (haut)</text><text x=\"247\" y=\"76\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Sequential / Séquentiel :</text><text x=\"247\" y=\"98\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1) UP × 2 / HAUT × 2 → (1, 3)</text><text x=\"247\" y=\"120\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">2) RIGHT × 3 / DROITE × 3 → (4, 3)</text><text x=\"247\" y=\"142\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Concurrent: Move + Scan together!</text></svg>"
    },
    {
      "id": "M07",
      "week": 7,
      "region": "R1",
      "title_en": "Fortress Blueprints: Rectangles & Angle Scanners",
      "title_fr": "Plans de la forteresse : Rectangles et angles",
      "expectations_taught": [
        "E1.1",
        "E2.4",
        "B2.2"
      ],
      "expectations_practised": [
        "E1.2",
        "B2.2"
      ],
      "processes": [
        "CM",
        "RP",
        "RR"
      ],
      "learning_skill": "Organization",
      "drone_link": null,
      "badge_code": "B7",
      "badge_en": "Blueprint Architect",
      "badge_fr": "Architecte de plans",
      "story_en": "Before Kestrel-9 can build Coral Bay's storm shelter, you must inspect the fortress blueprints! Verify rectangle properties — right angles, parallel and perpendicular sides, lines of symmetry — and calibrate the angle scanner for acute, right, obtuse, and straight angles.",
      "story_fr": "Avant que Crécerelle-9 construise l’abri anti-tempête de la baie, inspecte les plans de la forteresse ! Vérifie les propriétés des rectangles — angles droits, côtés parallèles et perpendiculaires, axes de symétrie — et classe les angles aigus, droits, obtus et plats.",
      "concept_en": "A RECTANGLE has 4 right angles (square corners), opposite sides equal and PARALLEL (never meet), adjacent sides PERPENDICULAR (meet at a right angle), and 2 lines of symmetry (4 if it is a square). Angles compare to a right angle (90°): ACUTE < right, OBTUSE is between right and straight, STRAIGHT = half-turn (180°).",
      "concept_fr": "Un RECTANGLE possède 4 angles droits, des côtés opposés égaux et PARALLÈLES, des côtés adjacents PERPENDICULAIRES et 2 axes de symétrie (4 pour un carré). On compare les angles à l’angle droit : AIGU < droit ; OBTUS entre droit et plat ; PLAT = demi-tour (180°).",
      "worked_example": {
        "problem_en": "Check a rectangular blueprint corner and classify an angle smaller than a card corner and a half-turn.",
        "problem_fr": "Vérifie le coin d’un plan rectangulaire et classe un angle plus petit qu’un coin de carte et un demi-tour.",
        "steps_en": [
          "Use the corner of an index card as a right-angle checker: all 4 rectangle corners match it (right angles!).",
          "An angle that closes tighter than the card corner is an ACUTE angle; wider (but not flat) is OBTUSE.",
          "Two rays forming a flat straight line make a STRAIGHT angle (two right angles = 180°)."
        ],
        "steps_fr": [
          "Utilise le coin d’une fiche comme gabarit d’angle droit : les 4 coins du rectangle sont des angles droits !",
          "Un angle plus fermé que le coin de la fiche est AIGU ; plus ouvert (sans être plat) est OBTUS.",
          "Une ligne droite formant un demi-tour est un ANGLE PLAT (deux angles droits = 180°)."
        ]
      },
      "diagram_spec": {
        "kind": "geometry_angles",
        "title": "Rectangle Properties & Angle Types / Rectangles et types d’angles"
      },
      "vocab": [
        [
          "right / acute / obtuse / straight angle",
          "angle droit / aigu / obtus / plat"
        ],
        [
          "parallel sides",
          "côtés parallèles"
        ],
        [
          "perpendicular sides",
          "côtés perpendiculaires"
        ],
        [
          "line of symmetry",
          "axe de symétrie"
        ]
      ],
      "fact_drop": {
        "focus_en": "9s (10× − 1× & digit-sum) multiplication & ÷9 division facts",
        "focus_fr": "Faits de multiplication par 9 (10× − 1× et somme des chiffres = 9) et division par 9",
        "strategy_en": "For 9 × n, find 10 × n and subtract n! Notice the digits of 9 × n (1–9) always add up to 9.",
        "strategy_fr": "Pour 9 × n, calcule 10 × n puis soustrais n ! Les chiffres du produit (pour 1 à 9) donnent toujours 9.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "9 × 4 = ?",
            "prompt_fr": "9 × 4 = ?",
            "input_type": "text",
            "answer": "36",
            "answer_fr": "36",
            "accept": [
              "36"
            ],
            "hint1_en": "Compute 10 × 4 − 4.",
            "hint1_fr": "Calcule 10 × 4 − 4.",
            "hint2_en": "40 − 4 = 36 (check digit sum: 3 + 6 = 9 ✔).",
            "hint2_fr": "40 − 4 = 36 (somme des chiffres : 3 + 6 = 9 ✔).",
            "solution_en": "9 × 4 = 36.",
            "solution_fr": "9 × 4 = 36."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × 9 = ?",
            "prompt_fr": "7 × 9 = ?",
            "input_type": "text",
            "answer": "63",
            "answer_fr": "63",
            "accept": [
              "63"
            ],
            "hint1_en": "Compute 7 × 10 − 7.",
            "hint1_fr": "Calcule 7 × 10 − 7.",
            "hint2_en": "70 − 7 = 63 (and 6 + 3 = 9 ✔).",
            "hint2_fr": "70 − 7 = 63 (et 6 + 3 = 9 ✔).",
            "solution_en": "7 × 9 = 63.",
            "solution_fr": "7 × 9 = 63."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "54 ÷ 9 = ?",
            "prompt_fr": "54 ÷ 9 = ?",
            "input_type": "text",
            "answer": "6",
            "answer_fr": "6",
            "accept": [
              "6"
            ],
            "hint1_en": "Think: 9 × ? = 54 (notice tens digit 5 + 1 = 6!).",
            "hint1_fr": "Pense : 9 × ? = 54 (indice : 5 + 1 = 6 !).",
            "hint2_en": "9 × 6 = 60 − 6 = 54.",
            "hint2_fr": "9 × 6 = 60 − 6 = 54.",
            "solution_en": "54 ÷ 9 = 6.",
            "solution_fr": "54 ÷ 9 = 6."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "72 ÷ 9 = ?",
            "prompt_fr": "72 ÷ 9 = ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Think: 9 × ? = 72.",
            "hint1_fr": "Pense : 9 × ? = 72.",
            "hint2_en": "80 − 8 = 72, so 9 × 8 = 72.",
            "hint2_fr": "80 − 8 = 72, donc 9 × 8 = 72.",
            "solution_en": "72 ÷ 9 = 8.",
            "solution_fr": "72 ÷ 9 = 8."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "E2.4",
          "workspace_type": "dotgrid",
          "prompt_en": "A radar beam opens LESS than a square right-angle corner. What type of angle is it?",
          "prompt_fr": "Un faisceau radar s’ouvre MOINS qu’un angle droit. De quel type d’angle s’agit-il ?",
          "input_type": "mc",
          "choices_en": [
            "Acute angle",
            "Right angle",
            "Obtuse angle",
            "Straight angle"
          ],
          "choices_fr": [
            "Angle aigu",
            "Angle droit",
            "Angle obtus",
            "Angle plat"
          ],
          "answer": "Acute angle",
          "answer_fr": "Angle aigu",
          "accept": [
            "Acute angle",
            "Angle aigu",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Think of a sharp beak — smaller than 90°.",
          "hint1_fr": "Pense à une pointe fine — plus petit qu’un angle droit.",
          "hint2_en": "Smaller than a right angle is called ACUTE (aigu).",
          "hint2_fr": "Plus petit qu’un angle droit se nomme angle AIGU.",
          "solution_en": "An angle smaller than a right angle is an acute angle.",
          "solution_fr": "Un angle plus petit qu’un angle droit est un angle aigu."
        },
        {
          "id": "Q2",
          "expectation": "E2.4",
          "workspace_type": "dotgrid",
          "prompt_en": "A fortress ramp opens WIDER than a right angle, but NOT all the way to a flat straight line. What type of angle is it?",
          "prompt_fr": "Une rampe s’ouvre PLUS qu’un angle droit, mais MOINS qu’un angle plat. Quel est cet angle ?",
          "input_type": "mc",
          "choices_en": [
            "Obtuse angle",
            "Acute angle",
            "Right angle",
            "Straight angle"
          ],
          "choices_fr": [
            "Angle obtus",
            "Angle aigu",
            "Angle droit",
            "Angle plat"
          ],
          "answer": "Obtuse angle",
          "answer_fr": "Angle obtus",
          "accept": [
            "Obtuse angle",
            "Angle obtus",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "It sits between a right angle (90°) and a straight angle (180°).",
          "hint1_fr": "Il se situe entre l’angle droit et l’angle plat.",
          "hint2_en": "Wider than a square corner without becoming flat is OBTUSE (obtus).",
          "hint2_fr": "Plus ouvert qu’un angle droit mais non plat = angle OBTUS.",
          "solution_en": "An angle between a right angle and a straight angle is an obtuse angle.",
          "solution_fr": "Un angle compris entre l’angle droit et l’angle plat est un angle obtus."
        },
        {
          "id": "Q3",
          "expectation": "E1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "How many lines of symmetry does a non-square rectangle have?",
          "prompt_fr": "Combien d’axes de symétrie possède un rectangle qui n’est pas un carré ?",
          "input_type": "mc",
          "choices_en": [
            "0 lines of symmetry",
            "1 line of symmetry",
            "2 lines of symmetry",
            "4 lines of symmetry"
          ],
          "choices_fr": [
            "0 axe de symétrie",
            "1 axe de symétrie",
            "2 axes de symétrie",
            "4 axes de symétrie"
          ],
          "answer": "2 lines of symmetry",
          "answer_fr": "2 axes de symétrie",
          "accept": [
            "2 lines of symmetry",
            "2 axes de symétrie",
            "2",
            "C",
            "c"
          ],
          "hint1_en": "Picture folding a rectangular sheet of paper so both halves match exactly.",
          "hint1_fr": "Imagine plier une feuille rectangulaire pour superposer exactement les deux moitiés.",
          "hint2_en": "Vertical fold and horizontal fold work — diagonal folds do NOT match corners on a non-square rectangle!",
          "hint2_fr": "Le pli vertical et le pli horizontal fonctionnent, mais pas les diagonales !",
          "solution_en": "A non-square rectangle has 2 lines of symmetry (1 vertical, 1 horizontal).",
          "solution_fr": "Un rectangle non carré possède 2 axes de symétrie (1 vertical, 1 horizontal)."
        },
        {
          "id": "Q4",
          "expectation": "E1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "On rectangle ABCD, side AB and side BC meet at corner B at a right angle. What describes sides AB and BC?",
          "prompt_fr": "Sur le rectangle ABCD, les côtés AB et BC se rencontrent au sommet B à angle droit. Comment sont ces côtés ?",
          "input_type": "mc",
          "choices_en": [
            "Perpendicular",
            "Parallel",
            "Diagonal",
            "Curved"
          ],
          "choices_fr": [
            "Perpendiculaires",
            "Parallèles",
            "Diagonales",
            "Courbes"
          ],
          "answer": "Perpendicular",
          "answer_fr": "Perpendiculaires",
          "accept": [
            "Perpendicular",
            "Perpendiculaires",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Opposite sides of a rectangle are parallel; adjacent corner sides meet at 90°.",
          "hint1_fr": "Les côtés opposés sont parallèles ; les côtés voisins se coupent à 90°.",
          "hint2_en": "Lines that meet at a right angle are PERPENDICULAR.",
          "hint2_fr": "Deux droites qui forment un angle droit sont PERPENDICULAIRES.",
          "solution_en": "Adjacent sides of a rectangle meet at a right angle, so they are perpendicular.",
          "solution_fr": "Les côtés adjacents forment un angle droit : ils sont perpendiculaires."
        },
        {
          "id": "Q5",
          "expectation": "E1.2",
          "workspace_type": "coordgrid",
          "prompt_en": "Three corners of a rectangular landing pad are at (1, 1), (6, 1), and (6, 4). What are the coordinates (x, y) of the 4th corner?",
          "prompt_fr": "Trois sommets d’une plateforme rectangulaire sont en (1, 1), (6, 1) et (6, 4). Quelles sont les coordonnées (x, y) du 4e sommet ?",
          "input_type": "text",
          "answer": "(1, 4)",
          "answer_fr": "(1, 4)",
          "accept": [
            "(1, 4)",
            "(1,4)",
            "1, 4",
            "1,4"
          ],
          "hint1_en": "Plot (1, 1), (6, 1), and (6, 4) on your coordinate grid.",
          "hint1_fr": "Place (1, 1), (6, 1) et (6, 4) sur ton plan cartésien.",
          "hint2_en": "The top-left corner must line up vertically above (1, 1) [x=1] and horizontally across from (6, 4) [y=4].",
          "hint2_fr": "Le coin en haut à gauche s’aligne avec x = 1 et y = 4.",
          "solution_en": "The 4th corner is at (1, 4).",
          "solution_fr": "Le 4e sommet se trouve en (1, 4)."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "E2.4",
        "workspace_type": "dotgrid",
        "prompt_en": "Kestrel-9 makes a half-turn so its path forms a completely flat line (180°). What angle is this?",
        "prompt_fr": "Crécerelle-9 fait un demi-tour et forme une ligne droite (180°). Quel est cet angle ?",
        "input_type": "mc",
        "choices_en": [
          "Straight angle",
          "Right angle",
          "Acute angle",
          "Obtuse angle"
        ],
        "choices_fr": [
          "Angle plat",
          "Angle droit",
          "Angle aigu",
          "Angle obtus"
        ],
        "answer": "Straight angle",
        "answer_fr": "Angle plat",
        "accept": [
          "Straight angle",
          "Angle plat",
          "A",
          "a",
          "0"
        ],
        "hint1_en": "A half-turn equals two right angles placed side by side along one line.",
        "hint1_fr": "Un demi-tour égale deux angles droits côte à côte sur une droite.",
        "hint2_en": "A flat 180° angle is called a STRAIGHT angle (angle plat).",
        "hint2_fr": "Un angle de 180° s’appelle un ANGLE PLAT.",
        "solution_en": "A half-turn (180°) forms a straight angle.",
        "solution_fr": "Un demi-tour (180°) forme un angle plat."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M06",
        "expectation": "E1.2",
        "workspace_type": "coordgrid",
        "prompt_en": "Revisit M06: Kestrel-9 moves from (3, 2) by going 4 units RIGHT and 1 unit UP. Write its new coordinates (x, y).",
        "prompt_fr": "Révision M06 : Crécerelle-9 part de (3, 2), avance de 4 unités à DROITE et 1 unité vers le HAUT. Écris ses nouvelles coordonnées (x, y).",
        "input_type": "text",
        "answer": "(7, 3)",
        "answer_fr": "(7, 3)",
        "accept": [
          "(7, 3)",
          "(7,3)",
          "7, 3",
          "7,3"
        ],
        "hint1_en": "Add 4 to x and 1 to y.",
        "hint1_fr": "Ajoute 4 à x et 1 à y.",
        "hint2_en": "(3 + 4, 2 + 1).",
        "hint2_fr": "(3 + 4, 2 + 1).",
        "solution_en": "(3 + 4, 2 + 1) = (7, 3).",
        "solution_fr": "(3 + 4, 2 + 1) = (7, 3)."
      },
      "challenge": {
        "id": "C1",
        "expectation": "E1.1",
        "workspace_type": "coordgrid",
        "prompt_en": "Storm Boss Challenge: A rectangular fortress pad has corners at (1, 1), (7, 1), (7, 5), and (1, 5). Sketch its two lines of symmetry on the grid. At what coordinates (x, y) do the two lines of symmetry cross?",
        "prompt_fr": "Défi du Boss : Une plateforme rectangulaire a ses sommets en (1, 1), (7, 1), (7, 5) et (1, 5). Trace ses deux axes de symétrie sur la grille. À quelles coordonnées (x, y) ces deux axes se croisent-ils ?",
        "input_type": "text",
        "answer": "(4, 3)",
        "answer_fr": "(4, 3)",
        "accept": [
          "(4, 3)",
          "(4,3)",
          "4, 3",
          "4,3"
        ],
        "hint1_en": "Find the halfway x between 1 and 7, and the halfway y between 1 and 5.",
        "hint1_fr": "Trouve le milieu sur x entre 1 et 7, et le milieu sur y entre 1 et 5.",
        "hint2_en": "Halfway between 1 and 7 is 4 (3 units from each end). Halfway between 1 and 5 is 3.",
        "hint2_fr": "Le milieu entre 1 et 7 est 4 (3 unités de chaque bord). Entre 1 et 5, c’est 3.",
        "solution_en": "Vertical symmetry line is x = 4 and horizontal symmetry line is y = 3; they cross at (4, 3).",
        "solution_fr": "L’axe vertical est en x = 4 et l’axe horizontal en y = 3 : ils se croisent en (4, 3)."
      },
      "guide": {
        "explain_en": "Hands-on checking makes geometry stick! Let your learner fold a paper rectangle to discover why there are 2 lines of symmetry (diagonals don't align!), and use a card corner as a portable right-angle benchmark around the room.",
        "explain_fr": "La manipulation fixe la géométrie ! Fais plier une feuille rectangulaire pour montrer pourquoi il n’y a que 2 axes de symétrie (les diagonales ne coïncident pas), et utilise un coin de carte comme gabarit d’angle droit.",
        "mistakes": [
          {
            "watch_en": "Assuming every rectangle has 4 lines of symmetry including diagonals.",
            "watch_fr": "Croire que tout rectangle a 4 axes de symétrie avec les diagonales.",
            "fix_en": "Fold a long rectangle diagonally — the corners stick out! Only a square has 4.",
            "fix_fr": "Plie un rectangle allongé en diagonale : les pointes dépassent ! Seul le carré en a 4."
          },
          {
            "watch_en": "Mixing up 'parallel' (never cross, like train tracks) and 'perpendicular' (cross at 90°).",
            "watch_fr": "Confondre « parallèles » (comme des rails) et « perpendiculaires » (qui se coupent à 90°).",
            "fix_en": "Notice the two 'll's in paraLLel never touch, while perpendicular forms a T or L right angle.",
            "fix_fr": "Les deux « ll » de paraLLèles ne se touchent jamais ; perpendiculaire forme un coin en L ou T."
          }
        ],
        "pre_hints_en": [
          "Use the diagram's right-angle square markers and symmetry lines as an organized checklist.",
          "Always check x before y when finding missing rectangle corners on the coordinate grid!"
        ],
        "pre_hints_fr": [
          "Utilise les symboles d’angle droit et les axes du schéma comme liste de vérification organisée.",
          "Lis toujours x avant y quand tu cherches un sommet manquant sur le plan cartésien !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Rectangle Properties &amp; Angle Types / Rectangles et types d’angles\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Rectangle Properties &amp; Angle Types / Rectangles et types d’angles</text><rect x=\"24\" y=\"34\" width=\"225\" height=\"122\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\"/><rect x=\"64\" y=\"54\" width=\"144\" height=\"72\" fill=\"#CCFBF1\" stroke=\"#0D2238\" stroke-width=\"2\"/><polyline points=\"64,66 76,66 76,54\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"1.8\"/><polyline points=\"196,54 196,66 208,66\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"1.8\"/><line x1=\"136\" y1=\"45\" x2=\"136\" y2=\"135\" stroke=\"#0284C7\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><line x1=\"54\" y1=\"90\" x2=\"218\" y2=\"90\" stroke=\"#0284C7\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"136\" y=\"148\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">4 right angles • 2 lines of symmetry</text><rect x=\"262\" y=\"34\" width=\"256\" height=\"122\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\"/><polyline points=\"315,62 286,86 322,86\" fill=\"none\" stroke=\"#16A34A\" stroke-width=\"2.2\"/><text x=\"303\" y=\"101\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#0D2238\">Acute / Aigu</text><polyline points=\"354,54 354,86 386,86\" fill=\"none\" stroke=\"#0EA5A4\" stroke-width=\"2.2\"/><polyline points=\"354,76 364,76 364,86\" fill=\"none\" stroke=\"#0EA5A4\" stroke-width=\"1.4\"/><text x=\"370\" y=\"101\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#0D2238\">Right / Droit</text><polyline points=\"424,60 444,86 482,86\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"2.2\"/><text x=\"456\" y=\"101\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#0D2238\">Obtuse / Obtus</text><line x1=\"312\" y1=\"128\" x2=\"468\" y2=\"128\" stroke=\"#0284C7\" stroke-width=\"2.5\"/><circle cx=\"390\" cy=\"128\" r=\"3.5\" fill=\"#0D2238\"/><text x=\"390\" y=\"146\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">Straight / Plat (half-turn / demi-tour)</text></svg>"
    },
    {
      "id": "M08",
      "week": 8,
      "region": "R1",
      "title_en": "Coral Bay Checkpoint: Solar Grid Arrays",
      "title_fr": "Point de contrôle : Grilles solaires",
      "expectations_taught": [
        "E2.5",
        "B2.1"
      ],
      "expectations_practised": [
        "B1.2",
        "E1.1",
        "E2.4",
        "B2.2"
      ],
      "processes": [
        "PS",
        "CN",
        "RP",
        "RF"
      ],
      "learning_skill": "Self-Regulation",
      "drone_link": "DL03",
      "badge_code": "B8",
      "badge_en": "Coral Bay Navigator",
      "badge_fr": "Navigateur de la Baie Corallienne",
      "story_en": "Region 1 Checkpoint! Coral Drop Bay's solar panels sit in neat rectangular row-and-column arrays. Derive the area formula Area = length × width, patrol the 4 × 4 solar perimeter in Drone Lab DL03, and earn the Coral Bay Navigator crest!",
      "story_fr": "Point de contrôle de la Région 1 ! Les panneaux solaires de la baie forment de belles dispositions rectangulaires en rangées et colonnes. Découvre la formule Aire = longueur × largeur, patrouille le périmètre solaire 4 × 4 dans le Labo Drone DL03 et remporte l’insigne Navigateur !",
      "concept_en": "AREA measures how many square units cover a flat rectangle. In a rectangular array of rows and columns, counting equal rows gives multiplication: AREA = length × width. Use multi-step reasoning and inverse operations (B2.1) to combine or compare areas.",
      "concept_fr": "L’AIRE mesure le nombre d’unités carrées qui recouvrent une surface rectangulaire. Dans une disposition rectangulaire de rangées et colonnes, on multiplie : AIRE = longueur × largeur. Combine le raisonnement à plusieurs étapes et les opérations inverses (B2.1) pour vérifier tes réponses.",
      "worked_example": {
        "problem_en": "Find the area of a 6 × 8 solar panel array and check how many tiles remain to reach 60.",
        "problem_fr": "Trouve l’aire d’une grille solaire 6 × 8 et calcule combien de tuiles manquent pour atteindre 60.",
        "steps_en": [
          "Count rows and columns: 6 rows with 8 square tiles in each row.",
          "Apply Area = length × width = 6 × 8 = 48 square units.",
          "Multi-step check (B2.1): 60 − 48 = 12 more tiles needed (check: 48 + 12 = 60 ✔)."
        ],
        "steps_fr": [
          "Compte les rangées et colonnes : 6 rangées de 8 tuiles carrées chacune.",
          "Applique Aire = longueur × largeur = 6 × 8 = 48 unités carrées.",
          "Vérification (B2.1) : 60 − 48 = 12 tuiles de plus (vérifie : 48 + 12 = 60 ✔)."
        ]
      },
      "diagram_spec": {
        "kind": "area_array",
        "mode": "array",
        "title": "Solar Grid Array / Disposition rectangulaire (6 × 8)",
        "rows": 6,
        "cols": 8,
        "top_label": "8 columns / colonnes",
        "left_label": "6 rows / rangées",
        "footer": "Area / Aire = 6 × 8 = 48 square units / unités carrées"
      },
      "vocab": [
        [
          "area",
          "aire"
        ],
        [
          "array",
          "disposition rectangulaire"
        ],
        [
          "length × width",
          "longueur × largeur"
        ],
        [
          "square units",
          "unités carrées"
        ]
      ],
      "fact_drop": {
        "focus_en": "Region 1 Fact Mix (2, 3, 4, 5, 6, 8, 9, 10) & related division",
        "focus_fr": "Mélange Région 1 (tables de 2, 3, 4, 5, 6, 8, 9, 10) et divisions associées",
        "strategy_en": "Choose the fastest strategy for each fact: double-4s for 8, 10× − 1× for 9, double-3s for 6!",
        "strategy_fr": "Choisis la stratégie adaptée : double de ×4 pour ×8, 10× − 1× pour ×9, double de ×3 pour ×6 !",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "8 × 9 = ?",
            "prompt_fr": "8 × 9 = ?",
            "input_type": "text",
            "answer": "72",
            "answer_fr": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Try 8 × 10 − 8 (or double 4 × 9 = 36).",
            "hint1_fr": "Essaie 8 × 10 − 8 (ou double 4 × 9 = 36).",
            "hint2_en": "80 − 8 = 72.",
            "hint2_fr": "80 − 8 = 72.",
            "solution_en": "8 × 9 = 72.",
            "solution_fr": "8 × 9 = 72."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 5 = ?",
            "prompt_fr": "6 × 5 = ?",
            "input_type": "text",
            "answer": "30",
            "answer_fr": "30",
            "accept": [
              "30"
            ],
            "hint1_en": "Take half of 6 × 10 = 60!",
            "hint1_fr": "Prends la moitié de 6 × 10 = 60 !",
            "hint2_en": "Half of 60 is 30.",
            "hint2_fr": "La moitié de 60 est 30.",
            "solution_en": "6 × 5 = 30.",
            "solution_fr": "6 × 5 = 30."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "42 ÷ 6 = ?",
            "prompt_fr": "42 ÷ 6 = ?",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Ask: 6 × ? = 42 (remember 3 × 7 = 21, double is 42).",
            "hint1_fr": "Demande-toi : 6 × ? = 42 (double de 3 × 7 = 21).",
            "hint2_en": "6 × 7 = 42.",
            "hint2_fr": "6 × 7 = 42.",
            "solution_en": "42 ÷ 6 = 7.",
            "solution_fr": "42 ÷ 6 = 7."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "36 ÷ 4 = ?",
            "prompt_fr": "36 ÷ 4 = ?",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Halve 36 twice!",
            "hint1_fr": "Divise 36 par 2 deux fois !",
            "hint2_en": "Half of 36 is 18; half of 18 is 9.",
            "hint2_fr": "Moitié de 36 = 18 ; moitié de 18 = 9.",
            "solution_en": "36 ÷ 4 = 9.",
            "solution_fr": "36 ÷ 4 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "E2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "A rectangular solar pad has 7 rows and 8 columns of square solar tiles. What is its AREA in square units?",
          "prompt_fr": "Un panneau solaire rectangulaire compte 7 rangées et 8 colonnes de tuiles carrées. Quelle est son AIRE en unités carrées ?",
          "input_type": "text",
          "answer": "56",
          "answer_fr": "56",
          "accept": [
            "56",
            "56 square units",
            "56 unités carrées"
          ],
          "hint1_en": "Use Area = rows × columns (length × width).",
          "hint1_fr": "Utilise Aire = rangées × colonnes (longueur × largeur).",
          "hint2_en": "Calculate 7 × 8 (double 7 × 4 = 28).",
          "hint2_fr": "Calcule 7 × 8 (double de 7 × 4 = 28).",
          "solution_en": "Area = 7 × 8 = 56 square units.",
          "solution_fr": "Aire = 7 × 8 = 56 unités carrées."
        },
        {
          "id": "Q2",
          "expectation": "E2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "A Coral Bay dock measures 9 m long and 4 m wide. Calculate its area in square metres (m²).",
          "prompt_fr": "Un quai de la baie mesure 9 m de longueur et 4 m de largeur. Calcule son aire en mètres carrés (m²).",
          "input_type": "text",
          "answer": "36",
          "answer_fr": "36",
          "accept": [
            "36",
            "36 m²",
            "36 m2",
            "36 square metres",
            "36 mètres carrés"
          ],
          "hint1_en": "Area of a rectangle = length × width.",
          "hint1_fr": "Aire d’un rectangle = longueur × largeur.",
          "hint2_en": "Multiply 9 × 4.",
          "hint2_fr": "Multiplie 9 × 4.",
          "solution_en": "Area = 9 × 4 = 36 m².",
          "solution_fr": "Aire = 9 × 4 = 36 m²."
        },
        {
          "id": "Q3",
          "expectation": "B2.1",
          "workspace_type": "dotgrid",
          "prompt_en": "Coral Bay needs 80 solar tiles total. Kestrel-9 installs a 6 × 8 array on Deck A and a 4 × 5 array on Deck B. How many MORE tiles are still needed?",
          "prompt_fr": "La baie a besoin de 80 tuiles solaires au total. Crécerelle-9 pose une matrice 6 × 8 sur le pont A et une matrice 4 × 5 sur le pont B. Combien de tuiles manque-t-il encore ?",
          "input_type": "text",
          "answer": "12",
          "answer_fr": "12",
          "accept": [
            "12",
            "12 tiles",
            "12 tuiles"
          ],
          "hint1_en": "Find the area of Deck A and Deck B first, then add them.",
          "hint1_fr": "Trouve d’abord l’aire du pont A et du pont B, puis additionne-les.",
          "hint2_en": "Deck A = 48, Deck B = 20, total = 68. Subtract 68 from 80.",
          "hint2_fr": "Pont A = 48, pont B = 20, total = 68. Soustrais 68 de 80.",
          "solution_en": "48 + 20 = 68; 80 − 68 = 12 more tiles needed (check: 68 + 12 = 80 ✔).",
          "solution_fr": "48 + 20 = 68 ; 80 − 68 = 12 tuiles manquantes (vérifie : 68 + 12 = 80 ✔)."
        },
        {
          "id": "Q4",
          "expectation": "E1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "Which statement is TRUE about the 6 × 8 rectangular solar array?",
          "prompt_fr": "Quelle affirmation est VRAIE au sujet du panneau rectangulaire 6 × 8 ?",
          "input_type": "mc",
          "choices_en": [
            "Opposite sides are parallel and all 4 corners are right angles",
            "All 4 angles are acute and no sides are parallel",
            "It has 4 obtuse angles and 1 line of symmetry",
            "Adjacent sides are parallel and it has 0 right angles"
          ],
          "choices_fr": [
            "Les côtés opposés sont parallèles et les 4 coins sont des angles droits",
            "Les 4 angles sont aigus et aucun côté n’est parallèle",
            "Il a 4 angles obtus et 1 axe de symétrie",
            "Les côtés adjacents sont parallèles et il a 0 angle droit"
          ],
          "answer": "Opposite sides are parallel and all 4 corners are right angles",
          "answer_fr": "Les côtés opposés sont parallèles et les 4 coins sont des angles droits",
          "accept": [
            "Opposite sides are parallel and all 4 corners are right angles",
            "Les côtés opposés sont parallèles et les 4 coins sont des angles droits",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Review rectangle properties from M07: corner angles and opposite sides.",
          "hint1_fr": "Révise les propriétés du rectangle (M07) : coins et côtés opposés.",
          "hint2_en": "Every rectangle has 4 right angles and parallel opposite sides.",
          "hint2_fr": "Tout rectangle possède 4 angles droits et des côtés opposés parallèles.",
          "solution_en": "Opposite sides are parallel and all 4 corners are right angles.",
          "solution_fr": "Les côtés opposés sont parallèles et les 4 coins sont des angles droits."
        },
        {
          "id": "Q5",
          "expectation": "B1.2",
          "workspace_type": "numberline",
          "prompt_en": "Four solar stations report stored energy: 6 840, 6 480, 6 804, 6 084. Which station holds the GREATEST energy?",
          "prompt_fr": "Quatre stations affichent leur énergie : 6 840, 6 480, 6 804, 6 084. Laquelle possède la PLUS GRANDE énergie ?",
          "input_type": "mc",
          "choices_en": [
            "6 840",
            "6 480",
            "6 804",
            "6 084"
          ],
          "choices_fr": [
            "6 840",
            "6 480",
            "6 804",
            "6 084"
          ],
          "answer": "6 840",
          "answer_fr": "6 840",
          "accept": [
            "6 840",
            "6840",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "All four start with 6 thousands — compare the hundreds digit first!",
          "hint1_fr": "Tous commencent par 6 mille — compare d’abord les centaines !",
          "hint2_en": "Between 6 840 and 6 804, compare tens: 4 tens > 0 tens.",
          "hint2_fr": "Entre 6 840 et 6 804, compare les dizaines : 4 > 0.",
          "solution_en": "6 840 > 6 804 > 6 480 > 6 084.",
          "solution_fr": "6 840 > 6 804 > 6 480 > 6 084."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "E2.5",
        "workspace_type": "dotgrid",
        "prompt_en": "A square solar pad measures 6 units by 6 units. What is its area in square units?",
        "prompt_fr": "Une plateforme solaire carrée mesure 6 unités sur 6 unités. Quelle est son aire en unités carrées ?",
        "input_type": "text",
        "answer": "36",
        "answer_fr": "36",
        "accept": [
          "36",
          "36 square units",
          "36 unités carrées"
        ],
        "hint1_en": "Multiply length × width.",
        "hint1_fr": "Multiplie longueur × largeur.",
        "hint2_en": "6 × 6 = ?",
        "hint2_fr": "6 × 6 = ?",
        "solution_en": "Area = 6 × 6 = 36 square units.",
        "solution_fr": "Aire = 6 × 6 = 36 unités carrées."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M07",
        "expectation": "E2.4",
        "workspace_type": "dotgrid",
        "prompt_en": "Revisit M07: An angle opens less than a right angle. What is its name?",
        "prompt_fr": "Révision M07 : Un angle est plus petit qu’un angle droit. Comment s’appelle-t-il ?",
        "input_type": "mc",
        "choices_en": [
          "Acute angle",
          "Obtuse angle",
          "Right angle",
          "Straight angle"
        ],
        "choices_fr": [
          "Angle aigu",
          "Angle obtus",
          "Angle droit",
          "Angle plat"
        ],
        "answer": "Acute angle",
        "answer_fr": "Angle aigu",
        "accept": [
          "Acute angle",
          "Angle aigu",
          "A",
          "a",
          "0"
        ],
        "hint1_en": "Recall the 4 angle types from M07.",
        "hint1_fr": "Rappelle-toi les 4 sortes d’angles de M07.",
        "hint2_en": "Smaller than a right angle = acute (aigu).",
        "hint2_fr": "Plus petit qu’un angle droit = angle aigu.",
        "solution_en": "It is an acute angle.",
        "solution_fr": "C’est un angle aigu."
      },
      "challenge": {
        "id": "C1",
        "expectation": "B2.1",
        "workspace_type": "coordgrid",
        "prompt_en": "Region 1 Boss (DL03 Link!): In Drone Lab DL03, Kestrel-9 patrols the corners of a solar field at (1, 1), (5, 1), (5, 5), and (1, 5), then also checks a second 3 × 8 array beside it. What is the COMBINED total area of BOTH solar fields in square units?",
        "prompt_fr": "Boss de la Région 1 (Lien DL03 !) : Dans le Labo Drone DL03, Crécerelle-9 patrouille les sommets d’un champ en (1, 1), (5, 1), (5, 5) et (1, 5), puis inspecte une 2e grille 3 × 8 à côté. Quelle est l’aire TOTALE combinée des DEUX champs solaires en unités carrées ?",
        "input_type": "text",
        "answer": "40",
        "answer_fr": "40",
        "accept": [
          "40",
          "40 square units",
          "40 unités carrées"
        ],
        "hint1_en": "From x=1 to x=5 is 4 units wide; from y=1 to y=5 is 4 units tall!",
        "hint1_fr": "De x=1 à x=5, la largeur est 4 ; de y=1 à y=5, la hauteur est 4 !",
        "hint2_en": "Field 1 = 4 × 4 = 16; Field 2 = 3 × 8 = 24. Add both areas!",
        "hint2_fr": "Champ 1 = 4 × 4 = 16 ; Champ 2 = 3 × 8 = 24. Additionne les deux aires !",
        "solution_en": "16 + 24 = 40 square units in total.",
        "solution_fr": "16 + 24 = 40 unités carrées au total."
      },
      "guide": {
        "explain_en": "Mission M08 culminates Region 1 by connecting arrays (rows × columns) directly to rectangle area and Drone Lab DL03's repeat-loop square patrol. Self-Regulation shines here: invite your learner to reflect on which Region 1 skills feel rock-solid and which deserve extra practice.",
        "explain_fr": "La mission M08 conclut la Région 1 en reliant les dispositions rectangulaires à l’aire et au trajet en boucles du Labo Drone DL03. L’autorégulation est clé : fais le bilan des forces et des points à revoir.",
        "mistakes": [
          {
            "watch_en": "Adding length + width (or finding perimeter 6 + 8 + 6 + 8) instead of multiplying for AREA.",
            "watch_fr": "Additionner longueur + largeur (ou calculer le périmètre) au lieu de multiplier pour l’AIRE.",
            "fix_en": "Remind them: perimeter walks the OUTSIDE edge (DL03 loop), while area fills the INSIDE tiles (rows × columns).",
            "fix_fr": "Distingue bien : le périmètre fait le tour (vol du drone DL03), l’aire couvre tout l’intérieur (rangées × colonnes)."
          },
          {
            "watch_en": "Counting coordinate points instead of side lengths on the Boss Challenge (thinking 1 to 5 is 5 units instead of 5 − 1 = 4).",
            "watch_fr": "Compter 5 unités de x=1 à x=5 au lieu de compter les espaces (5 − 1 = 4).",
            "fix_en": "Count the square spaces between (1, 1) and (5, 1): 1→2, 2→3, 3→4, 4→5 = 4 squares!",
            "fix_fr": "Compte les cases entre (1, 1) et (5, 1) : 1→2, 2→3, 3→4, 4→5 = 4 carrés !"
          }
        ],
        "pre_hints_en": [
          "Use the 6 × 8 array diagram to see how equal rows turn counting into multiplication!",
          "After finishing Q1–Q5, jump into Drone Lab DL03 to build clean REPEAT loops around the 4 × 4 field."
        ],
        "pre_hints_fr": [
          "Observe la matrice 6 × 8 pour voir comment les rangées égales relient le dénombrement à la multiplication !",
          "Après Q1–Q5, lance le Labo Drone DL03 pour programmer des boucles RÉPÉTER autour du champ 4 × 4."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Solar Grid Array / Disposition rectangulaire (6 × 8)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Solar Grid Array / Disposition rectangulaire (6 × 8)</text><text x=\"270\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0EA5A4\">8 columns / colonnes</text><text x=\"200.0\" y=\"95.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#F97316\">6 rows / rangées</text><rect x=\"210.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"225.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"240.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"255.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"270.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"285.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"300.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"315.0\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"210.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"225.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"240.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"255.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"270.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"285.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"300.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"315.0\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"210.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"225.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"240.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"255.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"270.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"285.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"300.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"315.0\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"210.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"225.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"240.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"255.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"270.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"285.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"300.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"315.0\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"210.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"225.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"240.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"255.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"270.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"285.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"300.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"315.0\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"210.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"225.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"240.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"255.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"270.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"285.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"300.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"315.0\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"270\" y=\"156\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">Area / Aire = 6 × 8 = 48 square units / unités carrées</text></svg>"
    },
    {
      "id": "M09",
      "week": 9,
      "region": "R2",
      "title_en": "Turbo Boosters: ×10, ×100, ×1 000 & ÷10 Mental Math",
      "title_fr": "Propulseurs turbo : Calcul mental ×10, ×100, ×1 000 et ÷10",
      "expectations_taught": [
        "B2.3",
        "B2.2"
      ],
      "expectations_practised": [
        "B1.1",
        "E2.5",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CN",
        "RR",
        "ST"
      ],
      "learning_skill": "Independent Work",
      "drone_link": null,
      "badge_code": "B9",
      "badge_en": "Place-Value Turbo Pilot",
      "badge_fr": "Pilote turbo de valeur de position",
      "story_en": "Welcome to the Cyber-Canopy Jungle! High above the emerald treetops, zipline towers and solar relays need rapid power boosts of ×10, ×100, and ×1 000—and clean ÷10 splits when sharing batteries among 10 ranger pods. Watch how every digit glides across the place-value chart!",
      "story_fr": "Bienvenue dans la Jungle de la Cyber-Canopée ! Au sommet des arbres, les tours de tyrolienne et les relais solaires ont besoin de propulseurs ×10, ×100 et ×1 000, ainsi que de partages ÷10 entre 10 escouades. Observe chaque chiffre glisser sur le tableau de valeur de position !",
      "concept_en": "Multiplying a whole number by 10, 100, or 1 000 makes each digit 10×, 100×, or 1 000× greater, so every digit shifts 1, 2, or 3 columns to the LEFT on the place-value chart—and placeholder zeros fill the empty columns on the right. Dividing a multiple of 10 by 10 does the inverse: every digit shifts 1 column to the RIGHT, making its value 10× smaller.",
      "concept_fr": "Multiplier un nombre naturel par 10, 100 ou 1 000 rend chaque chiffre 10×, 100× ou 1 000× plus grand : chaque chiffre se décale donc de 1, 2 ou 3 colonnes vers la GAUCHE sur le tableau de valeur de position, et des zéros de position remplissent les colonnes vides à droite. Diviser par 10 fait l’inverse : chaque chiffre se décale de 1 colonne vers la DROITE.",
      "worked_example": {
        "problem_en": "A canopy booster sends 34 energy units. Calculate 34 × 10, 34 × 100, and 34 × 1 000, then check the inverse 340 ÷ 10.",
        "problem_fr": "Un propulseur envoie 34 unités d’énergie. Calcule 34 × 10, 34 × 100 et 34 × 1 000, puis vérifie l’opération inverse 340 ÷ 10.",
        "steps_en": [
          "Place 34 on the chart: 3 tens and 4 ones.",
          "×10 shifts each digit 1 place LEFT: 3 hundreds + 4 tens + 0 placeholder ones = 340.",
          "×100 shifts each digit 2 places LEFT: 3 thousands + 4 hundreds + 0 tens + 0 ones = 3 400.",
          "×1 000 shifts each digit 3 places LEFT: 3 ten-thousands + 4 thousands + three placeholder zeros = 34 000.",
          "Inverse ÷10 shifts 340 1 place RIGHT: 3 hundreds → 3 tens, 4 tens → 4 ones = 34 ✔."
        ],
        "steps_fr": [
          "Place 34 dans le tableau : 3 dizaines et 4 unités.",
          "×10 décale chaque chiffre de 1 rang vers la GAUCHE : 3 centaines + 4 dizaines + 0 unité = 340.",
          "×100 décale chaque chiffre de 2 rangs vers la GAUCHE : 3 unités de mille + 4 centaines = 3 400.",
          "×1 000 décale chaque chiffre de 3 rangs vers la GAUCHE : 3 dizaines de mille + 4 unités de mille = 34 000.",
          "L’inverse ÷10 décale 340 de 1 rang vers la DROITE : 3 centaines → 3 dizaines, 4 dizaines → 4 unités = 34 ✔."
        ]
      },
      "diagram_spec": {
        "kind": "area_array",
        "mode": "split_box",
        "title": "Place-Value Shifts / Décalages de valeur de position",
        "left_label": "34 ×",
        "boxes": [
          {
            "top": "× 10 (← 1)",
            "inside": "34 × 10 = 340",
            "color": "#CCFBF1"
          },
          {
            "top": "× 100 (← 2)",
            "inside": "34 × 100 = 3 400",
            "color": "#E0F2FE"
          },
          {
            "top": "× 1 000 (← 3)",
            "inside": "34 × 1 000 = 34 000",
            "color": "#FEF3C7"
          }
        ],
        "footer": "Digits shift left on the place-value chart | ÷10 shifts 1 place right!"
      },
      "vocab": [
        [
          "place-value shift",
          "décalage de valeur de position"
        ],
        [
          "placeholder zero",
          "zéro de position"
        ],
        [
          "ten times greater",
          "dix fois plus grand"
        ],
        [
          "area",
          "aire"
        ]
      ],
      "fact_drop": {
        "focus_en": "7s Multiplication Facts (5s + 2s Strategy) & ÷7 Families (untimed)",
        "focus_fr": "Faits de 7 (stratégie 5× + 2×) et divisions ÷7 associées (sans chrono)",
        "strategy_en": "Split 7 into 5 + 2! Multiply by 5, multiply by 2, and add both parts—untimed and calm.",
        "strategy_fr": "Décompose 7 en 5 + 2 ! Multiplie par 5, multiplie par 2, puis additionne sans chronomètre.",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × 6 = ?",
            "prompt_fr": "7 × 6 = ?",
            "input_type": "text",
            "answer": "42",
            "answer_fr": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "Split 7 into 5 + 2.",
            "hint1_fr": "Décompose 7 en 5 + 2.",
            "hint2_en": "Think (5 × 6) + (2 × 6) = 30 + 12.",
            "hint2_fr": "Pense à (5 × 6) + (2 × 6) = 30 + 12.",
            "solution_en": "7 × 6 = 30 + 12 = 42.",
            "solution_fr": "7 × 6 = 30 + 12 = 42."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × 8 = ?",
            "prompt_fr": "7 × 8 = ?",
            "input_type": "text",
            "answer": "56",
            "answer_fr": "56",
            "accept": [
              "56"
            ],
            "hint1_en": "Use the 5s + 2s strategy for 7 × 8.",
            "hint1_fr": "Utilise la stratégie 5× + 2× pour 7 × 8.",
            "hint2_en": "(5 × 8) + (2 × 8) = 40 + 16.",
            "hint2_fr": "(5 × 8) + (2 × 8) = 40 + 16.",
            "solution_en": "7 × 8 = 40 + 16 = 56.",
            "solution_fr": "7 × 8 = 40 + 16 = 56."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "49 ÷ 7 = ?",
            "prompt_fr": "49 ÷ 7 = ?",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Turn division into a missing factor: 7 × ? = 49.",
            "hint1_fr": "Transforme en facteur manquant : 7 × ? = 49.",
            "hint2_en": "Try 7 × 5 = 35, plus 7 × 2 = 14 → 35 + 14 = 49.",
            "hint2_fr": "Essaie 7 × 5 = 35, plus 7 × 2 = 14 → 35 + 14 = 49.",
            "solution_en": "49 ÷ 7 = 7 because 7 × 7 = 49.",
            "solution_fr": "49 ÷ 7 = 7 car 7 × 7 = 49."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "63 ÷ 7 = ?",
            "prompt_fr": "63 ÷ 7 = ?",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Ask: 7 × ? = 63.",
            "hint1_fr": "Demande-toi : 7 × ? = 63.",
            "hint2_en": "7 × 10 = 70, minus one group of 7 gives 63.",
            "hint2_fr": "7 × 10 = 70, moins un groupe de 7 donne 63.",
            "solution_en": "63 ÷ 7 = 9 because 7 × 9 = 63.",
            "solution_fr": "63 ÷ 7 = 9 car 7 × 9 = 63."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "B2.3",
          "workspace_type": "dotgrid",
          "prompt_en": "A canopy glider boosts a 58-unit beacon by ×100. What is 58 × 100?",
          "prompt_fr": "Un planeur amplifie une balise de 58 unités par ×100. Combien vaut 58 × 100 ?",
          "input_type": "text",
          "answer": "5 800",
          "answer_fr": "5 800",
          "accept": [
            "5 800",
            "5800",
            "5,800"
          ],
          "hint1_en": "Shift 5 tens and 8 ones two place-value columns to the left.",
          "hint1_fr": "Décale 5 dizaines et 8 unités de deux colonnes vers la gauche.",
          "hint2_en": "5 becomes 5 thousands (5 000) and 8 becomes 8 hundreds (800).",
          "hint2_fr": "5 devient 5 unités de mille (5 000) et 8 devient 8 centaines (800).",
          "solution_en": "Shifting 2 columns left gives 5 thousands + 8 hundreds + 0 tens + 0 ones = 5 800.",
          "solution_fr": "Un décalage de 2 rangs vers la gauche donne 5 unités de mille + 8 centaines = 5 800."
        },
        {
          "id": "Q2",
          "expectation": "B2.3",
          "workspace_type": "dotgrid",
          "prompt_en": "A storm-canopy turbine outputs 9 × 1 000 watts. How many watts is that?",
          "prompt_fr": "Une turbine de la canopée produit 9 × 1 000 watts. Combien de watts cela fait-il ?",
          "input_type": "text",
          "answer": "9 000",
          "answer_fr": "9 000",
          "accept": [
            "9 000",
            "9000",
            "9,000"
          ],
          "hint1_en": "Shift 9 ones 3 columns left on the place-value chart.",
          "hint1_fr": "Décale 9 unités de 3 colonnes vers la gauche sur le tableau de valeur de position.",
          "hint2_en": "9 ones × 1 000 becomes 9 thousands.",
          "hint2_fr": "9 unités × 1 000 devient 9 unités de mille.",
          "solution_en": "9 shifts 3 places left into the thousands column: 9 000 watts.",
          "solution_fr": "9 se décale de 3 rangs à gauche vers les unités de mille : 9 000 watts."
        },
        {
          "id": "Q3",
          "expectation": "B2.3",
          "workspace_type": "dotgrid",
          "prompt_en": "6 700 tree-top seeds are shared equally among 10 glider pods (6 700 ÷ 10). How many seeds go in each pod?",
          "prompt_fr": "On répartit 6 700 graines équitablement dans 10 nacelles (6 700 ÷ 10). Combien de graines par nacelle ?",
          "input_type": "text",
          "answer": "670",
          "answer_fr": "670",
          "accept": [
            "670"
          ],
          "hint1_en": "Dividing by 10 shifts every digit 1 place to the right.",
          "hint1_fr": "Diviser par 10 décale chaque chiffre de 1 rang vers la droite.",
          "hint2_en": "6 thousands → 6 hundreds, 7 hundreds → 7 tens, 0 tens → 0 ones.",
          "hint2_fr": "6 unités de mille → 6 centaines, 7 centaines → 7 dizaines.",
          "solution_en": "Shifting 1 place right gives 670 seeds per pod. Check: 670 × 10 = 6 700 ✔.",
          "solution_fr": "En décalant de 1 rang à droite, on obtient 670 graines. Vérification : 670 × 10 = 6 700 ✔."
        },
        {
          "id": "Q4",
          "expectation": "B2.3",
          "workspace_type": "scratchpad",
          "prompt_en": "Which explanation accurately describes why 45 × 100 equals 4 500?",
          "prompt_fr": "Quelle explication décrit exactement pourquoi 45 × 100 égale 4 500 ?",
          "input_type": "mc",
          "choices_en": [
            "Each digit shifts 2 places left on the place-value chart (100× greater), with placeholder zeros in the tens and ones columns.",
            "You stick two zeros onto the end without changing the value of the digits 4 or 5.",
            "The digit 4 moves 1 place right to become 4 ones.",
            "You multiply 45 by 2 and then add 100."
          ],
          "choices_fr": [
            "Chaque chiffre se décale de 2 rangs vers la gauche (100× plus grand), avec des zéros de position aux dizaines et aux unités.",
            "On colle simplement deux zéros à la fin sans changer la valeur des chiffres 4 et 5.",
            "Le chiffre 4 se décale de 1 rang à droite pour devenir 4 unités.",
            "On multiplie 45 par 2 puis on ajoute 100."
          ],
          "answer": "Each digit shifts 2 places left on the place-value chart (100× greater), with placeholder zeros in the tens and ones columns.",
          "answer_fr": "Chaque chiffre se décale de 2 rangs vers la gauche (100× plus grand), avec des zéros de position aux dizaines et aux unités.",
          "accept": [
            "Each digit shifts 2 places left on the place-value chart (100× greater), with placeholder zeros in the tens and ones columns.",
            "Chaque chiffre se décale de 2 rangs vers la gauche (100× plus grand), avec des zéros de position aux dizaines et aux unités.",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Think about what actually happens to the value of 4 tens and 5 ones when multiplied by 100.",
          "hint1_fr": "Pense à ce qui arrive à la valeur des 4 dizaines et des 5 unités lorsqu’on multiplie par 100.",
          "hint2_en": "Multiplying by 100 moves 4 tens → 4 thousands and 5 ones → 5 hundreds.",
          "hint2_fr": "Multiplier par 100 déplace 4 dizaines → 4 unités de mille et 5 unités → 5 centaines.",
          "solution_en": "Multiplying by 100 makes every digit 100 times larger (2 columns left), with zeros filling the empty tens and ones columns.",
          "solution_fr": "Multiplier par 100 rend chaque chiffre 100× plus grand (2 rangs à gauche), et les zéros servent de zéros de position."
        },
        {
          "id": "Q5",
          "expectation": "E2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "A rectangular canopy solar mat is 7 m wide and 100 m long. What is its area (Area = length × width) in m²?",
          "prompt_fr": "Un tapis solaire rectangulaire mesure 7 m de large sur 100 m de long. Quelle est son aire (Aire = longueur × largeur) en m² ?",
          "input_type": "text",
          "answer": "700",
          "answer_fr": "700",
          "accept": [
            "700",
            "700 m2",
            "700 m²"
          ],
          "hint1_en": "Use Area = length × width = 100 × 7.",
          "hint1_fr": "Utilise Aire = longueur × largeur = 100 × 7.",
          "hint2_en": "Shift 7 ones 2 places left to the hundreds column.",
          "hint2_fr": "Décale 7 unités de 2 rangs vers la gauche jusqu’aux centaines.",
          "solution_en": "Area = 100 × 7 = 700 m².",
          "solution_fr": "Aire = 100 × 7 = 700 m²."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "B2.3",
        "workspace_type": "dotgrid",
        "prompt_en": "Check What Stuck: A supply drone drops 420 energy bars equally across 10 canopy towers (420 ÷ 10). How many bars does each tower receive?",
        "prompt_fr": "Vérifie ce qui est acquis : Un drone répartit 420 barres d’énergie entre 10 tours (420 ÷ 10). Combien de barres reçoit chaque tour ?",
        "input_type": "text",
        "answer": "42",
        "answer_fr": "42",
        "accept": [
          "42"
        ],
        "hint1_en": "Dividing by 10 shifts every digit 1 place to the right.",
        "hint1_fr": "Diviser par 10 décale chaque chiffre de 1 rang vers la droite.",
        "hint2_en": "4 hundreds → 4 tens, and 2 tens → 2 ones.",
        "hint2_fr": "4 centaines → 4 dizaines, et 2 dizaines → 2 unités.",
        "solution_en": "420 ÷ 10 = 42 bars per tower. Check: 42 × 10 = 420 ✔.",
        "solution_fr": "420 ÷ 10 = 42 barres par tour. Vérification : 42 × 10 = 420 ✔."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M01",
        "expectation": "B1.1",
        "workspace_type": "dotgrid",
        "prompt_en": "Rewind to Coral Drop Bay (M01): Compose the whole number 7 000 + 300 + 90 + 4.",
        "prompt_fr": "Retour à la Baie Corallienne (M01) : Compose le nombre naturel 7 000 + 300 + 90 + 4.",
        "input_type": "text",
        "answer": "7 394",
        "answer_fr": "7 394",
        "accept": [
          "7 394",
          "7394",
          "7,394"
        ],
        "hint1_en": "Match each value to Thousands, Hundreds, Tens, and Ones.",
        "hint1_fr": "Associe chaque valeur aux unités de mille, centaines, dizaines et unités.",
        "hint2_en": "7 thousands, 3 hundreds, 9 tens, 4 ones.",
        "hint2_fr": "7 unités de mille, 3 centaines, 9 dizaines, 4 unités.",
        "solution_en": "7 000 + 300 + 90 + 4 = 7 394.",
        "solution_fr": "7 000 + 300 + 90 + 4 = 7 394."
      },
      "challenge": {
        "id": "C1",
        "expectation": "B2.3",
        "workspace_type": "scratchpad",
        "prompt_en": "Storm Boss Bonus: 7 canopy beacons each emit 1 000 pings, and 400 backup pings are split evenly among 10 receivers. What is (7 × 1 000) + (400 ÷ 10)?",
        "prompt_fr": "Défi du Boss : 7 balises envoient 1 000 signaux chacune, et 400 signaux de secours sont partagés entre 10 récepteurs. Combien vaut (7 × 1 000) + (400 ÷ 10) ?",
        "input_type": "text",
        "answer": "7 040",
        "answer_fr": "7 040",
        "accept": [
          "7 040",
          "7040",
          "7,040"
        ],
        "hint1_en": "Calculate 7 × 1 000 first, then 400 ÷ 10.",
        "hint1_fr": "Calcule d’abord 7 × 1 000, puis 400 ÷ 10.",
        "hint2_en": "7 000 + 40 — watch the zero placeholder in the hundreds place!",
        "hint2_fr": "7 000 + 40 — attention au zéro de position aux centaines !",
        "solution_en": "7 × 1 000 = 7 000 and 400 ÷ 10 = 40. Together: 7 000 + 40 = 7 040.",
        "solution_fr": "7 × 1 000 = 7 000 et 400 ÷ 10 = 40. Ensemble : 7 000 + 40 = 7 040."
      },
      "guide": {
        "explain_en": "Grade 4 B2.3 connects mental multiplication (×10, ×100, ×1 000) and division (÷10) directly to place-value structure rather than superficial tricks. When students understand that digits shift left or right across columns, they are fully prepared for decimal tenths in Region 3.",
        "explain_fr": "L’attente B2.3 de 4e année relie le calcul mental (×10, ×100, ×1 000 et ÷10) à la valeur de position plutôt qu’à des astuces mécaniques. Comprendre le décalage des chiffres prépare directement les dixièmes décimaux de la Région 3.",
        "mistakes": [
          {
            "watch_en": "Saying 'stick a zero onto the end' without knowing why the digits' values changed.",
            "watch_fr": "Dire « on colle un zéro à la fin » sans comprendre comment la valeur des chiffres change.",
            "fix_en": "Ask: 'What column did the 3 tens move into after ×100?' Have the child draw a Th-H-T-O chart and slide each digit left.",
            "fix_fr": "Demande : « Dans quelle colonne se trouvent les 3 dizaines après ×100 ? » Fais glisser chaque chiffre sur un tableau UM-C-D-U."
          },
          {
            "watch_en": "Dropping internal zeros in numbers like 7 040 (writing 740) or forgetting ÷10 moves right.",
            "watch_fr": "Oublier un zéro interne comme dans 7 040 (écrire 740) ou confondre le sens de ÷10.",
            "fix_en": "Verify ÷10 answers using ×10 as an inverse check: if 6 700 ÷ 10 = 670, check that 670 × 10 = 6 700.",
            "fix_fr": "Vérifie ÷10 par l’opération inverse ×10 : si 6 700 ÷ 10 = 670, vérifie que 670 × 10 = 6 700."
          }
        ],
        "pre_hints_en": [
          "Picture the place-value columns: does multiplying by 100 shift digits left or right, and by how many columns?",
          "After dividing by 10, multiply your answer by 10 to verify you land back on the starting number."
        ],
        "pre_hints_fr": [
          "Visualise les colonnes de valeur de position : multiplier par 100 décale-t-il vers la gauche ou vers la droite ?",
          "Après avoir divisé par 10, multiplie ta réponse par 10 pour vérifier que tu retrouves le nombre de départ."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Place-Value Shifts / Décalages de valeur de position\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Place-Value Shifts / Décalages de valeur de position</text><text x=\"74\" y=\"89.0\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#F97316\">34 ×</text><text x=\"152.7\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">× 10 (← 1)</text><rect x=\"86.0\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#CCFBF1\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"152.7\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">34 × 10 = 340</text><text x=\"286.0\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">× 100 (← 2)</text><rect x=\"219.3\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"286.0\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">34 × 100 = 3 400</text><text x=\"419.3\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">× 1 000 (← 3)</text><rect x=\"352.7\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#FEF3C7\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"419.3\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">34 × 1 000 = 34 000</text><text x=\"270\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Digits shift left on the place-value chart | ÷10 shifts 1 place right!</text></svg>"
    },
    {
      "id": "M10",
      "week": 10,
      "region": "R2",
      "title_en": "Heavy Cargo Arrays: 2- & 3-Digit Multiplication",
      "title_fr": "Cargaison lourde : Multiplication à 2 et 3 chiffres",
      "expectations_taught": [
        "B2.5",
        "B2.2"
      ],
      "expectations_practised": [
        "B2.3",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "CN",
        "RR",
        "ST"
      ],
      "learning_skill": "Organization",
      "drone_link": null,
      "badge_code": "B10",
      "badge_en": "Cargo Array Architect",
      "badge_fr": "Architecte des aires de cargaison",
      "story_en": "Massive timber beams and battery packs are ready for the Canopy Airlift! Each heavy crate weighs hundreds of kilograms. Instead of guessing big products in your head, split numbers by place value inside an area model to build clean partial products you can add accurately.",
      "story_fr": "D’énormes poutres et caisses de batteries attendent le pont aérien de la canopée ! Chaque caisse pèse des centaines de kilogrammes. Décompose les grands nombres selon la valeur de position dans un modèle d’aire pour obtenir des produits partiels faciles à additionner.",
      "concept_en": "To multiply a 2- or 3-digit number by a 1-digit number (B2.5), decompose the larger factor into hundreds, tens, and ones. Draw a split rectangle (area model), multiply each part to find its partial product using known facts and ×10/×100 shifts, then add all partial products together.",
      "concept_fr": "Pour multiplier un nombre à 2 ou 3 chiffres par un nombre à 1 chiffre (B2.5), décompose le grand facteur en centaines, dizaines et unités. Trace un modèle d’aire découpé, calcule chaque produit partiel à l’aide des faits de base et des décalages ×10/×100, puis additionne tous les produits partiels.",
      "worked_example": {
        "problem_en": "4 airlift sleds each carry 236 kg of canopy gear. Find 236 × 4 using an area model.",
        "problem_fr": "4 traîneaux aériens transportent chacun 236 kg de matériel. Calcule 236 × 4 avec un modèle d’aire.",
        "steps_en": [
          "Decompose 236 by place value: 200 + 30 + 6.",
          "Multiply the hundreds box: 200 × 4 = 800.",
          "Multiply the tens box: 30 × 4 = 120.",
          "Multiply the ones box: 6 × 4 = 24.",
          "Add all partial products: 800 + 120 + 24 = 944 kg."
        ],
        "steps_fr": [
          "Décompose 236 selon la valeur de position : 200 + 30 + 6.",
          "Multiplie la case des centaines : 200 × 4 = 800.",
          "Multiplie la case des dizaines : 30 × 4 = 120.",
          "Multiplie la case des unités : 6 × 4 = 24.",
          "Additionne les produits partiels : 800 + 120 + 24 = 944 kg."
        ]
      },
      "diagram_spec": {
        "kind": "area_array",
        "mode": "split_box",
        "title": "Area Model / Modèle d’aire : 236 × 4",
        "left_label": "× 4",
        "boxes": [
          {
            "top": "200",
            "inside": "200 × 4 = 800",
            "color": "#CCFBF1"
          },
          {
            "top": "30",
            "inside": "30 × 4 = 120",
            "color": "#E0F2FE"
          },
          {
            "top": "6",
            "inside": "6 × 4 = 24",
            "color": "#FEF3C7"
          }
        ],
        "footer": "236 × 4 = 800 + 120 + 24 = 944"
      },
      "vocab": [
        [
          "area model",
          "modèle d’aire"
        ],
        [
          "partial products",
          "produits partiels"
        ],
        [
          "decompose",
          "décomposer"
        ],
        [
          "factor",
          "facteur"
        ]
      ],
      "fact_drop": {
        "focus_en": "Boss Facts Focus: 6×7, 6×8, 7×8, and 8×9 (untimed)",
        "focus_fr": "Faits « Boss » : 6×7, 6×8, 7×8 et 8×9 (sans chrono)",
        "strategy_en": "Use doubling (6×8 = double 3×8) or 10s minus 1 group (8×9 = 80 − 8)—calm and untimed.",
        "strategy_fr": "Utilise le doublement (6×8 = double de 3×8) ou 10 groupes moins 1 (8×9 = 80 − 8), sans chrono.",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 7 = ?",
            "prompt_fr": "6 × 7 = ?",
            "input_type": "text",
            "answer": "42",
            "answer_fr": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "Break 6 into 5 + 1.",
            "hint1_fr": "Décompose 6 en 5 + 1.",
            "hint2_en": "Think (5 × 7) + (1 × 7) = 35 + 7.",
            "hint2_fr": "Pense à (5 × 7) + (1 × 7) = 35 + 7.",
            "solution_en": "6 × 7 = 35 + 7 = 42.",
            "solution_fr": "6 × 7 = 35 + 7 = 42."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 8 = ?",
            "prompt_fr": "6 × 8 = ?",
            "input_type": "text",
            "answer": "48",
            "answer_fr": "48",
            "accept": [
              "48"
            ],
            "hint1_en": "Start from 3 × 8 or 5 × 8.",
            "hint1_fr": "Pars de 3 × 8 ou de 5 × 8.",
            "hint2_en": "Double 3 × 8 (= 24), or add (5 × 8) + 8 = 40 + 8.",
            "hint2_fr": "Double 3 × 8 (= 24), ou fais (5 × 8) + 8 = 40 + 8.",
            "solution_en": "6 × 8 = 48.",
            "solution_fr": "6 × 8 = 48."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × 8 = ?",
            "prompt_fr": "7 × 8 = ?",
            "input_type": "text",
            "answer": "56",
            "answer_fr": "56",
            "accept": [
              "56"
            ],
            "hint1_en": "Split 7 into 5 + 2.",
            "hint1_fr": "Décompose 7 en 5 + 2.",
            "hint2_en": "(5 × 8) + (2 × 8) = 40 + 16.",
            "hint2_fr": "(5 × 8) + (2 × 8) = 40 + 16.",
            "solution_en": "7 × 8 = 40 + 16 = 56.",
            "solution_fr": "7 × 8 = 40 + 16 = 56."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "8 × 9 = ?",
            "prompt_fr": "8 × 9 = ?",
            "input_type": "text",
            "answer": "72",
            "answer_fr": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Compare 9 groups of 8 with 10 groups of 8.",
            "hint1_fr": "Compare 9 groupes de 8 avec 10 groupes de 8.",
            "hint2_en": "Take (8 × 10) − 8 = 80 − 8.",
            "hint2_fr": "Calcule (8 × 10) − 8 = 80 − 8.",
            "solution_en": "8 × 9 = 80 − 8 = 72.",
            "solution_fr": "8 × 9 = 80 − 8 = 72."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "B2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "Split 47 into 40 + 7 to calculate 47 × 6.",
          "prompt_fr": "Décompose 47 en 40 + 7 pour calculer 47 × 6.",
          "input_type": "text",
          "answer": "282",
          "answer_fr": "282",
          "accept": [
            "282"
          ],
          "hint1_en": "Find the two partial products: 40 × 6 and 7 × 6.",
          "hint1_fr": "Trouve les deux produits partiels : 40 × 6 et 7 × 6.",
          "hint2_en": "40 × 6 = 240 and 7 × 6 = 42. Now add them!",
          "hint2_fr": "40 × 6 = 240 et 7 × 6 = 42. Additionne-les !",
          "solution_en": "47 × 6 = (40 × 6) + (7 × 6) = 240 + 42 = 282.",
          "solution_fr": "47 × 6 = (40 × 6) + (7 × 6) = 240 + 42 = 282."
        },
        {
          "id": "Q2",
          "expectation": "B2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "Use a 3-box area model (300 + 10 + 8) to compute 318 × 7.",
          "prompt_fr": "Utilise un modèle d’aire à 3 cases (300 + 10 + 8) pour calculer 318 × 7.",
          "input_type": "text",
          "answer": "2 226",
          "answer_fr": "2 226",
          "accept": [
            "2 226",
            "2226",
            "2,226"
          ],
          "hint1_en": "Compute 300 × 7, 10 × 7, and 8 × 7 separately.",
          "hint1_fr": "Calcule 300 × 7, 10 × 7 et 8 × 7 séparément.",
          "hint2_en": "2 100 + 70 + 56 = ?",
          "hint2_fr": "2 100 + 70 + 56 = ?",
          "solution_en": "318 × 7 = 2 100 + 70 + 56 = 2 226.",
          "solution_fr": "318 × 7 = 2 100 + 70 + 56 = 2 226."
        },
        {
          "id": "Q3",
          "expectation": "B2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "Which sum of partial products correctly represents 468 × 5 in an area model?",
          "prompt_fr": "Quelle somme de produits partiels représente correctement 468 × 5 dans un modèle d’aire ?",
          "input_type": "mc",
          "choices_en": [
            "2 000 + 300 + 40 = 2 340",
            "200 + 30 + 40 = 270",
            "2 000 + 60 + 40 = 2 100",
            "400 + 300 + 40 = 740"
          ],
          "choices_fr": [
            "2 000 + 300 + 40 = 2 340",
            "200 + 30 + 40 = 270",
            "2 000 + 60 + 40 = 2 100",
            "400 + 300 + 40 = 740"
          ],
          "answer": "2 000 + 300 + 40 = 2 340",
          "answer_fr": "2 000 + 300 + 40 = 2 340",
          "accept": [
            "2 000 + 300 + 40 = 2 340",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Decompose 468 into 400 + 60 + 8 and multiply every part by 5.",
          "hint1_fr": "Décompose 468 en 400 + 60 + 8 et multiplie chaque partie par 5.",
          "hint2_en": "400 × 5 = 2 000, 60 × 5 = 300, 8 × 5 = 40.",
          "hint2_fr": "400 × 5 = 2 000, 60 × 5 = 300, 8 × 5 = 40.",
          "solution_en": "(400 × 5) + (60 × 5) + (8 × 5) = 2 000 + 300 + 40 = 2 340.",
          "solution_fr": "(400 × 5) + (60 × 5) + (8 × 5) = 2 000 + 300 + 40 = 2 340."
        },
        {
          "id": "Q4",
          "expectation": "B2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "Each of 8 cargo pods holds 145 kg of timber. How many kilograms do all 8 pods hold? (145 × 8)",
          "prompt_fr": "Chacune des 8 nacelles transporte 145 kg de bois. Quelle masse totale transportent-elles ? (145 × 8)",
          "input_type": "text",
          "answer": "1 160",
          "answer_fr": "1 160",
          "accept": [
            "1 160",
            "1160",
            "1,160",
            "1 160 kg",
            "1160 kg"
          ],
          "hint1_en": "Break 145 into 100 + 40 + 5.",
          "hint1_fr": "Décompose 145 en 100 + 40 + 5.",
          "hint2_en": "(100 × 8) + (40 × 8) + (5 × 8) = 800 + 320 + 40.",
          "hint2_fr": "(100 × 8) + (40 × 8) + (5 × 8) = 800 + 320 + 40.",
          "solution_en": "800 + 320 + 40 = 1 160 kg.",
          "solution_fr": "800 + 320 + 40 = 1 160 kg."
        },
        {
          "id": "Q5",
          "expectation": "B2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "A zipline cable spool holds 67 m of steel wire. How many metres are on 100 spools? (67 × 100)",
          "prompt_fr": "Une bobine contient 67 m de câble d’acier. Combien de mètres y a-t-il sur 100 bobines ? (67 × 100)",
          "input_type": "text",
          "answer": "6 700",
          "answer_fr": "6 700",
          "accept": [
            "6 700",
            "6700",
            "6,700",
            "6 700 m",
            "6700 m"
          ],
          "hint1_en": "Apply your B2.3 place-value shift for ×100!",
          "hint1_fr": "Applique le décalage de valeur de position pour ×100 !",
          "hint2_en": "67 shifts 2 columns left on the place-value chart.",
          "hint2_fr": "67 se décale de 2 colonnes vers la gauche sur le tableau de valeur de position.",
          "solution_en": "67 × 100 = 6 700 m.",
          "solution_fr": "67 × 100 = 6 700 m."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "B2.5",
        "workspace_type": "dotgrid",
        "prompt_en": "Check What Stuck: Draw an area model to calculate 254 × 3.",
        "prompt_fr": "Vérifie ce qui est acquis : Trace un modèle d’aire pour calculer 254 × 3.",
        "input_type": "text",
        "answer": "762",
        "answer_fr": "762",
        "accept": [
          "762"
        ],
        "hint1_en": "Split 254 into 200 + 50 + 4.",
        "hint1_fr": "Décompose 254 en 200 + 50 + 4.",
        "hint2_en": "(200 × 3) + (50 × 3) + (4 × 3) = 600 + 150 + 12.",
        "hint2_fr": "(200 × 3) + (50 × 3) + (4 × 3) = 600 + 150 + 12.",
        "solution_en": "600 + 150 + 12 = 762.",
        "solution_fr": "600 + 150 + 12 = 762."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M09",
        "expectation": "B2.3",
        "workspace_type": "dotgrid",
        "prompt_en": "Rewind to M09: Mentally calculate 8 500 ÷ 10 by shifting digits on the place-value chart.",
        "prompt_fr": "Retour à M09 : Calcule mentalement 8 500 ÷ 10 en décalant les chiffres.",
        "input_type": "text",
        "answer": "850",
        "answer_fr": "850",
        "accept": [
          "850"
        ],
        "hint1_en": "Dividing by 10 shifts every digit 1 place to the right.",
        "hint1_fr": "Diviser par 10 décale chaque chiffre de 1 rang vers la droite.",
        "hint2_en": "8 thousands becomes 8 hundreds; 5 hundreds becomes 5 tens.",
        "hint2_fr": "8 unités de mille devient 8 centaines ; 5 centaines devient 5 dizaines.",
        "solution_en": "8 500 ÷ 10 = 850. Check: 850 × 10 = 8 500 ✔.",
        "solution_fr": "8 500 ÷ 10 = 850. Vérification : 850 × 10 = 8 500 ✔."
      },
      "challenge": {
        "id": "C1",
        "expectation": "B2.5",
        "workspace_type": "scratchpad",
        "prompt_en": "Storm Boss Bonus: 6 light drones carry 175 kg each, and 4 heavy drones carry 245 kg each. What is the combined mass in kg?",
        "prompt_fr": "Défi du Boss : 6 drones légers portent 175 kg chacun et 4 drones lourds portent 245 kg chacun. Quelle est la masse totale en kg ?",
        "input_type": "text",
        "answer": "2 030",
        "answer_fr": "2 030",
        "accept": [
          "2 030",
          "2030",
          "2,030",
          "2 030 kg",
          "2030 kg"
        ],
        "hint1_en": "Use two separate area models: 175 × 6 and 245 × 4.",
        "hint1_fr": "Fais deux modèles d’aire : 175 × 6 et 245 × 4.",
        "hint2_en": "175 × 6 = 600 + 420 + 30 = 1 050, and 245 × 4 = 800 + 160 + 20 = 980.",
        "hint2_fr": "175 × 6 = 600 + 420 + 30 = 1 050, et 245 × 4 = 800 + 160 + 20 = 980.",
        "solution_en": "1 050 + 980 = 2 030 kg combined.",
        "solution_fr": "1 050 + 980 = 2 030 kg au total."
      },
      "guide": {
        "explain_en": "The area model (B2.5) keeps multi-digit multiplication transparent and organized. Instead of memorizing carries blindly, students see that 236 × 4 is literally three smaller rectangles whose areas add up to 944.",
        "explain_fr": "Le modèle d’aire (B2.5) rend la multiplication à plusieurs chiffres visuelle et structurée. Au lieu de mémoriser des retenues à l’aveugle, l’élève voit que 236 × 4 correspond à trois rectangles dont on additionne les produits partiels.",
        "mistakes": [
          {
            "watch_en": "Treating 3 in 236 as '3' instead of '30' (writing 3 × 4 = 12 instead of 30 × 4 = 120).",
            "watch_fr": "Traiter le 3 de 236 comme « 3 » au lieu de « 30 » (écrire 3 × 4 = 12 au lieu de 120).",
            "fix_en": "Say the expanded form aloud first ('two hundred, thirty, six') before labeling the top of each box.",
            "fix_fr": "Fais lire la décomposition à voix haute (« deux cents, trente, six ») avant d’écrire en haut des cases."
          },
          {
            "watch_en": "Misaligning place-value columns when adding the partial products at the end.",
            "watch_fr": "Mal aligner les colonnes lors de l’addition finale des produits partiels.",
            "fix_en": "Line up ones under ones, tens under tens, and estimate first (200 × 4 ≈ 800) to check reasonableness.",
            "fix_fr": "Aligne unités sous unités et dizaines sous dizaines, et estime d’abord (200 × 4 ≈ 800)."
          }
        ],
        "pre_hints_en": [
          "How do we write the 3-digit number in expanded form (hundreds + tens + ones) across the top of our boxes?",
          "Estimate first by rounding to the nearest hundred—about how big should your final answer be?"
        ],
        "pre_hints_fr": [
          "Comment décomposer ce nombre en centaines + dizaines + unités au-dessus de tes cases ?",
          "Estime d’abord en arrondissant à la centaine près : quel ordre de grandeur attends-tu ?"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Area Model / Modèle d’aire : 236 × 4\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Area Model / Modèle d’aire : 236 × 4</text><text x=\"74\" y=\"89.0\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#F97316\">× 4</text><text x=\"152.7\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">200</text><rect x=\"86.0\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#CCFBF1\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"152.7\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">200 × 4 = 800</text><text x=\"286.0\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">30</text><rect x=\"219.3\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"286.0\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">30 × 4 = 120</text><text x=\"419.3\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">6</text><rect x=\"352.7\" y=\"50\" width=\"133.3\" height=\"68\" fill=\"#FEF3C7\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"419.3\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">6 × 4 = 24</text><text x=\"270\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">236 × 4 = 800 + 120 + 24 = 944</text></svg>"
    },
    {
      "id": "M11",
      "week": 11,
      "region": "R2",
      "title_en": "Squad Convoys: 2- & 3-Digit Division",
      "title_fr": "Convois d’escouade : Division à 2 et 3 chiffres",
      "expectations_taught": [
        "B2.6"
      ],
      "expectations_practised": [
        "B2.5",
        "B2.1",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CN",
        "ST"
      ],
      "learning_skill": "Collaboration",
      "drone_link": null,
      "badge_code": "B11",
      "badge_en": "Convoy Quotient Captain",
      "badge_fr": "Capitaine des quotients du convoi",
      "story_en": "Canopy ranger squads need supplies shared evenly across their convoys! By breaking a large dividend into friendly multiples of the divisor, you can find exact partial quotients—and always verify every division with multiplication!",
      "story_fr": "Les escouades de la canopée doivent partager leurs provisions en parts égales ! En découpant un grand dividende en multiples faciles du diviseur, tu trouves des quotients partiels exacts—et tu vérifies toujours chaque division par la multiplication !",
      "concept_en": "Division is the inverse of multiplication (B2.1). Using partial quotients (B2.6), split the dividend into friendly chunks that are easy multiples of the divisor (like 10×, 20×, or 30× the divisor), divide each chunk, and add the partial quotients. Check: quotient × divisor = dividend.",
      "concept_fr": "La division est l’opération inverse de la multiplication (B2.1). Avec les quotients partiels (B2.6), découpe le dividende en paquets faciles (multiples de 10×, 20× ou 30× du diviseur), divise chaque paquet puis additionne les quotients partiels. Vérifie : quotient × diviseur = dividende.",
      "worked_example": {
        "problem_en": "Share 156 trail beacons equally among 6 ranger squads (156 ÷ 6) using partial quotients.",
        "problem_fr": "Partage 156 balises également entre 6 escouades (156 ÷ 6) à l’aide de quotients partiels.",
        "steps_en": [
          "Look for a friendly multiple of 6 near 156: 20 × 6 = 120.",
          "First chunk: 120 ÷ 6 = 20 beacons per squad.",
          "Find what remains: 156 − 120 = 36.",
          "Second chunk: 36 ÷ 6 = 6 beacons per squad.",
          "Add partial quotients: 20 + 6 = 26. Verify with inverse: 26 × 6 = (20 × 6) + (6 × 6) = 120 + 36 = 156 ✔."
        ],
        "steps_fr": [
          "Cherche un multiple facile de 6 proche de 156 : 20 × 6 = 120.",
          "Premier paquet : 120 ÷ 6 = 20 balises par escouade.",
          "Calcule ce qui reste : 156 − 120 = 36.",
          "Deuxième paquet : 36 ÷ 6 = 6 balises par escouade.",
          "Additionne les quotients partiels : 20 + 6 = 26. Vérifie : 26 × 6 = 120 + 36 = 156 ✔."
        ]
      },
      "diagram_spec": {
        "kind": "area_array",
        "mode": "split_box",
        "title": "Partial Quotients / Quotients partiels : 156 ÷ 6",
        "left_label": "÷ 6",
        "boxes": [
          {
            "top": "120",
            "inside": "120 ÷ 6 = 20",
            "color": "#CCFBF1"
          },
          {
            "top": "36",
            "inside": "36 ÷ 6 = 6",
            "color": "#E0F2FE"
          }
        ],
        "footer": "156 ÷ 6 = 20 + 6 = 26  |  Verify / Vérifier : 26 × 6 = 156"
      },
      "vocab": [
        [
          "partial quotients",
          "quotients partiels"
        ],
        [
          "dividend",
          "dividende"
        ],
        [
          "divisor",
          "diviseur"
        ],
        [
          "inverse operation",
          "opération inverse"
        ]
      ],
      "fact_drop": {
        "focus_en": "Missing-Factor & Division Fact Families (72 ÷ 8, 63 ÷ 9, 56 ÷ 7, 54 ÷ 6) (untimed)",
        "focus_fr": "Facteur manquant et familles de division (72 ÷ 8, 63 ÷ 9, 56 ÷ 7, 54 ÷ 6) (sans chrono)",
        "strategy_en": "Turn every division into a missing-factor puzzle: 'Divisor × ? = Dividend.' Untimed!",
        "strategy_fr": "Transforme chaque division en facteur manquant : « Diviseur × ? = Dividende », sans chrono !",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "72 ÷ 8 = ?  (8 × ? = 72)",
            "prompt_fr": "72 ÷ 8 = ?  (8 × ? = 72)",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Think of the 8s multiplication family.",
            "hint1_fr": "Pense à la famille des faits de 8.",
            "hint2_en": "8 × 10 = 80, minus one 8 gives 72.",
            "hint2_fr": "8 × 10 = 80, moins 8 donne 72.",
            "solution_en": "72 ÷ 8 = 9 because 8 × 9 = 72.",
            "solution_fr": "72 ÷ 8 = 9 car 8 × 9 = 72."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "63 ÷ 9 = ?  (9 × ? = 63)",
            "prompt_fr": "63 ÷ 9 = ?  (9 × ? = 63)",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Use the 9s pattern (10× minus 1×).",
            "hint1_fr": "Utilise la régularité des 9 (10× moins 1×).",
            "hint2_en": "9 × 7 = 70 − 7 = 63.",
            "hint2_fr": "9 × 7 = 70 − 7 = 63.",
            "solution_en": "63 ÷ 9 = 7 because 9 × 7 = 63.",
            "solution_fr": "63 ÷ 9 = 7 car 9 × 7 = 63."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "56 ÷ 7 = ?  (7 × ? = 56)",
            "prompt_fr": "56 ÷ 7 = ?  (7 × ? = 56)",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Start with 7 × 5 = 35.",
            "hint1_fr": "Pars de 7 × 5 = 35.",
            "hint2_en": "56 − 35 = 21 = 7 × 3, so 5 + 3 = 8.",
            "hint2_fr": "56 − 35 = 21 = 7 × 3, donc 5 + 3 = 8.",
            "solution_en": "56 ÷ 7 = 5 + 3 = 8 because 7 × 8 = 56.",
            "solution_fr": "56 ÷ 7 = 5 + 3 = 8 car 7 × 8 = 56."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "54 ÷ 6 = ?  (6 × ? = 54)",
            "prompt_fr": "54 ÷ 6 = ?  (6 × ? = 54)",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Compare 54 to 6 × 10 = 60.",
            "hint1_fr": "Compare 54 à 6 × 10 = 60.",
            "hint2_en": "6 × 10 = 60, minus one 6 is 54.",
            "hint2_fr": "6 × 10 = 60, moins 6 donne 54.",
            "solution_en": "54 ÷ 6 = 9 because 6 × 9 = 54.",
            "solution_fr": "54 ÷ 6 = 9 car 6 × 9 = 54."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "B2.6",
          "workspace_type": "scratchpad",
          "prompt_en": "84 climbing harnesses are shared equally among 6 ranger squads. How many harnesses does each squad get? (84 ÷ 6)",
          "prompt_fr": "On partage 84 harnais également entre 6 escouades. Combien de harnais par escouade ? (84 ÷ 6)",
          "input_type": "text",
          "answer": "14",
          "answer_fr": "14",
          "accept": [
            "14"
          ],
          "hint1_en": "Take out 10 × 6 = 60 first!",
          "hint1_fr": "Retire d’abord le paquet facile 10 × 6 = 60 !",
          "hint2_en": "60 ÷ 6 = 10, leaving 84 − 60 = 24. Now divide 24 ÷ 6.",
          "hint2_fr": "60 ÷ 6 = 10, il reste 84 − 60 = 24. Divise maintenant 24 ÷ 6.",
          "solution_en": "(60 ÷ 6) + (24 ÷ 6) = 10 + 4 = 14 harnesses. Check: 14 × 6 = 84 ✔.",
          "solution_fr": "(60 ÷ 6) + (24 ÷ 6) = 10 + 4 = 14 harnais. Vérification : 14 × 6 = 84 ✔."
        },
        {
          "id": "Q2",
          "expectation": "B2.6",
          "workspace_type": "scratchpad",
          "prompt_en": "Use partial quotients to calculate 224 ÷ 7.",
          "prompt_fr": "Utilise les quotients partiels pour calculer 224 ÷ 7.",
          "input_type": "text",
          "answer": "32",
          "answer_fr": "32",
          "accept": [
            "32"
          ],
          "hint1_en": "Spot a multiple of 7 near 220: think 3 × 7 = 21, so 30 × 7 = 210!",
          "hint1_fr": "Repère un multiple de 7 proche de 220 : 3 × 7 = 21, donc 30 × 7 = 210 !",
          "hint2_en": "210 ÷ 7 = 30, leaving 224 − 210 = 14. Then 14 ÷ 7 = 2.",
          "hint2_fr": "210 ÷ 7 = 30, il reste 224 − 210 = 14. Puis 14 ÷ 7 = 2.",
          "solution_en": "(210 ÷ 7) + (14 ÷ 7) = 30 + 2 = 32. Check: 32 × 7 = 210 + 14 = 224 ✔.",
          "solution_fr": "(210 ÷ 7) + (14 ÷ 7) = 30 + 2 = 32. Vérification : 32 × 7 = 224 ✔."
        },
        {
          "id": "Q3",
          "expectation": "B2.6",
          "workspace_type": "dotgrid",
          "prompt_en": "Which friendly split uses partial quotients correctly to solve 312 ÷ 8?",
          "prompt_fr": "Quel découpage en quotients partiels résout correctement 312 ÷ 8 ?",
          "input_type": "mc",
          "choices_en": [
            "(240 ÷ 8) + (72 ÷ 8) = 30 + 9 = 39",
            "(300 ÷ 8) + (12 ÷ 8) = 30 + 2 = 32",
            "(240 ÷ 8) + (64 ÷ 8) = 30 + 8 = 38",
            "(320 ÷ 8) + (8 ÷ 8) = 40 + 1 = 41"
          ],
          "choices_fr": [
            "(240 ÷ 8) + (72 ÷ 8) = 30 + 9 = 39",
            "(300 ÷ 8) + (12 ÷ 8) = 30 + 2 = 32",
            "(240 ÷ 8) + (64 ÷ 8) = 30 + 8 = 38",
            "(320 ÷ 8) + (8 ÷ 8) = 40 + 1 = 41"
          ],
          "answer": "(240 ÷ 8) + (72 ÷ 8) = 30 + 9 = 39",
          "answer_fr": "(240 ÷ 8) + (72 ÷ 8) = 30 + 9 = 39",
          "accept": [
            "(240 ÷ 8) + (72 ÷ 8) = 30 + 9 = 39",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Check that the two dividend chunks add up to 312 AND are both multiples of 8.",
          "hint1_fr": "Vérifie que les deux paquets donnent bien 312 et sont des multiples de 8.",
          "hint2_en": "240 + 72 = 312; 240 ÷ 8 = 30 and 72 ÷ 8 = 9.",
          "hint2_fr": "240 + 72 = 312 ; 240 ÷ 8 = 30 et 72 ÷ 8 = 9.",
          "solution_en": "240 + 72 = 312, so (240 ÷ 8) + (72 ÷ 8) = 30 + 9 = 39. Verify: 39 × 8 = 312 ✔.",
          "solution_fr": "240 + 72 = 312, donc (240 ÷ 8) + (72 ÷ 8) = 30 + 9 = 39. Vérification : 39 × 8 = 312 ✔."
        },
        {
          "id": "Q4",
          "expectation": "B2.1",
          "workspace_type": "scratchpad",
          "prompt_en": "Multi-step convoy: 4 trucks each bring 108 solar lanterns. Rangers share ALL lanterns equally among 6 tree stations. How many lanterns does each station get?",
          "prompt_fr": "Problème à étapes : 4 camions apportent chacun 108 lanternes. On partage TOUTES les lanternes entre 6 stations. Combien par station ?",
          "input_type": "text",
          "answer": "72",
          "answer_fr": "72",
          "accept": [
            "72"
          ],
          "hint1_en": "Step 1: Find total lanterns (4 × 108). Step 2: Divide that total by 6.",
          "hint1_fr": "Étape 1 : Trouve le total (4 × 108). Étape 2 : Divise ce total par 6.",
          "hint2_en": "4 × 108 = 432. Now split 432 into 420 + 12 and divide by 6.",
          "hint2_fr": "4 × 108 = 432. Découpe 432 en 420 + 12 puis divise par 6.",
          "solution_en": "4 × 108 = 432 lanterns. 432 ÷ 6 = (420 ÷ 6) + (12 ÷ 6) = 70 + 2 = 72 lanterns. Check: 72 × 6 = 432 ✔.",
          "solution_fr": "4 × 108 = 432 lanternes. 432 ÷ 6 = (420 ÷ 6) + (12 ÷ 6) = 70 + 2 = 72. Vérification : 72 × 6 = 432 ✔."
        },
        {
          "id": "Q5",
          "expectation": "B2.6",
          "workspace_type": "scratchpad",
          "prompt_en": "Compute 344 ÷ 8 and verify with multiplication.",
          "prompt_fr": "Calcule 344 ÷ 8 et vérifie avec la multiplication.",
          "input_type": "text",
          "answer": "43",
          "answer_fr": "43",
          "accept": [
            "43"
          ],
          "hint1_en": "Start with 40 × 8 = 320!",
          "hint1_fr": "Commence avec 40 × 8 = 320 !",
          "hint2_en": "344 − 320 = 24, and 24 ÷ 8 = 3.",
          "hint2_fr": "344 − 320 = 24, et 24 ÷ 8 = 3.",
          "solution_en": "344 ÷ 8 = (320 ÷ 8) + (24 ÷ 8) = 40 + 3 = 43. Check: 43 × 8 = 344 ✔.",
          "solution_fr": "344 ÷ 8 = (320 ÷ 8) + (24 ÷ 8) = 40 + 3 = 43. Vérification : 43 × 8 = 344 ✔."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "B2.6",
        "workspace_type": "scratchpad",
        "prompt_en": "Check What Stuck: 175 m of zipline cable are cut into 5 equal sections. How many metres long is each section? (175 ÷ 5)",
        "prompt_fr": "Vérifie ce qui est acquis : On coupe 175 m de câble en 5 sections égales. Quelle est la longueur d’une section ? (175 ÷ 5)",
        "input_type": "text",
        "answer": "35",
        "answer_fr": "35",
        "accept": [
          "35",
          "35 m",
          "35m"
        ],
        "hint1_en": "Use 30 × 5 = 150 as your first friendly chunk.",
        "hint1_fr": "Utilise 30 × 5 = 150 comme premier paquet facile.",
        "hint2_en": "150 ÷ 5 = 30 and 25 ÷ 5 = 5.",
        "hint2_fr": "150 ÷ 5 = 30 et 25 ÷ 5 = 5.",
        "solution_en": "175 ÷ 5 = (150 ÷ 5) + (25 ÷ 5) = 30 + 5 = 35 m. Check: 35 × 5 = 175 ✔.",
        "solution_fr": "175 ÷ 5 = (150 ÷ 5) + (25 ÷ 5) = 30 + 5 = 35 m. Vérification : 35 × 5 = 175 ✔."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M10",
        "expectation": "B2.5",
        "workspace_type": "dotgrid",
        "prompt_en": "Rewind to M10: Use an area model to find 148 × 6.",
        "prompt_fr": "Retour à M10 : Utilise un modèle d’aire pour calculer 148 × 6.",
        "input_type": "text",
        "answer": "888",
        "answer_fr": "888",
        "accept": [
          "888"
        ],
        "hint1_en": "Split 148 into 100 + 40 + 8.",
        "hint1_fr": "Décompose 148 en 100 + 40 + 8.",
        "hint2_en": "600 + 240 + 48 = ?",
        "hint2_fr": "600 + 240 + 48 = ?",
        "solution_en": "148 × 6 = 600 + 240 + 48 = 888.",
        "solution_fr": "148 × 6 = 600 + 240 + 48 = 888."
      },
      "challenge": {
        "id": "C1",
        "expectation": "B2.6",
        "workspace_type": "scratchpad",
        "prompt_en": "Storm Boss Bonus: A canopy depot stores 3 crates of 112 water filters each. They share ALL filters equally among 8 outpost huts. How many filters does each hut get?",
        "prompt_fr": "Défi du Boss : Un dépôt contient 3 caisses de 112 filtres chacune. On distribue TOUS les filtres également entre 8 postes. Combien de filtres par poste ?",
        "input_type": "text",
        "answer": "42",
        "answer_fr": "42",
        "accept": [
          "42"
        ],
        "hint1_en": "First multiply 3 × 112, then divide the total by 8.",
        "hint1_fr": "Calcule d’abord 3 × 112, puis divise le total par 8.",
        "hint2_en": "3 × 112 = 336. Split 336 into 320 + 16 to divide by 8.",
        "hint2_fr": "3 × 112 = 336. Découpe 336 en 320 + 16 pour diviser par 8.",
        "solution_en": "3 × 112 = 336 filters. 336 ÷ 8 = (320 ÷ 8) + (16 ÷ 8) = 40 + 2 = 42 filters. Check: 42 × 8 = 336 ✔.",
        "solution_fr": "3 × 112 = 336 filtres. 336 ÷ 8 = (320 ÷ 8) + (16 ÷ 8) = 40 + 2 = 42 filtres. Vérification : 42 × 8 = 336 ✔."
      },
      "guide": {
        "explain_en": "Partial quotients (B2.6) empower Grade 4 learners to divide 2- and 3-digit numbers using number sense instead of memorizing rigid long-division steps prematurely. Every division here is exact (fractional remainders arrive in Region 3 M18) and checked by inverse multiplication.",
        "explain_fr": "Les quotients partiels (B2.6) permettent aux élèves de 4e année de diviser des nombres à 2 et 3 chiffres grâce au sens du nombre plutôt qu’à un algorithme rigide. Toutes les divisions ici sont exactes (les restes en fractions arrivent en M18) et vérifiées par la multiplication.",
        "mistakes": [
          {
            "watch_en": "Stopping after subtracting the first chunk (forgetting the remaining part, e.g., 156 − 120 = 36).",
            "watch_fr": "S’arrêter après le premier paquet sans diviser le reste (ex. : oublier 36 dans 156 ÷ 6).",
            "fix_en": "Keep a running 'Left to share' column until you reach 0, then add every partial quotient.",
            "fix_fr": "Garde une colonne « Ce qu’il reste à partager » jusqu’à 0, puis additionne tous les quotients partiels."
          },
          {
            "watch_en": "Swapping dividend and divisor or forgetting to verify the quotient.",
            "watch_fr": "Inverser dividende et diviseur ou oublier de vérifier le quotient.",
            "fix_en": "Always run the quick check: quotient × divisor must equal the dividend.",
            "fix_fr": "Fais toujours la vérification : quotient × diviseur doit redonner le dividende."
          }
        ],
        "pre_hints_en": [
          "What big, easy multiple of the divisor (10×, 20×, 30×, 40×) fits inside this dividend?",
          "Multiply your answer by the divisor right away—does it get you back to the starting total?"
        ],
        "pre_hints_fr": [
          "Quel grand multiple facile du diviseur (10×, 20×, 30×, 40×) entre dans ce dividende ?",
          "Multiplie tout de suite ta réponse par le diviseur : retrouves-tu exactement le total de départ ?"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Partial Quotients / Quotients partiels : 156 ÷ 6\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Partial Quotients / Quotients partiels : 156 ÷ 6</text><text x=\"74\" y=\"89.0\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#F97316\">÷ 6</text><text x=\"186.0\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">120</text><rect x=\"86.0\" y=\"50\" width=\"200.0\" height=\"68\" fill=\"#CCFBF1\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"186.0\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">120 ÷ 6 = 20</text><text x=\"386.0\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">36</text><rect x=\"286.0\" y=\"50\" width=\"200.0\" height=\"68\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"386.0\" y=\"88.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">36 ÷ 6 = 6</text><text x=\"270\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">156 ÷ 6 = 20 + 6 = 26  |  Verify / Vérifier : 26 × 6 = 156</text></svg>"
    },
    {
      "id": "M12",
      "week": 12,
      "region": "R2",
      "title_en": "Mystery Crates: Variables & Balance Equations",
      "title_fr": "Caisses mystères : Variables et équations en équilibre",
      "expectations_taught": [
        "C2.1",
        "C2.2"
      ],
      "expectations_practised": [
        "B2.6",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CM",
        "RR"
      ],
      "learning_skill": "Responsibility",
      "drone_link": null,
      "badge_code": "B12",
      "badge_en": "Balance Equation Sleuth",
      "badge_fr": "Détective des équations en équilibre",
      "story_en": "Sealed mystery crates have arrived at the Canopy Weigh-Station! Each crate holds an unknown number—represented by a variable like n, k, or m. Keep both sides of the balance beam equal to solve equations up to 50, and ALWAYS verify by substitution!",
      "story_fr": "Des caisses mystères scellées arrivent à la balance de la canopée ! Chaque caisse contient une quantité inconnue représentée par une variable comme n, k ou m. Garde les deux plateaux en équilibre pour résoudre des équations jusqu’à 50, et vérifie TOUJOURS par substitution !",
      "concept_en": "A variable (C2.1) is a letter or symbol representing an unknown value in an expression (like n + 17) or equation (like n + 17 = 42). The equals sign (=) means both sides have the exact same value. To solve equations up to 50 (C2.2), use inverse operations or balance reasoning—then verify by substitution: plug your number back in for the variable to confirm Left Side = Right Side.",
      "concept_fr": "Une variable (C2.1) est une lettre ou un symbole représentant une valeur inconnue dans une expression (comme n + 17) ou une équation (comme n + 17 = 42). Le signe = signifie que les deux côtés ont la même valeur. Pour résoudre jusqu’à 50 (C2.2), utilise l’opération inverse, puis vérifie par substitution : remplace la variable par ta valeur pour confirmer que Gauche = Droite.",
      "worked_example": {
        "problem_en": "A mystery crate n plus a 17 kg pack balances 42 kg: n + 17 = 42. Solve for n and verify by substitution.",
        "problem_fr": "Une caisse mystère n plus un sac de 17 kg équilibre 42 kg : n + 17 = 42. Trouve n et vérifie par substitution.",
        "steps_en": [
          "Read the equation: n + 17 = 42 (both sides must stay balanced).",
          "Remove 17 from both sides using the inverse operation: n = 42 − 17.",
          "Calculate: 42 − 17 = 25, so n = 25.",
          "Verify by substitution (replace n with 25): 25 + 17 = 42. Both sides equal 42 ✔!"
        ],
        "steps_fr": [
          "Lis l’équation : n + 17 = 42 (les deux côtés doivent rester en équilibre).",
          "Retire 17 des deux côtés par l’opération inverse : n = 42 − 17.",
          "Calcule : 42 − 17 = 25, donc n = 25.",
          "Vérifie par substitution (remplace n par 25) : 25 + 17 = 42. Les deux côtés valent 42 ✔ !"
        ]
      },
      "diagram_spec": {
        "kind": "balance_ineq",
        "mode": "balance",
        "title": "Balance Equation / Équation en équilibre : n + 17 = 42",
        "left": "n + 17",
        "right": "42",
        "footer": "Left = Right | Verify / Vérifier par substitution : 25 + 17 = 42 ✔"
      },
      "vocab": [
        [
          "variable",
          "variable"
        ],
        [
          "equation",
          "équation"
        ],
        [
          "expression",
          "expression"
        ],
        [
          "verify by substitution",
          "vérifier par substitution"
        ]
      ],
      "fact_drop": {
        "focus_en": "Equation Fact Puzzles (e.g., 7 × n = 56) (untimed)",
        "focus_fr": "Faits en équations (ex. : 7 × n = 56) (sans chrono)",
        "strategy_en": "Use inverse facts and immediately plug your answer back in to verify! Untimed.",
        "strategy_fr": "Utilise l’opération inverse et substitue ta réponse pour vérifier, sans chrono !",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × n = 56. What is n?",
            "prompt_fr": "7 × n = 56. Que vaut n ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Use the inverse of ×7.",
            "hint1_fr": "Utilise l’opération inverse de ×7.",
            "hint2_en": "Think 56 ÷ 7 = ?",
            "hint2_fr": "Pense à 56 ÷ 7 = ?",
            "solution_en": "n = 8. Verify: 7 × 8 = 56 ✔.",
            "solution_fr": "n = 8. Vérification : 7 × 8 = 56 ✔."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × m = 48. What is m?",
            "prompt_fr": "6 × m = 48. Que vaut m ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Use the inverse of ×6.",
            "hint1_fr": "Utilise l’opération inverse de ×6.",
            "hint2_en": "Think 48 ÷ 6 = ?",
            "hint2_fr": "Pense à 48 ÷ 6 = ?",
            "solution_en": "m = 8. Verify: 6 × 8 = 48 ✔.",
            "solution_fr": "m = 8. Vérification : 6 × 8 = 48 ✔."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "9 × k = 63. What is k?",
            "prompt_fr": "9 × k = 63. Que vaut k ?",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Use the inverse of ×9.",
            "hint1_fr": "Utilise l’opération inverse de ×9.",
            "hint2_en": "Think 63 ÷ 9 = ?",
            "hint2_fr": "Pense à 63 ÷ 9 = ?",
            "solution_en": "k = 7. Verify: 9 × 7 = 63 ✔.",
            "solution_fr": "k = 7. Vérification : 9 × 7 = 63 ✔."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "n ÷ 7 = 7. What is n?",
            "prompt_fr": "n ÷ 7 = 7. Que vaut n ?",
            "input_type": "text",
            "answer": "49",
            "answer_fr": "49",
            "accept": [
              "49"
            ],
            "hint1_en": "Undo ÷7 with multiplication.",
            "hint1_fr": "Annule ÷7 par la multiplication.",
            "hint2_en": "Inverse of ÷7 is ×7: 7 × 7 = ?",
            "hint2_fr": "L’inverse de ÷7 est ×7 : 7 × 7 = ?",
            "solution_en": "n = 49. Verify: 49 ÷ 7 = 7 ✔.",
            "solution_fr": "n = 49. Vérification : 49 ÷ 7 = 7 ✔."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "C2.1",
          "workspace_type": "scratchpad",
          "prompt_en": "In the crate equation 18 + b = 45, what does the letter b represent?",
          "prompt_fr": "Dans l’équation 18 + b = 45, que représente la lettre b ?",
          "input_type": "mc",
          "choices_en": [
            "A variable: a symbol standing for an unknown number (here b = 27).",
            "An equals sign showing both sides match.",
            "Always the number 2 because b is the second letter.",
            "The word 'boxes' multiplied by 18."
          ],
          "choices_fr": [
            "Une variable : un symbole représentant un nombre inconnu (ici b = 27).",
            "Un signe égal montrant que les deux côtés correspondent.",
            "Toujours le nombre 2 parce que b est la deuxième lettre.",
            "Le mot « boîtes » multiplié par 18."
          ],
          "answer": "A variable: a symbol standing for an unknown number (here b = 27).",
          "answer_fr": "Une variable : un symbole représentant un nombre inconnu (ici b = 27).",
          "accept": [
            "A variable: a symbol standing for an unknown number (here b = 27).",
            "Une variable : un symbole représentant un nombre inconnu (ici b = 27).",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Letters in equations hold the place of an unknown quantity.",
          "hint1_fr": "Les lettres dans les équations remplacent une quantité inconnue.",
          "hint2_en": "b is a variable; 18 + 27 = 45 ✔.",
          "hint2_fr": "b est une variable ; 18 + 27 = 45 ✔.",
          "solution_en": "b is a variable representing the unknown value 27. Verify: 18 + 27 = 45 ✔.",
          "solution_fr": "b est une variable représentant la valeur inconnue 27. Vérification : 18 + 27 = 45 ✔."
        },
        {
          "id": "Q2",
          "expectation": "C2.2",
          "workspace_type": "scratchpad",
          "prompt_en": "Solve for n and verify by substitution: n + 19 = 46.",
          "prompt_fr": "Résous pour trouver n et vérifie par substitution : n + 19 = 46.",
          "input_type": "text",
          "answer": "27",
          "answer_fr": "27",
          "accept": [
            "27"
          ],
          "hint1_en": "Subtract 19 from 46 to undo +19.",
          "hint1_fr": "Soustrais 19 de 46 pour annuler +19.",
          "hint2_en": "46 − 20 = 26, then add 1 back → 27. Check 27 + 19!",
          "hint2_fr": "46 − 20 = 26, puis ajoute 1 → 27. Vérifie 27 + 19 !",
          "solution_en": "n = 46 − 19 = 27. Verify by substitution: 27 + 19 = 46 ✔.",
          "solution_fr": "n = 46 − 19 = 27. Vérifier par substitution : 27 + 19 = 46 ✔."
        },
        {
          "id": "Q3",
          "expectation": "C2.2",
          "workspace_type": "scratchpad",
          "prompt_en": "A supply chest starts with 48 flares. After sending k flares, 19 remain: 48 − k = 19. Solve for k and verify.",
          "prompt_fr": "Un coffre contient 48 fusées. Après l’envoi de k fusées, il en reste 19 : 48 − k = 19. Trouve k et vérifie.",
          "input_type": "text",
          "answer": "29",
          "answer_fr": "29",
          "accept": [
            "29"
          ],
          "hint1_en": "How much must you take away from 48 to land on 19?",
          "hint1_fr": "Combien faut-il enlever à 48 pour obtenir 19 ?",
          "hint2_en": "k = 48 − 19. Test your answer in 48 − k = 19.",
          "hint2_fr": "k = 48 − 19. Teste ta réponse dans 48 − k = 19.",
          "solution_en": "k = 48 − 19 = 29. Verify by substitution: 48 − 29 = 19 ✔.",
          "solution_fr": "k = 48 − 19 = 29. Vérifier par substitution : 48 − 29 = 19 ✔."
        },
        {
          "id": "Q4",
          "expectation": "C2.2",
          "workspace_type": "scratchpad",
          "prompt_en": "4 identical mystery crates balance 48 kg: 4 × m = 48. Find m and verify by substitution.",
          "prompt_fr": "4 caisses identiques équilibrent 48 kg : 4 × m = 48. Trouve m et vérifie par substitution.",
          "input_type": "text",
          "answer": "12",
          "answer_fr": "12",
          "accept": [
            "12"
          ],
          "hint1_en": "Use the inverse of ×4: divide 48 by 4.",
          "hint1_fr": "Utilise l’inverse de ×4 : divise 48 par 4.",
          "hint2_en": "48 ÷ 4 = (40 ÷ 4) + (8 ÷ 4).",
          "hint2_fr": "48 ÷ 4 = (40 ÷ 4) + (8 ÷ 4).",
          "solution_en": "m = 48 ÷ 4 = 12. Verify by substitution: 4 × 12 = 48 ✔.",
          "solution_fr": "m = 48 ÷ 4 = 12. Vérifier par substitution : 4 × 12 = 48 ✔."
        },
        {
          "id": "Q5",
          "expectation": "C2.2",
          "workspace_type": "scratchpad",
          "prompt_en": "A ranger claims c = 18 solves c + 15 = 34. What happens when you verify by substitution?",
          "prompt_fr": "Un éclaireur affirme que c = 18 résout c + 15 = 34. Que montre la vérification par substitution ?",
          "input_type": "mc",
          "choices_en": [
            "18 + 15 = 33, which ≠ 34, so c = 18 is incorrect (true solution is c = 19).",
            "18 + 15 = 34, so c = 18 is verified as correct.",
            "18 × 15 = 270, so c = 18 is verified.",
            "34 − 18 = 16, which proves c = 18 works."
          ],
          "choices_fr": [
            "18 + 15 = 33 ≠ 34, donc c = 18 est faux (la vraie solution est c = 19).",
            "18 + 15 = 34, donc c = 18 est vérifié.",
            "18 × 15 = 270, donc c = 18 fonctionne.",
            "34 − 18 = 16, ce qui prouve que c = 18 est exact."
          ],
          "answer": "18 + 15 = 33, which ≠ 34, so c = 18 is incorrect (true solution is c = 19).",
          "answer_fr": "18 + 15 = 33 ≠ 34, donc c = 18 est faux (la vraie solution est c = 19).",
          "accept": [
            "18 + 15 = 33, which ≠ 34, so c = 18 is incorrect (true solution is c = 19).",
            "18 + 15 = 33 ≠ 34, donc c = 18 est faux (la vraie solution est c = 19).",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Replace c with 18 on the left side and add 18 + 15.",
          "hint1_fr": "Remplace c par 18 à gauche et calcule 18 + 15.",
          "hint2_en": "18 + 15 = 33. Does 33 equal 34?",
          "hint2_fr": "18 + 15 = 33. Est-ce que 33 égale 34 ?",
          "solution_en": "Substituting c = 18 gives 18 + 15 = 33 ≠ 34. Verification caught the error! The true solution is c = 19 (19 + 15 = 34 ✔).",
          "solution_fr": "Substituer c = 18 donne 18 + 15 = 33 ≠ 34. La vérification repère l’erreur : c = 19 (19 + 15 = 34 ✔)."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "C2.2",
        "workspace_type": "scratchpad",
        "prompt_en": "Check What Stuck: Solve for p and verify by substitution: 45 ÷ p = 9.",
        "prompt_fr": "Vérifie ce qui est acquis : Trouve p et vérifie par substitution : 45 ÷ p = 9.",
        "input_type": "text",
        "answer": "5",
        "answer_fr": "5",
        "accept": [
          "5"
        ],
        "hint1_en": "Ask: 9 × p = 45.",
        "hint1_fr": "Demande-toi : 9 × p = 45.",
        "hint2_en": "Divide 45 ÷ 9, then test 45 ÷ p.",
        "hint2_fr": "Calcule 45 ÷ 9, puis teste 45 ÷ p.",
        "solution_en": "p = 5. Verify by substitution: 45 ÷ 5 = 9 ✔.",
        "solution_fr": "p = 5. Vérifier par substitution : 45 ÷ 5 = 9 ✔."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M11",
        "expectation": "B2.6",
        "workspace_type": "scratchpad",
        "prompt_en": "Rewind to M11: 192 power cells are shared equally into 6 packs. How many cells per pack? (192 ÷ 6)",
        "prompt_fr": "Retour à M11 : On partage 192 piles également en 6 paquets. Combien de piles par paquet ? (192 ÷ 6)",
        "input_type": "text",
        "answer": "32",
        "answer_fr": "32",
        "accept": [
          "32"
        ],
        "hint1_en": "Take 30 × 6 = 180 first!",
        "hint1_fr": "Prends d’abord 30 × 6 = 180 !",
        "hint2_en": "(180 ÷ 6) + (12 ÷ 6) = 30 + 2.",
        "hint2_fr": "(180 ÷ 6) + (12 ÷ 6) = 30 + 2.",
        "solution_en": "192 ÷ 6 = 32 cells per pack. Verify: 32 × 6 = 192 ✔.",
        "solution_fr": "192 ÷ 6 = 32 piles par paquet. Vérification : 32 × 6 = 192 ✔."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C2.2",
        "workspace_type": "scratchpad",
        "prompt_en": "Storm Boss Bonus: On the canopy balance, 3 equal mystery crates plus a 14 kg stone balance 50 kg total: 3 × x + 14 = 50. Find x and verify!",
        "prompt_fr": "Défi du Boss : Sur la balance, 3 caisses égales plus une pierre de 14 kg équilibrent 50 kg : 3 × x + 14 = 50. Trouve x et vérifie !",
        "input_type": "text",
        "answer": "12",
        "answer_fr": "12",
        "accept": [
          "12"
        ],
        "hint1_en": "First remove the 14 kg stone from both sides: 50 − 14 = 36.",
        "hint1_fr": "Retire d’abord la pierre de 14 kg des deux côtés : 50 − 14 = 36.",
        "hint2_en": "Now 3 × x = 36. Divide 36 by 3, then verify 3 × x + 14 = 50!",
        "hint2_fr": "Il reste 3 × x = 36. Divise 36 par 3, puis vérifie 3 × x + 14 = 50 !",
        "solution_en": "3 × x = 50 − 14 = 36, so x = 36 ÷ 3 = 12. Verify by substitution: 3 × 12 + 14 = 36 + 14 = 50 ✔.",
        "solution_fr": "3 × x = 50 − 14 = 36, donc x = 36 ÷ 3 = 12. Vérifier par substitution : 3 × 12 + 14 = 50 ✔."
      },
      "guide": {
        "explain_en": "In Ontario Grade 4 (C2.1, C2.2), students treat '=' as a balance scale ('the same value as'), not 'put the answer next'. All C2.2 equations use whole numbers up to 50 and explicitly require verifying the solution by substituting it back into the original equation.",
        "explain_fr": "En 4e année (C2.1, C2.2), le signe = signifie « a la même valeur que », comme une balance en équilibre. Toutes les équations C2.2 utilisent des nombres naturels jusqu’à 50 et exigent de vérifier la solution par substitution.",
        "mistakes": [
          {
            "watch_en": "Adding instead of subtracting in equations like n + 19 = 46 (writing n = 46 + 19 = 65).",
            "watch_fr": "Additionner au lieu de soustraire dans n + 19 = 46 (écrire n = 65).",
            "fix_en": "Require substitution right away: 'Does 65 + 19 equal 46? No, 84 ≠ 46!' Substitution makes wrong operations obvious.",
            "fix_fr": "Demande tout de suite de vérifier par substitution : « 65 + 19 vaut 84, pas 46 ! »"
          },
          {
            "watch_en": "Solving 48 − k = 19 by adding 48 + 19 instead of finding the missing subtrahend.",
            "watch_fr": "Résoudre 48 − k = 19 en faisant 48 + 19 au lieu de 48 − 19.",
            "fix_en": "Use a part-whole bar: 48 is the whole, 19 and k are the parts, so k = 48 − 19 = 29.",
            "fix_fr": "Dessine un schéma tout-parties : 48 est le tout, 19 et k sont les parties, donc k = 48 − 19 = 29."
          }
        ],
        "pre_hints_en": [
          "Remember the balance beam: if you know the total and one part, which inverse operation reveals the mystery crate?",
          "Before locking in your answer, substitute it back in place of the letter—do both sides match?"
        ],
        "pre_hints_fr": [
          "Pense à la balance : si tu connais le total et une partie, quelle opération inverse révèle la caisse mystère ?",
          "Avant de valider ta réponse, remplace la lettre par ton nombre : les deux côtés sont-ils égaux ?"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Balance Equation / Équation en équilibre : n + 17 = 42\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Balance Equation / Équation en équilibre : n + 17 = 42</text><polygon points=\"270,118 248,144 292,144\" fill=\"#0D2238\"/><line x1=\"120\" y1=\"114\" x2=\"420\" y2=\"114\" stroke=\"#0D2238\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"92\" y=\"64\" width=\"128\" height=\"44\" rx=\"8\" fill=\"#CCFBF1\" stroke=\"#0EA5A4\" stroke-width=\"2\"/><text x=\"156\" y=\"92\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0D2238\">n + 17</text><rect x=\"320\" y=\"64\" width=\"128\" height=\"44\" rx=\"8\" fill=\"#FFEDD5\" stroke=\"#F97316\" stroke-width=\"2\"/><text x=\"384\" y=\"92\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0D2238\">42</text><circle cx=\"270\" cy=\"86\" r=\"14\" fill=\"#0D2238\"/><text x=\"270\" y=\"91\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\">=</text><text x=\"270\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0D2238\">Left = Right | Verify / Vérifier par substitution : 25 + 17 = 42 ✔</text></svg>"
    },
    {
      "id": "M13",
      "week": 13,
      "region": "R2",
      "title_en": "Safe-Zone Shields: Inequalities & Number-Line Graphs",
      "title_fr": "Boucliers de zone sûre : Inégalités et droites numériques",
      "expectations_taught": [
        "C2.3"
      ],
      "expectations_practised": [
        "C2.1",
        "C2.2",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CM",
        "RR"
      ],
      "learning_skill": "Self-Regulation",
      "drone_link": null,
      "badge_code": "B13",
      "badge_en": "Safe-Zone Shield Sentinel",
      "badge_fr": "Sentinelle des inégalités",
      "story_en": "Canopy suspension bridges have strict weight limits! An inequality uses <, >, ≤, or ≥ to show a whole family of safe numbers rather than just one answer. Solve addition/subtraction inequalities up to 20, verify boundary values by substitution, and graph every safe whole number on a number line!",
      "story_fr": "Les ponts suspendus de la canopée ont des limites strictes ! Une inégalité utilise <, >, ≤ ou ≥ pour représenter toute une famille de solutions. Résous des inégalités (+/− jusqu’à 20), vérifie par substitution et représente les nombres naturels sur une droite numérique !",
      "concept_en": "An inequality (C2.3) compares two expressions that do not have to be equal: < (less than), > (greater than), ≤ (less than or equal to), and ≥ (greater than or equal to). For whole numbers (0, 1, 2, ...), solve the boundary first, ALWAYS verify boundary values by substitution, and plot every valid whole number as a solid dot on a number line.",
      "concept_fr": "Une inégalité (C2.3) compare deux expressions : < (inférieur à), > (supérieur à), ≤ (inférieur ou égal à) et ≥ (supérieur ou égal à). Avec les nombres naturels (0, 1, 2, ...), trouve la frontière, vérifie TOUJOURS par substitution (y compris à la limite) et trace les points sur la droite numérique.",
      "worked_example": {
        "problem_en": "Solve x + 4 < 11 for whole numbers x, verify by substitution, and graph on a number line.",
        "problem_fr": "Résous l’inégalité x + 4 < 11 pour des nombres naturels x, vérifie par substitution et trace la droite.",
        "steps_en": [
          "Solve the boundary equation first: ? + 4 = 11 gives 7.",
          "Because the symbol is strictly less than (<), 7 + 4 = 11 is NOT less than 11 (✘).",
          "Verify x = 6 by substitution: 6 + 4 = 10 < 11 ✔ (works!). All smaller whole numbers down to 0 also work.",
          "Graph solid green dots at {0, 1, 2, 3, 4, 5, 6} on the number line."
        ],
        "steps_fr": [
          "Résous d’abord la frontière : ? + 4 = 11 donne 7.",
          "Comme le symbole est strictement inférieur (<), 7 + 4 = 11 n’est PAS inférieur à 11 (✘).",
          "Vérifie x = 6 par substitution : 6 + 4 = 10 < 11 ✔ (valide !). Tous les entiers de 0 à 6 conviennent.",
          "Trace des points verts sur {0, 1, 2, 3, 4, 5, 6} sur la droite numérique."
        ]
      },
      "diagram_spec": {
        "kind": "balance_ineq",
        "mode": "inequality",
        "title": "Number-Line Inequality / Inégalité sur droite : x + 4 < 11",
        "max_n": 12,
        "valid_max": 6,
        "footer": "x + 4 < 11  →  Whole numbers / Entiers x ∈ {0, 1, 2, 3, 4, 5, 6}"
      },
      "vocab": [
        [
          "inequality",
          "inégalité"
        ],
        [
          "solution set",
          "ensemble-solution"
        ],
        [
          "number line",
          "droite numérique"
        ],
        [
          "verify by substitution",
          "vérifier par substitution"
        ]
      ],
      "fact_drop": {
        "focus_en": "Mixed 3s, 6s, 7s, and 9s Fact Fluency (untimed)",
        "focus_fr": "Maîtrise mixte des faits de 3, 6, 7 et 9 (sans chrono)",
        "strategy_en": "Connect 3s → double for 6s; use 5s + 2s for 7s; use 10s − 1 group for 9s. Untimed!",
        "strategy_fr": "Relie 3× → double pour 6× ; 5× + 2× pour 7× ; 10× − 1 groupe pour 9×, sans chrono !",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "3 × 9 = ?",
            "prompt_fr": "3 × 9 = ?",
            "input_type": "text",
            "answer": "27",
            "answer_fr": "27",
            "accept": [
              "27"
            ],
            "hint1_en": "Use 3 × 10 first.",
            "hint1_fr": "Utilise d’abord 3 × 10.",
            "hint2_en": "3 × 10 − 3 = 30 − 3.",
            "hint2_fr": "3 × 10 − 3 = 30 − 3.",
            "solution_en": "3 × 9 = 27.",
            "solution_fr": "3 × 9 = 27."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 7 = ?",
            "prompt_fr": "6 × 7 = ?",
            "input_type": "text",
            "answer": "42",
            "answer_fr": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "Relate 6s to 3s.",
            "hint1_fr": "Relie les 6× aux 3×.",
            "hint2_en": "Double 3 × 7 (= 21).",
            "hint2_fr": "Double 3 × 7 (= 21).",
            "solution_en": "6 × 7 = 42.",
            "solution_fr": "6 × 7 = 42."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "7 × 9 = ?",
            "prompt_fr": "7 × 9 = ?",
            "input_type": "text",
            "answer": "63",
            "answer_fr": "63",
            "accept": [
              "63"
            ],
            "hint1_en": "Compare 9 groups of 7 to 10 groups of 7.",
            "hint1_fr": "Compare 9 groupes de 7 à 10 groupes de 7.",
            "hint2_en": "7 × 10 − 7 = 70 − 7.",
            "hint2_fr": "7 × 10 − 7 = 70 − 7.",
            "solution_en": "7 × 9 = 63.",
            "solution_fr": "7 × 9 = 63."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "54 ÷ 9 = ?",
            "prompt_fr": "54 ÷ 9 = ?",
            "input_type": "text",
            "answer": "6",
            "answer_fr": "6",
            "accept": [
              "6"
            ],
            "hint1_en": "Turn division into a 9s multiplication puzzle.",
            "hint1_fr": "Transforme en multiplication par 9.",
            "hint2_en": "9 × ? = 54 (try 60 − 6).",
            "hint2_fr": "9 × ? = 54 (essaie 60 − 6).",
            "solution_en": "54 ÷ 9 = 6 because 9 × 6 = 54.",
            "solution_fr": "54 ÷ 9 = 6 car 9 × 6 = 54."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "C2.3",
          "workspace_type": "numberline",
          "prompt_en": "A bridge shield holds if total crates x + 7 < 15. What is the GREATEST whole number x that keeps the bridge safe?",
          "prompt_fr": "Un pont résiste si x + 7 < 15. Quel est le PLUS GRAND nombre naturel x qui garde le pont sûr ?",
          "input_type": "text",
          "answer": "7",
          "answer_fr": "7",
          "accept": [
            "7"
          ],
          "hint1_en": "First solve x + 7 = 15 → x = 8. Does x = 8 satisfy < 15?",
          "hint1_fr": "Trouve d’abord x + 7 = 15 → x = 8. Est-ce que x = 8 respecte < 15 ?",
          "hint2_en": "Test x = 8: 8 + 7 = 15 (not strictly less than 15!). Now test x = 7.",
          "hint2_fr": "Teste x = 8 : 8 + 7 = 15 (pas strictement inférieur !). Teste x = 7.",
          "solution_en": "Test x = 7: 7 + 7 = 14 < 15 ✔. Test x = 8: 8 + 7 = 15 (not < 15 ✘). Greatest whole number is 7.",
          "solution_fr": "Teste x = 7 : 7 + 7 = 14 < 15 ✔. Teste x = 8 : 8 + 7 = 15 ✘. Le plus grand naturel est 7."
        },
        {
          "id": "Q2",
          "expectation": "C2.3",
          "workspace_type": "numberline",
          "prompt_en": "Which set of whole numbers satisfies x + 6 ≤ 10 when graphed on a number line?",
          "prompt_fr": "Quel ensemble de nombres naturels respecte l’inégalité x + 6 ≤ 10 sur une droite numérique ?",
          "input_type": "mc",
          "choices_en": [
            "{0, 1, 2, 3, 4} (verify: 4 + 6 = 10 ≤ 10 ✔, 5 + 6 = 11 ✘)",
            "{0, 1, 2, 3} (stops before 4)",
            "{0, 1, 2, 3, 4, 5}",
            "{4, 5, 6, 7, 8}"
          ],
          "choices_fr": [
            "{0, 1, 2, 3, 4} (vérif. : 4 + 6 = 10 ≤ 10 ✔, 5 + 6 = 11 ✘)",
            "{0, 1, 2, 3} (s’arrête avant 4)",
            "{0, 1, 2, 3, 4, 5}",
            "{4, 5, 6, 7, 8}"
          ],
          "answer": "{0, 1, 2, 3, 4} (verify: 4 + 6 = 10 ≤ 10 ✔, 5 + 6 = 11 ✘)",
          "answer_fr": "{0, 1, 2, 3, 4} (vérif. : 4 + 6 = 10 ≤ 10 ✔, 5 + 6 = 11 ✘)",
          "accept": [
            "{0, 1, 2, 3, 4} (verify: 4 + 6 = 10 ≤ 10 ✔, 5 + 6 = 11 ✘)",
            "{0, 1, 2, 3, 4} (vérif. : 4 + 6 = 10 ≤ 10 ✔, 5 + 6 = 11 ✘)",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Notice the symbol is ≤ ('less than OR EQUAL TO'). Does 4 work?",
          "hint1_fr": "Remarque le symbole ≤ (« inférieur OU ÉGAL à »). Est-ce que 4 convient ?",
          "hint2_en": "Verify x = 4: 4 + 6 = 10 ≤ 10 ✔; verify x = 5: 5 + 6 = 11 (too big!).",
          "hint2_fr": "Vérifie x = 4 : 4 + 6 = 10 ≤ 10 ✔ ; vérifie x = 5 : 5 + 6 = 11 (trop grand !).",
          "solution_en": "Since ≤ allows equality, x = 4 is included, giving {0, 1, 2, 3, 4}.",
          "solution_fr": "Comme ≤ inclut l’égalité, x = 4 est inclus : {0, 1, 2, 3, 4}."
        },
        {
          "id": "Q3",
          "expectation": "C2.3",
          "workspace_type": "numberline",
          "prompt_en": "Verify the inequality 19 − d ≥ 13 for whole numbers d. What is the GREATEST whole number d that makes it true?",
          "prompt_fr": "Vérifie l’inégalité 19 − d ≥ 13 pour les nombres naturels d. Quel est le PLUS GRAND naturel d qui la rend vraie ?",
          "input_type": "text",
          "answer": "6",
          "answer_fr": "6",
          "accept": [
            "6"
          ],
          "hint1_en": "Subtracting a larger d makes 19 − d smaller. Find the boundary 19 − ? = 13.",
          "hint1_fr": "Soustraire un plus grand d rend 19 − d plus petit. Trouve la limite 19 − ? = 13.",
          "hint2_en": "Test d = 6: 19 − 6 = 13 ≥ 13 ✔. Test d = 7: 19 − 7 = 12 (not ≥ 13 ✘).",
          "hint2_fr": "Teste d = 6 : 19 − 6 = 13 ≥ 13 ✔. Teste d = 7 : 19 − 7 = 12 ✘.",
          "solution_en": "19 − 6 = 13 ≥ 13 ✔, whereas 19 − 7 = 12 < 13 ✘. The greatest valid whole number is d = 6.",
          "solution_fr": "19 − 6 = 13 ≥ 13 ✔, tandis que 19 − 7 = 12 < 13 ✘. Le plus grand naturel valide est d = 6."
        },
        {
          "id": "Q4",
          "expectation": "C2.3",
          "workspace_type": "numberline",
          "prompt_en": "Verify x = 8 in the inequality x + 9 < 17 by substitution. Is x = 8 a solution?",
          "prompt_fr": "Vérifie x = 8 dans l’inégalité x + 9 < 17 par substitution. x = 8 est-il une solution ?",
          "input_type": "mc",
          "choices_en": [
            "No — substituting gives 8 + 9 = 17, and 17 is NOT strictly less than 17.",
            "Yes — because 17 equals 17.",
            "Yes — because 8 is smaller than 17.",
            "No — because 8 + 9 = 16."
          ],
          "choices_fr": [
            "Non — en substituant, 8 + 9 = 17, et 17 n’est PAS strictement inférieur à 17.",
            "Oui — parce que 17 égale 17.",
            "Oui — parce que 8 est plus petit que 17.",
            "Non — parce que 8 + 9 = 16."
          ],
          "answer": "No — substituting gives 8 + 9 = 17, and 17 is NOT strictly less than 17.",
          "answer_fr": "Non — en substituant, 8 + 9 = 17, et 17 n’est PAS strictement inférieur à 17.",
          "accept": [
            "No — substituting gives 8 + 9 = 17, and 17 is NOT strictly less than 17.",
            "Non — en substituant, 8 + 9 = 17, et 17 n’est PAS strictement inférieur à 17.",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Plug 8 in for x: 8 + 9 = 17. Compare 17 with 17 using '<'.",
          "hint1_fr": "Remplace x par 8 : 8 + 9 = 17. Compare 17 avec 17 avec le symbole « < ».",
          "hint2_en": "The symbol '<' means strictly less than (not equal).",
          "hint2_fr": "Le symbole « < » signifie strictement inférieur (pas égal).",
          "solution_en": "Substituting x = 8 yields 8 + 9 = 17. Since 17 is not less than 17, x = 8 is NOT a solution.",
          "solution_fr": "En substituant x = 8, on obtient 8 + 9 = 17. Comme 17 n’est pas inférieur à 17, x = 8 n’est PAS solution."
        },
        {
          "id": "Q5",
          "expectation": "C2.3",
          "workspace_type": "numberline",
          "prompt_en": "How many WHOLE NUMBERS (starting from 0) are plotted as valid dots on a number line for n + 8 < 14?",
          "prompt_fr": "Combien de NOMBRES NATURELS (à partir de 0) sont placés sur la droite numérique pour n + 8 < 14 ?",
          "input_type": "text",
          "answer": "6",
          "answer_fr": "6",
          "accept": [
            "6"
          ],
          "hint1_en": "List every whole number starting at 0 that keeps n + 8 below 14.",
          "hint1_fr": "Énumère les nombres naturels dès 0 qui gardent n + 8 sous 14.",
          "hint2_en": "0, 1, 2, 3, 4, 5 (verify: 5 + 8 = 13 < 14 ✔; 6 + 8 = 14 ✘). Count how many dots!",
          "hint2_fr": "0, 1, 2, 3, 4, 5 (vérif. : 5 + 8 = 13 < 14 ✔ ; 6 + 8 = 14 ✘). Compte les points !",
          "solution_en": "Valid whole numbers are {0, 1, 2, 3, 4, 5}, which is 6 whole-number dots on the number line.",
          "solution_fr": "Les naturels valides sont {0, 1, 2, 3, 4, 5}, soit 6 points sur la droite numérique."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "C2.3",
        "workspace_type": "numberline",
        "prompt_en": "Check What Stuck: For m + 5 ≤ 12, what is the largest whole number m you can verify and plot?",
        "prompt_fr": "Vérifie ce qui est acquis : Pour m + 5 ≤ 12, quel est le plus grand nombre naturel m à vérifier et placer ?",
        "input_type": "text",
        "answer": "7",
        "answer_fr": "7",
        "accept": [
          "7"
        ],
        "hint1_en": "Since the sign is ≤, equality (sum = 12) is allowed!",
        "hint1_fr": "Comme le signe est ≤, l’égalité (somme = 12) est permise !",
        "hint2_en": "Verify m = 7: 7 + 5 = 12 ≤ 12 ✔; m = 8 gives 13 ✘.",
        "hint2_fr": "Vérifie m = 7 : 7 + 5 = 12 ≤ 12 ✔ ; m = 8 donne 13 ✘.",
        "solution_en": "m = 7 because 7 + 5 = 12 ≤ 12 ✔ (while 8 + 5 = 13 > 12 ✘).",
        "solution_fr": "m = 7 car 7 + 5 = 12 ≤ 12 ✔ (alors que 8 + 5 = 13 > 12 ✘)."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M12",
        "expectation": "C2.2",
        "workspace_type": "scratchpad",
        "prompt_en": "Rewind to M12: Solve y + 18 = 43 and verify your solution by substitution.",
        "prompt_fr": "Retour à M12 : Résous y + 18 = 43 et vérifie ta solution par substitution.",
        "input_type": "text",
        "answer": "25",
        "answer_fr": "25",
        "accept": [
          "25"
        ],
        "hint1_en": "Subtract 18 from 43.",
        "hint1_fr": "Soustrais 18 de 43.",
        "hint2_en": "43 − 18 = 25. Plug 25 back in to verify!",
        "hint2_fr": "43 − 18 = 25. Remplace y par 25 pour vérifier !",
        "solution_en": "y = 43 − 18 = 25. Verify by substitution: 25 + 18 = 43 ✔.",
        "solution_fr": "y = 43 − 18 = 25. Vérifier par substitution : 25 + 18 = 43 ✔."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C2.3",
        "workspace_type": "numberline",
        "prompt_en": "Storm Boss Bonus: How many whole numbers x satisfy BOTH inequalities at once: x + 4 ≥ 11 AND x + 7 < 16?",
        "prompt_fr": "Défi du Boss : Combien de nombres naturels x vérifient LES DEUX inégalités en même temps : x + 4 ≥ 11 ET x + 7 < 16 ?",
        "input_type": "text",
        "answer": "2",
        "answer_fr": "2",
        "accept": [
          "2"
        ],
        "hint1_en": "Solve the first inequality (x + 4 ≥ 11 → x ≥ 7), then the second (x + 7 < 16 → x < 9).",
        "hint1_fr": "Résous d’abord x + 4 ≥ 11 (x ≥ 7), puis x + 7 < 16 (x < 9).",
        "hint2_en": "Test whole numbers 6, 7, 8, and 9 in BOTH inequalities by substitution!",
        "hint2_fr": "Teste les entiers 6, 7, 8 et 9 dans LES DEUX inégalités par substitution !",
        "solution_en": "Only x = 7 (7+4=11 ≥ 11 ✔, 7+7=14 < 16 ✔) and x = 8 (8+4=12 ≥ 11 ✔, 8+7=15 < 16 ✔) work → 2 whole numbers.",
        "solution_fr": "Seuls x = 7 et x = 8 vérifient les deux inégalités → 2 nombres naturels."
      },
      "guide": {
        "explain_en": "Ontario Grade 4 C2.3 introduces inequalities with addition/subtraction up to 20 on whole-number number lines. Unlike equations (one solution), inequalities have a set of whole-number solutions—and verifying the boundary number by substitution builds rock-solid precision between < and ≤.",
        "explain_fr": "L’attente C2.3 introduit les inégalités (+/− jusqu’à 20) sur des droites de nombres naturels. Contrairement à une équation, une inégalité admet un ensemble de solutions ; vérifier la valeur frontière par substitution évite toute confusion entre < et ≤.",
        "mistakes": [
          {
            "watch_en": "Including the boundary value on strict inequalities (< or >), e.g., claiming 7 solves x + 4 < 11.",
            "watch_fr": "Inclure la valeur limite pour < ou >, par exemple dire que 7 résout x + 4 < 11.",
            "fix_en": "Test the boundary aloud: '7 + 4 = 11. Is 11 strictly LESS than 11? No!' Only include it for ≤ or ≥.",
            "fix_fr": "Fais tester la limite à voix haute : « 7 + 4 = 11. Est-ce que 11 est plus petit que 11 ? Non ! »"
          },
          {
            "watch_en": "Forgetting that 0 is a whole number when plotting on the number line.",
            "watch_fr": "Oublier que 0 fait partie des nombres naturels sur la droite numérique.",
            "fix_en": "Check x = 0 by substitution (0 + 4 = 4 < 11 ✔) so students remember to dot 0 too!",
            "fix_fr": "Fais vérifier x = 0 par substitution (0 + 4 = 4 < 11 ✔) pour inclure le point 0 !"
          }
        ],
        "pre_hints_en": [
          "First pretend the sign is '=' to find the boundary number—then test that boundary number by substitution!",
          "Does '<' include equal values, or must the left side be strictly smaller?"
        ],
        "pre_hints_fr": [
          "Fais d’abord comme si le signe était « = » pour trouver la limite, puis teste cette limite par substitution !",
          "Le symbole « < » accepte-t-il l’égalité ou faut-il être strictement plus petit ?"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Number-Line Inequality / Inégalité sur droite : x + 4 &lt; 11\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Number-Line Inequality / Inégalité sur droite : x + 4 &lt; 11</text><line x1=\"45\" y1=\"92\" x2=\"495\" y2=\"92\" stroke=\"#0D2238\" stroke-width=\"2.5\"/><line x1=\"45.0\" y1=\"87\" x2=\"45.0\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"45.0\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><circle cx=\"45.0\" cy=\"92\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><line x1=\"82.5\" y1=\"87\" x2=\"82.5\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"82.5\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><circle cx=\"82.5\" cy=\"92\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><line x1=\"120.0\" y1=\"87\" x2=\"120.0\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><circle cx=\"120.0\" cy=\"92\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><line x1=\"157.5\" y1=\"87\" x2=\"157.5\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"157.5\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><circle cx=\"157.5\" cy=\"92\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><line x1=\"195.0\" y1=\"87\" x2=\"195.0\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"195.0\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><circle cx=\"195.0\" cy=\"92\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><line x1=\"232.5\" y1=\"87\" x2=\"232.5\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"232.5\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><circle cx=\"232.5\" cy=\"92\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><line x1=\"270.0\" y1=\"87\" x2=\"270.0\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"270.0\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><circle cx=\"270.0\" cy=\"92\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><line x1=\"307.5\" y1=\"87\" x2=\"307.5\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"307.5\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">7</text><circle cx=\"307.5\" cy=\"92\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1.5\"/><line x1=\"345.0\" y1=\"87\" x2=\"345.0\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"345.0\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">8</text><circle cx=\"345.0\" cy=\"92\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1.5\"/><line x1=\"382.5\" y1=\"87\" x2=\"382.5\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"382.5\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">9</text><circle cx=\"382.5\" cy=\"92\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1.5\"/><line x1=\"420.0\" y1=\"87\" x2=\"420.0\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"420.0\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">10</text><circle cx=\"420.0\" cy=\"92\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1.5\"/><line x1=\"457.5\" y1=\"87\" x2=\"457.5\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"457.5\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">11</text><circle cx=\"457.5\" cy=\"92\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1.5\"/><line x1=\"495.0\" y1=\"87\" x2=\"495.0\" y2=\"97\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"495.0\" y=\"112\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">12</text><circle cx=\"495.0\" cy=\"92\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1.5\"/><text x=\"270\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#16A34A\">Green dots satisfy the inequality / Les points verts respectent l’inégalité</text><text x=\"270\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">x + 4 &lt; 11  →  Whole numbers / Entiers x ∈ {0, 1, 2, 3, 4, 5, 6}</text></svg>"
    },
    {
      "id": "M14",
      "week": 14,
      "region": "R2",
      "title_en": "Drone Lab II: Repeating Loops & Nested Loops",
      "title_fr": "Labo Drone II : Boucles répétitives et boucles imbriquées",
      "expectations_taught": [
        "C3.1",
        "C3.2"
      ],
      "expectations_practised": [
        "E2.5",
        "E1.1",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CN",
        "RR",
        "ST"
      ],
      "learning_skill": "Initiative",
      "drone_link": "DL04",
      "badge_code": "B14",
      "badge_en": "Nested Loop Ace",
      "badge_fr": "As des boucles imbriquées",
      "story_en": "Kestrel-9 needs a smarter autopilot for the canopy staircase! Instead of typing the same long blocks over and over, put a REPEAT loop INSIDE another REPEAT loop—a nested loop! You will also read and alter existing drone code to predict exactly how the flight outcome changes.",
      "story_fr": "Crécerelle-9 a besoin d’un pilote automatique plus malin pour l’escalier de la canopée ! Place une boucle RÉPÉTER À L’INTÉRIEUR d’une autre boucle RÉPÉTER : c’est une boucle imbriquée ! Tu vas aussi lire et modifier du code existant pour prédire l’effet sur le vol.",
      "concept_en": "A nested loop (C3.1) places an inner REPEAT loop inside an outer REPEAT loop. Each time the outer loop runs once, the entire inner loop finishes all its repetitions—so total inner actions = outer count × inner count! Reading and altering code (C3.2) lets us trace bugs and predict new routes.",
      "concept_fr": "Une boucle imbriquée (C3.1) place une boucle interne RÉPÉTER dans une boucle externe RÉPÉTER. À chaque tour de la boucle externe, la boucle interne s’exécute au complet : total = compte externe × compte interne ! Lire et modifier du code (C3.2) permet de corriger des bogues et prédire l’effet.",
      "worked_example": {
        "problem_en": "Trace REPEAT 3 [ REPEAT 4 [ Move 1, Scan ], Turn 90° Right ], then predict what happens if you alter the outer REPEAT 3 to REPEAT 4.",
        "problem_fr": "Trace RÉPÉTER 3 [ RÉPÉTER 4 [ Avancer 1, Balayer ], Tourner 90° droite ], puis prédis l’effet si l’on modifie RÉPÉTER 3 en RÉPÉTER 4.",
        "steps_en": [
          "Read the inner loop first: [ Move 1, Scan ] runs 4 times → 4 moves and 4 scans per side.",
          "Run the outer loop 3 times: 3 × 4 = 12 scans and three 90° right turns (3 sides of a 4×4 square).",
          "Alter code (C3.2): Change outer REPEAT 3 to REPEAT 4.",
          "New outcome: 4 × 4 = 16 scans and four 90° turns, closing a full square (4 right angles, E1.1) back at start!"
        ],
        "steps_fr": [
          "Lis d’abord la boucle interne : [ Avancer 1, Balayer ] tourne 4 fois → 4 déplacements et 4 balayages.",
          "Exécute la boucle externe 3 fois : 3 × 4 = 12 balayages et trois virages à 90° (3 côtés d’un carré 4×4).",
          "Modifie le code (C3.2) : change RÉPÉTER 3 en RÉPÉTER 4.",
          "Nouveau résultat : 4 × 4 = 16 balayages et quatre angles droits (E1.1), fermant le carré au point de départ !"
        ]
      },
      "diagram_spec": {
        "kind": "drone_code",
        "title": "Nested Loop / Boucle imbriquée : REPEAT 3 [ REPEAT 4 [ ... ] ]",
        "blocks": [
          {
            "text": "REPEAT 3 times / RÉPÉTER 3 fois :",
            "indent": 0,
            "color": "#F97316"
          },
          {
            "text": "REPEAT 4 times / RÉPÉTER 4 fois : [ Move 1, Scan ]",
            "indent": 1,
            "color": "#0EA5A4"
          },
          {
            "text": "Turn 90° Right / Tourner 90° à droite",
            "indent": 1,
            "color": "#0284C7"
          }
        ],
        "footer": "Inner loop finishes all 4 steps per outer cycle → 3 × 4 = 12 scans!"
      },
      "vocab": [
        [
          "nested loop",
          "boucle imbriquée"
        ],
        [
          "outer loop",
          "boucle externe"
        ],
        [
          "inner loop",
          "boucle interne"
        ],
        [
          "alter code",
          "modifier le code"
        ]
      ],
      "fact_drop": {
        "focus_en": "Nested-Loop Multiplication Products (3×8, 4×7, 6×9, 4×9) (untimed)",
        "focus_fr": "Produits de boucles imbriquées (3×8, 4×7, 6×9, 4×9) (sans chrono)",
        "strategy_en": "Outer loops × Inner loops act just like rows × columns in an array! Calm and untimed.",
        "strategy_fr": "Boucle externe × boucle interne fonctionne comme rangées × colonnes ! Sans chronomètre.",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "3 × 8 = ?  (REPEAT 3 [ REPEAT 8 [ ... ] ])",
            "prompt_fr": "3 × 8 = ?  (RÉPÉTER 3 [ RÉPÉTER 8 [ ... ] ])",
            "input_type": "text",
            "answer": "24",
            "answer_fr": "24",
            "accept": [
              "24"
            ],
            "hint1_en": "Think of 3 groups of 8.",
            "hint1_fr": "Pense à 3 groupes de 8.",
            "hint2_en": "Double 8 = 16, plus one more 8 = 24.",
            "hint2_fr": "Double de 8 = 16, plus un autre 8 = 24.",
            "solution_en": "3 × 8 = 24 total repetitions.",
            "solution_fr": "3 × 8 = 24 répétitions au total."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "4 × 7 = ?  (REPEAT 4 [ REPEAT 7 [ ... ] ])",
            "prompt_fr": "4 × 7 = ?  (RÉPÉTER 4 [ RÉPÉTER 7 [ ... ] ])",
            "input_type": "text",
            "answer": "28",
            "answer_fr": "28",
            "accept": [
              "28"
            ],
            "hint1_en": "Use the double-double strategy for ×4.",
            "hint1_fr": "Utilise le double du double pour ×4.",
            "hint2_en": "Double 7 = 14, then double 14 = 28.",
            "hint2_fr": "Double de 7 = 14, puis double de 14 = 28.",
            "solution_en": "4 × 7 = 28 total repetitions.",
            "solution_fr": "4 × 7 = 28 répétitions au total."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 9 = ?  (REPEAT 6 [ REPEAT 9 [ ... ] ])",
            "prompt_fr": "6 × 9 = ?  (RÉPÉTER 6 [ RÉPÉTER 9 [ ... ] ])",
            "input_type": "text",
            "answer": "54",
            "answer_fr": "54",
            "accept": [
              "54"
            ],
            "hint1_en": "Start from 6 × 10 = 60.",
            "hint1_fr": "Pars de 6 × 10 = 60.",
            "hint2_en": "6 × 10 − 6 = 60 − 6.",
            "hint2_fr": "6 × 10 − 6 = 60 − 6.",
            "solution_en": "6 × 9 = 54 total repetitions.",
            "solution_fr": "6 × 9 = 54 répétitions au total."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "4 × 9 = ?  (REPEAT 4 [ REPEAT 9 [ ... ] ])",
            "prompt_fr": "4 × 9 = ?  (RÉPÉTER 4 [ RÉPÉTER 9 [ ... ] ])",
            "input_type": "text",
            "answer": "36",
            "answer_fr": "36",
            "accept": [
              "36"
            ],
            "hint1_en": "Start from 4 × 10 = 40.",
            "hint1_fr": "Pars de 4 × 10 = 40.",
            "hint2_en": "4 × 10 − 4 = 40 − 4.",
            "hint2_fr": "4 × 10 − 4 = 40 − 4.",
            "solution_en": "4 × 9 = 36 total repetitions.",
            "solution_fr": "4 × 9 = 36 répétitions au total."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "C3.1",
          "workspace_type": "coordgrid",
          "prompt_en": "Trace this nested loop: REPEAT 3 [ REPEAT 4 [ Move 2, Scan ] ]. How many total squares does Kestrel-9 move?",
          "prompt_fr": "Trace cette boucle imbriquée : RÉPÉTER 3 [ RÉPÉTER 4 [ Avancer 2, Balayer ] ]. De combien de cases Crécerelle-9 avance-t-il au total ?",
          "input_type": "text",
          "answer": "24",
          "answer_fr": "24",
          "accept": [
            "24"
          ],
          "hint1_en": "First find how many squares one inner loop moves: 4 × 2.",
          "hint1_fr": "Calcule d’abord combien de cases donne une boucle interne : 4 × 2.",
          "hint2_en": "Each inner loop moves 8 squares, and the outer loop runs 3 times: 3 × 8 = ?",
          "hint2_fr": "Chaque boucle interne avance de 8 cases, et l’externe tourne 3 fois : 3 × 8 = ?",
          "solution_en": "Inner loop: 4 × 2 = 8 squares. Outer loop repeats 3 times: 3 × 8 = 24 squares total.",
          "solution_fr": "Boucle interne : 4 × 2 = 8 cases. Boucle externe × 3 : 3 × 8 = 24 cases au total."
        },
        {
          "id": "Q2",
          "expectation": "C3.1",
          "workspace_type": "coordgrid",
          "prompt_en": "In Drone Lab DL04, Kestrel-9 starts at (0, 0) and must hit canopy platforms at (2, 2), (4, 4), and (6, 6). Which nested loop succeeds?",
          "prompt_fr": "Dans le Labo Drone DL04, Crécerelle-9 part de (0, 0) et doit atteindre (2, 2), (4, 4) et (6, 6). Quelle boucle imbriquée réussit ?",
          "input_type": "mc",
          "choices_en": [
            "REPEAT 3 [ REPEAT 2 [ RIGHT ], REPEAT 2 [ UP ] ]",
            "REPEAT 2 [ REPEAT 3 [ RIGHT ], UP ]",
            "REPEAT 3 [ RIGHT, UP ]",
            "REPEAT 6 [ RIGHT ], REPEAT 6 [ UP ]"
          ],
          "choices_fr": [
            "RÉPÉTER 3 [ RÉPÉTER 2 [ DROITE ], RÉPÉTER 2 [ HAUT ] ]",
            "RÉPÉTER 2 [ RÉPÉTER 3 [ DROITE ], HAUT ]",
            "RÉPÉTER 3 [ DROITE, HAUT ]",
            "RÉPÉTER 6 [ DROITE ], RÉPÉTER 6 [ HAUT ]"
          ],
          "answer": "REPEAT 3 [ REPEAT 2 [ RIGHT ], REPEAT 2 [ UP ] ]",
          "answer_fr": "RÉPÉTER 3 [ RÉPÉTER 2 [ DROITE ], RÉPÉTER 2 [ HAUT ] ]",
          "accept": [
            "REPEAT 3 [ REPEAT 2 [ RIGHT ], REPEAT 2 [ UP ] ]",
            "RÉPÉTER 3 [ RÉPÉTER 2 [ DROITE ], RÉPÉTER 2 [ HAUT ] ]",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Each step up the staircase goes +2 in x (RIGHT) and +2 in y (UP).",
          "hint1_fr": "Chaque marche de l’escalier ajoute +2 en x (DROITE) et +2 en y (HAUT).",
          "hint2_en": "Repeating (+2 RIGHT, +2 UP) 3 times hits (2,2), (4,4), and (6,6)!",
          "hint2_fr": "Répéter (+2 DROITE, +2 HAUT) 3 fois passe par (2,2), (4,4) et (6,6) !",
          "solution_en": "REPEAT 3 [ REPEAT 2 [ RIGHT ], REPEAT 2 [ UP ] ] climbs 3 stairs of (2 right, 2 up) to hit (2, 2), (4, 4), and (6, 6).",
          "solution_fr": "RÉPÉTER 3 [ RÉPÉTER 2 [ DROITE ], RÉPÉTER 2 [ HAUT ] ] gravit les 3 paliers (2, 2), (4, 4) et (6, 6)."
        },
        {
          "id": "Q3",
          "expectation": "C3.2",
          "workspace_type": "coordgrid",
          "prompt_en": "Read & Alter Code: A seed-drone runs REPEAT 4 [ REPEAT 5 [ Drop Seed ] ] (20 seeds). An engineer alters the outer loop from 4 to 7: REPEAT 7 [ REPEAT 5 [ Drop Seed ] ]. How many MORE seeds are dropped?",
          "prompt_fr": "Lire et modifier : Un drone exécute RÉPÉTER 4 [ RÉPÉTER 5 [ Lâcher graine ] ] (20 graines). On modifie la boucle externe de 4 à 7. Combien de graines DE PLUS sont lâchées ?",
          "input_type": "text",
          "answer": "15",
          "answer_fr": "15",
          "accept": [
            "15"
          ],
          "hint1_en": "Find the new total: 7 × 5, then compare with the old total 4 × 5 = 20.",
          "hint1_fr": "Calcule le nouveau total 7 × 5, puis compare avec l’ancien total 4 × 5 = 20.",
          "hint2_en": "35 − 20 = ? (Or 3 extra outer loops × 5 seeds each!)",
          "hint2_fr": "35 − 20 = ? (Ou 3 boucles externes supplémentaires × 5 graines !)",
          "solution_en": "New total = 7 × 5 = 35 seeds; old total = 20 seeds. Difference = 35 − 20 = 15 more seeds.",
          "solution_fr": "Nouveau total = 7 × 5 = 35 graines ; ancien = 20. Différence = 35 − 20 = 15 graines de plus."
        },
        {
          "id": "Q4",
          "expectation": "E1.1",
          "workspace_type": "coordgrid",
          "prompt_en": "Kestrel-9 runs REPEAT 4 [ Move 6 m, Turn 90° Right ]. Which rectangle properties (E1.1) describe its closed path?",
          "prompt_fr": "Crécerelle-9 exécute RÉPÉTER 4 [ Avancer 6 m, Tourner 90° droite ]. Quelles propriétés géométriques (E1.1) décrivent son trajet ?",
          "input_type": "mc",
          "choices_en": [
            "A square (special rectangle): 4 right angles, opposite sides parallel, adjacent sides perpendicular, 4 lines of symmetry.",
            "A triangle with 3 acute angles and no parallel sides.",
            "An open zigzag with 4 obtuse angles.",
            "A straight segment of 24 m with 180° turns."
          ],
          "choices_fr": [
            "Un carré (rectangle particulier) : 4 angles droits, côtés opposés parallèles, côtés adjacents perpendiculaires, 4 axes de symétrie.",
            "Un triangle à 3 angles aigus sans côtés parallèles.",
            "Un zigzag ouvert à 4 angles obtus.",
            "Un segment droit de 24 m avec des angles plats de 180°."
          ],
          "answer": "A square (special rectangle): 4 right angles, opposite sides parallel, adjacent sides perpendicular, 4 lines of symmetry.",
          "answer_fr": "Un carré (rectangle particulier) : 4 angles droits, côtés opposés parallèles, côtés adjacents perpendiculaires, 4 axes de symétrie.",
          "accept": [
            "A square (special rectangle): 4 right angles, opposite sides parallel, adjacent sides perpendicular, 4 lines of symmetry.",
            "Un carré (rectangle particulier) : 4 angles droits, côtés opposés parallèles, côtés adjacents perpendiculaires, 4 axes de symétrie.",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "4 equal 6 m sides + four 90° turns form a regular 4-sided shape!",
          "hint1_fr": "4 côtés égaux de 6 m et quatre virages à 90° forment une figure à 4 côtés régulière !",
          "hint2_en": "90° turns create right angles (perpendicular adjacent sides) and parallel opposite sides.",
          "hint2_fr": "Les virages à 90° créent des angles droits et des côtés opposés parallèles.",
          "solution_en": "4 equal sides of 6 m and four 90° right angles make a square (which is a rectangle with 4 lines of symmetry).",
          "solution_fr": "4 côtés égaux de 6 m et quatre angles droits (90°) forment un carré, cas particulier du rectangle à 4 axes de symétrie."
        },
        {
          "id": "Q5",
          "expectation": "E2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "A mapping drone scans a rectangular canopy grid by running REPEAT 6 [ REPEAT 9 [ Scan 1 m² ] ]. What total area in m² does it scan?",
          "prompt_fr": "Un drone cartographie une grille rectangulaire avec RÉPÉTER 6 [ RÉPÉTER 9 [ Balayer 1 m² ] ]. Quelle aire totale en m² balaie-t-il ?",
          "input_type": "text",
          "answer": "54",
          "answer_fr": "54",
          "accept": [
            "54",
            "54 m2",
            "54 m²"
          ],
          "hint1_en": "Think of 6 outer rows with 9 scans of 1 m² in each row!",
          "hint1_fr": "Pense à 6 rangées externes de 9 cases de 1 m² chacune !",
          "hint2_en": "Area = 6 × 9 = ?",
          "hint2_fr": "Aire = 6 × 9 = ?",
          "solution_en": "6 rows × 9 columns = 54 m² scanned.",
          "solution_fr": "6 rangées × 9 colonnes = 54 m² balayés."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "C3.2",
        "workspace_type": "coordgrid",
        "prompt_en": "Check What Stuck (Debug Code): Starting at (1, 2), REPEAT 2 [ UP ], REPEAT 6 [ RIGHT ] lands at (7, 4), missing the beacon at (7, 5). What number should replace 2 in REPEAT 2 [ UP ]?",
        "prompt_fr": "Vérifie ce qui est acquis (Débogage) : Depuis (1, 2), RÉPÉTER 2 [ HAUT ], RÉPÉTER 6 [ DROITE ] atterrit en (7, 4) au lieu de (7, 5). Par quel nombre remplacer 2 dans RÉPÉTER 2 [ HAUT ] ?",
        "input_type": "text",
        "answer": "3",
        "answer_fr": "3",
        "accept": [
          "3"
        ],
        "hint1_en": "Starting y-coordinate is 2, and the target y-coordinate is 5.",
        "hint1_fr": "La coordonnée y de départ est 2 et la cible est à y = 5.",
        "hint2_en": "2 + ? = 5 → how many UP steps are needed?",
        "hint2_fr": "2 + ? = 5 → combien de pas HAUT faut-il ?",
        "solution_en": "Replace 2 with 3: from (1, 2), 3 UP reaches (1, 5), and 6 RIGHT lands on (7, 5) ✔.",
        "solution_fr": "Remplace 2 par 3 : de (1, 2), 3 HAUT mène à (1, 5), puis 6 DROITE atteint (7, 5) ✔."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M08",
        "expectation": "E2.5",
        "workspace_type": "dotgrid",
        "prompt_en": "Rewind to M08: A rectangular canopy solar array has 7 rows of 8 panels (each 1 m²). What is its total area in m²?",
        "prompt_fr": "Retour à M08 : Un panneau solaire rectangulaire compte 7 rangées de 8 tuiles de 1 m². Quelle est son aire totale en m² ?",
        "input_type": "text",
        "answer": "56",
        "answer_fr": "56",
        "accept": [
          "56",
          "56 m2",
          "56 m²"
        ],
        "hint1_en": "Use Area = rows × columns.",
        "hint1_fr": "Utilise Aire = rangées × colonnes.",
        "hint2_en": "7 × 8 = (5 × 8) + (2 × 8).",
        "hint2_fr": "7 × 8 = (5 × 8) + (2 × 8).",
        "solution_en": "Area = 7 × 8 = 56 m².",
        "solution_fr": "Aire = 7 × 8 = 56 m²."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C3.1",
        "workspace_type": "coordgrid",
        "prompt_en": "Storm Boss Bonus: Kestrel-9 executes REPEAT 4 [ REPEAT 3 [ Move 2, Scan ], Turn 90° Right, Scan ]. Notice the extra Scan after Turn 90°! How many TOTAL scans does it perform?",
        "prompt_fr": "Défi du Boss : Crécerelle-9 exécute RÉPÉTER 4 [ RÉPÉTER 3 [ Avancer 2, Balayer ], Tourner 90° droite, Balayer ]. Compte le Balayer final de chaque tour ! Combien de balayages au TOTAL ?",
        "input_type": "text",
        "answer": "16",
        "answer_fr": "16",
        "accept": [
          "16"
        ],
        "hint1_en": "Count how many scans happen inside ONE run of the outer loop.",
        "hint1_fr": "Compte combien de balayages se produisent dans UN SEUL tour de la boucle externe.",
        "hint2_en": "3 scans in the inner loop + 1 scan after Turn 90° = 4 scans per outer turn × 4 outer turns.",
        "hint2_fr": "3 balayages dans la boucle interne + 1 après le virage = 4 par tour × 4 tours externes.",
        "solution_en": "(3 + 1) = 4 scans per outer cycle; 4 × 4 = 16 total scans!",
        "solution_fr": "(3 + 1) = 4 balayages par tour externe ; 4 × 4 = 16 balayages au total !"
      },
      "guide": {
        "explain_en": "Nested loops (C3.1) embody multiplication in action, while reading and modifying existing code (C3.2) builds debugging and prediction skills. Invite your learner to launch Drone Lab DL04 and use 'Test 1 Move' to watch the inner loop complete before the outer loop advances.",
        "explain_fr": "Les boucles imbriquées (C3.1) concrétisent la multiplication, tandis que la lecture et la modification de code (C3.2) développent le débogage et l’anticipation. Invite l’élève à tester le Labo Drone DL04 pas à pas avec « Tester 1 mouvement ».",
        "mistakes": [
          {
            "watch_en": "Adding loop counts instead of multiplying them (thinking REPEAT 3 [ REPEAT 4 ] runs 3 + 4 = 7 times).",
            "watch_fr": "Additionner les répétitions au lieu de les multiplier (croire que RÉPÉTER 3 [ RÉPÉTER 4 ] tourne 7 fois).",
            "fix_en": "Act it out: 3 claps, where each clap triggers 4 hops → 4 + 4 + 4 = 12 hops (3 × 4).",
            "fix_fr": "Mime la scène : 3 tours, et chaque tour déclenche 4 sauts → 4 + 4 + 4 = 12 sauts (3 × 4)."
          },
          {
            "watch_en": "Thinking blocks AFTER an inner loop inside the outer block run inside the inner loop too.",
            "watch_fr": "Croire qu’un bloc placé APRÈS la boucle interne s’exécute à chaque tour interne.",
            "fix_en": "Trace indentation carefully: only indented blocks inside a REPEAT belong to that loop.",
            "fix_fr": "Observe le retrait (indentation) : seuls les blocs décalés à l’intérieur d’une boucle se répètent avec elle."
          }
        ],
        "pre_hints_en": [
          "Read from the inside out: how many steps happen in ONE full run of the inner loop?",
          "Now multiply that inner-loop action count by how many times the outer loop repeats."
        ],
        "pre_hints_fr": [
          "Lis de l’intérieur vers l’extérieur : combien d’actions se font dans UN tour complet de la boucle interne ?",
          "Multiplie ensuite ce nombre par le compteur de la boucle externe."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 178\" width=\"100%\" role=\"img\" aria-label=\"Nested Loop / Boucle imbriquée : REPEAT 3 [ REPEAT 4 [ ... ] ]\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"176\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Nested Loop / Boucle imbriquée : REPEAT 3 [ REPEAT 4 [ ... ] ]</text><rect x=\"30\" y=\"34\" width=\"480\" height=\"22\" rx=\"6\" fill=\"#F97316\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"42\" y=\"49\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">REPEAT 3 times / RÉPÉTER 3 fois :</text><rect x=\"56\" y=\"60\" width=\"454\" height=\"22\" rx=\"6\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"68\" y=\"75\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">REPEAT 4 times / RÉPÉTER 4 fois : [ Move 1, Scan ]</text><rect x=\"56\" y=\"86\" width=\"454\" height=\"22\" rx=\"6\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"68\" y=\"101\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Turn 90° Right / Tourner 90° à droite</text><text x=\"270\" y=\"168\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Inner loop finishes all 4 steps per outer cycle → 3 × 4 = 12 scans!</text></svg>"
    },
    {
      "id": "M15",
      "week": 15,
      "region": "R2",
      "title_en": "Unknown Dimensions & Zipline Rates",
      "title_fr": "Dimensions inconnues et taux de tyrolienne",
      "expectations_taught": [
        "E2.6",
        "B2.8"
      ],
      "expectations_practised": [
        "B2.6",
        "C2.1",
        "C2.2",
        "E2.5",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CN",
        "RR",
        "ST"
      ],
      "learning_skill": "Independent Work",
      "drone_link": null,
      "badge_code": "B15",
      "badge_en": "Zipline Rate & Area Master",
      "badge_fr": "Maître des taux et des dimensions",
      "story_en": "Canopy engineers know the exact area of each landing tarp, but one side measurement got smudged in the rain! Meanwhile, high-speed ziplines carry pods at steady whole-number rates. Use the area formula backward with equations and division, and scale unit rates smoothly!",
      "story_fr": "Les ingénieurs connaissent l’aire exacte de chaque plateforme, mais une mesure a été effacée par la pluie ! Pendant ce temps, les tyroliennes filent à taux unitaire constant. Retrouve chaque dimension inconnue avec l’équation d’aire et la division, puis fais évoluer les taux !",
      "concept_en": "Since Area = length × width (E2.5), when you know the Area and one side, you can write an equation with a variable (e.g., 6 × L = 54) and divide to find the unknown dimension (E2.6): L = Area ÷ width. For multiplicative rates (B2.8), find the unit rate (amount for 1 unit) and multiply or scale evenly.",
      "concept_fr": "Puisque Aire = longueur × largeur (E2.5), lorsque tu connais l’aire et un côté, écris une équation avec une variable (ex. : 6 × L = 54) et divise pour trouver la dimension inconnue (E2.6) : L = Aire ÷ largeur. Pour les taux (B2.8), trouve le taux unitaire (pour 1 unité) puis multiplie.",
      "worked_example": {
        "problem_en": "Part A: A rectangular platform has Area = 54 m² and width = 6 m. Find the unknown length L. Part B: A zipline glides at a unit rate of 12 m per second. How far does it travel in 7 seconds?",
        "problem_fr": "Partie A : Une plateforme rectangulaire a une aire de 54 m² et une largeur de 6 m. Trouve la dimension inconnue L. Partie B : Une tyrolienne file à un taux unitaire de 12 m par seconde. Quelle distance parcourt-elle en 7 secondes ?",
        "steps_en": [
          "Part A (E2.6): Write the area equation using variable L: 6 × L = 54.",
          "Use division (inverse of multiplication): L = 54 ÷ 6 = 9 m.",
          "Verify by substitution: 6 × 9 = 54 m² ✔.",
          "Part B (B2.8): Unit rate is 12 m in 1 second → in 7 seconds, distance = 7 × 12 = 84 m."
        ],
        "steps_fr": [
          "Partie A (E2.6) : Écris l’équation d’aire avec la variable L : 6 × L = 54.",
          "Utilise la division (opération inverse) : L = 54 ÷ 6 = 9 m.",
          "Vérifie par substitution : 6 × 9 = 54 m² ✔.",
          "Partie B (B2.8) : Taux unitaire = 12 m en 1 s → en 7 s, distance = 7 × 12 = 84 m."
        ]
      },
      "diagram_spec": {
        "kind": "area_array",
        "mode": "array",
        "title": "Unknown Dimension / Dimension inconnue (E2.6)",
        "rows": 6,
        "cols": 9,
        "top_label": "Length / Longueur = ? m (9 m)",
        "left_label": "Width / Largeur = 6 m",
        "footer": "Area / Aire = 54 m², Width = 6 m → Length = 54 ÷ 6 = 9 m"
      },
      "vocab": [
        [
          "unknown dimension",
          "dimension inconnue"
        ],
        [
          "unit rate",
          "taux unitaire"
        ],
        [
          "area",
          "aire"
        ],
        [
          "multiplicative relationship",
          "relation multiplicative"
        ]
      ],
      "fact_drop": {
        "focus_en": "Area Division Facts (42 ÷ 6, 72 ÷ 8, 54 ÷ 9, 63 ÷ 7) (untimed)",
        "focus_fr": "Divisions d’aire (42 ÷ 6, 72 ÷ 8, 54 ÷ 9, 63 ÷ 7) (sans chrono)",
        "strategy_en": "Think: 'Width × ? = Area.' Use missing-factor families calmly without a timer!",
        "strategy_fr": "Pense : « Largeur × ? = Aire. » Utilise les familles de facteurs sans chronomètre !",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "Area = 42 m², side = 6 m → 42 ÷ 6 = ?",
            "prompt_fr": "Aire = 42 m², côté = 6 m → 42 ÷ 6 = ?",
            "input_type": "text",
            "answer": "7",
            "answer_fr": "7",
            "accept": [
              "7",
              "7 m",
              "7m"
            ],
            "hint1_en": "Think of the missing factor for 6.",
            "hint1_fr": "Pense au facteur manquant pour 6.",
            "hint2_en": "6 × ? = 42.",
            "hint2_fr": "6 × ? = 42.",
            "solution_en": "42 ÷ 6 = 7 m (6 × 7 = 42 ✔).",
            "solution_fr": "42 ÷ 6 = 7 m (6 × 7 = 42 ✔)."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "Area = 72 m², side = 8 m → 72 ÷ 8 = ?",
            "prompt_fr": "Aire = 72 m², côté = 8 m → 72 ÷ 8 = ?",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9",
              "9 m",
              "9m"
            ],
            "hint1_en": "Think of the missing factor for 8.",
            "hint1_fr": "Pense au facteur manquant pour 8.",
            "hint2_en": "8 × ? = 72.",
            "hint2_fr": "8 × ? = 72.",
            "solution_en": "72 ÷ 8 = 9 m (8 × 9 = 72 ✔).",
            "solution_fr": "72 ÷ 8 = 9 m (8 × 9 = 72 ✔)."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "Area = 54 m², side = 9 m → 54 ÷ 9 = ?",
            "prompt_fr": "Aire = 54 m², côté = 9 m → 54 ÷ 9 = ?",
            "input_type": "text",
            "answer": "6",
            "answer_fr": "6",
            "accept": [
              "6",
              "6 m",
              "6m"
            ],
            "hint1_en": "Think of the missing factor for 9.",
            "hint1_fr": "Pense au facteur manquant pour 9.",
            "hint2_en": "9 × ? = 54.",
            "hint2_fr": "9 × ? = 54.",
            "solution_en": "54 ÷ 9 = 6 m (9 × 6 = 54 ✔).",
            "solution_fr": "54 ÷ 9 = 6 m (9 × 6 = 54 ✔)."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "Area = 63 m², side = 7 m → 63 ÷ 7 = ?",
            "prompt_fr": "Aire = 63 m², côté = 7 m → 63 ÷ 7 = ?",
            "input_type": "text",
            "answer": "9",
            "answer_fr": "9",
            "accept": [
              "9",
              "9 m",
              "9m"
            ],
            "hint1_en": "Think of the missing factor for 7.",
            "hint1_fr": "Pense au facteur manquant pour 7.",
            "hint2_en": "7 × ? = 63.",
            "hint2_fr": "7 × ? = 63.",
            "solution_en": "63 ÷ 7 = 9 m (7 × 9 = 63 ✔).",
            "solution_fr": "63 ÷ 7 = 9 m (7 × 9 = 63 ✔)."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "E2.6",
          "workspace_type": "dotgrid",
          "prompt_en": "A treehouse landing pad has Area = 72 m² and length = 9 m. Find the unknown width w in metres.",
          "prompt_fr": "Une plateforme a une aire de 72 m² et une longueur de 9 m. Trouve sa largeur inconnue w en mètres.",
          "input_type": "text",
          "answer": "8",
          "answer_fr": "8",
          "accept": [
            "8",
            "8 m",
            "8m"
          ],
          "hint1_en": "Write the equation 9 × w = 72.",
          "hint1_fr": "Écris l’équation 9 × w = 72.",
          "hint2_en": "w = 72 ÷ 9 = ?",
          "hint2_fr": "w = 72 ÷ 9 = ?",
          "solution_en": "w = 72 ÷ 9 = 8 m. Verify: 9 × 8 = 72 m² ✔.",
          "solution_fr": "w = 72 ÷ 9 = 8 m. Vérification : 9 × 8 = 72 m² ✔."
        },
        {
          "id": "Q2",
          "expectation": "E2.6",
          "workspace_type": "scratchpad",
          "prompt_en": "A canopy cargo tarp has Area = 168 m² and width = 6 m. Find its unknown length in metres (168 ÷ 6).",
          "prompt_fr": "Une bâche rectangulaire a une aire de 168 m² et une largeur de 6 m. Trouve sa longueur inconnue en mètres (168 ÷ 6).",
          "input_type": "text",
          "answer": "28",
          "answer_fr": "28",
          "accept": [
            "28",
            "28 m",
            "28m"
          ],
          "hint1_en": "Use partial quotients (B2.6) to divide 168 ÷ 6.",
          "hint1_fr": "Utilise les quotients partiels (B2.6) pour diviser 168 ÷ 6.",
          "hint2_en": "Split 168 into 120 + 48: (120 ÷ 6) + (48 ÷ 6).",
          "hint2_fr": "Décompose 168 en 120 + 48 : (120 ÷ 6) + (48 ÷ 6).",
          "solution_en": "Length = 168 ÷ 6 = 20 + 8 = 28 m. Verify: 28 × 6 = 120 + 48 = 168 m² ✔.",
          "solution_fr": "Longueur = 168 ÷ 6 = 20 + 8 = 28 m. Vérification : 28 × 6 = 168 m² ✔."
        },
        {
          "id": "Q3",
          "expectation": "B2.8",
          "workspace_type": "scratchpad",
          "prompt_en": "Zipline Rate: A cargo pod glides at a unit rate of 14 m per 1 second. How many metres does it travel in 6 seconds?",
          "prompt_fr": "Taux de tyrolienne : Une nacelle file à un taux unitaire de 14 m par seconde. Quelle distance parcourt-elle en 6 secondes ?",
          "input_type": "text",
          "answer": "84",
          "answer_fr": "84",
          "accept": [
            "84",
            "84 m",
            "84m"
          ],
          "hint1_en": "Multiply the unit rate (14 m/s) by 6 seconds.",
          "hint1_fr": "Multiplie le taux unitaire (14 m/s) par 6 secondes.",
          "hint2_en": "(10 × 6) + (4 × 6) = 60 + 24.",
          "hint2_fr": "(10 × 6) + (4 × 6) = 60 + 24.",
          "solution_en": "14 × 6 = 60 + 24 = 84 m in 6 seconds.",
          "solution_fr": "14 × 6 = 60 + 24 = 84 m en 6 secondes."
        },
        {
          "id": "Q4",
          "expectation": "B2.8",
          "workspace_type": "scratchpad",
          "prompt_en": "4 zipline runs deliver 36 kg total at a steady rate. Find the unit rate (kg per 1 run), then find how many kg 9 runs deliver!",
          "prompt_fr": "4 trajets livrent 36 kg au total à rythme constant. Trouve le taux unitaire (kg par trajet), puis calcule la masse pour 9 trajets !",
          "input_type": "text",
          "answer": "81",
          "answer_fr": "81",
          "accept": [
            "81",
            "81 kg",
            "81kg"
          ],
          "hint1_en": "Step 1: Divide 36 ÷ 4 to find kg per 1 run.",
          "hint1_fr": "Étape 1 : Divise 36 ÷ 4 pour trouver les kg par trajet.",
          "hint2_en": "Unit rate = 9 kg per run. Now multiply 9 × 9!",
          "hint2_fr": "Taux unitaire = 9 kg par trajet. Multiplie maintenant 9 × 9 !",
          "solution_en": "Unit rate = 36 ÷ 4 = 9 kg/run. For 9 runs: 9 × 9 = 81 kg.",
          "solution_fr": "Taux unitaire = 36 ÷ 4 = 9 kg/trajet. Pour 9 trajets : 9 × 9 = 81 kg."
        },
        {
          "id": "Q5",
          "expectation": "C2.2",
          "workspace_type": "scratchpad",
          "prompt_en": "A tarp has Area = 48 m² and width = 6 m. Which equation and verified unknown length L are correct?",
          "prompt_fr": "Une bâche a une aire de 48 m² et une largeur de 6 m. Quelle équation et quelle dimension inconnue L vérifiée sont exactes ?",
          "input_type": "mc",
          "choices_en": [
            "6 × L = 48 → L = 8 m (Verify by substitution: 6 × 8 = 48 ✔)",
            "6 + L = 48 → L = 42 m",
            "6 × L = 48 → L = 7 m",
            "48 × 6 = L → L = 288 m"
          ],
          "choices_fr": [
            "6 × L = 48 → L = 8 m (Vérifier par substitution : 6 × 8 = 48 ✔)",
            "6 + L = 48 → L = 42 m",
            "6 × L = 48 → L = 7 m",
            "48 × 6 = L → L = 288 m"
          ],
          "answer": "6 × L = 48 → L = 8 m (Verify by substitution: 6 × 8 = 48 ✔)",
          "answer_fr": "6 × L = 48 → L = 8 m (Vérifier par substitution : 6 × 8 = 48 ✔)",
          "accept": [
            "6 × L = 48 → L = 8 m (Verify by substitution: 6 × 8 = 48 ✔)",
            "6 × L = 48 → L = 8 m (Vérifier par substitution : 6 × 8 = 48 ✔)",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Area = width × length, NOT width + length.",
          "hint1_fr": "Aire = largeur × longueur, et NON largeur + longueur.",
          "hint2_en": "Check 6 × 8 = 48 by substitution.",
          "hint2_fr": "Vérifie 6 × 8 = 48 par substitution.",
          "solution_en": "6 × L = 48 gives L = 48 ÷ 6 = 8 m. Verify: 6 × 8 = 48 m² ✔.",
          "solution_fr": "6 × L = 48 donne L = 48 ÷ 6 = 8 m. Vérification : 6 × 8 = 48 m² ✔."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "E2.6",
        "workspace_type": "dotgrid",
        "prompt_en": "Check What Stuck: A canopy herb bed has Area = 63 m² and length = 7 m. Find the unknown width in metres.",
        "prompt_fr": "Vérifie ce qui est acquis : Un jardin suspendu a une aire de 63 m² et une longueur de 7 m. Trouve sa largeur inconnue en mètres.",
        "input_type": "text",
        "answer": "9",
        "answer_fr": "9",
        "accept": [
          "9",
          "9 m",
          "9m"
        ],
        "hint1_en": "7 × w = 63 → divide 63 by 7.",
        "hint1_fr": "7 × w = 63 → divise 63 par 7.",
        "hint2_en": "Verify your width: 7 × ? = 63.",
        "hint2_fr": "Vérifie ta largeur : 7 × ? = 63.",
        "solution_en": "w = 63 ÷ 7 = 9 m. Verify: 7 × 9 = 63 m² ✔.",
        "solution_fr": "w = 63 ÷ 7 = 9 m. Vérification : 7 × 9 = 63 m² ✔."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M08",
        "expectation": "E2.5",
        "workspace_type": "dotgrid",
        "prompt_en": "Rewind to M08: A rectangular lookout deck is 12 m long and 7 m wide. What is its area in m²?",
        "prompt_fr": "Retour à M08 : Une terrasse d’observation mesure 12 m sur 7 m. Quelle est son aire en m² ?",
        "input_type": "text",
        "answer": "84",
        "answer_fr": "84",
        "accept": [
          "84",
          "84 m2",
          "84 m²"
        ],
        "hint1_en": "Area = length × width.",
        "hint1_fr": "Aire = longueur × largeur.",
        "hint2_en": "(10 × 7) + (2 × 7) = 70 + 14.",
        "hint2_fr": "(10 × 7) + (2 × 7) = 70 + 14.",
        "solution_en": "Area = 12 × 7 = 84 m².",
        "solution_fr": "Aire = 12 × 7 = 84 m²."
      },
      "challenge": {
        "id": "C1",
        "expectation": "E2.6",
        "workspace_type": "dotgrid",
        "prompt_en": "Storm Boss Bonus: Dock A has Area = 96 m² and width = 6 m. Dock B has the SAME length as Dock A, and width = 8 m. What is the area of Dock B in m²?",
        "prompt_fr": "Défi du Boss : Le quai A a une aire de 96 m² et une largeur de 6 m. Le quai B a la MÊME longueur que A, et une largeur de 8 m. Quelle est l’aire du quai B en m² ?",
        "input_type": "text",
        "answer": "128",
        "answer_fr": "128",
        "accept": [
          "128",
          "128 m2",
          "128 m²"
        ],
        "hint1_en": "First find Dock A's unknown length: 96 ÷ 6.",
        "hint1_fr": "Trouve d’abord la longueur inconnue du quai A : 96 ÷ 6.",
        "hint2_en": "Dock A length = (60 ÷ 6) + (36 ÷ 6) = 16 m. Now calculate Dock B: 16 × 8!",
        "hint2_fr": "Longueur de A = 16 m. Calcule maintenant l’aire du quai B : 16 × 8 !",
        "solution_en": "Dock A length = 96 ÷ 6 = 16 m. Dock B area = 16 × 8 = 80 + 48 = 128 m².",
        "solution_fr": "Longueur de A = 96 ÷ 6 = 16 m. Aire du quai B = 16 × 8 = 128 m²."
      },
      "guide": {
        "explain_en": "Mission M15 unifies Algebra (C2.1/C2.2), Division (B2.6), and Spatial Measurement (E2.6) alongside whole-number multiplicative rates (B2.8). Finding an unknown side from area shows students why equations and division matter in real engineering!",
        "explain_fr": "La mission M15 réunit l’algèbre (C2.1/C2.2), la division (B2.6) et la mesure (E2.6) avec les taux multiplicatifs en nombres naturels (B2.8). Trouver une dimension inconnue montre l’utilité concrète des équations !",
        "mistakes": [
          {
            "watch_en": "Multiplying Area × known side instead of dividing (e.g., 54 × 6 = 324 instead of 54 ÷ 6 = 9).",
            "watch_fr": "Multiplier l’aire par le côté connu au lieu de diviser (ex. : 54 × 6 au lieu de 54 ÷ 6).",
            "fix_en": "Check reasonableness immediately: 'Can one side of a 54 m² rectangle be 324 m long?' Use width × length = Area.",
            "fix_fr": "Vérifie la vraisemblance : « Un côté d’un rectangle de 54 m² peut-il mesurer 324 m ? »"
          },
          {
            "watch_en": "Scaling a rate by adding instead of multiplying (e.g., 4 runs = 36 kg → adding +5 for 9 runs).",
            "watch_fr": "Additionner dans un problème de taux au lieu de multiplier (ajouter +5 pour passer de 4 à 9).",
            "fix_en": "Always draw a 2-row rate table and find the unit rate (for 1 run) first, then multiply!",
            "fix_fr": "Trace toujours un tableau à 2 lignes, trouve le taux unitaire (pour 1 trajet), puis multiplie !"
          }
        ],
        "pre_hints_en": [
          "Write the area formula with a letter for the missing side first: known_side × ? = Area.",
          "For a rate problem, can you find the unit rate for 1 second or 1 trip before scaling up?"
        ],
        "pre_hints_fr": [
          "Écris d’abord la formule d’aire avec une lettre : côté_connu × ? = Aire.",
          "Pour un problème de taux, peux-tu trouver le taux unitaire (pour 1 unité) avant de multiplier ?"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Unknown Dimension / Dimension inconnue (E2.6)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Unknown Dimension / Dimension inconnue (E2.6)</text><text x=\"270\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0EA5A4\">Length / Longueur = ? m (9 m)</text><text x=\"192.5\" y=\"95.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#F97316\">Width / Largeur = 6 m</text><rect x=\"202.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"217.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"232.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"247.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"262.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"277.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"292.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"307.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"322.5\" y=\"46.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"202.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"217.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"232.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"247.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"262.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"277.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"292.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"307.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"322.5\" y=\"61.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"202.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"217.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"232.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"247.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"262.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"277.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"292.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"307.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"322.5\" y=\"76.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"202.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"217.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"232.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"247.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"262.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"277.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"292.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"307.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"322.5\" y=\"91.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"202.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"217.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"232.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"247.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"262.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"277.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"292.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"307.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"322.5\" y=\"106.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"202.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"217.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"232.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"247.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"262.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"277.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"292.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"307.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#E0F2FE\" stroke=\"#0D2238\" stroke-width=\"1\"/><rect x=\"322.5\" y=\"121.0\" width=\"15\" height=\"15\" fill=\"#BAE6FD\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"270\" y=\"156\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">Area / Aire = 54 m², Width = 6 m → Length = 54 ÷ 6 = 9 m</text></svg>"
    },
    {
      "id": "M16",
      "week": 16,
      "region": "R2",
      "title_en": "Canopy Boss Checkpoint: Airlift Mathematical Modelling",
      "title_fr": "Défi du Boss de la Canopée : Modélisation du pont aérien",
      "expectations_taught": [
        "C4",
        "B2.1",
        "A1"
      ],
      "expectations_practised": [
        "B1.2",
        "B2.5",
        "B2.6",
        "B2.8",
        "E2.6",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CN",
        "CM",
        "RR",
        "ST"
      ],
      "learning_skill": "Collaboration",
      "drone_link": "DL05",
      "badge_code": "B16",
      "badge_en": "Canopy Modelling Champion",
      "badge_fr": "Champion de modélisation de la Canopée",
      "story_en": "REGION 2 BOSS CHECKPOINT! The Cyber-Canopy Storm Shield needs a full emergency airlift—and Kestrel-9's flight code in DL05 also has a bug to fix! Use the 4-Step Mathematical Modelling Cycle (Understand → Analyse → Model → Assess), inverse checks, and calm SEL persistence to earn the Canopy Code Master seal!",
      "story_fr": "DÉFI FINAL DE LA RÉGION 2 ! Le bouclier de la Cyber-Canopée exige un pont aérien d’urgence, et le code de Crécerelle-9 (DL05) contient un bogue ! Applique la modélisation mathématique en 4 étapes (Comprendre → Analyser → Modéliser → Évaluer), les opérations inverses et la persévérance !",
      "concept_en": "Mathematical modelling (C4) solves real-world problems in 4 connected steps: 1. Understand the problem; 2. Analyse the situation & assumptions; 3. Create a mathematical model (using ×, ÷, equations, rates, or area); 4. Analyse and assess the model using inverse checks (B2.1) and SEL resilience (A1)—revising calmly if an answer isn't reasonable!",
      "concept_fr": "La modélisation mathématique (C4) résout des situations réelles en 4 étapes : 1. Comprendre le problème ; 2. Analyser la situation et les hypothèses ; 3. Créer un modèle mathématique (×, ÷, équations, taux, aire) ; 4. Analyser et évaluer le modèle par opérations inverses (B2.1) et persévérance socioémotionnelle (A1) !",
      "worked_example": {
        "problem_en": "An outpost needs 216 ration packs. A drone carries 6 packs per flight at 3 flights per hour. Model how many hours 2 drones need, and assess your model.",
        "problem_fr": "Un poste a besoin de 216 rations. Un drone transporte 6 rations par vol, à raison de 3 vols par heure. Modélise le nombre d’heures nécessaires avec 2 drones et évalue le modèle.",
        "steps_en": [
          "1. Understand: Goal = 216 packs; each drone carries 6 packs/flight × 3 flights/hr = 18 packs/hr (B2.8).",
          "2. Analyse: Assume steady weather and full 6-pack loads with no charging delays.",
          "3. Model: Total flights needed = 216 ÷ 6 = (180 ÷ 6) + (36 ÷ 6) = 36 flights (B2.6). At 3 flights/hr, 1 drone takes 36 ÷ 3 = 12 hrs, so 2 drones take 12 ÷ 2 = 6 hours!",
          "4. Assess: Inverse check (B2.1): 2 drones × 6 hrs × 18 packs/hr = 12 × 18 = 180 + 36 = 216 packs ✔. Reasonable!"
        ],
        "steps_fr": [
          "1. Comprendre : Objectif = 216 rations ; chaque drone porte 6 rations × 3 vols/h = 18 rations/h (B2.8).",
          "2. Analyser : Supposer une météo stable et des chargements complets de 6 rations.",
          "3. Modéliser : Vols requis = 216 ÷ 6 = 36 vols (B2.6). À 3 vols/h, 1 drone prend 36 ÷ 3 = 12 h, donc 2 drones prennent 12 ÷ 2 = 6 heures !",
          "4. Évaluer : Vérification inverse (B2.1) : 2 drones × 6 h × 18 rations/h = 216 rations ✔. Vraisemblable !"
        ]
      },
      "diagram_spec": {
        "kind": "metric_finance_or_vault",
        "mode": "vault",
        "title": "4-Step Modelling Cycle / Modélisation mathématique (C4)",
        "steps": [
          [
            "1. Understand",
            "#0EA5A4"
          ],
          [
            "2. Analyse",
            "#16A34A"
          ],
          [
            "3. Model",
            "#0284C7"
          ],
          [
            "4. Assess",
            "#F97316"
          ]
        ],
        "footer": "1. Comprendre → 2. Analyser → 3. Modéliser → 4. Évaluer"
      },
      "vocab": [
        [
          "mathematical modelling",
          "modélisation mathématique"
        ],
        [
          "assumptions",
          "hypothèses"
        ],
        [
          "unit rate",
          "taux unitaire"
        ],
        [
          "verify reasonableness",
          "vérifier la vraisemblance"
        ]
      ],
      "fact_drop": {
        "focus_en": "Region 2 Full Fact Mix (Boss Checkpoint Warm-Up, untimed)",
        "focus_fr": "Grand mélange de la Région 2 (Échauffement du Boss, sans chrono)",
        "strategy_en": "Take a calm breath (A1), pick the smartest strategy per fact, and double-check with inverses!",
        "strategy_fr": "Respire calmement (A1), choisis la meilleure stratégie et vérifie avec l’opération inverse !",
        "untimed": true,
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "8 × 9 = ?",
            "prompt_fr": "8 × 9 = ?",
            "input_type": "text",
            "answer": "72",
            "answer_fr": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Compare 9 groups of 8 with 10 groups of 8.",
            "hint1_fr": "Compare 9 groupes de 8 à 10 groupes de 8.",
            "hint2_en": "8 × 10 − 8 = 80 − 8.",
            "hint2_fr": "8 × 10 − 8 = 80 − 8.",
            "solution_en": "8 × 9 = 72.",
            "solution_fr": "8 × 9 = 72."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "56 ÷ 7 = ?",
            "prompt_fr": "56 ÷ 7 = ?",
            "input_type": "text",
            "answer": "8",
            "answer_fr": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Use the missing-factor family for 7.",
            "hint1_fr": "Utilise la famille des faits de 7.",
            "hint2_en": "7 × ? = 56.",
            "hint2_fr": "7 × ? = 56.",
            "solution_en": "56 ÷ 7 = 8.",
            "solution_fr": "56 ÷ 7 = 8."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "6 × 7 = ?",
            "prompt_fr": "6 × 7 = ?",
            "input_type": "text",
            "answer": "42",
            "answer_fr": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "Break 6 into 5 + 1.",
            "hint1_fr": "Décompose 6 en 5 + 1.",
            "hint2_en": "(5 × 7) + 7 = 35 + 7.",
            "hint2_fr": "(5 × 7) + 7 = 35 + 7.",
            "solution_en": "6 × 7 = 42.",
            "solution_fr": "6 × 7 = 42."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "prompt_en": "4 × 100 = ?",
            "prompt_fr": "4 × 100 = ?",
            "input_type": "text",
            "answer": "400",
            "answer_fr": "400",
            "accept": [
              "400"
            ],
            "hint1_en": "Think of place-value column shifts for ×100.",
            "hint1_fr": "Pense au décalage de colonnes pour ×100.",
            "hint2_en": "Shift 4 ones two columns left on the place-value chart.",
            "hint2_fr": "Décale 4 unités de deux rangs vers la gauche.",
            "solution_en": "4 × 100 = 400.",
            "solution_fr": "4 × 100 = 400."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "C4",
          "workspace_type": "scratchpad",
          "prompt_en": "During Step 4 (Assess / Évaluer) of mathematical modelling, what should a Canopy team do?",
          "prompt_fr": "À l’étape 4 (Évaluer) de la modélisation mathématique, que doit faire une équipe de la Canopée ?",
          "input_type": "mc",
          "choices_en": [
            "Test whether the model's answer is realistic, verify with inverse operations, and revise assumptions if needed.",
            "Skip checking and hide the original problem.",
            "Change the given measurements so the math feels easier.",
            "Stop right after the first calculation without re-reading the question."
          ],
          "choices_fr": [
            "Vérifier si la réponse est réaliste, contrôler avec les opérations inverses et ajuster les hypothèses au besoin.",
            "Sauter la vérification et cacher l’énoncé de départ.",
            "Changer les mesures données pour que le calcul soit plus simple.",
            "S’arrêter dès le premier calcul sans relire la question."
          ],
          "answer": "Test whether the model's answer is realistic, verify with inverse operations, and revise assumptions if needed.",
          "answer_fr": "Vérifier si la réponse est réaliste, contrôler avec les opérations inverses et ajuster les hypothèses au besoin.",
          "accept": [
            "Test whether the model's answer is realistic, verify with inverse operations, and revise assumptions if needed.",
            "Vérifier si la réponse est réaliste, contrôler avec les opérations inverses et ajuster les hypothèses au besoin.",
            "A",
            "a",
            "0"
          ],
          "hint1_en": "Assessing means checking both arithmetic accuracy and real-world sense!",
          "hint1_fr": "Évaluer veut dire vérifier l’exactitude des calculs et leur sens dans la réalité !",
          "hint2_en": "Good modellers test reasonableness and refine assumptions if conditions change.",
          "hint2_fr": "Un bon modélisateur vérifie la vraisemblance et ajuste ses hypothèses.",
          "solution_en": "Step 4 (Assess) checks real-world reasonableness, verifies math with inverse operations, and adjusts assumptions when needed.",
          "solution_fr": "L’étape 4 (Évaluer) vérifie la vraisemblance, contrôle les calculs par opérations inverses et ajuste les hypothèses."
        },
        {
          "id": "Q2",
          "expectation": "B2.5",
          "workspace_type": "dotgrid",
          "prompt_en": "Model Step 3 (Airlift Mass): 7 canopy drones each carry 138 kg of storm-shield panels. How many kilograms do they airlift in total?",
          "prompt_fr": "Modéliser (Masse) : 7 drones transportent chacun 138 kg de panneaux. Quelle masse totale en kg transportent-ils ?",
          "input_type": "text",
          "answer": "966",
          "answer_fr": "966",
          "accept": [
            "966",
            "966 kg",
            "966kg"
          ],
          "hint1_en": "Split 138 into 100 + 30 + 8 inside an area model.",
          "hint1_fr": "Décompose 138 en 100 + 30 + 8 dans un modèle d’aire.",
          "hint2_en": "(100 × 7) + (30 × 7) + (8 × 7) = 700 + 210 + 56.",
          "hint2_fr": "(100 × 7) + (30 × 7) + (8 × 7) = 700 + 210 + 56.",
          "solution_en": "138 × 7 = 700 + 210 + 56 = 966 kg.",
          "solution_fr": "138 × 7 = 700 + 210 + 56 = 966 kg."
        },
        {
          "id": "Q3",
          "expectation": "B2.6",
          "workspace_type": "scratchpad",
          "prompt_en": "Model Step 3 (Fair Share): 392 water bottles arrive and are shared equally among 8 canopy outposts. How many bottles per outpost? (392 ÷ 8)",
          "prompt_fr": "Modéliser (Partage) : 392 gourdes arrivent et sont réparties également entre 8 postes. Combien de gourdes par poste ? (392 ÷ 8)",
          "input_type": "text",
          "answer": "49",
          "answer_fr": "49",
          "accept": [
            "49"
          ],
          "hint1_en": "Use 40 × 8 = 320 as your first partial quotient chunk!",
          "hint1_fr": "Prends 40 × 8 = 320 comme premier paquet facile !",
          "hint2_en": "392 − 320 = 72; then 72 ÷ 8 = 9.",
          "hint2_fr": "392 − 320 = 72 ; puis 72 ÷ 8 = 9.",
          "solution_en": "392 ÷ 8 = (320 ÷ 8) + (72 ÷ 8) = 40 + 9 = 49 bottles. Check: 49 × 8 = 392 ✔.",
          "solution_fr": "392 ÷ 8 = 40 + 9 = 49 gourdes. Vérification : 49 × 8 = 392 ✔."
        },
        {
          "id": "Q4",
          "expectation": "E2.6",
          "workspace_type": "dotgrid",
          "prompt_en": "Landing Pad Model: A canopy helipad needs an area of 144 m² along an 8 m cliff ridge (width = 8 m). What unknown length in metres is required?",
          "prompt_fr": "Modèle d’aire : Une aire d’atterrissage exige une aire de 144 m² pour une largeur de 8 m. Quelle dimension inconnue (longueur en m) faut-il ?",
          "input_type": "text",
          "answer": "18",
          "answer_fr": "18",
          "accept": [
            "18",
            "18 m",
            "18m"
          ],
          "hint1_en": "Solve 8 × L = 144 using division: 144 ÷ 8.",
          "hint1_fr": "Résous 8 × L = 144 par division : 144 ÷ 8.",
          "hint2_en": "Split 144 into 80 + 64: (80 ÷ 8) + (64 ÷ 8).",
          "hint2_fr": "Décompose 144 en 80 + 64 : (80 ÷ 8) + (64 ÷ 8).",
          "solution_en": "L = 144 ÷ 8 = 10 + 8 = 18 m. Verify: 18 × 8 = 144 m² ✔.",
          "solution_fr": "L = 144 ÷ 8 = 10 + 8 = 18 m. Vérification : 18 × 8 = 144 m² ✔."
        },
        {
          "id": "Q5",
          "expectation": "B2.8",
          "workspace_type": "scratchpad",
          "prompt_en": "Multi-step Rate (B2.1 + B2.8): A winch pulls a crate at 16 m/min for 9 minutes, then a turbo winch pulls it at 25 m/min for 4 minutes. What total distance in metres is covered?",
          "prompt_fr": "Taux à étapes (B2.1 + B2.8) : Un treuil tire une caisse à 16 m/min pendant 9 minutes, puis un treuil turbo à 25 m/min pendant 4 minutes. Distance totale en m ?",
          "input_type": "text",
          "answer": "244",
          "answer_fr": "244",
          "accept": [
            "244",
            "244 m",
            "244m"
          ],
          "hint1_en": "Calculate both distances separately: 16 × 9 and 25 × 4.",
          "hint1_fr": "Calcule les deux distances séparément : 16 × 9 et 25 × 4.",
          "hint2_en": "16 × 9 = (10 × 9) + (6 × 9) = 144; 25 × 4 = 100. Add them!",
          "hint2_fr": "16 × 9 = 90 + 54 = 144 ; 25 × 4 = 100. Additionne-les !",
          "solution_en": "144 + 100 = 244 m total.",
          "solution_fr": "144 + 100 = 244 m au total."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "B2.1",
        "workspace_type": "scratchpad",
        "prompt_en": "SEL & Inverse Check (A1, B2.1): Your first model says sharing 252 solar lanterns equally among 6 huts gives 420 lanterns per hut. Why should you pause and revise?",
        "prompt_fr": "Réflexion (A1, B2.1) : Ton modèle indique que partager 252 lanternes entre 6 cabanes donne 420 lanternes chacune. Pourquoi faut-il faire une pause et corriger ?",
        "input_type": "mc",
        "choices_en": [
          "420 > 252 is impossible when sharing 252 items! Inverse check: 42 × 6 = 252 (a place-value slip added a zero; true answer is 42).",
          "420 is reasonable because division always makes numbers larger.",
          "You should multiply 252 × 6 = 1 512 instead.",
          "6 huts cannot share 252 items equally."
        ],
        "choices_fr": [
          "420 > 252 est impossible lors d’un partage de 252 objets ! Vérif. : 42 × 6 = 252 (la vraie réponse est 42).",
          "420 est logique parce que la division agrandit toujours les nombres.",
          "Il faut plutôt calculer 252 × 6 = 1 512.",
          "On ne peut pas partager 252 objets également entre 6 cabanes."
        ],
        "answer": "420 > 252 is impossible when sharing 252 items! Inverse check: 42 × 6 = 252 (a place-value slip added a zero; true answer is 42).",
        "answer_fr": "420 > 252 est impossible lors d’un partage de 252 objets ! Vérif. : 42 × 6 = 252 (la vraie réponse est 42).",
        "accept": [
          "420 > 252 is impossible when sharing 252 items! Inverse check: 42 × 6 = 252 (a place-value slip added a zero; true answer is 42).",
          "420 > 252 est impossible lors d’un partage de 252 objets ! Vérif. : 42 × 6 = 252 (la vraie réponse est 42).",
          "A",
          "a",
          "0"
        ],
        "hint1_en": "Compare the quotient 420 to the starting total 252, then run 420 × 6!",
        "hint1_fr": "Compare 420 au total de départ 252, puis vérifie 420 × 6 !",
        "hint2_en": "A single part cannot be larger than the whole 252! Try (240 ÷ 6) + (12 ÷ 6).",
        "hint2_fr": "Une part ne peut pas dépasser le tout 252 ! Calcule (240 ÷ 6) + (12 ÷ 6).",
        "solution_en": "Each share must be smaller than 252. (240 ÷ 6) + (12 ÷ 6) = 40 + 2 = 42, verified by 42 × 6 = 252 ✔.",
        "solution_fr": "Chaque part doit être plus petite que 252. (240 ÷ 6) + (12 ÷ 6) = 42, vérifié par 42 × 6 = 252 ✔."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M02",
        "expectation": "B1.2",
        "workspace_type": "numberline",
        "prompt_en": "Rewind to M02: Order these 4 canopy tower altitudes (in metres) from LEAST to GREATEST: 4 890, 4 098, 4 980, 4 809.",
        "prompt_fr": "Retour à M02 : Ordonne ces 4 altitudes (en mètres) du PLUS PETIT au PLUS GRAND : 4 890, 4 098, 4 980, 4 809.",
        "input_type": "mc",
        "choices_en": [
          "4 098 < 4 809 < 4 890 < 4 980",
          "4 098 < 4 890 < 4 809 < 4 980",
          "4 809 < 4 098 < 4 890 < 4 980",
          "4 980 < 4 890 < 4 809 < 4 098"
        ],
        "choices_fr": [
          "4 098 < 4 809 < 4 890 < 4 980",
          "4 098 < 4 890 < 4 809 < 4 980",
          "4 809 < 4 098 < 4 890 < 4 980",
          "4 980 < 4 890 < 4 809 < 4 098"
        ],
        "answer": "4 098 < 4 809 < 4 890 < 4 980",
        "answer_fr": "4 098 < 4 809 < 4 890 < 4 980",
        "accept": [
          "4 098 < 4 809 < 4 890 < 4 980",
          "A",
          "a",
          "0"
        ],
        "hint1_en": "Compare place by place from left to right: thousands are all 4, so compare hundreds (0, 8, 9).",
        "hint1_fr": "Compare de gauche à droite : les milliers valent tous 4, compare donc les centaines (0, 8, 9).",
        "hint2_en": "Between 4 809 and 4 890, compare the tens digits (0 tens < 9 tens).",
        "hint2_fr": "Entre 4 809 et 4 890, compare les dizaines (0 dizaine < 9 dizaines).",
        "solution_en": "4 098 < 4 809 < 4 890 < 4 980.",
        "solution_fr": "4 098 < 4 809 < 4 890 < 4 980."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C4",
        "workspace_type": "scratchpad",
        "prompt_en": "CANOPY BOSS MODEL: You must airlift 420 kg of shield gear. Drone A carries 24 kg per trip and completes 10 trips. Drone B carries 9 kg per trip to finish the remaining cargo. How many trips must Drone B make? (Don't forget to debug DL05 in the Drone Lab too!)",
        "prompt_fr": "MODÈLE DU BOSS : Tu dois livrer 420 kg de matériel. Le drone A porte 24 kg par vol et fait 10 vols. Le drone B porte 9 kg par vol pour terminer le reste. Combien de vols le drone B doit-il faire ? (N’oublie pas aussi de déboguer DL05 dans le Labo Drone !)",
        "input_type": "text",
        "answer": "20",
        "answer_fr": "20",
        "accept": [
          "20"
        ],
        "hint1_en": "Model step 1: How much cargo does Drone A deliver in 10 trips (24 × 10)?",
        "hint1_fr": "Étape 1 : Quelle masse le drone A livre-t-il en 10 vols (24 × 10) ?",
        "hint2_en": "24 × 10 = 240 kg. Remaining cargo = 420 − 240 = 180 kg. Now divide 180 ÷ 9!",
        "hint2_fr": "24 × 10 = 240 kg. Reste = 420 − 240 = 180 kg. Divise 180 ÷ 9 !",
        "solution_en": "Drone A: 24 × 10 = 240 kg. Remaining: 420 − 240 = 180 kg. Drone B: 180 ÷ 9 = 20 trips. Assess (check): 240 + (20 × 9) = 240 + 180 = 420 kg ✔.",
        "solution_fr": "Drone A : 24 × 10 = 240 kg. Reste : 420 − 240 = 180 kg. Drone B : 180 ÷ 9 = 20 vols. Évaluer : 240 + (20 × 9) = 420 kg ✔."
      },
      "guide": {
        "explain_en": "Mission M16 culminates Region 2 with Ontario Strand C4 (Mathematical Modelling), B2.1 (inverse checks), and A1 (SEL resilience). Celebrate mistakes spotted during Step 4 (Assess)—revising a model is what real mathematicians do! Also let learners debug starter code in Drone Lab DL05.",
        "explain_fr": "La mission M16 conclut la Région 2 avec le domaine C4 (modélisation mathématique), B2.1 (vérification inverse) et A1 (persévérance). Valorise les erreurs repérées à l’étape 4 (Évaluer) et laisse l’élève déboguer le Labo Drone DL05 !",
        "mistakes": [
          {
            "watch_en": "Jumping straight to one operation without listing what is known, what is assumed, and what is asked.",
            "watch_fr": "Se précipiter sur un calcul sans dégager les données, les hypothèses et la question.",
            "fix_en": "Pause on Step 1 & 2: have the learner state the target unit ('kg', 'hours', or 'trips') before computing.",
            "fix_fr": "Fais une pause aux étapes 1 et 2 : demande l’unité attendue (« kg », « heures » ou « vols ») avant de calculer."
          },
          {
            "watch_en": "Accepting an unreasonable answer without testing it via inverse operations.",
            "watch_fr": "Accepter un résultat irréaliste sans le vérifier par l’opération inverse.",
            "fix_en": "Ask Step 4's golden question: 'Does that make sense on the island, and can we multiply/add back to verify?'",
            "fix_fr": "Pose la question d’or de l’étape 4 : « Est-ce réaliste et peux-tu vérifier par l’opération inverse ? »"
          }
        ],
        "pre_hints_en": [
          "Walk through the 4 circles: 1. What do we know? 2. What stays steady? 3. What math operations model it? 4. How can we verify?",
          "If a model gets stuck, take a breath (A1)—checking with an inverse operation shows you exactly where to adjust!"
        ],
        "pre_hints_fr": [
          "Suis les 4 étapes : 1. Que sait-on ? 2. Quelles hypothèses ? 3. Quel calcul modélise ? 4. Comment vérifier ?",
          "Si tu bloques, respire calmement (A1) : la vérification inverse révèle exactement comment ajuster le modèle !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"4-Step Modelling Cycle / Modélisation mathématique (C4)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">4-Step Modelling Cycle / Modélisation mathématique (C4)</text><circle cx=\"116.2\" cy=\"82\" r=\"42\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"116.2\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#FFFFFF\">1. Understand</text><circle cx=\"218.8\" cy=\"82\" r=\"42\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"218.8\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#FFFFFF\">2. Analyse</text><circle cx=\"321.2\" cy=\"82\" r=\"42\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"321.2\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#FFFFFF\">3. Model</text><circle cx=\"423.8\" cy=\"82\" r=\"42\" fill=\"#F97316\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"423.8\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#FFFFFF\">4. Assess</text><text x=\"270\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">1. Comprendre → 2. Analyser → 3. Modéliser → 4. Évaluer</text></svg>"
    },
    {
      "id": "M17",
      "week": 17,
      "region": "R3",
      "title_en": "Glacier Rations: Fractions from Halves to Tenths",
      "title_fr": "Rations du glacier : Fractions des demis aux dixièmes",
      "badge_code": "3/4",
      "badge_en": "Glacier Fraction Scout",
      "badge_fr": "Éclaireur des fractions",
      "story_en": "Your expedition climbs the icy switchbacks of Frost-Peak Citadel! To keep every scout warm, the supply depot splits ration bars, thermal blankets, and water crates into equal parts from halves to tenths. Read the numerator and denominator carefully before packing each sled.",
      "story_fr": "Ton expédition gravit les lacets glacés de la Citadelle du Pic Givré ! Pour garder chaque éclaireur au chaud, le dépôt divise les barres de ration, les couvertures thermiques et les caisses d’eau en parts égales des demis aux dixièmes. Lis bien le numérateur et le dénominateur !",
      "concept_en": "A fraction describes equal-sized parts of one whole (from halves /2 up to tenths /10). The denominator (bottom) tells how many equal parts make 1 whole. The numerator (top) tells how many of those equal parts are counted or shaded.",
      "concept_fr": "Une fraction décrit des parts égales d’un tout (des demis /2 jusqu’aux dixièmes /10). Le dénominateur (en bas) indique le nombre total de parts égales dans 1 tout. Le numérateur (en haut) indique combien de ces parts égales sont comptées ou ombrées.",
      "worked_example": {
        "problem_en": "An emergency glacier bar is scored into 8 equal squares. Maya eats 5 squares. What fraction of the whole bar did Maya eat, and what do the numerator and denominator show?",
        "problem_fr": "Une barre d’urgence est découpée en 8 carrés égaux. Maya mange 5 carrés. Quelle fraction de la barre entière Maya a-t-elle mangée, et que montrent le numérateur et le dénominateur ?",
        "steps_en": [
          "Count the equal parts in 1 whole bar: 8 equal squares → denominator = 8.",
          "Count the parts eaten: 5 squares → numerator = 5.",
          "Write the fraction: 5/8 (five eighths) of the whole bar."
        ],
        "steps_fr": [
          "Compte les parts égales dans 1 barre entière : 8 carrés égaux → dénominateur = 8.",
          "Compte les parts mangées : 5 carrés → numérateur = 5.",
          "Écris la fraction : 5/8 (cinq huitièmes) de la barre entière."
        ]
      },
      "diagram_spec": {
        "kind": "fraction_bars",
        "title": "Glacier Rations: Numerator / Denominator | Numérateur / Dénominateur",
        "bars": [
          {
            "num": 1,
            "den": 2,
            "label": "1/2 (1 of 2 / 1 sur 2)",
            "color": "#0EA5A4"
          },
          {
            "num": 3,
            "den": 4,
            "label": "3/4 (3 of 4 / 3 sur 4)",
            "color": "#0284C7"
          },
          {
            "num": 5,
            "den": 8,
            "label": "5/8 (5 of 8 / 5 sur 8)",
            "color": "#F97316"
          }
        ],
        "footer": "Denominator (bottom) = equal parts in 1 whole | Numerator (top) = parts counted"
      },
      "vocab": [
        [
          "numerator",
          "numérateur"
        ],
        [
          "denominator",
          "dénominateur"
        ],
        [
          "equal parts",
          "parts égales"
        ],
        [
          "whole",
          "tout (entier)"
        ]
      ],
      "expectations_taught": [
        "B1.4"
      ],
      "expectations_practised": [
        "E1.1",
        "B2.2"
      ],
      "processes": [
        "RR",
        "CN",
        "CM",
        "RP"
      ],
      "learning_skill": "Organization",
      "drone_link": null,
      "fact_drop": {
        "focus_en": "Equal-share division & inverse multiplication facts (B2.2)",
        "focus_fr": "Faits de division en partage équitable et multiplication inverse (B2.2)",
        "strategy_en": "Turn division into a missing-factor check: 24 ÷ 4 = ? asks 4 × ? = 24.",
        "strategy_fr": "Transforme la division en multiplication : 24 ÷ 4 = ? revient à 4 × ? = 24.",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "24 ÷ 4 =",
            "prompt_fr": "24 ÷ 4 =",
            "answer": "6",
            "accept": [
              "6"
            ],
            "hint1_en": "Think: 4 groups of what number make 24?",
            "hint1_fr": "Pense : 4 groupes de quel nombre donnent 24 ?",
            "hint2_en": "4 × 5 = 20, so add 1 more 4 to reach 24.",
            "hint2_fr": "4 × 5 = 20, donc ajoute 1 autre 4 pour atteindre 24.",
            "solution_en": "24 ÷ 4 = 6 because 4 × 6 = 24.",
            "solution_fr": "24 ÷ 4 = 6 car 4 × 6 = 24."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "35 ÷ 5 =",
            "prompt_fr": "35 ÷ 5 =",
            "answer": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Skip-count by 5s up to 35.",
            "hint1_fr": "Compte par bonds de 5 jusqu’à 35.",
            "hint2_en": "5 × 6 = 30, and one more 5 makes 35.",
            "hint2_fr": "5 × 6 = 30, et un autre 5 donne 35.",
            "solution_en": "35 ÷ 5 = 7 because 5 × 7 = 35.",
            "solution_fr": "35 ÷ 5 = 7 car 5 × 7 = 35."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "48 ÷ 6 =",
            "prompt_fr": "48 ÷ 6 =",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Double 24 ÷ 6 = 4, or check 6 × 8.",
            "hint1_fr": "Double 24 ÷ 6 = 4, ou vérifie 6 × 8.",
            "hint2_en": "6 × 7 = 42, plus 6 equals 48.",
            "hint2_fr": "6 × 7 = 42, plus 6 égale 48.",
            "solution_en": "48 ÷ 6 = 8 because 6 × 8 = 48.",
            "solution_fr": "48 ÷ 6 = 8 car 6 × 8 = 48."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "6 × 9 =",
            "prompt_fr": "6 × 9 =",
            "answer": "54",
            "accept": [
              "54"
            ],
            "hint1_en": "Use 6 × 10 − 6.",
            "hint1_fr": "Utilise 6 × 10 − 6.",
            "hint2_en": "60 − 6 = 54.",
            "hint2_fr": "60 − 6 = 54.",
            "solution_en": "6 × 9 = 6 × 10 − 6 = 60 − 6 = 54.",
            "solution_fr": "6 × 9 = 6 × 10 − 6 = 60 − 6 = 54."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "B1.4",
          "workspace_type": "fractionbar",
          "prompt_en": "A rectangular thermal blanket is divided into 6 equal strips. 5 strips are painted teal. What fraction of the whole blanket is teal?",
          "prompt_fr": "Une couverture thermique rectangulaire est divisée en 6 bandes égales. 5 bandes sont peintes en turquoise. Quelle fraction de la couverture entière est turquoise ?",
          "answer": "5/6",
          "accept": [
            "5/6",
            "5 / 6"
          ],
          "hint1_en": "The total number of equal strips goes in the denominator (bottom).",
          "hint1_fr": "Le nombre total de bandes égales va au dénominateur (en bas).",
          "hint2_en": "5 counted strips out of 6 equal strips is written numerator/denominator.",
          "hint2_fr": "5 bandes comptées sur 6 bandes égales s’écrit numérateur/dénominateur.",
          "solution_en": "5 out of 6 equal strips = 5/6 (five sixths / cinq sixièmes).",
          "solution_fr": "5 bandes égales sur 6 = 5/6 (cinq sixièmes)."
        },
        {
          "id": "Q2",
          "input_type": "text",
          "expectation": "B1.4",
          "workspace_type": "fractionbar",
          "prompt_en": "In the fraction 7/10, which number is the denominator (the number of equal parts in one whole)?",
          "prompt_fr": "Dans la fraction 7/10, quel nombre est le dénominateur (le nombre de parts égales dans un tout) ?",
          "answer": "10",
          "accept": [
            "10"
          ],
          "hint1_en": "The denominator is the bottom number of a fraction.",
          "hint1_fr": "Le dénominateur est le nombre du bas dans une fraction.",
          "hint2_en": "In 7/10, 7 is the numerator and the other number tells the whole is split into tenths.",
          "hint2_fr": "Dans 7/10, 7 est le numérateur et l’autre nombre indique des dixièmes.",
          "solution_en": "The denominator is 10 (10 equal parts make 1 whole).",
          "solution_fr": "Le dénominateur est 10 (10 parts égales forment 1 tout)."
        },
        {
          "id": "Q3",
          "input_type": "mc",
          "expectation": "B1.4",
          "workspace_type": "fractionbar",
          "prompt_en": "Which model describes the fraction 3/5 (three fifths)?",
          "prompt_fr": "Quel modèle décrit la fraction 3/5 (trois cinquièmes) ?",
          "choices_en": [
            "3 shaded parts out of 5 equal parts",
            "5 shaded parts out of 3 equal parts",
            "3 shaded parts out of 8 equal parts",
            "2 shaded parts out of 5 equal parts"
          ],
          "choices_fr": [
            "3 parts ombrées sur 5 parts égales",
            "5 parts ombrées sur 3 parts égales",
            "3 parts ombrées sur 8 parts égales",
            "2 parts ombrées sur 5 parts égales"
          ],
          "answer": "3 shaded parts out of 5 equal parts",
          "answer_fr": "3 parts ombrées sur 5 parts égales",
          "accept": [
            "3 shaded parts out of 5 equal parts",
            "3 parts ombrées sur 5 parts égales",
            "a",
            "A"
          ],
          "hint1_en": "Numerator = 3 (shaded parts); Denominator = 5 (equal parts in the whole).",
          "hint1_fr": "Numérateur = 3 (parts ombrées) ; Dénominateur = 5 (parts égales du tout).",
          "hint2_en": "Match 3 on top and 5 equal parts in the whole on the bottom.",
          "hint2_fr": "Associe 3 en haut et 5 parts égales au total en bas.",
          "solution_en": "3/5 means 3 equal parts shaded out of 5 equal parts in the whole.",
          "solution_fr": "3/5 signifie 3 parts égales ombrées sur 5 parts égales dans le tout."
        },
        {
          "id": "Q4",
          "input_type": "text",
          "expectation": "E1.1",
          "workspace_type": "dotgrid",
          "prompt_en": "A rectangular glacier solar panel has 4 right angles and 2 lines of symmetry (one vertical, one horizontal). If you fold it along BOTH lines of symmetry, how many equal rectangular parts does it split into?",
          "prompt_fr": "Un panneau solaire rectangulaire possède 4 angles droits et 2 axes de symétrie (un vertical et un horizontal). Si tu le plies selon LES DEUX axes de symétrie, en combien de parties rectangulaires égales est-il divisé ?",
          "answer": "4",
          "accept": [
            "4"
          ],
          "hint1_en": "First fold along 1 line of symmetry to get 2 halves.",
          "hint1_fr": "Plie d’abord selon 1 axe de symétrie pour obtenir 2 demis.",
          "hint2_en": "Then fold those 2 halves across the second line of symmetry: 2 × 2 = ?",
          "hint2_fr": "Puis plie ces 2 demis selon le second axe : 2 × 2 = ?",
          "solution_en": "Folding along both symmetry lines cuts each half in half, creating 4 equal fourths (quarters).",
          "solution_fr": "Plier selon les deux axes de symétrie coupe chaque demi en deux, créant 4 quarts égaux."
        },
        {
          "id": "Q5",
          "input_type": "text",
          "expectation": "B1.4",
          "workspace_type": "fractionbar",
          "prompt_en": "A crate holds 10 identical water canisters. 3 canisters are empty and the rest are full. What fraction of the canisters are FULL?",
          "prompt_fr": "Une caisse contient 10 bidons d’eau identiques. 3 bidons sont vides et les autres sont pleins. Quelle fraction des bidons est PLEINE ?",
          "answer": "7/10",
          "answer_fr": "7/10",
          "accept": [
            "7/10",
            "7 / 10"
          ],
          "hint1_en": "Find how many canisters are full first: 10 − 3.",
          "hint1_fr": "Trouve d’abord combien de bidons sont pleins : 10 − 3.",
          "hint2_en": "Put the full count (7) over the total number of canisters (10).",
          "hint2_fr": "Place le nombre de bidons pleins (7) sur le total de bidons (10).",
          "solution_en": "10 − 3 = 7 full canisters out of 10 total, so 7/10 are full.",
          "solution_fr": "10 − 3 = 7 bidons pleins sur 10 au total, donc 7/10 sont pleins."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "mc",
        "expectation": "B1.4",
        "workspace_type": "fractionbar",
        "prompt_en": "Why must all parts in a fraction bar model be EQUAL in size?",
        "prompt_fr": "Pourquoi toutes les parts d’un modèle de fraction doivent-elles être de taille ÉGALE ?",
        "choices_en": [
          "Because a fraction compares equal-sized parts of one whole",
          "Because the numerator must always be larger than the denominator",
          "Because fractions only work for circles, never bars",
          "Because unequal parts double the denominator"
        ],
        "choices_fr": [
          "Parce qu’une fraction compare des parts de même grandeur d’un tout",
          "Parce que le numérateur doit toujours être plus grand que le dénominateur",
          "Parce que les fractions ne fonctionnent qu’avec des cercles",
          "Parce que des parts inégales doublent le dénominateur"
        ],
        "answer": "Because a fraction compares equal-sized parts of one whole",
        "answer_fr": "Parce qu’une fraction compare des parts de même grandeur d’un tout",
        "accept": [
          "Because a fraction compares equal-sized parts of one whole",
          "Parce qu’une fraction compare des parts de même grandeur d’un tout",
          "a",
          "A"
        ],
        "hint1_en": "Think about sharing a bar fairly—would 1 tiny sliver and 1 giant chunk both count as 1/2?",
        "hint1_fr": "Pense à un partage équitable : un minuscule morceau et un gros morceau valent-ils tous deux 1/2 ?",
        "hint2_en": "Equal-sized parts ensure every unit fraction (like 1/4) has the exact same size.",
        "hint2_fr": "Des parts égales assurent que chaque fraction unitaire a la même valeur.",
        "solution_en": "Fractions represent equal-sized parts of a whole; unequal pieces do not show fair fractions.",
        "solution_fr": "Les fractions représentent des parts égales d’un tout ; des morceaux inégaux faussent la fraction."
      },
      "revisit": {
        "id": "S2",
        "input_type": "mc",
        "expectation": "E1.1",
        "from_mission": "M07",
        "workspace_type": "dotgrid",
        "prompt_en": "Spiral Check (M07): How many lines of symmetry does a non-square rectangle have?",
        "prompt_fr": "Rappel en spirale (M07) : Combien d’axes de symétrie possède un rectangle non carré ?",
        "choices_en": [
          "1",
          "2",
          "4",
          "8"
        ],
        "choices_fr": [
          "1",
          "2",
          "4",
          "8"
        ],
        "answer": "2",
        "answer_fr": "2",
        "accept": [
          "2",
          "b",
          "B"
        ],
        "hint1_en": "Try folding a rectangle corner-to-corner: do the edges line up?",
        "hint1_fr": "Essaie de plier un rectangle en diagonale : les bords coïncident-ils ?",
        "hint2_en": "Only the horizontal midline and vertical midline fold onto themselves.",
        "hint2_fr": "Seules les lignes médianes horizontale et verticale plient parfaitement la figure.",
        "solution_en": "A non-square rectangle has 2 lines of symmetry (diagonals do not match unless all sides are equal).",
        "solution_fr": "Un rectangle non carré possède 2 axes de symétrie (les diagonales ne sont pas des axes)."
      },
      "challenge": {
        "id": "C1",
        "input_type": "text",
        "expectation": "B1.4",
        "workspace_type": "fractionbar",
        "prompt_en": "Storm Boss Challenge: A glacier cake is cut into 9 equal slices. Liam takes 1/3 of the whole cake (3 slices) and Nora takes 4/9 of the whole cake. What fraction of the whole cake is left?",
        "prompt_fr": "Défi du Boss : Un gâteau givré est coupé en 9 parts égales. Liam prend 1/3 du gâteau entier (3 parts) et Nora prend 4/9 du gâteau entier. Quelle fraction du gâteau entier reste-t-il ?",
        "answer": "2/9",
        "accept": [
          "2/9",
          "2 / 9"
        ],
        "hint1_en": "First add the number of slices Liam and Nora took out of the 9 slices.",
        "hint1_fr": "Additionne d’abord les parts prises par Liam et Nora sur les 9 parts.",
        "hint2_en": "3 slices + 4 slices = 7 slices taken. Subtract from 9 slices to find what is left.",
        "hint2_fr": "3 parts + 4 parts = 7 parts prises. Soustrais de 9 parts pour trouver le reste.",
        "solution_en": "Liam took 3/9 and Nora took 4/9 (7/9 total), leaving 9/9 − 7/9 = 2/9 of the cake.",
        "solution_fr": "Liam a pris 3/9 et Nora 4/9 (7/9 en tout), il reste donc 9/9 − 7/9 = 2/9 du gâteau."
      },
      "guide": {
        "explain_en": "Focus on equal partitioning from halves (/2) to tenths (/10). Always ask: 'How many EQUAL parts make 1 whole?' (denominator) before 'How many parts are we counting?' (numerator). Connect folding rectangles (E1.1) directly to creating equal area fractions.",
        "explain_fr": "Insistez sur le partage en parts égales des demis (/2) aux dixièmes (/10). Demandez toujours : « Combien de parts ÉGALES forment 1 tout ? » (dénominateur) avant « Combien de parts comptons-nous ? » (numérateur). Reliez les axes de symétrie du rectangle (E1.1) aux fractions d’aire.",
        "mistakes": [
          {
            "watch_en": "Reversing numerator and denominator (writing 5/3 instead of 3/5).",
            "watch_fr": "Inverser le numérateur et le dénominateur (écrire 5/3 au lieu de 3/5).",
            "fix_en": "Point to the fraction bar: D is Down for Denominator (whole parts); N is up for Numerator (counted parts).",
            "fix_fr": "Rappelez : le Dénominateur est en Dessous (parts du tout), le Numérateur au-dessus (parts comptées)."
          },
          {
            "watch_en": "Counting unshaded parts by mistake when asked for shaded parts (or vice versa).",
            "watch_fr": "Compter les parts vides au lieu des parts pleines (ou l’inverse).",
            "fix_en": "Have the learner underline the target word ('shaded', 'full', or 'left') before writing the numerator.",
            "fix_fr": "Faites souligner le mot clé (« pleins », « ombrées », « reste ») avant d’écrire le numérateur."
          }
        ],
        "pre_hints_en": [
          "Always check first that all pieces in the model have equal size.",
          "Write the denominator first (total equal parts in 1 whole), then count the target numerator."
        ],
        "pre_hints_fr": [
          "Vérifie toujours d’abord que toutes les parts du modèle ont la même grandeur.",
          "Écris le dénominateur en premier (total de parts égales), puis compte le numérateur demandé."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Glacier Rations: Numerator / Denominator | Numérateur / Dénominateur\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Glacier Rations: Numerator / Denominator | Numérateur / Dénominateur</text><rect x=\"34.0\" y=\"36\" width=\"170.0\" height=\"26\" fill=\"#0EA5A4\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"36\" width=\"170.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"53.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">1/2 (1 of 2 / 1 sur 2)</text><rect x=\"34.0\" y=\"70\" width=\"85.0\" height=\"26\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"119.0\" y=\"70\" width=\"85.0\" height=\"26\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"70\" width=\"85.0\" height=\"26\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"289.0\" y=\"70\" width=\"85.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"87.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">3/4 (3 of 4 / 3 sur 4)</text><rect x=\"34.0\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"76.5\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"119.0\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"161.5\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"246.5\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"289.0\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"331.5\" y=\"104\" width=\"42.5\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"121.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">5/8 (5 of 8 / 5 sur 8)</text><text x=\"270\" y=\"156\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">Denominator (bottom) = equal parts in 1 whole | Numerator (top) = parts counted</text></svg>"
    },
    {
      "id": "M18",
      "week": 18,
      "region": "R3",
      "title_en": "Expedition Fair-Share & Fractional Remainders",
      "title_fr": "Partage équitable et restes en fraction",
      "badge_code": "4¼",
      "badge_en": "Fair-Share Quartermaster",
      "badge_fr": "Intendant du partage",
      "story_en": "Four sled teams arrive cold and hungry at the Frost-Peak outpost! No crumb can go to waste: you must compare fair-share fractions across 2 to 10 sharers and split leftover loaves and ropes using fractional remainders.",
      "story_fr": "Quatre équipes de traîneaux arrivent affamées au poste du Pic Givré ! Rien ne doit être gaspillé : tu dois comparer des fractions de partage équitable (de 2 à 10 personnes) et diviser les restes de pains et de cordes en fractions.",
      "concept_en": "Sharing a wholes among b sharers gives a ÷ b = a/b each. For the same amount shared, FEWER sharers mean LARGER pieces (3/4 > 3/5). When dividing whole numbers with a leftover, write the remainder as a fraction over the divisor: 17 ÷ 4 = 4 R1 = 4 1/4.",
      "concept_fr": "Partager a touts entre b personnes donne a ÷ b = a/b chacune. Pour une même quantité, MOINS il y a de personnes, PLUS chaque part est grande (3/4 > 3/5). Lors d’une division avec reste, écris le reste en fraction sur le diviseur : 17 ÷ 4 = 4 reste 1 = 4 1/4.",
      "worked_example": {
        "problem_en": "4 sled teams share 17 loaves equally. How many loaves does each team receive, expressing the remainder as a fraction?",
        "problem_fr": "4 équipes de traîneaux se partagent équitablement 17 pains. Combien de pains chaque équipe reçoit-elle en exprimant le reste en fraction ?",
        "steps_en": [
          "Find the largest multiple of 4 less than 17: 4 × 4 = 16 loaves (4 whole loaves per team).",
          "Find the leftover: 17 − 16 = 1 loaf remaining to split among 4 teams.",
          "Split 1 leftover loaf by 4: 1 ÷ 4 = 1/4. Each team receives 4 1/4 loaves (or 17/4)."
        ],
        "steps_fr": [
          "Trouve le plus grand multiple de 4 sous 17 : 4 × 4 = 16 pains (4 pains entiers par équipe).",
          "Calcule le reste : 17 − 16 = 1 pain restant à partager entre 4 équipes.",
          "Divise 1 pain par 4 : 1 ÷ 4 = 1/4. Chaque équipe reçoit 4 1/4 pains (ou 17/4)."
        ]
      },
      "diagram_spec": {
        "kind": "fraction_bars",
        "title": "Fair-Share Comparison & Remainder | Partage équitable et reste",
        "bars": [
          {
            "num": 3,
            "den": 4,
            "label": "3 ÷ 4 = 3/4 (bigger / plus grand)",
            "color": "#0EA5A4"
          },
          {
            "num": 3,
            "den": 5,
            "label": "3 ÷ 5 = 3/5 (smaller / plus petit)",
            "color": "#F97316"
          },
          {
            "num": 1,
            "den": 4,
            "label": "1/4 rest (17÷4 = 4 1/4)",
            "color": "#0284C7"
          }
        ],
        "footer": "Fewer sharers = bigger piece (3/4 > 3/5) | Remainder ÷ divisor = fraction"
      },
      "vocab": [
        [
          "fair share",
          "partage équitable"
        ],
        [
          "fractional remainder",
          "reste en fraction"
        ],
        [
          "mixed number",
          "nombre fractionnaire"
        ],
        [
          "divisor",
          "diviseur"
        ]
      ],
      "expectations_taught": [
        "B1.5",
        "B2.6"
      ],
      "expectations_practised": [
        "B1.4",
        "B2.5",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RR",
        "CM"
      ],
      "learning_skill": "Collaboration",
      "drone_link": null,
      "fact_drop": {
        "focus_en": "Near-multiple division mental checks (B2.2)",
        "focus_fr": "Vérification mentale des divisions près d’un multiple (B2.2)",
        "strategy_en": "Spot the closest multiple below the target (e.g., 29 ÷ 4 → 4 × 7 = 28, remainder 1).",
        "strategy_fr": "Repère le multiple juste en dessous (ex. : 29 ÷ 4 → 4 × 7 = 28, reste 1).",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "For 29 ÷ 4, what is the whole-number quotient (before the remainder)?",
            "prompt_fr": "Pour 29 ÷ 4, quel est le quotient entier (avant le reste) ?",
            "answer": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Find the closest multiple of 4 that does not go past 29.",
            "hint1_fr": "Trouve le plus grand multiple de 4 qui ne dépasse pas 29.",
            "hint2_en": "4 × 7 = 28 and 4 × 8 = 32.",
            "hint2_fr": "4 × 7 = 28 et 4 × 8 = 32.",
            "solution_en": "4 × 7 = 28, so the whole-number quotient is 7 (with 1 left over).",
            "solution_fr": "4 × 7 = 28, donc le quotient entier est 7 (il reste 1)."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "For 38 ÷ 5, what whole number is left over (the remainder)?",
            "prompt_fr": "Pour 38 ÷ 5, quel nombre entier reste-t-il (le reste) ?",
            "answer": "3",
            "accept": [
              "3"
            ],
            "hint1_en": "What is the largest multiple of 5 under 38?",
            "hint1_fr": "Quel est le plus grand multiple de 5 inférieur à 38 ?",
            "hint2_en": "5 × 7 = 35. Subtract 35 from 38.",
            "hint2_fr": "5 × 7 = 35. Soustrais 35 de 38.",
            "solution_en": "5 × 7 = 35, and 38 − 35 = 3 left over.",
            "solution_fr": "5 × 7 = 35, et 38 − 35 = 3 de reste."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "For 50 ÷ 6, what is the whole-number quotient?",
            "prompt_fr": "Pour 50 ÷ 6, quel est le quotient entier ?",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Test 6 × 8 vs 6 × 9.",
            "hint1_fr": "Compare 6 × 8 et 6 × 9.",
            "hint2_en": "6 × 8 = 48 (6 × 9 = 54 is too big).",
            "hint2_fr": "6 × 8 = 48 (6 × 9 = 54 dépasse 50).",
            "solution_en": "6 × 8 = 48, so the whole-number quotient is 8 (remainder 2).",
            "solution_fr": "6 × 8 = 48, donc le quotient entier est 8 (reste 2)."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "For 67 ÷ 8, what whole number is left over (the remainder)?",
            "prompt_fr": "Pour 67 ÷ 8, quel nombre entier reste-t-il (le reste) ?",
            "answer": "3",
            "accept": [
              "3"
            ],
            "hint1_en": "Recall 8 × 8.",
            "hint1_fr": "Rappelle-toi 8 × 8.",
            "hint2_en": "8 × 8 = 64, and 67 − 64 = ?",
            "hint2_fr": "8 × 8 = 64, et 67 − 64 = ?",
            "solution_en": "8 × 8 = 64, leaving a remainder of 67 − 64 = 3.",
            "solution_fr": "8 × 8 = 64, ce qui laisse un reste de 67 − 64 = 3."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "B1.5",
          "workspace_type": "fractionbar",
          "prompt_en": "3 loaves of bannock bread are shared equally among 4 crews. What fraction of a loaf does each crew receive?",
          "prompt_fr": "3 pains bannique sont partagés équitablement entre 4 équipes. Quelle fraction d’un pain chaque équipe reçoit-elle ?",
          "answer": "3/4",
          "accept": [
            "3/4",
            "3 / 4"
          ],
          "hint1_en": "Split each of the 3 loaves into 4 equal quarters.",
          "hint1_fr": "Coupe chacun des 3 pains en 4 quarts égaux.",
          "hint2_en": "Each crew gets 1 quarter from each of the 3 loaves: 3 ÷ 4 = ?",
          "hint2_fr": "Chaque équipe reçoit 1 quart de chacun des 3 pains : 3 ÷ 4 = ?",
          "solution_en": "3 loaves ÷ 4 crews = 3/4 of a loaf per crew.",
          "solution_fr": "3 pains ÷ 4 équipes = 3/4 de pain par équipe."
        },
        {
          "id": "Q2",
          "input_type": "mc",
          "expectation": "B1.5",
          "workspace_type": "fractionbar",
          "prompt_en": "Team A shares 2 pizzas equally among 3 scouts (2/3 each). Team B shares 2 identical pizzas equally among 5 scouts (2/5 each). Which team gets a LARGER share per scout?",
          "prompt_fr": "L’équipe A partage 2 pizzas entre 3 éclaireurs (2/3 chacun). L’équipe B partage 2 pizzas identiques entre 5 éclaireurs (2/5 chacun). Quelle équipe obtient la PLUS GRANDE part par personne ?",
          "choices_en": [
            "Team A (2/3)",
            "Team B (2/5)",
            "Both teams get equal shares",
            "Cannot tell without cutting"
          ],
          "choices_fr": [
            "Équipe A (2/3)",
            "Équipe B (2/5)",
            "Les deux équipes ont des parts égales",
            "Impossible à savoir"
          ],
          "answer": "Team A (2/3)",
          "answer_fr": "Équipe A (2/3)",
          "accept": [
            "Team A (2/3)",
            "Équipe A (2/3)",
            "a",
            "A"
          ],
          "hint1_en": "Both teams have 2 whole pizzas, so compare how many scouts share them.",
          "hint1_fr": "Les deux équipes ont 2 pizzas : compare le nombre de personnes qui partagent.",
          "hint2_en": "Sharing among 3 people leaves larger slices than sharing among 5 people.",
          "hint2_fr": "Partager entre 3 personnes donne des pointes plus grandes qu’entre 5 personnes.",
          "solution_en": "Team A gets larger pieces: 2/3 > 2/5 because thirds are larger than fifths.",
          "solution_fr": "L’équipe A reçoit de plus grandes parts : 2/3 > 2/5 car des tiers sont plus grands que des cinquièmes."
        },
        {
          "id": "Q3",
          "input_type": "text",
          "expectation": "B2.6",
          "workspace_type": "fractionbar",
          "prompt_en": "Share 29 energy bars equally among 4 scouts. Express the remainder as a fraction (write as a mixed number like 4 1/2 or improper fraction like 29/4).",
          "prompt_fr": "Partage équitablement 29 barres énergétiques entre 4 éclaireurs. Exprime le reste en fraction (écris un nombre fractionnaire comme 4 1/2 ou une fraction impropre comme 29/4).",
          "answer": "7 1/4",
          "accept": [
            "7 1/4",
            "29/4"
          ],
          "hint1_en": "From Fact Drop: 4 × 7 = 28, leaving 1 whole bar.",
          "hint1_fr": "Rappel : 4 × 7 = 28, il reste donc 1 barre entière.",
          "hint2_en": "Share that 1 leftover bar among 4 scouts: 1 ÷ 4 = 1/4.",
          "hint2_fr": "Partage cette barre restante entre 4 éclaireurs : 1 ÷ 4 = 1/4.",
          "solution_en": "29 ÷ 4 = 7 whole bars with 1 leftover shared by 4 → 7 1/4 bars (or 29/4).",
          "solution_fr": "29 ÷ 4 = 7 barres entières et 1 barre partagée en 4 → 7 1/4 barres (ou 29/4)."
        },
        {
          "id": "Q4",
          "input_type": "text",
          "expectation": "B2.6",
          "workspace_type": "dotgrid",
          "prompt_en": "38 metres of climbing rope are cut into 5 equal pieces. How many metres long is each piece? (Write as a mixed number or improper fraction.)",
          "prompt_fr": "On coupe 38 mètres de corde d’escalade en 5 morceaux égaux. Quelle est la longueur de chaque morceau en mètres ? (Écris un nombre fractionnaire ou une fraction impropre.)",
          "answer": "7 3/5",
          "accept": [
            "7 3/5",
            "38/5",
            "7.6",
            "7,6"
          ],
          "hint1_en": "5 × 7 = 35 metres, leaving 3 metres left to split.",
          "hint1_fr": "5 × 7 = 35 mètres, il reste 3 mètres à partager.",
          "hint2_en": "Divide the leftover 3 metres by 5 pieces: 3 ÷ 5 = 3/5.",
          "hint2_fr": "Divise les 3 mètres restants par 5 morceaux : 3 ÷ 5 = 3/5.",
          "solution_en": "38 ÷ 5 = 7 with 3 leftover → 7 3/5 m (or 38/5 m).",
          "solution_fr": "38 ÷ 5 = 7 avec un reste de 3 → 7 3/5 m (ou 38/5 m)."
        },
        {
          "id": "Q5",
          "input_type": "mc",
          "expectation": "B1.5",
          "workspace_type": "fractionbar",
          "prompt_en": "Order these fair-share fractions from LEAST to GREATEST: 3/8, 3/4, 3/6.",
          "prompt_fr": "Ordonne ces fractions de partage du PLUS PETIT au PLUS GRAND : 3/8, 3/4, 3/6.",
          "choices_en": [
            "3/8, 3/6, 3/4",
            "3/4, 3/6, 3/8",
            "3/6, 3/8, 3/4",
            "3/8, 3/4, 3/6"
          ],
          "choices_fr": [
            "3/8 ; 3/6 ; 3/4",
            "3/4 ; 3/6 ; 3/8",
            "3/6 ; 3/8 ; 3/4",
            "3/8 ; 3/4 ; 3/6"
          ],
          "answer": "3/8, 3/6, 3/4",
          "answer_fr": "3/8 ; 3/6 ; 3/4",
          "accept": [
            "3/8, 3/6, 3/4",
            "3/8 ; 3/6 ; 3/4",
            "a",
            "A"
          ],
          "hint1_en": "All three fractions have numerator 3 (3 items shared).",
          "hint1_fr": "Les trois fractions ont un numérateur de 3 (3 objets partagés).",
          "hint2_en": "The biggest denominator (8 sharers) gives the smallest share; the smallest denominator (4 sharers) gives the largest share.",
          "hint2_fr": "Le plus grand dénominateur (8 personnes) donne la plus petite part ; le plus petit (4) donne la plus grande.",
          "solution_en": "3/8 < 3/6 (= 1/2) < 3/4, because eighths are smaller than sixths, and sixths are smaller than fourths.",
          "solution_fr": "3/8 < 3/6 (= 1/2) < 3/4, car les huitièmes sont plus petits que les sixièmes, et les sixièmes plus petits que les quarts."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "text",
        "expectation": "B2.6",
        "workspace_type": "fractionbar",
        "prompt_en": "Share 19 litres of warm broth equally among 3 thermos flasks. Write the amount in each flask as a mixed number or improper fraction.",
        "prompt_fr": "Partage équitablement 19 litres de bouillon chaud entre 3 thermos. Écris la quantité dans chaque thermos en nombre fractionnaire ou en fraction impropre.",
        "answer": "6 1/3",
        "accept": [
          "6 1/3",
          "19/3"
        ],
        "hint1_en": "What multiple of 3 is closest below 19? (3 × 6 = 18).",
        "hint1_fr": "Quel multiple de 3 est juste sous 19 ? (3 × 6 = 18).",
        "hint2_en": "19 − 18 = 1 litre left over, split across 3 flasks = 1/3.",
        "hint2_fr": "19 − 18 = 1 litre restant, partagé en 3 thermos = 1/3.",
        "solution_en": "19 ÷ 3 = 6 R1 → 6 1/3 litres per flask (or 19/3).",
        "solution_fr": "19 ÷ 3 = 6 reste 1 → 6 1/3 litres par thermos (ou 19/3)."
      },
      "revisit": {
        "id": "S2",
        "input_type": "text",
        "expectation": "B2.5",
        "from_mission": "M10",
        "workspace_type": "dotgrid",
        "prompt_en": "Spiral Check (M10): Each of 6 sled teams carries 145 kg of gear. What is the total mass in kilograms?",
        "prompt_fr": "Rappel en spirale (M10) : Chacune des 6 équipes de traîneaux transporte 145 kg d’équipement. Quelle est la masse totale en kilogrammes ?",
        "answer": "870",
        "accept": [
          "870",
          "870 kg"
        ],
        "hint1_en": "Split 145 into 100 + 40 + 5 and multiply each part by 6.",
        "hint1_fr": "Décompose 145 en 100 + 40 + 5 et multiplie chaque partie par 6.",
        "hint2_en": "6 × 100 = 600, 6 × 40 = 240, 6 × 5 = 30. Add them!",
        "hint2_fr": "6 × 100 = 600, 6 × 40 = 240, 6 × 5 = 30. Additionne-les !",
        "solution_en": "600 + 240 + 30 = 870 kg.",
        "solution_fr": "600 + 240 + 30 = 870 kg."
      },
      "challenge": {
        "id": "C1",
        "input_type": "mc",
        "expectation": "B1.5",
        "workspace_type": "fractionbar",
        "prompt_en": "Storm Boss Challenge: At Table 1, 4 scouts share 3 pies equally. At Table 2, 8 scouts share 5 pies equally. At which table does each scout get a larger piece?",
        "prompt_fr": "Défi du Boss : À la table 1, 4 éclaireurs se partagent 3 tartes. À la table 2, 8 éclaireurs se partagent 5 tartes. À quelle table chaque éclaireur obtient-il une plus grande part ?",
        "choices_en": [
          "Table 1 (3/4 = 6/8, which is greater than 5/8)",
          "Table 2 (5/8 is greater than 3/4)",
          "Both tables get the exact same amount",
          "Table 2 because 5 pies is more than 3 pies"
        ],
        "choices_fr": [
          "Table 1 (3/4 = 6/8, ce qui est plus grand que 5/8)",
          "Table 2 (5/8 est plus grand que 3/4)",
          "Les deux tables reçoivent exactement la même part",
          "Table 2 car 5 tartes est plus grand que 3 tartes"
        ],
        "answer": "Table 1 (3/4 = 6/8, which is greater than 5/8)",
        "answer_fr": "Table 1 (3/4 = 6/8, ce qui est plus grand que 5/8)",
        "accept": [
          "Table 1 (3/4 = 6/8, which is greater than 5/8)",
          "Table 1 (3/4 = 6/8, ce qui est plus grand que 5/8)",
          "a",
          "A"
        ],
        "hint1_en": "Compare 3/4 (Table 1) and 5/8 (Table 2). Notice 4 doubled is 8!",
        "hint1_fr": "Compare 3/4 (table 1) et 5/8 (table 2). Remarque que le double de 4 est 8 !",
        "hint2_en": "If Table 1 doubled to 8 scouts and 6 pies, each scout still gets 3/4 = 6/8, compared to 5/8 at Table 2.",
        "hint2_fr": "3/4 équivaut à 6/8, que l’on compare facilement à 5/8.",
        "solution_en": "Table 1 gives 3/4 = 6/8 per scout, which beats Table 2's 5/8 per scout!",
        "solution_fr": "La table 1 donne 3/4 = 6/8 par personne, ce qui est plus grand que 5/8 à la table 2 !"
      },
      "guide": {
        "explain_en": "Link fair sharing directly to division: a items shared among b people = a ÷ b = a/b. When dividing larger numbers (B2.6), always make students put the remainder OVER the divisor instead of stopping at 'R1'.",
        "explain_fr": "Reliez directement le partage équitable à la division : a objets partagés entre b personnes = a ÷ b = a/b. Pour la division (B2.6), habituez l’élève à placer le reste SUR le diviseur plutôt que d’écrire seulement « R1 ».",
        "mistakes": [
          {
            "watch_en": "Thinking 3/5 > 3/4 because 5 > 4.",
            "watch_fr": "Croire que 3/5 > 3/4 parce que 5 > 4.",
            "fix_en": "Use the sharing story: sharing 3 bars with 5 people gives SMALLER pieces than sharing with 4 people.",
            "fix_fr": "Utilisez l’histoire du partage : partager 3 barres entre 5 personnes donne des parts PLUS PETITES qu’entre 4."
          },
          {
            "watch_en": "Leaving remainders as '7 R1' or writing '7 1/29' instead of '7 1/4'.",
            "watch_fr": "Laisser « 7 reste 1 » ou écrire « 7 1/29 » au lieu de « 7 1/4 ».",
            "fix_en": "Draw the 1 leftover bar and cut it by the divisor (4 sharers → 1/4).",
            "fix_fr": "Dessinez la barre restante et découpez-la selon le diviseur (4 personnes → 1/4)."
          }
        ],
        "pre_hints_en": [
          "Sharing the same amount among MORE people makes EACH piece smaller.",
          "For fractional remainders, divide the leftover whole number by the divisor."
        ],
        "pre_hints_fr": [
          "Partager une même quantité entre PLUS de personnes rend CHAQUE part plus petite.",
          "Pour le reste en fraction, place le reste au numérateur et le diviseur au dénominateur."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Fair-Share Comparison &amp; Remainder | Partage équitable et reste\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Fair-Share Comparison &amp; Remainder | Partage équitable et reste</text><rect x=\"34.0\" y=\"36\" width=\"85.0\" height=\"26\" fill=\"#0EA5A4\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"119.0\" y=\"36\" width=\"85.0\" height=\"26\" fill=\"#0EA5A4\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"36\" width=\"85.0\" height=\"26\" fill=\"#0EA5A4\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"289.0\" y=\"36\" width=\"85.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"53.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">3 ÷ 4 = 3/4 (bigger / plus grand)</text><rect x=\"34.0\" y=\"70\" width=\"68.0\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"102.0\" y=\"70\" width=\"68.0\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"170.0\" y=\"70\" width=\"68.0\" height=\"26\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"238.0\" y=\"70\" width=\"68.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"306.0\" y=\"70\" width=\"68.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"87.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">3 ÷ 5 = 3/5 (smaller / plus petit)</text><rect x=\"34.0\" y=\"104\" width=\"85.0\" height=\"26\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"119.0\" y=\"104\" width=\"85.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"104\" width=\"85.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"289.0\" y=\"104\" width=\"85.0\" height=\"26\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"121.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">1/4 rest (17÷4 = 4 1/4)</text><text x=\"270\" y=\"156\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">Fewer sharers = bigger piece (3/4 &gt; 3/5) | Remainder ÷ divisor = fraction</text></svg>"
    },
    {
      "id": "M19",
      "week": 19,
      "region": "R3",
      "title_en": "Ice-Bridge Steps: Fraction Counting to 10 & Unit-Fraction Multiplication",
      "title_fr": "Pont de glace : Compter en fractions jusqu’à 10 et fractions unitaires",
      "badge_code": "1/4",
      "badge_en": "Ice-Bridge Stepper",
      "badge_fr": "Arpenteur du pont de glace",
      "story_en": "Across the frozen chasm stretches a plank bridge built from equal unit-fraction tiles! Count forward by halves, thirds, fourths, fifths, sixths, eighths, and tenths all the way past 1 whole up to 10, and connect repeated hops to multiplying a unit fraction by a whole number.",
      "story_fr": "Au-dessus du gouffre gelé s’étend un pont fait de dalles d’une fraction unitaire ! Compte par demis, tiers, quarts, cinquièmes, sixièmes, huitièmes et dixièmes au-delà de 1 entier jusqu’à 10, et relie l’addition répétée à la multiplication d’une fraction unitaire par un nombre naturel.",
      "concept_en": "Fraction counting continues past 1 whole (4/4 = 1, 5/4, 6/4, 7/4, 8/4 = 2, ... up to 40/4 = 10). Repeated addition of a unit fraction 1/d equals multiplying by a whole number: 7 hops of 1/4 = 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 = 7 × 1/4 = 7/4 (or 1 3/4).",
      "concept_fr": "Le comptage en fractions continue au-delà de 1 entier (4/4 = 1, 5/4, 6/4, 7/4, 8/4 = 2, ... jusqu’à 40/4 = 10). L’addition répétée d’une fraction unitaire 1/d équivaut à la multiplier par un nombre naturel : 7 bonds de 1/4 = 7 × 1/4 = 7/4 (ou 1 3/4).",
      "worked_example": {
        "problem_en": "Each ice-bridge plank is 1/4 metre long. What is the total length of 7 planks laid end to end?",
        "problem_fr": "Chaque dalle du pont de glace mesure 1/4 de mètre. Quelle est la longueur totale de 7 dalles mises bout à bout ?",
        "steps_en": [
          "Write repeated addition: 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4.",
          "Write as multiplication of a unit fraction: 7 × 1/4 = 7/4 (keep denominator 4!).",
          "Since 4/4 = 1 whole, 7/4 m = 1 3/4 m."
        ],
        "steps_fr": [
          "Écris l’addition répétée : 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4.",
          "Écris comme multiplication d’une fraction unitaire : 7 × 1/4 = 7/4 (le dénominateur 4 ne change pas !).",
          "Puisque 4/4 = 1 entier, 7/4 m = 1 3/4 m."
        ]
      },
      "diagram_spec": {
        "kind": "number_line",
        "title": "Counting & Unit-Fraction Multiplication: 7 × 1/4 = 7/4",
        "start": 0,
        "end": 2,
        "ticks": [
          0,
          0.25,
          0.5,
          0.75,
          1,
          1.25,
          1.5,
          1.75,
          2
        ],
        "tick_labels": [
          "0",
          "1/4",
          "2/4",
          "3/4",
          "4/4 (1)",
          "5/4",
          "6/4",
          "7/4",
          "8/4 (2)"
        ],
        "jumps": [
          {
            "from": 0,
            "to": 1,
            "label": "4 × 1/4 = 1",
            "color": "#0EA5A4"
          },
          {
            "from": 1,
            "to": 1.75,
            "label": "+ 3 × 1/4",
            "color": "#F97316"
          }
        ],
        "points": [
          {
            "val": 1.75,
            "label": "7 × 1/4 = 7/4",
            "color": "#0284C7"
          }
        ],
        "footer": "1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 = 7 × 1/4 = 7/4 (1 3/4)"
      },
      "vocab": [
        [
          "unit fraction",
          "fraction unitaire"
        ],
        [
          "repeated addition",
          "addition répétée"
        ],
        [
          "improper fraction",
          "fraction impropre"
        ],
        [
          "step / hop",
          "bond"
        ]
      ],
      "expectations_taught": [
        "B1.6",
        "B2.7"
      ],
      "expectations_practised": [
        "B1.5",
        "B2.2"
      ],
      "processes": [
        "RR",
        "CN",
        "RP",
        "ST"
      ],
      "learning_skill": "Independent Work",
      "drone_link": null,
      "fact_drop": {
        "focus_en": "Mixed 4, 6, 7, 8, 9 multiplication & division facts (B2.2)",
        "focus_fr": "Faits mixtes de 4, 6, 7, 8 et 9 (B2.2)",
        "strategy_en": "Use known anchors (like 7×7=49 or 6×10=60) and step up or down by one group.",
        "strategy_fr": "Pars de repères connus (comme 7×7=49 ou 6×10=60) et ajuste d’un groupe.",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "7 × 8 =",
            "prompt_fr": "7 × 8 =",
            "answer": "56",
            "accept": [
              "56"
            ],
            "hint1_en": "Start from 7 × 7 = 49 and add one more 7.",
            "hint1_fr": "Pars de 7 × 7 = 49 et ajoute un autre 7.",
            "hint2_en": "49 + 7 = 56.",
            "hint2_fr": "49 + 7 = 56.",
            "solution_en": "7 × 8 = 56 (5-6-7-8 memory bridge: 56 = 7 × 8!).",
            "solution_fr": "7 × 8 = 56."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "9 × 6 =",
            "prompt_fr": "9 × 6 =",
            "answer": "54",
            "accept": [
              "54"
            ],
            "hint1_en": "Compute 10 × 6 and subtract 6.",
            "hint1_fr": "Calcule 10 × 6 et soustrais 6.",
            "hint2_en": "60 − 6 = 54.",
            "hint2_fr": "60 − 6 = 54.",
            "solution_en": "9 × 6 = 54.",
            "solution_fr": "9 × 6 = 54."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "63 ÷ 7 =",
            "prompt_fr": "63 ÷ 7 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Think: 7 × ? = 63.",
            "hint1_fr": "Pense : 7 × ? = 63.",
            "hint2_en": "7 × 10 = 70, minus 7 gives 63.",
            "hint2_fr": "7 × 10 = 70, moins 7 donne 63.",
            "solution_en": "63 ÷ 7 = 9 because 7 × 9 = 63.",
            "solution_fr": "63 ÷ 7 = 9 car 7 × 9 = 63."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "32 ÷ 4 =",
            "prompt_fr": "32 ÷ 4 =",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Halve 32 twice (32 → 16 → ?).",
            "hint1_fr": "Divise 32 par 2 deux fois (32 → 16 → ?).",
            "hint2_en": "Half of 16 is 8.",
            "hint2_fr": "La moitié de 16 est 8.",
            "solution_en": "32 ÷ 4 = 8 because 4 × 8 = 32.",
            "solution_fr": "32 ÷ 4 = 8 car 4 × 8 = 32."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "B1.6",
          "workspace_type": "numberline",
          "prompt_en": "Count forward by fifths: 1/5, 2/5, 3/5, 4/5, 5/5 (1), 6/5, ___. Write the next fraction.",
          "prompt_fr": "Compte par cinquièmes : 1/5, 2/5, 3/5, 4/5, 5/5 (1), 6/5, ___. Écris la fraction suivante.",
          "answer": "7/5",
          "accept": [
            "7/5",
            "1 2/5"
          ],
          "hint1_en": "Each step adds 1/5, so the numerator grows by 1.",
          "hint1_fr": "Chaque bond ajoute 1/5, donc le numérateur augmente de 1.",
          "hint2_en": "After 6 fifths comes 7 fifths.",
          "hint2_fr": "Après 6 cinquièmes viennent 7 cinquièmes.",
          "solution_en": "The next step is 7/5 (which is also 1 2/5).",
          "solution_fr": "Le pas suivant est 7/5 (soit 1 2/5)."
        },
        {
          "id": "Q2",
          "input_type": "text",
          "expectation": "B1.6",
          "workspace_type": "numberline",
          "prompt_en": "When counting by thirds (1/3, 2/3, 3/3 = 1, ...), how many thirds equal 6 wholes? (Find the missing numerator in ?/3 = 6.)",
          "prompt_fr": "En comptant par tiers (1/3, 2/3, 3/3 = 1, ...), combien de tiers font 6 entiers ? (Trouve le numérateur dans ?/3 = 6.)",
          "answer": "18",
          "accept": [
            "18",
            "18/3"
          ],
          "hint1_en": "There are 3 thirds in 1 whole.",
          "hint1_fr": "Il y a 3 tiers dans 1 entier.",
          "hint2_en": "Multiply 6 wholes by 3 thirds each: 6 × 3 = ?",
          "hint2_fr": "Multiplie 6 entiers par 3 tiers chacun : 6 × 3 = ?",
          "solution_en": "6 × 3 = 18 thirds (18/3 = 6).",
          "solution_fr": "6 × 3 = 18 tiers (18/3 = 6)."
        },
        {
          "id": "Q3",
          "input_type": "text",
          "expectation": "B2.7",
          "workspace_type": "numberline",
          "prompt_en": "Write the result of 1/6 + 1/6 + 1/6 + 1/6 + 1/6 = 5 × 1/6.",
          "prompt_fr": "Écris le résultat de 1/6 + 1/6 + 1/6 + 1/6 + 1/6 = 5 × 1/6.",
          "answer": "5/6",
          "accept": [
            "5/6",
            "5 / 6"
          ],
          "hint1_en": "We are adding 5 pieces of size 1/6.",
          "hint1_fr": "On additionne 5 morceaux de taille 1/6.",
          "hint2_en": "Only the numerator multiplies by 5; the denominator stays 6.",
          "hint2_fr": "Seul le numérateur est multiplié par 5 ; le dénominateur reste 6.",
          "solution_en": "5 × 1/6 = 5/6.",
          "solution_fr": "5 × 1/6 = 5/6."
        },
        {
          "id": "Q4",
          "input_type": "text",
          "expectation": "B2.7",
          "workspace_type": "fractionbar",
          "prompt_en": "Each cryo-cell stores 1/8 of a tank of energy. How many tanks do 11 cryo-cells store? (Write as an improper fraction or mixed number.)",
          "prompt_fr": "Chaque pile cryo stocke 1/8 de réservoir d’énergie. Combien de réservoirs 11 piles stockent-elles ? (Écris une fraction impropre ou un nombre fractionnaire.)",
          "answer": "11/8",
          "accept": [
            "11/8",
            "1 3/8"
          ],
          "hint1_en": "Compute 11 × 1/8 by counting 11 eighths.",
          "hint1_fr": "Calcule 11 × 1/8 en comptant 11 huitièmes.",
          "hint2_en": "11 eighths = 11/8 (and 8/8 = 1 whole, leaving 1 3/8).",
          "hint2_fr": "11 huitièmes = 11/8 (et 8/8 = 1 entier, donc 1 3/8).",
          "solution_en": "11 × 1/8 = 11/8 tanks (or 1 3/8 tanks).",
          "solution_fr": "11 × 1/8 = 11/8 réservoir (ou 1 3/8)."
        },
        {
          "id": "Q5",
          "input_type": "text",
          "expectation": "B1.6",
          "workspace_type": "numberline",
          "prompt_en": "Count forward by tenths: 27/10, 28/10, 29/10, ___. Write the WHOLE NUMBER that comes next!",
          "prompt_fr": "Compte par dixièmes : 27/10, 28/10, 29/10, ___. Écris le NOMBRE NATUREL (entier) suivant !",
          "answer": "3",
          "accept": [
            "3",
            "30/10"
          ],
          "hint1_en": "After 29/10 comes 30/10.",
          "hint1_fr": "Après 29/10 vient 30/10.",
          "hint2_en": "How many groups of 10 tenths make 30 tenths? (30 ÷ 10 = ?)",
          "hint2_fr": "Combien de groupes de 10 dixièmes font 30 dixièmes ? (30 ÷ 10 = ?)",
          "solution_en": "30/10 = 3 wholes!",
          "solution_fr": "30/10 = 3 entiers !"
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "mc",
        "expectation": "B2.7",
        "workspace_type": "numberline",
        "prompt_en": "Which fraction equals 9 × 1/5?",
        "prompt_fr": "Quelle fraction est égale à 9 × 1/5 ?",
        "choices_en": [
          "9/5",
          "9/45",
          "1/45",
          "5/9"
        ],
        "choices_fr": [
          "9/5",
          "9/45",
          "1/45",
          "5/9"
        ],
        "answer": "9/5",
        "answer_fr": "9/5",
        "accept": [
          "9/5",
          "1 4/5",
          "a",
          "A"
        ],
        "hint1_en": "9 copies of 1 fifth means the size of each piece stays fifths (/5).",
        "hint1_fr": "9 copies de 1 cinquième gardent la même taille de part : des cinquièmes (/5).",
        "hint2_en": "Count 9 fifths: 9 × 1/5 = ?/5.",
        "hint2_fr": "Compte 9 cinquièmes : 9 × 1/5 = ?/5.",
        "solution_en": "9 × 1/5 = 9/5 (never multiply the denominator by 9!).",
        "solution_fr": "9 × 1/5 = 9/5 (il ne faut jamais multiplier le dénominateur par 9 !)."
      },
      "revisit": {
        "id": "S2",
        "input_type": "mc",
        "expectation": "B1.5",
        "from_mission": "M18",
        "workspace_type": "fractionbar",
        "prompt_en": "Spiral Check (M18): Which fair-share amount is LARGER: 4/5 or 4/8?",
        "prompt_fr": "Rappel en spirale (M18) : Quelle part équitable est LA PLUS GRANDE : 4/5 ou 4/8 ?",
        "choices_en": [
          "4/5",
          "4/8",
          "They are equal",
          "Cannot compare"
        ],
        "choices_fr": [
          "4/5",
          "4/8",
          "Elles sont égales",
          "Impossible à comparer"
        ],
        "answer": "4/5",
        "answer_fr": "4/5",
        "accept": [
          "4/5",
          "a",
          "A"
        ],
        "hint1_en": "Both share 4 wholes. Compare 5 sharers vs 8 sharers.",
        "hint1_fr": "Les deux partagent 4 touts. Compare 5 personnes contre 8 personnes.",
        "hint2_en": "Fewer sharers means each share is larger.",
        "hint2_fr": "Moins il y a de personnes, plus chaque part est grande.",
        "solution_en": "4/5 is larger than 4/8 (= 1/2).",
        "solution_fr": "4/5 est plus grand que 4/8 (= 1/2)."
      },
      "challenge": {
        "id": "C1",
        "input_type": "text",
        "expectation": "B1.6",
        "workspace_type": "numberline",
        "prompt_en": "Storm Boss Challenge: Kestrel-9 hops along the ice-bridge in steps of 1/4 from 0 all the way to 8 3/4. How many 1/4-steps did Kestrel-9 take in total?",
        "prompt_fr": "Défi du Boss : Crécerelle-9 avance par bonds de 1/4 à partir de 0 jusqu’à 8 3/4. Combien de bonds de 1/4 Crécerelle-9 a-t-il faits au total ?",
        "answer": "35",
        "accept": [
          "35",
          "35 steps",
          "35 bonds"
        ],
        "hint1_en": "Each whole takes 4 steps of 1/4. How many steps are in 8 wholes?",
        "hint1_fr": "Chaque entier prend 4 bonds de 1/4. Combien de bonds dans 8 entiers ?",
        "hint2_en": "8 × 4 = 32 steps, then add 3 more fourths for the 3/4.",
        "hint2_fr": "8 × 4 = 32 bonds, puis ajoute 3 quarts pour le 3/4.",
        "solution_en": "8 wholes = 32/4, plus 3/4 = 35/4, so 35 steps of 1/4!",
        "solution_fr": "8 entiers = 32/4, plus 3/4 = 35/4, soit 35 bonds de 1/4 !"
      },
      "guide": {
        "explain_en": "Have students chant fraction counts aloud past 1 ('3/4, 4/4 is 1 whole, 5/4, 6/4, 7/4, 8/4 is 2 wholes...') while stepping along a number line. Emphasize why n × (1/d) = n/d: the denominator names the unit (like 'apples'), so 7 × 1 fourth = 7 fourths.",
        "explain_fr": "Faites compter à voix haute au-delà de 1 (« 3/4, 4/4 font 1 entier, 5/4, 6/4... ») sur une droite numérique. Soulignez pourquoi n × (1/d) = n/d : le dénominateur nomme la taille de la part (comme un nom d’objet) — 7 fois 1 quart = 7 quarts.",
        "mistakes": [
          {
            "watch_en": "Multiplying both numerator and denominator by the whole number (7 × 1/4 = 7/28).",
            "watch_fr": "Multiplier aussi le dénominateur (7 × 1/4 = 7/28).",
            "fix_en": "Say it in words: '7 copies of 1 fourth is 7 fourths, NOT 7 twenty-eighths!'",
            "fix_fr": "Dites-le en mots : « 7 copies de 1 quart font 7 quarts, pas 7 vingt-huitièmes ! »"
          },
          {
            "watch_en": "Stopping fraction counts at 1 whole (thinking fractions cannot be larger than 1).",
            "watch_fr": "Croire que les fractions s’arrêtent à 1 entier.",
            "fix_en": "Use the number line up to 10 (e.g. 8/4 = 2, 12/4 = 3, 40/4 = 10).",
            "fix_fr": "Montrez sur la droite jusqu’à 10 (ex. : 8/4 = 2, 12/4 = 3, 40/4 = 10)."
          }
        ],
        "pre_hints_en": [
          "When multiplying a unit fraction by a whole number, the denominator stays the same!",
          "Every d/d steps completes 1 more whole on the number line."
        ],
        "pre_hints_fr": [
          "Quand tu multiplies une fraction unitaire par un entier, le dénominateur ne change pas !",
          "Chaque d/d bonds complètent 1 entier de plus sur la droite numérique."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 162\" width=\"100%\" role=\"img\" aria-label=\"Counting &amp; Unit-Fraction Multiplication: 7 × 1/4 = 7/4\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"160\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"22\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Counting &amp; Unit-Fraction Multiplication: 7 × 1/4 = 7/4</text><line x1=\"42\" y1=\"102\" x2=\"498\" y2=\"102\" stroke=\"#0D2238\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"505,102 496,97 496,107\" fill=\"#0D2238\"/><polygon points=\"35,102 44,97 44,107\" fill=\"#0D2238\"/><line x1=\"42.0\" y1=\"95\" x2=\"42.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"42.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><line x1=\"99.0\" y1=\"95\" x2=\"99.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"99.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1/4</text><line x1=\"156.0\" y1=\"95\" x2=\"156.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"156.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">2/4</text><line x1=\"213.0\" y1=\"95\" x2=\"213.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"213.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">3/4</text><line x1=\"270.0\" y1=\"95\" x2=\"270.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"270.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">4/4 (1)</text><line x1=\"327.0\" y1=\"95\" x2=\"327.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"327.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">5/4</text><line x1=\"384.0\" y1=\"95\" x2=\"384.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"384.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">6/4</text><line x1=\"441.0\" y1=\"95\" x2=\"441.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"441.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">7/4</text><line x1=\"498.0\" y1=\"95\" x2=\"498.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"498.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">8/4 (2)</text><path d=\"M 42.0 98 Q 156.0 50 270.0 98\" fill=\"none\" stroke=\"#0EA5A4\" stroke-width=\"2.2\" stroke-dasharray=\"4 2\"/><polygon points=\"270.0,98 266.0,90 273.0,92\" fill=\"#0EA5A4\"/><rect x=\"120.0\" y=\"50.0\" width=\"72\" height=\"17\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"1\"/><text x=\"156.0\" y=\"62.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0EA5A4\">4 × 1/4 = 1</text><path d=\"M 270.0 98 Q 355.5 36 441.0 98\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"2.2\" stroke-dasharray=\"4 2\"/><polygon points=\"441.0,98 437.0,90 444.0,92\" fill=\"#F97316\"/><rect x=\"319.5\" y=\"36.0\" width=\"72\" height=\"17\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1\"/><text x=\"355.5\" y=\"48.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#F97316\">+ 3 × 1/4</text><circle cx=\"441.0\" cy=\"102\" r=\"6.5\" fill=\"#0284C7\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><rect x=\"399.0\" y=\"66\" width=\"84\" height=\"18\" rx=\"6\" fill=\"#0284C7\"/><text x=\"441.0\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">7 × 1/4 = 7/4</text><text x=\"270\" y=\"150\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 = 7 × 1/4 = 7/4 (1 3/4)</text></svg>"
    },
    {
      "id": "M20",
      "week": 20,
      "region": "R3",
      "title_en": "Thermal Sensors: Decimal Tenths & Whole-Number Rounding",
      "title_fr": "Capteurs thermiques : Dixièmes décimaux et arrondissement",
      "badge_code": "0.1",
      "badge_en": "Decimal Tenths Tracker",
      "badge_fr": "Pisteur des dixièmes",
      "story_en": "Frost-Peak's thermal sensors report glacier ice thickness and melt temperatures to the nearest tenth! In English we write a decimal point (0.7); in French we write a decimal comma (0,7). Read, compare, order, and round decimal tenths to the nearest whole number.",
      "story_fr": "Les capteurs thermiques du Pic Givré mesurent la glace et les températures au dixième près ! En français, on utilise une virgule décimale (0,7), alors qu’en anglais on met un point (0.7). Lis, compare, ordonne et arrondis les dixièmes décimaux au nombre naturel le plus près.",
      "concept_en": "One tenth (1/10 = 0.1) is one of 10 equal parts between two whole numbers. To compare decimal tenths, check the ONES column first, then the TENTHS column. To round to the nearest whole number: tenths 0.5 and higher round UP; tenths 0.4 and lower round DOWN.",
      "concept_fr": "Un dixième (1/10 = 0,1) est l’une des 10 parts égales entre deux entiers consécutifs. Pour comparer des dixièmes décimaux, regarde d’abord la colonne des UNITÉS, puis celle des DIXIÈMES. Pour arrondir à l’entier près : 0,5 et plus arrondissent vers le HAUT ; 0,4 et moins vers le BAS.",
      "worked_example": {
        "problem_en": "Two thermal sensors read 2.7 and 2.4. Which reading is greater, and what does each round to at the nearest whole number?",
        "problem_fr": "Deux capteurs thermiques affichent 2,7 et 2,4. Quelle lecture est la plus grande, et quel est l’arrondi de chaque nombre à l’entier le plus près ?",
        "steps_en": [
          "Compare ones (both have 2), then tenths: 7 tenths > 4 tenths, so 2.7 > 2.4.",
          "Round 2.7: 7 tenths is ≥ 5 tenths (only 0.3 away from 3), so 2.7 rounds UP to 3.",
          "Round 2.4: 4 tenths is < 5 tenths (0.4 away from 2), so 2.4 rounds DOWN to 2."
        ],
        "steps_fr": [
          "Compare les unités (2 chacun), puis les dixièmes : 7 dixièmes > 4 dixièmes, donc 2,7 > 2,4.",
          "Arrondis 2,7 : 7 dixièmes ≥ 5 dixièmes (à seulement 0,3 de 3), donc 2,7 arrondit à 3.",
          "Arrondis 2,4 : 4 dixièmes < 5 dixièmes (à 0,4 de 2), donc 2,4 arrondit à 2."
        ]
      },
      "diagram_spec": {
        "kind": "number_line",
        "title": "Decimal Tenths & Rounding | Dixièmes décimaux et arrondissement",
        "start": 0.0,
        "end": 2.0,
        "ticks": [
          0.0,
          0.1,
          0.2,
          0.3,
          0.4,
          0.5,
          0.6,
          0.7,
          0.8,
          0.9,
          1.0,
          1.1,
          1.2,
          1.3,
          1.4,
          1.5,
          1.6,
          1.7,
          1.8,
          1.9,
          2.0
        ],
        "tick_labels": [
          "0",
          "",
          "",
          "",
          "",
          "0.5",
          "",
          "",
          "",
          "",
          "1.0",
          "",
          "",
          "",
          "",
          "1.5",
          "",
          "",
          "",
          "",
          "2.0"
        ],
        "points": [
          {
            "val": 0.7,
            "label": "0.7 (0,7)",
            "color": "#0EA5A4"
          },
          {
            "val": 1.4,
            "label": "1.4 (1,4)",
            "color": "#F97316"
          }
        ],
        "footer": "0.7 (0,7) → 1  |  1.4 (1,4) → 1  (0.5 / 0,5 and up rounds up)"
      },
      "vocab": [
        [
          "tenth",
          "dixième"
        ],
        [
          "decimal point / comma",
          "virgule décimale"
        ],
        [
          "round to nearest whole",
          "arrondir à l’entier près"
        ],
        [
          "ones place",
          "position des unités"
        ]
      ],
      "expectations_taught": [
        "B1.7",
        "B1.8"
      ],
      "expectations_practised": [
        "B1.3",
        "B2.2"
      ],
      "processes": [
        "RR",
        "RP",
        "CN",
        "CM"
      ],
      "learning_skill": "Self-Regulation",
      "drone_link": null,
      "fact_drop": {
        "focus_en": "10s & 6s/7s/8s multiplication and division facts (B2.2)",
        "focus_fr": "Faits de 10 et de 6, 7 et 8 (B2.2)",
        "strategy_en": "Use place-value shifts for ×10/÷10 and double-3s or known squares for 6s, 7s, 8s.",
        "strategy_fr": "Décale les positions pour ×10/÷10 et utilise des doubles ou carrés connus pour 6, 7 et 8.",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "10 × 8 =",
            "prompt_fr": "10 × 8 =",
            "answer": "80",
            "accept": [
              "80"
            ],
            "hint1_en": "8 tens equals what number?",
            "hint1_fr": "8 dizaines valent quel nombre ?",
            "hint2_en": "Shift 8 one place left to the tens column: 80.",
            "hint2_fr": "Décale 8 d’un rang vers les dizaines : 80.",
            "solution_en": "10 × 8 = 80.",
            "solution_fr": "10 × 8 = 80."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "7 × 6 =",
            "prompt_fr": "7 × 6 =",
            "answer": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "Compute 7 × 5 + 7.",
            "hint1_fr": "Calcule 7 × 5 + 7.",
            "hint2_en": "35 + 7 = 42.",
            "hint2_fr": "35 + 7 = 42.",
            "solution_en": "7 × 6 = 42.",
            "solution_fr": "7 × 6 = 42."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "48 ÷ 8 =",
            "prompt_fr": "48 ÷ 8 =",
            "answer": "6",
            "accept": [
              "6"
            ],
            "hint1_en": "Think: 8 × ? = 48.",
            "hint1_fr": "Pense : 8 × ? = 48.",
            "hint2_en": "8 × 5 = 40, plus one more 8 = 48.",
            "hint2_fr": "8 × 5 = 40, plus un autre 8 = 48.",
            "solution_en": "48 ÷ 8 = 6 because 8 × 6 = 48.",
            "solution_fr": "48 ÷ 8 = 6 car 8 × 6 = 48."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "70 ÷ 10 =",
            "prompt_fr": "70 ÷ 10 =",
            "answer": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "How many tens are in 70?",
            "hint1_fr": "Combien de dizaines y a-t-il dans 70 ?",
            "hint2_en": "70 ÷ 10 shifts 7 one place right to 7 ones.",
            "hint2_fr": "70 ÷ 10 décale 7 d’un rang vers la droite : 7 unités.",
            "solution_en": "70 ÷ 10 = 7.",
            "solution_fr": "70 ÷ 10 = 7."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "B1.7",
          "workspace_type": "numberline",
          "prompt_en": "Write 'four and eight tenths' as a decimal number.",
          "prompt_fr": "Écris « quatre et huit dixièmes » en nombre décimal (avec une virgule).",
          "answer": "4.8",
          "answer_fr": "4,8",
          "accept": [
            "4.8",
            "4,8"
          ],
          "hint1_en": "Put 4 in the ones place and 8 in the tenths place.",
          "hint1_fr": "Place 4 aux unités et 8 aux dixièmes.",
          "hint2_en": "Write 4.8.",
          "hint2_fr": "Écris 4,8.",
          "solution_en": "4 ones and 8 tenths = 4.8.",
          "solution_fr": "4 unités et 8 dixièmes = 4,8."
        },
        {
          "id": "Q2",
          "input_type": "mc",
          "expectation": "B1.7",
          "workspace_type": "numberline",
          "prompt_en": "Order these sensor readings from LEAST to GREATEST: 3.2, 2.9, 3.7.",
          "prompt_fr": "Ordonne ces lectures du PLUS PETIT au PLUS GRAND : 3,2 ; 2,9 ; 3,7.",
          "choices_en": [
            "2.9, 3.2, 3.7",
            "3.2, 3.7, 2.9",
            "2.9, 3.7, 3.2",
            "3.7, 3.2, 2.9"
          ],
          "choices_fr": [
            "2,9 ; 3,2 ; 3,7",
            "3,2 ; 3,7 ; 2,9",
            "2,9 ; 3,7 ; 3,2",
            "3,7 ; 3,2 ; 2,9"
          ],
          "answer": "2.9, 3.2, 3.7",
          "answer_fr": "2,9 ; 3,2 ; 3,7",
          "accept": [
            "2.9, 3.2, 3.7",
            "2,9 ; 3,2 ; 3,7",
            "a",
            "A"
          ],
          "hint1_en": "Compare the ones digit first: 2 ones is less than 3 ones!",
          "hint1_fr": "Compare d’abord le chiffre des unités : 2 unités est plus petit que 3 unités !",
          "hint2_en": "Between 3.2 and 3.7, 2 tenths is less than 7 tenths.",
          "hint2_fr": "Entre 3,2 et 3,7, 2 dixièmes est plus petit que 7 dixièmes.",
          "solution_en": "2.9 < 3.2 < 3.7.",
          "solution_fr": "2,9 < 3,2 < 3,7."
        },
        {
          "id": "Q3",
          "input_type": "text",
          "expectation": "B1.8",
          "workspace_type": "numberline",
          "prompt_en": "Round 6.8 to the nearest whole number.",
          "prompt_fr": "Arrondis 6,8 au nombre naturel (entier) le plus près.",
          "answer": "7",
          "accept": [
            "7",
            "7.0",
            "7,0"
          ],
          "hint1_en": "6.8 lies between 6 and 7.",
          "hint1_fr": "6,8 se situe entre 6 et 7.",
          "hint2_en": "8 tenths is ≥ 5 tenths, so round up to the next whole.",
          "hint2_fr": "8 dixièmes ≥ 5 dixièmes, donc arrondis vers le haut.",
          "solution_en": "6.8 is only 0.2 away from 7, so 6.8 rounds to 7.",
          "solution_fr": "6,8 est à seulement 0,2 de 7, donc 6,8 s’arrondit à 7."
        },
        {
          "id": "Q4",
          "input_type": "text",
          "expectation": "B1.8",
          "workspace_type": "numberline",
          "prompt_en": "Round 12.5 to the nearest whole number.",
          "prompt_fr": "Arrondis 12,5 au nombre naturel le plus près.",
          "answer": "13",
          "accept": [
            "13",
            "13.0",
            "13,0"
          ],
          "hint1_en": "12.5 is halfway between 12 and 13.",
          "hint1_fr": "12,5 est exactement à mi-chemin entre 12 et 13.",
          "hint2_en": "By standard convention, 5 tenths (.5) rounds UP.",
          "hint2_fr": "Par convention, 5 dixièmes (,5) arrondit vers le HAUT.",
          "solution_en": "12.5 rounds up to 13.",
          "solution_fr": "12,5 s’arrondit vers le haut à 13."
        },
        {
          "id": "Q5",
          "input_type": "text",
          "expectation": "B1.7",
          "workspace_type": "numberline",
          "prompt_en": "What decimal tenth sits halfway between 1.0 and 2.0 on the number line?",
          "prompt_fr": "Quel nombre décimal (au dixième près) se trouve exactement à mi-chemin entre 1,0 et 2,0 ?",
          "answer": "1.5",
          "answer_fr": "1,5",
          "accept": [
            "1.5",
            "1,5"
          ],
          "hint1_en": "Half of 10 tenths is 5 tenths.",
          "hint1_fr": "La moitié de 10 dixièmes est 5 dixièmes.",
          "hint2_en": "Start at 1 and add 5 tenths.",
          "hint2_fr": "Pars de 1 et ajoute 5 dixièmes.",
          "solution_en": "1.5 sits halfway between 1.0 and 2.0.",
          "solution_fr": "1,5 est à mi-chemin entre 1,0 et 2,0."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "text",
        "expectation": "B1.8",
        "workspace_type": "numberline",
        "prompt_en": "Round 9.3 to the nearest whole number.",
        "prompt_fr": "Arrondis 9,3 au nombre naturel le plus près.",
        "answer": "9",
        "accept": [
          "9",
          "9.0",
          "9,0"
        ],
        "hint1_en": "Check the tenths digit: 3 tenths is less than 5 tenths.",
        "hint1_fr": "Regarde le chiffre des dixièmes : 3 dixièmes est plus petit que 5 dixièmes.",
        "hint2_en": "9.3 is closer to 9 (0.3 away) than to 10 (0.7 away).",
        "hint2_fr": "9,3 est plus proche de 9 (à 0,3) que de 10 (à 0,7).",
        "solution_en": "9.3 rounds down to 9.",
        "solution_fr": "9,3 s’arrondit vers le bas à 9."
      },
      "revisit": {
        "id": "S2",
        "input_type": "text",
        "expectation": "B1.3",
        "from_mission": "M02",
        "workspace_type": "numberline",
        "prompt_en": "Spiral Check (M02): Round 3 470 to the nearest hundred.",
        "prompt_fr": "Rappel en spirale (M02) : Arrondis 3 470 à la centaine près.",
        "answer": "3500",
        "accept": [
          "3500",
          "3 500",
          "3,500"
        ],
        "hint1_en": "3 470 sits between 3 400 and 3 500.",
        "hint1_fr": "3 470 se situe entre 3 400 et 3 500.",
        "hint2_en": "7 tens (70) is 50 or more, so round up to 3 500.",
        "hint2_fr": "7 dizaines (70) est 50 ou plus, donc arrondis à 3 500.",
        "solution_en": "3 470 rounds up to 3 500.",
        "solution_fr": "3 470 s’arrondit à 3 500."
      },
      "challenge": {
        "id": "C1",
        "input_type": "text",
        "expectation": "B1.8",
        "workspace_type": "numberline",
        "prompt_en": "Storm Boss Challenge: A mystery decimal number (in tenths) rounds to 5 at the nearest whole number. What is the SMALLEST possible decimal tenth it could be?",
        "prompt_fr": "Défi du Boss : Un nombre décimal mystère (aux dixièmes) s’arrondit à 5 à l’entier près. Quel est le PLUS PETIT dixième décimal possible ?",
        "answer": "4.5",
        "answer_fr": "4,5",
        "accept": [
          "4.5",
          "4,5"
        ],
        "hint1_en": "Think of numbers just below 5 that still round UP to 5.",
        "hint1_fr": "Pense aux nombres juste sous 5 qui arrondissent quand même vers le haut à 5.",
        "hint2_en": "4.4 rounds to 4, while the halfway point rounds UP to 5.",
        "hint2_fr": "4,4 arrondit à 4, alors que le point milieu arrondit à 5.",
        "solution_en": "4.5 is the smallest tenth that rounds up to 5.",
        "solution_fr": "4,5 est le plus petit dixième qui arrondit à 5."
      },
      "guide": {
        "explain_en": "Ontario Grade 4 covers tenths ONLY (one digit after the decimal point/comma). Keep connecting 0.1 to 1/10 and plot numbers on a tenths number line so rounding feels visual (closest whole benchmark).",
        "explain_fr": "En 4e année de l’Ontario, on étudie uniquement les dixièmes (un chiffre après la virgule). Utilisez la virgule en français (0,7) et reliez toujours les nombres à la droite graduée en dixièmes pour visualiser l’arrondissement.",
        "mistakes": [
          {
            "watch_en": "Thinking 2.9 > 3.1 because 9 > 1 (ignoring the whole-number ones place).",
            "watch_fr": "Penser que 2,9 > 3,1 parce que 9 > 1.",
            "fix_en": "Always compare whole numbers (ones) left-to-right BEFORE looking at tenths.",
            "fix_fr": "Comparez toujours les unités (2 vs 3) AVANT de regarder les dixièmes."
          },
          {
            "watch_en": "Rounding 12.5 down to 12 instead of up to 13.",
            "watch_fr": "Arrondir 12,5 vers le bas à 12 au lieu de 13.",
            "fix_en": "Teach the rule clearly: halfway (5 tenths) always rounds up to the next whole number.",
            "fix_fr": "Rappelez la règle : au point milieu (5 dixièmes), on arrondit vers le haut."
          }
        ],
        "pre_hints_en": [
          "Check the ONES place first, then the TENTHS place.",
          "On the number line, tenths from .5 up round to the next whole."
        ],
        "pre_hints_fr": [
          "Regarde d’abord le chiffre des UNITÉS, puis celui des DIXIÈMES.",
          "Sur la droite numérique, dès ,5 et plus, on arrondit à l’entier supérieur."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 162\" width=\"100%\" role=\"img\" aria-label=\"Decimal Tenths &amp; Rounding | Dixièmes décimaux et arrondissement\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"160\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"22\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Decimal Tenths &amp; Rounding | Dixièmes décimaux et arrondissement</text><line x1=\"42\" y1=\"102\" x2=\"498\" y2=\"102\" stroke=\"#0D2238\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"505,102 496,97 496,107\" fill=\"#0D2238\"/><polygon points=\"35,102 44,97 44,107\" fill=\"#0D2238\"/><line x1=\"42.0\" y1=\"95\" x2=\"42.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"42.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><line x1=\"64.8\" y1=\"95\" x2=\"64.8\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"64.8\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"87.6\" y1=\"95\" x2=\"87.6\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"87.6\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"110.4\" y1=\"95\" x2=\"110.4\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"110.4\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"133.2\" y1=\"95\" x2=\"133.2\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"133.2\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"156.0\" y1=\"95\" x2=\"156.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"156.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">0.5</text><line x1=\"178.8\" y1=\"95\" x2=\"178.8\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"178.8\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"201.6\" y1=\"95\" x2=\"201.6\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"201.6\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"224.4\" y1=\"95\" x2=\"224.4\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"224.4\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"247.2\" y1=\"95\" x2=\"247.2\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"247.2\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"270.0\" y1=\"95\" x2=\"270.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"270.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1.0</text><line x1=\"292.8\" y1=\"95\" x2=\"292.8\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"292.8\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"315.6\" y1=\"95\" x2=\"315.6\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"315.6\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"338.4\" y1=\"95\" x2=\"338.4\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"338.4\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"361.2\" y1=\"95\" x2=\"361.2\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"361.2\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"384.0\" y1=\"95\" x2=\"384.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"384.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1.5</text><line x1=\"406.8\" y1=\"95\" x2=\"406.8\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"406.8\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"429.6\" y1=\"95\" x2=\"429.6\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"429.6\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"452.4\" y1=\"95\" x2=\"452.4\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"452.4\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"475.2\" y1=\"95\" x2=\"475.2\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"475.2\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\"></text><line x1=\"498.0\" y1=\"95\" x2=\"498.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"498.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">2.0</text><circle cx=\"201.6\" cy=\"102\" r=\"6.5\" fill=\"#0EA5A4\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><rect x=\"159.6\" y=\"66\" width=\"84\" height=\"18\" rx=\"6\" fill=\"#0EA5A4\"/><text x=\"201.6\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">0.7 (0,7)</text><circle cx=\"361.2\" cy=\"102\" r=\"6.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><rect x=\"319.2\" y=\"66\" width=\"84\" height=\"18\" rx=\"6\" fill=\"#F97316\"/><text x=\"361.2\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">1.4 (1,4)</text><text x=\"270\" y=\"150\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">0.7 (0,7) → 1  |  1.4 (1,4) → 1  (0.5 / 0,5 and up rounds up)</text></svg>"
    },
    {
      "id": "M21",
      "week": 21,
      "region": "R3",
      "title_en": "Power Converters: Fraction–Decimal Equivalence & Decimal Patterns",
      "title_fr": "Convertisseurs d’énergie : Équivalences fractions-décimaux et suites",
      "badge_code": "0.5",
      "badge_en": "Equivalence Engineer",
      "badge_fr": "Ingénieur des équivalences",
      "story_en": "Inside Frost-Peak Citadel's turbine hall, old fraction gauges and new digital tenth-meters must agree! Convert halves, fifths, and tenths into decimal tenths, and extend growing and shrinking decimal patterns to keep the generators steady.",
      "story_fr": "Dans la salle des turbines du Pic Givré, les vieilles jauges à fractions et les nouveaux capteurs décimaux doivent afficher les mêmes valeurs ! Convertis demis, cinquièmes et dixièmes en dixièmes décimaux et prolonge les suites décimales pour stabiliser les générateurs.",
      "concept_en": "Fractions that can be rewritten with denominator 10 match decimal tenths directly: 1/2 = 5/10 = 0.5; 1/5 = 2/10 = 0.2; 2/5 = 4/10 = 0.4. Decimal-tenth patterns follow constant jump rules like +0.5 or −0.4, crossing whole numbers smoothly (0.8 + 0.2 = 1.0).",
      "concept_fr": "Les fractions équivalentes à des dixièmes (/10) s’écrivent directement en décimaux : 1/2 = 5/10 = 0,5 ; 1/5 = 2/10 = 0,2 ; 2/5 = 4/10 = 0,4. Les suites décimales suivent une règle constante (ex. +0,5 ou −0,4) en franchissant les entiers (0,8 + 0,2 = 1,0).",
      "worked_example": {
        "problem_en": "A converter dial shows 3/5. Write 3/5 as a fraction over 10 and as a decimal tenth, then find the next term in the pattern: 0.2, 0.4, 0.6, ___.",
        "problem_fr": "Un cadran indique 3/5. Écris 3/5 en dixièmes puis en nombre décimal, et trouve le terme suivant de la suite : 0,2 ; 0,4 ; 0,6 ; ___.",
        "steps_en": [
          "Multiply numerator and denominator by 2 to make tenths: 3/5 = 6/10.",
          "Write 6/10 as a decimal tenth: 0.6.",
          "Pattern rule adds 0.2 each step: 0.6 + 0.2 = 0.8, which equals 4/5 = 8/10!"
        ],
        "steps_fr": [
          "Multiplie le numérateur et le dénominateur par 2 pour obtenir des dixièmes : 3/5 = 6/10.",
          "Écris 6/10 en nombre décimal : 0,6.",
          "La suite ajoute 0,2 à chaque bond : 0,6 + 0,2 = 0,8 (soit 4/5 = 8/10) !"
        ]
      },
      "diagram_spec": {
        "kind": "fraction_bars",
        "title": "Fraction–Decimal Equivalence | Équivalences fractions–dixièmes",
        "bars": [
          {
            "num": 1,
            "den": 2,
            "label": "1/2 = 0.5 (0,5)",
            "color": "#0EA5A4"
          },
          {
            "num": 5,
            "den": 10,
            "label": "5/10 = 0.5 (0,5)",
            "color": "#0284C7"
          },
          {
            "num": 2,
            "den": 5,
            "label": "2/5 = 0.4 (0,4)",
            "color": "#F97316"
          },
          {
            "num": 4,
            "den": 10,
            "label": "4/10 = 0.4 (0,4)",
            "color": "#D97706"
          }
        ],
        "footer": "1/2 = 5/10 = 0.5 (0,5)  |  2/5 = 4/10 = 0.4 (0,4)"
      },
      "vocab": [
        [
          "equivalent",
          "équivalent"
        ],
        [
          "decimal tenth",
          "dixième décimal"
        ],
        [
          "pattern rule",
          "règle d’une suite"
        ],
        [
          "benchmark fraction",
          "fraction repère"
        ]
      ],
      "expectations_taught": [
        "B1.9",
        "C1.4"
      ],
      "expectations_practised": [
        "B1.4",
        "B1.6",
        "B1.7",
        "C1.3",
        "B2.2"
      ],
      "processes": [
        "CN",
        "RR",
        "RP",
        "PS"
      ],
      "learning_skill": "Initiative",
      "drone_link": null,
      "fact_drop": {
        "focus_en": "Factor-of-10 & core equivalence facts (B2.2)",
        "focus_fr": "Facteurs de 10 et faits de base (B2.2)",
        "strategy_en": "Notice 5 × 2 = 10 turns fifths into tenths, and 2 × 5 = 10 turns halves into tenths!",
        "strategy_fr": "Remarque que 5 × 2 = 10 transforme les cinquièmes en dixièmes, et 2 × 5 = 10 transforme les demis en dixièmes !",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "5 × 2 =",
            "prompt_fr": "5 × 2 =",
            "answer": "10",
            "accept": [
              "10"
            ],
            "hint1_en": "Double 5.",
            "hint1_fr": "Double 5.",
            "hint2_en": "5 + 5 = 10.",
            "hint2_fr": "5 + 5 = 10.",
            "solution_en": "5 × 2 = 10.",
            "solution_fr": "5 × 2 = 10."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "4 × 10 =",
            "prompt_fr": "4 × 10 =",
            "answer": "40",
            "accept": [
              "40"
            ],
            "hint1_en": "4 groups of 10.",
            "hint1_fr": "4 groupes de 10.",
            "hint2_en": "4 tens = 40.",
            "hint2_fr": "4 dizaines = 40.",
            "solution_en": "4 × 10 = 40.",
            "solution_fr": "4 × 10 = 40."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "60 ÷ 10 =",
            "prompt_fr": "60 ÷ 10 =",
            "answer": "6",
            "accept": [
              "6"
            ],
            "hint1_en": "How many tens in 60?",
            "hint1_fr": "Combien de dizaines dans 60 ?",
            "hint2_en": "6 × 10 = 60.",
            "hint2_fr": "6 × 10 = 60.",
            "solution_en": "60 ÷ 10 = 6.",
            "solution_fr": "60 ÷ 10 = 6."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "9 × 5 =",
            "prompt_fr": "9 × 5 =",
            "answer": "45",
            "accept": [
              "45"
            ],
            "hint1_en": "Compute 10 × 5 − 5.",
            "hint1_fr": "Calcule 10 × 5 − 5.",
            "hint2_en": "50 − 5 = 45.",
            "hint2_fr": "50 − 5 = 45.",
            "solution_en": "9 × 5 = 45.",
            "solution_fr": "9 × 5 = 45."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "B1.9",
          "workspace_type": "fractionbar",
          "prompt_en": "Write the fraction 7/10 as a decimal tenth.",
          "prompt_fr": "Écris la fraction 7/10 en nombre décimal (avec virgule).",
          "answer": "0.7",
          "answer_fr": "0,7",
          "accept": [
            "0.7",
            "0,7"
          ],
          "hint1_en": "0 wholes and 7 tenths.",
          "hint1_fr": "0 unité et 7 dixièmes.",
          "hint2_en": "Put 0 in the ones place and 7 in the tenths place.",
          "hint2_fr": "Mets 0 aux unités et 7 aux dixièmes.",
          "solution_en": "7/10 = 0.7.",
          "solution_fr": "7/10 = 0,7."
        },
        {
          "id": "Q2",
          "input_type": "text",
          "expectation": "B1.9",
          "workspace_type": "fractionbar",
          "prompt_en": "Convert 4/5 into an equivalent decimal tenth.",
          "prompt_fr": "Convertis 4/5 en nombre décimal équivalent (aux dixièmes).",
          "answer": "0.8",
          "answer_fr": "0,8",
          "accept": [
            "0.8",
            "0,8"
          ],
          "hint1_en": "First rewrite fifths as tenths by doubling both parts: 4/5 = ?/10.",
          "hint1_fr": "Transforme d’abord les cinquièmes en dixièmes en doublant : 4/5 = ?/10.",
          "hint2_en": "4/5 = 8/10. Now write 8 tenths as a decimal!",
          "hint2_fr": "4/5 = 8/10. Écris maintenant 8 dixièmes en décimal !",
          "solution_en": "4/5 = 8/10 = 0.8.",
          "solution_fr": "4/5 = 8/10 = 0,8."
        },
        {
          "id": "Q3",
          "input_type": "mc",
          "expectation": "B1.9",
          "workspace_type": "fractionbar",
          "prompt_en": "Which fraction is NOT equivalent to 0.5?",
          "prompt_fr": "Quelle fraction N’EST PAS équivalente à 0,5 ?",
          "choices_en": [
            "1/2",
            "5/10",
            "1/5",
            "3/6"
          ],
          "choices_fr": [
            "1/2",
            "5/10",
            "1/5",
            "3/6"
          ],
          "answer": "1/5",
          "answer_fr": "1/5",
          "accept": [
            "1/5",
            "c",
            "C"
          ],
          "hint1_en": "0.5 equals one half (half of the denominator).",
          "hint1_fr": "0,5 équivaut à un demi (la moitié du dénominateur).",
          "hint2_en": "Check 1/5 by turning it into tenths: 1/5 = 2/10 = 0.2!",
          "hint2_fr": "Vérifie 1/5 en dixièmes : 1/5 = 2/10 = 0,2 !",
          "solution_en": "1/5 = 2/10 = 0.2, whereas 1/2, 5/10, and 3/6 all equal 0.5.",
          "solution_fr": "1/5 = 2/10 = 0,2, alors que 1/2, 5/10 et 3/6 valent tous 0,5."
        },
        {
          "id": "Q4",
          "input_type": "text",
          "expectation": "C1.4",
          "workspace_type": "numberline",
          "prompt_en": "Find the next number in this decimal pattern: 0.5, 1.0, 1.5, 2.0, ___.",
          "prompt_fr": "Trouve le terme suivant de cette suite décimale : 0,5 ; 1,0 ; 1,5 ; 2,0 ; ___.",
          "answer": "2.5",
          "answer_fr": "2,5",
          "accept": [
            "2.5",
            "2,5"
          ],
          "hint1_en": "Each step adds 5 tenths (1/2).",
          "hint1_fr": "Chaque bond ajoute 5 dixièmes (1/2).",
          "hint2_en": "2.0 + 0.5 = ?",
          "hint2_fr": "2,0 + 0,5 = ?",
          "solution_en": "Adding 0.5 each time gives 2.5.",
          "solution_fr": "En ajoutant 0,5 à chaque terme, on obtient 2,5."
        },
        {
          "id": "Q5",
          "input_type": "text",
          "expectation": "C1.4",
          "workspace_type": "numberline",
          "prompt_en": "Find the missing number in this decreasing pattern: 3.6, 3.2, 2.8, ___, 2.0.",
          "prompt_fr": "Trouve le terme manquant dans cette suite décroissante : 3,6 ; 3,2 ; 2,8 ; ___ ; 2,0.",
          "answer": "2.4",
          "answer_fr": "2,4",
          "accept": [
            "2.4",
            "2,4"
          ],
          "hint1_en": "How many tenths are subtracted each step? Compare 3.6 → 3.2 → 2.8.",
          "hint1_fr": "Combien de dixièmes soustrait-on à chaque bond ? Compare 3,6 → 3,2 → 2,8.",
          "hint2_en": "Subtract 0.4 (4 tenths) from 2.8.",
          "hint2_fr": "Soustrais 0,4 (4 dixièmes) de 2,8.",
          "solution_en": "The pattern rule subtracts 0.4 each step: 2.8 − 0.4 = 2.4.",
          "solution_fr": "La règle soustrait 0,4 à chaque étape : 2,8 − 0,4 = 2,4."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "text",
        "expectation": "B1.9",
        "workspace_type": "fractionbar",
        "prompt_en": "Write the fraction 1/5 as a decimal tenth.",
        "prompt_fr": "Écris la fraction 1/5 en dixième décimal.",
        "answer": "0.2",
        "answer_fr": "0,2",
        "accept": [
          "0.2",
          "0,2"
        ],
        "hint1_en": "Rewrite 1/5 with denominator 10 by multiplying top and bottom by 2.",
        "hint1_fr": "Réécris 1/5 sur 10 en multipliant le haut et le bas par 2.",
        "hint2_en": "1/5 = 2/10 = ?",
        "hint2_fr": "1/5 = 2/10 = ?",
        "solution_en": "1/5 = 2/10 = 0.2.",
        "solution_fr": "1/5 = 2/10 = 0,2."
      },
      "revisit": {
        "id": "S2",
        "input_type": "text",
        "expectation": "C1.3",
        "from_mission": "M04",
        "workspace_type": "dotgrid",
        "prompt_en": "Spiral Check (M04): Find the 6th term of the growing pattern 4, 9, 14, 19, ...",
        "prompt_fr": "Rappel en spirale (M04) : Trouve le 6e terme de la suite croissante 4, 9, 14, 19, ...",
        "answer": "29",
        "accept": [
          "29"
        ],
        "hint1_en": "Find the rule first: 4 → 9 → 14 adds 5 each time.",
        "hint1_fr": "Trouve la règle : 4 → 9 → 14 ajoute 5 chaque fois.",
        "hint2_en": "4th term = 19, 5th term = 24, 6th term = 24 + 5.",
        "hint2_fr": "4e terme = 19, 5e terme = 24, 6e terme = 24 + 5.",
        "solution_en": "5th term is 24 and 6th term is 29.",
        "solution_fr": "Le 5e terme est 24 et le 6e terme est 29."
      },
      "challenge": {
        "id": "C1",
        "input_type": "text",
        "expectation": "C1.4",
        "workspace_type": "numberline",
        "prompt_en": "Storm Boss Challenge: A power dial starts at 0.4 (4/10) at Hour 1 and increases by 3/10 (0.3) every hour: Hour 1 = 0.4, Hour 2 = 0.7, Hour 3 = 1.0, Hour 4 = 1.3. What decimal reading will it show at Hour 6?",
        "prompt_fr": "Défi du Boss : Un cadran affiche 0,4 (4/10) à l’heure 1 et augmente de 3/10 (0,3) chaque heure : H1 = 0,4 ; H2 = 0,7 ; H3 = 1,0 ; H4 = 1,3. Quelle lecture décimale affichera-t-il à l’heure 6 ?",
        "answer": "1.9",
        "answer_fr": "1,9",
        "accept": [
          "1.9",
          "1,9"
        ],
        "hint1_en": "Add 0.3 to Hour 4 (1.3) to find Hour 5.",
        "hint1_fr": "Ajoute 0,3 à l’heure 4 (1,3) pour trouver l’heure 5.",
        "hint2_en": "Hour 5 = 1.6, then add 0.3 again for Hour 6.",
        "hint2_fr": "Heure 5 = 1,6, puis ajoute encore 0,3 pour l’heure 6.",
        "solution_en": "Hour 5 = 1.6 and Hour 6 = 1.9.",
        "solution_fr": "Heure 5 = 1,6 et Heure 6 = 1,9."
      },
      "guide": {
        "explain_en": "Emphasize converting benchmark fractions (/2, /5, /10) into tenths (/10) before writing decimals. When building decimal patterns (C1.4), let students count in 'tenths' orally ('8 tenths, 10 tenths is 1.0, 12 tenths is 1.2') to prevent '0.8 + 0.2 = 0.10'.",
        "explain_fr": "Insistez sur la transformation des fractions repères (/2, /5, /10) en dixièmes (/10) avant l’écriture décimale. Dans les suites décimales (C1.4), faites compter à voix haute en « dixièmes » (8 dixièmes, 10 dixièmes = 1,0) pour éviter « 0,8 + 0,2 = 0,10 ».",
        "mistakes": [
          {
            "watch_en": "Writing 1/5 = 0.5 because of the digit 5 in the denominator.",
            "watch_fr": "Écrire 1/5 = 0,5 à cause du chiffre 5 au dénominateur.",
            "fix_en": "Show fraction bars side by side: 1/5 = 2/10 = 0.2, whereas 1/2 = 5/10 = 0.5.",
            "fix_fr": "Montrez les barres équivalentes : 1/5 = 2/10 = 0,2, tandis que 1/2 = 5/10 = 0,5."
          },
          {
            "watch_en": "Writing 0.8 + 0.2 = 0.10 instead of 1.0 in decimal patterns.",
            "watch_fr": "Écrire 0,8 + 0,2 = 0,10 au lieu de 1,0 dans une suite.",
            "fix_en": "Trade 10 tenths for 1 whole on a tenths number line: 8/10 + 2/10 = 10/10 = 1.0.",
            "fix_fr": "Échangez 10 dixièmes contre 1 unité sur la droite : 8/10 + 2/10 = 10/10 = 1,0."
          }
        ],
        "pre_hints_en": [
          "Turn /2 or /5 fractions into /10 first—the numerator becomes your tenths digit!",
          "When a decimal pattern hits 10 tenths, trade for 1 whole."
        ],
        "pre_hints_fr": [
          "Transforme d’abord les fractions /2 ou /5 en dixièmes (/10) : le numérateur devient le chiffre des dixièmes !",
          "Dès qu’une suite atteint 10 dixièmes, échange-les contre 1 entier."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Fraction–Decimal Equivalence | Équivalences fractions–dixièmes\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Fraction–Decimal Equivalence | Équivalences fractions–dixièmes</text><rect x=\"34.0\" y=\"36\" width=\"170.0\" height=\"20\" fill=\"#0EA5A4\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"36\" width=\"170.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"50.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">1/2 = 0.5 (0,5)</text><rect x=\"34.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"68.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"102.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"136.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"170.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#0284C7\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"238.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"272.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"306.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"340.0\" y=\"64\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"78.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">5/10 = 0.5 (0,5)</text><rect x=\"34.0\" y=\"92\" width=\"68.0\" height=\"20\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"102.0\" y=\"92\" width=\"68.0\" height=\"20\" fill=\"#F97316\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"170.0\" y=\"92\" width=\"68.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"238.0\" y=\"92\" width=\"68.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"306.0\" y=\"92\" width=\"68.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"106.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">2/5 = 0.4 (0,4)</text><rect x=\"34.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#D97706\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"68.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#D97706\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"102.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#D97706\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"136.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#D97706\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"170.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"204.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"238.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"272.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"306.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><rect x=\"340.0\" y=\"120\" width=\"34.0\" height=\"20\" fill=\"#FFFFFF\" fill-opacity=\"0.86\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"386\" y=\"134.0\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">4/10 = 0.4 (0,4)</text><text x=\"270\" y=\"156\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">1/2 = 5/10 = 0.5 (0,5)  |  2/5 = 4/10 = 0.4 (0,4)</text></svg>"
    },
    {
      "id": "M22",
      "week": 22,
      "region": "R3",
      "title_en": "Cryo-Fuel Mixing: Adding & Subtracting Decimal Tenths",
      "title_fr": "Mélange cryo-carburant : Additionner et soustraire des dixièmes",
      "badge_code": "±.",
      "badge_en": "Cryo-Fuel Chemist",
      "badge_fr": "Chimiste cryo-carburant",
      "story_en": "Frost-Peak's snow-rovers need exact mixtures of cryo-fuel measured in tenths of a litre! Use whole-number rounding to estimate first, then add and subtract decimal tenths mentally with friendly number-line jumps and place-value columns.",
      "story_fr": "Les motoneiges du Pic Givré ont besoin de mélanges précis de cryo-carburant mesurés au dixième de litre ! Estime d’abord en arrondissant aux entiers, puis additionne et soustrais les dixièmes mentalement à l’aide de sauts sur la droite numérique et des colonnes de position.",
      "concept_en": "To add or subtract decimal tenths mentally: 1) Estimate by rounding to whole numbers; 2) Jump wholes then tenths on a number line (3.7 + 2.5 = 3.7 + 2.0 + 0.5 = 6.2), or think in tenths (37 tenths + 25 tenths = 62 tenths = 6.2). Trade 10 tenths ↔ 1 whole whenever needed.",
      "concept_fr": "Pour additionner ou soustraire des dixièmes mentalement : 1) Estime en arrondissant aux entiers ; 2) Saute par entiers puis par dixièmes sur la droite (3,7 + 2,5 = 3,7 + 2,0 + 0,5 = 6,2), ou pense en dixièmes (37 dixièmes + 25 dixièmes = 62 dixièmes = 6,2). Échange 10 dixièmes ↔ 1 unité au besoin.",
      "worked_example": {
        "problem_en": "Tank A holds 3.7 L of cryo-fuel and Tank B adds 2.5 L. Estimate first, then find the exact total.",
        "problem_fr": "Le réservoir A contient 3,7 L de cryo-carburant et le réservoir B ajoute 2,5 L. Estime d’abord, puis trouve le total exact.",
        "steps_en": [
          "Estimate by rounding: 3.7 ≈ 4 and 2.5 ≈ 3 → about 4 + 3 = 7 L.",
          "Jump wholes then tenths: 3.7 + 2.0 = 5.7, then 5.7 + 0.5 = 6.2 L (bridge 5.7 + 0.3 = 6.0, + 0.2 = 6.2).",
          "Check in tenths: 37 tenths + 25 tenths = 62 tenths = 6.2 L (close to our estimate 7 L!)."
        ],
        "steps_fr": [
          "Estime en arrondissant : 3,7 ≈ 4 et 2,5 ≈ 3 → environ 4 + 3 = 7 L.",
          "Saute les entiers puis les dixièmes : 3,7 + 2,0 = 5,7, puis 5,7 + 0,5 = 6,2 L (5,7 + 0,3 = 6,0, + 0,2 = 6,2).",
          "Vérifie en dixièmes : 37 dixièmes + 25 dixièmes = 62 dixièmes = 6,2 L (proche de notre estimation de 7 L !)."
        ]
      },
      "diagram_spec": {
        "kind": "number_line",
        "title": "Adding Decimal Tenths: 3.7 + 2.5 = 6.2 | 3,7 + 2,5 = 6,2",
        "start": 0.0,
        "end": 7.0,
        "ticks": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "tick_labels": [
          "0",
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7"
        ],
        "jumps": [
          {
            "from": 3.7,
            "to": 5.7,
            "label": "+2.0 (+2,0)",
            "color": "#0EA5A4"
          },
          {
            "from": 5.7,
            "to": 6.2,
            "label": "+0.5 (+0,5)",
            "color": "#F97316"
          }
        ],
        "points": [
          {
            "val": 3.7,
            "label": "3.7 (3,7)",
            "color": "#0284C7"
          },
          {
            "val": 6.2,
            "label": "6.2 (6,2)",
            "color": "#16A34A"
          }
        ],
        "footer": "Jump wholes (+2.0), then tenths (+0.5): 3.7 + 2.5 = 6.2 (6,2)"
      },
      "vocab": [
        [
          "align tenths",
          "aligner les dixièmes"
        ],
        [
          "regroup 10 tenths",
          "regrouper 10 dixièmes"
        ],
        [
          "estimate",
          "estimer"
        ],
        [
          "difference",
          "différence"
        ]
      ],
      "expectations_taught": [
        "B2.3",
        "B2.4"
      ],
      "expectations_practised": [
        "B1.7",
        "B1.8",
        "B1.9",
        "C1.4",
        "B2.2"
      ],
      "processes": [
        "ST",
        "PS",
        "RF",
        "CN"
      ],
      "learning_skill": "Responsibility",
      "drone_link": null,
      "fact_drop": {
        "focus_en": "Mixed 1×1 to 10×10 multiplication & division pairs (B2.2)",
        "focus_fr": "Paires mixtes de multiplication et division 1×1 à 10×10 (B2.2)",
        "strategy_en": "Pair every multiplication fact with its inverse division partner for instant accuracy.",
        "strategy_fr": "Associe chaque fait de multiplication à sa division inverse pour vérifier rapidement.",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "8 × 9 =",
            "prompt_fr": "8 × 9 =",
            "answer": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Compute 8 × 10 − 8.",
            "hint1_fr": "Calcule 8 × 10 − 8.",
            "hint2_en": "80 − 8 = 72.",
            "hint2_fr": "80 − 8 = 72.",
            "solution_en": "8 × 9 = 72.",
            "solution_fr": "8 × 9 = 72."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "54 ÷ 6 =",
            "prompt_fr": "54 ÷ 6 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Think: 6 × ? = 54.",
            "hint1_fr": "Pense : 6 × ? = 54.",
            "hint2_en": "6 × 9 = 54.",
            "hint2_fr": "6 × 9 = 54.",
            "solution_en": "54 ÷ 6 = 9.",
            "solution_fr": "54 ÷ 6 = 9."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "7 × 7 =",
            "prompt_fr": "7 × 7 =",
            "answer": "49",
            "accept": [
              "49"
            ],
            "hint1_en": "Square of 7 (7 × 5 + 7 × 2).",
            "hint1_fr": "Carré de 7 (7 × 5 + 7 × 2).",
            "hint2_en": "35 + 14 = 49.",
            "hint2_fr": "35 + 14 = 49.",
            "solution_en": "7 × 7 = 49.",
            "solution_fr": "7 × 7 = 49."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "56 ÷ 7 =",
            "prompt_fr": "56 ÷ 7 =",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Add 7 to 49 = 56.",
            "hint1_fr": "Ajoute 7 à 49 = 56.",
            "hint2_en": "7 × 8 = 56.",
            "hint2_fr": "7 × 8 = 56.",
            "solution_en": "56 ÷ 7 = 8.",
            "solution_fr": "56 ÷ 7 = 8."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "B2.3",
          "workspace_type": "numberline",
          "prompt_en": "Mentally calculate: 2.4 + 1.5 =",
          "prompt_fr": "Calcule mentalement : 2,4 + 1,5 =",
          "answer": "3.9",
          "answer_fr": "3,9",
          "accept": [
            "3.9",
            "3,9"
          ],
          "hint1_en": "Add the wholes (2 + 1) and the tenths (0.4 + 0.5) separately.",
          "hint1_fr": "Additionne séparément les unités (2 + 1) et les dixièmes (0,4 + 0,5).",
          "hint2_en": "3 wholes and 9 tenths = 3.9.",
          "hint2_fr": "3 unités et 9 dixièmes = 3,9.",
          "solution_en": "2.4 + 1.5 = 3.9.",
          "solution_fr": "2,4 + 1,5 = 3,9."
        },
        {
          "id": "Q2",
          "input_type": "text",
          "expectation": "B2.3",
          "workspace_type": "numberline",
          "prompt_en": "Mentally calculate: 5.0 − 1.3 =",
          "prompt_fr": "Calcule mentalement : 5,0 − 1,3 =",
          "answer": "3.7",
          "answer_fr": "3,7",
          "accept": [
            "3.7",
            "3,7"
          ],
          "hint1_en": "Subtract 1 whole first: 5.0 − 1.0 = 4.0.",
          "hint1_fr": "Soustrais d’abord 1 entier : 5,0 − 1,0 = 4,0.",
          "hint2_en": "Now subtract 0.3 (3 tenths) from 4.0 (40 tenths − 3 tenths).",
          "hint2_fr": "Soustrais ensuite 0,3 de 4,0 (40 dixièmes − 3 dixièmes).",
          "solution_en": "5.0 − 1.3 = 3.7.",
          "solution_fr": "5,0 − 1,3 = 3,7."
        },
        {
          "id": "Q3",
          "input_type": "text",
          "expectation": "B2.4",
          "workspace_type": "numberline",
          "prompt_en": "Pump 1 delivers 4.8 L of coolant and Pump 2 delivers 3.6 L. How many litres is that in total?",
          "prompt_fr": "La pompe 1 verse 4,8 L de liquide et la pompe 2 verse 3,6 L. Combien de litres cela fait-il au total ?",
          "answer": "8.4",
          "answer_fr": "8,4",
          "accept": [
            "8.4",
            "8,4",
            "8.4 L",
            "8,4 L"
          ],
          "hint1_en": "4 + 3 = 7 wholes, and 0.8 + 0.6 = 14 tenths = 1.4.",
          "hint1_fr": "4 + 3 = 7 entiers, et 0,8 + 0,6 = 14 dixièmes = 1,4.",
          "hint2_en": "Combine 7 + 1.4 (or 48 tenths + 36 tenths = 84 tenths).",
          "hint2_fr": "Combine 7 + 1,4 (ou 48 dixièmes + 36 dixièmes = 84 dixièmes).",
          "solution_en": "4.8 + 3.6 = 8.4 L.",
          "solution_fr": "4,8 + 3,6 = 8,4 L."
        },
        {
          "id": "Q4",
          "input_type": "text",
          "expectation": "B2.4",
          "workspace_type": "numberline",
          "prompt_en": "A cryo-canister holds 9.2 kg of frost-gel. Technicians use 4.7 kg. How many kilograms remain?",
          "prompt_fr": "Un bidon contient 9,2 kg de cryo-gel. Les techniciens utilisent 4,7 kg. Combien de kilogrammes reste-t-il ?",
          "answer": "4.5",
          "answer_fr": "4,5",
          "accept": [
            "4.5",
            "4,5",
            "4.5 kg",
            "4,5 kg"
          ],
          "hint1_en": "Think in tenths: 92 tenths − 47 tenths, OR jump up from 4.7 to 9.2!",
          "hint1_fr": "Pense en dixièmes : 92 dixièmes − 47 dixièmes, OU saute de 4,7 jusqu’à 9,2 !",
          "hint2_en": "Jump up: 4.7 → 5.0 (+0.3) → 9.0 (+4.0) → 9.2 (+0.2).",
          "hint2_fr": "En sautant : 4,7 → 5,0 (+0,3) → 9,0 (+4,0) → 9,2 (+0,2).",
          "solution_en": "9.2 − 4.7 = 4.5 kg. Inverse check: 4.5 + 4.7 = 9.2.",
          "solution_fr": "9,2 − 4,7 = 4,5 kg. Vérification : 4,5 + 4,7 = 9,2."
        },
        {
          "id": "Q5",
          "input_type": "text",
          "expectation": "B1.9",
          "workspace_type": "fractionbar",
          "prompt_en": "Add 1/2 litre and 0.8 litre by converting 1/2 to a decimal tenth first. Write your answer as a decimal.",
          "prompt_fr": "Additionne 1/2 litre et 0,8 litre en convertissant d’abord 1/2 en dixième décimal. Écris ta réponse en nombre décimal.",
          "answer": "1.3",
          "answer_fr": "1,3",
          "accept": [
            "1.3",
            "1,3",
            "1.3 L",
            "1,3 L"
          ],
          "hint1_en": "First rewrite 1/2 as a decimal tenth: 1/2 = 5/10 = ?",
          "hint1_fr": "Convertis d’abord 1/2 en dixième : 1/2 = 5/10 = ?",
          "hint2_en": "Add 0.5 + 0.8 (5 tenths + 8 tenths = 13 tenths).",
          "hint2_fr": "Additionne 0,5 + 0,8 (5 dixièmes + 8 dixièmes = 13 dixièmes).",
          "solution_en": "0.5 + 0.8 = 1.3 L.",
          "solution_fr": "0,5 + 0,8 = 1,3 L."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "text",
        "expectation": "B2.4",
        "workspace_type": "numberline",
        "prompt_en": "Calculate: 6.3 − 2.8 =",
        "prompt_fr": "Calcule : 6,3 − 2,8 =",
        "answer": "3.5",
        "answer_fr": "3,5",
        "accept": [
          "3.5",
          "3,5"
        ],
        "hint1_en": "Count up from 2.8 to 6.3, or calculate 63 tenths − 28 tenths.",
        "hint1_fr": "Compte à partir de 2,8 jusqu’à 6,3, ou calcule 63 dixièmes − 28 dixièmes.",
        "hint2_en": "2.8 → 3.0 (+0.2) → 6.0 (+3.0) → 6.3 (+0.3).",
        "hint2_fr": "2,8 → 3,0 (+0,2) → 6,0 (+3,0) → 6,3 (+0,3).",
        "solution_en": "6.3 − 2.8 = 3.5. Check: 3.5 + 2.8 = 6.3.",
        "solution_fr": "6,3 − 2,8 = 3,5. Vérification : 3,5 + 2,8 = 6,3."
      },
      "revisit": {
        "id": "S2",
        "input_type": "text",
        "expectation": "B1.8",
        "from_mission": "M20",
        "workspace_type": "numberline",
        "prompt_en": "Spiral Check (M20): Estimate 4.8 + 3.6 by rounding EACH decimal to the nearest whole number first, then adding the rounded wholes.",
        "prompt_fr": "Rappel en spirale (M20) : Estime 4,8 + 3,6 en arrondissant d’abord CHAQUE nombre à l’entier le plus près, puis additionne.",
        "answer": "9",
        "accept": [
          "9"
        ],
        "hint1_en": "4.8 rounds to 5; what whole number does 3.6 round to?",
        "hint1_fr": "4,8 arrondit à 5 ; à quel entier arrondit 3,6 ?",
        "hint2_en": "3.6 rounds to 4. Add 5 + 4.",
        "hint2_fr": "3,6 arrondit à 4. Additionne 5 + 4.",
        "solution_en": "5 + 4 = 9 (a great estimate for the exact sum 8.4!).",
        "solution_fr": "5 + 4 = 9 (une excellente estimation pour la somme exacte 8,4 !)."
      },
      "challenge": {
        "id": "C1",
        "input_type": "text",
        "expectation": "B2.4",
        "workspace_type": "numberline",
        "prompt_en": "Storm Boss Challenge: A heater needs EXACTLY 10.0 L of cryo-fuel. You already poured 2.7 L and 4.6 L. How many more litres do you still need?",
        "prompt_fr": "Défi du Boss : Un chauffage exige EXACTEMENT 10,0 L de cryo-carburant. Tu as déjà versé 2,7 L et 4,6 L. Combien de litres faut-il encore ajouter ?",
        "answer": "2.7",
        "answer_fr": "2,7",
        "accept": [
          "2.7",
          "2,7",
          "2.7 L",
          "2,7 L"
        ],
        "hint1_en": "First add the two amounts already poured: 2.7 + 4.6.",
        "hint1_fr": "Additionne d’abord les deux quantités déjà versées : 2,7 + 4,6.",
        "hint2_en": "2.7 + 4.6 = 7.3 L. Now subtract 7.3 from 10.0.",
        "hint2_fr": "2,7 + 4,6 = 7,3 L. Soustrais maintenant 7,3 de 10,0.",
        "solution_en": "2.7 + 4.6 = 7.3 L, and 10.0 − 7.3 = 2.7 L still needed.",
        "solution_fr": "2,7 + 4,6 = 7,3 L, et 10,0 − 7,3 = 2,7 L manquants."
      },
      "guide": {
        "explain_en": "Keep all calculations in tenths only! Encourage mental number-line jumps and 'thinking in tenths' (e.g. 5.0 − 1.3 = 50 tenths − 13 tenths = 37 tenths = 3.7). Always estimate first with whole-number rounding.",
        "explain_fr": "Restez uniquement aux dixièmes ! Encouragez les sauts sur la droite numérique et la lecture en « dixièmes » (ex. : 5,0 − 1,3 = 50 dixièmes − 13 dixièmes = 37 dixièmes = 3,7). Estimez toujours avant de calculer.",
        "mistakes": [
          {
            "watch_en": "Writing 3.7 + 2.5 = 5.12 instead of 6.2.",
            "watch_fr": "Écrire 3,7 + 2,5 = 5,12 au lieu de 6,2.",
            "fix_en": "Remind learners: 12 tenths = 1 whole + 2 tenths, so add 1 to the ones column (5 + 1 = 6 → 6.2).",
            "fix_fr": "Rappelez : 12 dixièmes = 1 unité + 2 dixièmes, donc on ajoute 1 aux unités (5 + 1 = 6 → 6,2)."
          },
          {
            "watch_en": "Computing 5 − 1.3 = 4.3 by dropping the '.3' instead of subtracting from 5.0.",
            "watch_fr": "Calculer 5 − 1,3 = 4,3 en oubliant le « ,0 » après le 5.",
            "fix_en": "Rewrite 5 as 5.0 or count up from 1.3 to 5.0 on a number line.",
            "fix_fr": "Écrivez 5 comme 5,0 ou comptez par bonds à partir de 1,3 jusqu’à 5,0."
          }
        ],
        "pre_hints_en": [
          "Round to whole numbers first to check if your answer makes sense.",
          "When subtracting from a whole number like 5, rewrite it as 5.0 (50 tenths)!"
        ],
        "pre_hints_fr": [
          "Arrondis aux entiers d’abord pour vérifier si ta réponse est raisonnable.",
          "Pour soustraire d’un entier comme 5, écris-le 5,0 (50 dixièmes) !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 162\" width=\"100%\" role=\"img\" aria-label=\"Adding Decimal Tenths: 3.7 + 2.5 = 6.2 | 3,7 + 2,5 = 6,2\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"160\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"22\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Adding Decimal Tenths: 3.7 + 2.5 = 6.2 | 3,7 + 2,5 = 6,2</text><line x1=\"42\" y1=\"102\" x2=\"498\" y2=\"102\" stroke=\"#0D2238\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"505,102 496,97 496,107\" fill=\"#0D2238\"/><polygon points=\"35,102 44,97 44,107\" fill=\"#0D2238\"/><line x1=\"42.0\" y1=\"95\" x2=\"42.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"42.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><line x1=\"107.1\" y1=\"95\" x2=\"107.1\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"107.1\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><line x1=\"172.3\" y1=\"95\" x2=\"172.3\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"172.3\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><line x1=\"237.4\" y1=\"95\" x2=\"237.4\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"237.4\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><line x1=\"302.6\" y1=\"95\" x2=\"302.6\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"302.6\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><line x1=\"367.7\" y1=\"95\" x2=\"367.7\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"367.7\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><line x1=\"432.9\" y1=\"95\" x2=\"432.9\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"432.9\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><line x1=\"498.0\" y1=\"95\" x2=\"498.0\" y2=\"109\" stroke=\"#0D2238\" stroke-width=\"1.8\"/><text x=\"498.0\" y=\"125\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">7</text><path d=\"M 283.0 98 Q 348.2 50 413.3 98\" fill=\"none\" stroke=\"#0EA5A4\" stroke-width=\"2.2\" stroke-dasharray=\"4 2\"/><polygon points=\"413.3,98 409.3,90 416.3,92\" fill=\"#0EA5A4\"/><rect x=\"312.2\" y=\"50.0\" width=\"72\" height=\"17\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"1\"/><text x=\"348.2\" y=\"62.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0EA5A4\">+2.0 (+2,0)</text><path d=\"M 413.3 98 Q 429.6 36 445.9 98\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"2.2\" stroke-dasharray=\"4 2\"/><polygon points=\"445.9,98 441.9,90 448.9,92\" fill=\"#F97316\"/><rect x=\"393.6\" y=\"36.0\" width=\"72\" height=\"17\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"1\"/><text x=\"429.6\" y=\"48.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#F97316\">+0.5 (+0,5)</text><circle cx=\"283.0\" cy=\"102\" r=\"6.5\" fill=\"#0284C7\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><rect x=\"241.0\" y=\"66\" width=\"84\" height=\"18\" rx=\"6\" fill=\"#0284C7\"/><text x=\"283.0\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">3.7 (3,7)</text><circle cx=\"445.9\" cy=\"102\" r=\"6.5\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><rect x=\"403.9\" y=\"66\" width=\"84\" height=\"18\" rx=\"6\" fill=\"#16A34A\"/><text x=\"445.9\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">6.2 (6,2)</text><text x=\"270\" y=\"150\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">Jump wholes (+2.0), then tenths (+0.5): 3.7 + 2.5 = 6.2 (6,2)</text></svg>"
    },
    {
      "id": "M23",
      "week": 23,
      "region": "R3",
      "title_en": "Cryo-Lab Supply Scales: Mass (g/kg), Capacity (mL/L) & Metric Prefixes",
      "title_fr": "Balances du labo : Masse (g/kg), capacité (mL/L) et préfixes métriques",
      "badge_code": "kg",
      "badge_en": "Metric Scale Specialist",
      "badge_fr": "Spécialiste métrique",
      "story_en": "Welcome to Frost-Peak's Cryo-Lab! Every sled crate has strict mass limits in grams (g) and kilograms (kg), while liquid tanks are measured in millilitres (mL) and litres (L). Master metric benchmarks and prefixes (milli-, centi-, déci-, kilo-) to load every supply safely.",
      "story_fr": "Bienvenue au Cryo-Labo du Pic Givré ! Chaque traîneau a une limite de masse en grammes (g) et en kilogrammes (kg), et les réservoirs se mesurent en millilitres (mL) et en litres (L). Maîtrise les repères et les préfixes métriques (milli-, centi-, déci-, kilo-) pour tout charger !",
      "concept_en": "Mass measures how heavy something is: 1 kilogram (kg) = 1 000 grams (g) (1 g ≈ paperclip; 1 kg ≈ melon). Capacity measures how much liquid a container holds: 1 litre (L) = 1 000 millilitres (mL) (5 mL ≈ spoon; 1 L ≈ milk carton). Metric prefixes scale by 10s: kilo- = 1 000×, déci- = 1/10, centi- = 1/100, milli- = 1/1 000.",
      "concept_fr": "La masse mesure la lourdeur : 1 kilogramme (kg) = 1 000 grammes (g) (1 g ≈ trombone ; 1 kg ≈ melon). La capacité mesure le volume de liquide : 1 litre (L) = 1 000 millilitres (mL) (5 mL ≈ cuillère ; 1 L ≈ brique de lait). Les préfixes métriques utilisent des facteurs de 10 : kilo- = 1 000×, déci- = 1/10, centi- = 1/100, milli- = 1/1 000.",
      "worked_example": {
        "problem_en": "A lab tank holds 2 L 400 mL of antifreeze, and a crate holds 3 kg of salt crystals. Convert 2 L 400 mL into millilitres (mL) and 3 kg into grams (g).",
        "problem_fr": "Un réservoir contient 2 L 400 mL d’antigel et une caisse pèse 3 kg. Convertis 2 L 400 mL en millilitres (mL) et 3 kg en grammes (g).",
        "steps_en": [
          "Use the 1 000× base-10 metric link: 1 L = 1 000 mL and 1 kg = 1 000 g.",
          "Convert 2 L 400 mL: 2 × 1 000 mL + 400 mL = 2 400 mL.",
          "Convert 3 kg: 3 × 1 000 g = 3 000 g."
        ],
        "steps_fr": [
          "Utilise la relation métrique ×1 000 : 1 L = 1 000 mL et 1 kg = 1 000 g.",
          "Convertis 2 L 400 mL : 2 × 1 000 mL + 400 mL = 2 400 mL.",
          "Convertis 3 kg : 3 × 1 000 g = 3 000 g."
        ]
      },
      "diagram_spec": {
        "kind": "metric_finance_or_vault",
        "mode": "metric",
        "title": "Metric Mass, Capacity & Prefixes | Masse, capacité et préfixes"
      },
      "vocab": [
        [
          "gram (g) / kilogram (kg)",
          "gramme (g) / kilogramme (kg)"
        ],
        [
          "millilitre (mL) / litre (L)",
          "millilitre (mL) / litre (L)"
        ],
        [
          "metric prefixes",
          "préfixes métriques"
        ],
        [
          "benchmark",
          "repère"
        ]
      ],
      "expectations_taught": [
        "E2.1",
        "E2.2"
      ],
      "expectations_practised": [
        "B2.3",
        "B1.4",
        "B2.2"
      ],
      "processes": [
        "CN",
        "ST",
        "RP",
        "CM"
      ],
      "learning_skill": "Organization",
      "drone_link": null,
      "fact_drop": {
        "focus_en": "Metric ×1 000 / ÷10 scaling & core ×/÷ facts (B2.2)",
        "focus_fr": "Mise à l’échelle ×1 000 / ÷10 et faits de multiplication/division (B2.2)",
        "strategy_en": "Multiplying by 1 000 shifts digits 3 places left; dividing by 10 shifts digits 1 place right.",
        "strategy_fr": "Multiplier par 1 000 décale les chiffres de 3 rangs à gauche ; diviser par 10 décale d’un rang à droite.",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "4 × 1 000 =",
            "prompt_fr": "4 × 1 000 =",
            "answer": "4000",
            "accept": [
              "4000",
              "4 000",
              "4,000"
            ],
            "hint1_en": "4 thousands = ?",
            "hint1_fr": "4 milliers = ?",
            "hint2_en": "Shift 4 three places left.",
            "hint2_fr": "Décale 4 de trois rangs vers la gauche.",
            "solution_en": "4 × 1 000 = 4 000.",
            "solution_fr": "4 × 1 000 = 4 000."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "9 × 8 =",
            "prompt_fr": "9 × 8 =",
            "answer": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Compute 10 × 8 − 8.",
            "hint1_fr": "Calcule 10 × 8 − 8.",
            "hint2_en": "80 − 8 = 72.",
            "hint2_fr": "80 − 8 = 72.",
            "solution_en": "9 × 8 = 72.",
            "solution_fr": "9 × 8 = 72."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "64 ÷ 8 =",
            "prompt_fr": "64 ÷ 8 =",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Think: 8 × ? = 64.",
            "hint1_fr": "Pense : 8 × ? = 64.",
            "hint2_en": "Square of 8 is 64.",
            "hint2_fr": "8 × 8 = 64.",
            "solution_en": "64 ÷ 8 = 8.",
            "solution_fr": "64 ÷ 8 = 8."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "3 000 ÷ 10 =",
            "prompt_fr": "3 000 ÷ 10 =",
            "answer": "300",
            "accept": [
              "300"
            ],
            "hint1_en": "Shift digits 1 place to the right.",
            "hint1_fr": "Décale les chiffres d’un rang vers la droite.",
            "hint2_en": "300 tens = 3 000.",
            "hint2_fr": "300 dizaines = 3 000.",
            "solution_en": "3 000 ÷ 10 = 300.",
            "solution_fr": "3 000 ÷ 10 = 300."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "E2.1",
          "workspace_type": "dotgrid",
          "prompt_en": "How many grams (g) are in 4 kg?",
          "prompt_fr": "Combien de grammes (g) y a-t-il dans 4 kg ?",
          "answer": "4000",
          "accept": [
            "4000",
            "4 000",
            "4,000",
            "4000 g",
            "4 000 g"
          ],
          "hint1_en": "1 kilogram = 1 000 grams.",
          "hint1_fr": "1 kilogramme = 1 000 grammes.",
          "hint2_en": "Multiply 4 × 1 000.",
          "hint2_fr": "Multiplie 4 × 1 000.",
          "solution_en": "4 kg = 4 × 1 000 g = 4 000 g.",
          "solution_fr": "4 kg = 4 × 1 000 g = 4 000 g."
        },
        {
          "id": "Q2",
          "input_type": "text",
          "expectation": "E2.1",
          "workspace_type": "fractionbar",
          "prompt_en": "A jug holds 1 L (1 000 mL) of hot cocoa. Scouts pour out 500 mL. Write the FRACTION of 1 litre that remains (or its decimal equivalent in tenths).",
          "prompt_fr": "Un pichet contient 1 L (1 000 mL) de chocolat chaud. On verse 500 mL. Écris la FRACTION de 1 litre qui reste (ou son équivalent décimal en dixièmes).",
          "answer": "1/2",
          "accept": [
            "1/2",
            "5/10",
            "0.5",
            "0,5",
            "500/1000"
          ],
          "hint1_en": "Subtract 1 000 mL − 500 mL = 500 mL left.",
          "hint1_fr": "Soustrais 1 000 mL − 500 mL = 500 mL restants.",
          "hint2_en": "Compare 500 mL out of 1 000 mL: what fraction of a whole litre is 500 mL?",
          "hint2_fr": "Compare 500 mL sur 1 000 mL : quelle fraction d’un litre fait 500 mL ?",
          "solution_en": "500 mL out of 1 000 mL is 1/2 (or 5/10 = 0.5 L).",
          "solution_fr": "500 mL sur 1 000 mL représentent 1/2 (ou 5/10 = 0,5 L)."
        },
        {
          "id": "Q3",
          "input_type": "mc",
          "expectation": "E2.2",
          "workspace_type": "dotgrid",
          "prompt_en": "Which unit and measuring tool is BEST for measuring the liquid capacity of a tiny medicine dropper?",
          "prompt_fr": "Quelle unité et quel outil conviennent LE MIEUX pour mesurer la capacité d’un petit compte-gouttes ?",
          "choices_en": [
            "millilitres (mL) with a small graduated dropper",
            "litres (L) with a large bucket",
            "grams (g) with a pan balance",
            "kilograms (kg) with a luggage scale"
          ],
          "choices_fr": [
            "millilitres (mL) avec un petit compte-gouttes gradué",
            "litres (L) avec un grand seau",
            "grammes (g) avec une balance à plateaux",
            "kilogrammes (kg) avec un pèse-bagages"
          ],
          "answer": "millilitres (mL) with a small graduated dropper",
          "answer_fr": "millilitres (mL) avec un petit compte-gouttes gradué",
          "accept": [
            "millilitres (mL) with a small graduated dropper",
            "millilitres (mL) avec un petit compte-gouttes gradué",
            "a",
            "A"
          ],
          "hint1_en": "A medicine dropper holds liquid (capacity), not mass.",
          "hint1_fr": "Un compte-gouttes mesure un liquide (capacité), pas une masse.",
          "hint2_en": "Small liquid volumes use milli- (1/1 000 of a litre).",
          "hint2_fr": "Les petits volumes de liquide utilisent milli- (1/1 000 de litre).",
          "solution_en": "Use millilitres (mL) with a small graduated dropper for tiny liquid capacities.",
          "solution_fr": "On utilise les millilitres (mL) avec un compte-gouttes gradué pour les petits liquides."
        },
        {
          "id": "Q4",
          "input_type": "mc",
          "expectation": "E2.2",
          "workspace_type": "dotgrid",
          "prompt_en": "Which statement about metric prefixes is TRUE?",
          "prompt_fr": "Quel énoncé sur les préfixes métriques est VRAI ?",
          "choices_en": [
            "kilo- = 1 000 × unit, centi- = 1/100 of unit, milli- = 1/1 000 of unit",
            "kilo- = 100 × unit, centi- = 10 × unit, milli- = 1 000 × unit",
            "milli- is bigger than kilo-",
            "déci- = 10 × unit"
          ],
          "choices_fr": [
            "kilo- = 1 000 × unité, centi- = 1/100 d’unité, milli- = 1/1 000 d’unité",
            "kilo- = 100 × unité, centi- = 10 × unité, milli- = 1 000 × unité",
            "milli- est plus grand que kilo-",
            "déci- = 10 × unité"
          ],
          "answer": "kilo- = 1 000 × unit, centi- = 1/100 of unit, milli- = 1/1 000 of unit",
          "answer_fr": "kilo- = 1 000 × unité, centi- = 1/100 d’unité, milli- = 1/1 000 d’unité",
          "accept": [
            "kilo- = 1 000 × unit, centi- = 1/100 of unit, milli- = 1/1 000 of unit",
            "kilo- = 1 000 × unité, centi- = 1/100 d’unité, milli- = 1/1 000 d’unité",
            "a",
            "A"
          ],
          "hint1_en": "Think: 100 centimetres = 1 metre, and 1 000 millimetres = 1 metre.",
          "hint1_fr": "Pense : 100 centimètres = 1 mètre, et 1 000 millimètres = 1 mètre.",
          "hint2_en": "kilo- means 1 000 times larger; centi- means 1/100; milli- means 1/1 000.",
          "hint2_fr": "kilo- signifie 1 000 fois plus grand ; centi- = 1/100 ; milli- = 1/1 000.",
          "solution_en": "kilo- = 1 000×, déci- = 1/10, centi- = 1/100, milli- = 1/1 000.",
          "solution_fr": "kilo- = 1 000×, déci- = 1/10, centi- = 1/100, milli- = 1/1 000."
        },
        {
          "id": "Q5",
          "input_type": "text",
          "expectation": "E2.1",
          "workspace_type": "dotgrid",
          "prompt_en": "A sled carries two supply packs: 1 kg 650 g and 2 kg 350 g. What is their total mass in kilograms (kg)?",
          "prompt_fr": "Un traîneau transporte deux sacs : 1 kg 650 g et 2 kg 350 g. Quelle est la masse totale en kilogrammes (kg) ?",
          "answer": "4",
          "accept": [
            "4",
            "4 kg"
          ],
          "hint1_en": "Add the grams first: 650 g + 350 g.",
          "hint1_fr": "Additionne d’abord les grammes : 650 g + 350 g.",
          "hint2_en": "650 g + 350 g = 1 000 g = 1 kg! Now add all the kilograms: 1 kg + 2 kg + 1 kg.",
          "hint2_fr": "650 g + 350 g = 1 000 g = 1 kg ! Additionne maintenant les kilogrammes : 1 + 2 + 1.",
          "solution_en": "1 kg + 2 kg = 3 kg, and 650 g + 350 g = 1 000 g = 1 kg → 4 kg total!",
          "solution_fr": "1 kg + 2 kg = 3 kg, et 650 g + 350 g = 1 000 g = 1 kg → 4 kg au total !"
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "mc",
        "expectation": "E2.1",
        "workspace_type": "dotgrid",
        "prompt_en": "Which real-life benchmark is closest to 1 kilogram (1 kg)?",
        "prompt_fr": "Quel repère concret a une masse la plus proche de 1 kilogramme (1 kg) ?",
        "choices_en": [
          "A large melon or 1-litre milk carton full of water",
          "A single metal paperclip",
          "A teaspoon of snow",
          "A heavy snowplow truck"
        ],
        "choices_fr": [
          "Un gros melon ou une brique de lait de 1 L pleine d’eau",
          "Un seul trombone en métal",
          "Une cuillère à thé de neige",
          "Un gros chasse-neige"
        ],
        "answer": "A large melon or 1-litre milk carton full of water",
        "answer_fr": "Un gros melon ou une brique de lait de 1 L pleine d’eau",
        "accept": [
          "A large melon or 1-litre milk carton full of water",
          "Un gros melon ou une brique de lait de 1 L pleine d’eau",
          "a",
          "A"
        ],
        "hint1_en": "A single paperclip is about 1 g, far lighter than 1 000 g (1 kg).",
        "hint1_fr": "Un trombone pèse environ 1 g, bien moins que 1 000 g (1 kg).",
        "hint2_en": "1 litre of water has a mass of 1 kilogram!",
        "hint2_fr": "1 litre d’eau a une masse d’environ 1 kilogramme !",
        "solution_en": "A large melon or 1 L carton of water/milk is a classic 1 kg benchmark.",
        "solution_fr": "Un gros melon ou 1 L d’eau/lait est un repère classique de 1 kg."
      },
      "revisit": {
        "id": "S2",
        "input_type": "text",
        "expectation": "B2.3",
        "from_mission": "M09",
        "workspace_type": "dotgrid",
        "prompt_en": "Spiral Check (M09): Calculate 65 × 100 (just like converting 65 metres to centimetres!).",
        "prompt_fr": "Rappel en spirale (M09) : Calcule 65 × 100 (comme pour convertir 65 mètres en centimètres !).",
        "answer": "6500",
        "accept": [
          "6500",
          "6 500",
          "6,500"
        ],
        "hint1_en": "Multiplying by 100 shifts every digit two place-value columns left.",
        "hint1_fr": "Multiplier par 100 décale chaque chiffre de deux rangs vers la gauche.",
        "hint2_en": "65 hundreds = 6 500.",
        "hint2_fr": "65 centaines = 6 500.",
        "solution_en": "65 × 100 = 6 500.",
        "solution_fr": "65 × 100 = 6 500."
      },
      "challenge": {
        "id": "C1",
        "input_type": "text",
        "expectation": "E2.1",
        "workspace_type": "fractionbar",
        "prompt_en": "Storm Boss Challenge: A cryo-chemist pours 1.5 L of frost-solution and 750 mL of clear water into a 3 L pitcher. How many millilitres (mL) of empty space remain in the pitcher?",
        "prompt_fr": "Défi du Boss : Un chimiste verse 1,5 L de solution et 750 mL d’eau claire dans un pichet de 3 L. Combien de millilitres (mL) d’espace libre reste-t-il dans le pichet ?",
        "answer": "750",
        "accept": [
          "750",
          "750 mL"
        ],
        "hint1_en": "Convert all litres to millilitres first: 3 L = 3 000 mL and 1.5 L = 1 500 mL.",
        "hint1_fr": "Convertis d’abord tous les litres en mL : 3 L = 3 000 mL et 1,5 L = 1 500 mL.",
        "hint2_en": "Total liquid = 1 500 + 750 = 2 250 mL. Subtract from 3 000 mL.",
        "hint2_fr": "Liquide total = 1 500 + 750 = 2 250 mL. Soustrais de 3 000 mL.",
        "solution_en": "3 000 − (1 500 + 750) = 3 000 − 2 250 = 750 mL left.",
        "solution_fr": "3 000 − (1 500 + 750) = 3 000 − 2 250 = 750 mL libres."
      },
      "guide": {
        "explain_en": "Always pair metric prefixes with concrete benchmarks (1 g ≈ paperclip, 1 kg ≈ melon, 5 mL ≈ spoon, 1 L ≈ milk carton). Show how metric conversion uses our base-10 ×10/×100/×1 000 skills from M09.",
        "explain_fr": "Associez toujours les préfixes à des repères concrets (1 g ≈ trombone, 1 kg ≈ melon, 5 mL ≈ cuillère, 1 L ≈ brique de lait). Montrez le lien direct avec la multiplication par 10, 100 et 1 000 vue en M09.",
        "mistakes": [
          {
            "watch_en": "Thinking 1 kg = 100 g or 1 L = 100 mL (confusing kilo-/milli- with centi-).",
            "watch_fr": "Croire que 1 kg = 100 g ou 1 L = 100 mL (confondre kilo-/milli- avec centi-).",
            "fix_en": "Drill the prefix meanings: centi = 100 (century = 100 years), kilo/milli = 1 000 (millennium = 1 000 years).",
            "fix_fr": "Rappelez le sens des mots : centi = 100 (siècle), kilo/milli = 1 000 (millénaire)."
          },
          {
            "watch_en": "Mixing up mass (g/kg) and capacity (mL/L).",
            "watch_fr": "Confondre masse (g/kg) et capacité (mL/L).",
            "fix_en": "Ask: 'Are we weighing it on a scale (mass: g/kg) or pouring liquid into a container (capacity: mL/L)?'",
            "fix_fr": "Demandez : « Pèse-t-on sur une balance (masse : g/kg) ou verse-t-on un liquide (capacité : mL/L) ? »"
          }
        ],
        "pre_hints_en": [
          "Remember: kilo- and milli- work in steps of 1 000 (1 kg = 1 000 g; 1 L = 1 000 mL).",
          "Convert mixed units into the smaller unit (g or mL) before adding or subtracting."
        ],
        "pre_hints_fr": [
          "Rappel : kilo- et milli- fonctionnent par bonds de 1 000 (1 kg = 1 000 g ; 1 L = 1 000 mL).",
          "Convertis les mesures mixtes dans la plus petite unité (g ou mL) avant de calculer."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Metric Mass, Capacity &amp; Prefixes | Masse, capacité et préfixes\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Metric Mass, Capacity &amp; Prefixes | Masse, capacité et préfixes</text><rect x=\"26\" y=\"38\" width=\"154\" height=\"114\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"2\"/><rect x=\"26\" y=\"38\" width=\"154\" height=\"24\" rx=\"6\" fill=\"#0EA5A4\"/><text x=\"103\" y=\"54\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Mass / Masse</text><text x=\"103\" y=\"88\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">1 kg = 1 000 g</text><text x=\"103\" y=\"122\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"600\" fill=\"#475569\">1 g ≈ paperclip | 1 kg ≈ melon</text><rect x=\"194\" y=\"38\" width=\"154\" height=\"114\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"2\"/><rect x=\"194\" y=\"38\" width=\"154\" height=\"24\" rx=\"6\" fill=\"#0284C7\"/><text x=\"271\" y=\"54\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Capacity / Capacité</text><text x=\"271\" y=\"88\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">1 L = 1 000 mL</text><text x=\"271\" y=\"122\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"600\" fill=\"#475569\">5 mL ≈ spoon | 1 L ≈ milk carton</text><rect x=\"362\" y=\"38\" width=\"154\" height=\"114\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"2\"/><rect x=\"362\" y=\"38\" width=\"154\" height=\"24\" rx=\"6\" fill=\"#F97316\"/><text x=\"439\" y=\"54\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Prefixes / Préfixes</text><text x=\"439\" y=\"88\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0D2238\">kilo = 1 000×</text><text x=\"439\" y=\"122\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"600\" fill=\"#475569\">centi = 1/100 | milli = 1/1 000</text></svg>"
    },
    {
      "id": "M24",
      "week": 24,
      "region": "R3",
      "title_en": "Frost-Peak Boss Checkpoint: Coordinates, Translations, Reflections & Elapsed Time",
      "title_fr": "Défi du Boss Pic Givré : Coordonnées, transformations et temps écoulé",
      "badge_code": "XY",
      "badge_en": "Frost-Peak Tactician",
      "badge_fr": "Tacticien du Pic Givré",
      "story_en": "BOSS CHECKPOINT AT FROST-PEAK CITADEL! To unlock the ridge beacon, guide Kestrel-9 across the first-quadrant coordinate grid using translations (slides) and mirror reflections (flips), time its battery patrol with friendly number-line jumps, and practise calm SEL self-regulation. Afterwards, launch Drone Lab DL06: Frost Mirror Reflection Flight!",
      "story_fr": "DÉFI DU BOSS À LA CITADELLE DU PIC GIVRÉ ! Pour déverrouiller la balise du sommet, guide Crécerelle-9 sur le plan cartésien avec des translations (glissements) et des réflexions (rabattements), calcule le temps écoulé par sauts sur une droite temporelle et garde ton calme. Ensuite, lance le Labo Drone DL06 !",
      "concept_en": "On a first-quadrant grid, (x, y) means go RIGHT x units, then UP y units. A translation (slide) moves every point the same x and y shift. A reflection (flip) across a vertical mirror line (like x = 4) keeps y the same and puts the point at equal horizontal distance on the opposite side. For elapsed time, jump to friendly whole hours on a time line (2:45 → 3:00 → 4:00 → 4:20 = 1 h 35 min).",
      "concept_fr": "Dans le premier quadrant, (x, y) signifie aller à DROITE de x, puis MONTER de y. Une translation (glissement) déplace tous les points du même vecteur. Une réflexion (rabattement) par rapport à un axe vertical (ex. x = 4) conserve y et place l’image à la même distance horizontale de l’autre côté. Pour le temps écoulé, fais des sauts vers les heures justes (14 h 45 → 15 h 00 → 16 h 00 → 16 h 20 = 1 h 35 min).",
      "worked_example": {
        "problem_en": "Part A: Reflect point P(2, 5) across the vertical mirror line x = 4. Part B: A patrol runs from 2:45 p.m. to 4:20 p.m. How much elapsed time passes?",
        "problem_fr": "Partie A : Effectue la réflexion du point P(2, 5) par rapport à l’axe vertical x = 4. Partie B : Une patrouille dure de 14 h 45 à 16 h 20. Quel est le temps écoulé ?",
        "steps_en": [
          "Part A (Reflection): P(2, 5) is 2 units left of x = 4 (4 − 2 = 2). Count 2 units right of 4 → x = 4 + 2 = 6; y stays 5 → P'(6, 5).",
          "Part B (Elapsed Time): Jump on a timeline: 2:45 → 3:00 (+15 min) → 4:00 (+1 h) → 4:20 (+20 min).",
          "Total elapsed time: 1 h + 15 min + 20 min = 1 h 35 min (95 minutes)."
        ],
        "steps_fr": [
          "Partie A (Réflexion) : P(2, 5) est à 2 unités à gauche de x = 4 (4 − 2 = 2). Compte 2 unités à droite → x = 4 + 2 = 6 ; y reste 5 → P'(6, 5).",
          "Partie B (Temps écoulé) : Saute sur une droite du temps : 14 h 45 → 15 h 00 (+15 min) → 16 h 00 (+1 h) → 16 h 20 (+20 min).",
          "Temps écoulé total : 1 h + 15 min + 20 min = 1 h 35 min (95 minutes)."
        ]
      },
      "diagram_spec": {
        "kind": "cartesian_grid",
        "title": "Frost Mirror Grid: Slide & Flip across x = 4 | Translation & réflexion",
        "max_xy": 8,
        "mirror_x": 4,
        "poly": [
          [
            1,
            1
          ],
          [
            3,
            1
          ],
          [
            1,
            3
          ]
        ],
        "line_pts": [
          [
            1,
            4
          ],
          [
            3,
            4
          ],
          [
            1,
            6
          ],
          [
            1,
            4
          ]
        ],
        "poly2": [
          [
            7,
            4
          ],
          [
            5,
            4
          ],
          [
            7,
            6
          ]
        ],
        "arrows": [
          {
            "x1": 1,
            "y1": 1,
            "x2": 1,
            "y2": 4,
            "color": "#0284C7"
          }
        ],
        "points": [
          {
            "x": 1,
            "y": 1,
            "label": "A(1,1)",
            "color": "#0EA5A4"
          },
          {
            "x": 1,
            "y": 4,
            "label": "A'(1,4)",
            "color": "#0284C7"
          },
          {
            "x": 7,
            "y": 4,
            "label": "A''(7,4)",
            "color": "#F97316"
          }
        ],
        "side_notes": [
          "1. Start / Départ: A(1,1), B(3,1), C(1,3)",
          "2. Translate ↑ 3 / Glissement ↑ 3 → A'(1,4)",
          "3. Reflect across x=4 / Réflexion → A''(7,4)",
          "Equal distance to mirror line (3 units)!",
          "Même distance à l'axe de réflexion !"
        ]
      },
      "vocab": [
        [
          "translation (slide)",
          "translation (glissement)"
        ],
        [
          "reflection (flip)",
          "réflexion (rabattement)"
        ],
        [
          "line of reflection",
          "axe de réflexion"
        ],
        [
          "elapsed time",
          "temps écoulé"
        ]
      ],
      "expectations_taught": [
        "E1.2",
        "E1.3",
        "E2.3",
        "A1"
      ],
      "expectations_practised": [
        "B2.1",
        "B2.4",
        "E2.1",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "RR",
        "CM",
        "ST"
      ],
      "learning_skill": "Self-Regulation",
      "drone_link": "DL06",
      "fact_drop": {
        "focus_en": "Region 3 Mixed Mastery multiplication & division facts (B2.2)",
        "focus_fr": "Maîtrise mixte des faits numériques de la Région 3 (B2.2)",
        "strategy_en": "Use inverse checks (quotient × divisor = dividend) and known 9s/8s patterns.",
        "strategy_fr": "Utilise la vérification inverse et les régularités des tables de 8 et 9.",
        "items": [
          {
            "id": "F1",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "9 × 7 =",
            "prompt_fr": "9 × 7 =",
            "answer": "63",
            "accept": [
              "63"
            ],
            "hint1_en": "Compute 10 × 7 − 7.",
            "hint1_fr": "Calcule 10 × 7 − 7.",
            "hint2_en": "70 − 7 = 63.",
            "hint2_fr": "70 − 7 = 63.",
            "solution_en": "9 × 7 = 63.",
            "solution_fr": "9 × 7 = 63."
          },
          {
            "id": "F2",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "48 ÷ 6 =",
            "prompt_fr": "48 ÷ 6 =",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Think: 6 × ? = 48.",
            "hint1_fr": "Pense : 6 × ? = 48.",
            "hint2_en": "6 × 8 = 48.",
            "hint2_fr": "6 × 8 = 48.",
            "solution_en": "48 ÷ 6 = 8.",
            "solution_fr": "48 ÷ 6 = 8."
          },
          {
            "id": "F3",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "6 × 8 =",
            "prompt_fr": "6 × 8 =",
            "answer": "48",
            "accept": [
              "48"
            ],
            "hint1_en": "Inverse of F2!",
            "hint1_fr": "C’est l’opération inverse de F2 !",
            "hint2_en": "Half of 6 is 3; 3 × 8 = 24, doubled = 48.",
            "hint2_fr": "3 × 8 = 24, doublé = 48.",
            "solution_en": "6 × 8 = 48.",
            "solution_fr": "6 × 8 = 48."
          },
          {
            "id": "F4",
            "input_type": "text",
            "expectation": "B2.2",
            "prompt_en": "81 ÷ 9 =",
            "prompt_fr": "81 ÷ 9 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Think: 9 × ? = 81.",
            "hint1_fr": "Pense : 9 × ? = 81.",
            "hint2_en": "9 × 9 = 81.",
            "hint2_fr": "9 × 9 = 81.",
            "solution_en": "81 ÷ 9 = 9.",
            "solution_fr": "81 ÷ 9 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "input_type": "text",
          "expectation": "E1.2",
          "workspace_type": "coordgrid",
          "prompt_en": "Beacon K starts at (2, 3). It translates 4 units RIGHT and 2 units UP. What are its new coordinates (x, y)?",
          "prompt_fr": "La balise K part de (2, 3). Elle subit une translation de 4 unités à DROITE et 2 unités vers le HAUT. Quelles sont ses nouvelles coordonnées (x, y) ?",
          "answer": "(6, 5)",
          "accept": [
            "(6, 5)",
            "(6,5)",
            "6, 5",
            "6,5"
          ],
          "hint1_en": "Right adds to x (first number); Up adds to y (second number).",
          "hint1_fr": "Vers la droite s’ajoute à x (premier nombre) ; vers le haut s’ajoute à y (second nombre).",
          "hint2_en": "x = 2 + 4 and y = 3 + 2.",
          "hint2_fr": "x = 2 + 4 et y = 3 + 2.",
          "solution_en": "(2 + 4, 3 + 2) = (6, 5).",
          "solution_fr": "(2 + 4, 3 + 2) = (6, 5)."
        },
        {
          "id": "Q2",
          "input_type": "text",
          "expectation": "E1.3",
          "workspace_type": "coordgrid",
          "prompt_en": "Point M(1, 6) is reflected (flipped) across the vertical mirror line x = 4. What are the coordinates (x, y) of its reflected image M'?",
          "prompt_fr": "Le point M(1, 6) subit une réflexion (rabattement) par rapport à l’axe vertical x = 4. Quelles sont les coordonnées (x, y) de son image M' ?",
          "answer": "(7, 6)",
          "accept": [
            "(7, 6)",
            "(7,6)",
            "7, 6",
            "7,6"
          ],
          "hint1_en": "How far left of x = 4 is x = 1? (4 − 1 = 3 units).",
          "hint1_fr": "À quelle distance à gauche de x = 4 se trouve x = 1 ? (4 − 1 = 3 unités).",
          "hint2_en": "Go the same 3 units RIGHT of x = 4 (4 + 3 = 7); y stays 6!",
          "hint2_fr": "Avance de 3 unités à DROITE de x = 4 (4 + 3 = 7) ; y reste à 6 !",
          "solution_en": "M'(7, 6) sits 3 units to the right of x = 4 at the same height y = 6.",
          "solution_fr": "M'(7, 6) est à 3 unités à droite de x = 4 à la même hauteur y = 6."
        },
        {
          "id": "Q3",
          "input_type": "text",
          "expectation": "E2.3",
          "workspace_type": "numberline",
          "prompt_en": "A snow-drone patrol starts at 1:35 p.m. and lands at 3:20 p.m. Use friendly number-line jumps to find the elapsed time (format like 1 h 45 min).",
          "prompt_fr": "Une patrouille commence à 13 h 35 et atterrit à 15 h 20. Utilise des sauts sur une droite du temps pour trouver le temps écoulé (ex. : 1 h 45 min).",
          "answer": "1 h 45 min",
          "answer_fr": "1 h 45 min",
          "accept": [
            "1 h 45 min",
            "1h 45min",
            "1h45",
            "1 h 45",
            "1 hour 45 minutes",
            "1 heure 45 minutes",
            "105 min"
          ],
          "hint1_en": "Jump first from 1:35 to the next whole hour (2:00): that is +25 min.",
          "hint1_fr": "Saute d’abord de 13 h 35 à l’heure juste suivante (14 h 00) : +25 min.",
          "hint2_en": "From 2:00 → 3:00 (+1 h) → 3:20 (+20 min). Add 1 h + 25 min + 20 min!",
          "hint2_fr": "De 14 h 00 → 15 h 00 (+1 h) → 15 h 20 (+20 min). Additionne 1 h + 25 min + 20 min !",
          "solution_en": "1:35 → 2:00 (25 min) → 3:00 (1 h) → 3:20 (20 min) = 1 h 45 min.",
          "solution_fr": "13 h 35 → 14 h 00 (25 min) → 15 h 00 (1 h) → 15 h 20 (20 min) = 1 h 45 min."
        },
        {
          "id": "Q4",
          "input_type": "text",
          "expectation": "E2.3",
          "workspace_type": "numberline",
          "prompt_en": "How many seconds in total are in 3 minutes and 25 seconds?",
          "prompt_fr": "Combien de secondes au total y a-t-il dans 3 minutes et 25 secondes ?",
          "answer": "205",
          "accept": [
            "205",
            "205 s",
            "205 seconds",
            "205 secondes"
          ],
          "hint1_en": "1 minute = 60 seconds, so calculate 3 × 60 first.",
          "hint1_fr": "1 minute = 60 secondes, donc calcule d’abord 3 × 60.",
          "hint2_en": "3 × 60 = 180 seconds, then add 25 seconds.",
          "hint2_fr": "3 × 60 = 180 secondes, puis ajoute 25 secondes.",
          "solution_en": "3 × 60 + 25 = 180 + 25 = 205 seconds.",
          "solution_fr": "3 × 60 + 25 = 180 + 25 = 205 secondes."
        },
        {
          "id": "Q5",
          "input_type": "mc",
          "expectation": "A1",
          "workspace_type": "coordgrid",
          "prompt_en": "SEL & Strategy Check (A1): When solving a multi-step Frost-Peak Boss puzzle, which habit shows strong Self-Regulation?",
          "prompt_fr": "Habileté socioémotionnelle (A1) : Devant un problème complexe du Boss, quelle habitude montre une bonne autorégulation ?",
          "choices_en": [
            "Pause, sketch the grid or time jumps, verify with an inverse check, and test step-by-step",
            "Guess quickly before reading the coordinates or units",
            "Subtract clock times like base-100 decimals",
            "Skip the diagram and leave out labels"
          ],
          "choices_fr": [
            "Faire une pause, tracer la grille ou les sauts de temps, vérifier à rebours et tester étape par étape",
            "Deviner vite sans lire les coordonnées ni les unités",
            "Soustraire les heures comme des nombres décimaux en base 10",
            "Ignorer le diagramme et oublier les unités"
          ],
          "answer": "Pause, sketch the grid or time jumps, verify with an inverse check, and test step-by-step",
          "answer_fr": "Faire une pause, tracer la grille ou les sauts de temps, vérifier à rebours et tester étape par étape",
          "accept": [
            "Pause, sketch the grid or time jumps, verify with an inverse check, and test step-by-step",
            "Faire une pause, tracer la grille ou les sauts de temps, vérifier à rebours et tester étape par étape",
            "a",
            "A"
          ],
          "hint1_en": "Self-regulated mathematicians stay calm and use visual tools (grids, timelines, inverse checks).",
          "hint1_fr": "Les mathématiciens autorégulés restent calmes et utilisent des outils visuels et des vérifications.",
          "hint2_en": "Pick the option that plans, sketches, and verifies step-by-step.",
          "hint2_fr": "Choisis l’option qui planifie, dessine et vérifie étape par étape.",
          "solution_en": "Sketching, taking friendly jumps, and verifying step-by-step builds confidence and accuracy!",
          "solution_fr": "Tracer, procéder par sauts simples et vérifier étape par étape renforce la confiance et la précision !"
        }
      ],
      "check_stuck": {
        "id": "S1",
        "input_type": "mc",
        "expectation": "E1.3",
        "workspace_type": "coordgrid",
        "prompt_en": "What happens to a triangle's SIZE and SHAPE after a translation (slide) or reflection (flip)?",
        "prompt_fr": "Qu’arrive-t-il à la TAILLE et à la FORME d’un triangle après une translation (glissement) ou une réflexion (rabattement) ?",
        "choices_en": [
          "Size and shape stay exactly the same (congruent); only position or orientation changes",
          "The triangle doubles in area",
          "Its angles turn into obtuse angles",
          "Its side lengths shrink by half"
        ],
        "choices_fr": [
          "La taille et la forme restent identiques (congrues) ; seule la position ou l’orientation change",
          "L’aire du triangle double",
          "Ses angles deviennent obtus",
          "La longueur de ses côtés diminue de moitié"
        ],
        "answer": "Size and shape stay exactly the same (congruent); only position or orientation changes",
        "answer_fr": "La taille et la forme restent identiques (congrues) ; seule la position ou l’orientation change",
        "accept": [
          "Size and shape stay exactly the same (congruent); only position or orientation changes",
          "La taille et la forme restent identiques (congrues) ; seule la position ou l’orientation change",
          "a",
          "A"
        ],
        "hint1_en": "When you slide or flip a cutout shape on a desk, does the paper stretch?",
        "hint1_fr": "Quand tu glisses ou retournes une forme découpée, le papier s’étire-t-il ?",
        "hint2_en": "Translations and reflections keep the image congruent (same size and shape).",
        "hint2_fr": "Les translations et réflexions conservent exactement la taille et la forme (figures congrues).",
        "solution_en": "Both translations and reflections preserve size and shape (congruence)!",
        "solution_fr": "La translation et la réflexion conservent la même taille et la même forme (congruence) !"
      },
      "revisit": {
        "id": "S2",
        "input_type": "text",
        "expectation": "E2.1",
        "from_mission": "M23",
        "workspace_type": "dotgrid",
        "prompt_en": "Spiral Check (M23): A frost-gate weight has mass 2 kg 300 g and a second weight has mass 1 kg 700 g. What is their combined mass in grams (g)?",
        "prompt_fr": "Rappel en spirale (M23) : Un contrepoids pèse 2 kg 300 g et un deuxième pèse 1 kg 700 g. Quelle est la masse totale en grammes (g) ?",
        "answer": "4000",
        "accept": [
          "4000",
          "4 000",
          "4,000",
          "4000 g",
          "4 000 g"
        ],
        "hint1_en": "Convert each mass to grams: 2 kg 300 g = 2 300 g and 1 kg 700 g = 1 700 g.",
        "hint1_fr": "Convertis chaque masse en grammes : 2 kg 300 g = 2 300 g et 1 kg 700 g = 1 700 g.",
        "hint2_en": "Add 2 300 + 1 700.",
        "hint2_fr": "Additionne 2 300 + 1 700.",
        "solution_en": "2 300 g + 1 700 g = 4 000 g (which equals 4 kg).",
        "solution_fr": "2 300 g + 1 700 g = 4 000 g (soit 4 kg)."
      },
      "challenge": {
        "id": "C1",
        "input_type": "text",
        "expectation": "E2.3",
        "workspace_type": "numberline",
        "prompt_en": "Frost-Peak Boss Challenge: Kestrel-9 leaves Citadel Base at 9:45 a.m., flies 45 minutes to Beacon A, pauses 15 minutes to recharge, and flies 50 minutes to the Frost-Peak Summit. At what time (format HH:MM, like 11:35) does Kestrel-9 reach the summit?",
        "prompt_fr": "Défi du Boss Pic Givré : Crécerelle-9 décolle de la base à 9 h 45, vole 45 minutes jusqu’à la balise A, fait une pause de 15 minutes pour recharger, puis vole 50 minutes jusqu’au sommet. À quelle heure (format 11:35 ou 11 h 35) atteint-il le sommet ?",
        "answer": "11:35",
        "answer_fr": "11 h 35",
        "accept": [
          "11:35",
          "11:35 a.m.",
          "11:35 AM",
          "11 h 35",
          "11h35"
        ],
        "hint1_en": "Step 1: Jump 9:45 + 45 min → 9:45 + 15 min = 10:00, + 30 min = 10:30.",
        "hint1_fr": "Étape 1 : Saute 9 h 45 + 45 min → 9 h 45 + 15 min = 10 h 00, + 30 min = 10 h 30.",
        "hint2_en": "Step 2: 10:30 + 15 min pause = 10:45. Now jump +50 min from 10:45 across 11:00!",
        "hint2_fr": "Étape 2 : 10 h 30 + 15 min = 10 h 45. Saute maintenant de +50 min depuis 10 h 45 en passant par 11 h 00 !",
        "solution_en": "9:45 + 45 min = 10:30; + 15 min = 10:45; + 50 min (15 min to 11:00, then 35 min) = 11:35 a.m.!",
        "solution_fr": "9 h 45 + 45 min = 10 h 30 ; + 15 min = 10 h 45 ; + 50 min (15 min jusqu’à 11 h 00, puis 35 min) = 11 h 35 !"
      },
      "guide": {
        "explain_en": "Bring together Region 3's spatial reasoning and time strands before unlocking Drone Lab DL06 (Frost Mirror Reflection Flight). For elapsed time (E2.3), ban base-100 column subtraction and teach open number-line jumps across whole hours (60 min = 1 h).",
        "explain_fr": "Rassemblez le raisonnement spatial et le temps de la Région 3 avant de lancer le Labo Drone DL06 (Vol miroir de la citadelle givrée). Pour le temps écoulé (E2.3), proscrivez la soustraction en base 100 et enseignez les sauts par heures justes (60 min = 1 h).",
        "mistakes": [
          {
            "watch_en": "Swapping (x, y) coordinates or shifting y during a reflection across a vertical line x = 4.",
            "watch_fr": "Inverser (x, y) ou modifier y lors d’une réflexion par rapport à l’axe vertical x = 4.",
            "fix_en": "Chant 'Over x, Up y!' and verify that reflected points sit horizontally level (same y) at equal distance from x = 4.",
            "fix_fr": "Répétez « Droite x, Haut y ! » et vérifiez que le point réfléchi garde le même y à égale distance de l’axe."
          },
          {
            "watch_en": "Subtracting clock times vertically like decimals (4:20 − 2:45 = 1:75).",
            "watch_fr": "Soustraire les heures comme des décimaux en base 100 (16 h 20 − 14 h 45 = 1 h 75).",
            "fix_en": "Use a horizontal timeline with whole-hour stops: 2:45 → 3:00 (+15 min) → 4:00 (+1 h) → 4:20 (+20 min) = 1 h 35 min.",
            "fix_fr": "Utilisez une droite du temps avec arrêts aux heures justes : 14 h 45 → 15 h 00 (+15) → 16 h 00 (+1 h) → 16 h 20 (+20) = 1 h 35 min."
          }
        ],
        "pre_hints_en": [
          "Plot (x, y) by going RIGHT x first, then UP y. Across mirror x = 4, only x changes!",
          "For elapsed time, jump to the next hour (60 minutes per hour), never subtract in base 100."
        ],
        "pre_hints_fr": [
          "Place (x, y) en allant à DROITE de x, puis en HAUT de y. Pour un miroir x = 4, seul x change !",
          "Pour le temps écoulé, saute jusqu’à l’heure juste suivante (60 min par heure)."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 172\" width=\"100%\" role=\"img\" aria-label=\"Frost Mirror Grid: Slide &amp; Flip across x = 4 | Translation &amp; réflexion\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"170\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"20\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Frost Mirror Grid: Slide &amp; Flip across x = 4 | Translation &amp; réflexion</text><line x1=\"64.0\" y1=\"32\" x2=\"64.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"152.0\" x2=\"184\" y2=\"152.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"64.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><text x=\"57\" y=\"155.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">0</text><line x1=\"79.0\" y1=\"32\" x2=\"79.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"137.0\" x2=\"184\" y2=\"137.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"79.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><text x=\"57\" y=\"140.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">1</text><line x1=\"94.0\" y1=\"32\" x2=\"94.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"122.0\" x2=\"184\" y2=\"122.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"94.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><text x=\"57\" y=\"125.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">2</text><line x1=\"109.0\" y1=\"32\" x2=\"109.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"107.0\" x2=\"184\" y2=\"107.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"109.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><text x=\"57\" y=\"110.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">3</text><line x1=\"124.0\" y1=\"32\" x2=\"124.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"92.0\" x2=\"184\" y2=\"92.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"124.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><text x=\"57\" y=\"95.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">4</text><line x1=\"139.0\" y1=\"32\" x2=\"139.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"77.0\" x2=\"184\" y2=\"77.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"139.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><text x=\"57\" y=\"80.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">5</text><line x1=\"154.0\" y1=\"32\" x2=\"154.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"62.0\" x2=\"184\" y2=\"62.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"154.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><text x=\"57\" y=\"65.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">6</text><line x1=\"169.0\" y1=\"32\" x2=\"169.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"47.0\" x2=\"184\" y2=\"47.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"184.0\" y1=\"32\" x2=\"184.0\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><line x1=\"64\" y1=\"32.0\" x2=\"184\" y2=\"32.0\" stroke=\"#CBD5E1\" stroke-width=\"1\"/><text x=\"184.0\" y=\"165\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">8</text><text x=\"57\" y=\"35.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">8</text><line x1=\"64\" y1=\"152\" x2=\"190\" y2=\"152\" stroke=\"#0D2238\" stroke-width=\"2\"/><line x1=\"64\" y1=\"152\" x2=\"64\" y2=\"26\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"194\" y=\"156\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">x</text><text x=\"61\" y=\"22\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">y</text><line x1=\"124.0\" y1=\"28\" x2=\"124.0\" y2=\"156\" stroke=\"#F97316\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><polygon points=\"79.0,137.0 109.0,137.0 79.0,107.0\" fill=\"#0EA5A4\" fill-opacity=\"0.32\" stroke=\"#0EA5A4\" stroke-width=\"2\"/><polygon points=\"169.0,92.0 139.0,92.0 169.0,62.0\" fill=\"#F97316\" fill-opacity=\"0.32\" stroke=\"#F97316\" stroke-width=\"2\"/><polyline points=\"79.0,92.0 109.0,92.0 79.0,62.0 79.0,92.0\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"2.2\"/><line x1=\"79.0\" y1=\"137.0\" x2=\"79.0\" y2=\"92.0\" stroke=\"#0284C7\" stroke-width=\"2.2\" stroke-dasharray=\"4 2\"/><circle cx=\"79.0\" cy=\"137.0\" r=\"4.5\" fill=\"#0EA5A4\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"85.0\" y=\"133.0\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">A(1,1)</text><circle cx=\"79.0\" cy=\"92.0\" r=\"4.5\" fill=\"#0284C7\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"85.0\" y=\"88.0\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">A&#x27;(1,4)</text><circle cx=\"169.0\" cy=\"92.0\" r=\"4.5\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/><text x=\"175.0\" y=\"88.0\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">A&#x27;&#x27;(7,4)</text><rect x=\"235\" y=\"34\" width=\"286\" height=\"122\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/><text x=\"247\" y=\"54\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1. Start / Départ: A(1,1), B(3,1), C(1,3)</text><text x=\"247\" y=\"76\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">2. Translate ↑ 3 / Glissement ↑ 3 → A&#x27;(1,4)</text><text x=\"247\" y=\"98\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">3. Reflect across x=4 / Réflexion → A&#x27;&#x27;(7,4)</text><text x=\"247\" y=\"120\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Equal distance to mirror line (3 units)!</text><text x=\"247\" y=\"142\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Même distance à l&#x27;axe de réflexion !</text></svg>"
    },
    {
      "id": "M25",
      "week": 25,
      "region": "R4",
      "title_en": "Weather Recon: Qualitative vs. Quantitative Data & Stem-and-Leaf Plots",
      "title_fr": "Reconnaissance météo : Données qualitatives, quantitatives et diagramme à tige et à feuilles",
      "badge_code": "D1",
      "badge_en": "Recon Data Analyst",
      "badge_fr": "Analyste des données",
      "expectations_taught": [
        "D1.1",
        "D1.2"
      ],
      "expectations_practised": [
        "E2.3",
        "B2.2"
      ],
      "processes": [
        "RR",
        "CM",
        "CN",
        "ST"
      ],
      "learning_skill": "Organization",
      "drone_link": null,
      "story_en": "You have reached the outer perimeter of the Storm-Core Vault! Before Kestrel-9 enters the lightning basin, Chief Meteorologist Maya needs two kinds of recon logs: sky descriptions (qualitative) and measured wind speeds (quantitative) neatly filed in a stem-and-leaf plot.",
      "story_fr": "Tu as atteint le périmètre du Cœur de la Tempête ! Avant que Crécerelle-9 n’entre dans le bassin d’éclairs, la cheffe météorologue Maya a besoin de deux types de relevés : l’état du ciel (données qualitatives) et la vitesse du vent mesurée (données quantitatives), classés dans un diagramme à tige et à feuilles.",
      "concept_en": "Qualitative data describes qualities, categories, or labels using words (such as sky condition or sensor colour). Quantitative data comes from counting or measuring with numbers and units (such as wind speed in km/h or rainfall in mm). A stem-and-leaf plot splits two-digit numbers into a tens stem on the left and ordered ones leaves on the right so every single data value stays visible.",
      "concept_fr": "Les données qualitatives décrivent des catégories ou des qualités avec des mots (comme l’état du ciel ou la couleur d’un capteur). Les données quantitatives proviennent d’un dénombrement ou d’une mesure avec des nombres et des unités (comme la vitesse du vent en km/h). Un diagramme à tige et à feuilles sépare chaque nombre à deux chiffres en une tige (dizaines) à gauche et des feuilles ordonnées (unités) à droite.",
      "vocab": [
        [
          "qualitative data",
          "données qualitatives"
        ],
        [
          "quantitative data",
          "données quantitatives"
        ],
        [
          "stem-and-leaf plot",
          "diagramme à tige et à feuilles"
        ],
        [
          "frequency table",
          "tableau d’effectifs"
        ]
      ],
      "diagram_spec": {
        "kind": "data_prob",
        "mode": "stem_leaf",
        "title": "Storm-Core Wind Speeds (km/h) / Vitesses du vent (km/h)",
        "rows": [
          [
            "2",
            "3  5  7  9"
          ],
          [
            "3",
            "0  2  4  4  8"
          ],
          [
            "4",
            "1  5"
          ]
        ],
        "notes": [
          "Key / Légende: 2 | 3 = 23 km/h",
          "11 wind readings / 11 relevés",
          "30-39 km/h has 5 readings",
          "Median / Médiane: 32 km/h",
          "Mode: 34 km/h"
        ]
      },
      "worked_example": {
        "problem_en": "Organize these 7 wind-gust speeds (km/h) into a stem-and-leaf plot and classify the data type: 28, 35, 24, 41, 35, 29, 32.",
        "problem_fr": "Organise ces 7 rafales de vent (km/h) dans un diagramme à tige et à feuilles et classe le type de données : 28, 35, 24, 41, 35, 29, 32.",
        "steps_en": [
          "Sort the numbers from least to greatest: 24, 28, 29, 32, 35, 35, 41.",
          "Use the tens digit as the stem (2, 3, 4) and write each ones digit in order as a leaf: 2 | 4 8 9, 3 | 2 5 5, 4 | 1.",
          "Add a key (2 | 4 = 24 km/h). Because wind speed is measured in km/h, it is quantitative data."
        ],
        "steps_fr": [
          "Classe les nombres en ordre croissant : 24, 28, 29, 32, 35, 35, 41.",
          "Utilise le chiffre des dizaines comme tige (2, 3, 4) et les unités en ordre comme feuilles : 2 | 4 8 9, 3 | 2 5 5, 4 | 1.",
          "Ajoute une légende (2 | 4 = 24 km/h). Comme la vitesse se mesure en km/h, ce sont des données quantitatives."
        ],
        "answer_en": "Quantitative data; stems 2 (4 8 9), 3 (2 5 5), 4 (1)",
        "answer_fr": "Données quantitatives ; tiges 2 (4 8 9), 3 (2 5 5), 4 (1)"
      },
      "fact_drop": {
        "focus_en": "Mixed 6, 7, 8, and 9 multiplication & division facts (untimed fluency)",
        "focus_fr": "Faits mixtes de multiplication et division par 6, 7, 8 et 9 (sans chrono)",
        "strategy_en": "Anchor from ×5 or ×10: 6×7 = (5×7)+7 = 42; 8×9 = (8×10)−8 = 72.",
        "strategy_fr": "Appuie-toi sur ×5 ou ×10 : 6×7 = (5×7)+7 = 42 ; 8×9 = (8×10)−8 = 72.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "6 × 7 =",
            "prompt_fr": "6 × 7 =",
            "answer": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "Start from 5 × 7 = 35 and add one more group of 7.",
            "hint1_fr": "Pars de 5 × 7 = 35 et ajoute un groupe de 7.",
            "hint2_en": "35 + 7 = ?",
            "hint2_fr": "35 + 7 = ?",
            "solution_en": "6 × 7 = 35 + 7 = 42.",
            "solution_fr": "6 × 7 = 35 + 7 = 42."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "8 × 9 =",
            "prompt_fr": "8 × 9 =",
            "answer": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Think 8 × 10 = 80, then subtract one group of 8.",
            "hint1_fr": "Pense à 8 × 10 = 80, puis soustrais un groupe de 8.",
            "hint2_en": "80 − 8 = ?",
            "hint2_fr": "80 − 8 = ?",
            "solution_en": "8 × 9 = 80 − 8 = 72.",
            "solution_fr": "8 × 9 = 80 − 8 = 72."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "54 ÷ 6 =",
            "prompt_fr": "54 ÷ 6 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Ask: 6 times what number gives 54?",
            "hint1_fr": "Demande-toi : 6 fois quel nombre donne 54 ?",
            "hint2_en": "6 × 10 = 60, and 60 − 6 = 54.",
            "hint2_fr": "6 × 10 = 60, et 60 − 6 = 54.",
            "solution_en": "6 × 9 = 54, so 54 ÷ 6 = 9.",
            "solution_fr": "6 × 9 = 54, donc 54 ÷ 6 = 9."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "63 ÷ 7 =",
            "prompt_fr": "63 ÷ 7 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Think of the inverse fact: 7 × ? = 63.",
            "hint1_fr": "Utilise l’opération inverse : 7 × ? = 63.",
            "hint2_en": "7 × 10 = 70, minus 7 equals 63.",
            "hint2_fr": "7 × 10 = 70, moins 7 égale 63.",
            "solution_en": "7 × 9 = 63, so 63 ÷ 7 = 9.",
            "solution_fr": "7 × 9 = 63, donc 63 ÷ 7 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "D1.1",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "Which log entry collected by Kestrel-9 is an example of QUALITATIVE data?",
          "prompt_fr": "Quelle donnée recueillie par Crécerelle-9 est un exemple de DONNÉES QUALITATIVES ?",
          "choices_en": [
            "Sky condition (cloudy, foggy, clear)",
            "Wind speed (34 km/h)",
            "Rainfall amount (18 mm)",
            "Flight duration (45 min)"
          ],
          "choices_fr": [
            "État du ciel (nuageux, brumeux, dégagé)",
            "Vitesse du vent (34 km/h)",
            "Hauteur de pluie (18 mm)",
            "Durée de vol (45 min)"
          ],
          "answer": "Sky condition (cloudy, foggy, clear)",
          "answer_fr": "État du ciel (nuageux, brumeux, dégagé)",
          "accept": [
            "Sky condition (cloudy, foggy, clear)",
            "État du ciel (nuageux, brumeux, dégagé)"
          ],
          "hint1_en": "Qualitative data uses word labels or categories, not measured numbers.",
          "hint1_fr": "Les données qualitatives utilisent des mots ou catégories, pas des nombres mesurés.",
          "hint2_en": "Look for the option without numbers or measurement units.",
          "hint2_fr": "Cherche l’option sans nombres ni unités de mesure.",
          "solution_en": "Sky condition (cloudy, foggy, clear) describes categories with words, so it is qualitative data.",
          "solution_fr": "L’état du ciel (nuageux, brumeux, dégagé) décrit des catégories avec des mots : ce sont des données qualitatives."
        },
        {
          "id": "Q2",
          "expectation": "D1.2",
          "workspace_type": "dotgrid",
          "input_type": "text",
          "prompt_en": "Look at the Storm-Core Wind Speeds stem-and-leaf plot above. How many wind readings were between 30 km/h and 39 km/h?",
          "prompt_fr": "Observe le diagramme à tige et à feuilles des vitesses du vent ci-dessus. Combien de relevés étaient entre 30 km/h et 39 km/h ?",
          "answer": "5",
          "accept": [
            "5",
            "5 readings",
            "5 relevés"
          ],
          "hint1_en": "Each leaf on stem 3 represents one reading in the 30s.",
          "hint1_fr": "Chaque feuille sur la tige 3 représente un relevé dans les trentaines.",
          "hint2_en": "Count the leaves on row 3 | 0  2  4  4  8 (count duplicates too!).",
          "hint2_fr": "Compte les feuilles sur la rangée 3 | 0  2  4  4  8 (compte chaque 4 séparément !).",
          "solution_en": "Row 3 has 5 leaves (30, 32, 34, 34, 38), so there are 5 readings between 30 and 39 km/h.",
          "solution_fr": "La tige 3 contient 5 feuilles (30, 32, 34, 34, 38), soit 5 relevés entre 30 et 39 km/h."
        },
        {
          "id": "Q3",
          "expectation": "D1.2",
          "workspace_type": "dotgrid",
          "input_type": "text",
          "prompt_en": "In the same stem-and-leaf plot (Key: 2 | 3 = 23 km/h), what is the FASTEST wind speed recorded (in km/h)?",
          "prompt_fr": "Dans le même diagramme (Légende : 2 | 3 = 23 km/h), quelle est la vitesse de vent LA PLUS ÉLEVÉE (en km/h) ?",
          "answer": "45",
          "accept": [
            "45",
            "45 km/h"
          ],
          "hint1_en": "Look at the largest stem (bottom row) and its rightmost leaf.",
          "hint1_fr": "Regarde la plus grande tige (rangée du bas) et sa feuille la plus à droite.",
          "hint2_en": "Stem 4 and leaf 5 combine to make what two-digit number?",
          "hint2_fr": "La tige 4 et la feuille 5 forment quel nombre à deux chiffres ?",
          "solution_en": "The bottom stem is 4 and the last leaf is 5, giving 45 km/h.",
          "solution_fr": "La dernière tige est 4 et la dernière feuille est 5, ce qui donne 45 km/h."
        },
        {
          "id": "Q4",
          "expectation": "D1.2",
          "workspace_type": "dotgrid",
          "input_type": "text",
          "prompt_en": "Outpost North logs 7 pressure scores: 18, 22, 24, 24, 29, 31, 35. If you build a stem-and-leaf plot, how many leaves go on stem 2?",
          "prompt_fr": "L’avant-poste Nord note 7 indices de pression : 18, 22, 24, 24, 29, 31, 35. Dans un diagramme à tige et à feuilles, combien de feuilles vont sur la tige 2 ?",
          "answer": "4",
          "accept": [
            "4",
            "4 leaves",
            "4 feuilles"
          ],
          "hint1_en": "Stem 2 holds all numbers in the 20s (from 20 to 29).",
          "hint1_fr": "La tige 2 regroupe tous les nombres dans les vingtaines (de 20 à 29).",
          "hint2_en": "List the values in the 20s: 22, 24, 24, 29. Don’t skip the repeated 24!",
          "hint2_fr": "Repère les valeurs dans les vingtaines : 22, 24, 24, 29. N’oublie pas le deuxième 24 !",
          "solution_en": "The four values 22, 24, 24, and 29 give 4 leaves (2 | 2 4 4 9) on stem 2.",
          "solution_fr": "Les quatre valeurs 22, 24, 24 et 29 donnent 4 feuilles (2 | 2 4 4 9) sur la tige 2."
        },
        {
          "id": "Q5",
          "expectation": "E2.3",
          "workspace_type": "numberline",
          "input_type": "text",
          "prompt_en": "The weather drone launches at 09:35 and lands at 11:20. How many MINUTES did the recon flight last?",
          "prompt_fr": "Le drone météo décolle à 9 h 35 et atterrit à 11 h 20. Combien de MINUTES le vol a-t-il duré ?",
          "answer": "105",
          "accept": [
            "105",
            "105 min",
            "105 minutes"
          ],
          "hint1_en": "Jump by hours first: 09:35 to 10:35 is 60 minutes. How many minutes from 10:35 to 11:00?",
          "hint1_fr": "Fais un saut d’une heure : de 9 h 35 à 10 h 35 = 60 minutes. Combien de 10 h 35 à 11 h 00 ?",
          "hint2_en": "60 min + 25 min (to 11:00) + 20 min (to 11:20) = ?",
          "hint2_fr": "60 min + 25 min (jusqu’à 11 h 00) + 20 min (jusqu’à 11 h 20) = ?",
          "solution_en": "09:35 → 10:35 is 60 min, 10:35 → 11:00 is 25 min, and 11:00 → 11:20 is 20 min. Total = 60 + 25 + 20 = 105 minutes.",
          "solution_fr": "De 9 h 35 à 10 h 35 : 60 min ; de 10 h 35 à 11 h 00 : 25 min ; de 11 h 00 à 11 h 20 : 20 min. Total = 60 + 25 + 20 = 105 minutes."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "D1.1",
        "workspace_type": "scratchpad",
        "input_type": "mc",
        "prompt_en": "Maya records two columns for each drone battery: Model (VoltCore, AeroCell, SkyPack) and Mass (420 g, 390 g, 450 g). Which statement is true?",
        "prompt_fr": "Maya note deux colonnes pour chaque pile : Modèle (VoltCore, AeroCell, SkyPack) et Masse (420 g, 390 g, 450 g). Quel énoncé est vrai ?",
        "choices_en": [
          "Model is qualitative data, and Mass is quantitative data.",
          "Model is quantitative data, and Mass is qualitative data.",
          "Both Model and Mass are qualitative data.",
          "Both Model and Mass are quantitative data."
        ],
        "choices_fr": [
          "Modèle est une donnée qualitative, et Masse est une donnée quantitative.",
          "Modèle est une donnée quantitative, et Masse est une donnée qualitative.",
          "Modèle et Masse sont toutes deux des données qualitatives.",
          "Modèle et Masse sont toutes deux des données quantitatives."
        ],
        "answer": "Model is qualitative data, and Mass is quantitative data.",
        "answer_fr": "Modèle est une donnée qualitative, et Masse est une donnée quantitative.",
        "accept": [
          "Model is qualitative data, and Mass is quantitative data.",
          "Modèle est une donnée qualitative, et Masse est une donnée quantitative."
        ],
        "hint1_en": "Which column uses names/categories and which uses measured numbers?",
        "hint1_fr": "Quelle colonne utilise des noms/catégories et laquelle utilise des nombres mesurés ?",
        "hint2_en": "Model names are words (qualitative); mass in grams is a measurement (quantitative).",
        "hint2_fr": "Les noms de modèles sont des mots (qualitatives) ; la masse en grammes est une mesure (quantitatives).",
        "solution_en": "Model is qualitative (category words) and Mass in grams is quantitative (measured numbers).",
        "solution_fr": "Le modèle est une donnée qualitative (mots/catégories) et la masse en grammes est une donnée quantitative (mesure)."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "G3 Data",
        "expectation": "D1.2",
        "workspace_type": "dotgrid",
        "input_type": "text",
        "prompt_en": "A stem-and-leaf row reads: 3 | 1  4  4  7  9 (Key: 3 | 1 = 31). What is the SMALLEST value in this row?",
        "prompt_fr": "Une rangée d’un diagramme à tige et à feuilles indique : 3 | 1  4  4  7  9 (Légende : 3 | 1 = 31). Quelle est la PLUS PETITE valeur de cette rangée ?",
        "answer": "31",
        "accept": [
          "31"
        ],
        "hint1_en": "Leaves are written in increasing order from left to right.",
        "hint1_fr": "Les feuilles sont écrites en ordre croissant de gauche à droite.",
        "hint2_en": "Combine stem 3 with the very first leaf 1.",
        "hint2_fr": "Combine la tige 3 avec la toute première feuille 1.",
        "solution_en": "The first leaf on stem 3 is 1, so the smallest value in the row is 31.",
        "solution_fr": "La première feuille sur la tige 3 est 1 : la plus petite valeur est donc 31."
      },
      "challenge": {
        "id": "C1",
        "expectation": "D1.1, D1.2",
        "workspace_type": "dotgrid",
        "input_type": "text",
        "prompt_en": "STORM BOSS CHALLENGE: A frequency table records 14 wind readings: 20-29 km/h has 5 readings, 30-39 km/h has 6 readings, and the rest are 40-49 km/h. How many leaves belong on stem 4?",
        "prompt_fr": "DÉFI DU BOSS : Un tableau d’effectifs compte 14 relevés de vent : 20-29 km/h a 5 relevés, 30-39 km/h a 6 relevés, et le reste est dans 40-49 km/h. Combien de feuilles vont sur la tige 4 ?",
        "answer": "3",
        "accept": [
          "3",
          "3 leaves",
          "3 feuilles"
        ],
        "hint1_en": "Subtract the 20-29 and 30-39 counts from the total of 14 readings.",
        "hint1_fr": "Soustrais les effectifs de 20-29 et 30-39 du total de 14 relevés.",
        "hint2_en": "14 − (5 + 6) = ?",
        "hint2_fr": "14 − (5 + 6) = ?",
        "solution_en": "5 + 6 = 11 readings in stems 2 and 3, leaving 14 − 11 = 3 readings (3 leaves) on stem 4.",
        "solution_fr": "5 + 6 = 11 relevés sur les tiges 2 et 3 ; il reste 14 − 11 = 3 relevés (3 feuilles) sur la tige 4."
      },
      "guide": {
        "explain_en": "Begin by contrasting categories described in words (qualitative) with measurements or counts (quantitative). Then demonstrate how a stem-and-leaf plot keeps every raw data point visible while grouping numbers by tens, making patterns and clusters easy to spot.",
        "explain_fr": "Commencez par distinguer les catégories décrites en mots (qualitatives) des mesures ou dénombrements (quantitatives). Montrez ensuite comment le diagramme à tige et à feuilles conserve chaque donnée tout en regroupant les valeurs par dizaines.",
        "mistakes": [
          {
            "watch_en": "Dropping repeated values when writing leaves (e.g., writing only one 4 for two 34s).",
            "watch_fr": "Oublier d’écrire les valeurs répétées dans les feuilles (par ex., écrire un seul 4 pour deux 34).",
            "fix_en": "Count the total data points before and after plotting; every single observation gets its own leaf.",
            "fix_fr": "Comptez le nombre total de données avant et après le tracé : chaque observation a sa propre feuille."
          },
          {
            "watch_en": "Treating jersey numbers or ID codes as quantitative just because they use digits.",
            "watch_fr": "Classer des numéros de dossard ou codes d’identification comme quantitatifs uniquement parce qu’ils ont des chiffres.",
            "fix_en": "Ask: Does adding or averaging these numbers make sense? If not, they are qualitative labels!",
            "fix_fr": "Demandez : Est-ce logique d’additionner ces numéros ou d’en calculer la moyenne ? Sinon, ce sont des étiquettes qualitatives !"
          }
        ],
        "pre_hints_en": [
          "Always read the stem-and-leaf Key first so you know what 2 | 3 stands for.",
          "Sort raw numbers from least to greatest before copying leaves onto each stem row."
        ],
        "pre_hints_fr": [
          "Lis toujours la légende du diagramme en premier pour savoir ce que signifie 2 | 3.",
          "Classe les nombres en ordre croissant avant de placer les feuilles sur chaque tige."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Storm-Core Wind Speeds (km/h) / Vitesses du vent (km/h)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Storm-Core Wind Speeds (km/h) / Vitesses du vent (km/h)</text><rect x=\"34\" y=\"36\" width=\"235\" height=\"118\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.4\"/><line x1=\"94\" y1=\"36\" x2=\"94\" y2=\"154\" stroke=\"#0D2238\" stroke-width=\"2\"/><line x1=\"34\" y1=\"58\" x2=\"269\" y2=\"58\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"64\" y=\"51\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#0EA5A4\">Stem/Tige</text><text x=\"182\" y=\"51\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#F97316\">Leaves / Feuilles</text><text x=\"64\" y=\"76\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">2</text><text x=\"108\" y=\"76\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0D2238\">3  5  7  9</text><text x=\"64\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">3</text><text x=\"108\" y=\"96\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0D2238\">0  2  4  4  8</text><text x=\"64\" y=\"116\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0D2238\">4</text><text x=\"108\" y=\"116\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0D2238\">1  5</text><rect x=\"284\" y=\"36\" width=\"224\" height=\"118\" rx=\"8\" fill=\"#E0F2FE\" stroke=\"#0284C7\" stroke-width=\"1.2\"/><text x=\"296\" y=\"58\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Key / Légende: 2 | 3 = 23 km/h</text><text x=\"296\" y=\"79\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">11 wind readings / 11 relevés</text><text x=\"296\" y=\"100\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">30-39 km/h has 5 readings</text><text x=\"296\" y=\"121\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Median / Médiane: 32 km/h</text><text x=\"296\" y=\"142\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">Mode: 34 km/h</text></svg>"
    },
    {
      "id": "M26",
      "week": 26,
      "region": "R4",
      "title_en": "Command Charts: Multiple-Bar Graphs & Mean, Median, Mode",
      "title_fr": "Graphiques du QG : Diagrammes à barres multiples, moyenne, médiane et mode",
      "badge_code": "D2",
      "badge_en": "Chart Tactician",
      "badge_fr": "Tacticien des graphiques",
      "expectations_taught": [
        "D1.3",
        "D1.5"
      ],
      "expectations_practised": [
        "D1.2",
        "B2.6",
        "B2.2"
      ],
      "processes": [
        "RR",
        "RP",
        "CM",
        "ST"
      ],
      "learning_skill": "Independent Work",
      "drone_link": null,
      "story_en": "Inside Storm Command, two solar batteries — Coral Bay and Frost Peak — have been charging for three weeks. Commander Nadia asks you to compare both regions on a multiple-bar graph and compute each team’s mean, median, and mode so HQ knows their typical weekly power!",
      "story_fr": "Au QG de la Tempête, deux centrales solaires — Baie Corallienne et Pic Givré — se rechargent depuis trois semaines. La commandante Nadia te demande de comparer les deux régions sur un diagramme à barres multiples et de calculer la moyenne, la médiane et le mode de chaque équipe.",
      "concept_en": "A multiple-bar graph uses side-by-side coloured bars with a legend, labelled axes, and an even scale starting at 0 to compare two or more groups across the same categories. Three key measures summarize a data set: Mean (total sum divided equally by the count), Median (middle value once sorted in order — or halfway between the two middle values when the count is even), and Mode (the most frequent value).",
      "concept_fr": "Un diagramme à barres multiples utilise des barres colorées côte à côte avec une légende, des axes étiquetés et une échelle régulière partant de 0 pour comparer deux groupes selon les mêmes catégories. Trois mesures résument un ensemble : la moyenne (somme divisée également par le nombre de données), la médiane (valeur centrale une fois les données ordonnées, ou milieu des deux valeurs centrales si le nombre est pair) et le mode (valeur la plus fréquente).",
      "vocab": [
        [
          "multiple-bar graph",
          "diagramme à barres multiples"
        ],
        [
          "mean",
          "moyenne"
        ],
        [
          "median",
          "médiane"
        ],
        [
          "mode",
          "mode"
        ]
      ],
      "diagram_spec": {
        "kind": "data_prob",
        "mode": "multi_bar",
        "title": "Energy Cells Collected / Cellules d’énergie recueillies",
        "cats": [
          [
            "Wk 1 / S1",
            24,
            30
          ],
          [
            "Wk 2 / S2",
            36,
            42
          ],
          [
            "Wk 3 / S3",
            30,
            36
          ]
        ],
        "legend": [
          "Coral Bay / Baie Cor.",
          "Frost Peak / Pic Givré"
        ],
        "max_v": 60
      },
      "worked_example": {
        "problem_en": "Find the mean, median, and mode of 5 drone flight durations (in minutes): 20, 16, 26, 12, 16.",
        "problem_fr": "Trouve la moyenne, la médiane et le mode de 5 durées de vol (en minutes) : 20, 16, 26, 12, 16.",
        "steps_en": [
          "Mean: Add all 5 values: 20 + 16 + 26 + 12 + 16 = 90. Divide by 5: 90 ÷ 5 = 18 minutes.",
          "Median: Order from least to greatest: 12, 16, 16, 20, 26. The 3rd (middle) value is 16 minutes.",
          "Mode: 16 appears twice while every other value appears once, so Mode = 16 minutes."
        ],
        "steps_fr": [
          "Moyenne : Additionne les 5 valeurs : 20 + 16 + 26 + 12 + 16 = 90. Divise par 5 : 90 ÷ 5 = 18 minutes.",
          "Médiane : Place en ordre croissant : 12, 16, 16, 20, 26. La 3e valeur (au centre) est 16 minutes.",
          "Mode : 16 apparaît deux fois alors que les autres valeurs n’apparaissent qu’une fois : Mode = 16 minutes."
        ],
        "answer_en": "Mean = 18, Median = 16, Mode = 16",
        "answer_fr": "Moyenne = 18, Médiane = 16, Mode = 16"
      },
      "fact_drop": {
        "focus_en": "Division facts commonly used when finding means (36÷4, 48÷6, 56÷8, 63÷9)",
        "focus_fr": "Faits de division utiles pour calculer des moyennes (36÷4, 48÷6, 56÷8, 63÷9)",
        "strategy_en": "Finding a mean shares the sum equally—use multiplication-division fact families!",
        "strategy_fr": "Calculer une moyenne consiste à partager la somme également—utilise les familles d’opérations !",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "36 ÷ 4 =",
            "prompt_fr": "36 ÷ 4 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "Think: 4 × ? = 36 (or halve 36 twice!).",
            "hint1_fr": "Pense : 4 × ? = 36 (ou prends la moitié de 36 deux fois !).",
            "hint2_en": "Half of 36 is 18; half of 18 is ?",
            "hint2_fr": "La moitié de 36 est 18 ; la moitié de 18 est ?",
            "solution_en": "4 × 9 = 36, so 36 ÷ 4 = 9.",
            "solution_fr": "4 × 9 = 36, donc 36 ÷ 4 = 9."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "48 ÷ 6 =",
            "prompt_fr": "48 ÷ 6 =",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Think: 6 × ? = 48.",
            "hint1_fr": "Pense : 6 × ? = 48.",
            "hint2_en": "6 × 5 = 30, plus 6 × 3 = 18 gives 48.",
            "hint2_fr": "6 × 5 = 30, plus 6 × 3 = 18 donne 48.",
            "solution_en": "6 × 8 = 48, so 48 ÷ 6 = 8.",
            "solution_fr": "6 × 8 = 48, donc 48 ÷ 6 = 8."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "56 ÷ 8 =",
            "prompt_fr": "56 ÷ 8 =",
            "answer": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "Remember the rhyme: 5, 6, 7, 8 → 56 = 7 × 8!",
            "hint1_fr": "Pense à 5, 6, 7, 8 : 56 = 7 × 8 !",
            "hint2_en": "8 × 7 = 56.",
            "hint2_fr": "8 × 7 = 56.",
            "solution_en": "8 × 7 = 56, so 56 ÷ 8 = 7.",
            "solution_fr": "8 × 7 = 56, donc 56 ÷ 8 = 7."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "63 ÷ 9 =",
            "prompt_fr": "63 ÷ 9 =",
            "answer": "7",
            "accept": [
              "7"
            ],
            "hint1_en": "9 × ? = 63. Notice 6 + 3 = 9, and the tens digit 6 is 1 less than 7!",
            "hint1_fr": "9 × ? = 63. Le chiffre des dizaines (6) vaut 1 de moins que le multiplicateur !",
            "hint2_en": "7 × 9 = 63.",
            "hint2_fr": "7 × 9 = 63.",
            "solution_en": "9 × 7 = 63, so 63 ÷ 9 = 7.",
            "solution_fr": "9 × 7 = 63, donc 63 ÷ 9 = 7."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "D1.3",
          "workspace_type": "dotgrid",
          "input_type": "mc",
          "prompt_en": "Why is a multiple-bar graph the BEST choice for the Coral Bay vs. Frost Peak weekly energy data?",
          "prompt_fr": "Pourquoi le diagramme à barres multiples est-il le MEILLEUR choix pour les données hebdomadaires de Baie Corallienne et Pic Givré ?",
          "choices_en": [
            "It compares two separate groups side-by-side across the same weeks using a legend and uniform scale.",
            "It hides the exact weekly totals so no one can read them.",
            "It shows how one single number changes inside a tens stem.",
            "It places impossible and certain events along a 0 to 1 line."
          ],
          "choices_fr": [
            "Il compare deux groupes distincts côte à côte selon les mêmes semaines avec une légende et une échelle uniforme.",
            "Il cache les totaux hebdomadaires exacts pour que personne ne les lise.",
            "Il montre seulement les chiffres des unités dans une tige.",
            "Il place des événements impossibles et certains sur une droite de 0 à 1."
          ],
          "answer": "It compares two separate groups side-by-side across the same weeks using a legend and uniform scale.",
          "answer_fr": "Il compare deux groupes distincts côte à côte selon les mêmes semaines avec une légende et une échelle uniforme.",
          "accept": [
            "It compares two separate groups side-by-side across the same weeks using a legend and uniform scale.",
            "Il compare deux groupes distincts côte à côte selon les mêmes semaines avec une légende et une échelle uniforme."
          ],
          "hint1_en": "Notice we have two regions (Coral Bay and Frost Peak) across three distinct categories (Weeks 1, 2, 3).",
          "hint1_fr": "Remarque qu’on a deux régions (Baie Corallienne et Pic Givré) pour trois catégories (Semaines 1, 2, 3).",
          "hint2_en": "Grouped bars make side-by-side comparisons across weeks instant and clear.",
          "hint2_fr": "Les barres groupées rendent la comparaison côte à côte immédiate et claire.",
          "solution_en": "A multiple-bar graph is built specifically to compare two or more groups side-by-side across shared categories.",
          "solution_fr": "Le diagramme à barres multiples sert précisément à comparer deux ou plusieurs groupes côte à côte selon les mêmes catégories."
        },
        {
          "id": "Q2",
          "expectation": "D1.5",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "Using the multiple-bar graph above, find the MEAN number of energy cells collected by Frost Peak (orange bars: 30, 42, 36) across the 3 weeks.",
          "prompt_fr": "À l’aide du diagramme à barres multiples ci-dessus, calcule la MOYENNE de cellules recueillies par Pic Givré (barres orange : 30, 42, 36) sur les 3 semaines.",
          "answer": "36",
          "accept": [
            "36",
            "36 cells",
            "36 cellules"
          ],
          "hint1_en": "First add the three Frost Peak values: 30 + 42 + 36.",
          "hint1_fr": "Additionne d’abord les trois valeurs de Pic Givré : 30 + 42 + 36.",
          "hint2_en": "Sum = 108. Now divide 108 by 3 weeks (or share 6 from 42 to 30 so all three equal 36!).",
          "hint2_fr": "Somme = 108. Divise 108 par 3 semaines (ou donne 6 de 42 à 30 pour égaliser les trois à 36 !).",
          "solution_en": "(30 + 42 + 36) ÷ 3 = 108 ÷ 3 = 36 energy cells.",
          "solution_fr": "(30 + 42 + 36) ÷ 3 = 108 ÷ 3 = 36 cellules d’énergie."
        },
        {
          "id": "Q3",
          "expectation": "D1.5",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "Five storm beacons recorded daily rainfall (in mm): 14, 18, 10, 14, 24. What is the MEAN rainfall?",
          "prompt_fr": "Cinq balises ont mesuré la pluie quotidienne (en mm) : 14, 18, 10, 14, 24. Quelle est la MOYENNE de pluie ?",
          "answer": "16",
          "accept": [
            "16",
            "16 mm"
          ],
          "hint1_en": "Add all 5 measurements carefully: 14 + 18 + 10 + 14 + 24.",
          "hint1_fr": "Additionne les 5 mesures attentivement : 14 + 18 + 10 + 14 + 24.",
          "hint2_en": "The sum is 80. Divide 80 equally by 5 beacons.",
          "hint2_fr": "La somme vaut 80. Divise 80 également par 5 balises.",
          "solution_en": "14 + 18 + 10 + 14 + 24 = 80, and 80 ÷ 5 = 16 mm.",
          "solution_fr": "14 + 18 + 10 + 14 + 24 = 80, et 80 ÷ 5 = 16 mm."
        },
        {
          "id": "Q4",
          "expectation": "D1.5",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "For the SAME rainfall dataset (14, 18, 10, 14, 24), what is the MEDIAN?",
          "prompt_fr": "Pour le MÊME ensemble de pluie (14, 18, 10, 14, 24), quelle est la MÉDIANE ?",
          "answer": "14",
          "accept": [
            "14",
            "14 mm"
          ],
          "hint1_en": "NEVER find the median before sorting the numbers from least to greatest!",
          "hint1_fr": "Ne cherche JAMAIS la médiane avant d’avoir classé les nombres en ordre croissant !",
          "hint2_en": "Sorted order: 10, 14, 14, 18, 24. Which value is in the middle (3rd position)?",
          "hint2_fr": "Ordre croissant : 10, 14, 14, 18, 24. Quelle valeur se trouve au milieu (3e position) ?",
          "solution_en": "Ordered from least to greatest: 10, 14, 14, 18, 24. The middle value is 14 mm.",
          "solution_fr": "En ordre croissant : 10, 14, 14, 18, 24. La valeur centrale est 14 mm."
        },
        {
          "id": "Q5",
          "expectation": "B2.6",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "A scout team shares 45 sensor chips equally among 4 outposts. Expressing the remainder as a fraction, how many chips does each outpost get?",
          "prompt_fr": "Une équipe partage également 45 puces de capteurs entre 4 avant-postes. En exprimant le reste en fraction, combien de puces reçoit chaque avant-poste ?",
          "choices_en": [
            "11 1/4",
            "11 1/2",
            "10 3/4",
            "12 1/4"
          ],
          "choices_fr": [
            "11 1/4",
            "11 1/2",
            "10 3/4",
            "12 1/4"
          ],
          "answer": "11 1/4",
          "answer_fr": "11 1/4",
          "accept": [
            "11 1/4",
            "11 et 1/4"
          ],
          "hint1_en": "First find 4 × 11 = 44. How many chips remain out of 45?",
          "hint1_fr": "Calcule d’abord 4 × 11 = 44. Combien de puces reste-t-il sur 45 ?",
          "hint2_en": "1 chip left over shared among 4 outposts equals 1/4.",
          "hint2_fr": "1 puce restante partagée entre 4 avant-postes donne 1/4.",
          "solution_en": "45 ÷ 4 = 11 with remainder 1, so each outpost receives 11 1/4 chips.",
          "solution_fr": "45 ÷ 4 = 11 avec reste 1, donc chaque avant-poste reçoit 11 1/4 puces."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "D1.5",
        "workspace_type": "numberline",
        "input_type": "text",
        "prompt_en": "Four sensors report battery scores: 12, 16, 20, 24. Because there is an even number of values, what is the MEDIAN?",
        "prompt_fr": "Quatre capteurs indiquent les scores : 12, 16, 20, 24. Puisqu’il y a un nombre pair de données, quelle est la MÉDIANE ?",
        "answer": "18",
        "accept": [
          "18"
        ],
        "hint1_en": "With 4 sorted numbers, look at the two middle numbers: 16 and 20.",
        "hint1_fr": "Avec 4 nombres ordonnés, regarde les deux nombres du milieu : 16 et 20.",
        "hint2_en": "Find halfway between 16 and 20: (16 + 20) ÷ 2 = ?",
        "hint2_fr": "Trouve le nombre à mi-chemin entre 16 et 20 : (16 + 20) ÷ 2 = ?",
        "solution_en": "The two middle values are 16 and 20, and (16 + 20) ÷ 2 = 36 ÷ 2 = 18.",
        "solution_fr": "Les deux valeurs centrales sont 16 et 20, et (16 + 20) ÷ 2 = 36 ÷ 2 = 18."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M25",
        "expectation": "D1.2, D1.5",
        "workspace_type": "dotgrid",
        "input_type": "text",
        "prompt_en": "A stem-and-leaf plot shows: 1 | 2  5  5  8 and 2 | 0 (Key: 1 | 2 = 12). What is the MODE of this data set?",
        "prompt_fr": "Un diagramme à tige et à feuilles montre : 1 | 2  5  5  8 et 2 | 0 (Légende : 1 | 2 = 12). Quel est le MODE de cet ensemble ?",
        "answer": "15",
        "accept": [
          "15"
        ],
        "hint1_en": "Mode means the value that appears most often.",
        "hint1_fr": "Le mode est la valeur qui revient le plus souvent.",
        "hint2_en": "Look for the repeated leaf on stem 1 and combine it with stem 1.",
        "hint2_fr": "Repère la feuille répétée sur la tige 1 et combine-la avec la tige 1.",
        "solution_en": "The numbers are 12, 15, 15, 18, 20. Since 15 appears twice, the mode is 15.",
        "solution_fr": "Les valeurs sont 12, 15, 15, 18, 20. Comme 15 apparaît deux fois, le mode est 15."
      },
      "challenge": {
        "id": "C1",
        "expectation": "D1.5",
        "workspace_type": "scratchpad",
        "input_type": "text",
        "prompt_en": "STORM BOSS CHALLENGE: Four signal towers averaged a MEAN of 15 signals per hour. A 5th tower joins, raising the new mean for all 5 towers to 16 signals per hour. How many signals did the 5th tower record?",
        "prompt_fr": "DÉFI DU BOSS : Quatre tours ont obtenu une MOYENNE de 15 signaux par heure. Une 5e tour s’ajoute, portant la moyenne des 5 tours à 16 signaux par heure. Combien de signaux la 5e tour a-t-elle captés ?",
        "answer": "20",
        "accept": [
          "20",
          "20 signals",
          "20 signaux"
        ],
        "hint1_en": "Find the total signals for the first 4 towers (4 × 15) and the total needed for all 5 towers (5 × 16).",
        "hint1_fr": "Calcule le total des 4 premières tours (4 × 15) et le total requis pour 5 tours (5 × 16).",
        "hint2_en": "Total of 5 towers = 80; total of 4 towers = 60. Subtract 80 − 60!",
        "hint2_fr": "Total de 5 tours = 80 ; total de 4 tours = 60. Calcule 80 − 60 !",
        "solution_en": "4 × 15 = 60 signals, and 5 × 16 = 80 signals. So the 5th tower recorded 80 − 60 = 20 signals.",
        "solution_fr": "4 × 15 = 60 signaux, et 5 × 16 = 80 signaux. La 5e tour a donc capté 80 − 60 = 20 signaux."
      },
      "guide": {
        "explain_en": "Emphasize both graph construction standards (title, labelled axes, uniform scale starting at 0, clear legend) and conceptual meaning: Mean is 'leveling the bars flat', Median is the sorted middle, and Mode is the most common value.",
        "explain_fr": "Insistez sur les règles d’un bon graphique (titre, étiquettes des axes, échelle uniforme partant de 0, légende claire) et sur le sens des mesures : la moyenne « égalise » les barres, la médiane est le centre ordonné, et le mode est la valeur la plus fréquente.",
        "mistakes": [
          {
            "watch_en": "Finding the median without ordering the numbers first (picking 10 from 14, 18, 10, 14, 24).",
            "watch_fr": "Chercher la médiane sans ordonner les nombres d’abord (choisir 10 dans 14, 18, 10, 14, 24).",
            "fix_en": "Always rewrite the list from least to greatest before crossing off pairs from both ends.",
            "fix_fr": "Réécrivez toujours les valeurs en ordre croissant avant de barrer les extrémités deux à deux."
          },
          {
            "watch_en": "Adding two sets of bars together instead of dividing by how many values are in ONE set.",
            "watch_fr": "Additionner les valeurs des deux séries au lieu de calculer la moyenne d’une seule série.",
            "fix_en": "Use the graph legend to trace one colour at a time when computing a team’s mean.",
            "fix_fr": "Suivez une seule couleur de la légende à la fois pour calculer la moyenne d’une équipe."
          }
        ],
        "pre_hints_en": [
          "To check your mean mentally, see how much taller values donate to shorter values to make all bars level.",
          "Always sort values in ascending order before locating the median."
        ],
        "pre_hints_fr": [
          "Pour vérifier ta moyenne mentalement, vois combien les grandes barres donnent aux petites pour qu’elles soient toutes égales.",
          "Ordonne toujours les données en ordre croissant avant de repérer la médiane."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Energy Cells Collected / Cellules d’énergie recueillies\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Energy Cells Collected / Cellules d’énergie recueillies</text><rect x=\"30\" y=\"34\" width=\"480\" height=\"122\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\"/><line x1=\"86\" y1=\"54\" x2=\"86\" y2=\"134\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><line x1=\"86\" y1=\"134\" x2=\"470\" y2=\"134\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"80\" y=\"137.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#475569\">0</text><text x=\"80\" y=\"97.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#475569\">30</text><text x=\"80\" y=\"57.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#475569\">60</text><rect x=\"122\" y=\"102.0\" width=\"26\" height=\"32.0\" fill=\"#0EA5A4\"/><rect x=\"152\" y=\"94.0\" width=\"26\" height=\"40.0\" fill=\"#F97316\"/><text x=\"135\" y=\"98.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">24</text><text x=\"165\" y=\"90.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">30</text><text x=\"150\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Wk 1 / S1</text><rect x=\"238\" y=\"86.0\" width=\"26\" height=\"48.0\" fill=\"#0EA5A4\"/><rect x=\"268\" y=\"78.0\" width=\"26\" height=\"56.0\" fill=\"#F97316\"/><text x=\"251\" y=\"82.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">36</text><text x=\"281\" y=\"74.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">42</text><text x=\"266\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Wk 2 / S2</text><rect x=\"354\" y=\"94.0\" width=\"26\" height=\"40.0\" fill=\"#0EA5A4\"/><rect x=\"384\" y=\"86.0\" width=\"26\" height=\"48.0\" fill=\"#F97316\"/><text x=\"367\" y=\"90.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">30</text><text x=\"397\" y=\"82.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">36</text><text x=\"382\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Wk 3 / S3</text><rect x=\"330\" y=\"42\" width=\"12\" height=\"12\" fill=\"#0EA5A4\"/><text x=\"347\" y=\"52\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">Coral Bay / Baie Cor.</text><rect x=\"330\" y=\"58\" width=\"12\" height=\"12\" fill=\"#F97316\"/><text x=\"347\" y=\"68\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">Frost Peak / Pic Givré</text></svg>"
    },
    {
      "id": "M27",
      "week": 27,
      "region": "R4",
      "title_en": "Storm Intelligence: Data Arguments & Infographics",
      "title_fr": "Renseignement météo : Infographies et arguments fondés sur les données",
      "badge_code": "D3",
      "badge_en": "Infographic Strategist",
      "badge_fr": "Stratège de l’infographie",
      "expectations_taught": [
        "D1.4",
        "D1.6"
      ],
      "expectations_practised": [
        "D1.1",
        "D1.2",
        "D1.3",
        "D1.5",
        "B2.4",
        "B2.2"
      ],
      "processes": [
        "CM",
        "RP",
        "RR",
        "CN"
      ],
      "learning_skill": "Initiative",
      "drone_link": null,
      "story_en": "Outpost A and Outpost B both claim they produced an average of 32 kWh per day! Storm HQ needs a crystal-clear infographic — combining graphs, summary measures, and convincing data evidence — to prove which outpost delivers steadier power for the Vault shield.",
      "story_fr": "Le Poste A et le Poste B affirment tous deux avoir produit en moyenne 32 kWh par jour ! Le QG a besoin d’une infographie percutante — combinant graphiques, mesures statistiques et preuves chiffrées — pour décider quel poste alimente le plus régulièrement le bouclier du Coffre.",
      "concept_en": "A data infographic blends tables, stem-and-leaf plots, or bar graphs with concise headlines and key numbers to tell a clear story. When analysing data to make convincing arguments (D1.6), compare more than just the mean: check the median, spread, and lowest/highest days to see if one extreme spike pulled a mean upward!",
      "concept_fr": "Une infographie combine des tableaux, des diagrammes à tige et à feuilles ou des diagrammes à barres avec des titres clairs et des chiffres clés pour raconter l’histoire des données. Pour argumenter de façon convaincante (D1.6), ne regarde pas seulement la moyenne : compare aussi la médiane et l’écart entre le minimum et le maximum.",
      "vocab": [
        [
          "infographic",
          "infographie"
        ],
        [
          "data argument",
          "argument fondé sur les données"
        ],
        [
          "spread (consistency)",
          "étendue (régularité)"
        ],
        [
          "misleading scale",
          "échelle trompeuse"
        ]
      ],
      "diagram_spec": {
        "kind": "data_prob",
        "mode": "multi_bar",
        "title": "Outpost Daily Solar Power (kWh) / Énergie solaire (kWh)",
        "cats": [
          [
            "Mon / Lun",
            20,
            32
          ],
          [
            "Tue / Mar",
            48,
            30
          ],
          [
            "Wed / Mer",
            28,
            34
          ]
        ],
        "legend": [
          "Outpost A / Poste A",
          "Outpost B / Poste B"
        ],
        "max_v": 60
      },
      "worked_example": {
        "problem_en": "Compare Outpost A (20, 48, 28 kWh) and Outpost B (32, 30, 34 kWh). Both have mean 32 kWh. How would your Storm Infographic explain the difference?",
        "problem_fr": "Compare le Poste A (20, 48, 28 kWh) et le Poste B (32, 30, 34 kWh). Les deux ont une moyenne de 32 kWh. Comment ton infographie expliquerait-elle la différence ?",
        "steps_en": [
          "Check totals and means: A = 20+48+28 = 96 (mean 32); B = 32+30+34 = 96 (mean 32).",
          "Find medians: A ordered is 20, 28, 48 → median = 28 kWh. B ordered is 30, 32, 34 → median = 32 kWh.",
          "Write the infographic conclusion: Outpost B is steadier (always 30-34 kWh, median 32), whereas A’s single 48 kWh spike hid a low 20 kWh day!"
        ],
        "steps_fr": [
          "Vérifie totaux et moyennes : A = 20+48+28 = 96 (moyenne 32) ; B = 32+30+34 = 96 (moyenne 32).",
          "Calcule les médianes : A en ordre donne 20, 28, 48 → médiane = 28 kWh. B donne 30, 32, 34 → médiane = 32 kWh.",
          "Rédige la conclusion : le Poste B est plus régulier (toujours 30-34 kWh, médiane 32), tandis que le pic à 48 kWh du Poste A cachait un creux à 20 kWh !"
        ],
        "answer_en": "Outpost B is steadier: median 32 kWh vs. Outpost A’s median 28 kWh.",
        "answer_fr": "Le Poste B est plus régulier : médiane de 32 kWh contre 28 kWh pour le Poste A."
      },
      "fact_drop": {
        "focus_en": "Mixed 6, 7, 8, and 9 multiplication & division fact families",
        "focus_fr": "Familles mixtes de faits numériques (6, 7, 8 et 9)",
        "strategy_en": "Pair each division problem with its helper multiplication fact.",
        "strategy_fr": "Associe chaque division à son fait de multiplication complémentaire.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "7 × 9 =",
            "prompt_fr": "7 × 9 =",
            "answer": "63",
            "accept": [
              "63"
            ],
            "hint1_en": "Think 7 × 10 = 70, minus 7.",
            "hint1_fr": "Pense à 7 × 10 = 70, moins 7.",
            "hint2_en": "70 − 7 = ?",
            "hint2_fr": "70 − 7 = ?",
            "solution_en": "7 × 9 = 70 − 7 = 63.",
            "solution_fr": "7 × 9 = 70 − 7 = 63."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "8 × 6 =",
            "prompt_fr": "8 × 6 =",
            "answer": "48",
            "accept": [
              "48"
            ],
            "hint1_en": "Double 4 × 6 = 24.",
            "hint1_fr": "Double 4 × 6 = 24.",
            "hint2_en": "24 + 24 = ?",
            "hint2_fr": "24 + 24 = ?",
            "solution_en": "8 × 6 = 2 × (4 × 6) = 48.",
            "solution_fr": "8 × 6 = 2 × (4 × 6) = 48."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "42 ÷ 7 =",
            "prompt_fr": "42 ÷ 7 =",
            "answer": "6",
            "accept": [
              "6"
            ],
            "hint1_en": "7 × ? = 42.",
            "hint1_fr": "7 × ? = 42.",
            "hint2_en": "7 × 5 = 35, plus one more 7 makes 42.",
            "hint2_fr": "7 × 5 = 35, plus encore 7 donne 42.",
            "solution_en": "7 × 6 = 42, so 42 ÷ 7 = 6.",
            "solution_fr": "7 × 6 = 42, donc 42 ÷ 7 = 6."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "72 ÷ 8 =",
            "prompt_fr": "72 ÷ 8 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "8 × ? = 72.",
            "hint1_fr": "8 × ? = 72.",
            "hint2_en": "8 × 10 = 80, minus 8 gives 72.",
            "hint2_fr": "8 × 10 = 80, moins 8 donne 72.",
            "solution_en": "8 × 9 = 72, so 72 ÷ 8 = 9.",
            "solution_fr": "8 × 9 = 72, donc 72 ÷ 8 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "D1.4",
          "workspace_type": "dotgrid",
          "input_type": "mc",
          "prompt_en": "What makes a data INFOGRAPHIC effective for Storm Command?",
          "prompt_fr": "Qu’est-ce qui rend une INFOGRAPHIE efficace pour le QG de la Tempête ?",
          "choices_en": [
            "Combining accurate labelled visuals (graphs, tables, plots) with key numbers and a clear takeaway story.",
            "Removing axis labels and units so the page looks empty.",
            "Hiding the data table and writing only personal opinions without evidence.",
            "Starting the vertical scale at 19 so small differences look giant."
          ],
          "choices_fr": [
            "Combiner des visuels étiquetés exacts (graphiques, tableaux) avec des chiffres clés et une conclusion claire.",
            "Retirer les étiquettes des axes et les unités pour épurer la page.",
            "Cacher les données et n’écrire que des opinions sans preuve.",
            "Commencer l’échelle verticale à 19 pour exagérer les petits écarts."
          ],
          "answer": "Combining accurate labelled visuals (graphs, tables, plots) with key numbers and a clear takeaway story.",
          "answer_fr": "Combiner des visuels étiquetés exacts (graphiques, tableaux) avec des chiffres clés et une conclusion claire.",
          "accept": [
            "Combining accurate labelled visuals (graphs, tables, plots) with key numbers and a clear takeaway story.",
            "Combiner des visuels étiquetés exacts (graphiques, tableaux) avec des chiffres clés et une conclusion claire."
          ],
          "hint1_en": "Think about what every reader needs to verify and understand a data story.",
          "hint1_fr": "Pense à ce dont tout lecteur a besoin pour vérifier et comprendre l’histoire des données.",
          "hint2_en": "Good infographics unite honest visuals + units + data-backed conclusion.",
          "hint2_fr": "Une bonne infographie réunit des visuels honnêtes + des unités + une conclusion fondée sur les données.",
          "solution_en": "An effective infographic pairs accurate, labelled visuals with summary statistics and a clear story supported by the data.",
          "solution_fr": "Une infographie efficace associe des visuels exacts et étiquetés aux mesures clés et à une conclusion appuyée par les données."
        },
        {
          "id": "Q2",
          "expectation": "D1.6",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "Using the multiple-bar graph above, what is the TOTAL kWh generated by Outpost B (orange bars: 32, 30, 34) over all 3 days?",
          "prompt_fr": "À l’aide du diagramme ci-dessus, quel est le TOTAL de kWh produits par le Poste B (barres orange : 32, 30, 34) sur les 3 jours ?",
          "answer": "96",
          "accept": [
            "96",
            "96 kWh"
          ],
          "hint1_en": "Read the three orange bar heights above Mon, Tue, and Wed.",
          "hint1_fr": "Lis la hauteur des trois barres orange pour Lun, Mar et Mer.",
          "hint2_en": "Add 32 + 30 + 34.",
          "hint2_fr": "Additionne 32 + 30 + 34.",
          "solution_en": "32 + 30 + 34 = 96 kWh.",
          "solution_fr": "32 + 30 + 34 = 96 kWh."
        },
        {
          "id": "Q3",
          "expectation": "D1.6",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "Both Outpost A (20, 48, 28) and Outpost B (32, 30, 34) have a mean of 32 kWh. Which outpost is MORE RELIABLE for steady daily power, and why?",
          "prompt_fr": "Le Poste A (20, 48, 28) et le Poste B (32, 30, 34) ont tous deux une moyenne de 32 kWh. Quel poste est le PLUS FIABLE au quotidien, et pourquoi ?",
          "choices_en": [
            "Outpost B, because its values stay tightly grouped (30-34 kWh, median 32) while Outpost A dropped to 20 kWh.",
            "Outpost A, because 48 is the single tallest bar.",
            "Outpost A, because its median is higher than Outpost B’s median.",
            "Neither can be compared because both means equal 32."
          ],
          "choices_fr": [
            "Le Poste B, car ses valeurs restent groupées (30-34 kWh, médiane 32) tandis que le Poste A est tombé à 20 kWh.",
            "Le Poste A, car 48 est la plus haute barre.",
            "Le Poste A, car sa médiane est plus élevée que celle du Poste B.",
            "On ne peut pas les comparer puisque les deux moyennes valent 32."
          ],
          "answer": "Outpost B, because its values stay tightly grouped (30-34 kWh, median 32) while Outpost A dropped to 20 kWh.",
          "answer_fr": "Le Poste B, car ses valeurs restent groupées (30-34 kWh, médiane 32) tandis que le Poste A est tombé à 20 kWh.",
          "accept": [
            "Outpost B, because its values stay tightly grouped (30-34 kWh, median 32) while Outpost A dropped to 20 kWh.",
            "Le Poste B, car ses valeurs restent groupées (30-34 kWh, médiane 32) tandis que le Poste A est tombé à 20 kWh."
          ],
          "hint1_en": "Look beyond the mean: compare the median and how wide the daily swings are.",
          "hint1_fr": "Regarde au-delà de la moyenne : compare la médiane et l’amplitude des écarts quotidiens.",
          "hint2_en": "Outpost A swings from 20 to 48 (median 28), while Outpost B stays steady between 30 and 34 (median 32).",
          "hint2_fr": "Le Poste A varie de 20 à 48 (médiane 28), alors que le Poste B reste stable entre 30 et 34 (médiane 32).",
          "solution_en": "Outpost B is much steadier (spread of only 4 kWh and median 32 kWh vs. Outpost A’s spread of 28 kWh and median 28 kWh).",
          "solution_fr": "Le Poste B est beaucoup plus stable (étendue de seulement 4 kWh et médiane de 32 kWh, contre une étendue de 28 kWh et une médiane de 28 kWh pour le Poste A)."
        },
        {
          "id": "Q4",
          "expectation": "D1.1, D1.2, D1.3, D1.5",
          "workspace_type": "dotgrid",
          "input_type": "mc",
          "prompt_en": "An infographic displays a stem-and-leaf plot of team scores (2 | 4 6 8, 3 | 0 2; Key: 2 | 4 = 24) and lists each team’s uniform colour (Teal, Coral). Which statement is completely accurate?",
          "prompt_fr": "Une infographie affiche un diagramme à tige et à feuilles des scores (2 | 4 6 8, 3 | 0 2 ; Légende : 2 | 4 = 24) et la couleur d’uniforme (Turquoise, Corail). Quel énoncé est exact ?",
          "choices_en": [
            "Uniform colour is qualitative, and the median score of the 5 values is 28 (quantitative).",
            "Uniform colour is quantitative, and the median score is 26.",
            "Both uniform colour and scores are qualitative data.",
            "The median score is 30 and there are 4 scores total."
          ],
          "choices_fr": [
            "La couleur d’uniforme est qualitative, et le score médian des 5 valeurs est 28 (quantitatif).",
            "La couleur d’uniforme est quantitative, et le score médian est 26.",
            "La couleur et les scores sont tous deux des données qualitatives.",
            "Le score médian est 30 et il y a 4 scores en tout."
          ],
          "answer": "Uniform colour is qualitative, and the median score of the 5 values is 28 (quantitative).",
          "answer_fr": "La couleur d’uniforme est qualitative, et le score médian des 5 valeurs est 28 (quantitatif).",
          "accept": [
            "Uniform colour is qualitative, and the median score of the 5 values is 28 (quantitative).",
            "La couleur d’uniforme est qualitative, et le score médian des 5 valeurs est 28 (quantitatif)."
          ],
          "hint1_en": "List the 5 scores from the stem-and-leaf plot: 24, 26, 28, 30, 32.",
          "hint1_fr": "Écris les 5 scores du diagramme : 24, 26, 28, 30, 32.",
          "hint2_en": "The middle (3rd) score of 24, 26, 28, 30, 32 is 28; colour is a word category.",
          "hint2_fr": "Le score du milieu (3e position) parmi 24, 26, 28, 30, 32 est 28 ; la couleur est une catégorie en mots.",
          "solution_en": "Uniform colour is qualitative; the 5 ordered scores are 24, 26, 28, 30, 32, whose quantitative median is 28.",
          "solution_fr": "La couleur est qualitative ; les 5 scores ordonnés sont 24, 26, 28, 30, 32, dont la médiane quantitative est 28."
        },
        {
          "id": "Q5",
          "expectation": "B2.4",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "In watt-hours, Outpost A generated 2 450 Wh on Monday and 3 680 Wh on Tuesday, while Outpost B generated 6 500 Wh total over those two days. How many MORE Wh did Outpost B generate than Outpost A?",
          "prompt_fr": "En wattheures, le Poste A a produit 2 450 Wh lundi et 3 680 Wh mardi, tandis que le Poste B a produit 6 500 Wh au total sur ces deux jours. Combien de Wh DE PLUS le Poste B a-t-il produits ?",
          "answer": "370",
          "accept": [
            "370",
            "370 Wh"
          ],
          "hint1_en": "First add Outpost A’s two-day total: 2 450 + 3 680.",
          "hint1_fr": "Additionne d’abord le total des deux jours du Poste A : 2 450 + 3 680.",
          "hint2_en": "2 450 + 3 680 = 6 130. Now subtract 6 500 − 6 130.",
          "hint2_fr": "2 450 + 3 680 = 6 130. Calcule ensuite 6 500 − 6 130.",
          "solution_en": "Outpost A total = 2 450 + 3 680 = 6 130 Wh. Difference = 6 500 − 6 130 = 370 Wh.",
          "solution_fr": "Total du Poste A = 2 450 + 3 680 = 6 130 Wh. Différence = 6 500 − 6 130 = 370 Wh."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "D1.6",
        "workspace_type": "dotgrid",
        "input_type": "mc",
        "prompt_en": "Why should a bar graph’s vertical scale ALWAYS start at 0 with equal intervals (e.g., 0, 10, 20, 30)?",
        "prompt_fr": "Pourquoi l’échelle verticale d’un diagramme à barres doit-elle TOUJOURS commencer à 0 avec des intervalles égaux (ex. 0, 10, 20, 30) ?",
        "choices_en": [
          "Starting above 0 exaggerates small differences and can mislead readers.",
          "Starting at 0 makes the bars impossible to colour.",
          "Unequal intervals make the mean become larger than the maximum.",
          "Starting above 0 is required for qualitative bar labels."
        ],
        "choices_fr": [
          "Commencer au-dessus de 0 exagère de petits écarts et peut tromper les lecteurs.",
          "Commencer à 0 empêche de colorier les barres.",
          "Des intervalles inégaux rendent la moyenne plus grande que le maximum.",
          "Commencer au-dessus de 0 est obligatoire pour les étiquettes qualitatives."
        ],
        "answer": "Starting above 0 exaggerates small differences and can mislead readers.",
        "answer_fr": "Commencer au-dessus de 0 exagère de petits écarts et peut tromper les lecteurs.",
        "accept": [
          "Starting above 0 exaggerates small differences and can mislead readers.",
          "Commencer au-dessus de 0 exagère de petits écarts et peut tromper les lecteurs."
        ],
        "hint1_en": "Think about what happens to a bar of 30 vs 32 if the bottom of the graph starts at 29!",
        "hint1_fr": "Pense à une barre de 30 face à une barre de 32 si le bas du graphique commence à 29 !",
        "hint2_en": "32 looks three times taller than 30 even though they are nearly equal!",
        "hint2_fr": "32 paraît trois fois plus grand que 30 alors qu’ils sont presque égaux !",
        "solution_en": "Starting at 0 with equal intervals keeps bar heights proportional to the true numbers so readers are not misled.",
        "solution_fr": "Partir de 0 avec des intervalles égaux garde les hauteurs proportionnelles aux vraies valeurs afin de ne pas tromper le lecteur."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M26",
        "expectation": "D1.4",
        "workspace_type": "dotgrid",
        "input_type": "mc",
        "prompt_en": "Which set of three elements MUST appear in a trustworthy Storm Rainfall Infographic?",
        "prompt_fr": "Quel trio d’éléments DOIT figurer dans une infographie fiable sur les pluies ?",
        "choices_en": [
          "Descriptive title with units, accurately scaled graph or table, and a data-backed takeaway.",
          "Decorations only, missing numbers, and a random prediction.",
          "Unlabelled bars, truncated 0-free axis, and no legend.",
          "Qualitative names only without any counts or measurements."
        ],
        "choices_fr": [
          "Titre clair avec unités, graphique ou tableau bien gradué, et conclusion appuyée par les données.",
          "Décorations seulement, nombres manquants et prédiction au hasard.",
          "Barres sans étiquettes, axe coupé sans 0 et aucune légende.",
          "Noms qualitatifs seulement sans aucun dénombrement ni mesure."
        ],
        "answer": "Descriptive title with units, accurately scaled graph or table, and a data-backed takeaway.",
        "answer_fr": "Titre clair avec unités, graphique ou tableau bien gradué, et conclusion appuyée par les données.",
        "accept": [
          "Descriptive title with units, accurately scaled graph or table, and a data-backed takeaway.",
          "Titre clair avec unités, graphique ou tableau bien gradué, et conclusion appuyée par les données."
        ],
        "hint1_en": "An infographic needs clear labels, honest visuals, and a supported message.",
        "hint1_fr": "Une infographie exige des étiquettes claires, des visuels honnêtes et un message justifié.",
        "hint2_en": "Pick the option containing units, accurate scale, and data evidence.",
        "hint2_fr": "Choisis l’option contenant unités, échelle exacte et preuve chiffrée.",
        "solution_en": "A trustworthy infographic includes a clear title with units, an accurately scaled graph/table, and a conclusion backed by the data.",
        "solution_fr": "Une infographie fiable comprend un titre avec unités, un graphique/tableau bien gradué et une conclusion appuyée par les données."
      },
      "challenge": {
        "id": "C1",
        "expectation": "D1.5, D1.6",
        "workspace_type": "scratchpad",
        "input_type": "text",
        "prompt_en": "STORM BOSS CHALLENGE: Outpost C recorded 25, 29, 31, 35, and 35 kWh over 5 days. If Day 6 generates 37 kWh, what is the new MEAN for all 6 days?",
        "prompt_fr": "DÉFI DU BOSS : Le Poste C a produit 25, 29, 31, 35 et 35 kWh pendant 5 jours. Si le 6e jour produit 37 kWh, quelle est la nouvelle MOYENNE des 6 jours ?",
        "answer": "32",
        "accept": [
          "32",
          "32 kWh"
        ],
        "hint1_en": "Add all 6 daily readings together: 25 + 29 + 31 + 35 + 35 + 37.",
        "hint1_fr": "Additionne les 6 relevés quotidiens : 25 + 29 + 31 + 35 + 35 + 37.",
        "hint2_en": "Notice 29 + 31 = 60, 25 + 35 = 60, and 35 + 37 = 72! Sum = 192. Divide 192 ÷ 6.",
        "hint2_fr": "Astuce : 29 + 31 = 60, 25 + 35 = 60 et 35 + 37 = 72 ! Somme = 192. Calcule 192 ÷ 6.",
        "solution_en": "Sum = 25 + 29 + 31 + 35 + 35 + 37 = 192 kWh. Mean = 192 ÷ 6 = 32 kWh.",
        "solution_fr": "Somme = 25 + 29 + 31 + 35 + 35 + 37 = 192 kWh. Moyenne = 192 ÷ 6 = 32 kWh."
      },
      "guide": {
        "explain_en": "Encourage students to act like data journalists: never stop at computing one number. Compare two data sets using mean, median, spread, and visual clarity so every recommendation in an infographic is backed by concrete evidence.",
        "explain_fr": "Encouragez les élèves à réfléchir comme des journalistes des données : ne vous arrêtez pas à un seul calcul. Comparez deux ensembles à l’aide de la moyenne, de la médiane et de l’étendue afin que chaque recommandation soit justifiée.",
        "mistakes": [
          {
            "watch_en": "Concluding that two teams performed identically just because they have the same mean.",
            "watch_fr": "Conclure que deux équipes ont eu un rendement identique simplement parce que leurs moyennes sont égales.",
            "fix_en": "Always check the median and the lowest/highest values to see how consistent each team was.",
            "fix_fr": "Vérifiez toujours la médiane ainsi que les valeurs minimale et maximale pour évaluer la régularité."
          },
          {
            "watch_en": "Making infographic headlines that contradict the actual bars or numbers.",
            "watch_fr": "Rédiger un titre d’infographie qui contredit les vraies barres ou les nombres.",
            "fix_en": "Have learners cite at least two specific numbers from their chart inside every conclusion sentence.",
            "fix_fr": "Demandez aux élèves de citer au moins deux nombres précis tirés du graphique dans leur conclusion."
          }
        ],
        "pre_hints_en": [
          "Use friendly number pairs (like 29 + 31 = 60) when summing data for a mean.",
          "Ask: Did one huge spike or dip pull the mean away from the median?"
        ],
        "pre_hints_fr": [
          "Regroupe les nombres compatibles (comme 29 + 31 = 60) pour additionner plus facilement.",
          "Demande-toi : un gros pic ou un creux a-t-il éloigné la moyenne de la médiane ?"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Outpost Daily Solar Power (kWh) / Énergie solaire (kWh)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Outpost Daily Solar Power (kWh) / Énergie solaire (kWh)</text><rect x=\"30\" y=\"34\" width=\"480\" height=\"122\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\"/><line x1=\"86\" y1=\"54\" x2=\"86\" y2=\"134\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><line x1=\"86\" y1=\"134\" x2=\"470\" y2=\"134\" stroke=\"#0D2238\" stroke-width=\"1.6\"/><text x=\"80\" y=\"137.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#475569\">0</text><text x=\"80\" y=\"97.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#475569\">30</text><text x=\"80\" y=\"57.0\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#475569\">60</text><rect x=\"122\" y=\"107.3\" width=\"26\" height=\"26.7\" fill=\"#0EA5A4\"/><rect x=\"152\" y=\"91.3\" width=\"26\" height=\"42.7\" fill=\"#F97316\"/><text x=\"135\" y=\"103.3\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">20</text><text x=\"165\" y=\"87.3\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">32</text><text x=\"150\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Mon / Lun</text><rect x=\"238\" y=\"70.0\" width=\"26\" height=\"64.0\" fill=\"#0EA5A4\"/><rect x=\"268\" y=\"94.0\" width=\"26\" height=\"40.0\" fill=\"#F97316\"/><text x=\"251\" y=\"66.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">48</text><text x=\"281\" y=\"90.0\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">30</text><text x=\"266\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Tue / Mar</text><rect x=\"354\" y=\"96.7\" width=\"26\" height=\"37.3\" fill=\"#0EA5A4\"/><rect x=\"384\" y=\"88.7\" width=\"26\" height=\"45.3\" fill=\"#F97316\"/><text x=\"367\" y=\"92.7\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">28</text><text x=\"397\" y=\"84.7\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0D2238\">34</text><text x=\"382\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Wed / Mer</text><rect x=\"330\" y=\"42\" width=\"12\" height=\"12\" fill=\"#0EA5A4\"/><text x=\"347\" y=\"52\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">Outpost A / Poste A</text><rect x=\"330\" y=\"58\" width=\"12\" height=\"12\" fill=\"#F97316\"/><text x=\"347\" y=\"68\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0D2238\">Outpost B / Poste B</text></svg>"
    },
    {
      "id": "M28",
      "week": 28,
      "region": "R4",
      "title_en": "Lightning Odds: The Probability Line & Population Predictions",
      "title_fr": "Probabilités d’éclair : Droite de probabilité et prédictions sur des populations",
      "badge_code": "P%",
      "badge_en": "Probability Predictor",
      "badge_fr": "Prédicteur de probabilités",
      "expectations_taught": [
        "D2.1",
        "D2.2"
      ],
      "expectations_practised": [
        "D1.5",
        "B1.9",
        "B2.2"
      ],
      "processes": [
        "RR",
        "RP",
        "CN",
        "CM"
      ],
      "learning_skill": "Collaboration",
      "drone_link": null,
      "story_en": "Lightning surges near the Storm-Core Vault follow chance patterns! Meteorologist Maya sets up a probability line from 0 to 1 and asks your squad to compare predictions across different groups of island scouts (populations) to see when means and modes stay similar—or shift!",
      "story_fr": "Les éclairs près du Cœur de la Tempête suivent des lois du hasard ! La météorologue Maya trace une droite de probabilité de 0 à 1 et demande à ton escouade de comparer des prédictions d’une population à l’autre pour voir quand la moyenne et le mode restent semblables ou changent.",
      "concept_en": "A probability line goes from 0 (Impossible) through 0.25 (Unlikely), 0.5 or 1/2 (Equally likely), 0.75 (Likely), up to 1 (Certain). When comparing populations (D2.2), two similar populations—like two Grade 4 classes—usually have similar means and modes, whereas different populations—like Grade 4 vs. Grade 8 students—often show shifted means and modes.",
      "concept_fr": "Une droite de probabilité va de 0 (impossible) à 1 (certain), en passant par 0,25 (peu probable), 0,5 ou 1/2 (équiprobable) et 0,75 (probable). Pour des populations semblables — comme deux classes de 4e année —, la moyenne et le mode restent souvent proches, alors qu’entre deux populations différentes (4e année contre 8e année), ces mesures changent.",
      "vocab": [
        [
          "probability line",
          "droite de probabilité"
        ],
        [
          "equally likely",
          "équiprobable"
        ],
        [
          "unlikely / likely",
          "peu probable / probable"
        ],
        [
          "population",
          "population"
        ]
      ],
      "diagram_spec": {
        "kind": "data_prob",
        "mode": "prob_line",
        "title": "Probability Line / Droite de probabilité (0 → 1)",
        "footer": "0 = Impossible | 0.25 = Unlikely | 0.5 = Equally likely | 0.75 = Likely | 1 = Certain"
      },
      "worked_example": {
        "problem_en": "A signal pouch holds 3 teal chips, 2 gold chips, and 5 coral chips (10 chips total). Place drawing a coral chip and drawing a gold chip on the probability line.",
        "problem_fr": "Un sac contient 3 jetons turquoise, 2 jetons or et 5 jetons corail (10 jetons en tout). Situe sur la droite de probabilité le tirage d’un jeton corail et celui d’un jeton or.",
        "steps_en": [
          "Coral chips: 5 out of 10 = 5/10 = 1/2 = 0.5. Because half the chips are coral, it is EQUALLY LIKELY.",
          "Gold chips: 2 out of 10 = 2/10 = 0.2. Because 0.2 is between 0 and 0.5, it is UNLIKELY.",
          "Compare: 0.2 < 0.5, so drawing coral is more likely than drawing gold, though neither is certain (1.0)."
        ],
        "steps_fr": [
          "Jetons corail : 5 sur 10 = 5/10 = 1/2 = 0,5. Comme la moitié des jetons est corail, c’est ÉQUIPROBABLE.",
          "Jetons or : 2 sur 10 = 2/10 = 0,2. Comme 0,2 est entre 0 et 0,5, c’est PEU PROBABLE.",
          "Compare : 0,2 < 0,5 ; il est plus probable de tirer corail qu’or, mais aucun n’est certain (1,0)."
        ],
        "answer_en": "Coral = 0.5 (Equally likely); Gold = 0.2 (Unlikely)",
        "answer_fr": "Corail = 0,5 (Équiprobable) ; Or = 0,2 (Peu probable)"
      },
      "fact_drop": {
        "focus_en": "Mixed 1×1 to 10×10 multiplication & division mastery",
        "focus_fr": "Maîtrise mixte des faits de 1×1 à 10×10",
        "strategy_en": "Use square facts (9×9, 8×8) and decade anchors (10×9) for instant checks.",
        "strategy_fr": "Appuie-toi sur les carrés (9×9, 8×8) et la table de 10 pour vérifier rapidement.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "9 × 9 =",
            "prompt_fr": "9 × 9 =",
            "answer": "81",
            "accept": [
              "81"
            ],
            "hint1_en": "Think 9 × 10 = 90, minus 9.",
            "hint1_fr": "Pense à 9 × 10 = 90, moins 9.",
            "hint2_en": "90 − 9 = ?",
            "hint2_fr": "90 − 9 = ?",
            "solution_en": "9 × 9 = 90 − 9 = 81.",
            "solution_fr": "9 × 9 = 90 − 9 = 81."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "7 × 8 =",
            "prompt_fr": "7 × 8 =",
            "answer": "56",
            "accept": [
              "56"
            ],
            "hint1_en": "5, 6, 7, 8 → 56 = 7 × 8!",
            "hint1_fr": "5, 6, 7, 8 → 56 = 7 × 8 !",
            "hint2_en": "Or use 7 × 4 = 28, doubled!",
            "hint2_fr": "Ou double 7 × 4 = 28 !",
            "solution_en": "7 × 8 = 56.",
            "solution_fr": "7 × 8 = 56."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "64 ÷ 8 =",
            "prompt_fr": "64 ÷ 8 =",
            "answer": "8",
            "accept": [
              "8"
            ],
            "hint1_en": "Which number squared (multiplied by itself) equals 64?",
            "hint1_fr": "Quel nombre multiplié par lui-même donne 64 ?",
            "hint2_en": "8 × 8 = 64.",
            "hint2_fr": "8 × 8 = 64.",
            "solution_en": "8 × 8 = 64, so 64 ÷ 8 = 8.",
            "solution_fr": "8 × 8 = 64, donc 64 ÷ 8 = 8."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "90 ÷ 9 =",
            "prompt_fr": "90 ÷ 9 =",
            "answer": "10",
            "accept": [
              "10"
            ],
            "hint1_en": "9 × ? = 90.",
            "hint1_fr": "9 × ? = 90.",
            "hint2_en": "Multiplying by 10 appends a zero.",
            "hint2_fr": "Multiplier par 10 ajoute un zéro.",
            "solution_en": "9 × 10 = 90, so 90 ÷ 9 = 10.",
            "solution_fr": "9 × 10 = 90, donc 90 ÷ 9 = 10."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "D2.1",
          "workspace_type": "numberline",
          "input_type": "mc",
          "prompt_en": "A Storm Crate holds 8 teal beacon chips and 2 coral beacon chips (10 chips total). Which word describes drawing a CORAL chip?",
          "prompt_fr": "Une caisse contient 8 jetons turquoise et 2 jetons corail (10 jetons en tout). Quel mot décrit le tirage d’un jeton CORAIL ?",
          "choices_en": [
            "Impossible",
            "Unlikely",
            "Equally likely",
            "Certain"
          ],
          "choices_fr": [
            "Impossible",
            "Peu probable",
            "Équiprobable",
            "Certain"
          ],
          "answer": "Unlikely",
          "answer_fr": "Peu probable",
          "accept": [
            "Unlikely",
            "Peu probable"
          ],
          "hint1_en": "Only 2 out of 10 chips are coral—less than half, yet greater than 0.",
          "hint1_fr": "Seulement 2 jetons sur 10 sont corail : moins de la moitié, mais plus que 0.",
          "hint2_en": "2/10 = 0.2, which sits between Impossible (0) and Equally likely (0.5).",
          "hint2_fr": "2/10 = 0,2, situé entre Impossible (0) et Équiprobable (0,5).",
          "solution_en": "With 2 out of 10 chips (0.2), drawing coral is possible but less than half, so it is Unlikely.",
          "solution_fr": "Avec 2 jetons sur 10 (0,2), le tirage est possible mais inférieur à la moitié : il est donc peu probable."
        },
        {
          "id": "Q2",
          "expectation": "D2.1",
          "workspace_type": "numberline",
          "input_type": "mc",
          "prompt_en": "A fair 6-sided number cube (1, 2, 3, 4, 5, 6) is rolled once. How likely is rolling an EVEN number (2, 4, or 6)?",
          "prompt_fr": "On lance une fois un dé équilibré à 6 faces (1, 2, 3, 4, 5, 6). Quelle est la probabilité d’obtenir un nombre PAIR (2, 4 ou 6) ?",
          "choices_en": [
            "Impossible",
            "Unlikely",
            "Equally likely",
            "Likely"
          ],
          "choices_fr": [
            "Impossible",
            "Peu probable",
            "Équiprobable",
            "Probable"
          ],
          "answer": "Equally likely",
          "answer_fr": "Équiprobable",
          "accept": [
            "Equally likely",
            "Équiprobable"
          ],
          "hint1_en": "Count how many faces are even (2, 4, 6) vs. how many are odd (1, 3, 5).",
          "hint1_fr": "Compte combien de faces sont paires (2, 4, 6) par rapport aux faces impaires (1, 3, 5).",
          "hint2_en": "3 out of 6 faces = 3/6 = 1/2 = 0.5.",
          "hint2_fr": "3 faces sur 6 = 3/6 = 1/2 = 0,5.",
          "solution_en": "3 even faces and 3 odd faces give 3/6 = 1/2 (0.5), which sits right at Equally likely.",
          "solution_fr": "3 faces paires et 3 faces impaires donnent 3/6 = 1/2 (0,5), soit exactement équiprobable."
        },
        {
          "id": "Q3",
          "expectation": "D2.1, B1.9",
          "workspace_type": "numberline",
          "input_type": "text",
          "prompt_en": "A weather spinner has 10 equal sections: 7 are green and 3 are amber. Write the probability of landing on GREEN as a decimal.",
          "prompt_fr": "Une roulette météo comporte 10 secteurs égaux : 7 sont verts et 3 sont ambre. Écris la probabilité de tomber sur VERT en nombre décimal.",
          "answer": "0.7",
          "answer_fr": "0,7",
          "accept": [
            "0.7",
            "0,7",
            "7/10"
          ],
          "hint1_en": "7 out of 10 equal parts is the fraction 7/10.",
          "hint1_fr": "7 parts égales sur 10 correspond à la fraction 7/10.",
          "hint2_en": "Seven tenths in decimal notation has 0 ones and 7 tenths.",
          "hint2_fr": "Sept dixièmes en écriture décimale comporte 0 unité et 7 dixièmes.",
          "solution_en": "7/10 = 0.7 (0,7 in French), which lies in the Likely section of the probability line.",
          "solution_fr": "7/10 = 0,7 (0.7 en anglais), ce qui se situe dans la zone probable de la droite de probabilité."
        },
        {
          "id": "Q4",
          "expectation": "D2.2, D1.5",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "Grade 4 scouts have a mean height of 140 cm and mode shoe size 4. If you survey GRADE 8 students instead, how will mean and mode likely change?",
          "prompt_fr": "En 4e année, la taille moyenne est 140 cm et la pointure modale est 4. Chez des élèves de 8e année, que prédis-tu ?",
          "choices_en": [
            "Both mean and mode increase (older population).",
            "Both stay identical.",
            "Mean height drops below 100 cm.",
            "Mode shoe size becomes 0."
          ],
          "choices_fr": [
            "Moyenne et mode augmentent (population plus âgée).",
            "Les deux restent identiques.",
            "La taille moyenne passe sous 100 cm.",
            "La pointure modale devient 0."
          ],
          "answer": "Both mean and mode increase (older population).",
          "answer_fr": "Moyenne et mode augmentent (population plus âgée).",
          "accept": [
            "Both mean and mode increase (older population).",
            "Moyenne et mode augmentent (population plus âgée)."
          ],
          "hint1_en": "Are Grade 4 students and Grade 8 students from the same age population?",
          "hint1_fr": "Les élèves de 4e année et de 8e année appartiennent-ils au même groupe d’âge ?",
          "hint2_en": "Older students are taller and have larger feet, shifting both mean and mode upward.",
          "hint2_fr": "Les élèves plus âgés sont plus grands et chaussent plus grand, ce qui fait monter la moyenne et le mode.",
          "solution_en": "Because Grade 8 students are an older, taller population, both the mean height and mode shoe size will likely increase.",
          "solution_fr": "Comme les élèves de 8e année sont plus âgés et plus grands, la taille moyenne et la pointure modale augmenteront probablement."
        },
        {
          "id": "Q5",
          "expectation": "D2.2, D1.5",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "Class 4A scores a mean of 8 and mode of 9 on a 10-point quiz. What do you predict for Class 4B (same grade and school)?",
          "prompt_fr": "La classe 4A obtient une moyenne de 8 et un mode de 9 sur 10. Que prédis-tu pour la classe 4B (même niveau et école) ?",
          "choices_en": [
            "Mean and mode stay fairly close (similar population).",
            "Mean must be 0.",
            "Mode must be 20 out of 10.",
            "Class 4B cannot have a mode."
          ],
          "choices_fr": [
            "Moyenne et mode restent proches (population semblable).",
            "La moyenne vaut forcément 0.",
            "Le mode vaut 20 sur 10.",
            "La classe 4B n’a aucun mode."
          ],
          "answer": "Mean and mode stay fairly close (similar population).",
          "answer_fr": "Moyenne et mode restent proches (population semblable).",
          "accept": [
            "Mean and mode stay fairly close (similar population).",
            "Moyenne et mode restent proches (population semblable)."
          ],
          "hint1_en": "Compare the two populations: Class 4A and Class 4B are both Grade 4 students at the same school.",
          "hint1_fr": "Compare les deux populations : la 4A et la 4B sont toutes deux des classes de 4e année de la même école.",
          "hint2_en": "Similar populations usually produce similar means and modes, with small natural variations.",
          "hint2_fr": "Des populations semblables donnent généralement des moyennes et des modes proches, à de légères variations près.",
          "solution_en": "Since Class 4A and Class 4B come from a similar Grade 4 population, Class 4B’s mean and mode are likely to be close to 8 and 9.",
          "solution_fr": "Comme les classes 4A et 4B viennent d’une population semblable de 4e année, la moyenne et le mode de la 4B devraient être proches de 8 et 9."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "D2.1",
        "workspace_type": "numberline",
        "input_type": "mc",
        "prompt_en": "A sealed pouch contains ONLY 6 blue chips and NO red chips. Where does pulling a RED chip sit on the probability line?",
        "prompt_fr": "Un sac fermé contient UNIQUEMENT 6 jetons bleus et AUCUN jeton rouge. Où se situe le tirage d’un jeton ROUGE sur la droite de probabilité ?",
        "choices_en": [
          "Impossible",
          "Unlikely",
          "Equally likely",
          "Certain"
        ],
        "choices_fr": [
          "Impossible",
          "Peu probable",
          "Équiprobable",
          "Certain"
        ],
        "answer": "Impossible",
        "answer_fr": "Impossible",
        "accept": [
          "Impossible"
        ],
        "hint1_en": "How many red chips are inside the pouch?",
        "hint1_fr": "Combien y a-t-il de jetons rouges dans le sac ?",
        "hint2_en": "0 out of 6 = 0 on the probability line.",
        "hint2_fr": "0 sur 6 = 0 sur la droite de probabilité.",
        "solution_en": "Because there are 0 red chips, drawing red has probability 0 (Impossible).",
        "solution_fr": "Puisqu’il n’y a aucun jeton rouge (0 sur 6), l’événement a une probabilité de 0 (impossible)."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M21",
        "expectation": "B1.9, D2.1",
        "workspace_type": "numberline",
        "input_type": "mc",
        "prompt_en": "Which fraction and decimal BOTH sit at Equally likely in the exact middle of the probability line?",
        "prompt_fr": "Quelle fraction et quel nombre décimal se trouvent TOUS DEUX à Équiprobable, exactement au milieu de la droite de probabilité ?",
        "choices_en": [
          "1/2 and 0.5",
          "1/4 and 0.4",
          "3/4 and 0.75",
          "1/10 and 1.0"
        ],
        "choices_fr": [
          "1/2 et 0,5",
          "1/4 et 0,4",
          "3/4 et 0,75",
          "1/10 et 1,0"
        ],
        "answer": "1/2 and 0.5",
        "answer_fr": "1/2 et 0,5",
        "accept": [
          "1/2 and 0.5",
          "1/2 et 0,5"
        ],
        "hint1_en": "Equally likely means halfway between 0 and 1.",
        "hint1_fr": "Équiprobable signifie à mi-chemin entre 0 et 1.",
        "hint2_en": "Half of 1 is 1/2, which equals 5/10 = 0.5.",
        "hint2_fr": "La moitié de 1 vaut 1/2, ce qui équivaut à 5/10 = 0,5.",
        "solution_en": "1/2 equals 5/10 = 0.5 (0,5), both sitting right at Equally likely.",
        "solution_fr": "1/2 équivaut à 5/10 = 0,5, les deux étant situés exactement à Équiprobable."
      },
      "challenge": {
        "id": "C1",
        "expectation": "D2.1, D2.2",
        "workspace_type": "scratchpad",
        "input_type": "text",
        "prompt_en": "STORM BOSS CHALLENGE: A crate starts with 10 chips: 3 teal, 5 gold, and 2 coral. How many MORE teal chips must you add to the crate so that drawing a teal chip becomes EQUALLY LIKELY (1/2)?",
        "prompt_fr": "DÉFI DU BOSS : Une caisse contient 10 jetons : 3 turquoise, 5 or et 2 corail. Combien de jetons turquoise DE PLUS dois-tu ajouter pour que tirer un jeton turquoise devienne ÉQUIPROBABLE (1/2) ?",
        "answer": "4",
        "accept": [
          "4",
          "4 chips",
          "4 jetons"
        ],
        "hint1_en": "For drawing teal to be 1/2 (equally likely), the number of teal chips must equal the number of non-teal chips!",
        "hint1_fr": "Pour que la probabilité de tirer turquoise soit 1/2, il faut autant de jetons turquoise que de jetons des autres couleurs !",
        "hint2_en": "There are 5 + 2 = 7 non-teal chips. Right now there are 3 teal chips. How many more to reach 7?",
        "hint2_fr": "Il y a 5 + 2 = 7 jetons non turquoise. Il y a présentement 3 jetons turquoise. Combien en faut-il encore pour atteindre 7 ?",
        "solution_en": "There are 5 + 2 = 7 non-teal chips. Adding 4 teal chips gives 3 + 4 = 7 teal chips out of 14 total, so 7/14 = 1/2 (equally likely)!",
        "solution_fr": "Il y a 5 + 2 = 7 autres jetons. En ajoutant 4 jetons turquoise, on obtient 3 + 4 = 7 jetons turquoise sur 14 au total, soit 7/14 = 1/2 (équiprobable) !"
      },
      "guide": {
        "explain_en": "Connect fractions and decimal tenths (B1.9) directly to the 0–1 probability line so students see why 5/10 = 1/2 = 0.5 is Equally likely. Then run a quick class comparison (e.g., shoe sizes or favourite snacks in Grade 4 vs. Kindergarten or Grade 8) to make population predictions concrete.",
        "explain_fr": "Reliez directement les fractions et les dixièmes décimaux (B1.9) à la droite de probabilité de 0 à 1 pour montrer pourquoi 5/10 = 1/2 = 0,5 est équiprobable. Comparez ensuite deux populations concrètes (ex. pointures en 4e année contre maternelle ou 8e année).",
        "mistakes": [
          {
            "watch_en": "Saying an event with 4 out of 10 chances is 'equally likely' just because it could happen or not happen.",
            "watch_fr": "Dire qu’un événement ayant 4 chances sur 10 est « équiprobable » simplement parce qu’il peut se produire ou non.",
            "fix_en": "Equally likely on the probability line requires exact 50-50 balance (1/2 or 0.5), not 4/10 (0.4).",
            "fix_fr": "Équiprobable exige un équilibre exact de moitié-moitié (1/2 ou 0,5), et non 4/10 (0,4)."
          },
          {
            "watch_en": "Thinking two samples from the same Grade 4 population must have 100% identical means and modes.",
            "watch_fr": "Croire que deux échantillons d’une même population doivent avoir exactement la même moyenne et le même mode.",
            "fix_en": "Explain that similar populations yield close—not necessarily identical—averages due to random variation.",
            "fix_fr": "Expliquez que des populations semblables donnent des moyennes proches, mais pas forcément identiques, à cause de la variabilité."
          }
        ],
        "pre_hints_en": [
          "Write outcomes as a fraction (desired ÷ total) to place any event cleanly on the 0–1 probability line.",
          "Ask whether two groups share the same age/context before predicting if mean and mode stay similar."
        ],
        "pre_hints_fr": [
          "Écris l’issue sous forme de fraction (cas favorables ÷ total) pour la situer sur la droite de 0 à 1.",
          "Demande-toi si deux groupes partagent le même âge ou contexte avant de prédire la moyenne et le mode."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 168\" width=\"100%\" role=\"img\" aria-label=\"Probability Line / Droite de probabilité (0 → 1)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"166\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Probability Line / Droite de probabilité (0 → 1)</text><line x1=\"55\" y1=\"86\" x2=\"485\" y2=\"86\" stroke=\"#0D2238\" stroke-width=\"3\"/><circle cx=\"55.0\" cy=\"86\" r=\"8\" fill=\"#64748B\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"55.0\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Impossible</text><text x=\"55.0\" y=\"110\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#64748B\">Impossible</text><circle cx=\"162.5\" cy=\"86\" r=\"8\" fill=\"#F97316\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"162.5\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Unlikely</text><text x=\"162.5\" y=\"110\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#F97316\">Peu probable</text><circle cx=\"270.0\" cy=\"86\" r=\"8\" fill=\"#D97706\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"270.0\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Equally Likely</text><text x=\"270.0\" y=\"110\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#D97706\">Équiprobable</text><circle cx=\"377.5\" cy=\"86\" r=\"8\" fill=\"#0284C7\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"377.5\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Likely</text><text x=\"377.5\" y=\"110\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0284C7\">Probable</text><circle cx=\"485.0\" cy=\"86\" r=\"8\" fill=\"#16A34A\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"485.0\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#0D2238\">Certain</text><text x=\"485.0\" y=\"110\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#16A34A\">Certain</text><text x=\"270\" y=\"145\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#475569\">0 = Impossible | 0.25 = Unlikely | 0.5 = Equally likely | 0.75 = Likely | 1 = Certain</text></svg>"
    },
    {
      "id": "M29",
      "week": 29,
      "region": "R4",
      "title_en": "Outpost Marketplace I: Payment Methods & Mental-Math Cash Change",
      "title_fr": "Marché de l’avant-poste I : Modes de paiement et monnaie à rendre (calcul mental)",
      "badge_code": "$1",
      "badge_en": "Outpost Cashier",
      "badge_fr": "Caissier de l’avant-poste",
      "expectations_taught": [
        "F1.1",
        "F1.2"
      ],
      "expectations_practised": [
        "B2.8",
        "B2.2"
      ],
      "processes": [
        "PS",
        "ST",
        "CN",
        "CM"
      ],
      "learning_skill": "Responsibility",
      "drone_link": null,
      "story_en": "Welcome to the Storm-Core Outpost Marketplace! Expedition teams buy gear in whole dollars (no sales tax at the outpost!) using cash, debit, credit, prepaid cards, gift cards, or e-transfers. Your job as Outpost Cashier is to match the right payment method and count back exact cash change mentally!",
      "story_fr": "Bienvenue au Marché de l’avant-poste ! Les équipes achètent du matériel en dollars entiers (sans taxe de vente à l’avant-poste !) par argent comptant, débit, crédit, carte prépayée, carte-cadeau ou virement électronique. Ton rôle de caissier : choisir le bon mode de paiement et rendre la monnaie mentalement !",
      "concept_en": "Different payment methods work in different ways: cash (bills/coins on the spot), debit card (comes straight out of your bank account), credit card (borrowed and paid later on a monthly bill), prepaid or gift card (pre-loaded balance), and e-transfer (sent digitally between bank accounts). To calculate cash change mentally for whole-dollar items with no tax, add the total first and count up to the bill paid!",
      "concept_fr": "Chaque mode de paiement fonctionne différemment : argent comptant (billets/pièces), carte de débit (retirée aussitôt de ton compte bancaire), carte de crédit (emprunt remboursé plus tard sur une facture), carte prépayée ou carte-cadeau (montant déjà chargé) et virement électronique (envoi numérique entre comptes). Pour rendre la monnaie mentalement sur des dollars entiers sans taxe, compte en montant jusqu’au billet donné !",
      "vocab": [
        [
          "payment method",
          "mode de paiement"
        ],
        [
          "cash / debit / credit",
          "argent comptant / débit / crédit"
        ],
        [
          "e-transfer",
          "virement électronique"
        ],
        [
          "counting up for change",
          "compter en montant pour la monnaie"
        ]
      ],
      "diagram_spec": {
        "kind": "metric_finance",
        "mode": "finance",
        "title": "Outpost Marketplace: Payment Methods & Cash Change (No Tax)",
        "footer": "Cash, Debit, Credit, Prepaid, Gift Card, E-Transfer | $36 → $40 (+4) → $50 (+10) = $14 | 14 $"
      },
      "worked_example": {
        "problem_en": "You buy 2 storm lanterns at $14 each and 1 compass map for $9 (whole dollars, no tax). You pay with a $50 bill. How much cash change should you get back?",
        "problem_fr": "Tu achètes 2 lanternes à 14 $ chacune et 1 carte boussole à 9 $ (en dollars entiers, sans taxe). Tu paies avec un billet de 50 $. Combien de monnaie dois-tu recevoir ?",
        "steps_en": [
          "Find the total cost: $14 + $14 = $28, then $28 + $9 = $37.",
          "Count up mentally from $37 to $50: $37 → $40 (+$3), then $40 → $50 (+$10).",
          "Add the jumps: $3 + $10 = $13 change. Quick check: $37 + $13 = $50!"
        ],
        "steps_fr": [
          "Calcule le coût total : 14 $ + 14 $ = 28 $, puis 28 $ + 9 $ = 37 $.",
          "Compte mentalement en montant de 37 $ à 50 $ : 37 $ → 40 $ (+3 $), puis 40 $ → 50 $ (+10 $).",
          "Additionne les sauts : 3 $ + 10 $ = 13 $ de monnaie. Vérification : 37 $ + 13 $ = 50 $ !"
        ],
        "answer_en": "$13",
        "answer_fr": "13 $"
      },
      "fact_drop": {
        "focus_en": "Multi-pack shopping facts (7×6, 8×4, 54÷6, 9×5)",
        "focus_fr": "Faits numériques de magasinage par paquets (7×6, 8×4, 54÷6, 9×5)",
        "strategy_en": "Use skip-counting or doubling to compute multi-pack costs instantly.",
        "strategy_fr": "Utilise le comptage par bonds ou le doublement pour calculer le prix des paquets.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "7 × 6 =",
            "prompt_fr": "7 × 6 =",
            "answer": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "7 packs at $6 each: 5×6 = 30 plus 2×6 = 12.",
            "hint1_fr": "7 paquets à 6 $ : 5×6 = 30 plus 2×6 = 12.",
            "hint2_en": "30 + 12 = ?",
            "hint2_fr": "30 + 12 = ?",
            "solution_en": "7 × 6 = 42.",
            "solution_fr": "7 × 6 = 42."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "8 × 4 =",
            "prompt_fr": "8 × 4 =",
            "answer": "32",
            "accept": [
              "32"
            ],
            "hint1_en": "Double 8 to get 16, then double 16!",
            "hint1_fr": "Double 8 pour obtenir 16, puis double 16 !",
            "hint2_en": "16 + 16 = ?",
            "hint2_fr": "16 + 16 = ?",
            "solution_en": "8 × 4 = 32.",
            "solution_fr": "8 × 4 = 32."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "54 ÷ 6 =",
            "prompt_fr": "54 ÷ 6 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "6 items cost $54 total. Think: 6 × ? = 54.",
            "hint1_fr": "6 articles coûtent 54 $. Pense : 6 × ? = 54.",
            "hint2_en": "6 × 9 = 54.",
            "hint2_fr": "6 × 9 = 54.",
            "solution_en": "54 ÷ 6 = 9.",
            "solution_fr": "54 ÷ 6 = 9."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "9 × 5 =",
            "prompt_fr": "9 × 5 =",
            "answer": "45",
            "accept": [
              "45"
            ],
            "hint1_en": "9 items at $5: think 10 × 5 = 50, minus 5.",
            "hint1_fr": "9 articles à 5 $ : pense à 10 × 5 = 50, moins 5.",
            "hint2_en": "50 − 5 = ?",
            "hint2_fr": "50 − 5 = ?",
            "solution_en": "9 × 5 = 45.",
            "solution_fr": "9 × 5 = 45."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "F1.1",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "Which payment method takes money IMMEDIATELY out of your own bank account at the checkout?",
          "prompt_fr": "Quel mode de paiement retire l’argent IMMÉDIATEMENT de ton propre compte bancaire à la caisse ?",
          "choices_en": [
            "Debit card",
            "Credit card",
            "Cash",
            "Gift card"
          ],
          "choices_fr": [
            "Carte de débit",
            "Carte de crédit",
            "Argent comptant",
            "Carte-cadeau"
          ],
          "answer": "Debit card",
          "answer_fr": "Carte de débit",
          "accept": [
            "Debit card",
            "Carte de débit"
          ],
          "hint1_en": "Cash uses physical bills; credit borrows from the bank to pay next month.",
          "hint1_fr": "L’argent comptant utilise des billets ; la carte de crédit emprunte à la banque.",
          "hint2_en": "Which card is linked directly to your chequing account balance?",
          "hint2_fr": "Quelle carte est reliée directement au solde de ton compte chèques ?",
          "solution_en": "A debit card withdraws money directly and immediately from your own bank account.",
          "solution_fr": "Une carte de débit prélève l’argent directement et immédiatement dans ton propre compte bancaire."
        },
        {
          "id": "Q2",
          "expectation": "F1.1",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "A scout at Frost Peak wants to send $25 to a Coral Bay merchant electronically from one bank account to another without handing over cash or plastic cards. Which method fits best?",
          "prompt_fr": "Un éclaireur au Pic Givré veut envoyer 25 $ à un marchand de la Baie Corallienne par voie électronique d’un compte bancaire à un autre, sans billets ni carte. Quel mode convient le mieux ?",
          "choices_en": [
            "E-transfer",
            "Cash",
            "Gift card",
            "Prepaid card"
          ],
          "choices_fr": [
            "Virement électronique",
            "Argent comptant",
            "Carte-cadeau",
            "Carte prépayée"
          ],
          "answer": "E-transfer",
          "answer_fr": "Virement électronique",
          "accept": [
            "E-transfer",
            "Virement électronique"
          ],
          "hint1_en": "Look for the digital bank-to-bank transfer method.",
          "hint1_fr": "Cherche le transfert numérique de compte bancaire à compte bancaire.",
          "hint2_en": "The 'E' stands for electronic bank transfer!",
          "hint2_fr": "C’est un virement par voie électronique !",
          "solution_en": "An e-transfer sends money digitally between bank accounts across any distance.",
          "solution_fr": "Le virement électronique transfère de l’argent numériquement d’un compte bancaire à un autre, même à distance."
        },
        {
          "id": "Q3",
          "expectation": "F1.2",
          "workspace_type": "numberline",
          "input_type": "text",
          "prompt_en": "You buy 3 solar flare packs at $8 each and 1 compass for $12 (no sales tax). You pay with a $50 bill. How much cash change should you receive?",
          "prompt_fr": "Tu achètes 3 paquets de fusées solaires à 8 $ chacun et 1 boussole à 12 $ (sans taxe). Tu paies avec un billet de 50 $. Combien de monnaie dois-tu recevoir ?",
          "answer": "$14",
          "answer_fr": "14 $",
          "accept": [
            "14",
            "$14",
            "14 $"
          ],
          "hint1_en": "First calculate the 3 flare packs (3 × $8) and add the $12 compass.",
          "hint1_fr": "Calcule d’abord les 3 paquets (3 × 8 $) et ajoute la boussole à 12 $.",
          "hint2_en": "$24 + $12 = $36. Now count up from $36 to $50: +4 to $40, +10 to $50.",
          "hint2_fr": "24 $ + 12 $ = 36 $. Compte ensuite de 36 $ à 50 $ : +4 jusqu’à 40 $, +10 jusqu’à 50 $.",
          "solution_en": "3 × $8 + $12 = $24 + $12 = $36. Counting up from $36 to $50 gives $4 + $10 = $14 change.",
          "solution_fr": "3 × 8 $ + 12 $ = 24 $ + 12 $ = 36 $. En comptant de 36 $ à 50 $, on obtient 4 $ + 10 $ = 14 $ de monnaie."
        },
        {
          "id": "Q4",
          "expectation": "F1.2",
          "workspace_type": "numberline",
          "input_type": "text",
          "prompt_en": "You buy a waterproof tarp ($29), a whistle ($7), and 2 rope coils ($6 each), with no tax. You pay with three $20 bills ($60 total). How much change do you get back?",
          "prompt_fr": "Tu achètes une bâche imperméable (29 $), un sifflet (7 $) et 2 rouleaux de corde (6 $ chacun), sans taxe. Tu paies avec trois billets de 20 $ (60 $). Combien de monnaie reçois-tu ?",
          "answer": "$12",
          "answer_fr": "12 $",
          "accept": [
            "12",
            "$12",
            "12 $"
          ],
          "hint1_en": "Two rope coils cost 2 × $6 = $12. Add $29 + $7 + $12.",
          "hint1_fr": "Deux rouleaux coûtent 2 × 6 $ = 12 $. Additionne 29 $ + 7 $ + 12 $.",
          "hint2_en": "29 + 7 = 36, and 36 + 12 = $48. Count up from $48 to $60!",
          "hint2_fr": "29 + 7 = 36, et 36 + 12 = 48 $. Compte en montant de 48 $ à 60 $ !",
          "solution_en": "Total = $29 + $7 + $12 = $48. Counting up from $48 to $60 gives $2 + $10 = $12 change.",
          "solution_fr": "Total = 29 $ + 7 $ + 12 $ = 48 $. En comptant de 48 $ à 60 $, on obtient 2 $ + 10 $ = 12 $ de monnaie."
        },
        {
          "id": "Q5",
          "expectation": "B2.8, F1.2",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "Energy ration packs sell at a rate of $9 for every 2 packs (no tax). How much will 8 packs cost?",
          "prompt_fr": "Les rations énergétiques coûtent 9 $ pour 2 paquets (sans taxe). Combien coûtent 8 paquets ?",
          "answer": "$36",
          "answer_fr": "36 $",
          "accept": [
            "36",
            "$36",
            "36 $"
          ],
          "hint1_en": "How many groups of 2 packs fit into 8 packs?",
          "hint1_fr": "Combien de groupes de 2 paquets y a-t-il dans 8 paquets ?",
          "hint2_en": "8 ÷ 2 = 4 groups of 2 packs. Multiply 4 × $9!",
          "hint2_fr": "8 ÷ 2 = 4 groupes de 2 paquets. Multiplie 4 × 9 $ !",
          "solution_en": "8 packs is 4 pairs of 2 packs, so the cost is 4 × $9 = $36.",
          "solution_fr": "8 paquets représentent 4 paires de 2 paquets, donc le coût est 4 × 9 $ = 36 $."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "F1.2",
        "workspace_type": "numberline",
        "input_type": "text",
        "prompt_en": "A storm flashlight costs $27 (no tax). You pay with two $20 bills ($40). Count up from $27 to $40 to find your change.",
        "prompt_fr": "Une lampe de tempête coûte 27 $ (sans taxe). Tu paies avec deux billets de 20 $ (40 $). Compte de 27 $ à 40 $ pour trouver ta monnaie.",
        "answer": "$13",
        "answer_fr": "13 $",
        "accept": [
          "13",
          "$13",
          "13 $"
        ],
        "hint1_en": "First jump from $27 to the next ten ($30): that’s +$3.",
        "hint1_fr": "Saute d’abord de 27 $ à la dizaine suivante (30 $) : c’est +3 $.",
        "hint2_en": "Now jump from $30 to $40 (+$10). Add $3 + $10.",
        "hint2_fr": "Saute ensuite de 30 $ à 40 $ (+10 $). Additionne 3 $ + 10 $.",
        "solution_en": "$27 → $30 (+$3) → $40 (+$10), so your change is $13.",
        "solution_fr": "27 $ → 30 $ (+3 $) → 40 $ (+10 $), donc ta monnaie est 13 $."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M29 Part A",
        "expectation": "F1.1",
        "workspace_type": "scratchpad",
        "input_type": "mc",
        "prompt_en": "Which payment card lets you buy gear now using BORROWED funds that you must repay later on a monthly bill?",
        "prompt_fr": "Quelle carte te permet d’acheter maintenant avec de l’argent EMPRUNTÉ que tu devras rembourser plus tard sur une facture mensuelle ?",
        "choices_en": [
          "Credit card",
          "Debit card",
          "Gift card",
          "Prepaid card"
        ],
        "choices_fr": [
          "Carte de crédit",
          "Carte de débit",
          "Carte-cadeau",
          "Carte prépayée"
        ],
        "answer": "Credit card",
        "answer_fr": "Carte de crédit",
        "accept": [
          "Credit card",
          "Carte de crédit"
        ],
        "hint1_en": "A prepaid or gift card already holds money loaded ahead of time.",
        "hint1_fr": "Une carte prépayée ou une carte-cadeau contient déjà de l’argent chargé d’avance.",
        "hint2_en": "'Credit' means borrowing money now and repaying the lender later.",
        "hint2_fr": "« Crédit » signifie emprunter maintenant et rembourser plus tard.",
        "solution_en": "A credit card borrows funds from the card issuer, which you pay back on your monthly statement.",
        "solution_fr": "La carte de crédit emprunte l’argent à l’émetteur, et tu le rembourses sur ton relevé mensuel."
      },
      "challenge": {
        "id": "C1",
        "expectation": "F1.2, B2.8",
        "workspace_type": "scratchpad",
        "input_type": "text",
        "prompt_en": "STORM BOSS CHALLENGE: Thermal blankets cost $7 each as singles, or $20 for a 4-pack (no tax). You need 15 blankets and pay for the CHEAPEST valid option using a $100 bill. How much change do you receive?",
        "prompt_fr": "DÉFI DU BOSS : Les couvertures thermiques coûtent 7 $ l’unité, ou 20 $ le paquet de 4 (sans taxe). Il t’en faut 15 et tu paies l’option valide LA MOINS CHÈRE avec un billet de 100 $. Combien de monnaie reçois-tu ?",
        "answer": "$20",
        "answer_fr": "20 $",
        "accept": [
          "20",
          "$20",
          "20 $"
        ],
        "hint1_en": "Compare 3 four-packs + 3 singles (15 blankets) against 4 four-packs (16 blankets, which also covers 15!).",
        "hint1_fr": "Compare 3 paquets de 4 + 3 unités (15 couvertures) avec 4 paquets de 4 (16 couvertures, ce qui couvre aussi 15 !).",
        "hint2_en": "3×$20 + 3×$7 = $81, whereas 4×$20 = $80! Now subtract $80 from $100.",
        "hint2_fr": "3×20 $ + 3×7 $ = 81 $, tandis que 4×20 $ = 80 $ ! Soustrais 80 $ de 100 $.",
        "solution_en": "4 four-packs give 16 blankets for $80, beating $81 (3 packs + 3 singles). Change from $100 = $100 − $80 = $20.",
        "solution_fr": "4 paquets de 4 donnent 16 couvertures pour 80 $, moins cher que 81 $ (3 paquets + 3 unités). Monnaie sur 100 $ = 100 $ − 80 $ = 20 $."
      },
      "guide": {
        "explain_en": "Keep all Ontario Grade 4 F1.2 money calculations in whole dollars with NO sales tax so students build rock-solid mental-math change habits (counting up to the nearest ten, then to the bill given). Compare all six payment methods in realistic family and store scenarios.",
        "explain_fr": "Gardez tous les calculs monétaires de 4e année (F1.2) en dollars entiers SANS taxe de vente afin que les élèves maîtrisent le calcul mental de la monnaie (compter en montant jusqu’à la dizaine, puis au billet). Comparez les six modes de paiement dans des situations concrètes.",
        "mistakes": [
          {
            "watch_en": "Confusing debit cards (your own bank money) with credit cards (borrowed money) or prepaid cards.",
            "watch_fr": "Confondre la carte de débit (votre argent en banque) avec la carte de crédit (argent emprunté) ou prépayée.",
            "fix_en": "Use a quick 3-word rule: Debit = Mine now; Credit = Borrowed later; Prepaid/Gift = Loaded limit.",
            "fix_fr": "Retenez : Débit = mon compte maintenant ; Crédit = emprunté plus tard ; Prépayée/Cadeau = montant préchargé."
          },
          {
            "watch_en": "Subtracting tens and forgetting the ones when computing change mentally (e.g., $50 − $36 = $24).",
            "watch_fr": "Faire une erreur de retenue mentale (par ex. 50 $ − 36 $ = 24 $ au lieu de 14 $).",
            "fix_en": "Teach counting up: $36 → $40 (+4) → $50 (+10) = $14, then check by adding 36 + 14 = 50.",
            "fix_fr": "Comptez en montant : 36 $ → 40 $ (+4) → 50 $ (+10) = 14 $, puis vérifiez que 36 + 14 = 50."
          }
        ],
        "pre_hints_en": [
          "Always double-check change by adding Cost + Change to see if it equals the cash handed over!",
          "Check whether a question asks for the total cost OR the change back."
        ],
        "pre_hints_fr": [
          "Vérifie toujours ta monnaie en additionnant Coût + Monnaie : dois-tu retrouver le billet donné ?",
          "Vérifie si la question demande le coût total OU la monnaie à rendre."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"Outpost Marketplace: Payment Methods &amp; Cash Change (No Tax)\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">Outpost Marketplace: Payment Methods &amp; Cash Change (No Tax)</text><rect x=\"24\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"69\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Earn / Gagner</text><rect x=\"126\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"171\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Save / Épargner</text><rect x=\"228\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#F97316\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"273\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Spend / Dépenser</text><rect x=\"330\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"375\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Invest / Investir</text><rect x=\"432\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"477\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Donate / Donner</text><text x=\"270\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">Cash, Debit, Credit, Prepaid, Gift Card, E-Transfer | $36 → $40 (+4) → $50 (+10) = $14 | 14 $</text></svg>"
    },
    {
      "id": "M30",
      "week": 30,
      "region": "R4",
      "title_en": "Outpost Marketplace II: Earn, Save, Spend, Invest, Donate & Best Value",
      "title_fr": "Marché de l’avant-poste II : Gagner, épargner, dépenser, investir, donner et meilleur prix",
      "badge_code": "$2",
      "badge_en": "Wise Budget Master",
      "badge_fr": "Maître du budget",
      "expectations_taught": [
        "F1.3",
        "F1.4",
        "F1.5"
      ],
      "expectations_practised": [
        "F1.1",
        "F1.2",
        "B2.6",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CM"
      ],
      "learning_skill": "Self-Regulation",
      "drone_link": null,
      "story_en": "Your squad earned outpost credits by repairing solar relays! Now comes the tough part: deciding how much to spend, save, invest, or donate—and checking unit prices in the market so you always judge true value for money without wasting resources.",
      "story_fr": "Ton escouade a gagné des crédits en réparant des relais solaires ! Maintenant, il faut décider combien dépenser, épargner, investir ou donner, et comparer les prix unitaires au marché pour repérer le meilleur rapport qualité-prix sans gaspiller.",
      "concept_en": "Money moves in five key ways: Earn (work for income), Save (keep for future needs/goals), Spend (buy goods/services now), Invest (put money into tools or assets to build future value), and Donate (give to help others). Spending and saving trade off directly—every dollar spent now cannot be saved—and people’s habits differ based on needs, goals, and priorities. To judge whether a deal is good value, divide total cost by quantity (unit price) AND ask if you actually need the whole bundle!",
      "concept_fr": "Il existe cinq grandes actions financières : gagner (recevoir un revenu par un travail), épargner (garder pour plus tard), dépenser (acheter maintenant), investir (placer dans un outil ou actif pour créer un gain futur) et donner (aider les autres). Dépenser et épargner sont directement liés : chaque dollar dépensé réduit l’épargne possible. Pour évaluer le rapport qualité-prix, calcule le prix unitaire (coût ÷ quantité) ET demande-toi si tu utiliseras tout le paquet !",
      "vocab": [
        [
          "earn / save / spend",
          "gagner / épargner / dépenser"
        ],
        [
          "invest / donate",
          "investir / donner"
        ],
        [
          "unit price",
          "prix unitaire"
        ],
        [
          "value for money",
          "rapport qualité-prix"
        ]
      ],
      "diagram_spec": {
        "kind": "metric_finance",
        "mode": "finance",
        "title": "5 Money Actions & Best Value / 5 actions financières et rapport qualité-prix",
        "footer": "Unit Price: Pack A = $24 ÷ 4 = $6 each vs Pack B = $30 ÷ 6 = $5 each (Best Value!)"
      },
      "worked_example": {
        "problem_en": "Pack A sells 4 solar cells for $24. Pack B sells 6 identical solar cells for $30 (no tax). Which pack has the lower unit price, and when might Pack B NOT be the best buy?",
        "problem_fr": "Le paquet A contient 4 cellules solaires pour 24 $. Le paquet B contient 6 cellules identiques pour 30 $ (sans taxe). Quel paquet a le prix unitaire le plus bas, et quand le paquet B pourrait-il ne PAS être un bon achat ?",
        "steps_en": [
          "Find Pack A’s unit price: $24 ÷ 4 = $6 per cell.",
          "Find Pack B’s unit price: $30 ÷ 6 = $5 per cell. Since $5 < $6, Pack B has the lower unit price.",
          "Check real need: If you will use all 6 cells, Pack B is better value; if you only need 2 cells and extras spoil, spending $30 wastes money!"
        ],
        "steps_fr": [
          "Prix unitaire du paquet A : 24 $ ÷ 4 = 6 $ par cellule.",
          "Prix unitaire du paquet B : 30 $ ÷ 6 = 5 $ par cellule. Comme 5 $ < 6 $, le paquet B coûte moins cher par cellule.",
          "Vérifie le besoin réel : si tu utilises les 6 cellules, B est plus avantageux ; si tu n’en veux que 2 et que les autres se gâtent, dépenser 30 $ est du gaspillage !"
        ],
        "answer_en": "Pack B ($5/cell) has the lower unit price, unless extra cells go unused.",
        "answer_fr": "Le paquet B (5 $/cellule) a le meilleur prix unitaire, sauf si les surplus restent inutilisés."
      },
      "fact_drop": {
        "focus_en": "Unit-price division comparisons ($24÷4, $45÷5, $42÷6, $56÷8)",
        "focus_fr": "Divisions pour comparer des prix unitaires (24 $÷4, 45 $÷5, 42 $÷6, 56 $÷8)",
        "strategy_en": "Divide total price by pack size to find the price of 1 item.",
        "strategy_fr": "Divise le prix total par le nombre d’articles pour trouver le prix d’un seul article.",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "$24 ÷ 4 = $__",
            "prompt_fr": "24 $ ÷ 4 = __ $",
            "answer": "6",
            "accept": [
              "6",
              "$6",
              "6 $"
            ],
            "hint1_en": "4 × ? = 24.",
            "hint1_fr": "4 × ? = 24.",
            "hint2_en": "Half of 24 is 12; half of 12 is ?",
            "hint2_fr": "La moitié de 24 est 12 ; la moitié de 12 est ?",
            "solution_en": "$24 ÷ 4 = $6 per item.",
            "solution_fr": "24 $ ÷ 4 = 6 $ par article."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "$45 ÷ 5 = $__",
            "prompt_fr": "45 $ ÷ 5 = __ $",
            "answer": "9",
            "accept": [
              "9",
              "$9",
              "9 $"
            ],
            "hint1_en": "5 × ? = 45.",
            "hint1_fr": "5 × ? = 45.",
            "hint2_en": "5 × 10 = 50, minus 5 gives 45.",
            "hint2_fr": "5 × 10 = 50, moins 5 donne 45.",
            "solution_en": "$45 ÷ 5 = $9 per item.",
            "solution_fr": "45 $ ÷ 5 = 9 $ par article."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "$42 ÷ 6 = $__",
            "prompt_fr": "42 $ ÷ 6 = __ $",
            "answer": "7",
            "accept": [
              "7",
              "$7",
              "7 $"
            ],
            "hint1_en": "6 × ? = 42.",
            "hint1_fr": "6 × ? = 42.",
            "hint2_en": "6 × 7 = 42.",
            "hint2_fr": "6 × 7 = 42.",
            "solution_en": "$42 ÷ 6 = $7 per item.",
            "solution_fr": "42 $ ÷ 6 = 7 $ par article."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "$56 ÷ 8 = $__",
            "prompt_fr": "56 $ ÷ 8 = __ $",
            "answer": "7",
            "accept": [
              "7",
              "$7",
              "7 $"
            ],
            "hint1_en": "8 × ? = 56.",
            "hint1_fr": "8 × ? = 56.",
            "hint2_en": "8 × 7 = 56.",
            "hint2_fr": "8 × 7 = 56.",
            "solution_en": "$56 ÷ 8 = $7 per item.",
            "solution_fr": "56 $ ÷ 8 = 7 $ par article."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "F1.3",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "Ranger Leo puts $40 into durable rechargeable tools that earn future repair income instead of buying one-use gear. Which financial action is he practising?",
          "prompt_fr": "Le garde Léo place 40 $ dans des outils rechargeables durables qui lui permettront de gagner un revenu futur. Quelle action financière pratique-t-il ?",
          "choices_en": [
            "Investing",
            "Donating",
            "Borrowing",
            "Losing"
          ],
          "choices_fr": [
            "Investir",
            "Donner",
            "Emprunter",
            "Perdre"
          ],
          "answer": "Investing",
          "answer_fr": "Investir",
          "accept": [
            "Investing",
            "Investir"
          ],
          "hint1_en": "He is using money now to build future capability and returns.",
          "hint1_fr": "Il utilise son argent maintenant pour obtenir un gain ou une utilité future.",
          "hint2_en": "The 5 actions are earn, save, spend, invest, donate.",
          "hint2_fr": "Les 5 actions sont gagner, épargner, dépenser, investir, donner.",
          "solution_en": "Putting money into tools or assets expected to create future benefits or income is Investing.",
          "solution_fr": "Placer de l’argent dans des outils ou actifs pour obtenir des avantages futurs s’appelle investir."
        },
        {
          "id": "Q2",
          "expectation": "F1.3",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "A scout crew gives $15 from their earnings to help rebuild Coral Bay’s sea-turtle sanctuary. Which financial action is that?",
          "prompt_fr": "Une équipe donne 15 $ de ses gains pour aider à rebâtir le sanctuaire des tortues marines. De quelle action financière s’agit-il ?",
          "choices_en": [
            "Donating",
            "Earning",
            "Investing",
            "Spending on snacks"
          ],
          "choices_fr": [
            "Donner",
            "Gagner",
            "Investir",
            "Dépenser en collations"
          ],
          "answer": "Donating",
          "answer_fr": "Donner",
          "accept": [
            "Donating",
            "Donner"
          ],
          "hint1_en": "They are giving money freely to help a community cause.",
          "hint1_fr": "Ils offrent de l’argent volontairement pour soutenir une cause communautaire.",
          "hint2_en": "Giving to a charity or community project is called...",
          "hint2_fr": "Offrir à une œuvre ou à la communauté s’appelle...",
          "solution_en": "Giving money to support others or a community sanctuary is Donating.",
          "solution_fr": "Offrir de l’argent pour soutenir les autres ou un sanctuaire communautaire s’appelle donner."
        },
        {
          "id": "Q3",
          "expectation": "F1.4",
          "workspace_type": "scratchpad",
          "input_type": "mc",
          "prompt_en": "Mara saves most of her allowance for a $60 telescope, while Leo spends half right away on snacks and saves the rest. Why do their spending and saving habits differ?",
          "prompt_fr": "Mara épargne presque tout son argent de poche pour un télescope à 60 $, tandis que Léo dépense la moitié aussitôt en collations et épargne le reste. Pourquoi leurs habitudes diffèrent-elles ?",
          "choices_en": [
            "People have different needs, priorities, personal goals, and comfort with waiting.",
            "Because one person cannot both spend and save in the same month.",
            "Because saving is only allowed for adults.",
            "Because spending increases the amount of money left in a savings jar."
          ],
          "choices_fr": [
            "Chaque personne a des besoins, des priorités, des objectifs et une patience différents.",
            "Parce qu’on ne peut pas à la fois dépenser et épargner le même mois.",
            "Parce que l’épargne est réservée aux adultes.",
            "Parce que dépenser augmente l’argent qui reste dans la tirelire."
          ],
          "answer": "People have different needs, priorities, personal goals, and comfort with waiting.",
          "answer_fr": "Chaque personne a des besoins, des priorités, des objectifs et une patience différents.",
          "accept": [
            "People have different needs, priorities, personal goals, and comfort with waiting.",
            "Chaque personne a des besoins, des priorités, des objectifs et une patience différents."
          ],
          "hint1_en": "Think about Mara’s big telescope goal versus Leo’s day-to-day priorities.",
          "hint1_fr": "Pense à l’objectif du télescope de Mara face aux envies immédiates de Léo.",
          "hint2_en": "Personal goals, values, and needs shape how anyone splits money between spending and saving.",
          "hint2_fr": "Les objectifs personnels, les valeurs et les besoins expliquent la répartition entre dépenses et épargne.",
          "solution_en": "Individuals make different choices between spending and saving based on their unique needs, goals, and priorities.",
          "solution_fr": "Chaque personne répartit différemment ses dépenses et son épargne selon ses besoins, ses objectifs et ses priorités."
        },
        {
          "id": "Q4",
          "expectation": "F1.5, B2.6",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "Brand X sells 5 waterproof notebooks for $45. Brand Y sells 4 identical notebooks for $32 (no tax). What is the UNIT PRICE (cost of 1 notebook) of the BETTER-VALUE brand?",
          "prompt_fr": "La marque X vend 5 cahiers imperméables pour 45 $. La marque Y vend 4 cahiers identiques pour 32 $ (sans taxe). Quel est le PRIX UNITAIRE (pour 1 cahier) de la marque au MEILLEUR RAPPORT qualité-prix ?",
          "answer": "$8",
          "answer_fr": "8 $",
          "accept": [
            "8",
            "$8",
            "8 $"
          ],
          "hint1_en": "Find the unit price of Brand X ($45 ÷ 5) and Brand Y ($32 ÷ 4).",
          "hint1_fr": "Calcule le prix unitaire de la marque X (45 $ ÷ 5) et de la marque Y (32 $ ÷ 4).",
          "hint2_en": "Brand X = $9 per notebook; Brand Y = $8 per notebook. Which is lower?",
          "hint2_fr": "Marque X = 9 $ par cahier ; Marque Y = 8 $ par cahier. Lequel est le plus bas ?",
          "solution_en": "Brand X = $45 ÷ 5 = $9 each; Brand Y = $32 ÷ 4 = $8 each. Brand Y is better value at $8 per notebook.",
          "solution_fr": "Marque X = 45 $ ÷ 5 = 9 $ chacun ; Marque Y = 32 $ ÷ 4 = 8 $ chacun. La marque Y offre le meilleur prix à 8 $ le cahier."
        },
        {
          "id": "Q5",
          "expectation": "F1.1, F1.2",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "You earn $36 mapping trails, donate $6, save $12, and spend the rest using a prepaid card on 2 identical toolkits (no tax). How much did ONE toolkit cost?",
          "prompt_fr": "Tu gagnes 36 $ en cartographiant des sentiers, tu donnes 6 $, tu épargnes 12 $ et tu dépenses le reste avec une carte prépayée pour 2 trousses identiques (sans taxe). Combien coûte UNE trousse ?",
          "answer": "$9",
          "answer_fr": "9 $",
          "accept": [
            "9",
            "$9",
            "9 $"
          ],
          "hint1_en": "Subtract your donation ($6) and savings ($12) from the $36 earned.",
          "hint1_fr": "Soustrais ton don (6 $) et ton épargne (12 $) des 36 $ gagnés.",
          "hint2_en": "$36 − $6 − $12 = $18 left for 2 identical toolkits. Divide $18 ÷ 2!",
          "hint2_fr": "36 $ − 6 $ − 12 $ = 18 $ pour 2 trousses identiques. Calcule 18 $ ÷ 2 !",
          "solution_en": "Money spent = $36 − $6 − $12 = $18. Since 2 toolkits cost $18, one toolkit costs $18 ÷ 2 = $9.",
          "solution_fr": "Montant dépensé = 36 $ − 6 $ − 12 $ = 18 $. Comme 2 trousses coûtent 18 $, une trousse coûte 18 $ ÷ 2 = 9 $."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "F1.5",
        "workspace_type": "scratchpad",
        "input_type": "mc",
        "prompt_en": "Store A sells 3 granola bars for $6. Store B sells 1 identical granola bar for $3. Assuming you eat all 3 bars, which store gives better value per bar?",
        "prompt_fr": "Le magasin A vend 3 barres granola pour 6 $. Le magasin B vend 1 barre identique pour 3 $. Si tu manges les 3 barres, quel magasin offre le meilleur prix unitaire ?",
        "choices_en": [
          "Store A ($2 per bar vs. $3 per bar)",
          "Store B ($3 per bar vs. $2 per bar)",
          "Both cost the exact same per bar",
          "Store A costs $6 per bar"
        ],
        "choices_fr": [
          "Magasin A (2 $ par barre contre 3 $ par barre)",
          "Magasin B (3 $ par barre contre 2 $ par barre)",
          "Les deux coûtent exactement le même prix par barre",
          "Le magasin A coûte 6 $ par barre"
        ],
        "answer": "Store A ($2 per bar vs. $3 per bar)",
        "answer_fr": "Magasin A (2 $ par barre contre 3 $ par barre)",
        "accept": [
          "Store A ($2 per bar vs. $3 per bar)",
          "Magasin A (2 $ par barre contre 3 $ par barre)"
        ],
        "hint1_en": "Divide Store A’s $6 price by 3 bars to find the price of 1 bar.",
        "hint1_fr": "Divise le prix de 6 $ du magasin A par 3 barres pour trouver le prix d’une barre.",
        "hint2_en": "$6 ÷ 3 = $2 per bar, which is cheaper than $3.",
        "hint2_fr": "6 $ ÷ 3 = 2 $ par barre, ce qui est moins cher que 3 $.",
        "solution_en": "Store A’s unit price is $6 ÷ 3 = $2 per bar, which beats Store B’s $3 per bar.",
        "solution_fr": "Le prix unitaire du magasin A est 6 $ ÷ 3 = 2 $ par barre, meilleur que 3 $ chez B."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M29-M30",
        "expectation": "F1.3, F1.4",
        "workspace_type": "scratchpad",
        "input_type": "mc",
        "prompt_en": "Out of a fixed $20 allowance, what is the direct relationship between spending and saving?",
        "prompt_fr": "Sur un budget fixe de 20 $, quel est le lien direct entre dépenser et épargner ?",
        "choices_en": [
          "Every dollar spent now leaves one fewer dollar available to save for later.",
          "Spending more automatically doubles your savings.",
          "Saving and spending have no effect on each other.",
          "Spending $20 leaves $20 to save."
        ],
        "choices_fr": [
          "Chaque dollar dépensé maintenant laisse un dollar de moins à épargner pour plus tard.",
          "Dépenser plus double automatiquement ton épargne.",
          "Épargner et dépenser n’ont aucun lien entre eux.",
          "Dépenser 20 $ laisse 20 $ d’épargne."
        ],
        "answer": "Every dollar spent now leaves one fewer dollar available to save for later.",
        "answer_fr": "Chaque dollar dépensé maintenant laisse un dollar de moins à épargner pour plus tard.",
        "accept": [
          "Every dollar spent now leaves one fewer dollar available to save for later.",
          "Chaque dollar dépensé maintenant laisse un dollar de moins à épargner pour plus tard."
        ],
        "hint1_en": "Think of a $20 pie split into Spending + Saving.",
        "hint1_fr": "Imagine un montant de 20 $ partagé entre Dépense + Épargne.",
        "hint2_en": "If Spending goes up from $5 to $12, Saving must drop from $15 to $8.",
        "hint2_fr": "Si les dépenses passent de 5 $ à 12 $, l’épargne baisse de 15 $ à 8 $.",
        "solution_en": "From any fixed budget, spending and saving balance each other: spending more now means saving less for later.",
        "solution_fr": "Dans un budget fixe, dépenses et épargne s’équilibrent : dépenser davantage maintenant signifie épargner moins pour plus tard."
      },
      "challenge": {
        "id": "C1",
        "expectation": "F1.5, F1.2",
        "workspace_type": "scratchpad",
        "input_type": "mc",
        "prompt_en": "STORM BOSS CHALLENGE: Pack 1 sells 6 emergency flares for $36 ($6 each). Pack 2 sells 4 identical flares for $28 ($7 each). Suppose you ONLY need 4 flares and unused flares expire immediately after tonight’s mission. Which is the SMARTER purchase?",
        "prompt_fr": "DÉFI DU BOSS : Le paquet 1 vend 6 fusées pour 36 $ (6 $ chacune). Le paquet 2 vend 4 fusées identiques pour 28 $ (7 $ chacune). Tu n’as besoin QUE de 4 fusées et les fusées en trop périment dès ce soir. Quel achat est LE PLUS JUDICIEUX ?",
        "choices_en": [
          "Pack 2 ($28 total), because buying Pack 1 spends $8 extra on 2 flares that will expire unused.",
          "Pack 1 ($36 total), because $6 per flare is always better even if you waste 2 flares.",
          "Buy both packs for $64.",
          "Pack 2 costs more total money than Pack 1."
        ],
        "choices_fr": [
          "Le paquet 2 (28 $ au total), car le paquet 1 fait dépenser 8 $ de plus pour 2 fusées qui seront gaspillées.",
          "Le paquet 1 (36 $ au total), car 6 $ l’unité est toujours meilleur même avec 2 fusées perdues.",
          "Acheter les deux paquets pour 64 $.",
          "Le paquet 2 coûte plus cher au total que le paquet 1."
        ],
        "answer": "Pack 2 ($28 total), because buying Pack 1 spends $8 extra on 2 flares that will expire unused.",
        "answer_fr": "Le paquet 2 (28 $ au total), car le paquet 1 fait dépenser 8 $ de plus pour 2 fusées qui seront gaspillées.",
        "accept": [
          "Pack 2 ($28 total), because buying Pack 1 spends $8 extra on 2 flares that will expire unused.",
          "Le paquet 2 (28 $ au total), car le paquet 1 fait dépenser 8 $ de plus pour 2 fusées qui seront gaspillées."
        ],
        "hint1_en": "Compare the total money leaving your pocket: $28 vs. $36 for the same 4 usable flares.",
        "hint1_fr": "Compare l’argent total dépensé : 28 $ contre 36 $ pour les mêmes 4 fusées utilisables.",
        "hint2_en": "Even though Pack 1 has a lower unit price ($6 vs $7), paying $36 when you only use 4 wastes $8!",
        "hint2_fr": "Même si le prix unitaire du paquet 1 est plus bas (6 $ contre 7 $), payer 36 $ pour n’en utiliser que 4 gaspille 8 $ !",
        "solution_en": "Pack 2 is smarter: you get the 4 flares you need for $28 instead of paying $36 ($8 more) and wasting 2 expired flares.",
        "solution_fr": "Le paquet 2 est plus judicieux : tu obtiens les 4 fusées nécessaires pour 28 $ au lieu de payer 36 $ (8 $ de plus) et d’en gaspiller 2."
      },
      "guide": {
        "explain_en": "Connect financial literacy to thoughtful decision-making rather than one 'right' lifestyle: students distinguish the 5 money actions, see the direct trade-off between spending and saving, and practise dividing pack costs to judge genuine value without falling for wasteful bulk traps.",
        "explain_fr": "Reliez la littératie financière à la prise de décision réfléchie : distinguez les 5 actions financières, montrez le lien direct entre dépenser et épargner, et exercez le calcul du prix unitaire tout en évitant le piège du gaspillage.",
        "mistakes": [
          {
            "watch_en": "Picking a bigger bulk pack automatically even when extra items are unneeded or perishable.",
            "watch_fr": "Choisir automatiquement le plus gros format même quand le surplus est inutile ou périssable.",
            "fix_en": "Pair unit-price division with the 'Will I use all of it?' check.",
            "fix_fr": "Associez toujours le calcul du prix unitaire à la question : « Vais-je tout utiliser ? »"
          },
          {
            "watch_en": "Mixing up 'saving' (holding money safely for a goal) with 'investing' (putting money to work for growth).",
            "watch_fr": "Confondre « épargner » (mettre de côté en sécurité) et « investir » (placer pour faire croître ou générer un rendement).",
            "fix_en": "Highlight examples: savings jar/account vs. buying durable equipment or shares that build future value.",
            "fix_fr": "Donnez des exemples concrets : compte d’épargne contre achat d’un outil durable qui rapporte à l’avenir."
          }
        ],
        "pre_hints_en": [
          "Unit price = Total Cost ÷ Number of Items.",
          "A lower unit price is only a better purchase if you actually use the items!"
        ],
        "pre_hints_fr": [
          "Prix unitaire = Coût total ÷ Nombre d’articles.",
          "Un prix unitaire plus bas n’est avantageux que si tu utilises réellement tous les articles !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"5 Money Actions &amp; Best Value / 5 actions financières et rapport qualité-prix\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">5 Money Actions &amp; Best Value / 5 actions financières et rapport qualité-prix</text><rect x=\"24\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"69\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Earn / Gagner</text><rect x=\"126\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"171\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Save / Épargner</text><rect x=\"228\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#F97316\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"273\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Spend / Dépenser</text><rect x=\"330\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"375\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Invest / Investir</text><rect x=\"432\" y=\"40\" width=\"90\" height=\"72\" rx=\"8\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"1.2\"/><text x=\"477\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Donate / Donner</text><text x=\"270\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">Unit Price: Pack A = $24 ÷ 4 = $6 each vs Pack B = $30 ÷ 6 = $5 each (Best Value!)</text></svg>"
    },
    {
      "id": "M31",
      "week": 31,
      "region": "R4",
      "title_en": "Final Approach: Master Drone Code & Expedition Modelling",
      "title_fr": "Approche finale : Code maître du drone et modélisation d’expédition",
      "badge_code": "C2",
      "badge_en": "Master Drone Debugger",
      "badge_fr": "Maître débogage drone",
      "expectations_taught": [
        "C3.2"
      ],
      "expectations_practised": [
        "C3.1",
        "C4",
        "E1.3",
        "E2.1",
        "E2.2",
        "E2.3",
        "E2.5",
        "B1.7",
        "B1.8",
        "B2.1",
        "B2.4",
        "B2.5",
        "F1.2",
        "B2.2"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CN",
        "ST"
      ],
      "learning_skill": "Initiative",
      "drone_link": "DL07",
      "story_en": "The Apex Storm Vault lies just ahead! Before launch, Kestrel-9’s nested patrol code must scan a 3.5 km × 2.0 km rectangular storm sector AND pass the 5 × 4 shield test in Drone Lab DL07. Read existing code, alter loops accurately, and model payload mass, grid flips, time, and costs!",
      "story_fr": "Le Coffre de la Tempête est juste devant nous ! Avant le décollage, le programme imbriqué de Crécerelle-9 doit balayer un secteur rectangulaire de 3,5 km × 2,0 km ET réussir le périmètre 5 × 4 dans le Labo Drone DL07. Lis le code, modifie les boucles et modélise masse, symétrie, temps et coût !",
      "concept_en": "Reading and altering code (C3.2) means predicting how changing a repeat count, step size, or inner block changes the final path or total distance. When modelling a complex expedition (C4), follow 4 steps: 1) Understand the question, 2) Identify variables & assumptions, 3) Compute with math tools (decimals, area, metric units, elapsed time), and 4) Check reasonableness with inverse operations!",
      "concept_fr": "Lire et modifier du code (C3.2) consiste à prévoir l’effet d’un changement de répétitions ou de longueur sur le trajet et la distance totale. Pour modéliser une expédition (C4), suis 4 étapes : 1) Comprendre le problème, 2) Repérer les variables et hypothèses, 3) Calculer avec les bons outils (décimaux, aire, unités métriques, temps écoulé) et 4) Vérifier le résultat par l’opération inverse !",
      "vocab": [
        [
          "alter code / debug",
          "modifier le code / déboguer"
        ],
        [
          "nested loop",
          "boucle imbriquée"
        ],
        [
          "mathematical modelling",
          "modélisation mathématique"
        ],
        [
          "perimeter vs. area",
          "périmètre contre aire"
        ]
      ],
      "diagram_spec": {
        "kind": "drone_code",
        "title": "Nested Loop Perimeter: 3.5 km × 2.0 km Sector / Périmètre imbriqué",
        "blocks": [
          {
            "text": "REPEAT 2 times / RÉPÉTER 2 fois :",
            "indent": 0,
            "color": "#F97316"
          },
          {
            "text": "Fly 3.5 km + Turn 90° | Concurrent Scan",
            "indent": 1,
            "color": "#0EA5A4"
          },
          {
            "text": "Fly 2.0 km + Turn 90° | Concurrent Scan",
            "indent": 1,
            "color": "#0284C7"
          }
        ],
        "footer": "1 round = 3.5 + 2.0 = 5.5 km | 2 rounds = 11.0 km total perimeter!"
      },
      "worked_example": {
        "problem_en": "Starter drone code says: REPEAT 2 [ Fly 3.5 km, Turn 90°, Fly 1.5 km, Turn 90° ]. How much total distance does it fly, and what happens if you alter 1.5 km to 2.0 km?",
        "problem_fr": "Un code de départ indique : RÉPÉTER 2 [ Voler 3,5 km, Tourner 90°, Voler 1,5 km, Tourner 90° ]. Quelle distance totale parcourt-il, et que change le remplacement de 1,5 km par 2,0 km ?",
        "steps_en": [
          "Trace starter code: 1 round of the loop flies 3.5 + 1.5 = 5.0 km. Repeating 2 times flies 5.0 + 5.0 = 10.0 km.",
          "Spot the bug: the sector width is 2.0 km, so each short side was 0.5 km too short!",
          "Alter 1.5 km → 2.0 km: 1 round becomes 3.5 + 2.0 = 5.5 km, and 2 rounds give 5.5 + 5.5 = 11.0 km total."
        ],
        "steps_fr": [
          "Trace le code initial : 1 tour de boucle parcourt 3,5 + 1,5 = 5,0 km. Répéter 2 fois donne 5,0 + 5,0 = 10,0 km.",
          "Repère l’erreur : la largeur du secteur est 2,0 km, chaque petit côté manquait de 0,5 km !",
          "Modifie 1,5 km → 2,0 km : 1 tour devient 3,5 + 2,0 = 5,5 km, et 2 tours donnent 5,5 + 5,5 = 11,0 km au total."
        ],
        "answer_en": "Starter = 10.0 km; Altered = 11.0 km",
        "answer_fr": "Initial = 10,0 km ; Modifié = 11,0 km"
      },
      "fact_drop": {
        "focus_en": "Pre-Vault Gauntlet (7×8, 8×9, 54÷6, 63÷7)",
        "focus_fr": "Épreuve pré-Coffre (7×8, 8×9, 54÷6, 63÷7)",
        "strategy_en": "Verify every quotient or product using its inverse fact!",
        "strategy_fr": "Vérifie chaque produit ou quotient grâce à l’opération inverse !",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "7 × 8 =",
            "prompt_fr": "7 × 8 =",
            "answer": "56",
            "accept": [
              "56"
            ],
            "hint1_en": "Think 7 × 4 = 28, then double 28.",
            "hint1_fr": "Pense à 7 × 4 = 28, puis double 28.",
            "hint2_en": "28 + 28 = ?",
            "hint2_fr": "28 + 28 = ?",
            "solution_en": "7 × 8 = 56.",
            "solution_fr": "7 × 8 = 56."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "8 × 9 =",
            "prompt_fr": "8 × 9 =",
            "answer": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Think 8 × 10 = 80, minus 8.",
            "hint1_fr": "Pense à 8 × 10 = 80, moins 8.",
            "hint2_en": "80 − 8 = ?",
            "hint2_fr": "80 − 8 = ?",
            "solution_en": "8 × 9 = 72.",
            "solution_fr": "8 × 9 = 72."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "54 ÷ 6 =",
            "prompt_fr": "54 ÷ 6 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "6 × ? = 54.",
            "hint1_fr": "6 × ? = 54.",
            "hint2_en": "6 × 9 = 54.",
            "hint2_fr": "6 × 9 = 54.",
            "solution_en": "54 ÷ 6 = 9.",
            "solution_fr": "54 ÷ 6 = 9."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "63 ÷ 7 =",
            "prompt_fr": "63 ÷ 7 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "7 × ? = 63.",
            "hint1_fr": "7 × ? = 63.",
            "hint2_en": "7 × 9 = 63.",
            "hint2_fr": "7 × 9 = 63.",
            "solution_en": "63 ÷ 7 = 9.",
            "solution_fr": "63 ÷ 7 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "C3.2, B2.4",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "In the nested perimeter code diagram above (REPEAT 2 [ Fly 3.5 km, Turn 90°, Fly 2.0 km, Turn 90° ]), what is the TOTAL distance (in km) Kestrel-9 flies?",
          "prompt_fr": "Dans le schéma de code ci-dessus (RÉPÉTER 2 [ Voler 3,5 km, Tourner 90°, Voler 2,0 km, Tourner 90° ]), quelle distance TOTALE (en km) Crécerelle-9 parcourt-il ?",
          "answer": "11",
          "accept": [
            "11",
            "11.0",
            "11,0",
            "11 km",
            "11.0 km",
            "11,0 km"
          ],
          "hint1_en": "Add the two sides inside 1 repeat: 3.5 + 2.0 km.",
          "hint1_fr": "Additionne les deux côtés d’un tour : 3,5 + 2,0 km.",
          "hint2_en": "1 round = 5.5 km. Now repeat 2 times: 5.5 + 5.5 = ?",
          "hint2_fr": "1 tour = 5,5 km. Répète 2 fois : 5,5 + 5,5 = ?",
          "solution_en": "Each half-perimeter is 3.5 + 2.0 = 5.5 km. Two repeats give 5.5 + 5.5 = 11.0 km (11 km).",
          "solution_fr": "Chaque demi-périmètre vaut 3,5 + 2,0 = 5,5 km. Deux répétitions donnent 5,5 + 5,5 = 11,0 km (11 km)."
        },
        {
          "id": "Q2",
          "expectation": "C3.2, C3.1",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "Suppose you ALTER the block 'Fly 2.0 km' to 'Fly 2.5 km' inside the REPEAT 2 loop. What is the new total perimeter distance in km?",
          "prompt_fr": "Supposons que tu MODIFIES le bloc « Voler 2,0 km » en « Voler 2,5 km » dans la boucle RÉPÉTER 2. Quel devient le nouveau périmètre total en km ?",
          "answer": "12",
          "accept": [
            "12",
            "12.0",
            "12,0",
            "12 km",
            "12.0 km",
            "12,0 km"
          ],
          "hint1_en": "Inside 1 repeat, the new sum is 3.5 + 2.5 km.",
          "hint1_fr": "À l’intérieur d’un tour, la nouvelle somme est 3,5 + 2,5 km.",
          "hint2_en": "3.5 + 2.5 = 6.0 km. Double it for REPEAT 2!",
          "hint2_fr": "3,5 + 2,5 = 6,0 km. Double-le pour RÉPÉTER 2 !",
          "solution_en": "3.5 + 2.5 = 6.0 km per half-perimeter, so 2 × 6.0 = 12 km total.",
          "solution_fr": "3,5 + 2,5 = 6,0 km par demi-périmètre, donc 2 × 6,0 = 12 km au total."
        },
        {
          "id": "Q3",
          "expectation": "C4, E2.1, E2.2, B2.5",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "EXPEDITION MODELLING: Each drone payload crate carries 6 sensor kits weighing 250 g each, plus one 500 g battery. What is the TOTAL mass in KILOGRAMS (kg) of 4 identical crates?",
          "prompt_fr": "MODÉLISATION : Chaque caisse de chargement contient 6 trousses de 250 g chacune plus une pile de 500 g. Quelle est la masse TOTALE en KILOGRAMMES (kg) de 4 caisses identiques ?",
          "answer": "8",
          "accept": [
            "8",
            "8 kg"
          ],
          "hint1_en": "First find 1 crate’s mass in grams: 6 × 250 g = 1 500 g, then add 500 g.",
          "hint1_fr": "Trouve d’abord la masse d’une caisse en grammes : 6 × 250 g = 1 500 g, puis ajoute 500 g.",
          "hint2_en": "1 crate = 2 000 g = 2 kg (since 1 000 g = 1 kg). Multiply 4 × 2 kg!",
          "hint2_fr": "1 caisse = 2 000 g = 2 kg (car 1 000 g = 1 kg). Multiplie 4 × 2 kg !",
          "solution_en": "1 crate = 6 × 250 g + 500 g = 1 500 g + 500 g = 2 000 g = 2 kg. Therefore, 4 crates = 4 × 2 kg = 8 kg.",
          "solution_fr": "1 caisse = 6 × 250 g + 500 g = 1 500 g + 500 g = 2 000 g = 2 kg. Donc 4 caisses = 4 × 2 kg = 8 kg."
        },
        {
          "id": "Q4",
          "expectation": "E1.3, B1.7, B1.8",
          "workspace_type": "coordgrid",
          "input_type": "mc",
          "prompt_en": "Kestrel-9 starts at (2, 3), translates 3 units right and 2 units up, and then reflects across the vertical mirror line x = 4. What are its final coordinates, and what is 7.6 km rounded to the nearest whole kilometre?",
          "prompt_fr": "Crécerelle-9 part de (2, 3), glisse de 3 unités à droite et 2 unités vers le haut, puis subit une réflexion par rapport à l’axe vertical x = 4. Quelles sont ses coordonnées finales, et combien vaut 7,6 km arrondi à l’entier le plus près ?",
          "choices_en": [
            "(3, 5) and 8 km",
            "(5, 3) and 8 km",
            "(3, 5) and 7 km",
            "(4, 5) and 8 km"
          ],
          "choices_fr": [
            "(3, 5) et 8 km",
            "(5, 3) et 8 km",
            "(3, 5) et 7 km",
            "(4, 5) et 8 km"
          ],
          "answer": "(3, 5) and 8 km",
          "answer_fr": "(3, 5) et 8 km",
          "accept": [
            "(3, 5) and 8 km",
            "(3, 5) et 8 km"
          ],
          "hint1_en": "Translate (2, 3) by (+3, +2) → (5, 5). Now reflect across x = 4 (1 unit right flips to 1 unit left!).",
          "hint1_fr": "Translate (2, 3) de (+3, +2) → (5, 5). Réfléchis ensuite par rapport à x = 4 (1 unité à droite devient 1 unité à gauche !).",
          "hint2_en": "4 − 1 = 3, keeping y = 5 → (3, 5). And 7.6 rounds up to 8 because 6 tenths ≥ 5 tenths.",
          "hint2_fr": "4 − 1 = 3, en gardant y = 5 → (3, 5). De plus, 7,6 s’arrondit à 8 car 6 dixièmes ≥ 5 dixièmes.",
          "solution_en": "(2+3, 3+2) = (5, 5); reflecting 1 unit across x = 4 lands at (3, 5). Rounding 7.6 km to the nearest whole gives 8 km.",
          "solution_fr": "(2+3, 3+2) = (5, 5) ; la réflexion à 1 unité de x = 4 donne (3, 5). 7,6 km arrondi à l’entier le plus près donne 8 km."
        },
        {
          "id": "Q5",
          "expectation": "E2.5, F1.2, B2.1",
          "workspace_type": "dotgrid",
          "input_type": "text",
          "prompt_en": "Matching Drone Lab DL07’s 5 × 4 sector, a 5 m × 4 m landing pad needs protective tiles costing $4 per square metre (m², no tax). What is the total cost of the tiles?",
          "prompt_fr": "Comme le secteur 5 × 4 du Labo Drone DL07, une aire d’atterrissage de 5 m × 4 m nécessite des dalles à 4 $ par mètre carré (m², sans taxe). Quel est le coût total des dalles ?",
          "answer": "$80",
          "answer_fr": "80 $",
          "accept": [
            "80",
            "$80",
            "80 $"
          ],
          "hint1_en": "First find the area of the rectangle: Area = length × width = 5 × 4.",
          "hint1_fr": "Calcule d’abord l’aire du rectangle : Aire = longueur × largeur = 5 × 4.",
          "hint2_en": "Area = 20 m². Multiply 20 × $4 (and verify with inverse division: 80 ÷ 4 = 20!).",
          "hint2_fr": "Aire = 20 m². Multiplie 20 × 4 $ (et vérifie par l’inverse : 80 ÷ 4 = 20 !).",
          "solution_en": "Area = 5 m × 4 m = 20 m². Cost = 20 × $4 = $80. Inverse check: $80 ÷ $4 = 20 m².",
          "solution_fr": "Aire = 5 m × 4 m = 20 m². Coût = 20 × 4 $ = 80 $. Vérification inverse : 80 $ ÷ 4 $ = 20 m²."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "C3.2",
        "workspace_type": "coordgrid",
        "input_type": "mc",
        "prompt_en": "In Drone Lab DL07, the working patrol from (1, 1) goes: 5 RIGHT, SCAN, 4 UP, SCAN, 5 LEFT, SCAN, 4 DOWN, SCAN. If someone alters '5 LEFT' to '4 LEFT', what happens?",
        "prompt_fr": "Dans le Labo Drone DL07, la patrouille part de (1, 1) : 5 DROITE, SCAN, 4 HAUT, SCAN, 5 GAUCHE, SCAN, 4 BAS, SCAN. Si quelqu’un change « 5 GAUCHE » en « 4 GAUCHE », que se passe-t-il ?",
        "choices_en": [
          "The drone stops 1 square short at (2, 5) and finishes at (2, 1) instead of returning to (1, 1).",
          "The drone flies higher to y = 6.",
          "The perimeter becomes longer than before.",
          "Nothing changes because LEFT and RIGHT cancel anyway."
        ],
        "choices_fr": [
          "Le drone s’arrête 1 case trop tôt en (2, 5) et finit en (2, 1) au lieu de revenir en (1, 1).",
          "Le drone monte plus haut jusqu’à y = 6.",
          "Le périmètre devient plus long qu’avant.",
          "Rien ne change, car GAUCHE et DROITE s’annulent quand même."
        ],
        "answer": "The drone stops 1 square short at (2, 5) and finishes at (2, 1) instead of returning to (1, 1).",
        "answer_fr": "Le drone s’arrête 1 case trop tôt en (2, 5) et finit en (2, 1) au lieu de revenir en (1, 1).",
        "accept": [
          "The drone stops 1 square short at (2, 5) and finishes at (2, 1) instead of returning to (1, 1).",
          "Le drone s’arrête 1 case trop tôt en (2, 5) et finit en (2, 1) au lieu de revenir en (1, 1)."
        ],
        "hint1_en": "Trace x: start at 1, +5 → 6, then −4 instead of −5!",
        "hint1_fr": "Suis x : départ à 1, +5 → 6, puis −4 au lieu de −5 !",
        "hint2_en": "6 − 4 = 2, so the drone misses x = 1 by 1 square!",
        "hint2_fr": "6 − 4 = 2 : le drone manque x = 1 d’une case !",
        "solution_en": "Going 5 right reaches x = 6, so only going 4 left reaches x = 2 instead of x = 1, missing (1, 5) and ending at (2, 1).",
        "solution_fr": "5 à droite mène à x = 6 ; n’aller que 4 à gauche mène à x = 2 au lieu de x = 1, manquant (1, 5) et finissant en (2, 1)."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M24",
        "expectation": "E2.3",
        "workspace_type": "numberline",
        "input_type": "text",
        "prompt_en": "Kestrel-9 starts its DL07 patrol at 10:45 and completes the loop 40 minutes later. What time does it land (use HH:MM or H h MM)?",
        "prompt_fr": "Crécerelle-9 commence sa patrouille DL07 à 10 h 45 et termine la boucle 40 minutes plus tard. À quelle heure atterrit-il ?",
        "answer": "11:25",
        "answer_fr": "11 h 25",
        "accept": [
          "11:25",
          "11 h 25",
          "11h25"
        ],
        "hint1_en": "First add 15 minutes to reach 11:00. How many of the 40 minutes remain?",
        "hint1_fr": "Ajoute d’abord 15 minutes pour atteindre 11 h 00. Combien reste-t-il des 40 minutes ?",
        "hint2_en": "40 − 15 = 25 minutes past 11:00.",
        "hint2_fr": "40 − 15 = 25 minutes après 11 h 00.",
        "solution_en": "10:45 + 15 min = 11:00, and 11:00 + 25 min = 11:25 (11 h 25).",
        "solution_fr": "10 h 45 + 15 min = 11 h 00, et 11 h 00 + 25 min = 11 h 25."
      },
      "challenge": {
        "id": "C1",
        "expectation": "C4, C3.2, E2.1, E2.3",
        "workspace_type": "scratchpad",
        "input_type": "text",
        "prompt_en": "STORM BOSS CHALLENGE: A rescue outpost needs 3 L (3 000 mL) of coolant packed in 500 mL bottles. Kestrel-9 carries 2 bottles per trip, and each round-trip takes 15 minutes. How many MINUTES total will all required trips take?",
        "prompt_fr": "DÉFI DU BOSS : Un avant-poste a besoin de 3 L (3 000 mL) de liquide en bouteilles de 500 mL. Crécerelle-9 transporte 2 bouteilles par trajet, et chaque aller-retour dure 15 minutes. Combien de MINUTES prendront tous les trajets ?",
        "answer": "45",
        "accept": [
          "45",
          "45 min",
          "45 minutes"
        ],
        "hint1_en": "How many 500 mL bottles make 3 000 mL?",
        "hint1_fr": "Combien de bouteilles de 500 mL font 3 000 mL ?",
        "hint2_en": "3 000 ÷ 500 = 6 bottles. At 2 bottles per trip, that is 6 ÷ 2 = 3 trips. Multiply 3 × 15 min!",
        "hint2_fr": "3 000 ÷ 500 = 6 bouteilles. À 2 bouteilles par trajet, cela fait 6 ÷ 2 = 3 trajets. Multiplie 3 × 15 min !",
        "solution_en": "3 L = 3 000 mL → 6 bottles of 500 mL. At 2 bottles/trip → 3 trips. Total time = 3 × 15 = 45 minutes.",
        "solution_fr": "3 L = 3 000 mL → 6 bouteilles de 500 mL. À 2 bouteilles par trajet → 3 trajets. Temps total = 3 × 15 = 45 minutes."
      },
      "guide": {
        "explain_en": "Connect Drone Lab DL07 directly to mathematical modelling (C4) and code alteration (C3.2): have learners predict what happens BEFORE clicking 'Fly Whole Route', test one move at a time when debugging, and check multi-strand units (km, m², g ↔ kg, mL ↔ L, minutes, $).",
        "explain_fr": "Reliez le Labo Drone DL07 à la modélisation mathématique (C4) et à la modification de code (C3.2) : faites prédire l’effet d’un changement AVANT d’exécuter le trajet complet et vérifiez les unités (km, m², g ↔ kg, mL ↔ L, minutes, $).",
        "mistakes": [
          {
            "watch_en": "Changing only one side of a rectangle loop without noticing opposite sides must match to close the loop.",
            "watch_fr": "Modifier un seul côté dans une boucle rectangulaire sans vérifier que le côté opposé doit être égal pour fermer le trajet.",
            "fix_en": "Trace x and y net displacement: total RIGHT must equal total LEFT, and total UP must equal total DOWN.",
            "fix_fr": "Vérifiez le bilan en x et y : total DROITE = total GAUCHE et total HAUT = total BAS."
          },
          {
            "watch_en": "Forgetting to convert grams to kilograms or litres to millilitres before multiplying/dividing.",
            "watch_fr": "Oublier de convertir g en kg ou L en mL avant de multiplier ou diviser.",
            "fix_en": "Write units on every intermediate step (e.g., 2 000 g = 2 kg) inside the modelling plan.",
            "fix_fr": "Écrivez les unités à chaque étape intermédiaire (ex. 2 000 g = 2 kg) dans le modèle."
          }
        ],
        "pre_hints_en": [
          "Use 'Test 1 Move' in Drone Lab DL07 whenever a loop misses a target beacon.",
          "In multi-step modelling problems, underline the unit required in the final question (kg, km, $, or min)."
        ],
        "pre_hints_fr": [
          "Utilise « Tester 1 mouvement » dans le Labo Drone DL07 dès qu’une boucle manque une balise.",
          "Dans les problèmes à plusieurs étapes, souligne l’unité demandée à la fin (kg, km, $ ou min)."
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 178\" width=\"100%\" role=\"img\" aria-label=\"Nested Loop Perimeter: 3.5 km × 2.0 km Sector / Périmètre imbriqué\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"176\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#0D2238\">Nested Loop Perimeter: 3.5 km × 2.0 km Sector / Périmètre imbriqué</text><rect x=\"30\" y=\"34\" width=\"480\" height=\"22\" rx=\"6\" fill=\"#F97316\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"42\" y=\"49\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">REPEAT 2 times / RÉPÉTER 2 fois :</text><rect x=\"56\" y=\"60\" width=\"454\" height=\"22\" rx=\"6\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"68\" y=\"75\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Fly 3.5 km + Turn 90° | Concurrent Scan</text><rect x=\"56\" y=\"86\" width=\"454\" height=\"22\" rx=\"6\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"1\"/><text x=\"68\" y=\"101\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\">Fly 2.0 km + Turn 90° | Concurrent Scan</text><text x=\"270\" y=\"168\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0D2238\">1 round = 3.5 + 2.0 = 5.5 km | 2 rounds = 11.0 km total perimeter!</text></svg>"
    },
    {
      "id": "M32",
      "week": 32,
      "region": "R4",
      "title_en": "The Apex Storm Vault: Grand Full-Year Finale",
      "title_fr": "Le Coffre de la Tempête : Grande finale de l’année",
      "badge_code": "★",
      "badge_en": "Apex Vault Grandmaster",
      "badge_fr": "Grand Maître du Coffre Apex",
      "expectations_taught": [
        "A1"
      ],
      "expectations_practised": [
        "A1",
        "B1.1",
        "B1.2",
        "B1.3",
        "B1.4",
        "B1.5",
        "B1.6",
        "B1.7",
        "B1.8",
        "B1.9",
        "B2.1",
        "B2.2",
        "B2.3",
        "B2.4",
        "B2.5",
        "B2.6",
        "B2.7",
        "B2.8",
        "C1.1",
        "C1.2",
        "C1.3",
        "C1.4",
        "C2.1",
        "C2.2",
        "C2.3",
        "C3.1",
        "C3.2",
        "C4",
        "D1.1",
        "D1.2",
        "D1.3",
        "D1.4",
        "D1.5",
        "D1.6",
        "D2.1",
        "D2.2",
        "E1.1",
        "E1.2",
        "E1.3",
        "E2.1",
        "E2.2",
        "E2.3",
        "E2.4",
        "E2.5",
        "E2.6",
        "F1.1",
        "F1.2",
        "F1.3",
        "F1.4",
        "F1.5"
      ],
      "processes": [
        "PS",
        "RP",
        "RF",
        "CN",
        "CM",
        "RR",
        "ST"
      ],
      "learning_skill": "Self-Regulation",
      "drone_link": "DL08",
      "story_en": "You stand before the Apex Storm Vault! Five golden strand locks guard the weather beacon that will calm Storm Island for good: Number, Algebra, Spatial, Data & Probability, and Finance. Stay calm, use your Social-Emotional Learning (A1) strategies, and fly Kestrel-9’s final DL08 mission to win!",
      "story_fr": "Te voici devant le Coffre de la Tempête ! Cinq verrous protègent la balise qui apaisera l’île pour de bon : Nombre, Algèbre, Espace, Données et Finance. Garde ton calme, mobilise tes habiletés socioémotionnelles (A1) et réussis le vol final DL08 de Crécerelle-9 !",
      "concept_en": "Every strand of Grade 4 mathematics works together! When facing a tough multi-step challenge, apply SEL perseverance and self-regulation (A1): take a breath, break the problem into smaller locks, draw a quick representation (number line, array, grid, table, or code trace), and double-check your work with inverse operations and unit checks.",
      "concept_fr": "Tous les domaines des mathématiques de 4e année s’unissent ici ! Devant un grand défi, applique persévérance et autorégulation (A1) : respire calmement, divise le problème en petites étapes, trace un modèle rapide (droite, matrice, grille, tableau ou boucle) et vérifie toujours avec les opérations inverses et les unités.",
      "vocab": [
        [
          "perseverance & self-regulation",
          "persévérance et autorégulation"
        ],
        [
          "inverse check",
          "vérification par opération inverse"
        ],
        [
          "multi-strand synthesis",
          "synthèse multidisciplinaire"
        ],
        [
          "reasonableness",
          "vraisemblance"
        ]
      ],
      "diagram_spec": {
        "kind": "metric_finance",
        "mode": "vault",
        "title": "5-Lock Apex Storm Vault / Coffre Apex à 5 verrous",
        "steps": [
          [
            "1. Number / Nombre",
            "#0EA5A4"
          ],
          [
            "2. Algebra / Algèbre",
            "#16A34A"
          ],
          [
            "3. Spatial / Espace",
            "#0284C7"
          ],
          [
            "4. Data / Données",
            "#F97316"
          ],
          [
            "5. Finance",
            "#D97706"
          ]
        ],
        "footer": "Unlock all 5 Strand Seals + Drone DL08 to open the Apex Storm Vault!"
      },
      "worked_example": {
        "problem_en": "Practice Seal: A rectangular vault hatch has area 24 m² and width 4 m. Find its length (l), verify using the equation 4 × l = 24, and reflect on how checking calms test stress.",
        "problem_fr": "Verrou d’essai : Une trappe rectangulaire a une aire de 24 m² et une largeur de 4 m. Trouve sa longueur (l), vérifie avec l’équation 4 × l = 24 et explique comment la vérification réduit le stress.",
        "steps_en": [
          "Use division (inverse of Area = l × w): l = 24 ÷ 4 = 6 m.",
          "Verify by multiplying back: 4 × 6 = 24 m² ✔.",
          "SEL reflection (A1): Having a quick inverse check lets you know for sure your lock code is solid!"
        ],
        "steps_fr": [
          "Utilise la division (inverse de Aire = l × L) : l = 24 ÷ 4 = 6 m.",
          "Vérifie par multiplication : 4 × 6 = 24 m² ✔.",
          "Réflexion ASE (A1) : Vérifier avec l’opération inverse te donne confiance que ton code est exact !"
        ],
        "answer_en": "Length = 6 m (verified: 4 × 6 = 24)",
        "answer_fr": "Longueur = 6 m (vérifié : 4 × 6 = 24)"
      },
      "fact_drop": {
        "focus_en": "Apex Vault 1×1 to 10×10 Master Code",
        "focus_fr": "Code maître du Coffre Apex (1×1 à 10×10)",
        "strategy_en": "Stay calm without any timer—recall known anchor facts and verify cleanly!",
        "strategy_fr": "Reste calme sans chronomètre—appuie-toi sur tes repères et vérifie avec soin !",
        "items": [
          {
            "id": "F1",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "10 × 10 =",
            "prompt_fr": "10 × 10 =",
            "answer": "100",
            "accept": [
              "100"
            ],
            "hint1_en": "10 groups of 10 equals one flat hundred.",
            "hint1_fr": "10 groupes de 10 forment une centaine.",
            "hint2_en": "10 tens = 100.",
            "hint2_fr": "10 dizaines = 100.",
            "solution_en": "10 × 10 = 100.",
            "solution_fr": "10 × 10 = 100."
          },
          {
            "id": "F2",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "9 × 8 =",
            "prompt_fr": "9 × 8 =",
            "answer": "72",
            "accept": [
              "72"
            ],
            "hint1_en": "Think 10 × 8 = 80, minus 8.",
            "hint1_fr": "Pense à 10 × 8 = 80, moins 8.",
            "hint2_en": "80 − 8 = ?",
            "hint2_fr": "80 − 8 = ?",
            "solution_en": "9 × 8 = 72.",
            "solution_fr": "9 × 8 = 72."
          },
          {
            "id": "F3",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "6 × 7 =",
            "prompt_fr": "6 × 7 =",
            "answer": "42",
            "accept": [
              "42"
            ],
            "hint1_en": "5 × 7 = 35, plus one more 7.",
            "hint1_fr": "5 × 7 = 35, plus encore 7.",
            "hint2_en": "35 + 7 = ?",
            "hint2_fr": "35 + 7 = ?",
            "solution_en": "6 × 7 = 42.",
            "solution_fr": "6 × 7 = 42."
          },
          {
            "id": "F4",
            "expectation": "B2.2",
            "workspace_type": "scratchpad",
            "input_type": "text",
            "prompt_en": "81 ÷ 9 =",
            "prompt_fr": "81 ÷ 9 =",
            "answer": "9",
            "accept": [
              "9"
            ],
            "hint1_en": "9 × ? = 81.",
            "hint1_fr": "9 × ? = 81.",
            "hint2_en": "9 × 9 = 81.",
            "hint2_fr": "9 × 9 = 81.",
            "solution_en": "81 ÷ 9 = 9.",
            "solution_fr": "81 ÷ 9 = 9."
          }
        ]
      },
      "practice": [
        {
          "id": "Q1",
          "expectation": "B1.1, B1.3, B2.4",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "LOCK 1 (NUMBER): Start with 3 680, add 1 420, and then round your sum to the NEAREST THOUSAND. What is Lock 1’s code?",
          "prompt_fr": "VERROU 1 (NOMBRE) : Pars de 3 680, additionne 1 420, puis arrondis la somme au MILLIER PRÈS. Quel est le code du Verrou 1 ?",
          "answer": "5000",
          "answer_fr": "5 000",
          "accept": [
            "5000",
            "5 000"
          ],
          "hint1_en": "First add 3 680 + 1 420 (notice 680 + 420 = 1 100!).",
          "hint1_fr": "Additionne d’abord 3 680 + 1 420 (remarque que 680 + 420 = 1 100 !).",
          "hint2_en": "3 680 + 1 420 = 5 100. Is 5 100 closer to 5 000 or 6 000?",
          "hint2_fr": "3 680 + 1 420 = 5 100. 5 100 est-il plus près de 5 000 ou de 6 000 ?",
          "solution_en": "3 680 + 1 420 = 5 100. Rounded to the nearest thousand, 5 100 becomes 5 000.",
          "solution_fr": "3 680 + 1 420 = 5 100. Arrondi au millier près, 5 100 devient 5 000."
        },
        {
          "id": "Q2",
          "expectation": "C2.1, C2.2",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "LOCK 2 (ALGEBRA): Solve the vault balance equation v + 18 = 45 to find the value of variable v.",
          "prompt_fr": "VERROU 2 (ALGÈBRE) : Résous l’équation d’équilibre v + 18 = 45 pour trouver la valeur de la variable v.",
          "answer": "27",
          "accept": [
            "27"
          ],
          "hint1_en": "Use the inverse operation: v = 45 − 18.",
          "hint1_fr": "Utilise l’opération inverse : v = 45 − 18.",
          "hint2_en": "45 − 20 = 25, then add back 2 (since 18 is 2 less than 20).",
          "hint2_fr": "45 − 20 = 25, puis ajoute 2 (car 18 vaut 2 de moins que 20).",
          "solution_en": "v = 45 − 18 = 27. Check: 27 + 18 = 45 ✔.",
          "solution_fr": "v = 45 − 18 = 27. Vérification : 27 + 18 = 45 ✔."
        },
        {
          "id": "Q3",
          "expectation": "E2.5, E2.6, E1.1",
          "workspace_type": "dotgrid",
          "input_type": "text",
          "prompt_en": "LOCK 3 (SPATIAL): A rectangular vault door has an AREA of 48 m² and a width of 6 m. What is the PERIMETER (all 4 sides added together) of this door in metres?",
          "prompt_fr": "VERROU 3 (ESPACE) : Une porte rectangulaire a une AIRE de 48 m² et une largeur de 6 m. Quel est le PÉRIMÈTRE (somme des 4 côtés) de cette porte en mètres ?",
          "answer": "28",
          "accept": [
            "28",
            "28 m"
          ],
          "hint1_en": "First find the unknown length: Area ÷ width = 48 ÷ 6.",
          "hint1_fr": "Trouve d’abord la longueur inconnue : Aire ÷ largeur = 48 ÷ 6.",
          "hint2_en": "Length = 8 m and width = 6 m. Now add all 4 sides: 8 + 6 + 8 + 6 = ?",
          "hint2_fr": "Longueur = 8 m et largeur = 6 m. Additionne les 4 côtés : 8 + 6 + 8 + 6 = ?",
          "solution_en": "Length = 48 ÷ 6 = 8 m. Perimeter = 8 + 6 + 8 + 6 = 28 m.",
          "solution_fr": "Longueur = 48 ÷ 6 = 8 m. Périmètre = 8 + 6 + 8 + 6 = 28 m."
        },
        {
          "id": "Q4",
          "expectation": "D1.5",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "LOCK 4 (DATA): Five vault sensors report energy readings: 18, 22, 22, 24, 34. What is the MEAN of these five readings?",
          "prompt_fr": "VERROU 4 (DONNÉES) : Cinq capteurs du coffre indiquent les valeurs : 18, 22, 22, 24, 34. Quelle est la MOYENNE de ces cinq relevés ?",
          "answer": "24",
          "accept": [
            "24"
          ],
          "hint1_en": "Add all 5 readings together: 18 + 22 + 22 + 24 + 34.",
          "hint1_fr": "Additionne les 5 relevés : 18 + 22 + 22 + 24 + 34.",
          "hint2_en": "Notice 18 + 22 = 40 and 22 + 24 + 34 = 80, so the sum is 120. Divide 120 ÷ 5!",
          "hint2_fr": "Astuce : 18 + 22 = 40 et 22 + 24 + 34 = 80, donc la somme vaut 120. Divise 120 ÷ 5 !",
          "solution_en": "Sum = 18 + 22 + 22 + 24 + 34 = 120. Mean = 120 ÷ 5 = 24.",
          "solution_fr": "Somme = 18 + 22 + 22 + 24 + 34 = 120. Moyenne = 120 ÷ 5 = 24."
        },
        {
          "id": "Q5",
          "expectation": "F1.2, F1.5, B2.6",
          "workspace_type": "scratchpad",
          "input_type": "text",
          "prompt_en": "LOCK 5 (FINANCE): A pack of 4 vault supply crates costs $36 total (no tax). You buy 1 crate at that unit price plus 1 beacon kit for $17 (no tax), and pay with two $20 bills ($40). How much change do you get back?",
          "prompt_fr": "VERROU 5 (FINANCE) : Un lot de 4 caisses coûte 36 $ au total (sans taxe). Tu achètes 1 caisse à ce prix unitaire plus 1 trousse balise à 17 $ (sans taxe), et tu paies avec deux billets de 20 $ (40 $). Combien de monnaie reçois-tu ?",
          "answer": "$14",
          "answer_fr": "14 $",
          "accept": [
            "14",
            "$14",
            "14 $"
          ],
          "hint1_en": "First find the unit price of 1 crate: $36 ÷ 4.",
          "hint1_fr": "Calcule d’abord le prix unitaire d’une caisse : 36 $ ÷ 4.",
          "hint2_en": "1 crate = $9. Total spent = $9 + $17 = $26. Count up from $26 to $40!",
          "hint2_fr": "1 caisse = 9 $. Total = 9 $ + 17 $ = 26 $. Compte de 26 $ à 40 $ !",
          "solution_en": "1 crate = $36 ÷ 4 = $9. Total = $9 + $17 = $26. Change from $40 = $40 − $26 = $14.",
          "solution_fr": "1 caisse = 36 $ ÷ 4 = 9 $. Total = 9 $ + 17 $ = 26 $. Monnaie sur 40 $ = 40 $ − 26 $ = 14 $."
        }
      ],
      "check_stuck": {
        "id": "S1",
        "expectation": "A1",
        "workspace_type": "scratchpad",
        "input_type": "mc",
        "prompt_en": "Suppose you feel stuck or nervous on a tough multi-step Apex Vault lock. Which SEL strategy (A1) helps you solve it best?",
        "prompt_fr": "Si tu te sens bloqué ou stressé devant un problème difficile du Coffre Apex, quelle stratégie socioémotionnelle (A1) t’aide le mieux ?",
        "choices_en": [
          "Pause, take a calm breath, draw a quick model or break it into steps, and verify with an inverse operation.",
          "Guess random numbers quickly without reading the units.",
          "Erase your work and stop trying after one mistake.",
          "Skip checking whether your answer is reasonable."
        ],
        "choices_fr": [
          "Faire une pause, respirer calmement, tracer un modèle ou diviser en étapes, puis vérifier par opération inverse.",
          "Deviner des nombres au hasard sans lire les unités.",
          "Tout effacer et abandonner après une seule erreur.",
          "Ignorer si la réponse est vraisemblable."
        ],
        "answer": "Pause, take a calm breath, draw a quick model or break it into steps, and verify with an inverse operation.",
        "answer_fr": "Faire une pause, respirer calmement, tracer un modèle ou diviser en étapes, puis vérifier par opération inverse.",
        "accept": [
          "Pause, take a calm breath, draw a quick model or break it into steps, and verify with an inverse operation.",
          "Faire une pause, respirer calmement, tracer un modèle ou diviser en étapes, puis vérifier par opération inverse."
        ],
        "hint1_en": "Think about what helps your brain calm down and spot the next small step.",
        "hint1_fr": "Pense à ce qui calme ton cerveau et t’aide à repérer la prochaine petite étape.",
        "hint2_en": "Breaking big problems into steps and drawing models builds confidence!",
        "hint2_fr": "Diviser un grand problème en étapes et faire un dessin renforce la confiance !",
        "solution_en": "Self-regulation (A1) means pausing calmly, breaking problems into steps or models, and checking reasonableness.",
        "solution_fr": "L’autorégulation (A1) consiste à prendre une pause calme, diviser en étapes ou modèles et vérifier la vraisemblance."
      },
      "revisit": {
        "id": "S2",
        "from_mission": "M14 & M31",
        "expectation": "C3.1, C3.2, E1.2",
        "workspace_type": "coordgrid",
        "input_type": "text",
        "prompt_en": "In Drone Lab DL08, Kestrel-9 starts at (0, 0) and runs: REPEAT 3 [ REPEAT 2 [RIGHT], MOVE_UP_SCAN ]. What coordinates (x, y) does it reach right after completing this nested loop?",
        "prompt_fr": "Dans le Labo Drone DL08, Crécerelle-9 part de (0, 0) et exécute : RÉPÉTER 3 [ RÉPÉTER 2 [DROITE], HAUT+BALAYAGE ]. Quelles coordonnées (x, y) atteint-il juste après cette boucle imbriquée ?",
        "answer": "(6, 3)",
        "accept": [
          "(6, 3)",
          "(6,3)",
          "6, 3",
          "6,3"
        ],
        "hint1_en": "One inner pass moves 2 squares right (+2 to x) and 1 square up (+1 to y).",
        "hint1_fr": "Un passage interne déplace de 2 cases à droite (+2 en x) et 1 case en haut (+1 en y).",
        "hint2_en": "Repeat (+2, +1) 3 times from (0, 0): x = 3 × 2, y = 3 × 1!",
        "hint2_fr": "Répète (+2, +1) 3 fois depuis (0, 0) : x = 3 × 2, y = 3 × 1 !",
        "solution_en": "Each repeat adds (2, 1), so 3 repeats move Kestrel-9 to (3×2, 3×1) = (6, 3) before climbing to the Apex Vault at (6, 6)!",
        "solution_fr": "Chaque répétition ajoute (2, 1), donc 3 répétitions mènent Crécerelle-9 à (3×2, 3×1) = (6, 3) avant de monter vers le Coffre en (6, 6) !"
      },
      "challenge": {
        "id": "C1",
        "expectation": "A1, B2.1, E2.5, D1.5, F1.2",
        "workspace_type": "scratchpad",
        "input_type": "text",
        "prompt_en": "GRAND APEX MASTER SEAL: 1) Find the area of a 6 m × 4 m solar panel. 2) Find the mean of the 3 squad scores [12, 16, 20]. 3) Subtract that mean from the area, multiply the result by $5 (no tax), and find your change from a $50 bill!",
        "prompt_fr": "SCEAU MAÎTRE APEX : 1) Calcule l’aire d’un panneau de 6 m × 4 m. 2) Calcule la moyenne des 3 scores [12, 16, 20]. 3) Soustrais cette moyenne de l’aire, multiplie par 5 $ (sans taxe), puis trouve ta monnaie sur un billet de 50 $ !",
        "answer": "$10",
        "answer_fr": "10 $",
        "accept": [
          "10",
          "$10",
          "10 $"
        ],
        "hint1_en": "Step 1: Area = 6 × 4 = 24. Step 2: Mean of 12, 16, 20 = (12 + 16 + 20) ÷ 3 = 16.",
        "hint1_fr": "Étape 1 : Aire = 6 × 4 = 24. Étape 2 : Moyenne de 12, 16, 20 = (12 + 16 + 20) ÷ 3 = 16.",
        "hint2_en": "Step 3: 24 − 16 = 8, then 8 × $5 = $40. Finally compute $50 − $40!",
        "hint2_fr": "Étape 3 : 24 − 16 = 8, puis 8 × 5 $ = 40 $. Calcule enfin 50 $ − 40 $ !",
        "solution_en": "Area = 24; Mean = 48 ÷ 3 = 16; Difference = 24 − 16 = 8; Cost = 8 × $5 = $40; Change from $50 = $10. Storm Island is saved!",
        "solution_fr": "Aire = 24 ; Moyenne = 48 ÷ 3 = 16 ; Différence = 24 − 16 = 8 ; Coût = 8 × 5 $ = 40 $ ; Monnaie sur 50 $ = 10 $. L’île est sauvée !"
      },
      "guide": {
        "explain_en": "Celebrate the full-year journey across all 50 Ontario Grade 4 expectations! Emphasize A1 (calm perseverance, positive math identity, checking work without rush) while guiding learners through the 5 Strand Locks and the final DL08 Drone Lab flight.",
        "explain_fr": "Célébrez le parcours complet des 50 attentes du programme de 4e année de l’Ontario ! Mettez l’accent sur A1 (calme, persévérance, identité mathématique positive, vérification sans précipitation) à travers les 5 verrous et le vol final DL08.",
        "mistakes": [
          {
            "watch_en": "Confusing area and perimeter on Lock 3 (forgetting to find length first or stopping at length 8).",
            "watch_fr": "Confondre aire et périmètre au Verrou 3 (oublier de calculer la longueur ou s’arrêter à 8 m).",
            "fix_en": "Sketch the 8 m × 6 m rectangle and label all 4 sides before adding 8 + 6 + 8 + 6.",
            "fix_fr": "Esquissez le rectangle de 8 m × 6 m et inscrivez la mesure des 4 côtés avant d’additionner."
          },
          {
            "watch_en": "Rushing multi-step synthesis problems without tracking intermediate labels.",
            "watch_fr": "Se précipiter dans les problèmes à plusieurs étapes sans étiqueter les résultats intermédiaires.",
            "fix_en": "Label each mini-step clearly (e.g., Area = 24, Mean = 16) and pause for one inverse check.",
            "fix_fr": "Étiquetez chaque petite étape (ex. Aire = 24, Moyenne = 16) et faites une vérification inverse."
          }
        ],
        "pre_hints_en": [
          "Solve one Vault Lock at a time, and check every answer with an inverse operation.",
          "In Drone Lab DL08, use nested loops so Kestrel-9 scans (2, 1), (4, 2), and (6, 3) automatically!"
        ],
        "pre_hints_fr": [
          "Résous un verrou à la fois et vérifie chaque réponse grâce à l’opération inverse.",
          "Dans le Labo Drone DL08, utilise une boucle imbriquée pour balayer (2, 1), (4, 2) et (6, 3) automatiquement !"
        ]
      },
      "diagram_svg": "<svg class=\"math-svg\" viewBox=\"0 0 540 165\" width=\"100%\" role=\"img\" aria-label=\"5-Lock Apex Storm Vault / Coffre Apex à 5 verrous\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"1\" y=\"1\" width=\"538\" height=\"163\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/><text x=\"270\" y=\"21\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0D2238\">5-Lock Apex Storm Vault / Coffre Apex à 5 verrous</text><circle cx=\"106.0\" cy=\"82\" r=\"42\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"106.0\" y=\"79\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#FFFFFF\">1. Number</text><text x=\"106.0\" y=\"91\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#FEF08A\">Nombre</text><circle cx=\"188.0\" cy=\"82\" r=\"42\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"188.0\" y=\"79\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#FFFFFF\">2. Algebra</text><text x=\"188.0\" y=\"91\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#FEF08A\">Algèbre</text><circle cx=\"270.0\" cy=\"82\" r=\"42\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"270.0\" y=\"79\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#FFFFFF\">3. Spatial</text><text x=\"270.0\" y=\"91\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#FEF08A\">Espace</text><circle cx=\"352.0\" cy=\"82\" r=\"42\" fill=\"#F97316\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"352.0\" y=\"79\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"800\" fill=\"#FFFFFF\">4. Data</text><text x=\"352.0\" y=\"91\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#FEF08A\">Données</text><circle cx=\"434.0\" cy=\"82\" r=\"42\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"2\"/><text x=\"434.0\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#FFFFFF\">5. Finance</text><text x=\"270\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0D2238\">Unlock all 5 Strand Seals + Drone DL08 to open the Apex Storm Vault!</text></svg>"
    }
  ],
  "droneLevels": [
    {
      "id": "DL01",
      "mission_ref": "M06",
      "title_en": "Boot Sequence: Sequential Flight",
      "title_fr": "Séquence de démarrage : Vol séquentiel",
      "expectation": "C3.1, E1.2",
      "grid_size": 8,
      "start": [
        1,
        1
      ],
      "targets": [
        [
          4,
          3
        ]
      ],
      "hazards": [
        [
          2,
          1
        ],
        [
          3,
          2
        ],
        [
          4,
          2
        ]
      ],
      "starter_code": [],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "DOWN",
        "LEFT"
      ],
      "max_steps_par": 5,
      "brief_en": "Fly Kestrel-9 from (1, 1) to the Coral Supply Drop at (4, 3) without touching the storm reefs! Remember: use '+ Add Move' to build your queue, 'Test 1 Move' to debug one square, and 'Fly Whole Route' to launch.",
      "brief_fr": "Pilote Crécerelle-9 de (1, 1) au largage corallien en (4, 3) sans toucher les récifs ! Utilise « + Ajouter » pour bâtir la file, « Tester 1 mouvement » pour vérifier une case et « Voler tout le trajet » pour lancer.",
      "hint_en": "From (1, 1), go UP twice to (1, 3), then go RIGHT 3 times to (4, 3) — or navigate around the reefs at (2,1), (3,2), (4,2)!",
      "hint_fr": "Depuis (1, 1), monte 2 fois vers (1, 3), puis va 3 fois à DROITE vers (4, 3) pour contourner les récifs !",
      "badge_name_en": "Drone Cadet",
      "badge_name_fr": "Cadet du drone"
    },
    {
      "id": "DL02",
      "mission_ref": "M06",
      "title_en": "Dual Signal: Concurrent Move + Scan",
      "title_fr": "Double signal : Mouvement + Balayage simultanés",
      "expectation": "C3.1, E1.2",
      "grid_size": 8,
      "start": [
        0,
        2
      ],
      "targets": [
        [
          2,
          2
        ],
        [
          5,
          4
        ]
      ],
      "require_scan": true,
      "hazards": [
        [
          3,
          2
        ],
        [
          3,
          3
        ],
        [
          4,
          1
        ]
      ],
      "starter_code": [],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "DOWN",
        "LEFT",
        "MOVE_RIGHT_SCAN",
        "MOVE_UP_SCAN",
        "SCAN"
      ],
      "max_steps_par": 8,
      "brief_en": "Activate concurrent events! Fly to (2, 2) and (5, 4) and make sure Kestrel-9 scans BOTH beacons using SCAN or concurrent Move+Scan blocks!",
      "brief_fr": "Active des événements simultanés ! Atteins (2, 2) et (5, 4) et assure-toi que Crécerelle-9 balaie LES DEUX balises avec SCAN ou un bloc Mouvement+Balayage simultané !",
      "hint_en": "Use RIGHT, then MOVE_RIGHT_SCAN to land on (2,2) while scanning simultaneously! Then UP, UP, RIGHT, RIGHT, MOVE_RIGHT_SCAN.",
      "hint_fr": "Fais DROITE, puis DROITE+BALAYAGE pour arriver sur (2,2) en balayant en même temps ! Continue ensuite vers (5,4).",
      "badge_name_en": "Concurrent Coder",
      "badge_name_fr": "Codeur simultané"
    },
    {
      "id": "DL03",
      "mission_ref": "M08",
      "title_en": "Solar Perimeter: Repeat Loops",
      "title_fr": "Périmètre solaire : Boucles de répétition",
      "expectation": "C3.1, E2.5",
      "grid_size": 8,
      "start": [
        1,
        1
      ],
      "targets": [
        [
          5,
          1
        ],
        [
          5,
          5
        ],
        [
          1,
          5
        ]
      ],
      "hazards": [
        [
          3,
          3
        ]
      ],
      "starter_code": [],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "DOWN",
        "LEFT",
        "REPEAT"
      ],
      "require_repeat": true,
      "max_steps_par": 16,
      "brief_en": "Tag the 3 corner beacons of a 4 × 4 Solar Field starting at (1, 1): (5, 1), (5, 5), and (1, 5). Use REPEAT loops so your code stays short and clean!",
      "brief_fr": "Visite les 3 balises d’un champ solaire 4 × 4 depuis (1, 1) : (5, 1), (5, 5) et (1, 5). Utilise des boucles RÉPÉTER pour raccourcir ton programme !",
      "hint_en": "Add REPEAT 4 [ RIGHT ], then REPEAT 4 [ UP ], then REPEAT 4 [ LEFT ]!",
      "hint_fr": "Ajoute RÉPÉTER 4 [ DROITE ], puis RÉPÉTER 4 [ HAUT ], puis RÉPÉTER 4 [ GAUCHE ] !",
      "badge_name_en": "Loop Architect",
      "badge_name_fr": "Architecte de boucles"
    },
    {
      "id": "DL04",
      "mission_ref": "M14",
      "title_en": "Nested Staircase: Loop Inside a Loop",
      "title_fr": "Escalier imbriqué : Boucle dans une boucle",
      "expectation": "C3.1",
      "grid_size": 8,
      "start": [
        0,
        0
      ],
      "targets": [
        [
          2,
          2
        ],
        [
          4,
          4
        ],
        [
          6,
          6
        ]
      ],
      "hazards": [
        [
          0,
          2
        ],
        [
          2,
          0
        ],
        [
          3,
          5
        ],
        [
          5,
          3
        ]
      ],
      "starter_code": [],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "REPEAT"
      ],
      "require_nested": true,
      "max_steps_par": 12,
      "brief_en": "Use a NESTED LOOP (a Repeat block inside a Repeat block!) to climb the 3 canopy platforms at (2, 2), (4, 4), and (6, 6) from (0, 0).",
      "brief_fr": "Utilise une BOUCLE IMBRIQUÉE (un bloc Répéter dans un autre bloc Répéter !) pour gravir les 3 plateformes (2, 2), (4, 4) et (6, 6) depuis (0, 0).",
      "hint_en": "Each platform is 2 RIGHT and 2 UP! Build: REPEAT 3 [ REPEAT 2 [ RIGHT ], REPEAT 2 [ UP ] ].",
      "hint_fr": "Chaque palier demande 2 DROITE et 2 HAUT ! Construis : RÉPÉTER 3 [ RÉPÉTER 2 [ DROITE ], RÉPÉTER 2 [ HAUT ] ].",
      "badge_name_en": "Nested Loop Pilot",
      "badge_name_fr": "Pilote de boucles imbriquées"
    },
    {
      "id": "DL05",
      "mission_ref": "M14",
      "title_en": "Debug the Canopy Bug! (Read & Alter Code)",
      "title_fr": "Débogue la canopée ! (Lire et modifier le code)",
      "expectation": "C3.2",
      "grid_size": 8,
      "start": [
        1,
        2
      ],
      "targets": [
        [
          7,
          5
        ]
      ],
      "hazards": [
        [
          4,
          2
        ],
        [
          4,
          3
        ],
        [
          7,
          2
        ],
        [
          6,
          5
        ]
      ],
      "starter_code": [
        {
          "type": "REPEAT",
          "count": 2,
          "body": [
            {
              "type": "UP"
            }
          ]
        },
        {
          "type": "REPEAT",
          "count": 6,
          "body": [
            {
              "type": "RIGHT"
            }
          ]
        }
      ],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "DOWN",
        "LEFT",
        "REPEAT"
      ],
      "max_steps_par": 10,
      "brief_en": "Oops! Someone wrote starter code that lands at (7, 4), one square short of the relay at (7, 5)! Use 'Test 1 Move' to inspect where it goes wrong, then edit or add moves to hit (7, 5) safely.",
      "brief_fr": "Oups ! Le code de départ s’arrête en (7, 4), à une case sous le relais (7, 5) ! Utilise « Tester 1 mouvement » pour repérer le bogue, puis modifie ou ajoute des blocs pour atteindre (7, 5).",
      "hint_en": "Changing the first REPEAT from 2 UP to 3 UP puts Kestrel-9 at y = 5, right on track for (7, 5)!",
      "hint_fr": "Si tu changes le premier RÉPÉTER de 2 HAUT à 3 HAUT, Crécerelle-9 atteint y = 5 puis vole tout droit vers (7, 5) !",
      "badge_name_en": "Code Debugger",
      "badge_name_fr": "Débogueur de code"
    },
    {
      "id": "DL06",
      "mission_ref": "M24",
      "title_en": "Frost Mirror Reflection Flight",
      "title_fr": "Vol miroir de la citadelle givrée",
      "expectation": "E1.2, E1.3, C3.1",
      "grid_size": 8,
      "start": [
        1,
        2
      ],
      "targets": [
        [
          1,
          6
        ],
        [
          6,
          6
        ],
        [
          6,
          2
        ]
      ],
      "mirror_line_x": 3.5,
      "hazards": [
        [
          3,
          4
        ],
        [
          4,
          4
        ],
        [
          2,
          1
        ]
      ],
      "starter_code": [],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "DOWN",
        "LEFT",
        "REPEAT"
      ],
      "max_steps_par": 15,
      "brief_en": "Start at (1, 2). Visit its upper translation (1, 6), cross the frost mirror line at x = 3.5 to the reflection (6, 6), and glide down to (6, 2)!",
      "brief_fr": "Pars de (1, 2). Visite la translation (1, 6), traverse la ligne miroir en x = 3,5 vers la réflexion (6, 6), puis descends à (6, 2) !",
      "hint_en": "Try REPEAT 4 [ UP ], then REPEAT 5 [ RIGHT ], then REPEAT 4 [ DOWN ]. Notice how (1,6) reflects across x=3.5 to (6,6)!",
      "hint_fr": "Essaie RÉPÉTER 4 [ HAUT ], puis RÉPÉTER 5 [ DROITE ], puis RÉPÉTER 4 [ BAS ]. Remarque la symétrie de (1,6) à (6,6) !",
      "badge_name_en": "Mirror Navigator",
      "badge_name_fr": "Navigateur miroir"
    },
    {
      "id": "DL07",
      "mission_ref": "M31",
      "title_en": "Storm-Core Patrol: Nested Perimeter Scan",
      "title_fr": "Patrouille du Cœur : Périmètre imbriqué",
      "expectation": "C3.1, C3.2, E2.5",
      "grid_size": 8,
      "start": [
        1,
        1
      ],
      "targets": [
        [
          6,
          1
        ],
        [
          6,
          5
        ],
        [
          1,
          5
        ],
        [
          1,
          1
        ]
      ],
      "require_scan": true,
      "require_nested": true,
      "hazards": [
        [
          3,
          3
        ],
        [
          4,
          3
        ],
        [
          3,
          4
        ],
        [
          4,
          4
        ]
      ],
      "starter_code": [],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "DOWN",
        "LEFT",
        "SCAN",
        "MOVE_RIGHT_SCAN",
        "REPEAT"
      ],
      "max_steps_par": 22,
      "brief_en": "Scan all 4 corner relays of the 5 × 4 Storm Shield Perimeter: (6, 1), (6, 5), (1, 5), and back to (1, 1), using a loop or nested loop with SCAN at each corner!",
      "brief_fr": "Balaie les 4 relais du périmètre bouclier 5 × 4 : (6, 1), (6, 5), (1, 5), puis retour à (1, 1), à l’aide de boucles et de SCAN à chaque coin !",
      "hint_en": "A 5 × 4 rectangle repeats its (5 + 4) half-perimeter twice! Go 5 RIGHT, SCAN, 4 UP, SCAN, 5 LEFT, SCAN, 4 DOWN, SCAN — or wrap opposite halves!",
      "hint_fr": "Un rectangle 5 × 4 a deux moitiés égales ! Fais 5 DROITE + SCAN, 4 HAUT + SCAN, 5 GAUCHE + SCAN, 4 BAS + SCAN.",
      "badge_name_en": "Shield Patrol Ace",
      "badge_name_fr": "As de patrouille"
    },
    {
      "id": "DL08",
      "mission_ref": "M32",
      "title_en": "Apex Storm Vault: Grand Drone Finale",
      "title_fr": "Coffre de la Tempête : Grande finale du drone",
      "expectation": "C3.1, C3.2, E1.2, B2.2",
      "grid_size": 8,
      "start": [
        0,
        0
      ],
      "targets": [
        [
          2,
          1
        ],
        [
          4,
          2
        ],
        [
          6,
          3
        ],
        [
          6,
          6
        ]
      ],
      "require_scan": true,
      "require_nested": true,
      "hazards": [
        [
          1,
          3
        ],
        [
          3,
          4
        ],
        [
          5,
          5
        ],
        [
          2,
          0
        ],
        [
          5,
          1
        ]
      ],
      "starter_code": [],
      "allowed_blocks": [
        "UP",
        "RIGHT",
        "DOWN",
        "LEFT",
        "SCAN",
        "MOVE_UP_SCAN",
        "MOVE_RIGHT_SCAN",
        "REPEAT"
      ],
      "max_steps_par": 18,
      "brief_en": "FINAL VAULT RUN! Program Kestrel-9 from (0, 0) using a NESTED LOOP to unlock the 3 vault keys at (2, 1), (4, 2), (6, 3) with concurrent scans, then climb 3 squares UP to the Apex Vault at (6, 6)!",
      "brief_fr": "VOL FINAL DU COFFRE ! Programme Crécerelle-9 depuis (0, 0) avec une BOUCLE IMBRIQUÉE pour scanner les 3 clés en (2, 1), (4, 2), (6, 3), puis monte 3 cases vers le Coffre en (6, 6) !",
      "hint_en": "Repeat 3 times: [ REPEAT 2 [ RIGHT ], MOVE_UP_SCAN ], then REPEAT 2 [ UP ], MOVE_UP_SCAN!",
      "hint_fr": "Répète 3 fois : [ RÉPÉTER 2 [ DROITE ], HAUT+BALAYAGE ], puis RÉPÉTER 2 [ HAUT ], HAUT+BALAYAGE !",
      "badge_name_en": "Apex Drone Commander",
      "badge_name_fr": "Commandant Apex du drone"
    }
  ],
  "curriculumMatrix": [
    {
      "code": "A1",
      "strand_en": "A. Social-Emotional Learning (SEL) Skills & Math Processes",
      "strand_fr": "A. Apprentissage socioémotionnel et processus mathématiques",
      "title_en": "Apply SEL skills (perseverance, stress management, positive math identity) through all strands",
      "title_fr": "Mettre en application les habiletés socioémotionnelles et les processus mathématiques dans tous les domaines",
      "taught_in": [
        "M01",
        "M08",
        "M16",
        "M24",
        "M32"
      ],
      "practised_in": [
        "M01",
        "M02",
        "M03",
        "M04",
        "M05",
        "M06",
        "M07",
        "M08",
        "M09",
        "M10",
        "M11",
        "M12",
        "M13",
        "M14",
        "M15",
        "M16",
        "M17",
        "M18",
        "M19",
        "M20",
        "M21",
        "M22",
        "M23",
        "M24",
        "M25",
        "M26",
        "M27",
        "M28",
        "M29",
        "M30",
        "M31",
        "M32"
      ]
    },
    {
      "code": "B1.1",
      "strand_en": "B1. Number Sense — Whole Numbers",
      "strand_fr": "B1. Sens du nombre — Nombres naturels",
      "title_en": "Read, represent, compose, and decompose whole numbers up to 10 000",
      "title_fr": "Lire, représenter, composer et décomposer des nombres naturels jusqu’à 10 000",
      "taught_in": [
        "M01"
      ],
      "practised_in": [
        "M01",
        "M02",
        "M03",
        "M09",
        "M32"
      ]
    },
    {
      "code": "B1.2",
      "strand_en": "B1. Number Sense — Whole Numbers",
      "strand_fr": "B1. Sens du nombre — Nombres naturels",
      "title_en": "Compare and order whole numbers up to and including 10 000",
      "title_fr": "Comparer et ordonner des nombres naturels jusqu’à 10 000 inclusivement",
      "taught_in": [
        "M02"
      ],
      "practised_in": [
        "M02",
        "M08",
        "M16",
        "M32"
      ]
    },
    {
      "code": "B1.3",
      "strand_en": "B1. Number Sense — Whole Numbers",
      "strand_fr": "B1. Sens du nombre — Nombres naturels",
      "title_en": "Round whole numbers to the nearest ten, hundred, or thousand",
      "title_fr": "Arrondir des nombres naturels à la dizaine, à la centaine ou au millier près",
      "taught_in": [
        "M02"
      ],
      "practised_in": [
        "M02",
        "M03",
        "M20",
        "M32"
      ]
    },
    {
      "code": "B1.4",
      "strand_en": "B1. Number Sense — Fractions",
      "strand_fr": "B1. Sens du nombre — Fractions",
      "title_en": "Represent fractions from halves to tenths and explain numerator and denominator",
      "title_fr": "Représenter des fractions des demis aux dixièmes et expliquer numérateur et dénominateur",
      "taught_in": [
        "M17"
      ],
      "practised_in": [
        "M17",
        "M18",
        "M21",
        "M23",
        "M32"
      ]
    },
    {
      "code": "B1.5",
      "strand_en": "B1. Number Sense — Fractions",
      "strand_fr": "B1. Sens du nombre — Fractions",
      "title_en": "Compare and order fair-share fractions across 2, 3, 4, 5, 6, 8, and 10 sharers",
      "title_fr": "Comparer et ordonner des fractions issues de partages équitables (2, 3, 4, 5, 6, 8 et 10 parts)",
      "taught_in": [
        "M18"
      ],
      "practised_in": [
        "M18",
        "M19",
        "M32"
      ]
    },
    {
      "code": "B1.6",
      "strand_en": "B1. Number Sense — Fractions",
      "strand_fr": "B1. Sens du nombre — Fractions",
      "title_en": "Count to 10 by halves, thirds, fourths, fifths, sixths, eighths, and tenths",
      "title_fr": "Compter jusqu’à 10 par demis, tiers, quarts, cinquièmes, sixièmes, huitièmes et dixièmes",
      "taught_in": [
        "M19"
      ],
      "practised_in": [
        "M19",
        "M21",
        "M32"
      ]
    },
    {
      "code": "B1.7",
      "strand_en": "B1. Number Sense — Decimals",
      "strand_fr": "B1. Sens du nombre — Nombres décimaux",
      "title_en": "Read, represent, compare, and order decimal tenths",
      "title_fr": "Lire, représenter, comparer et ordonner des nombres décimaux jusqu’aux dixièmes",
      "taught_in": [
        "M20"
      ],
      "practised_in": [
        "M20",
        "M21",
        "M22",
        "M31",
        "M32"
      ]
    },
    {
      "code": "B1.8",
      "strand_en": "B1. Number Sense — Decimals",
      "strand_fr": "B1. Sens du nombre — Nombres décimaux",
      "title_en": "Round decimal numbers (tenths) to the nearest whole number",
      "title_fr": "Arrondir des nombres décimaux (dixièmes) au nombre naturel le plus près",
      "taught_in": [
        "M20"
      ],
      "practised_in": [
        "M20",
        "M22",
        "M31",
        "M32"
      ]
    },
    {
      "code": "B1.9",
      "strand_en": "B1. Number Sense — Fractions & Decimals",
      "strand_fr": "B1. Sens du nombre — Fractions et décimaux",
      "title_en": "Describe relationships and show equivalences among fractions and decimal tenths",
      "title_fr": "Décrire les relations et montrer les équivalences entre fractions et dixièmes décimaux",
      "taught_in": [
        "M21"
      ],
      "practised_in": [
        "M21",
        "M22",
        "M28",
        "M32"
      ]
    },
    {
      "code": "B2.1",
      "strand_en": "B2. Operations",
      "strand_fr": "B2. Sens des opérations",
      "title_en": "Use properties and inverse relationships to solve multi-step problems and check work",
      "title_fr": "Utiliser les propriétés et relations inverses pour résoudre des problèmes à plusieurs étapes et vérifier",
      "taught_in": [
        "M03",
        "M08",
        "M16"
      ],
      "practised_in": [
        "M03",
        "M08",
        "M11",
        "M16",
        "M24",
        "M31",
        "M32"
      ]
    },
    {
      "code": "B2.2",
      "strand_en": "B2. Operations — Math Facts",
      "strand_fr": "B2. Sens des opérations — Faits numériques",
      "title_en": "Recall and demonstrate multiplication facts 1 × 1 to 10 × 10 and related division facts (untimed)",
      "title_fr": "Rappeler et démontrer les faits de multiplication 1 × 1 à 10 × 10 et divisions associées (sans chrono)",
      "taught_in": [
        "M01",
        "M02",
        "M04",
        "M05",
        "M06",
        "M07",
        "M09",
        "M10"
      ],
      "practised_in": [
        "M01",
        "M02",
        "M03",
        "M04",
        "M05",
        "M06",
        "M07",
        "M08",
        "M09",
        "M10",
        "M11",
        "M12",
        "M13",
        "M14",
        "M15",
        "M16",
        "M17",
        "M18",
        "M19",
        "M20",
        "M21",
        "M22",
        "M23",
        "M24",
        "M25",
        "M26",
        "M27",
        "M28",
        "M29",
        "M30",
        "M31",
        "M32"
      ]
    },
    {
      "code": "B2.3",
      "strand_en": "B2. Operations — Mental Math",
      "strand_fr": "B2. Sens des opérations — Calcul mental",
      "title_en": "Multiply whole numbers by 10, 100, 1 000; divide by 10; mentally add/subtract decimal tenths",
      "title_fr": "Multiplier par 10, 100, 1 000 ; diviser par 10 ; additionner et soustraire des dixièmes mentalement",
      "taught_in": [
        "M09",
        "M22"
      ],
      "practised_in": [
        "M09",
        "M10",
        "M22",
        "M23",
        "M32"
      ]
    },
    {
      "code": "B2.4",
      "strand_en": "B2. Operations — Addition & Subtraction",
      "strand_fr": "B2. Sens des opérations — Addition et soustraction",
      "title_en": "Solve whole-number addition/subtraction problems (sums ≤ 10 000) and decimal tenths",
      "title_fr": "Résoudre des problèmes d’addition et soustraction (sommes ≤ 10 000) et de dixièmes décimaux",
      "taught_in": [
        "M03",
        "M22"
      ],
      "practised_in": [
        "M03",
        "M04",
        "M22",
        "M24",
        "M27",
        "M31",
        "M32"
      ]
    },
    {
      "code": "B2.5",
      "strand_en": "B2. Operations — Multiplication",
      "strand_fr": "B2. Sens des opérations — Multiplication",
      "title_en": "Multiply 2- or 3-digit whole numbers by 1-digit numbers and 10, 100, 1 000 using arrays/models",
      "title_fr": "Multiplier des nombres à 2 ou 3 chiffres par 1 chiffre et par 10, 100, 1 000 à l’aide de modèles",
      "taught_in": [
        "M10"
      ],
      "practised_in": [
        "M10",
        "M11",
        "M16",
        "M18",
        "M31",
        "M32"
      ]
    },
    {
      "code": "B2.6",
      "strand_en": "B2. Operations — Division",
      "strand_fr": "B2. Sens des opérations — Division",
      "title_en": "Divide 2- or 3-digit whole numbers by 1-digit numbers, expressing remainders as fractions",
      "title_fr": "Diviser des nombres à 2 ou 3 chiffres par 1 chiffre et exprimer le reste en fraction",
      "taught_in": [
        "M11",
        "M18"
      ],
      "practised_in": [
        "M11",
        "M12",
        "M15",
        "M16",
        "M18",
        "M26",
        "M30",
        "M32"
      ]
    },
    {
      "code": "B2.7",
      "strand_en": "B2. Operations — Unit Fractions",
      "strand_fr": "B2. Sens des opérations — Fractions unitaires",
      "title_en": "Relate repeated addition of a unit fraction to multiplying a unit fraction by a whole number",
      "title_fr": "Relier l’addition répétée d’une fraction unitaire à sa multiplication par un nombre naturel",
      "taught_in": [
        "M19"
      ],
      "practised_in": [
        "M19",
        "M32"
      ]
    },
    {
      "code": "B2.8",
      "strand_en": "B2. Operations — Multiplicative Rates",
      "strand_fr": "B2. Sens des opérations — Taux multiplicatifs",
      "title_en": "Show simple multiplicative relationships involving whole-number rates using tools and drawings",
      "title_fr": "Représenter des relations multiplicatives simples impliquant des taux en nombres naturels",
      "taught_in": [
        "M15"
      ],
      "practised_in": [
        "M15",
        "M16",
        "M29",
        "M32"
      ]
    },
    {
      "code": "C1.1",
      "strand_en": "C1. Algebra — Patterns & Relationships",
      "strand_fr": "C1. Algèbre — Suites et relations",
      "title_en": "Identify and describe repeating and growing patterns in real-life contexts",
      "title_fr": "Reconnaître et décrire des suites à motif répété et des suites croissantes",
      "taught_in": [
        "M04"
      ],
      "practised_in": [
        "M04",
        "M05",
        "M32"
      ]
    },
    {
      "code": "C1.2",
      "strand_en": "C1. Algebra — Patterns & Relationships",
      "strand_fr": "C1. Algèbre — Suites et relations",
      "title_en": "Create and translate repeating and growing patterns using tables of values and graphs",
      "title_fr": "Créer et traduire des suites à l’aide de tables de valeurs et de graphiques",
      "taught_in": [
        "M05"
      ],
      "practised_in": [
        "M05",
        "M06",
        "M32"
      ]
    },
    {
      "code": "C1.3",
      "strand_en": "C1. Algebra — Patterns & Relationships",
      "strand_fr": "C1. Algèbre — Suites et relations",
      "title_en": "Determine pattern rules to extend patterns, make predictions, and find missing elements",
      "title_fr": "Déterminer la règle d’une suite, la prolonger, faire des prédictions et trouver des termes manquants",
      "taught_in": [
        "M04"
      ],
      "practised_in": [
        "M04",
        "M05",
        "M21",
        "M32"
      ]
    },
    {
      "code": "C1.4",
      "strand_en": "C1. Algebra — Patterns & Relationships",
      "strand_fr": "C1. Algèbre — Suites et relations",
      "title_en": "Create and describe patterns illustrating relationships among whole numbers and decimal tenths",
      "title_fr": "Créer et décrire des suites illustrant des relations entre nombres naturels et dixièmes décimaux",
      "taught_in": [
        "M21"
      ],
      "practised_in": [
        "M21",
        "M22",
        "M32"
      ]
    },
    {
      "code": "C2.1",
      "strand_en": "C2. Algebra — Equations & Inequalities",
      "strand_fr": "C2. Algèbre — Équations et inégalités",
      "title_en": "Identify and use symbols as variables in expressions and equations",
      "title_fr": "Reconnaître et utiliser des symboles comme variables dans des expressions et des équations",
      "taught_in": [
        "M12"
      ],
      "practised_in": [
        "M12",
        "M13",
        "M15",
        "M32"
      ]
    },
    {
      "code": "C2.2",
      "strand_en": "C2. Algebra — Equations & Inequalities",
      "strand_fr": "C2. Algèbre — Équations et inégalités",
      "title_en": "Solve equations involving whole numbers up to 50 and verify solutions",
      "title_fr": "Résoudre des équations avec des nombres naturels jusqu’à 50 et vérifier les solutions",
      "taught_in": [
        "M12"
      ],
      "practised_in": [
        "M12",
        "M13",
        "M15",
        "M32"
      ]
    },
    {
      "code": "C2.3",
      "strand_en": "C2. Algebra — Equations & Inequalities",
      "strand_fr": "C2. Algèbre — Équations et inégalités",
      "title_en": "Solve inequalities involving addition/subtraction up to 20, verify, and graph solutions",
      "title_fr": "Résoudre des inégalités (+/− jusqu’à 20), vérifier et représenter les solutions sur une droite",
      "taught_in": [
        "M13"
      ],
      "practised_in": [
        "M13",
        "M32"
      ]
    },
    {
      "code": "C3.1",
      "strand_en": "C3. Algebra — Coding",
      "strand_fr": "C3. Algèbre — Codage",
      "title_en": "Write and execute code involving sequential, concurrent, repeating, and nested events",
      "title_fr": "Écrire et exécuter du code avec événements séquentiels, simultanés, répétitifs et imbriqués",
      "taught_in": [
        "M06",
        "M14"
      ],
      "practised_in": [
        "M06",
        "M14",
        "M31",
        "M32"
      ]
    },
    {
      "code": "C3.2",
      "strand_en": "C3. Algebra — Coding",
      "strand_fr": "C3. Algèbre — Codage",
      "title_en": "Read and alter existing code (sequential, concurrent, repeating, nested) and describe outcome changes",
      "title_fr": "Lire et modifier un code existant et décrire l’effet des changements sur les résultats",
      "taught_in": [
        "M14",
        "M31"
      ],
      "practised_in": [
        "M14",
        "M31",
        "M32"
      ]
    },
    {
      "code": "C4",
      "strand_en": "C4. Algebra — Mathematical Modelling",
      "strand_fr": "C4. Algèbre — Modélisation mathématique",
      "title_en": "Apply the 4-step mathematical modelling process to analyse real-life island problems",
      "title_fr": "Appliquer le processus de modélisation mathématique en 4 étapes à des situations réelles",
      "taught_in": [
        "M16"
      ],
      "practised_in": [
        "M16",
        "M31",
        "M32"
      ]
    },
    {
      "code": "D1.1",
      "strand_en": "D1. Data Literacy",
      "strand_fr": "D1. Littératie statistique",
      "title_en": "Describe the difference between qualitative and quantitative data and where each is used",
      "title_fr": "Distinguer les données qualitatives et quantitatives et leurs contextes d’utilisation",
      "taught_in": [
        "M25"
      ],
      "practised_in": [
        "M25",
        "M27",
        "M32"
      ]
    },
    {
      "code": "D1.2",
      "strand_en": "D1. Data Literacy",
      "strand_fr": "D1. Littératie statistique",
      "title_en": "Collect primary/secondary data comparing sets and organize in frequency tables & stem-and-leaf plots",
      "title_fr": "Recueillir des données comparatives et les organiser en tableaux d’effectifs et diagrammes à tige et à feuilles",
      "taught_in": [
        "M25"
      ],
      "practised_in": [
        "M25",
        "M26",
        "M27",
        "M32"
      ]
    },
    {
      "code": "D1.3",
      "strand_en": "D1. Data Literacy",
      "strand_fr": "D1. Littératie statistique",
      "title_en": "Select, build, and justify graph choices (including multiple-bar graphs) with titles, labels, and scales",
      "title_fr": "Choisir, construire et justifier des diagrammes (dont à barres multiples) avec titres, étiquettes et échelles",
      "taught_in": [
        "M26"
      ],
      "practised_in": [
        "M26",
        "M27",
        "M32"
      ]
    },
    {
      "code": "D1.4",
      "strand_en": "D1. Data Literacy",
      "strand_fr": "D1. Littératie statistique",
      "title_en": "Create a data infographic combining tables, stem-and-leaf plots, or graphs to tell a story",
      "title_fr": "Créer une infographie combinant tableaux, tiges et feuilles ou diagrammes pour raconter l’histoire des données",
      "taught_in": [
        "M27"
      ],
      "practised_in": [
        "M27",
        "M32"
      ]
    },
    {
      "code": "D1.5",
      "strand_en": "D1. Data Literacy",
      "strand_fr": "D1. Littératie statistique",
      "title_en": "Determine mean and median, identify mode(s), and explain what each measure shows",
      "title_fr": "Déterminer la moyenne et la médiane, repérer le(s) mode(s) et expliquer ce que chaque mesure indique",
      "taught_in": [
        "M26"
      ],
      "practised_in": [
        "M26",
        "M27",
        "M28",
        "M32"
      ]
    },
    {
      "code": "D1.6",
      "strand_en": "D1. Data Literacy",
      "strand_fr": "D1. Littératie statistique",
      "title_en": "Analyse data in stem-and-leaf plots and multiple-bar graphs to make convincing decisions",
      "title_fr": "Analyser des données en diagrammes pour tirer des conclusions et argumenter des décisions",
      "taught_in": [
        "M27"
      ],
      "practised_in": [
        "M27",
        "M32"
      ]
    },
    {
      "code": "D2.1",
      "strand_en": "D2. Probability",
      "strand_fr": "D2. Probabilité",
      "title_en": "Use impossible/unlikely/equally likely/likely/certain and plot events on a probability line",
      "title_fr": "Utiliser impossible/peu probable/équiprobable/probable/certain sur une droite de probabilité",
      "taught_in": [
        "M28"
      ],
      "practised_in": [
        "M28",
        "M32"
      ]
    },
    {
      "code": "D2.2",
      "strand_en": "D2. Probability",
      "strand_fr": "D2. Probabilité",
      "title_en": "Predict and test whether mean and mode(s) stay the same across different populations",
      "title_fr": "Prédire et vérifier si la moyenne et le mode restent semblables d’une population à une autre",
      "taught_in": [
        "M28"
      ],
      "practised_in": [
        "M28",
        "M32"
      ]
    },
    {
      "code": "E1.1",
      "strand_en": "E1. Spatial Sense — Geometry",
      "strand_fr": "E1. Sens de l’espace — Géométrie",
      "title_en": "Identify rectangle properties: right angles, parallel & perpendicular sides, lines of symmetry",
      "title_fr": "Décrire les rectangles : angles droits, côtés parallèles et perpendiculaires, axes de symétrie",
      "taught_in": [
        "M07"
      ],
      "practised_in": [
        "M07",
        "M08",
        "M14",
        "M17",
        "M32"
      ]
    },
    {
      "code": "E1.2",
      "strand_en": "E1. Spatial Sense — Coordinate Plane",
      "strand_fr": "E1. Sens de l’espace — Plan cartésien",
      "title_en": "Plot and read first-quadrant coordinates (x, y) and describe point translations",
      "title_fr": "Lire et placer des coordonnées (x, y) dans le premier quadrant et décrire les translations",
      "taught_in": [
        "M06",
        "M24"
      ],
      "practised_in": [
        "M06",
        "M07",
        "M24",
        "M32"
      ]
    },
    {
      "code": "E1.3",
      "strand_en": "E1. Spatial Sense — Transformations",
      "strand_fr": "E1. Sens de l’espace — Transformations",
      "title_en": "Describe, perform, and predict grid translations (slides) and reflections (flips)",
      "title_fr": "Décrire, effectuer et prédire des translations (glissements) et réflexions (rabattements) sur grille",
      "taught_in": [
        "M24"
      ],
      "practised_in": [
        "M24",
        "M31",
        "M32"
      ]
    },
    {
      "code": "E2.1",
      "strand_en": "E2. Spatial Sense — Measurement",
      "strand_fr": "E2. Sens de l’espace — Mesure",
      "title_en": "Explain g ↔ kg and mL ↔ L relationships and estimate mass & capacity using benchmarks",
      "title_fr": "Expliquer g ↔ kg et mL ↔ L et estimer masse et capacité avec des repères concrets",
      "taught_in": [
        "M23"
      ],
      "practised_in": [
        "M23",
        "M24",
        "M31",
        "M32"
      ]
    },
    {
      "code": "E2.2",
      "strand_en": "E2. Spatial Sense — Measurement",
      "strand_fr": "E2. Sens de l’espace — Mesure",
      "title_en": "Use metric prefixes (milli-, centi-, déci-, kilo-) and select appropriate units and tools",
      "title_fr": "Utiliser les préfixes métriques et choisir les unités et outils de mesure appropriés",
      "taught_in": [
        "M23"
      ],
      "practised_in": [
        "M23",
        "M31",
        "M32"
      ]
    },
    {
      "code": "E2.3",
      "strand_en": "E2. Spatial Sense — Measurement",
      "strand_fr": "E2. Sens de l’espace — Mesure",
      "title_en": "Solve elapsed-time problems applying relationships among seconds, minutes, hours, and days",
      "title_fr": "Résoudre des problèmes de temps écoulé en reliant secondes, minutes, heures et jours",
      "taught_in": [
        "M24"
      ],
      "practised_in": [
        "M24",
        "M25",
        "M31",
        "M32"
      ]
    },
    {
      "code": "E2.4",
      "strand_en": "E2. Spatial Sense — Angles",
      "strand_fr": "E2. Sens de l’espace — Angles",
      "title_en": "Identify and classify angles as right, straight, acute, or obtuse",
      "title_fr": "Reconnaître et classer les angles : droit, plat, aigu ou obtus",
      "taught_in": [
        "M07"
      ],
      "practised_in": [
        "M07",
        "M08",
        "M32"
      ]
    },
    {
      "code": "E2.5",
      "strand_en": "E2. Spatial Sense — Area",
      "strand_fr": "E2. Sens de l’espace — Aire",
      "title_en": "Use row-and-column arrays to measure rectangle area and derive Area = length × width",
      "title_fr": "Utiliser des matrices de rangées et colonnes pour démontrer Aire = longueur × largeur",
      "taught_in": [
        "M08"
      ],
      "practised_in": [
        "M08",
        "M09",
        "M14",
        "M15",
        "M31",
        "M32"
      ]
    },
    {
      "code": "E2.6",
      "strand_en": "E2. Spatial Sense — Area",
      "strand_fr": "E2. Sens de l’espace — Aire",
      "title_en": "Apply the area formula to find an unknown side length or area when given two measurements",
      "title_fr": "Appliquer la formule d’aire pour trouver une dimension inconnue à partir de deux mesures",
      "taught_in": [
        "M15"
      ],
      "practised_in": [
        "M15",
        "M16",
        "M32"
      ]
    },
    {
      "code": "F1.1",
      "strand_en": "F1. Financial Literacy",
      "strand_fr": "F1. Littératie financière",
      "title_en": "Identify various payment methods (cash, debit, credit, prepaid, gift card, e-transfer)",
      "title_fr": "Reconnaître divers modes de paiement (argent comptant, débit, crédit, prépayé, carte-cadeau, virement)",
      "taught_in": [
        "M29"
      ],
      "practised_in": [
        "M29",
        "M30",
        "M32"
      ]
    },
    {
      "code": "F1.2",
      "strand_en": "F1. Financial Literacy",
      "strand_fr": "F1. Littératie financière",
      "title_en": "Estimate and mentally calculate multi-item whole-dollar costs (no tax) and cash change",
      "title_fr": "Estimer et calculer mentalement le coût en dollars entiers (sans taxe) et la monnaie à rendre",
      "taught_in": [
        "M29"
      ],
      "practised_in": [
        "M29",
        "M30",
        "M31",
        "M32"
      ]
    },
    {
      "code": "F1.3",
      "strand_en": "F1. Financial Literacy",
      "strand_fr": "F1. Littératie financière",
      "title_en": "Explain spending, saving, earning, investing, and donating and key decision factors",
      "title_fr": "Expliquer dépenser, épargner, gagner, investir et donner et les facteurs clés de décision",
      "taught_in": [
        "M30"
      ],
      "practised_in": [
        "M30",
        "M32"
      ]
    },
    {
      "code": "F1.4",
      "strand_en": "F1. Financial Literacy",
      "strand_fr": "F1. Littératie financière",
      "title_en": "Explain the relationship between spending and saving and why personal habits differ",
      "title_fr": "Expliquer le lien entre dépenser et épargner et pourquoi les habitudes diffèrent selon les personnes",
      "taught_in": [
        "M30"
      ],
      "practised_in": [
        "M30",
        "M32"
      ]
    },
    {
      "code": "F1.5",
      "strand_en": "F1. Financial Literacy",
      "strand_fr": "F1. Littératie financière",
      "title_en": "Describe strategies to judge whether an item is reasonably priced and a good purchase",
      "title_fr": "Décrire des façons d’évaluer si un prix est raisonnable et constitue un bon achat",
      "taught_in": [
        "M30"
      ],
      "practised_in": [
        "M30",
        "M32"
      ]
    }
  ],
  "processes": [
    {
      "id": "PS",
      "name_en": "Problem Solving",
      "name_fr": "Résolution de problèmes",
      "desc_en": "Develop, select, and apply problem-solving strategies across unfamiliar island scenarios.",
      "desc_fr": "Élaborer, choisir et appliquer des stratégies pour résoudre des situations nouvelles sur l’île."
    },
    {
      "id": "RP",
      "name_en": "Reasoning & Proving",
      "name_fr": "Raisonnement et justification",
      "desc_en": "Justify thinking, use counter-examples, and prove why a calculation or rule holds.",
      "desc_fr": "Justifier sa démarche, utiliser des contre-exemples et prouver pourquoi une règle fonctionne."
    },
    {
      "id": "RF",
      "name_en": "Reflecting",
      "name_fr": "Réflexion",
      "desc_en": "Pause, verify reasonableness with inverse operations, and check what stuck.",
      "desc_fr": "Prendre du recul, vérifier si le résultat est raisonnable et évaluer ce qui est acquis."
    },
    {
      "id": "CN",
      "name_en": "Connecting",
      "name_fr": "Établissement de liens",
      "desc_en": "Link math ideas together (arrays ↔ area ↔ multiplication; fractions ↔ decimal tenths).",
      "desc_fr": "Relier les notions mathématiques (dispositions rectangulaires ↔ aire ↔ multiplication ; fractions ↔ dixièmes)."
    },
    {
      "id": "CM",
      "name_en": "Communicating",
      "name_fr": "Communication",
      "desc_en": "Express mathematical arguments clearly in both English and French terminology.",
      "desc_fr": "Exprimer des raisonnements mathématiques clairement en anglais et en français."
    },
    {
      "id": "RR",
      "name_en": "Representing",
      "name_fr": "Représentation",
      "desc_en": "Switch among physical/area models, number lines, tables, graphs, code blocks, and symbols.",
      "desc_fr": "Passer des modèles de surface aux droites numériques, tableaux, diagrammes, blocs de code et symboles."
    },
    {
      "id": "ST",
      "name_en": "Selecting Tools & Strategies",
      "name_fr": "Sélection d’outils et de stratégies",
      "desc_en": "Choose mental math, area splits, dot grids, scratchpads, or drone step-debugging purposefully.",
      "desc_fr": "Choisir judicieusement le calcul mental, les modèles d’aire, les grilles ou le débogage étape par étape."
    }
  ],
  "learningSkills": [
    {
      "id": "Responsibility",
      "name_en": "Responsibility",
      "name_fr": "Sens des responsabilités",
      "desc_en": "Checks calculations carefully and completes mission logs accurately.",
      "desc_fr": "Vérifie ses calculs avec soin et remplit ses journaux de mission avec exactitude."
    },
    {
      "id": "Organization",
      "name_en": "Organization",
      "name_fr": "Sens de l’organisation",
      "desc_en": "Uses place-value columns, labelled tables, and structured workspace boxes.",
      "desc_fr": "Organise les valeurs de position, les tableaux étiquetés et son espace de travail."
    },
    {
      "id": "Independent Work",
      "name_en": "Independent Work",
      "name_fr": "Autonomie",
      "desc_en": "Follows worked examples and uses hints constructively before asking for the answer.",
      "desc_fr": "Suit l’exemple guidé et utilise les indices de façon autonome avant de demander la réponse."
    },
    {
      "id": "Collaboration",
      "name_en": "Collaboration",
      "name_fr": "Esprit de collaboration",
      "desc_en": "Shares fair-share reasoning and listens to different problem-solving paths.",
      "desc_fr": "Partage ses stratégies de partage équitable et compare diverses pistes de solution."
    },
    {
      "id": "Initiative",
      "name_en": "Initiative",
      "name_fr": "Esprit d’initiative",
      "desc_en": "Experiments with Drone Lab routes and tries Optional Storm Boss Challenges.",
      "desc_fr": "Expérimente des trajets dans le Labo Drone et relève les défis facultatifs du Boss."
    },
    {
      "id": "Self-Regulation",
      "name_en": "Self-Regulation",
      "name_fr": "Autorégulation",
      "desc_en": "Uses the Check-What-Stuck battery honestly and stays calm with untimed fact fluency.",
      "desc_fr": "Évalue honnêtement sa compréhension et progresse calmement sans chronomètre imposé."
    }
  ],
  "badges": [
    {
      "id": "badge_tutorial",
      "name_en": "Island Recruit",
      "name_fr": "Recrue de l’île",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Island Recruit\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#FACC15\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">🎓</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">TUT</text></svg>"
    },
    {
      "id": "M01",
      "name_en": "M01: Beacon Builder",
      "name_fr": "M01 : Bâtisseur de balises",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Beacon Builder\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B1</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M01</text></svg>"
    },
    {
      "id": "M02",
      "name_en": "M02: Radar Ranger",
      "name_fr": "M02 : Éclaireur radar",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Radar Ranger\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B2</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M02</text></svg>"
    },
    {
      "id": "M03",
      "name_en": "M03: Supply Quartermaster",
      "name_fr": "M03 : Intendant des largages",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Supply Quartermaster\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B3</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M03</text></svg>"
    },
    {
      "id": "M04",
      "name_en": "M04: Pulse Pattern Scout",
      "name_fr": "M04 : Éclaireur de suites",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Pulse Pattern Scout\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B4</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M04</text></svg>"
    },
    {
      "id": "M05",
      "name_en": "M05: Graph Navigator",
      "name_fr": "M05 : Navigateur de graphiques",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Graph Navigator\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B5</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M05</text></svg>"
    },
    {
      "id": "M06",
      "name_en": "M06: Drone Cadet",
      "name_fr": "M06 : Cadet du drone",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Drone Cadet\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B6</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M06</text></svg>"
    },
    {
      "id": "M07",
      "name_en": "M07: Blueprint Architect",
      "name_fr": "M07 : Architecte de plans",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Blueprint Architect\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B7</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M07</text></svg>"
    },
    {
      "id": "M08",
      "name_en": "M08: Coral Bay Navigator",
      "name_fr": "M08 : Navigateur de la Baie Corallienne",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Coral Bay Navigator\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B8</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M08</text></svg>"
    },
    {
      "id": "M09",
      "name_en": "M09: Place-Value Turbo Pilot",
      "name_fr": "M09 : Pilote turbo de valeur de position",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Place-Value Turbo Pilot\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">B9</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M09</text></svg>"
    },
    {
      "id": "M10",
      "name_en": "M10: Cargo Array Architect",
      "name_fr": "M10 : Architecte des aires de cargaison",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Cargo Array Architect\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">B10</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M10</text></svg>"
    },
    {
      "id": "M11",
      "name_en": "M11: Convoy Quotient Captain",
      "name_fr": "M11 : Capitaine des quotients du convoi",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Convoy Quotient Captain\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">B11</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M11</text></svg>"
    },
    {
      "id": "M12",
      "name_en": "M12: Balance Equation Sleuth",
      "name_fr": "M12 : Détective des équations en équilibre",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Balance Equation Sleuth\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">B12</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M12</text></svg>"
    },
    {
      "id": "M13",
      "name_en": "M13: Safe-Zone Shield Sentinel",
      "name_fr": "M13 : Sentinelle des inégalités",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Safe-Zone Shield Sentinel\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">B13</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M13</text></svg>"
    },
    {
      "id": "M14",
      "name_en": "M14: Nested Loop Ace",
      "name_fr": "M14 : As des boucles imbriquées",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Nested Loop Ace\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">B14</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M14</text></svg>"
    },
    {
      "id": "M15",
      "name_en": "M15: Zipline Rate & Area Master",
      "name_fr": "M15 : Maître des taux et des dimensions",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Zipline Rate &amp; Area Master\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">B15</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M15</text></svg>"
    },
    {
      "id": "M16",
      "name_en": "M16: Canopy Modelling Champion",
      "name_fr": "M16 : Champion de modélisation de la Canopée",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Canopy Modelling Champion\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">B16</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M16</text></svg>"
    },
    {
      "id": "M17",
      "name_en": "M17: Glacier Fraction Scout",
      "name_fr": "M17 : Éclaireur des fractions",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Glacier Fraction Scout\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">3/4</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M17</text></svg>"
    },
    {
      "id": "M18",
      "name_en": "M18: Fair-Share Quartermaster",
      "name_fr": "M18 : Intendant du partage",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Fair-Share Quartermaster\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">4¼</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M18</text></svg>"
    },
    {
      "id": "M19",
      "name_en": "M19: Ice-Bridge Stepper",
      "name_fr": "M19 : Arpenteur du pont de glace",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Ice-Bridge Stepper\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">1/4</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M19</text></svg>"
    },
    {
      "id": "M20",
      "name_en": "M20: Decimal Tenths Tracker",
      "name_fr": "M20 : Pisteur des dixièmes",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Decimal Tenths Tracker\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">0.1</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M20</text></svg>"
    },
    {
      "id": "M21",
      "name_en": "M21: Equivalence Engineer",
      "name_fr": "M21 : Ingénieur des équivalences",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Equivalence Engineer\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#0D2238\">0.5</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M21</text></svg>"
    },
    {
      "id": "M22",
      "name_en": "M22: Cryo-Fuel Chemist",
      "name_fr": "M22 : Chimiste cryo-carburant",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Cryo-Fuel Chemist\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">±.</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M22</text></svg>"
    },
    {
      "id": "M23",
      "name_en": "M23: Metric Scale Specialist",
      "name_fr": "M23 : Spécialiste métrique",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Metric Scale Specialist\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">kg</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M23</text></svg>"
    },
    {
      "id": "M24",
      "name_en": "M24: Frost-Peak Tactician",
      "name_fr": "M24 : Tacticien du Pic Givré",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Frost-Peak Tactician\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">XY</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M24</text></svg>"
    },
    {
      "id": "M25",
      "name_en": "M25: Recon Data Analyst",
      "name_fr": "M25 : Analyste des données",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Recon Data Analyst\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">D1</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M25</text></svg>"
    },
    {
      "id": "M26",
      "name_en": "M26: Chart Tactician",
      "name_fr": "M26 : Tacticien des graphiques",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Chart Tactician\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">D2</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M26</text></svg>"
    },
    {
      "id": "M27",
      "name_en": "M27: Infographic Strategist",
      "name_fr": "M27 : Stratège de l’infographie",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Infographic Strategist\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">D3</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M27</text></svg>"
    },
    {
      "id": "M28",
      "name_en": "M28: Probability Predictor",
      "name_fr": "M28 : Prédicteur de probabilités",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Probability Predictor\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">P%</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M28</text></svg>"
    },
    {
      "id": "M29",
      "name_en": "M29: Outpost Cashier",
      "name_fr": "M29 : Caissier de l’avant-poste",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Outpost Cashier\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">$1</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M29</text></svg>"
    },
    {
      "id": "M30",
      "name_en": "M30: Wise Budget Master",
      "name_fr": "M30 : Maître du budget",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Wise Budget Master\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">$2</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M30</text></svg>"
    },
    {
      "id": "M31",
      "name_en": "M31: Master Drone Debugger",
      "name_fr": "M31 : Maître débogage drone",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Master Drone Debugger\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">C2</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M31</text></svg>"
    },
    {
      "id": "M32",
      "name_en": "M32: Apex Vault Grandmaster",
      "name_fr": "M32 : Grand Maître du Coffre Apex",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Apex Vault Grandmaster\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">★</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">M32</text></svg>"
    },
    {
      "id": "R1",
      "name_en": "Coral Bay Navigator",
      "name_fr": "Navigateur de la Baie Corallienne",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Coral Bay Navigator\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#F97316\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">R1</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">R1</text></svg>"
    },
    {
      "id": "R2",
      "name_en": "Canopy Code Master",
      "name_fr": "Maître du Code de la Canopée",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Canopy Code Master\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#16A34A\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">R2</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">R2</text></svg>"
    },
    {
      "id": "R3",
      "name_en": "Frost-Peak Tactician",
      "name_fr": "Tacticien du Pic Givré",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Frost-Peak Tactician\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0284C7\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0EA5A4\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">R3</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">R3</text></svg>"
    },
    {
      "id": "R4",
      "name_en": "Storm-Core Strategist",
      "name_fr": "Stratège du Cœur de la Tempête",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Storm-Core Strategist\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">R4</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">R4</text></svg>"
    },
    {
      "id": "APEX",
      "name_en": "Apex Storm Vault Master",
      "name_fr": "Maître du Coffre de la Tempête",
      "svg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Apex Storm Vault\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#D97706\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"3.5\"/><text x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">VAULT</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">APEX</text></svg>"
    }
  ],
  "tutorialBadgeSvg": "<svg viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" role=\"img\" aria-label=\"Island Recruit\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"50,4 92,26 92,74 50,96 8,74 8,26\" fill=\"#0EA5A4\" stroke=\"#0D2238\" stroke-width=\"4\"/><polygon points=\"50,12 84,30 84,70 50,88 16,70 16,30\" fill=\"#0D2238\" fill-opacity=\"0.18\"/><circle cx=\"50\" cy=\"46\" r=\"22\" fill=\"#FFFFFF\" stroke=\"#FACC15\" stroke-width=\"3.5\"/><text x=\"50\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#0D2238\">🎓</text><rect x=\"20\" y=\"72\" width=\"60\" height=\"16\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#0D2238\" stroke-width=\"1.5\"/><text x=\"50\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"900\" fill=\"#0D2238\">TUT</text></svg>"
};
