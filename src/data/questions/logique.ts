import type { Question } from "@/types/domain";

export const LOGIQUE_QUESTIONS: Question[] = [
  // ==========================================
  // TRAINING POOL (10 questions, 2 diagnostic)
  // ==========================================
  {
    id: "TR-LOG-01",
    pool: "training",
    isDiagnostic: true,
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 1,
    prompt: "Quel nombre complète la série :  282 — 444 — 525 — 606 — ?",
    choices: ["353", "453", "363", "717", "291"],
    correctIndex: 2,
    hint: "Observe à la fois la symétrie de chaque nombre et la somme de ses trois chiffres.",
    explanation:
      "Tous les nombres de la série réunissent deux propriétés : ils sont palindromes (identiques à l’envers) ET la somme de leurs chiffres vaut 12 (2+8+2 = 12 ; 4+4+4 = 12 ; 5+2+5 = 12 ; 6+0+6 = 12). Seul 363 vérifie les deux (3+6+3 = 12 et symétrique).",
    shortMethod: "Palindrome + somme des chiffres = 12 → seul 363 convient.",
    traps: [
      {
        choiceIndex: 0,
        tag: "logique-critere-incomplet",
        label: "Un seul critère vérifié",
        explanation:
          "353 est bien un palindrome, mais 3 + 5 + 3 = 11 (et non 12). Il fallait vérifier les deux propriétés.",
      },
      {
        choiceIndex: 1,
        tag: "logique-critere-incomplet",
        label: "Un seul critère vérifié",
        explanation:
          "4 + 5 + 3 vaut bien 12, mais 453 n’est pas un palindrome.",
      },
    ],
    variantGroup: "log-critere-somme",
  },
  {
    id: "TR-LOG-02",
    pool: "training",
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 1,
    prompt: "Quelle lettre complète la série :  B — E — H — K — ?",
    choices: ["L", "M", "N", "O", "P"],
    correctIndex: 2,
    hint: "Traduis chaque lettre en son rang dans l’alphabet (A = 1, B = 2...).",
    explanation:
      "Les rangs alphabétiques sont B(2), E(5), H(8), K(11) : on ajoute 3 à chaque étape. 11 + 3 = 14, qui correspond à la lettre N.",
    shortMethod: "Rangs +3 : 2 → 5 → 8 → 11 → 14 (N).",
    traps: [
      {
        choiceIndex: 1,
        tag: "logique-critere-incomplet",
        label: "Erreur de décalage d’un rang",
        explanation: "M est au rang 13 (+2 après K) ; il fallait avancer de +3 jusqu’à N (14).",
      },
    ],
  },
  {
    id: "TR-LOG-03",
    pool: "training",
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 2,
    prompt: "Quel nombre complète la série :  14 — 28 — 23 — 46 — 41 — ?",
    choices: ["36", "77", "80", "82", "84"],
    correctIndex: 3,
    hint: "Regarde l’opération entre le 1er et le 2e nombre, puis entre le 2e et le 3e.",
    explanation:
      "La série alterne deux opérations simples : ×2 puis −5. On a 14 × 2 = 28 ; 28 − 5 = 23 ; 23 × 2 = 46 ; 46 − 5 = 41 ; donc 41 × 2 = 82.",
    shortMethod: "Alternance ×2 / −5 → 41 × 2 = 82.",
    traps: [
      {
        choiceIndex: 0,
        tag: "logique-critere-incomplet",
        label: "Répétition de la dernière opération",
        explanation: "36 vient de 41 − 5 : après −5, c’est le tour de ×2 (82).",
      },
    ],
  },
  {
    id: "TR-LOG-04",
    pool: "training",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 2,
    prompt:
      "Double série (intersection) :\n• Série 1 : 314 — 527 — 448\n• Série 2 : 246 — 482 — 628\nQuel nombre appartient à la fois à la Série 1 et à la Série 2 ?",
    choices: ["248", "358", "268", "469", "134"],
    correctIndex: 2,
    hint: "Dans la Série 1, additionne les deux premiers chiffres ; dans la Série 2, observe la parité de chaque chiffre.",
    explanation:
      "Série 1 : le 1er chiffre + le 2e chiffre = le 3e chiffre (3+1=4 ; 5+2=7 ; 4+4=8). Série 2 : tous les chiffres sont pairs. Seul 268 vérifie les deux règles (2+6=8 et chiffres tous pairs).",
    shortMethod: "S1 : d1 + d2 = d3 ; S2 : chiffres tous pairs → 268.",
    traps: [
      {
        choiceIndex: 0,
        tag: "logique-intersection-partielle",
        label: "Une seule des deux séries vérifiée",
        explanation:
          "248 a bien tous ses chiffres pairs (Série 2), mais 2 + 4 = 6 ≠ 8 (échoue à la Série 1).",
      },
      {
        choiceIndex: 1,
        tag: "logique-intersection-partielle",
        label: "Une seule des deux séries vérifiée",
        explanation:
          "358 vérifie 3 + 5 = 8 (Série 1), mais 3 et 5 sont impairs (échoue à la Série 2).",
      },
    ],
    variantGroup: "log-double-serie",
  },
  {
    id: "TR-LOG-05",
    pool: "training",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 2,
    prompt:
      "Double série (intersection) :\n• Série 1 : A17 — E42 — I59\n• Série 2 : B24 — K36 — R48\nQuel bloc appartient simultanément aux deux séries ?",
    choices: ["O30", "M60", "U60", "E54", "T72"],
    correctIndex: 2,
    hint: "Isole le point commun des lettres dans la Série 1, puis le point commun des nombres dans la Série 2.",
    explanation:
      "Série 1 : chaque bloc commence par une voyelle (A, E, I). Série 2 : chaque nombre est un multiple de 12 (24, 36, 48). Seul U60 commence par une voyelle et possède un multiple de 12 (60 = 5 × 12).",
    shortMethod: "S1 : voyelle ; S2 : multiple de 12 → U60.",
    traps: [
      {
        choiceIndex: 0,
        tag: "logique-intersection-partielle",
        label: "Une seule des deux séries vérifiée",
        explanation: "O est une voyelle (Série 1), mais 30 n’est pas un multiple de 12.",
      },
      {
        choiceIndex: 1,
        tag: "logique-intersection-partielle",
        label: "Une seule des deux séries vérifiée",
        explanation: "60 est multiple de 12 (Série 2), mais M est une consonne.",
      },
    ],
    variantGroup: "log-double-serie",
  },
  {
    id: "TR-LOG-06",
    pool: "training",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 3,
    prompt:
      "Double série (intersection) :\n• Série 1 : D4 — G7 — M13\n• Série 2 : B15 — F25 — K35\nQuel bloc vérifie à la fois la règle de la Série 1 et celle de la Série 2 ?",
    choices: ["O15", "N15", "P16", "J10", "S25"],
    correctIndex: 0,
    hint: "Compare chaque lettre à son rang dans l’alphabet dans la Série 1, et observe le chiffre des unités dans la Série 2.",
    explanation:
      "Série 1 : le nombre est le rang exact de la lettre (D=4, G=7, M=13). Série 2 : le nombre se termine par 5. O est la 15e lettre et 15 se termine par 5 : seul O15 valide les deux règles.",
    shortMethod: "S1 : rang(lettre) = nombre ; S2 : termine par 5 → O15.",
    traps: [
      {
        choiceIndex: 1,
        tag: "logique-intersection-partielle",
        label: "Rang alphabétique décalé",
        explanation: "15 finit bien par 5, mais N est la 14e lettre (pas la 15e).",
      },
      {
        choiceIndex: 2,
        tag: "logique-intersection-partielle",
        label: "Une seule des deux séries vérifiée",
        explanation: "P est bien la 16e lettre (Série 1), mais 16 ne se termine pas par 5.",
      },
    ],
  },
  {
    id: "TR-LOG-07",
    pool: "training",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 1,
    prompt:
      "Observez la progression des trois figures ci-dessous. Quelle figure complète logiquement la série ?",
    visual: {
      layout: "sequence",
      caption: "Suivez le déplacement du point bleu autour de la croix centrale.",
      promptTiles: [
        {
          kind: "grid3x3",
          cells: [
            { row: 0, col: 0, token: "dot-cobalt" },
            { row: 1, col: 1, token: "cross-ink" },
          ],
          ariaLabel: "Figure 1 : point bleu en haut à gauche, croix au centre",
        },
        {
          kind: "grid3x3",
          cells: [
            { row: 0, col: 1, token: "dot-cobalt" },
            { row: 1, col: 1, token: "cross-ink" },
          ],
          ariaLabel: "Figure 2 : point bleu en haut au milieu, croix au centre",
        },
        {
          kind: "grid3x3",
          cells: [
            { row: 0, col: 2, token: "dot-cobalt" },
            { row: 1, col: 1, token: "cross-ink" },
          ],
          ariaLabel: "Figure 3 : point bleu en haut à droite, croix au centre",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 2, token: "dot-cobalt" },
          { row: 1, col: 1, token: "cross-ink" },
        ],
        ariaLabel: "Choix A : point bleu en bas à droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 1, col: 0, token: "dot-cobalt" },
          { row: 1, col: 1, token: "cross-ink" },
        ],
        ariaLabel: "Choix B : point bleu au milieu à gauche",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 1, col: 2, token: "dot-cobalt" },
          { row: 1, col: 1, token: "cross-ink" },
        ],
        ariaLabel: "Choix C : point bleu au milieu à droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 0, col: 1, token: "dot-cobalt" },
          { row: 1, col: 1, token: "cross-ink" },
        ],
        ariaLabel: "Choix D : point bleu en haut au milieu",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 1, token: "dot-cobalt" },
          { row: 1, col: 1, token: "cross-ink" },
        ],
        ariaLabel: "Choix E : point bleu en bas au milieu",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 2,
    hint: "Le point bleu longe le bord extérieur case par case dans le sens des aiguilles d’une montre.",
    explanation:
      "La croix reste fixe au centre tandis que le point bleu avance d’une case dans le sens horaire le long du bord : haut-gauche → haut-milieu → haut-droite → milieu-droite (Figure C).",
    shortMethod: "Périmètre sens horaire (+1 case) : après haut-droite vient milieu-droite (C).",
    traps: [
      {
        choiceIndex: 1,
        tag: "logique-sens-rotation",
        label: "Inversion du sens de déplacement",
        explanation:
          "Milieu-gauche correspond au côté opposé (sens antihoraire depuis haut-gauche) ; le mouvement suit le bord vers la droite puis descend à droite.",
      },
    ],
  },
  {
    id: "TR-LOG-08",
    pool: "training",
    isDiagnostic: true,
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 2,
    prompt:
      "Quelle figure poursuit exactement la transformation du cadran (orientation de l’aiguille et couleur du centre) ?",
    visual: {
      layout: "sequence",
      caption: "Observez séparément l’angle de l’aiguille et le disque central.",
      promptTiles: [
        {
          kind: "clockDial",
          primaryPos: 0,
          centerFill: "none",
          ariaLabel: "Cadran 1 : aiguille à 12h, centre blanc",
        },
        {
          kind: "clockDial",
          primaryPos: 2,
          centerFill: "cobalt",
          ariaLabel: "Cadran 2 : aiguille à 3h, centre bleu",
        },
        {
          kind: "clockDial",
          primaryPos: 4,
          centerFill: "none",
          ariaLabel: "Cadran 3 : aiguille à 6h, centre blanc",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "clockDial",
        primaryPos: 6,
        centerFill: "none",
        ariaLabel: "Choix A : aiguille à 9h, centre blanc",
      },
      {
        kind: "clockDial",
        primaryPos: 2,
        centerFill: "cobalt",
        ariaLabel: "Choix B : aiguille à 3h, centre bleu",
      },
      {
        kind: "clockDial",
        primaryPos: 6,
        centerFill: "cobalt",
        ariaLabel: "Choix C : aiguille à 9h, centre bleu",
      },
      {
        kind: "clockDial",
        primaryPos: 5,
        centerFill: "cobalt",
        ariaLabel: "Choix D : aiguille à 7h30 (sud-ouest), centre bleu",
      },
      {
        kind: "clockDial",
        primaryPos: 0,
        centerFill: "cobalt",
        ariaLabel: "Choix E : aiguille à 12h, centre bleu",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 2,
    hint: "Note d’abord l’angle entre deux étapes (12h → 3h → 6h), puis l’alternance blanc / bleu au centre.",
    explanation:
      "Deux règles indépendantes : l’aiguille tourne de +90° dans le sens horaire (12h → 3h → 6h → 9h), et le centre alterne blanc → bleu → blanc → bleu. Seule la Figure C réunit 9h et centre bleu.",
    shortMethod: "Aiguille +90° horaire (9h) + centre alterné (bleu) → C.",
    traps: [
      {
        choiceIndex: 0,
        tag: "logique-critere-incomplet",
        label: "Oubli du second paramètre visuel",
        explanation:
          "L’aiguille est bien à 9h, mais tu as oublié l’alternance du centre (blanc → bleu → blanc → bleu).",
      },
      {
        choiceIndex: 1,
        tag: "logique-sens-rotation",
        label: "Inversion du sens de rotation",
        explanation:
          "3h correspond à un quart de tour antihoraire depuis 6h, alors que l’aiguille tourne dans le sens horaire.",
      },
    ],
    variantGroup: "log-spatiale-rotations",
  },
  {
    id: "TR-LOG-09",
    pool: "training",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 2,
    prompt:
      "Trois paramètres évoluent d’une figure à l’autre (forme, point satellite, nombre de traits). Quelle figure vient en 4e position ?",
    visual: {
      layout: "sequence",
      caption: "Vérifiez la forme, la position du point bleu et le nombre de traits.",
      promptTiles: [
        {
          kind: "nestedShape",
          outer: "circle",
          satellite: "N",
          satelliteColor: "cobalt",
          barCount: 1,
          ariaLabel: "Figure 1 : cercle, point bleu en haut, 1 trait",
        },
        {
          kind: "nestedShape",
          outer: "square",
          satellite: "E",
          satelliteColor: "cobalt",
          barCount: 2,
          ariaLabel: "Figure 2 : carré, point bleu à droite, 2 traits",
        },
        {
          kind: "nestedShape",
          outer: "triangle",
          satellite: "S",
          satelliteColor: "cobalt",
          barCount: 3,
          ariaLabel: "Figure 3 : triangle, point bleu en bas, 3 traits",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "nestedShape",
        outer: "circle",
        satellite: "E",
        satelliteColor: "cobalt",
        barCount: 4,
        ariaLabel: "Choix A : cercle, point bleu à droite, 4 traits",
      },
      {
        kind: "nestedShape",
        outer: "circle",
        satellite: "W",
        satelliteColor: "cobalt",
        barCount: 3,
        ariaLabel: "Choix B : cercle, point bleu à gauche, 3 traits",
      },
      {
        kind: "nestedShape",
        outer: "square",
        satellite: "W",
        satelliteColor: "cobalt",
        barCount: 4,
        ariaLabel: "Choix C : carré, point bleu à gauche, 4 traits",
      },
      {
        kind: "nestedShape",
        outer: "circle",
        satellite: "W",
        satelliteColor: "cobalt",
        barCount: 4,
        ariaLabel: "Choix D : cercle, point bleu à gauche, 4 traits",
      },
      {
        kind: "nestedShape",
        outer: "triangle",
        satellite: "W",
        satelliteColor: "cobalt",
        barCount: 4,
        ariaLabel: "Choix E : triangle, point bleu à gauche, 4 traits",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 3,
    hint: "Isole chaque paramètre : cycle des formes (3), rotation du point (+90° horaire), nombre de traits (+1).",
    explanation:
      "1) Formes en cycle de 3 : cercle → carré → triangle → cercle. 2) Point satellite +90° horaire : Haut → Droite → Bas → Gauche. 3) Traits : 1 → 2 → 3 → 4. Seule la Figure D vérifie les trois.",
    shortMethod: "Cycle cercle + point à gauche + 4 traits → D.",
    traps: [
      {
        choiceIndex: 0,
        tag: "logique-sens-rotation",
        label: "Sens de rotation inversé",
        explanation:
          "Après Haut → Droite → Bas, le point bleu continue dans le sens horaire vers la Gauche, pas vers la Droite.",
      },
      {
        choiceIndex: 1,
        tag: "logique-critere-incomplet",
        label: "Oubli du compteur de traits",
        explanation:
          "Forme et point sont justes, mais le nombre de traits progresse (1, 2, 3 → 4).",
      },
    ],
    variantGroup: "log-spatiale-rotations",
  },
  {
    id: "TR-LOG-10",
    pool: "training",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 3,
    prompt:
      "Deux symboles se déplacent indépendamment le long du bord de la grille 3×3. Quelle figure complète la série ?",
    visual: {
      layout: "sequence",
      caption: "Suivez séparément le point bleu et le carré noir.",
      promptTiles: [
        {
          kind: "grid3x3",
          cells: [
            { row: 0, col: 0, token: "dot-cobalt" },
            { row: 1, col: 0, token: "square-ink" },
          ],
          ariaLabel: "Figure 1 : point bleu en haut-gauche, carré noir au milieu-gauche",
        },
        {
          kind: "grid3x3",
          cells: [
            { row: 0, col: 2, token: "dot-cobalt" },
            { row: 2, col: 0, token: "square-ink" },
          ],
          ariaLabel: "Figure 2 : point bleu en haut-droite, carré noir en bas-gauche",
        },
        {
          kind: "grid3x3",
          cells: [
            { row: 2, col: 2, token: "dot-cobalt" },
            { row: 2, col: 1, token: "square-ink" },
          ],
          ariaLabel: "Figure 3 : point bleu en bas-droite, carré noir en bas-milieu",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 0, token: "dot-cobalt" },
          { row: 2, col: 2, token: "square-ink" },
        ],
        ariaLabel: "Choix A : point bleu en bas-gauche, carré noir en bas-droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 0, token: "dot-cobalt" },
          { row: 1, col: 2, token: "square-ink" },
        ],
        ariaLabel: "Choix B : point bleu en bas-gauche, carré noir au milieu-droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 0, col: 0, token: "dot-cobalt" },
          { row: 2, col: 2, token: "square-ink" },
        ],
        ariaLabel: "Choix C : point bleu en haut-gauche, carré noir en bas-droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 1, token: "dot-cobalt" },
          { row: 2, col: 2, token: "square-ink" },
        ],
        ariaLabel: "Choix D : point bleu en bas-milieu, carré noir en bas-droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 0, token: "dot-cobalt" },
          { row: 2, col: 1, token: "square-ink" },
        ],
        ariaLabel: "Choix E : point bleu en bas-gauche, carré noir en bas-milieu",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 0,
    hint: "Le point bleu saute de coin en coin dans le sens horaire ; le carré noir avance d’une seule case dans le sens inverse.",
    explanation:
      "Point bleu : +2 cases horaire (coin haut-gauche → haut-droite → bas-droite → bas-gauche). Carré noir : +1 case antihoraire (milieu-gauche → bas-gauche → bas-milieu → bas-droite). Seule la Figure A place les deux symboles exactement là.",
    shortMethod: "Bleu saute de coin (+2 horaire → bas-gauche) ; Noir +1 antihoraire (bas-droite) → A.",
  },

  // ==========================================
  // EXAM POOL (15 questions — STRICTLY SEPARATE)
  // ==========================================
  {
    id: "EX-LOG-01",
    pool: "exam",
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 1,
    prompt: "Quel nombre complète la série :  4 — 9 — 16 — 25 — 36 — ?",
    choices: ["42", "45", "48", "49", "52"],
    correctIndex: 3,
    hint: "Reconnais des carrés parfaits consécutifs.",
    explanation:
      "Ce sont les carrés des entiers consécutifs : 2²=4, 3²=9, 4²=16, 5²=25, 6²=36, puis 7² = 49.",
    shortMethod: "Carrés consécutifs : 7² = 49.",
  },
  {
    id: "EX-LOG-02",
    pool: "exam",
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 1,
    prompt: "Quelle lettre complète la série :  A — C — F — J — O — ?",
    choices: ["S", "T", "U", "V", "W"],
    correctIndex: 2,
    hint: "Calcule les écarts entre les rangs : +2, +3, +4...",
    explanation:
      "Rangs : A(1), C(3, +2), F(6, +3), J(10, +4), O(15, +5). L’écart suivant est +6 : 15 + 6 = 21 → U.",
    shortMethod: "Écarts +2, +3, +4, +5, +6 → 15 + 6 = 21 (U).",
  },
  {
    id: "EX-LOG-03",
    pool: "exam",
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 2,
    prompt: "Quel nombre complète la série :  236 — 248 — 326 — 414 — ?",
    choices: ["235", "339", "426", "516", "259"],
    correctIndex: 1,
    hint: "Multiplie les deux premiers chiffres de chaque nombre.",
    explanation:
      "Dans chaque nombre, le produit des deux premiers chiffres donne le troisième : 2×3 = 6, 2×4 = 8, 3×2 = 6, 4×1 = 4. Seul 339 vérifie cette règle (3×3 = 9).",
    shortMethod: "d1 × d2 = d3 → 3 × 3 = 9 (339).",
  },
  {
    id: "EX-LOG-04",
    pool: "exam",
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 2,
    prompt: "Quel nombre complète la série :  3 — 7 — 15 — 31 — 63 — ?",
    choices: ["95", "124", "126", "127", "129"],
    correctIndex: 3,
    hint: "Compare chaque terme au double du précédent.",
    explanation:
      "Chaque terme suit la règle (×2 + 1) : 3×2+1 = 7 ; 7×2+1 = 15 ; 15×2+1 = 31 ; 31×2+1 = 63 ; 63×2+1 = 127.",
    shortMethod: "×2 + 1 : 63 × 2 + 1 = 127.",
  },
  {
    id: "EX-LOG-05",
    pool: "exam",
    subtest: "logique",
    skillId: "log-serie-critere",
    difficulty: 3,
    prompt: "Quel groupe de lettres complète la série :  AZ — CX — EV — GT — ?",
    choices: ["IR", "IQ", "HR", "IS", "JR"],
    correctIndex: 0,
    hint: "Traite séparément la première lettre (qui avance) et la seconde (qui recule).",
    explanation:
      "1re lettre (+2) : A(1), C(3), E(5), G(7) → I(9). 2e lettre (−2) : Z(26), X(24), V(22), T(20) → R(18). La paire attendue est IR.",
    shortMethod: "1re lettre +2 (I), 2e lettre −2 (R) → IR.",
  },
  {
    id: "EX-LOG-06",
    pool: "exam",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 1,
    prompt:
      "Double série (intersection) :\n• Série 1 : 125 — 365 — 745\n• Série 2 : 246 — 138 — 327\nQuel nombre appartient à la fois à la Série 1 et à la Série 2 ?",
    choices: ["245", "345", "363", "455", "534"],
    correctIndex: 1,
    hint: "Série 1 : regarde le chiffre des unités. Série 2 : additionne les trois chiffres.",
    explanation:
      "Série 1 : tous les nombres se terminent par 5. Série 2 : la somme des trois chiffres vaut 12 (2+4+6 = 12 ; 1+3+8 = 12 ; 3+2+7 = 12). Seul 345 réunit les deux (termine par 5 et 3+4+5 = 12).",
    shortMethod: "S1 : finit par 5 ; S2 : somme des chiffres = 12 → 345.",
    traps: [
      {
        choiceIndex: 0,
        tag: "logique-intersection-partielle",
        label: "Une seule série vérifiée",
        explanation: "245 finit par 5, mais 2 + 4 + 5 = 11 ≠ 12.",
      },
    ],
  },
  {
    id: "EX-LOG-07",
    pool: "exam",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 2,
    prompt:
      "Double série (intersection) :\n• Série 1 : 414 — 623 — 842\n• Série 2 : 251 — 456 — 758\nQuel nombre appartient simultanément aux deux séries ?",
    choices: ["551", "652", "933", "854", "717"],
    correctIndex: 0,
    hint: "Série 1 : multiplie les deux derniers chiffres. Série 2 : observe le chiffre central.",
    explanation:
      "Série 1 : le 1er chiffre vaut le produit des deux suivants (4 = 1×4 ; 6 = 2×3 ; 8 = 4×2). Série 2 : le chiffre du milieu vaut 5. Seul 551 vérifie les deux règles (5 = 5×1 et chiffre central 5).",
    shortMethod: "S1 : d1 = d2 × d3 ; S2 : chiffre central = 5 → 551.",
  },
  {
    id: "EX-LOG-08",
    pool: "exam",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 2,
    prompt:
      "Double série (intersection) :\n• Série 1 : B2 — F6 — K11\n• Série 2 : A8 — C16 — G24\nQuel bloc vérifie simultanément la règle de la Série 1 et celle de la Série 2 ?",
    choices: ["H8", "G8", "O16", "L12", "W24"],
    correctIndex: 0,
    hint: "Série 1 : relie chaque lettre à son rang alphabétique. Série 2 : regarde les multiples de 8.",
    explanation:
      "Série 1 : le nombre est le rang exact de la lettre (B=2, F=6, K=11). Série 2 : le nombre est un multiple de 8 (8, 16, 24). Parmi les choix, G=7, O=15, W=23 échouent à S1 et L12 échoue à S2 ; seul H8 (H=8, multiple de 8) valide les deux.",
    shortMethod: "S1 : rang = nombre ; S2 : multiple de 8 → H8.",
  },
  {
    id: "EX-LOG-09",
    pool: "exam",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 3,
    prompt:
      "Double série (intersection) :\n• Série 1 : 19 — 28 — 37\n• Série 2 : 29 — 41 — 53\nQuel nombre vérifie simultanément les deux règles ?",
    choices: ["46", "64", "73", "82", "91"],
    correctIndex: 2,
    hint: "Série 1 : somme des chiffres. Série 2 : nombres premiers (attention à 91 = 7 × 13).",
    explanation:
      "Série 1 : la somme des chiffres vaut 10 (1+9, 2+8, 3+7). Série 2 : nombres premiers (29, 41, 53). Parmi les choix, 46, 64, 82 sont pairs et 91 = 7 × 13 n’est pas premier : seul 73 est premier.",
    shortMethod: "Somme = 10 et nombre premier (91 = 7×13) → 73.",
  },
  {
    id: "EX-LOG-10",
    pool: "exam",
    subtest: "logique",
    skillId: "log-intersection",
    difficulty: 3,
    prompt:
      "Double série (intersection) :\n• Série 1 : PAR — MER — SUR\n• Série 2 : VOL — SON — MOT\nQuel mot de trois lettres vérifie à la fois le critère de la Série 1 et celui de la Série 2 ?",
    choices: ["COR", "CAR", "COL", "MUR", "TON"],
    correctIndex: 0,
    hint: "Série 1 : regarde la dernière lettre. Série 2 : regarde la lettre du milieu.",
    explanation:
      "Série 1 : tous les mots se terminent par R. Série 2 : tous ont la lettre O au centre. Seul COR possède un O au centre et se termine par R.",
    shortMethod: "S1 : finit par R ; S2 : O au milieu → COR.",
  },
  {
    id: "EX-LOG-11",
    pool: "exam",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 1,
    prompt: "Quelle figure complète la rotation du cadran ci-dessous ?",
    visual: {
      layout: "sequence",
      caption: "Observez l’angle de déplacement de l’aiguille entre deux étapes.",
      promptTiles: [
        {
          kind: "clockDial",
          primaryPos: 0,
          centerFill: "ink",
          ariaLabel: "Cadran 1 : aiguille à 12h (N)",
        },
        {
          kind: "clockDial",
          primaryPos: 1,
          centerFill: "ink",
          ariaLabel: "Cadran 2 : aiguille au nord-est",
        },
        {
          kind: "clockDial",
          primaryPos: 2,
          centerFill: "ink",
          ariaLabel: "Cadran 3 : aiguille à 3h (E)",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "clockDial",
        primaryPos: 3,
        centerFill: "ink",
        ariaLabel: "Choix A : aiguille au sud-est",
      },
      {
        kind: "clockDial",
        primaryPos: 4,
        centerFill: "ink",
        ariaLabel: "Choix B : aiguille à 6h (S)",
      },
      {
        kind: "clockDial",
        primaryPos: 7,
        centerFill: "ink",
        ariaLabel: "Choix C : aiguille au nord-ouest",
      },
      {
        kind: "clockDial",
        primaryPos: 5,
        centerFill: "ink",
        ariaLabel: "Choix D : aiguille au sud-ouest",
      },
      {
        kind: "clockDial",
        primaryPos: 6,
        centerFill: "ink",
        ariaLabel: "Choix E : aiguille à 9h (O)",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 0,
    hint: "Chaque étape correspond à un huitième de tour (+45°) dans le sens horaire.",
    explanation:
      "L’aiguille avance de +45° dans le sens horaire : N (0) → NE (1) → E (2) → SE (3), soit la Figure A.",
    shortMethod: "+45° horaire : après Est vient Sud-Est (A).",
  },
  {
    id: "EX-LOG-12",
    pool: "exam",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 2,
    prompt:
      "Dans cette matrice 2×2, la même transformation fait passer de la colonne gauche à la colonne droite. Quelle figure complète la case manquante ?",
    visual: {
      layout: "matrix2x2",
      caption:
        "Comparez la ligne du haut (1 → 2) puis appliquez exactement la même transformation à la ligne du bas (3 → ?).",
      promptTiles: [
        {
          kind: "nestedShape",
          outer: "square",
          outerFill: "none",
          inner: "circle",
          innerFill: "cobalt",
          satellite: "N",
          satelliteColor: "ink",
          ariaLabel: "Case 1 : grand carré blanc, petit cercle bleu, point en haut",
        },
        {
          kind: "nestedShape",
          outer: "circle",
          outerFill: "cobalt",
          inner: "square",
          innerFill: "none",
          satellite: "S",
          satelliteColor: "ink",
          ariaLabel: "Case 2 : grand cercle bleu, petit carré blanc, point en bas",
        },
        {
          kind: "nestedShape",
          outer: "triangle",
          outerFill: "none",
          inner: "diamond",
          innerFill: "cobalt",
          satellite: "E",
          satelliteColor: "ink",
          ariaLabel: "Case 3 : grand triangle blanc, petit losange bleu, point à droite",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "nestedShape",
        outer: "diamond",
        outerFill: "cobalt",
        inner: "triangle",
        innerFill: "none",
        satellite: "E",
        satelliteColor: "ink",
        ariaLabel: "Choix A : grand losange bleu, petit triangle blanc, point à droite",
      },
      {
        kind: "nestedShape",
        outer: "diamond",
        outerFill: "none",
        inner: "triangle",
        innerFill: "cobalt",
        satellite: "W",
        satelliteColor: "ink",
        ariaLabel: "Choix B : grand losange blanc, petit triangle bleu, point à gauche",
      },
      {
        kind: "nestedShape",
        outer: "diamond",
        outerFill: "cobalt",
        inner: "triangle",
        innerFill: "none",
        satellite: "W",
        satelliteColor: "ink",
        ariaLabel: "Choix C : grand losange bleu, petit triangle blanc, point à gauche",
      },
      {
        kind: "nestedShape",
        outer: "triangle",
        outerFill: "cobalt",
        inner: "diamond",
        innerFill: "none",
        satellite: "W",
        satelliteColor: "ink",
        ariaLabel: "Choix D : grand triangle bleu, petit losange blanc, point à gauche",
      },
      {
        kind: "nestedShape",
        outer: "diamond",
        outerFill: "cobalt",
        inner: "circle",
        innerFill: "none",
        satellite: "W",
        satelliteColor: "ink",
        ariaLabel: "Choix E : grand losange bleu, petit cercle blanc, point à gauche",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 2,
    hint: "Regarde comment la forme extérieure et la forme intérieure s’échangent, ainsi que la position du point.",
    explanation:
      "De gauche à droite : les deux formes s’échangent avec leur couleur (grand blanc + petit bleu → grand bleu + petit blanc) et le point passe au côté opposé (Haut → Bas, donc Droite → Gauche). Seule la Figure C applique intégralement ces deux règles.",
    shortMethod: "Échange complet (losange bleu dehors, triangle blanc dedans) + point opposé (Gauche) → C.",
  },
  {
    id: "EX-LOG-13",
    pool: "exam",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 2,
    prompt:
      "Sur ce cadran, l’aiguille et le secteur teinté tournent chacun selon leur propre règle. Quelle figure complète la suite ?",
    visual: {
      layout: "sequence",
      caption: "Observez séparément le sens de l’aiguille et le sens du secteur coloré.",
      promptTiles: [
        {
          kind: "clockDial",
          primaryPos: 0,
          shadedSector: 7,
          centerFill: "ink",
          ariaLabel: "Cadran 1 : aiguille à 12h, secteur nord-ouest teinté",
        },
        {
          kind: "clockDial",
          primaryPos: 2,
          shadedSector: 6,
          centerFill: "ink",
          ariaLabel: "Cadran 2 : aiguille à 3h, secteur ouest teinté",
        },
        {
          kind: "clockDial",
          primaryPos: 4,
          shadedSector: 5,
          centerFill: "ink",
          ariaLabel: "Cadran 3 : aiguille à 6h, secteur sud-ouest teinté",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "clockDial",
        primaryPos: 6,
        shadedSector: 6,
        centerFill: "ink",
        ariaLabel: "Choix A : aiguille à 9h, secteur ouest teinté",
      },
      {
        kind: "clockDial",
        primaryPos: 6,
        shadedSector: 4,
        centerFill: "ink",
        ariaLabel: "Choix B : aiguille à 9h, secteur sud teinté",
      },
      {
        kind: "clockDial",
        primaryPos: 2,
        shadedSector: 4,
        centerFill: "ink",
        ariaLabel: "Choix C : aiguille à 3h, secteur sud teinté",
      },
      {
        kind: "clockDial",
        primaryPos: 6,
        shadedSector: 3,
        centerFill: "ink",
        ariaLabel: "Choix D : aiguille à 9h, secteur sud-est teinté",
      },
      {
        kind: "clockDial",
        primaryPos: 5,
        shadedSector: 4,
        centerFill: "ink",
        ariaLabel: "Choix E : aiguille au sud-ouest, secteur sud teinté",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 1,
    hint: "L’aiguille avance de +90° horaire ; le secteur recule de 1 cran dans le sens antihoraire.",
    explanation:
      "Aiguille : +90° horaire (12h → 3h → 6h → 9h). Secteur teinté : −45° antihoraire (NW → W → SW → S). La Figure B est la seule à réunir 9h et secteur Sud.",
    shortMethod: "Aiguille à 9h (+90° horaire) + secteur Sud (−45° antihoraire) → B.",
  },
  {
    id: "EX-LOG-14",
    pool: "exam",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 3,
    prompt:
      "Observez l’orientation et le nombre de points noirs et bleus sur ces dominos. Quel domino complète la série ?",
    visual: {
      layout: "sequence",
      caption: "Vérifiez l’orientation du domino ainsi que chaque moitié séparément.",
      promptTiles: [
        {
          kind: "splitTile",
          orientation: "vertical",
          first: { shape: "dots", count: 1, fill: "ink" },
          second: { shape: "dots", count: 5, fill: "cobalt" },
          ariaLabel: "Domino 1 : vertical, 1 point noir en haut, 5 points bleus en bas",
        },
        {
          kind: "splitTile",
          orientation: "horizontal",
          first: { shape: "dots", count: 2, fill: "ink" },
          second: { shape: "dots", count: 4, fill: "cobalt" },
          ariaLabel: "Domino 2 : horizontal, 2 points noirs à gauche, 4 points bleus à droite",
        },
        {
          kind: "splitTile",
          orientation: "vertical",
          first: { shape: "dots", count: 3, fill: "ink" },
          second: { shape: "dots", count: 3, fill: "cobalt" },
          ariaLabel: "Domino 3 : vertical, 3 points noirs en haut, 3 points bleus en bas",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "splitTile",
        orientation: "vertical",
        first: { shape: "dots", count: 4, fill: "ink" },
        second: { shape: "dots", count: 2, fill: "cobalt" },
        ariaLabel: "Choix A : vertical, 4 points noirs, 2 points bleus",
      },
      {
        kind: "splitTile",
        orientation: "horizontal",
        first: { shape: "dots", count: 4, fill: "ink" },
        second: { shape: "dots", count: 3, fill: "cobalt" },
        ariaLabel: "Choix B : horizontal, 4 points noirs, 3 points bleus",
      },
      {
        kind: "splitTile",
        orientation: "horizontal",
        first: { shape: "dots", count: 2, fill: "ink" },
        second: { shape: "dots", count: 4, fill: "cobalt" },
        ariaLabel: "Choix C : horizontal, 2 points noirs, 4 points bleus",
      },
      {
        kind: "splitTile",
        orientation: "horizontal",
        first: { shape: "dots", count: 4, fill: "ink" },
        second: { shape: "dots", count: 2, fill: "cobalt" },
        ariaLabel: "Choix D : horizontal, 4 points noirs, 2 points bleus",
      },
      {
        kind: "splitTile",
        orientation: "horizontal",
        first: { shape: "dots", count: 5, fill: "ink" },
        second: { shape: "dots", count: 1, fill: "cobalt" },
        ariaLabel: "Choix E : horizontal, 5 points noirs, 1 point bleu",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 3,
    hint: "L’orientation alterne vertical/horizontal, les points noirs augmentent de +1 et les points bleus diminuent de −1.",
    explanation:
      "1) Orientation alternée : vertical → horizontal → vertical → horizontal. 2) Points noirs : 1 → 2 → 3 → 4. 3) Points bleus : 5 → 4 → 3 → 2 (somme toujours égale à 6). Seule la Figure D vérifie ces trois règles.",
    shortMethod: "Horizontal + 4 noirs + 2 bleus → D.",
  },
  {
    id: "EX-LOG-15",
    pool: "exam",
    subtest: "logique",
    skillId: "log-spatiale",
    difficulty: 3,
    prompt:
      "L’ensemble de la grille 3×3 subit la même transformation rigide à chaque étape. Quelle grille vient en 4e position ?",
    visual: {
      layout: "sequence",
      caption: "Suivez l’ensemble des trois symboles comme un bloc solidaire.",
      promptTiles: [
        {
          kind: "grid3x3",
          cells: [
            { row: 0, col: 0, token: "dot-cobalt" },
            { row: 0, col: 1, token: "square-ink" },
            { row: 2, col: 0, token: "triangle-ink" },
          ],
          ariaLabel: "Grille 1 : point bleu (0,0), carré noir (0,1), triangle (2,0)",
        },
        {
          kind: "grid3x3",
          cells: [
            { row: 0, col: 2, token: "dot-cobalt" },
            { row: 1, col: 2, token: "square-ink" },
            { row: 0, col: 0, token: "triangle-ink" },
          ],
          ariaLabel: "Grille 2 : point bleu (0,2), carré noir (1,2), triangle (0,0)",
        },
        {
          kind: "grid3x3",
          cells: [
            { row: 2, col: 2, token: "dot-cobalt" },
            { row: 2, col: 1, token: "square-ink" },
            { row: 0, col: 2, token: "triangle-ink" },
          ],
          ariaLabel: "Grille 3 : point bleu (2,2), carré noir (2,1), triangle (0,2)",
        },
      ],
    },
    choiceVisuals: [
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 0, token: "dot-cobalt" },
          { row: 1, col: 0, token: "square-ink" },
          { row: 2, col: 2, token: "triangle-ink" },
        ],
        ariaLabel: "Choix A : point bleu en bas-gauche, carré au milieu-gauche, triangle en bas-droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 0, token: "dot-cobalt" },
          { row: 2, col: 1, token: "square-ink" },
          { row: 2, col: 2, token: "triangle-ink" },
        ],
        ariaLabel: "Choix B : point bleu en bas-gauche, carré en bas-milieu, triangle en bas-droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 0, token: "dot-cobalt" },
          { row: 1, col: 0, token: "square-ink" },
          { row: 0, col: 0, token: "triangle-ink" },
        ],
        ariaLabel: "Choix C : point bleu en bas-gauche, carré au milieu-gauche, triangle en haut-gauche",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 0, col: 0, token: "dot-cobalt" },
          { row: 1, col: 0, token: "square-ink" },
          { row: 2, col: 2, token: "triangle-ink" },
        ],
        ariaLabel: "Choix D : point bleu en haut-gauche, carré au milieu-gauche, triangle en bas-droite",
      },
      {
        kind: "grid3x3",
        cells: [
          { row: 2, col: 0, token: "dot-cobalt" },
          { row: 0, col: 1, token: "square-ink" },
          { row: 2, col: 2, token: "triangle-ink" },
        ],
        ariaLabel: "Choix E : point bleu en bas-gauche, carré en haut-milieu, triangle en bas-droite",
      },
    ],
    choices: ["Figure A", "Figure B", "Figure C", "Figure D", "Figure E"],
    correctIndex: 0,
    hint: "Toute la grille pivote d’un quart de tour (+90°) dans le sens des aiguilles d’une montre.",
    explanation:
      "Chaque étape applique une rotation de 90° dans le sens horaire à l’ensemble de la grille : depuis la grille 3, le point bleu passe de bas-droite à bas-gauche, le carré de bas-milieu à milieu-gauche, et le triangle de haut-droite à bas-droite → Figure A.",
    shortMethod: "Rotation globale +90° horaire : bleu bas-gauche, carré milieu-gauche, triangle bas-droite → A.",
  },
];
