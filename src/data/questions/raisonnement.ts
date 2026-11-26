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
      "Le prix moyen des vélos électriques va baisser l’an prochain.",
      "Les acheteurs de ces vélos les utilisent à la place de leur voiture aux heures de pointe.",
      "La métropole a construit plus de pistes cyclables que les villes voisines.",
      "Les transports en commun sont déjà saturés le matin.",
      "Le nombre d’habitants de la métropole reste strictement constant sur dix ans.",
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
      "Les bibliothèques municipales ferment actuellement à 18 h.",
      "La majorité des actifs quittent leur travail après 18 h 30.",
      "Les actifs lisent moins que les retraités.",
      "Ouvrir deux soirs par semaine jusqu’à 21 h permettrait d’élargir le public.",
      "Le budget municipal permet de financer deux nocturnes.",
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
      "Il s’appuie sur un échantillon trop ancien.",
      "Il confond une condition nécessaire avec une condition suffisante.",
      "Il attaque la personne au lieu d’analyser son dossier.",
      "Il généralise à partir d’un seul cas isolé.",
      "Il suppose que l’orthographe n’a aucune importance.",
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
      "Certains salariés apprécient le contact quotidien avec leurs collègues au bureau.",
      "En cas de symptôme bénin, les télétravailleurs continuent souvent à travailler depuis chez eux sans demander d’arrêt maladie.",
      "Le coût de l’équipement informatique a légèrement augmenté cette année.",
      "La proportion de télétravailleurs est plus élevée dans le secteur des services que dans l’industrie.",
      "Les visites médicales annuelles sont obligatoires pour tous les salariés.",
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
      "Les sacs en papier coûtent 2 centimes de plus à l’unité que les sacs plastiques.",
      "Les cinq magasins pilotes ont simultanément lancé une campagne de promotions matinales pendant ces trois mois.",
      "Plusieurs clients réutilisent leurs sacs en papier chez eux.",
      "Les concurrents envisagent eux aussi d’abandonner le plastique l’an prochain.",
      "Les ventes de viennoiseries sont traditionnellement plus fortes le dimanche.",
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
      "Les ordinateurs portables sont plus lourds à transporter que les cahiers.",
      "Dans une expérience où les étudiants sont répartis au hasard entre papier et clavier, ceux qui écrivent à la main obtiennent encore de meilleurs résultats de synthèse.",
      "Les ventes de stylos ont augmenté lors de la dernière rentrée universitaire.",
      "Certains professeurs préfèrent relire des copies imprimées.",
      "La plupart des étudiants possèdent aujourd’hui un smartphone.",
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
      "La couleur des panneaux choisis par la mairie.",
      "L’évolution du nombre d’accidents sur des avenues comparables de la même ville non équipées de radars durant la même période.",
      "Le nom du fournisseur des radars pédagogiques.",
      "Le nombre total de permis de conduire délivrés dans le pays dix ans plus tôt.",
      "La durée de garantie constructeur de chaque radar.",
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
      "Le dossier de Nora est incomplet.",
      "Le dossier de Nora a été déposé après vendredi 17 h.",
      "Le dossier de Nora est incomplet ou n’a pas été déposé avant vendredi 17 h (ou les deux).",
      "Le dossier de Nora ne sera jamais étudié.",
      "Aucun dossier n’a été étudié lundi matin.",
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
    choices: ["9 h", "10 h", "11 h", "14 h", "Impossible à déterminer"],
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
      "Repeindre la salle pour rendre l’attente plus agréable.",
      "Définir un plafond de commandes en livraison aux heures de pointe et simplifier la carte livrable à cinq plats rapides.",
      "Augmenter les prix de 30 % pour les clients présents en salle.",
      "Supprimer la carte des desserts le soir uniquement.",
      "Arrêter toute communication sur les réseaux sociaux.",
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
      "Le manuel coûte moins cher que ses concurrents.",
      "Faire davantage d’exercices corrigés de ce manuel améliore effectivement la réussite aux partiels.",
      "Tous les professeurs recommandent ce manuel.",
      "L’édition précédente contenait des erreurs d’impression.",
      "Les partiels d’économie auront lieu en juin.",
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
      "Les liseuses sont en déclin commercial.",
      "Les librairies indépendantes sont plus rentables que les grandes surfaces.",
      "La disparition du livre imprimé n’est pas imminente.",
      "Les ventes de livres papier progressent de 15 % par an.",
      "Les lecteurs refusent les formats numériques.",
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
      "Il ignore combien de profils internationaux avaient réellement postulé.",
      "Il utilise un vocabulaire trop technique.",
      "Il confond l’année en cours avec l’année précédente.",
      "Il affirme que tous les candidats recrutés ont le même diplôme.",
      "Il contredit le fait que 12 personnes ont été recrutées.",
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
      "Les musées gratuits n’ont aucun coût d’entretien.",
      "L’augmentation de la fréquentation constitue un objectif prioritaire qui justifie la mesure.",
      "Les touristes étrangers visitent plus de musées que les habitants.",
      "Les expositions temporaires attirent davantage que les collections permanentes.",
      "Tous les musées ont la même superficie.",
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
      "Elle s’appuie sur un vote non unanime.",
      "Elle surinterprète l’alternative initiale en annonçant une baisse de moitié qui n’est jamais garantie.",
      "Elle affirme que l’isolation est inutile.",
      "Elle inverse les deux termes du « soit... soit... ».",
      "Elle oublie le prix de l’électricité en été.",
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
      "Certaines espèces d’arbres poussent plus vite que d’autres.",
      "Les quartiers dotés de nombreux parcs sont aussi, en moyenne, plus calmes et plus aisés, facteurs connus pour réduire le stress.",
      "Les parcs ferment parfois à la tombée de la nuit.",
      "Les joggeurs fréquentent davantage les parcs le samedi matin.",
      "La mairie publie chaque année un plan de végétalisation.",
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
      "Le tramway circule toutes les six minutes aux heures de pointe.",
      "Sur les avenues voisines comparables sans tramway, la vacance commerciale est restée stable autour de 17 % sur la même période.",
      "Le ticket de tramway a augmenté de 10 centimes l’an dernier.",
      "L’avenue Pasteur porte le nom d’un scientifique célèbre.",
      "Les commerçants ont repeint leurs devantures il y a dix ans.",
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
      "Le chiffre de 88 % n’est pas un multiple de 10.",
      "L’échantillon interrogé (lecteurs volontaires d’un magazine automobile) n’est pas représentatif de l’ensemble des Français.",
      "Certaines personnes lisent le magazine en version papier plutôt qu’en ligne.",
      "Les zones à faibles émissions existent aussi dans d’autres pays européens.",
      "Le questionnaire comportait quinze questions.",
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
      "Les conducteurs de véhicules électriques roulent uniquement en ville.",
      "En cas de choc, la batterie ou les capteurs intégrés coûtent très cher à remplacer ou à réparer, ce qui renchérit les sinistres couverts par l’assureur.",
      "Le prix de l’électricité varie selon les saisons.",
      "L’entretien courant comprend la vérification des essuie-glaces.",
      "Les assureurs proposent tous des contrats en ligne.",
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
      "Le programme dure 12 semaines et non 10.",
      "La statistique ne porte que sur ceux qui vont au bout, en excluant les inscrits qui abandonnent en cours de route (biais du survivant).",
      "La certification comporte des questions à choix multiples.",
      "Certains utilisateurs étudient le soir après leur journée.",
      "La plateforme propose une version mobile.",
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
      "Youssef est lui-même candidat.",
      "Youssef n’est pas membre du jury.",
      "Le candidat coaché par Youssef sera disqualifié.",
      "Certains membres du jury ont déjà coaché des candidats par le passé.",
      "Youssef ne connaît aucun membre du jury.",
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
      "Le serveur principal est forcément en panne.",
      "Le serveur de secours va tomber en panne.",
      "On ne peut pas affirmer que le serveur principal est en panne (le basculement peut aussi résulter d’une maintenance manuelle).",
      "Le serveur principal fonctionne normalement.",
      "Les deux serveurs sont éteints.",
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
      "Choisir X uniquement parce que son prix facial est inférieur de 8 %.",
      "Choisir Y, car un seul jour d’arrêt d’usine effacerait largement l’économie de 8 % promise par X.",
      "Refuser les deux fournisseurs et arrêter la production pendant trois mois.",
      "Commander sans contrat écrit pour gagner du temps.",
      "Tirer au sort afin d’éviter tout biais.",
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
      "Uniquement des pommes",
      "Uniquement des poires",
      "Un mélange de pommes et de poires",
      "Elle est vide",
      "Impossible à déterminer",
    ],
    correctIndex: 2,
    hint: "La boîte 3 ne peut pas contenir le mélange ; comme on y tire une pomme, elle contient uniquement des pommes !",
    explanation:
      "Puisque l’étiquette de la boîte 3 (« Pommes et Poires ») est fausse et qu’elle contient une pomme, la boîte 3 contient uniquement des pommes. Il reste « Poires » et « Mélange » pour les boîtes 1 et 2. Comme la boîte 2 ne peut pas contenir « Poires » (étiquette fausse), la boîte 2 contient forcément le mélange pommes et poires (et la boîte 1 les poires).",
    shortMethod: "Boîte 3 = Pommes → Boîte 2 ≠ Poires ⇒ Boîte 2 = Mélange.",
  },
];
