import type { MethodFiche } from "@/types/domain";

export const METHOD_FICHES: MethodFiche[] = [
  // CALCUL
  {
    skillId: "calc-base-pourcentage",
    subtest: "calcul",
    title: "Reconnaître la valeur de départ d’un pourcentage",
    durationMinutes: 2,
    hook: "Avant de calculer, nomme le « 100 % » : c’est toujours la valeur qui précède la variation ou qui suit le mot « de ».",
    steps: [
      "Repère le référentiel : « 20 % de X » signifie que X est la base (100 %).",
      "Convertis le pourcentage en fraction simple ou coefficient : +25 % = ×5/4, -20 % = ×4/5, +10 % = ×1,1.",
      "Pour remonter avant une variation (prix initial), divise par le coefficient au lieu de soustraire le pourcentage.",
    ],
    workedExample: {
      statement:
        "Après une remise de 20 %, une veste coûte 120 €. Quel était son prix initial ?",
      resolution:
        "120 € représente 80 % du prix initial (100 % - 20 %). Donc P × 0,8 = 120 → P = 120 / 0,8 = 150 €.",
      takeaway:
        "Ne rajoute jamais +20 % au prix soldé (120 × 1,2 = 144 € est faux) : 20 % s’appliquait au prix initial.",
    },
    commonTrap: {
      title: "Appliquer le pourcentage à la valeur d’arrivée",
      detail:
        "Confondre la base de départ et le montant final fait systématiquement tomber sur un distracteur calculé exprès.",
    },
  },
  {
    skillId: "calc-pourcentages-successifs",
    subtest: "calcul",
    title: "Enchaîner des variations sans les additionner",
    durationMinutes: 2,
    hook: "Deux variations successives ne s’additionnent jamais : on multiplie leurs coefficients.",
    steps: [
      "Transforme chaque variation en coefficient : +t % → (1 + t/100), -t % → (1 - t/100).",
      "Applique la première variation pour obtenir la nouvelle base, puis applique la seconde à cette nouvelle base.",
      "Ou multiplie directement les deux coefficients : ×1,25 × 0,80 = ×1,00 (retour exact au prix initial).",
    ],
    workedExample: {
      statement:
        "Un article coûte 80 €. Il augmente de 25 %, puis baisse de 20 %. Quel est son prix final ?",
      resolution:
        "80 × 1,25 = 100 €, puis 100 × 0,80 = 80 €. La baisse de 20 % porte sur 100 €, et non sur 80 €.",
      takeaway:
        "Une hausse de +25 % suivie d’une baisse de -20 % ne donne pas +5 %, mais 0 % (1,25 × 0,80 = 1).",
    },
    commonTrap: {
      title: "Additionner les taux (+25 % - 20 % = +5 %)",
      detail:
        "Additionner les pourcentages suppose que la deuxième variation s’applique encore à la valeur initiale, ce qui est faux.",
    },
  },
  {
    skillId: "calc-equations-vitesses",
    subtest: "calcul",
    title: "Traduire vitesses, moyennes et partages en équation courte",
    durationMinutes: 2,
    hook: "Écris l’inconnue la plus utile et garde une seule unité (minutes ou heures) dès la première ligne.",
    steps: [
      "Pour les trajets, pars toujours de d = v × t ; la vitesse moyenne est (distance totale) / (temps total), jamais la moyenne des deux vitesses.",
      "Pour un partage ou un âge, exprime toutes les quantités à partir d’une seule lettre (x).",
      "Teste mentalement l’ordre de grandeur pour écarter deux ou trois choix en 5 secondes.",
    ],
    workedExample: {
      statement:
        "Un cycliste parcourt 60 km à 20 km/h, puis revient par le même chemin à 30 km/h. Quelle est sa vitesse moyenne ?",
      resolution:
        "Aller : 60/20 = 3 h. Retour : 60/30 = 2 h. Total : 120 km en 5 h, soit 120/5 = 24 km/h.",
      takeaway:
        "La moyenne harmonique (24 km/h) est toujours strictement inférieure à la moyenne arithmétique (25 km/h).",
    },
    commonTrap: {
      title: "Faire la moyenne simple des vitesses",
      detail:
        "À distance égale, on passe plus de temps à la vitesse lente ; la vitesse moyenne est donc tirée vers la plus petite vitesse.",
    },
  },

  {
    skillId: "calc-arithmetique",
    subtest: "calcul",
    title: "Choisir la propriété des nombres avant de calculer",
    durationMinutes: 2,
    hook: "Avant de poser une opération, demande-toi quelle propriété décide : un multiple, un reste, une fraction du reste, une somme totale.",
    steps: [
      "Pour une moyenne, raisonne sur la somme totale : moyenne × effectif.",
      "Pour « toutes les n minutes » ou des paquets égaux, cherche un multiple commun (PPCM) ou un diviseur commun (PGCD).",
      "Pour compter, liste les cas dans un ordre fixe ou multiplie les choix indépendants, puis retire les doublons.",
    ],
    workedExample: {
      statement:
        "La moyenne de 4 notes vaut 12. Quelle cinquième note porte la moyenne à 13 ?",
      resolution:
        "Somme actuelle : 4 × 12 = 48. Somme visée : 5 × 13 = 65. Note manquante : 65 − 48 = 17.",
      takeaway: "Une moyenne se manipule toujours par sa somme totale.",
    },
    commonTrap: {
      title: "Faire la moyenne de deux moyennes",
      detail:
        "Deux groupes d’effectifs différents ne pèsent pas autant : il faut repasser par les sommes de chaque groupe.",
    },
  },
  {
    skillId: "calc-geometrie",
    subtest: "calcul",
    title: "Découper la figure et garder les unités sous contrôle",
    durationMinutes: 2,
    hook: "Trace un croquis à main levée et note chaque longueur connue dessus avant le moindre calcul.",
    steps: [
      "Découpe une figure composée en rectangles et triangles, ou calcule le grand rectangle moins les parties retirées.",
      "Pour un triangle rectangle, pense aux triplets 3-4-5, 5-12-13 et 8-15-17 avant de calculer une racine.",
      "Vérifie l’unité finale : m pour une longueur, m² pour une aire, m³ (1 m³ = 1 000 L) pour un volume.",
    ],
    workedExample: {
      statement:
        "Un jardin rectangulaire de 12 m sur 8 m est bordé à l’intérieur d’une allée de 1 m de large. Quelle est l’aire de l’allée ?",
      resolution:
        "Aire totale : 12 × 8 = 96 m². Partie intérieure : 10 × 6 = 60 m². Allée : 96 − 60 = 36 m².",
      takeaway: "Une bordure se calcule par différence entre deux rectangles.",
    },
    commonTrap: {
      title: "Retirer une seule fois la largeur de l’allée",
      detail:
        "Une allée intérieure réduit chaque dimension de deux largeurs, une de chaque côté.",
    },
  },

  // CONDITIONS MINIMALES
  {
    skillId: "cond-test-separe",
    subtest: "conditions",
    title: "Tester (1) seule puis (2) seule avec cloison étanche",
    durationMinutes: 2,
    hook: "Ta plus grande discipline : oublier complètement (1) au moment où tu lis (2).",
    steps: [
      "Lis la question initiale : demande-t-elle une valeur unique, ou une réponse ferme « oui / non » ?",
      "Teste (1) seule : si elle suffit, la réponse est forcément A ou D (tu élimines B, C, E).",
      "Efface (1) de ta tête et teste (2) seule : si (1) suffisait, tu tranches entre A et D ; sinon entre B, C et E.",
    ],
    workedExample: {
      statement:
        "Quel est le prix d’un cahier ? (1) Trois cahiers coûtent 12 €. (2) Un cahier et un stylo coûtent 6 €.",
      resolution:
        "(1) seule donne 12 / 3 = 4 € → suffisante. (2) seule laisse deux inconnues → insuffisante. Réponse : A.",
      takeaway:
        "Inutile de finir un calcul long : dès que tu es sûr que la valeur est unique, l’information suffit.",
    },
    commonTrap: {
      title: "Importer (1) dans l’analyse de (2)",
      detail:
        "Si tu gardes en tête « cahier = 4 € » en lisant (2), tu risques de croire que (2) aide aussi ou de cocher C au lieu de A.",
    },
  },
  {
    skillId: "cond-contre-exemple",
    subtest: "conditions",
    title: "Chercher un contre-exemple avant de conclure « suffisant »",
    durationMinutes: 2,
    hook: "Une information suffit uniquement si tous les cas possibles donnent la MÊME réponse à la question.",
    steps: [
      "Vérifie les contraintes implicites : le nombre est-il entier ? positif ? non nul ? Rien ne l’impose si l’énoncé ne le dit pas.",
      "Teste systématiquement deux valeurs opposées ou limites : 0, 1, -1, un nombre négatif ou une fraction (0,5).",
      "Dès que deux cas valides produisent deux réponses différentes (ex. « oui » et « non »), l’information ne suffit pas.",
    ],
    workedExample: {
      statement:
        "Le nombre réel x est-il strictement supérieur à 1 ? (1) x² > 1. (2) x > 0.",
      resolution:
        "(1) seule : x = 2 donne oui, mais x = -2 donne non → insuffisante. (2) seule : x = 0,5 donne non, x = 2 donne oui → insuffisante. Ensemble : x > 0 et x² > 1 imposent x > 1 → Réponse C.",
      takeaway:
        "Penser aux nombres négatifs et aux nombres entre 0 et 1 déjoue la moitié des pièges de Conditions minimales.",
    },
    commonTrap: {
      title: "Ne tester qu’un entier positif",
      detail:
        "Oublier les négatifs (comme x = -2 pour x² = 4) fait croire à tort que l’information fixe un unique résultat.",
    },
  },
  {
    skillId: "cond-combinaison",
    subtest: "conditions",
    title: "Combiner (1) et (2) pour trancher entre C et E",
    durationMinutes: 2,
    hook: "Deux informations réunies ne suffisent que si elles sont indépendantes et verrouillent la question.",
    steps: [
      "Ne combine (1) et (2) que si aucune des deux n’a suffi individuellement.",
      "Vérifie que (2) n’est pas une simple réécriture de (1) (ex. 2x + 2y = 10 et x + y = 5 sont la même équation).",
      "S’il reste un degré de liberté qui change la réponse, coche E ; si une réponse unique s’impose, coche C.",
    ],
    workedExample: {
      statement:
        "Combien vaut x + y ? (1) 2x + 3y = 14. (2) 4x + 6y = 28.",
      resolution:
        "(1) seule ne fixe pas x + y. (2) est simplement 2 × (1) : aucune information nouvelle ! Même ensemble, (x=1, y=4 → x+y=5) et (x=4, y=2 → x+y=6) conviennent. Réponse : E.",
      takeaway:
        "Avoir deux équations pour deux inconnues ne garantit pas C : vérifie toujours qu’elles ne sont pas proportionnelles.",
    },
    commonTrap: {
      title: "Croire que « 2 équations = C automatiquement »",
      detail:
        "Deux équations colinéaires ou un produit nul (x·y = 0) laissent plusieurs solutions possibles : c’est E.",
    },
  },

  // RAISONNEMENT
  {
    skillId: "rais-structure",
    subtest: "raisonnement",
    title: "Distinguer prémisse, conclusion et hypothèse implicite",
    durationMinutes: 2,
    hook: "Cherche d’abord la conclusion (ce que l’auteur veut faire admettre), puis demande-toi quel pont manque.",
    steps: [
      "Repère la conclusion grâce aux marqueurs (« donc », « ainsi », « il faut ») ou en demandant : « Quelle est la thèse finale ? ».",
      "Isole les prémisses (les faits ou constats avancés comme preuves).",
      "L’hypothèse implicite est l’idée non dite qui DOIT être vraie pour que les prémisses mènent à la conclusion.",
    ],
    workedExample: {
      statement:
        "« Les ventes de vélos électriques ont doublé cette année ; la circulation automobile en centre-ville va donc diminuer. » Quelle est l’hypothèse implicite ?",
      resolution:
        "Prémisse : +100 % de ventes de VAE. Conclusion : moins de voitures en centre-ville. Pont manquant : ces acheteurs utilisent leur vélo à la place de la voiture en centre-ville.",
      takeaway:
        "Test de négation : si tu nies la bonne hypothèse implicite, l’argument s’effondre immédiatement.",
    },
    commonTrap: {
      title: "Confondre une prémisse répétée avec l’hypothèse implicite",
      detail:
        "Une simple reformulation d’un fait déjà écrit dans l’énoncé n’est pas un présupposé caché.",
    },
  },
  {
    skillId: "rais-evaluer-argument",
    subtest: "raisonnement",
    title: "Renforcer, affaiblir ou critiquer un argument",
    durationMinutes: 2,
    hook: "Un bon contre-argument attaque le lien entre cause et effet, pas un détail périphérique.",
    steps: [
      "Résume l’argument en une flèche : [Cause / Fait A] → [Conclusion B].",
      "Pour affaiblir : cherche une autre cause possible, une inversion de causalité ou un biais d’échantillon.",
      "Pour renforcer : cherche un fait qui élimine une cause alternative ou confirme que l’échantillon est comparable.",
    ],
    workedExample: {
      statement:
        "« Les employés qui télétravaillent prennent moins d’arrêts maladie ; le télétravail améliore donc la santé. » Qu’est-ce qui affaiblit le plus ce raisonnement ?",
      resolution:
        "Si les salariés en télétravail travaillent malgré un rhume léger au lieu de poser un arrêt, le nombre d’arrêts baisse sans que leur santé soit meilleure.",
      takeaway:
        "Méfie-toi des corrélations présentées comme des causes directes : cherche le facteur tiers ou l’effet de mesure.",
    },
    commonTrap: {
      title: "Choisir une affirmation vraie dans la vie réelle mais hors du lien logique",
      detail:
        "Une phrase raisonnable sur le même thème n’affaiblit pas la conclusion si elle laisse intact le lien causal.",
    },
  },
  {
    skillId: "rais-deduction-jugement",
    subtest: "raisonnement",
    title: "Tirer une déduction certaine sans inverser l’implication",
    durationMinutes: 2,
    hook: "« Si A alors B » garantit « Si non-B alors non-A », mais ne dit RIEN sur « Si B » ni « Si non-A ».",
    steps: [
      "Traduis les règles en flèches simples : « Tous les X sont Y » = X → Y (et sa contraposée non-Y → non-X).",
      "Élimine toute proposition qui inverse la flèche (Y → X) ou qui ajoute un mot trop fort (« toujours », « seul »).",
      "Pour les questions de jugement pratique, choisis l’option qui répond directement à l’objectif avec le moins de suppositions non vérifiées.",
    ],
    workedExample: {
      statement:
        "« Tous les dossiers complets déposés avant vendredi sont examinés lundi. Le dossier de Karim n’est pas examiné lundi. » Que peut-on déduire ?",
      resolution:
        "Contraposée de (Complet ET avant vendredi) → examiné lundi : s’il n’est pas examiné lundi, il est soit incomplet, soit déposé après vendredi (ou les deux).",
      takeaway:
        "La négation d’un « ET » devient un « OU » : on ne peut pas savoir lequel des deux critères a manqué.",
    },
    commonTrap: {
      title: "Inverser la condition ou forcer une seule cause",
      detail:
        "Conclure « le dossier est forcément incomplet » oublie l’autre condition (déposé après vendredi).",
    },
  },

  // LOGIQUE
  {
    skillId: "log-serie-critere",
    subtest: "logique",
    title: "Isoler un seul critère sur une série numérique ou de lettres",
    durationMinutes: 2,
    hook: "Passe les critères classiques en revue dans un ordre fixe au lieu de fixer les nombres au hasard.",
    steps: [
      "Pour des nombres : teste (1) somme des chiffres, (2) écart/opération entre chiffres, (3) multiples/carrés/premiers, (4) progression d’un terme au suivant.",
      "Pour des lettres : traduis mentalement les rangs (A=1, E=5, J=10, O=15, T=20, Z=26) et regarde les écarts constants ou croissants.",
      "Vérifie que ta règle marche sur TOUS les éléments donnés, pas seulement les deux premiers.",
    ],
    workedExample: {
      statement: "Trouve l’élément qui complète la série : 252 — 414 — 333 — ?",
      resolution:
        "Somme des chiffres : 2+5+2 = 9 ; 4+1+4 = 9 ; 3+3+3 = 9. De plus, chaque nombre est un palindrome (symétrique). Seul 171 réunit ces deux propriétés.",
      takeaway:
        "La somme des chiffres et la symétrie (palindrome) sont deux réflexes rentables en 5 secondes.",
    },
    commonTrap: {
      title: "S’arrêter à un critère qui valide deux choix",
      detail:
        "Si deux propositions respectent ta règle, il te manque soit une seconde propriété, soit une règle plus précise.",
    },
  },
  {
    skillId: "log-intersection",
    subtest: "logique",
    title: "Croiser deux séries pour extraire la règle commune",
    durationMinutes: 2,
    hook: "Une double série cache deux verrous indépendants : un pour la ligne, un pour la colonne.",
    steps: [
      "Isole d’abord la série 1 (horizontale) et trouve le trait commun à ses trois blocs → barre les choix qui ne le respectent pas.",
      "Isole ensuite la série 2 (verticale) et cherche un critère différent (lettres, chiffres, position, somme, écart).",
      "Vérifie que ton choix final est le SEUL à satisfaire simultanément la règle 1 et la règle 2.",
    ],
    workedExample: {
      statement:
        "Série horizontale : B4 — D8 — F12. Série verticale : H2 — H6 — H10. Quel bloc se place à l’intersection ?",
      resolution:
        "Ligne : lettres +2 (B, D, F → H) et multiples de 4. Colonne : lettre H fixe et nombre pair finissant par 2, 6, 10 (+4) → 14 ou multiple de 4 ? Ici H16 vérifie H et multiple de 4.",
      takeaway:
        "Ne cherche jamais une formule compliquée mélangeant tout : sépare toujours lettres et nombres, ligne et colonne.",
    },
    commonTrap: {
      title: "Ne vérifier que l’une des deux séries",
      detail:
        "Les distracteurs sont construits pour valider exactement une série sur deux : vérifie toujours l’intersection complète.",
    },
  },
  {
    skillId: "log-spatiale",
    subtest: "logique",
    title: "Suivre une transformation spatiale un paramètre à la fois",
    durationMinutes: 2,
    hook: "Ne regarde jamais toute la figure d’un coup : isole un élément mobile, élimine 3 choix, puis passe au suivant.",
    steps: [
      "Choisis l’élément le plus lisible (point bleu, aiguille ou forme externe) et note son mouvement entre la case 1, 2 et 3.",
      "Projette sa position en case 4 et élimine immédiatement tous les choix qui ne correspondent pas.",
      "Départage les 1 ou 2 choix restants avec le second paramètre (alternance de couleur, nombre de traits ou sens de rotation).",
    ],
    workedExample: {
      statement:
        "Un point avance d’une case dans le sens horaire autour d’une grille 3×3 pendant que le fond alterne blanc / bleu.",
      resolution:
        "En 3 étapes : position coin haut-gauche → haut-milieu → haut-droite → donc milieu-droite. Couleur : blanc → bleu → blanc → donc bleu.",
      takeaway:
        "Traiter deux règles simples séparément est 3 fois plus rapide et fiable que de visualiser le tout ensemble.",
    },
    commonTrap: {
      title: "Inverser le sens horaire et antihoraire",
      detail:
        "Trace mentalement le mouvement d’une aiguille de montre (12h → 3h → 6h → 9h) pour verrouiller le sens de rotation.",
    },
  },

  // COMPRÉHENSION
  {
    skillId: "comp-idee-principale",
    subtest: "comprehension",
    title: "Dégager l’idée principale et la posture de l’auteur",
    durationMinutes: 2,
    hook: "Lis le premier et le dernier paragraphe avec une attention particulière : c’est là que la thèse et la nuance se nouent.",
    steps: [
      "Demande-toi après lecture : « Si je devais résumer ce texte en une phrase à quelqu’un, que dirais-je ? »",
      "Écarte les choix trop étroits (un exemple d’un seul paragraphe) et trop larges (une généralité absente du texte).",
      "Pour le ton de l’auteur, repère les adverbes et concessions (« certes », « toutefois », « reste à prouver ») : la posture TAGE MAGE est souvent nuancée, rarement caricaturale.",
    ],
    workedExample: {
      statement:
        "Un article explique que les micro-forêts urbaines rafraîchissent localement la rue mais ne remplacent pas la désimperméabilisation globale.",
      resolution:
        "L’idée principale tient les deux bouts : un outil utile à petite échelle, mais insuffisant seul. Le ton est nuancé et analytique, ni enthousiaste ni hostile.",
      takeaway:
        "Une bonne synthèse reflète aussi la nuance centrale du texte, pas seulement sa première moitié.",
    },
    commonTrap: {
      title: "Prendre un exemple marquant pour la thèse centrale",
      detail:
        "Un chiffre frappant dans le paragraphe 2 attire l’œil, mais ne résume pas l’ensemble du propos.",
    },
  },
  {
    skillId: "comp-reperage",
    subtest: "comprehension",
    title: "Vérifier un fait précis dans le texte sans extrapoler",
    durationMinutes: 2,
    hook: "Ne te fie jamais à ta mémoire impressionniste : pointe le doigt sur la phrase exacte du texte.",
    steps: [
      "Repère le mot-clé de la question (date, acteur, cause, chiffre) et retrouve-le dans le texte.",
      "Compare mot à mot la portée : « certains » ≠ « tous », « contribue à » ≠ « est la seule cause de ».",
      "Écarte toute option qui inverse cause et conséquence ou attribue à l’auteur l’avis d’une personne qu’il cite.",
    ],
    workedExample: {
      statement:
        "Le texte écrit : « Selon plusieurs urbanistes, la baisse de fréquentation tient d’abord au coût du stationnement. »",
      resolution:
        "Le texte attribue cette explication à plusieurs urbanistes et parle de cause première (« d’abord »), non de cause unique.",
      takeaway:
        "Les petits mots de quantité et de modalité (« certains », « selon », « principalement ») font toute la différence.",
    },
    commonTrap: {
      title: "Accepter une affirmation vraie en dehors du texte",
      detail:
        "En Compréhension, seule la conformité stricte au passage compte — jamais tes connaissances extérieures.",
    },
  },
  {
    skillId: "comp-inference",
    subtest: "comprehension",
    title: "Distinguer une inférence légitime d’une extrapolation",
    durationMinutes: 2,
    hook: "Une inférence valide est un pas de côté minuscule, obligé par deux phrases du texte.",
    steps: [
      "Relie les indices explicites du passage qui concernent la question.",
      "Teste chaque choix : « Le texte m’oblige-t-il à admettre cette phrase, ou dois-je rajouter une hypothèse extérieure ? »",
      "Méfie-toi des verbes absolus (« garantit », « prouve définitivement », « condamne ») rarement soutenus par le texte.",
    ],
    workedExample: {
      statement:
        "Le texte indique qu’un procédé coûte 3 fois moins cher qu’en 2018 mais exige encore des métaux rares importés.",
      resolution:
        "Inférence valide : la baisse de coût n’a pas encore levé toutes les dépendances industrielles du procédé. Extrapolation invalide : le procédé sera abandonné d’ici cinq ans.",
      takeaway:
        "La bonne inférence paraît souvent plus modeste et prudente que les distracteurs spectaculaires.",
    },
    commonTrap: {
      title: "Extrapoler vers le futur ou généraliser",
      detail:
        "Passer d’un constat actuel à une prédiction certaine est le piège le plus fréquent en inférence.",
    },
  },

  // EXPRESSION
  {
    skillId: "expr-precision",
    subtest: "expression",
    title: "Corriger syntaxe, accords et précision lexicale",
    durationMinutes: 2,
    hook: "Vérifie d’abord le sujet du verbe, la préposition imposée par le verbe, puis le sens exact du mot.",
    steps: [
      "Contrôle les verbes piégeux : « pallier quelque chose » (sans « à »), « se rappeler quelque chose » (pas « de »), « malgré » (jamais « malgré que »).",
      "Contrôle les accords délicats : participe passé avec « avoir » (COD placé avant ?), « tout » adverbe, « quelque / quel que », « demi ».",
      "Traque les paronymes (effraction/infraction, conjoncture/conjecture, perpétrer/perpétuer) et pléonasmes (« s’avérer vrai »).",
    ],
    workedExample: {
      statement:
        "Repérer la phrase correcte entre « Il a pallié à cette lacune » et « Il a pallié cette lacune ».",
      resolution:
        "« Pallier » est transitif direct : on pallie un manque (et non « à » un manque). La seconde phrase est donc correcte.",
      takeaway:
        "Une liste de 15 constructions et paronymes classiques couvre une grande part des questions de correction.",
    },
    commonTrap: {
      title: "Se fier uniquement à « ce qui sonne familier à l’oral »",
      detail:
        "Des tournures courantes à l’oral (« pallier à », « au jour d’aujourd’hui », « après qu’il soit ») sont fautives à l’écrit soutenu.",
    },
  },
  {
    skillId: "expr-reformulation",
    subtest: "expression",
    title: "Choisir la reformulation fidèle sans trahir la nuance",
    durationMinutes: 2,
    hook: "Une reformulation réussie conserve 100 % du sens et du lien logique, sans rien ajouter ni affadir.",
    steps: [
      "Identifie l’articulation logique de la phrase source (concession, cause, condition, restriction).",
      "Vérifie si la phrase comporte une restriction (« ne... que », « à condition de », « faute de ») et retrouve-la dans la cible.",
      "Écarte les choix qui ajoutent un jugement moral absent ou inversent la cause et la conséquence.",
    ],
    workedExample: {
      statement:
        "« Faute d’avoir anticipé la hausse des coûts, l’atelier a dû réduire ses horaires. »",
      resolution:
        "Lien causal négatif : c’est parce qu’il n’a pas anticipé la hausse que l’atelier a réduit ses horaires — et non l’inverse.",
      takeaway:
        "Vérifie toujours qui fait l’action, ce qui est la cause et quel est le degré de certitude.",
    },
    commonTrap: {
      title: "Choisir une phrase élégante qui glisse légèrement sur le sens",
      detail:
        "Une formulation très fluide peut remplacer une condition (« si ») par une cause acquise (« puisque ») : c’est un faux-sens.",
    },
  },
  {
    skillId: "expr-coherence",
    subtest: "expression",
    title: "Compléter un passage en respectant sa cohérence",
    durationMinutes: 2,
    hook: "Le connecteur juste se lit à cheval sur les deux phrases : ce qui précède ET ce qui suit le blanc.",
    steps: [
      "Lis la phrase entière avant et après le blanc sans regarder les choix pour sentir le mouvement (opposition, conséquence, nuance, exemple).",
      "Vérifie les reprises (pronoms, déterminants démonstratifs « ce », « cette ») et la concordance des temps.",
      "Relis le paragraphe complet avec ton choix inséré : l’enchaînement doit couler sans rupture de registre.",
    ],
    workedExample: {
      statement:
        "« Le prototype consomme moitié moins d’énergie. ______, son coût de fabrication freine encore sa diffusion. »",
      resolution:
        "La phrase 1 est un avantage, la phrase 2 un obstacle : il faut un connecteur d’opposition/concession (« Toutefois », « Cependant »), pas de conséquence (« Ainsi »).",
      takeaway:
        "Identifie le signe (+ ou -) des deux phrases autour du blanc : même signe → addition/conséquence ; signes opposés → concession/opposition.",
    },
    commonTrap: {
      title: "Ne lire que la phrase qui précède le blanc",
      detail:
        "Sans lire ce qui suit la lacune, un connecteur plausible localement peut contredire la conclusion du paragraphe.",
    },
  },
];

export const METHOD_MAP: Record<string, MethodFiche> = METHOD_FICHES.reduce(
  (acc, item) => {
    acc[item.skillId] = item;
    return acc;
  },
  {} as Record<string, MethodFiche>,
);
