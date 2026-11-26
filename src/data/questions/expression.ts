import type { Question } from "@/types/domain";

export const EXPRESSION_QUESTIONS: Question[] = [
  // ==========================================
  // TRAINING POOL (10 questions, 2 diagnostic)
  // ==========================================
  {
    id: "TR-EXPR-01",
    pool: "training",
    isDiagnostic: true,
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 1,
    prompt: "Laquelle de ces cinq phrases est entièrement correcte ?",
    choices: [
      "L’équipe a su pallier à ce retard grâce à une nouvelle organisation.",
      "Malgré qu’il ait prévenu tôt, la réunion a été décalée.",
      "Elle s’est rappelée de cette consigne juste avant l’épreuve.",
      "L’équipe a su pallier ce retard grâce à une nouvelle organisation.",
      "Ce plan d’action s’est avéré vrai dès le premier trimestre.",
    ],
    correctIndex: 3,
    hint: "Vérifie la construction transitive directe de « pallier », l’emploi de « malgré » et le pléonasme dans « s’avérer vrai ».",
    explanation:
      "« Pallier » est transitif direct : on dit « pallier ce retard » (et non « pallier à »). « Malgré que » est fautif (on écrit « bien que »), « se rappeler » est transitif direct (« se rappeler cette consigne »), et « s’avérer vrai » est un pléonasme.",
    shortMethod: "On pallie quelque chose (sans « à ») ; on ne dit ni « malgré que » ni « s’avérer vrai ».",
    traps: [
      {
        choiceIndex: 0,
        tag: "expression-accord-fautif",
        label: "Construction verbale fautive (« pallier à »)",
        explanation:
          "À l’oral on entend souvent « pallier à » par contamination avec « remédier à », mais « pallier » se construit toujours sans préposition.",
      },
      {
        choiceIndex: 4,
        tag: "expression-faux-sens",
        label: "Pléonasme (« s’avérer vrai »)",
        explanation:
          "« Avérer » contient déjà le sens de « vrai » : on écrit « s’est avéré exact/efficace » ou « s’est confirmé ».",
      },
    ],
  },
  {
    id: "TR-EXPR-02",
    pool: "training",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 2,
    prompt:
      "Choisissez la phrase dont l’orthographe et l’accord du participe passé sont entièrement corrects.",
    choices: [
      "Les décisions qu’ils ont pris ont surpris le conseil.",
      "Voici les lettres qu’elle s’est envoyées l’an dernier.",
      "Les trois mille euros que cette panne a coûtés dépassent le budget.",
      "Les personnes que j’ai vu arriver portaient un badge.",
      "Ils se sont succédés à la tête du département.",
    ],
    correctIndex: 1,
    hint: "Pour un verbe pronominal (« s’envoyer »), demande-toi où est placé le COD (« les lettres ») ; attention aussi aux verbes transitifs indirects (« succéder à »).",
    explanation:
      "« Voici les lettres qu’elle s’est envoyées » est correcte : le COD « les lettres » (« que ») est placé avant le participe passé. Ailleurs : « prises » (COD « décisions » avant), « coûté » (invariable pour un prix), « vues arriver » (ce sont les personnes qui arrivent) et « se sont succédé » (COI « à eux » → invariable).",
    shortMethod:
      "Verbe pronominal réfléchi : elle a envoyé quoi ? « les lettres » (COD avant) → « s’est envoyées » (B).",
    traps: [
      {
        choiceIndex: 4,
        tag: "expression-accord-fautif",
        label: "Accord abusif sur « se succéder »",
        explanation:
          "On succède À quelqu’un (COI, jamais COD) : « se sont succédé » reste toujours invariable.",
      },
    ],
  },
  {
    id: "TR-EXPR-03",
    pool: "training",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 2,
    prompt:
      "Dans quelle phrase le mot souligné (en majuscules) est-il employé avec son sens exact ?",
    choices: [
      "La CONJECTURE économique actuelle freine les investissements immobiliers.",
      "Le jury a relevé plusieurs EFFRACTIONS au règlement intérieur du concours.",
      "Ce nouveau procédé vise à PERPÉTRER un savoir-faire artisanal centenaire.",
      "L’audit a mis en lumière plusieurs LACUNES dans le suivi des stocks.",
      "Ses remarques étaient particulièrement COMPRÉHENSIVES du rapport financier.",
    ],
    correctIndex: 3,
    hint: "Traque les paronymes classiques : conjoncture/conjecture, infraction/effraction, perpétuer/perpétrer.",
    explanation:
      "« Lacunes » (manquements, insuffisances) est parfaitement employé. Ailleurs : on parle de « conjoncture » économique (non conjecture = hypothèse), d’« infractions » au règlement (non effraction = forcer une porte), de « perpétuer » un savoir-faire (non perpétrer = commettre un crime), et « compréhensif » signifie indulgent (pas exhaustif).",
    shortMethod: "Paronymes : conjoncture ≠ conjecture, infraction ≠ effraction, perpétuer ≠ perpétrer.",
    traps: [
      {
        choiceIndex: 0,
        tag: "expression-faux-sens",
        label: "Confusion paronymique (conjecture / conjoncture)",
        explanation:
          "Une « conjecture » est une hypothèse ; la situation économique du moment est la « conjoncture ».",
      },
      {
        choiceIndex: 2,
        tag: "expression-faux-sens",
        label: "Confusion paronymique (perpétrer / perpétuer)",
        explanation:
          "On « perpètre » un crime ou un délit ; on « perpétue » une tradition ou un savoir-faire.",
      },
    ],
  },
  {
    id: "TR-EXPR-04",
    pool: "training",
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 1,
    prompt:
      "Choisissez la reformulation la plus fidèle de la phrase suivante :\n« Faute d’avoir diversifié ses fournisseurs à temps, l’usine a subi de plein fouet la pénurie de composants. »",
    choices: [
      "Bien qu’elle ait diversifié ses fournisseurs, l’usine a souffert de la pénurie.",
      "Parce qu’elle n’a pas diversifié ses fournisseurs suffisamment tôt, l’usine a été durement touchée par la pénurie de composants.",
      "La pénurie de composants a obligé l’usine à supprimer tous ses fournisseurs.",
      "L’usine n’a subi aucune pénurie grâce à ses fournisseurs variés.",
      "L’usine a refusé de diversifier ses fournisseurs pour réduire ses coûts.",
    ],
    correctIndex: 1,
    hint: "« Faute de + infinitif » exprime une cause négative (« parce que... n’a pas... »).",
    explanation:
      "« Faute d’avoir diversifié » indique l’absence de diversification comme cause directe de l’impact subi (« de plein fouet » = durement touchée). B restitue intégralement la cause, la chronologie (« à temps » = suffisamment tôt) et l’intensité.",
    shortMethod: "« Faute de » = « parce que... n’a pas » (cause négative).",
    traps: [
      {
        choiceIndex: 0,
        tag: "expression-faux-sens",
        label: "Inversion du sens logique",
        explanation: "« Bien qu’elle ait » transforme une absence d’action en action réalisée.",
      },
    ],
  },
  {
    id: "TR-EXPR-05",
    pool: "training",
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 2,
    prompt:
      "Quelle proposition reformule le plus fidèlement cette phrase ?\n« Ce dispositif ne produira d’effets durables qu’à condition d’être évalué régulièrement sur le terrain. »",
    choices: [
      "Ce dispositif a déjà produit des effets durables grâce aux évaluations de terrain.",
      "Une évaluation régulière sur le terrain garantit à elle seule des effets durables.",
      "Sans évaluation régulière sur le terrain, ce dispositif n’obtiendra pas d’effets durables.",
      "Ce dispositif est inutile même s’il est évalué régulièrement.",
      "Les évaluations de terrain empêchent ce dispositif de produire des effets durables.",
    ],
    correctIndex: 2,
    hint: "Attention à la nuance : « ne... qu’à condition de » exprime une condition nécessaire, pas forcément suffisante.",
    explanation:
      "« Ne produira... qu’à condition de » signifie qu’une évaluation régulière est indispensable : sans elle, aucun effet durable (C). Le choix B surinterprète en faisant de l’évaluation une garantie suffisante à elle seule.",
    shortMethod: "« Ne... qu’à condition de X » = « Sans X, pas de résultat » (condition nécessaire).",
    traps: [
      {
        choiceIndex: 1,
        tag: "expression-faux-sens",
        label: "Glissement nécessaire → suffisant",
        explanation:
          "Dire que l’évaluation est nécessaire (« ne... qu’à condition de ») ne signifie pas qu’elle suffit à elle seule à garantir le succès.",
      },
    ],
  },
  {
    id: "TR-EXPR-06",
    pool: "training",
    isDiagnostic: true,
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 2,
    prompt:
      "Quelle phrase exprime le plus fidèlement le sens de l’énoncé suivant ?\n« Loin de freiner la créativité des équipes, un cadre clair libère leur énergie pour l’essentiel. »",
    choices: [
      "Un cadre clair limite nécessairement la créativité, mais améliore la discipline.",
      "Contrairement à l’idée qu’il briderait la créativité, un cadre clair permet aux équipes de concentrer leur énergie sur l’essentiel.",
      "Les équipes créatives n’ont besoin d’aucun cadre pour réussir.",
      "Un cadre clair remplace l’énergie des équipes sur les projets essentiels.",
      "Seule la créativité permet de définir un cadre clair.",
    ],
    correctIndex: 1,
    hint: "« Loin de... » écarte d’emblée une idée reçue avant d’affirmer l’effet réel.",
    explanation:
      "« Loin de freiner » réfute l’idée qu’un cadre briderait la créativité, et affirme qu’il canalise au contraire l’énergie vers l’essentiel : la proposition B conserve exactement ces deux volets.",
    shortMethod: "« Loin de A, B » = « Contrairement à l’idée de A, il produit B ».",
  },
  {
    id: "TR-EXPR-07",
    pool: "training",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 1,
    prompt:
      "Complétez le passage de la façon la plus cohérente :\n« Le nouveau modèle consomme deux fois moins d’énergie que son prédécesseur. ______, son prix d’achat élevé dissuade encore de nombreux ménages. »",
    choices: ["Ainsi", "En effet", "Toutefois", "Autrement dit", "Par conséquent"],
    correctIndex: 2,
    hint: "La première phrase expose un avantage (+), la seconde un obstacle (−).",
    explanation:
      "On passe d’un point fort (consommation divisée par deux) à une limite (prix dissuasif) : il faut un connecteur d’opposition/concession, ici « Toutefois ».",
    shortMethod: "Atout (+) suivi d’un frein (−) → connecteur de concession (« Toutefois »).",
    traps: [
      {
        choiceIndex: 0,
        tag: "expression-rupture-coherence",
        label: "Connecteur de conséquence au lieu d’opposition",
        explanation:
          "« Ainsi » annoncerait une conséquence logique de la faible consommation, alors que la phrase suivante introduit un obstacle.",
      },
    ],
  },
  {
    id: "TR-EXPR-08",
    pool: "training",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 2,
    prompt:
      "Choisissez le segment qui complète le plus logiquement ce paragraphe :\n« Les cartes de fidélité dématérialisées réduisent le coût d’impression pour les enseignes. ______ : certains clients âgés, moins à l’aise avec le smartphone, se sentent écartés de ces remises. »",
    choices: [
      "Cette transition fait donc l’unanimité chez tous les consommateurs",
      "Elles suppriment par conséquent toute différence entre générations",
      "Ce passage au tout-numérique comporte néanmoins un angle mort",
      "C’est pourquoi le papier reste toujours plus écologique",
      "Autrement dit, le smartphone remplace avantageusement la caisse",
    ],
    correctIndex: 2,
    hint: "Lis ce qui suit les deux-points : il s’agit d’une limite touchant un public spécifique.",
    explanation:
      "Ce qui suit les deux-points illustre une limite sociale (clients âgés écartés). La phrase charnière doit donc annoncer cette réserve (« comporte néanmoins un angle mort ») pour relier l’avantage initial à son illustration critique.",
    shortMethod: "Lire après les deux-points : exemple de limite → annonce de réserve (« néanmoins un angle mort »).",
  },
  {
    id: "TR-EXPR-09",
    pool: "training",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 2,
    prompt:
      "Complétez le texte en respectant le sens et le registre :\n« La rénovation d’un réseau d’eau potable représente un investissement lourd à court terme. ______, elle évite la perte de près d’un cinquième de la ressource distribuée chaque année. »",
    choices: [
      "En revanche",
      "De ce fait",
      "Notamment",
      "Faute de quoi",
      "En outre",
    ],
    correctIndex: 0,
    hint: "Coût élevé à court terme (−) opposé à une économie majeure de ressource (+).",
    explanation:
      "« En revanche » introduit exactement la contrepartie positive (éviter 20 % de pertes) qui contrebalance le coût initial.",
    shortMethod: "Inconvénient (−) suivi de sa contrepartie positive (+) → « En revanche ».",
  },
  {
    id: "TR-EXPR-10",
    pool: "training",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 3,
    prompt:
      "Laquelle de ces cinq phrases ne contient AUCUNE faute de grammaire ou d’accord ?",
    choices: [
      "Quelque soient vos contraintes, prévenez-nous avant mardi.",
      "Quelles que soient vos contraintes, prévenez-nous avant mardi.",
      "Quel que soient vos contraintes, prévenez-nous avant mardi.",
      "Quelques soient vos contraintes, prévenez-nous avant mardi.",
      "Quelles que soit vos contraintes, prévenez-nous avant mardi.",
    ],
    correctIndex: 1,
    hint: "Devant le verbe « être » au subjonctif, on écrit « quel que » en deux mots, et « quel » s’accorde avec le sujet (« vos contraintes », féminin pluriel).",
    explanation:
      "Devant un verbe, « quel que » s’écrit en deux mots ; « quel » s’accorde avec le sujet inversé « vos contraintes » (féminin pluriel) → « Quelles que soient vos contraintes ».",
    shortMethod: "Devant « être » : en deux mots + accord avec le sujet (« Quelles que soient »).",
    traps: [
      {
        choiceIndex: 0,
        tag: "expression-accord-fautif",
        label: "Confusion « quelque » / « quel que »",
        explanation:
          "En un seul mot, « quelque » s’emploie devant un nom ou un adjectif (« quelque grands que soient »), jamais directement devant « soient ».",
      },
    ],
  },

  // ==========================================
  // EXAM POOL (15 questions — 5 correction, 5 reformulation, 5 cohérence)
  // ==========================================
  // 5 Correction de maladresses (expr-precision)
  {
    id: "EX-EXPR-01",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 1,
    prompt: "Repérez la seule phrase entièrement correcte.",
    choices: [
      "Au jour d’aujourd’hui, ce procédé reste trop coûteux.",
      "Elle s’est permise de corriger le tableau avant l’envoi.",
      "Après qu’il a présenté son bilan, le débat a commencé.",
      "Ce dossier comporte plusieurs erreurs qui risquent de nuire le projet.",
      "Ils ont convenus de reporter la signature au mois prochain.",
    ],
    correctIndex: 2,
    hint: "Vérifie le mode après « après que », les participes passés pronominaux et le pléonasme de A.",
    explanation:
      "« Après que » se construit traditionnellement avec l’indicatif (« après qu’il a présenté »). Ailleurs : « au jour d’aujourd’hui » (pléonasme), « s’est permis » (invariable car COI « à elle-même »), « nuire au projet » (transitif indirect), « ont convenu » (auxiliaire avoir sans COD avant).",
    shortMethod: "« Après que » + indicatif (C) ; « se permettre de » reste invariable (« s’est permis »).",
  },
  {
    id: "EX-EXPR-02",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 1,
    prompt: "Laquelle de ces propositions respecte toutes les règles d’accord ?",
    choices: [
      "Ces remarques sont tout à fait pertinentes.",
      "Ces remarques sont toutes à fait pertinentes.",
      "Elle était toute heureuse d’annoncer la nouvelle.",
      "Ils ont marché deux heures et demies dans le froid.",
      "Les dossiers ci-joints sont complets, veuillez les signer ci-incluses.",
    ],
    correctIndex: 0,
    hint: "« Tout à fait » est une locution adverbiale invariable ; « demi » placé après un nom s’accorde seulement en genre, jamais en nombre.",
    explanation:
      "« Tout à fait » est toujours invariable (A correcte, B fausse). C est fausse : devant un adjectif féminin commençant par un h muet (« heureuse »), « tout » adverbe reste invariable (« tout heureuse »). D : « deux heures et demie » (singulier). E : « ci-inclus » incohérent.",
    shortMethod: "« Tout à fait » invariable ; « tout heureuse » (h muet) ; « deux heures et demie » (sans s).",
  },
  {
    id: "EX-EXPR-03",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 2,
    prompt: "Identifiez la phrase dépourvue de toute impropriété lexicale ou syntaxique.",
    choices: [
      "Cette mesure devrait induire à une baisse rapide des délais.",
      "Le responsable a invoqué des circonstances atténuantes pour justifier le retard.",
      "Nous avons dû faire face à une alternative à trois choix.",
      "Son exposé était si court qu’il a rapidement saturé l’attention de la salle.",
      "La direction a sommé au prestataire de livrer la commande.",
    ],
    correctIndex: 1,
    hint: "Vérifie la construction de « induire », « sommer » et le sens strict d’« alternative ».",
    explanation:
      "B est irréprochable. Ailleurs : « induire une baisse » (sans « à »), « alternative » désigne strictement un choix entre deux options (pas trois), « sommer quelqu’un de » (sans « à »), et D est contradictoire (court → saturé).",
    shortMethod: "« Induire qqc », « sommer qqn de », « alternative » = 2 termes → seule B est juste.",
  },
  {
    id: "EX-EXPR-04",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 2,
    prompt: "Laquelle de ces cinq phrases est grammaticalement correcte ?",
    choices: [
      "C’est l’entreprise dont je vous ai parlé de ses résultats.",
      "C’est un obstacle auquel personne ne s’attendait pas.",
      "La réunion à laquelle vous avez assisté a duré deux heures.",
      "Voici le contrat que j’ai besoin pour valider la commande.",
      "Le candidat dont le jury a félicité est arrivé en tête.",
    ],
    correctIndex: 2,
    hint: "Contrôle chaque pronom relatif (dont, auquel, à laquelle, que) par rapport à la construction du verbe.",
    explanation:
      "On « assiste à une réunion » → « la réunion à laquelle vous avez assisté » (C). Ailleurs : « dont... de ses » (redondance), « ne... personne... pas » (double négation fautive), « avoir besoin de » exige « dont », « féliciter qqn » exige « que ».",
    shortMethod: "Assister à → à laquelle (C) ; éviter « dont + de son » et « que » pour « besoin de ».",
  },
  {
    id: "EX-EXPR-05",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-precision",
    difficulty: 3,
    prompt: "Repérez la seule phrase exempte de toute faute d’orthographe ou d’accord.",
    choices: [
      "Les quatre-vingt personnes inscrites ont reçu leur convocation.",
      "Elles se sont lavé les mains avant d’entrer dans le laboratoire.",
      "Les deux cents euros que j’ai prêtés à mon frère m’ont été rendu.",
      "Quelques soient les résultats, l’équipe poursuivra ses essais.",
      "Des fleurs oranges décoraient la salle de conférence.",
    ],
    correctIndex: 1,
    hint: "Dans « se laver les mains », où est placé le COD « les mains » ?",
    explanation:
      "Dans B, le COD « les mains » est placé APRÈS le verbe, donc « lavé » reste invariable : « Elles se sont lavé les mains » est exact ! Ailleurs : « quatre-vingts » (prend un s), « m’ont été rendus » (accord pluriel), « Quels que soient », « des fleurs orange » (nom de fruit = adjectif de couleur invariable).",
    shortMethod: "COD « les mains » après le verbe → « se sont lavé » invariable (B).",
  },

  // 5 Reformulation (expr-reformulation)
  {
    id: "EX-EXPR-06",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 1,
    prompt:
      "Quelle proposition reformule le plus fidèlement cette phrase ?\n« Quoique modeste en apparence, cette économie sur chaque colis représente plusieurs centaines de milliers d’euros à l’échelle de l’année. »",
    choices: [
      "Cette économie est trop modeste pour peser sur le budget annuel.",
      "Même si elle paraît faible par colis, cette économie atteint des centaines de milliers d’euros sur une année complète.",
      "Parce que les colis coûtent cher, l’entreprise a renoncé à cette économie.",
      "Cette économie annuelle est modeste malgré le grand nombre de colis.",
      "Chaque colis permet à lui seul d’économiser plusieurs centaines de milliers d’euros.",
    ],
    correctIndex: 1,
    hint: "« Quoique » exprime la concession (= même si / bien que).",
    explanation:
      "B restitue la concession (« Même si elle paraît faible par colis ») et le changement d’échelle annuel sans déformer les ordres de grandeur.",
    shortMethod: "Concession « Quoique » + effet cumulé annuel → B.",
  },
  {
    id: "EX-EXPR-07",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 2,
    prompt:
      "Choisissez la reformulation la plus exacte :\n« Le rapport n’exclut pas un ralentissement temporaire, mais juge improbable une contraction durable de l’activité. »",
    choices: [
      "Le rapport prédit une forte récession durable dès ce trimestre.",
      "Le rapport affirme qu’aucun ralentissement, même temporaire, ne surviendra.",
      "Selon le rapport, un tassement passager reste possible, tandis qu’un recul prolongé de l’activité apparaît peu probable.",
      "Le rapport estime qu’un ralentissement temporaire est certain et durable.",
      "Le rapport ne se prononce ni sur le court terme ni sur le long terme.",
    ],
    correctIndex: 2,
    hint: "Conserve les deux degrés de probabilité : « n’exclut pas » (possible) et « juge improbable » (peu probable).",
    explanation:
      "« N’exclut pas » équivaut à « reste possible » (ni certain ni impossible), et « improbable » à « peu probable ». Seul C respecte exactement les deux nuances.",
    shortMethod: "Ne pas exclure = possible ; improbable = peu probable → C.",
  },
  {
    id: "EX-EXPR-08",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 2,
    prompt:
      "Quelle phrase rend le mieux le sens de cet énoncé ?\n« Plus un logiciel accumule d’options rarement utilisées, plus sa prise en main devient ardue pour les nouveaux venus. »",
    choices: [
      "Les logiciels les plus complets sont toujours les plus simples à prendre en main.",
      "Les nouveaux utilisateurs réclament davantage d’options rares.",
      "Plus les fonctionnalités peu utilisées s’empilent, plus l’apprentissage du logiciel devient difficile pour les débutants.",
      "Un logiciel sans option est impossible à prendre en main.",
      "Les utilisateurs expérimentés n’emploient jamais les options avancées.",
    ],
    correctIndex: 2,
    hint: "Conserve la relation proportionnelle (« Plus..., plus... ») et le public visé (nouveaux venus).",
    explanation:
      "C reprend précisément la corrélation croissante (« complique d’autant »), la cause (« empilement de fonctionnalités peu utilisées ») et la cible (« débutants »).",
    shortMethod: "« Plus A, plus B » → corrélation directe préservée en C.",
  },
  {
    id: "EX-EXPR-09",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 2,
    prompt:
      "Quelle reformulation reste strictement fidèle à l’énoncé suivant ?\n« Ce n’est pas tant le manque de financement que la lenteur des autorisations qui a retardé le chantier. »",
    choices: [
      "Le chantier n’a souffert d’aucun retard malgré la lenteur administrative.",
      "Le manque de financement est la seule cause du retard du chantier.",
      "Le retard du chantier s’explique avant tout par la lenteur des autorisations, davantage que par un défaut de financement.",
      "Les autorisations rapides ont permis de compenser le manque de financement.",
      "Le chantier a été annulé faute d’autorisations et de financement.",
    ],
    correctIndex: 2,
    hint: "« Ce n’est pas tant X que Y » hiérarchise deux causes au profit de Y.",
    explanation:
      "La tournure « Ce n’est pas tant X que Y » place Y (lenteur des autorisations) comme cause prépondérante devant X (financement), sans dire que le chantier a été annulé.",
    shortMethod: "« Pas tant X que Y » = Y prime sur X → C.",
  },
  {
    id: "EX-EXPR-10",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-reformulation",
    difficulty: 3,
    prompt:
      "Choisissez la reformulation la plus fidèle :\n« À force de multiplier les indicateurs de suivi sans les hiérarchiser, une organisation finit par ne plus distinguer l’essentiel de l’accessoire. »",
    choices: [
      "Suivre trop d’indicateurs non classés par ordre de priorité finit par brouiller la distinction entre ce qui compte vraiment et ce qui est secondaire.",
      "Il convient de supprimer tout indicateur de suivi pour clarifier les priorités.",
      "Hiérarchiser des indicateurs empêche de repérer les informations accessoires.",
      "Les organisations efficaces n’utilisent jamais plus d’un seul indicateur.",
      "Les indicateurs de suivi servent uniquement à mesurer l’accessoire.",
    ],
    correctIndex: 0,
    hint: "Vérifie que l’idée « sans les hiérarchiser » n’est pas transformée en rejet de tout indicateur.",
    explanation:
      "A reprend fidèlement le mécanisme (« trop d’indicateurs non priorisés ») et son effet progressif (« finit par brouiller la distinction entre l’essentiel et le secondaire »).",
    shortMethod: "Trop d’indicateurs non hiérarchisés → perte de lisibilité entre essentiel et secondaire (A).",
  },

  // 5 Cohérence de discours / Complétion (expr-coherence)
  {
    id: "EX-EXPR-11",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 1,
    prompt:
      "Complétez logiquement le texte :\n« Les capteurs installés sur les ponts détectent les microfissures bien avant qu’elles ne soient visibles à l’œil nu. ______, les gestionnaires peuvent planifier des réparations légères plutôt que de lourdes reconstructions. »",
    choices: ["Pourtant", "Grâce à cette anticipation", "Malgré cela", "À l’inverse", "En dépit de ce constat"],
    correctIndex: 1,
    hint: "La seconde phrase est une conséquence bénéfique directe de la détection précoce.",
    explanation:
      "La détection précoce (phrase 1) permet directement des réparations légères (phrase 2) : il faut un lien causal positif (« Grâce à cette anticipation »), et non une opposition.",
    shortMethod: "Détection précoce → réparations légères : cause positive (« Grâce à cette anticipation »).",
  },
  {
    id: "EX-EXPR-12",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 2,
    prompt:
      "Choisissez la formule qui assure la meilleure continuité du propos :\n« L’apprentissage d’une langue étrangère progresse rarement de façon linéaire. ______, de longues phases de stagnation apparente précèdent souvent un déclic soudain. »",
    choices: [
      "Au contraire",
      "En effet",
      "Néanmoins",
      "Par ailleurs",
      "Quoi qu’il en soit",
    ],
    correctIndex: 1,
    hint: "La deuxième phrase explique et illustre directement la première (« rarement linéaire »).",
    explanation:
      "Évoquer des plateaux suivis d’un déclic confirme et explicite directement que la progression n’est pas linéaire : « En effet » assure exactement cette justification.",
    shortMethod: "Affirmation générale puis explication/confirmation → « En effet ».",
  },
  {
    id: "EX-EXPR-13",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 2,
    prompt:
      "Sélectionnez la proposition qui complète le mieux cet extrait :\n« Les villes qui végétalisent leurs cours d’école constatent une baisse sensible des températures lors des vagues de chaleur. ______, ces aménagements favorisent l’infiltration des eaux de pluie lors des orages d’été. »",
    choices: [
      "En outre",
      "Cependant",
      "C’est pourquoi",
      "Autrement dit",
      "Or",
    ],
    correctIndex: 0,
    hint: "Un second avantage indépendant s’ajoute au premier.",
    explanation:
      "La phrase 2 ajoute un deuxième bénéfice distinct (infiltration des pluies) au premier (fraîcheur) : un connecteur d’addition (« En outre ») s’impose.",
    shortMethod: "Avantage 1 + Avantage 2 → addition (« En outre »).",
  },
  {
    id: "EX-EXPR-14",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 2,
    prompt:
      "Complétez ce paragraphe de la manière la plus cohérente :\n« Plusieurs communes ont testé l’extinction de l’éclairage public entre minuit et cinq heures. Si l’économie d’électricité est immédiate, ______, ce qui conduit certaines municipalités à préférer un éclairage déclenché par détecteur de présence. »",
    choices: [
      "la mesure ne suscite absolument aucune discussion parmi les riverains",
      "l’obscurité totale inquiète une partie des habitants rentrant tard",
      "la facture énergétique augmente dès le premier mois",
      "les détecteurs de présence consomment plus qu’un éclairage permanent",
      "les communes ont aussitôt supprimé tous leurs lampadaires",
    ],
    correctIndex: 1,
    hint: "Lis ce qui précède (« Si l’économie..., » = concession) ET ce qui suit (compromis du détecteur de présence).",
    explanation:
      "La structure « Si [avantage], [inconvénient], ce qui conduit à [compromis] » appelle un inconvénient lié à l’obscurité que le détecteur de présence permet justement de résoudre (B).",
    shortMethod: "Concession (« Si... ») + compromis (détecteur) → inquiétude liée à l’obscurité (B).",
  },
  {
    id: "EX-EXPR-15",
    pool: "exam",
    subtest: "expression",
    skillId: "expr-coherence",
    difficulty: 3,
    prompt:
      "Choisissez le meilleur enchaînement final :\n« Les algorithmes de recommandation excellent à proposer des contenus proches de nos goûts passés. À long terme, cette personnalisation poussée risque toutefois d’enfermer l’utilisateur dans des choix répétitifs ; ______. »",
    choices: [
      "elle garantit donc une curiosité intellectuelle toujours renouvelée",
      "c’est pourquoi plusieurs plateformes réintroduisent volontairement une part d’aléatoire et de sélections éditoriales humaines",
      "elle prouve ainsi que l’historique de navigation n’a aucun effet",
      "néanmoins les utilisateurs ne consultent plus aucun contenu recommandé",
      "autrement dit, les goûts passés disparaissent dès la deuxième recommandation",
    ],
    correctIndex: 1,
    hint: "Après le point-virgule, on attend une réponse concrète ou conséquence logique au risque d’enfermement.",
    explanation:
      "Le risque d’enfermement répétitif appelle logiquement une mesure corrective visant à rouvrir la découverte : B (« réintroduisent une part d’aléatoire et de sélections éditoriales humaines ») répond exactement à ce problème.",
    shortMethod: "Problème (enfermement répétitif) → réponse logique (aléatoire + curation humaine) en B.",
  },
];
