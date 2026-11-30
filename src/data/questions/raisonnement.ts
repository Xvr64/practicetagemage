import type { Question } from "@/types/domain";

export const RAISONNEMENT_QUESTIONS: Question[] = [
  // ==========================================
  // TRAINING POOL (10 questions, 2 diagnostic)
  // ==========================================
  {
    id: "TR-RAIS-01",
    pool: "training",
    isDiagnostic: true,
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 1,
    prompt:
      "« Les ventes de vélos à assistance électrique ont augmenté de 60 % dans notre métropole cette année. Les embouteillages aux heures de pointe vont donc nettement diminuer dès l’an prochain. »\n\nSur quelle hypothèse implicite repose principalement ce raisonnement ?",
    choices: [
      "Le prix moyen des vélos électriques continuera de baisser sensiblement l’an prochain.",
      "Ces nouveaux vélos remplacent des trajets effectués en voiture aux heures de pointe.",
      "La métropole a aménagé davantage de pistes cyclables que les agglomérations voisines.",
      "La fréquentation des transports en commun reste proche de la saturation chaque matin.",
      "Le nombre d’habitants de la métropole restera strictement identique durant dix ans.",
    ],
    correctIndex: 1,
    hint: "Relie la prémisse (hausse des ventes de vélos) à la conclusion (baisse des embouteillages) : quel maillon manque ?",
    explanation:
      "Pour que plus de vélos achetés réduisent les embouteillages aux heures de pointe, il faut supposer que ces vélos remplacent des trajets automobiles aux heures de pointe (et non des trajets en métro ou des balades du week-end).",
    shortMethod:
      "Test de négation : si ces vélos ne remplacent pas la voiture aux heures de pointe, la conclusion tombe.",
    traps: [
      {
        choiceIndex: 0,
        tag: "raisonnement-extrapolation",
        label: "Fait futur non nécessaire à l’argument",
        explanation:
          "L’auteur s’appuie sur les ventes déjà réalisées cette année, pas sur une future baisse des prix.",
      },
      {
        choiceIndex: 4,
        tag: "raisonnement-extrapolation",
        label: "Condition trop extrême",
        explanation:
          "Une stabilité démographique sur dix ans est bien trop large par rapport à une prévision « dès l’an prochain ».",
      },
    ],
  },
  {
    id: "TR-RAIS-02",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 1,
    prompt:
      "« Les bibliothèques municipales ferment à 18 h, alors que la majorité des actifs quittent leur travail après 18 h 30. Par conséquent, ouvrir deux soirs par semaine jusqu’à 21 h permettrait d’élargir le public. »\n\nQuelle proposition correspond à la conclusion de ce texte ?",
    choices: [
      "Les bibliothèques municipales ferment actuellement leurs portes à 18 h.",
      "La majorité des actifs quittent leur travail seulement après 18 h 30.",
      "Les actifs lisent globalement moins d’ouvrages que le public retraité.",
      "Ouvrir deux soirs par semaine jusqu’à 21 h permettrait d’élargir le public.",
      "Le budget municipal permet de financer aisément deux nocturnes chaque semaine.",
    ],
    correctIndex: 3,
    hint: "Repère le connecteur logique (« Par conséquent ») qui introduit ce que l’auteur veut démontrer.",
    explanation:
      "Les horaires actuels (18 h) et la sortie du travail (18 h 30) sont les prémisses factuelles. Le marqueur « Par conséquent » introduit la conclusion : ouvrir jusqu’à 21 h deux soirs élargirait le public.",
    shortMethod: "« Par conséquent » signale directement la conclusion.",
    traps: [
      {
        choiceIndex: 0,
        tag: "raisonnement-confusion-premisse-conclusion",
        label: "Confusion entre prémisse et conclusion",
        explanation:
          "La fermeture à 18 h est un constat de départ (une prémisse), pas ce que l’auteur cherche à établir.",
      },
    ],
  },
  {
    id: "TR-RAIS-03",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 2,
    prompt:
      "« Tous les candidats qui obtiennent un entretien final dans ce cabinet ont présenté un dossier sans faute d’orthographe. Comme le dossier de Sami ne contient aucune faute, il décrochera un entretien final. »\n\nQuelle erreur logique commet ce raisonnement ?",
    choices: [
      "Il généralise des critères issus d’un échantillon devenu obsolète.",
      "Il confond une condition nécessaire avec une condition suffisante.",
      "Il évalue la personnalité du candidat plutôt que son dossier écrit.",
      "Il généralise une règle absolue depuis un seul cas particulier.",
      "Il présuppose que la qualité orthographique n’influence pas le tri.",
    ],
    correctIndex: 1,
    hint: "Avoir un dossier sans faute est indispensable (A → B), mais cela garantit-il à lui seul l’entretien (B → A) ?",
    explanation:
      "Dire « Tous les retenus ont zéro faute » signifie (Entretien → Zéro faute) : zéro faute est une condition nécessaire, pas suffisante. Conclure (Zéro faute → Entretien) inverse l’implication.",
    shortMethod: "Entretien → Sans faute ≠ Sans faute → Entretien (confusion nécessaire / suffisant).",
    traps: [
      {
        choiceIndex: 3,
        tag: "raisonnement-inversion-implication",
        label: "Mauvaise identification de la faille",
        explanation:
          "L’auteur ne généralise pas à partir de Sami : il applique une règle générale à l’envers.",
      },
    ],
  },
  {
    id: "TR-RAIS-04",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 2,
    prompt:
      "« Dans notre entreprise, les salariés en télétravail posent en moyenne 30 % d’arrêts maladie en moins que ceux présents sur site. Le télétravail réduit donc nettement les problèmes de santé. »\n\nQuel élément affaiblit le plus cette conclusion ?",
    choices: [
      "De nombreux salariés en télétravail regrettent le manque d’échanges informels quotidiens avec leurs collègues sur site.",
      "En cas de symptôme bénin, les télétravailleurs travaillent souvent chez eux sans demander d’arrêt maladie.",
      "Le budget consacré par l’entreprise à l’équipement informatique à distance a augmenté de 15 % cette année.",
      "À l’échelle nationale, la part de télétravailleurs est plus élevée dans les services que dans l’industrie.",
      "Les visites médicales réglementaires sont organisées chaque année au même rythme pour l’ensemble des salariés.",
    ],
    correctIndex: 1,
    hint: "Cherche une explication alternative à la baisse du nombre d’arrêts maladie qui n’implique pas une meilleure santé.",
    explanation:
      "Si les télétravailleurs travaillent malgré une petite maladie (présentéisme à domicile), le nombre d’arrêts baisse sans que leur état de santé soit meilleur. Le lien entre l’indicateur (arrêts) et la conclusion (santé) est directement brisé.",
    shortMethod:
      "Biais de mesure : moins d’arrêts déclarés ≠ moins de maladies si l’on travaille malade chez soi.",
  },
  {
    id: "TR-RAIS-05",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 2,
    prompt:
      "« Une chaîne de boulangeries a remplacé ses emballages plastiques par des sacs en papier dans cinq magasins pilotes, et le chiffre d’affaires de ces cinq magasins a progressé de 12 % en trois mois. La direction en déduit que le passage au papier stimule les ventes. »\n\nLequel des faits suivants affaiblit le plus cette déduction ?",
    choices: [
      "Le coût unitaire des sacs en papier dépasse de deux centimes celui des anciens emballages plastiques.",
      "Les cinq magasins pilotes ont lancé en parallèle une campagne de promotions matinales sur ces trois mois.",
      "Une partie de la clientèle réutilise régulièrement les sacs en papier de l’enseigne pour ses courses.",
      "Plusieurs enseignes concurrentes envisagent elles aussi de supprimer leurs sacs plastiques au cours de l’année.",
      "Dans l’ensemble du réseau, les ventes de viennoiseries restent traditionnellement plus élevées le dimanche matin.",
    ],
    correctIndex: 1,
    hint: "Cherche un facteur confondant intervenu exactement au même moment dans les cinq magasins pilotes.",
    explanation:
      "Si des promotions matinales ont été lancées en même temps dans les cinq magasins pilotes, on ne peut plus attribuer la hausse de 12 % aux sacs en papier : un autre facteur explique directement l’augmentation des ventes.",
    shortMethod: "Facteur confondant simultané → détruit l’attribution causale.",
  },
  {
    id: "TR-RAIS-06",
    pool: "training",
    isDiagnostic: true,
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 2,
    prompt:
      "« Les étudiants qui prennent leurs notes à la main réussissent mieux les examens de synthèse que ceux qui tapent sur ordinateur. Il faut donc encourager la prise de notes manuscrite pour améliorer la mémorisation. »\n\nQuel constat renforcerait le plus cet argument ?",
    choices: [
      "Les cahiers papier coûtent moins cher à remplacer que les ordinateurs portables utilisés par les étudiants en amphithéâtre.",
      "Répartis au hasard entre papier et clavier, les étudiants écrivant à la main réussissent encore mieux en synthèse.",
      "Les ventes de cahiers et de stylos en librairie universitaire ont progressé lors des deux dernières rentrées.",
      "La majorité des enseignants préfèrent corriger des copies imprimées plutôt que des devoirs écrits à la main.",
      "Les étudiants qui choisissent le papier avaient déjà de meilleures moyennes générales avant leur entrée en faculté.",
    ],
    correctIndex: 1,
    hint: "Quelle preuve écarte l’objection selon laquelle « les meilleurs étudiants choisissaient déjà spontanément le papier » ?",
    explanation:
      "Une répartition au hasard (randomisation) élimine le biais de sélection : elle montre que l’écart vient bien du support de prise de notes et non du profil initial des étudiants.",
    shortMethod:
      "Renforcer une causalité = neutraliser le biais de sélection grâce à un groupe aléatoire.",
  },
  {
    id: "TR-RAIS-07",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 3,
    prompt:
      "« Une ville a installé des radars pédagogiques sur dix avenues, et le nombre d’accidents y a baissé de 25 % l’année suivante. Le maire affirme que ces radars ont sauvé des vies. »\n\nQuelle information permettrait le mieux d’évaluer la solidité de cette affirmation ?",
    choices: [
      "Le coût total d’acquisition et de maintenance de ces dix radars rapporté au budget annuel de la voirie.",
      "L’évolution des accidents sur des avenues comparables de la même ville sans radar durant la même année.",
      "La proportion d’automobilistes déclarant dans un sondage municipal être favorables à la présence de ces dispositifs.",
      "Le nombre total de permis de conduire délivrés à l’échelle nationale au cours de la décennie précédente.",
      "La vitesse maximale théorique que ces panneaux lumineux peuvent mesurer et afficher en temps réel la nuit.",
    ],
    correctIndex: 1,
    hint: "Sans point de comparaison, comment savoir si la baisse n’a pas eu lieu partout dans la ville ?",
    explanation:
      "Comparer avec des avenues similaires sans radar pendant la même année (groupe témoin) permet de savoir si la baisse de 25 % est propre aux radars ou due à une tendance générale (météo, baisse du trafic, autre loi).",
    shortMethod: "Évaluer un effet = comparer au groupe témoin sur la même période.",
  },
  {
    id: "TR-RAIS-08",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 1,
    prompt:
      "« Tous les dossiers complets déposés avant vendredi 17 h sont étudiés dès lundi matin. Le dossier de Nora n’est pas étudié lundi matin. »\n\nLaquelle des propositions suivantes est nécessairement vraie ?",
    choices: [
      "Le dossier de Nora est forcément incomplet, même s’il a été envoyé à temps.",
      "Le dossier de Nora a forcément été transmis au service après vendredi 17 h.",
      "Le dossier de Nora est incomplet ou n’a pas été déposé avant vendredi 17 h.",
      "Le dossier de Nora ne pourra plus être examiné par le service cette semaine.",
      "Le dossier de Nora est à la fois incomplet et déposé après vendredi 17 h.",
    ],
    correctIndex: 2,
    hint: "Applique la contraposée : la négation de « A et B » est « non-A ou non-B ».",
    explanation:
      "Règle : (Complet ET avant vendredi 17 h) → étudié lundi matin. Comme il n’est pas étudié lundi matin, l’une au moins des deux conditions manque : il est incomplet, ou il n’a pas été déposé avant vendredi 17 h (dépôt à 17 h pile, plus tard ou absent), ou les deux.",
    shortMethod: "non-(A et B) = (non-A) ou (non-B).",
    traps: [
      {
        choiceIndex: 0,
        tag: "raisonnement-inversion-implication",
        label: "Sélection d’une seule des deux causes possibles",
        explanation:
          "Le dossier pourrait être parfaitement complet mais simplement arrivé vendredi à 18 h.",
      },
    ],
  },
  {
    id: "TR-RAIS-09",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 2,
    prompt:
      "Quatre collègues (Alice, Bruno, Chloé, Driss) réservent chacun un créneau différent parmi 9 h, 10 h, 11 h et 14 h.\n• Alice passe immédiatement avant Bruno.\n• Chloé ne passe ni à 9 h ni à 14 h.\n• Driss passe à 14 h.\n\nÀ quelle heure passe Alice ?",
    choices: [
      "Alice passe à 9 h.",
      "Alice passe à 10 h.",
      "Alice passe à 11 h.",
      "Alice passe à 14 h.",
      "On ne peut conclure.",
    ],
    correctIndex: 0,
    hint: "Place Driss à 14 h, puis regarde les seules places libres pour Chloé et le bloc (Alice, Bruno).",
    explanation:
      "Driss = 14 h. Il reste 9 h, 10 h, 11 h. Alice précède immédiatement Bruno, donc (Alice, Bruno) occupe soit (9 h, 10 h), soit (10 h, 11 h). Si (Alice, Bruno) = (10 h, 11 h), Chloé devrait aller à 9 h, ce qui est interdit ! Donc Chloé = 11 h, Alice = 9 h et Bruno = 10 h.",
    shortMethod: "Driss=14h → Chloé ∈ {10h, 11h} → bloc (A,B) contigu force A=9h, B=10h, C=11h.",
  },
  {
    id: "TR-RAIS-10",
    pool: "training",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 3,
    prompt:
      "Un restaurant constate que le temps d’attente à midi a doublé depuis le lancement de la livraison à domicile, ce qui mécontente les clients en salle. Le gérant veut restaurer un service rapide en salle sans fermer la livraison.\n\nQuelle décision répond le plus directement à cet objectif ?",
    choices: [
      "Offrir un amuse-bouche aux clients en salle afin de rendre le temps d’attente à midi plus supportable.",
      "Plafonner les commandes en livraison à midi et restreindre la carte livrable à cinq plats rapides.",
      "Augmenter de 20 % les tarifs des menus servis en salle à midi pour réduire l’affluence sur place.",
      "Simplifier la carte des desserts proposés au dîner afin d’accélérer le rythme du service du soir.",
      "Suspendre totalement le service de livraison à domicile jusqu’à la fin de la saison estivale.",
    ],
    correctIndex: 1,
    hint: "Élimine les mesures qui ne s’attaquent pas au goulot d’étranglement en cuisine à midi.",
    explanation:
      "Le problème est la saturation de la cuisine à midi par les commandes livrées. Plafonner le flux de livraison aux heures de pointe et réduire la carte livrable soulage la cuisine tout en conservant le canal livraison.",
    shortMethod: "Agir directement sur la contrainte identifiée (capacité cuisine à midi) sans trahir l’objectif.",
  },

  // ==========================================
  // EXAM POOL (15 questions — STRICTLY SEPARATE)
  // ==========================================
  {
    id: "EX-RAIS-01",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 1,
    prompt:
      "« Le nouveau manuel d’économie contient deux fois plus d’exercices corrigés que l’édition précédente. Les étudiants qui l’achèteront obtiendront donc de meilleures notes aux partiels. »\n\nQuelle hypothèse implicite est nécessaire à cet argument ?",
    choices: [
      "Le nouveau manuel coûte moins cher que les ouvrages concurrents vendus en librairie.",
      "Réaliser davantage d’exercices corrigés de ce manuel améliore la réussite aux partiels.",
      "La totalité des professeurs d’économie imposent désormais l’achat de ce manuel en cours.",
      "L’édition précédente comportait plusieurs erreurs de calcul dans les corrigés proposés.",
      "Les partiels d’économie de cette année portent uniquement sur des questions de cours.",
    ],
    correctIndex: 1,
    hint: "Relie « plus d’exercices corrigés » à « meilleures notes ».",
    explanation:
      "Sans supposer que les étudiants travaillent ces exercices et que ceux-ci préparent efficacement aux partiels, doubler leur nombre ne garantit pas de meilleures notes.",
    shortMethod: "Le pont manquant relie directement le moyen (exercices) au résultat (notes).",
  },
  {
    id: "EX-RAIS-02",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 2,
    prompt:
      "« Puisque les ventes de livres papier ont résisté malgré l’essor des liseuses, et que les librairies indépendantes accueillent un public fidèle, la disparition du livre imprimé n’est pas pour demain. »\n\nQuelle est la conclusion principale de cet énoncé ?",
    choices: [
      "Les liseuses numériques connaissent un net déclin commercial.",
      "Les ventes de livres papier résistent à l’essor numérique.",
      "La disparition du livre imprimé n’est pas imminente.",
      "Les ventes de livres papier progressent chaque trimestre.",
      "Les lecteurs rejettent en bloc les formats numériques.",
    ],
    correctIndex: 2,
    hint: "« Puisque... » introduit les prémisses ; la proposition principale porte la conclusion.",
    explanation:
      "Les deux premiers segments introduits par « Puisque » sont les justifications ; la thèse défendue est que le livre imprimé ne va pas disparaître prochainement.",
    shortMethod: "Structure « Puisque [Prémisses], [Conclusion] ».",
  },
  {
    id: "EX-RAIS-03",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 2,
    prompt:
      "« Aucun des 12 candidats recrutés cette année n’a étudié à l’étranger. Ce cabinet rejette donc systématiquement les profils internationaux. »\n\nQuelle faille caractérise le mieux ce raisonnement ?",
    choices: [
      "Il ignore le nombre de profils internationaux ayant réellement postulé.",
      "Il confond les recrutements actuels avec ceux de l’exercice précédent.",
      "Il suppose que les 12 recrues possèdent toutes un diplôme identique.",
      "Il contredit directement le nombre total des 12 candidats recrutés.",
      "Il présume que tous les diplômés locaux maîtrisent une langue étrangère.",
    ],
    correctIndex: 0,
    hint: "Si aucun profil international n’a postulé, peut-on conclure à un rejet systématique ?",
    explanation:
      "Conclure à un rejet sans connaître le nombre de candidatures internationales (dénominateur absent) est une inférence abusive : il se peut que très peu ou aucun n’ait postulé.",
    shortMethod: "Toujours vérifier le dénominateur (combien ont postulé ?).",
  },
  {
    id: "EX-RAIS-04",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 2,
    prompt:
      "« Il faut rendre les musées gratuits toute l’année, car les pays qui l’ont fait ont vu leur fréquentation augmenter. »\n\nQuel présupposé sous-tend cette recommandation ?",
    choices: [
      "La gratuité intégrale rend négligeables tous les coûts d’entretien des musées.",
      "Accroître la fréquentation est un objectif prioritaire qui justifie la mesure.",
      "Les touristes étrangers visitent beaucoup plus de musées que les résidents locaux.",
      "Les expositions temporaires attirent davantage le public que les collections fixes.",
      "Les visiteurs apprécient davantage une œuvre lorsque l’accès au musée est gratuit.",
    ],
    correctIndex: 1,
    hint: "Pour passer d’un constat (« la fréquentation monte ») à une injonction (« il faut »), quelle valeur est présupposée ?",
    explanation:
      "Passer d’un fait (hausse de fréquentation) à une norme (« il faut ») présuppose que cette hausse est souhaitable et suffisante pour justifier la gratuité.",
    shortMethod: "Fait → « Il faut » exige un présupposé de valeur reliant ce fait à l’objectif.",
  },
  {
    id: "EX-RAIS-05",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-structure",
    difficulty: 3,
    prompt:
      "« Soit on investit dans l’isolation thermique, soit les factures de chauffage exploseront. Or la copropriété a voté les travaux d’isolation ; les factures vont donc nécessairement baisser de moitié. »\n\nQue peut-on reprocher à la conclusion ?",
    choices: [
      "Elle repose sur un vote qui n’a pas recueilli l’unanimité des copropriétaires.",
      "Elle surinterprète l’alternative en annonçant une baisse de moitié non garantie.",
      "Elle laisse entendre que les travaux d’isolation votés resteront sans aucun effet.",
      "Elle inverse l’ordre des deux termes présentés dans l’alternative de départ.",
      "Elle néglige la hausse saisonnière des dépenses de climatisation durant l’été.",
    ],
    correctIndex: 1,
    hint: "Compare « ne pas exploser » et « baisser de moitié ».",
    explanation:
      "Éviter une explosion des factures n’implique nullement qu’elles baisseront de moitié : elles pourraient simplement se stabiliser ou diminuer légèrement.",
    shortMethod: "Ne pas exploser ≠ baisser de 50 % (glissement abusif dans la conclusion).",
  },
  {
    id: "EX-RAIS-06",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 1,
    prompt:
      "« Les habitants des quartiers comptant de nombreux parcs déclarent un niveau de stress plus faible. Planter des arbres dans un quartier suffit donc à faire baisser le stress de ses résidents. »\n\nQuel fait affaiblit le plus cette conclusion ?",
    choices: [
      "Certaines essences d’arbres urbains mettent plus de dix ans à atteindre leur taille adulte après plantation.",
      "Les quartiers dotés de parcs sont aussi plus calmes et plus aisés, facteurs réduisant le stress.",
      "Les principaux parcs municipaux ferment leurs grilles au public chaque soir dès la tombée de la nuit.",
      "Les habitants des quartiers boisés pratiquent davantage la course à pied en plein air le week-end.",
      "La municipalité publie chaque année un rapport complet sur son programme local de végétalisation urbaine.",
    ],
    correctIndex: 1,
    hint: "Cherche des variables confondantes liées à la fois aux parcs et au stress.",
    explanation:
      "Si le calme et le niveau de revenus diffèrent fortement entre quartiers avec et sans parcs, la corrélation observée ne prouve pas que les arbres suffisent à faire baisser le stress.",
    shortMethod: "Facteur tiers (revenus, calme) = explication alternative de la corrélation.",
  },
  {
    id: "EX-RAIS-07",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 2,
    prompt:
      "« Depuis l’ouverture d’une ligne de tramway sur l’avenue Pasteur, la vacance commerciale y est tombée de 18 % à 7 %. Le tramway a donc redynamisé le commerce de proximité. »\n\nQuel élément renforcerait le plus cette analyse ?",
    choices: [
      "Les rames de tramway circulent toutes les six minutes aux heures de pointe sur l’ensemble de l’avenue.",
      "Sur les avenues comparables sans tramway, la vacance commerciale est restée à 17 % sur la période.",
      "Le tarif unitaire du billet de tramway a augmenté de dix centimes au cours de l’exercice budgétaire passé.",
      "La mairie a parallèlement réduit de moitié la taxe foncière des boutiques de l’avenue durant la période.",
      "La majorité des commerçants de l’avenue avaient rénové leurs devantures près de dix ans avant les travaux.",
    ],
    correctIndex: 1,
    hint: "Quel élément écarte l’hypothèse d’une embellie économique générale dans toute la ville ?",
    explanation:
      "Montrer que les avenues comparables sans tramway n’ont pas connu cette baisse écarte l’effet conjoncturel global et renforce l’attribution au tramway.",
    shortMethod: "Groupe témoin stable → renforce nettement le rôle du tramway.",
  },
  {
    id: "EX-RAIS-08",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 2,
    prompt:
      "« Une enquête menée en ligne auprès des abonnés d’un magazine automobile montre que 88 % des répondants sont opposés aux zones à faibles émissions. Les Français rejettent donc massivement cette mesure. »\n\nQuelle est la critique la plus pertinente ?",
    choices: [
      "Un questionnaire en ligne de quinze questions ne permet pas de mesurer toutes les nuances d’opinion.",
      "Les lecteurs volontaires d’un magazine automobile ne sont pas représentatifs de l’ensemble des Français.",
      "L’enquête exclut les abonnés qui préfèrent lire ce magazine automobile en version papier plutôt qu’en ligne.",
      "L’étude ne compare pas l’avis des répondants avec celui des automobilistes d’autres pays européens.",
      "Une opposition de 88 % laisse encore subsister une minorité de répondants favorables à cette mesure.",
    ],
    correctIndex: 1,
    hint: "Regarde qui a répondu au sondage et à qui la conclusion s’étend.",
    explanation:
      "Généraliser les réponses auto-sélectionnées de lecteurs d’un magazine spécialisé à toute la population française constitue un biais d’échantillonnage majeur.",
    shortMethod: "Échantillon biaisé → impossible de généraliser à toute la population.",
  },
  {
    id: "EX-RAIS-09",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 3,
    prompt:
      "« Les véhicules électriques ont moins de pièces mécaniques d’usure que les véhicules thermiques ; leur entretien courant est donc moins coûteux. Pourtant, les primes d’assurance de certains modèles électriques sont parfois plus élevées. »\n\nQuel fait résout le mieux ce paradoxe apparent ?",
    choices: [
      "La plupart des conducteurs de voitures électriques effectuent surtout des trajets courts en zone urbaine.",
      "Après un accident, remplacer la batterie ou les capteurs coûte très cher, alourdissant les sinistres couverts.",
      "Le tarif réglementé de l’électricité pour la recharge à domicile varie sensiblement selon les périodes de l’année.",
      "L’entretien courant d’un modèle électrique inclut encore le contrôle des freins et des essuie-glaces.",
      "La plupart des compagnies d’assurance proposent désormais des devis comparatifs en ligne pour chaque motorisation.",
    ],
    correctIndex: 1,
    hint: "Distingue l’entretien courant (payé par le propriétaire) du coût de réparation après accident (payé par l’assureur).",
    explanation:
      "L’assurance tarife le coût des sinistres, pas les vidanges courantes. Des batteries et capteurs coûteux à remplacer après accident expliquent des primes plus élevées malgré un entretien courant moindre.",
    shortMethod: "Résoudre un paradoxe = montrer que les deux constats portent sur deux mécanismes compatibles.",
  },
  {
    id: "EX-RAIS-10",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-evaluer-argument",
    difficulty: 3,
    prompt:
      "« Une plateforme de cours affirme que 90 % de ses utilisateurs qui terminent le programme de 12 semaines réussissent leur certification, et en conclut que son programme garantit presque le succès à tout nouvel inscrit. »\n\nQuel biais fragilise le plus cette conclusion ?",
    choices: [
      "Une formation étalée sur douze semaines reste trop courte pour couvrir l’ensemble d’un programme dense.",
      "Le chiffre ne mesure que les finissants et exclut les inscrits ayant abandonné en cours de programme.",
      "L’examen final de certification consiste en une série de questions à choix multiples sous temps limité.",
      "Une grande partie des utilisateurs suivent les modules vidéo le soir après leur journée de travail.",
      "La plateforme propose un accès sur application mobile en complément de son interface web classique.",
    ],
    correctIndex: 1,
    hint: "Que deviennent les inscrits qui décrochent à la semaine 3 ?",
    explanation:
      "Ne compter que les finissants exclut tous ceux qui ont abandonné parce qu’ils étaient en difficulté : le taux de réussite rapporté à tous les inscrits peut être beaucoup plus bas.",
    shortMethod: "Biais du survivant : mesurer seulement ceux qui terminent gonfle artificiellement le taux.",
  },
  {
    id: "EX-RAIS-11",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 1,
    prompt:
      "« Aucun membre du jury ne coache de candidat. Or Youssef coache un candidat. »\n\nQue peut-on déduire avec certitude ?",
    choices: [
      "Youssef est lui-même inscrit en tant que candidat.",
      "Youssef ne fait pas partie des membres du jury.",
      "Le candidat coaché par Youssef sera exclu du concours.",
      "Des membres du jury ont déjà coaché des candidats.",
      "Youssef ne connaît aucun membre actuel du jury.",
    ],
    correctIndex: 1,
    hint: "Jury → ne coache pas. Donc coache → ?",
    explanation:
      "Si aucun membre du jury ne coache de candidat, toute personne qui coache un candidat n’est nécessairement pas membre du jury (contraposée directe).",
    shortMethod: "Jury → ¬Coache ⇒ Coache → ¬Jury.",
  },
  {
    id: "EX-RAIS-12",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 2,
    prompt:
      "Dans un tournoi, cinq équipes (A, B, C, D, E) finissent sans ex æquo.\n• A finit devant B et derrière C.\n• D finit devant C.\n• E finit exactement entre A et B.\n\nQuelle équipe termine à la 3e place ?",
    choices: ["A", "B", "C", "D", "E"],
    correctIndex: 0,
    hint: "Ordonne progressivement du 1er au 5e : D > C > A > E > B.",
    explanation:
      "D > C > A > B. Puisque E est exactement entre A et B, l’unique classement possible est : 1. D, 2. C, 3. A, 4. E, 5. B. L’équipe A est donc 3e.",
    shortMethod: "Chaîne stricte : D > C > A > E > B → 3e = A.",
  },
  {
    id: "EX-RAIS-13",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 2,
    prompt:
      "« Si le serveur principal tombe en panne, le site bascule automatiquement sur le serveur de secours. Le site est actuellement sur le serveur de secours. »\n\nQue peut-on conclure avec certitude ?",
    choices: [
      "Le serveur principal est nécessairement en panne à cet instant.",
      "Le serveur de secours va lui aussi subir une panne sous peu.",
      "On ne peut pas affirmer que le serveur principal est en panne.",
      "Le serveur principal continue de fonctionner tout à fait normalement.",
      "Le basculement du site provient à coup sûr d’une maintenance.",
    ],
    correctIndex: 2,
    hint: "Panne → Secours, mais Secours implique-t-il Panne ?",
    explanation:
      "De (Panne → Secours) et (Secours), on ne peut pas déduire (Panne) : affirmer le conséquent est un sophisme classique, car une autre cause (ex. maintenance) peut déclencher le serveur de secours.",
    shortMethod: "P → Q et Q ne prouve jamais P.",
  },
  {
    id: "EX-RAIS-14",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 2,
    prompt:
      "Une PME industrielle doit choisir entre deux fournisseurs de composants. Le fournisseur X est 8 % moins cher mais a connu trois retards de livraison en six mois ; le fournisseur Y est plus cher mais garantit un délai contractuel avec pénalités, alors que chaque jour d’arrêt de l’usine coûte l’équivalent de 15 % du contrat annuel.\n\nQuel choix paraît le plus rationnel ?",
    choices: [
      "Choisir X afin de garantir immédiatement une réduction de 8 % sur le prix facial.",
      "Choisir Y, car un jour d’arrêt d’usine efface largement l’économie de 8 % offerte par X.",
      "Mettre l’usine à l’arrêt durant un mois afin de qualifier un troisième fournisseur.",
      "Commander chez Y sans clause de délai garanti afin de réduire les frais juridiques.",
      "Choisir X en supposant que trois retards passés réduisent le risque de retard futur.",
    ],
    correctIndex: 1,
    hint: "Compare l’économie (8 %) au coût d’un seul jour de retard (15 %).",
    explanation:
      "Un seul jour d’arrêt coûte 15 % du contrat annuel, soit presque le double de l’économie potentielle (8 %) chez X, dont la fiabilité est déjà défaillante. Le risque attendu favorise nettement Y.",
    shortMethod: "Comparer l’économie certaine (8 %) au coût d’un risque très probable (15 %/jour).",
  },
  {
    id: "EX-RAIS-15",
    pool: "exam",
    subtest: "raisonnement",
    skillId: "rais-deduction-jugement",
    difficulty: 3,
    prompt:
      "Trois boîtes fermées contiennent l’une uniquement des pommes, une autre uniquement des poires, et la troisième un mélange de pommes et de poires. Elles portent chacune une étiquette, mais TOUTES les étiquettes sont fausses :\n• Boîte 1 : « Pommes »\n• Boîte 2 : « Poires »\n• Boîte 3 : « Pommes et Poires »\nVous tirez un fruit au hasard de la boîte 3 : c’est une pomme.\n\nQue contient la boîte 2 (étiquetée « Poires ») ?",
    choices: [
      "La boîte 2 ne contient que des pommes.",
      "La boîte 2 ne contient que des poires.",
      "La boîte 2 contient un mélange des deux.",
      "Impossible à savoir sans ouvrir la boîte 1.",
      "Impossible à savoir sans ouvrir la boîte 2.",
    ],
    correctIndex: 2,
    hint: "La boîte 3 ne peut pas contenir le mélange ; comme on y tire une pomme, elle contient uniquement des pommes !",
    explanation:
      "Puisque l’étiquette de la boîte 3 (« Pommes et Poires ») est fausse et qu’elle contient une pomme, la boîte 3 contient uniquement des pommes. Il reste « Poires » et « Mélange » pour les boîtes 1 et 2. Comme la boîte 2 ne peut pas contenir « Poires » (étiquette fausse), la boîte 2 contient forcément le mélange pommes et poires (et la boîte 1 les poires).",
    shortMethod: "Boîte 3 = Pommes → Boîte 2 ≠ Poires ⇒ Boîte 2 = Mélange.",
  },
];
