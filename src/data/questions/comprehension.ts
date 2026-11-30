import type { Question } from "@/types/domain";

export const COMPREHENSION_QUESTIONS: Question[] = [
  // ==========================================
  // TRAINING POOL (10 questions, 2 diagnostic)
  // ==========================================
  {
    id: "TR-COMP-01",
    pool: "training",
    isDiagnostic: true,
    subtest: "comprehension",
    skillId: "comp-idee-principale",
    difficulty: 1,
    passageId: "PASS-TR-01",
    prompt:
      "Quelle proposition résume le plus fidèlement l’idée principale du texte ?",
    choices: [
      "Le train de nuit s’impose comme un remplaçant universel de l’avion sur les liaisons européennes grâce à son bilan carbone.",
      "Le retour des trains de nuit répond à une demande réelle, mais reste limité par des freins économiques et techniques.",
      "Les compagnies aériennes à bas coûts freinent l’essor du train de nuit en imposant des péages ferroviaires très hétérogènes.",
      "La réouverture des lignes reliant Paris, Vienne ou Berlin montre que les opérateurs publics remplacent peu à peu le TGV.",
      "L’amortissement rapide des rames nocturnes permet désormais aux trains de nuit de concurrencer le TGV sur chaque liaison.",
    ],
    correctIndex: 1,
    hint: "Relis ensemble le premier paragraphe (essor) et les deux suivants (limites économiques et périmètre pertinent).",
    explanation:
      "Le texte articule deux constats équilibrés : un regain de demande sur le segment 600–1 200 km (§1 et §3), tempéré par une rentabilité fragile, des péages hétérogènes et des travaux nocturnes (§2).",
    shortMethod:
      "La bonne thèse tient ensemble les deux mouvements du texte : regain réel + freins structurels.",
    passageEvidence:
      "§1 (« regain d’intérêt »), §2 (« essor demeure fragile sur le plan économique ») et §3 (« complément pertinent sur les distances comprises entre 600 et 1 200 kilomètres »).",
    traps: [
      {
        choiceIndex: 0,
        tag: "comprehension-nuance-inversee",
        label: "Suppression de la nuance centrale",
        explanation:
          "Le §3 précise explicitement que le train de nuit est un « complément pertinent » et non « un remplaçant universel de l’avion ».",
      },
    ],
  },
  {
    id: "TR-COMP-02",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 1,
    passageId: "PASS-TR-01",
    prompt:
      "Selon le texte, pourquoi l’amortissement d’une rame de nuit est-il plus lourd que celui d’un TGV ?",
    choices: [
      "Parce que les travaux de maintenance nocturnes contraignent les opérateurs publics à annuler la majorité des liaisons.",
      "Parce que les péages ferroviaires hétérogènes entre pays européens renchérissent le coût d’achat du matériel roulant.",
      "Parce qu’elle ne réalise qu’un trajet par vingt-quatre heures, contre plusieurs allers-retours quotidiens pour un TGV.",
      "Parce que les opérateurs doivent proposer des tarifs inférieurs à ceux des compagnies aériennes à bas coûts.",
      "Parce que les distances comprises entre 600 et 1 200 kilomètres exigent des rames techniquement plus coûteuses.",
    ],
    correctIndex: 2,
    hint: "Cherche le mot « amortissement » dans le deuxième paragraphe.",
    explanation:
      "Le paragraphe 2 compare directement la fréquence d’utilisation quotidienne : plusieurs allers-retours par jour pour un TGV contre un seul trajet par 24 heures pour une rame de nuit.",
    shortMethod: "Repérage direct sur le mot-clé « amortissement » au §2.",
    passageEvidence:
      "§2 : « Contrairement à un TGV qui effectue plusieurs allers-retours quotidiens, une rame de nuit ne réalise qu’un seul trajet par vingt-quatre heures, ce qui alourdit mécaniquement l’amortissement du matériel roulant. »",
  },
  {
    id: "TR-COMP-03",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 2,
    passageId: "PASS-TR-01",
    prompt:
      "Que peut-on déduire du dernier paragraphe à propos de l’avenir des trains de nuit sans intervention publique ?",
    choices: [
      "Toutes les liaisons de nuit récemment rouvertes en Europe occidentale finiront par disparaître totalement.",
      "Leur développement restera vraisemblablement limité à quelques grands axes plutôt que de se généraliser.",
      "Les trains de nuit parviendront à remplacer le TGV sur les distances inférieures à six cents kilomètres.",
      "Les opérateurs privés prendront seuls en charge l’harmonisation technique de tous les réseaux européens.",
      "La demande des voyageurs soucieux de leur bilan carbone suffira à rentabiliser toutes les liaisons européennes.",
    ],
    correctIndex: 1,
    hint: "Relis la dernière phrase du paragraphe 3 en prêtant attention à la condition posée (« Sans subventions... »).",
    explanation:
      "L’auteur conclut que, faute de subventions ciblées et d’harmonisation technique, le développement du train de nuit restera « cantonné à quelques axes majeurs ».",
    shortMethod: "Relier la dernière phrase sans la durcir en disparition totale.",
    passageEvidence:
      "§3 : « Sans subventions ciblées ni harmonisation technique entre réseaux européens, son développement restera cantonné à quelques axes majeurs. »",
    traps: [
      {
        choiceIndex: 0,
        tag: "comprehension-hors-texte",
        label: "Extrapolation absolue",
        explanation:
          "Rester « cantonné à quelques axes majeurs » ne signifie pas que toutes les liaisons disparaîtront totalement.",
      },
    ],
  },
  {
    id: "TR-COMP-04",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 1,
    passageId: "PASS-TR-02",
    prompt:
      "D’après le premier paragraphe, qu’est-ce qui explique l’amélioration moyenne de la note de réparabilité des ordinateurs portables et des lave-linge ?",
    choices: [
      "Principalement d’une refonte matérielle complète des châssis imposée à tous les fabricants en France.",
      "Autant d’un accès facilité aux manuels et pièces détachées que d’une refonte matérielle des châssis.",
      "Surtout d’une baisse moyenne des prix de vente qui incite les enseignes à valoriser l’étiquette.",
      "Avant tout d’essais indépendants de fiabilité menés en magasin avant la mise en rayon des modèles.",
      "D’une meilleure traçabilité des pannes mise en place par les enseignes auprès des acheteurs.",
    ],
    correctIndex: 1,
    hint: "Repère l’expression « autant de... que de... » dans le premier paragraphe.",
    explanation:
      "Le paragraphe 1 souligne que la progression moyenne de la note tient autant à la documentation et aux pièces détachées qu’à une modification physique des châssis.",
    shortMethod: "Vérifier l’équilibre « autant... que... » au §1.",
    passageEvidence:
      "§1 : « l’amélioration moyenne de la note provient d’ailleurs autant de l’accès facilité aux manuels et aux pièces détachées que d’une refonte matérielle des châssis. »",
  },
  {
    id: "TR-COMP-05",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-idee-principale",
    difficulty: 2,
    passageId: "PASS-TR-02",
    prompt:
      "Quelle est la posture de l’auteur vis-à-vis de l’indice de réparabilité ?",
    choices: [
      "Franchement critique, car il juge que l’étiquette en rayon se réduit déjà à un argument commercial.",
      "Très enthousiaste, car il estime que la note de réparabilité prime désormais sur le prix en magasin.",
      "Nuancée et analytique : il relève des progrès concrets tout en soulignant ses limites commerciales.",
      "Purement descriptive, car il se borne à citer des chiffres sans évoquer aucune limite du dispositif.",
      "Sceptique envers les acheteurs, qu’il accuse de négliger la documentation technique des fabricants.",
    ],
    correctIndex: 2,
    hint: "Observe la progression : effets mesurés (§1), limites en magasin (§2), exigences futures (§3).",
    explanation:
      "L’auteur relève des progrès documentaires réels (§1), note que le prix reste décisif au-delà de 10 % d’écart (§2) et pose les conditions nécessaires pour que le futur indice de durabilité soit crédible (§3).",
    shortMethod: "Constat mesuré + limites factuelles + conditions de progrès = posture nuancée et analytique.",
    passageEvidence:
      "§1 (« ont sensiblement revu »), §2 (« tableau contrasté ») et §3 (« conditions indispensables pour éviter... »).",
  },
  {
    id: "TR-COMP-06",
    pool: "training",
    isDiagnostic: true,
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 2,
    passageId: "PASS-TR-02",
    prompt:
      "Selon les éléments du paragraphe 2, dans quelle situation l’indice de réparabilité a-t-il le plus de chances de faire pencher la décision d’un acheteur ?",
    choices: [
      "Lorsqu’un appareil mieux noté coûte environ 25 % plus cher que son principal concurrent.",
      "Lorsqu’un modèle très bien noté impose plusieurs semaines d’attente avant d’être livré.",
      "Lorsque deux modèles disponibles sont jugés équivalents et affichent des prix proches.",
      "Lorsqu’un fabricant publie uniquement un indice de durabilité fondé sur des essais externes.",
      "Lorsque l’écart tarifaire entre deux appareils dépasse 10 % en faveur du modèle moins noté.",
    ],
    correctIndex: 2,
    hint: "Relis la fin du paragraphe 2 sur l’écart tarifaire de 10 % et le rôle d’arbitrage.",
    explanation:
      "Le paragraphe 2 indique que le prix et la disponibilité dominent dès que l’écart dépasse 10 %, et que l’indice arbitre surtout « entre deux produits jugés équivalents par ailleurs ».",
    shortMethod: "Rôle d’arbitrage entre deux produits équivalents et disponibles à prix proches (§2).",
    passageEvidence:
      "§2 : « le prix et la disponibilité immédiate restent déterminants lorsque l’écart tarifaire dépasse 10 %. L’indice joue donc surtout un rôle d’arbitrage entre deux produits jugés équivalents par ailleurs. »",
    traps: [
      {
        choiceIndex: 0,
        tag: "comprehension-nuance-inversee",
        label: "Contradiction directe du seuil mentionné",
        explanation:
          "Au-delà de 10 % d’écart de prix, le texte précise justement que le prix redevient déterminant (donc 25 % bloque l’effet de l’indice).",
      },
    ],
  },
  {
    id: "TR-COMP-07",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 3,
    passageId: "PASS-TR-02",
    prompt:
      "Quel risque l’auteur associe-t-il au passage à un indice de durabilité s’il n’est pas accompagné d’essais indépendants ?",
    choices: [
      "Que les fabricants cessent de publier les manuels techniques et les pièces détachées.",
      "Que la note se réduise surtout à un argument marketing sans garantie réelle de fiabilité.",
      "Que les consommateurs renoncent à comparer les prix des appareils exposés en magasin.",
      "Que les écarts tarifaires entre modèles équivalents dépassent systématiquement le seuil des 10 %.",
      "Que les enseignes retirent l’étiquette affichée sur les ordinateurs portables et les lave-linge.",
    ],
    correctIndex: 1,
    hint: "Relis la toute fin du paragraphe 3.",
    explanation:
      "L’auteur précise que des essais indépendants et une traçabilité des pannes sont indispensables « pour éviter que la note ne se réduise à un argument commercial ».",
    shortMethod: "« Argument commercial » = outil de marketing sans preuve indépendante (§3).",
    passageEvidence:
      "§3 : « conditions indispensables pour éviter que la note ne se réduise à un argument commercial. »",
  },
  {
    id: "TR-COMP-08",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 1,
    passageId: "PASS-TR-03",
    prompt:
      "Pourquoi les directions immobilières apprécient-elles le « flex office » selon le premier paragraphe ?",
    choices: [
      "Parce qu’il ramène mécaniquement le taux de présence des équipes hybrides au-delà de 55 % chaque semaine.",
      "Parce qu’avec environ 55 % de présence moyenne, réduire les postes individuels libère de la surface utile.",
      "Parce qu’il permet de supprimer les salles de réunion afin d’installer davantage de bureaux individuels.",
      "Parce qu’il garantit immédiatement une hausse des échanges spontanés entre tous les services du siège.",
      "Parce qu’il dispense les équipes de définir des règles précises sur l’acoustique et les usages.",
    ],
    correctIndex: 1,
    hint: "Cherche le chiffre 55 % dans le premier paragraphe.",
    explanation:
      "Avec environ 55 % de présence moyenne, diminuer les bureaux attribués libère des mètres carrés réaffectables à des salles de réunion ou des zones calmes.",
    shortMethod: "Repérage direct au §1 autour de 55 % et des mètres carrés libérés.",
    passageEvidence:
      "§1 : « lorsque le taux de présence moyen plafonne autour de 55 %, réduire le nombre de postes individuels libère des mètres carrés pour des salles de réunion ou des zones calmes. »",
  },
  {
    id: "TR-COMP-09",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-idee-principale",
    difficulty: 2,
    passageId: "PASS-TR-03",
    prompt:
      "Selon la conclusion du texte (§3), qu’est-ce qui détermine avant tout la réussite d’un aménagement en bureaux flexibles ?",
    choices: [
      "La qualité du mobilier retenu et la maximisation de la surface immobilière économisée par site.",
      "Le maintien d’un taux de présence moyen proche de 55 % au sein des grandes métropoles.",
      "L’accompagnement managérial, le dessin partagé des usages avec les équipes et des bulles d’isolement.",
      "La mise en place d’un système d’arrivée anticipée permettant à chacun de choisir son poste.",
      "La suppression des cloisons et des repères personnels afin de stimuler les échanges entre services.",
    ],
    correctIndex: 2,
    hint: "Relis la phrase unique du paragraphe 3.",
    explanation:
      "Le paragraphe 3 oppose le mobilier / la surface économisée à ce qui pèse réellement : l’accompagnement managérial, l’association des équipes au dessin des usages et de véritables bulles d’isolement.",
    shortMethod: "Conclusion explicite au §3 : usages + accompagnement + bulles d’isolement > mobilier.",
    passageEvidence:
      "§3 : « L’efficacité de ce modèle dépend donc moins du mobilier que de son accompagnement managérial : associer les équipes au dessin des usages et garantir de véritables bulles d’isolement pèse davantage que la surface économisée. »",
  },
  {
    id: "TR-COMP-10",
    pool: "training",
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 2,
    passageId: "PASS-TR-03",
    prompt:
      "Que suggère le texte (§2) sur l’effet paradoxal d’un « flex office » mal encadré ?",
    choices: [
      "Il pousse les directions immobilières à rétablir des bureaux individuels attribués pour tous les services.",
      "Il incite les salariés à recréer des places attitrées informelles ou à télétravailler pour se concentrer.",
      "Il provoque une hausse artificielle des échanges entre services au détriment des réunions déjà planifiées.",
      "Il conduit les salariés à renoncer au travail hybride afin de sécuriser une zone calme au bureau.",
      "Il réduit la surface dédiée aux salles de réunion en raison d’une présence moyenne supérieure à 55 %.",
    ],
    correctIndex: 1,
    hint: "Relis les deux comportements d’adaptation décrits à la fin du paragraphe 2.",
    explanation:
      "Faute de règles claires, le modèle censé encourager la fluidité produit l’inverse : des « territoires » informels (en arrivant tôt) ou un repli vers le domicile pour se concentrer.",
    shortMethod: "Deux réactions observées au §2 : territoires informels ou télétravail de concentration.",
    passageEvidence:
      "§2 : « les salariés tendent à reconstituer des « territoires » informels en arrivant plus tôt, ou à privilégier le domicile les jours nécessitant une concentration soutenue. »",
  },

  // ==========================================
  // EXAM POOL (15 questions — 3 passages × 5)
  // ==========================================
  // Passage EX-01: Matériaux biosourcés (5 questions)
  {
    id: "EX-COMP-01",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-idee-principale",
    difficulty: 1,
    passageId: "PASS-EX-01",
    prompt: "Quel titre alternatif résumerait le mieux l’ensemble du texte ?",
    choices: [
      "Construction urbaine : vers l’abandon progressif du béton au profit du bois",
      "Matériaux biosourcés : atouts, freins industriels et enjeu de la réhabilitation",
      "Formation des maîtres d’œuvre : l’obstacle décisif face aux matériaux biosourcés",
      "Assurance et bâtiment : pourquoi le logement collectif freine le bois d’œuvre",
      "Tours en bois neuves : le gisement prioritaire face au réchauffement climatique",
    ],
    correctIndex: 1,
    hint: "Vérifie que le titre couvre les 4 paragraphes : atouts, freins, approche hybride et réhabilitation.",
    explanation:
      "Le texte présente les atouts des biosourcés (§1), leurs trois freins (§2), l’approche hybride avec le béton bas-carbone (§3) et la priorité de la réhabilitation (§4).",
    shortMethod: "Un bon titre embrasse les quatre temps du texte sans exagération.",
    passageEvidence:
      "Structure complète : §1 (atouts), §2 (trois goulets d’étranglement), §3 (approche hybride), §4 (réhabilitation prioritaire).",
  },
  {
    id: "EX-COMP-02",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 1,
    passageId: "PASS-EX-01",
    prompt:
      "Parmi les éléments suivants, lequel N’EST PAS cité au paragraphe 2 comme un frein au déploiement massif des matériaux biosourcés ?",
    choices: [
      "La prudence des assureurs face au manque de retours normalisés en logement collectif.",
      "Le manque local de scieries ou d’unités de transformation dans certaines régions.",
      "Une formation initiale des maîtres d’œuvre encore centrée sur les matériaux minéraux.",
      "L’impossibilité pour les matériaux biosourcés d’améliorer le confort thermique estival.",
      "La difficulté des filières locales à absorber des commandes publiques volumineuses.",
    ],
    correctIndex: 3,
    hint: "Relis les trois goulets d’étranglement du §2 et compare avec le §1 sur le confort thermique estival.",
    explanation:
      "Le §1 affirme précisément le contraire : les matériaux biosourcés « améliorent souvent le confort thermique estival grâce à leur déphasage ». Les quatre autres choix figurent bien au §2.",
    shortMethod: "Question négative (« N’EST PAS ») : le §1 contredit directement D.",
    passageEvidence:
      "§1 (« améliorent souvent le confort thermique estival ») vs §2 (freins assurantiel, industriel et culturel).",
  },
  {
    id: "EX-COMP-03",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 2,
    passageId: "PASS-EX-01",
    prompt:
      "Dans l’approche hybride décrite au paragraphe 3, quel rôle est attribué au béton bas-carbone ?",
    choices: [
      "Remplacer les isolants végétaux dans les façades et les cloisons.",
      "Assurer les fondations et les noyaux porteurs de l’ouvrage.",
      "Être réservé aux seules opérations de réhabilitation du bâti.",
      "Compenser le faible déphasage thermique des planchers en bois.",
      "Remplacer le bois d’œuvre dans les planchers et les façades.",
    ],
    correctIndex: 1,
    hint: "Cherche l’expression « réserver le béton bas-carbone » au paragraphe 3.",
    explanation:
      "Les ingénieurs proposent de réserver le béton bas-carbone aux fondations et aux noyaux porteurs, et d’utiliser bois et isolants végétaux pour façades et planchers.",
    shortMethod: "Repérage direct au §3 : fondations et noyaux porteurs.",
    passageEvidence:
      "§3 : « réserver le béton bas-carbone aux fondations et aux noyaux porteurs, tout en recourant au bois et aux isolants végétaux pour les façades et les planchers. »",
  },
  {
    id: "EX-COMP-04",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 2,
    passageId: "PASS-EX-01",
    prompt:
      "Que peut-on inférer de la référence à l’ADEME dans le dernier paragraphe ?",
    choices: [
      "Construire des tours en bois neuves est contre-productif et devrait être abandonné à court terme.",
      "Le choix de matériaux neufs ne suffit pas : rénover le bâti existant économise davantage de ressources.",
      "L’ADEME préconise de remplacer les immeubles anciens en béton par des constructions hybrides neuves.",
      "La réhabilitation du bâti existant offre une visibilité architecturale supérieure à celle des tours en bois.",
      "Les matériaux issus de la biomasse ne se prêtent pas aux chantiers de réhabilitation urbaine.",
    ],
    correctIndex: 1,
    hint: "Relis les deux phrases du §4 en gardant leur nuance exacte.",
    explanation:
      "Le §4 affirme que la transition ne repose pas uniquement sur le choix des matériaux neufs et que la réhabilitation, plus économe en ressources, est le gisement prioritaire sur vingt ans.",
    shortMethod: "Neuf biosourcé ≠ suffisant : la réhabilitation économise davantage de ressources (§4).",
    passageEvidence:
      "§4 : « la transition ne se jouera pas uniquement sur le choix des matériaux. La réhabilitation du bâti existant (...) nettement plus économe en ressources, représente selon l’ADEME le gisement prioritaire des vingt prochaines années. »",
  },
  {
    id: "EX-COMP-05",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-idee-principale",
    difficulty: 3,
    passageId: "PASS-EX-01",
    prompt:
      "Quel avantage principal l’auteur reconnaît-il à la construction hybride (§3) sur le plan industriel ?",
    choices: [
      "Elle permet aux assureurs de supprimer les exigences de retours normalisés en logement collectif.",
      "Elle abaisse l’empreinte carbone des chantiers sans bouleverser d’un coup toute la filière.",
      "Elle réduit le coût de fabrication du clinker tout en éliminant le recours aux scieries locales.",
      "Elle dispense les écoles d’ingénieurs de faire évoluer la formation initiale des maîtres d’œuvre.",
      "Elle garantit un gain de ressources supérieur à celui de la réhabilitation du bâti existant.",
    ],
    correctIndex: 1,
    hint: "Relis la dernière phrase du paragraphe 3.",
    explanation:
      "L’hybridation permet de baisser sensiblement l’empreinte carbone « sans bouleverser d’un seul coup l’ensemble de la chaîne industrielle ».",
    shortMethod: "Baisse carbone + transition industrielle progressive (§3).",
    passageEvidence:
      "§3 : « Cette hybridation permet d’abaisser sensiblement l’empreinte carbone des chantiers sans bouleverser d’un seul coup l’ensemble de la chaîne industrielle. »",
  },

  // Passage EX-02: Paiement sans contact (5 questions)
  {
    id: "EX-COMP-06",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 1,
    passageId: "PASS-EX-02",
    prompt:
      "Dans le texte, à quoi renvoie l’expression « douleur du paiement » (§2) ?",
    choices: [
      "Aux coûts de manipulation du numéraire supportés par les commerçants lors des encaissements.",
      "Au frein psychologique ressenti lorsqu’un règlement rend concrètement visible la sortie d’argent.",
      "À la hausse du panier moyen provoquée par la fluidité du paiement sans contact.",
      "À l’inquiétude ressentie par le consommateur en consultant son relevé bancaire mensuel sur papier.",
      "Au temps perdu en caisse lorsque le règlement nécessite de manipuler des billets.",
    ],
    correctIndex: 1,
    hint: "Relis la définition donnée immédiatement après les deux-points au paragraphe 2.",
    explanation:
      "Le §2 définit la « douleur du paiement » comme le contrôle spontané renforcé lorsque le moyen de règlement rend la sortie d’argent tangible (comme tendre des billets).",
    shortMethod: "Définition explicite après les deux-points au §2.",
    passageEvidence:
      "§2 : « plus un moyen de règlement rend la sortie d’argent concrète (...) plus le consommateur exerce spontanément un contrôle sur son panier. »",
  },
  {
    id: "EX-COMP-07",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 1,
    passageId: "PASS-EX-02",
    prompt:
      "Selon les méta-analyses récentes évoquées au paragraphe 3, pour quel type de dépenses l’effet du paiement sans contact sur le montant dépensé est-il presque négligeable ?",
    choices: [
      "Les achats de restauration rapide et de loisirs courants.",
      "Les petits achats impulsifs réglés par téléphone mobile.",
      "Les achats du quotidien effectués en caisse sans espèces.",
      "Les courses alimentaires planifiées et les dépenses contraintes.",
      "Les achats ponctuels suivis par un relevé bancaire mensuel.",
    ],
    correctIndex: 3,
    hint: "Compare les deux moitiés de la deuxième phrase du paragraphe 3.",
    explanation:
      "Le §3 oppose les achats de loisirs / restauration rapide (écart mesurable) aux « courses alimentaires planifiées ou les dépenses contraintes » (écart presque négligeable).",
    shortMethod: "Opposition directe au §3 : loisirs (mesurable) vs courses planifiées et contraintes (négligeable).",
    passageEvidence:
      "§3 : « il devient presque négligeable pour les courses alimentaires planifiées ou les dépenses contraintes. »",
  },
  {
    id: "EX-COMP-08",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 2,
    passageId: "PASS-EX-02",
    prompt:
      "Quel rôle pourraient jouer les notifications bancaires instantanées sur smartphone d’après le paragraphe 3 ?",
    choices: [
      "Elles élimineraient entièrement les achats impulsifs lors des sorties de loisirs ou au restaurant.",
      "Elles pourraient recréer en partie un signal de contrôle en affichant aussitôt l’évolution du solde.",
      "Elles permettraient aux banques de remplacer le paiement sans contact par des relevés mensuels.",
      "Elles réduiraient les coûts de manipulation du numéraire supportés au quotidien par les commerçants.",
      "Elles ne produiraient un effet de vigilance que sur les courses alimentaires déjà planifiées.",
    ],
    correctIndex: 1,
    hint: "Relis la fin du paragraphe 3 en observant les nuances (« pourraient », « partiellement »).",
    explanation:
      "Le texte indique que ces alertes pourraient « partiellement recréer un signal de contrôle » en rendant le solde immédiatement visible au lieu d’attendre un relevé mensuel.",
    shortMethod: "Recréer partiellement un signal de contrôle en rendant le solde visible aussitôt (§3).",
    passageEvidence:
      "§3 : « la multiplication des notifications bancaires instantanées sur smartphone pourrait partiellement recréer un signal de contrôle, en rendant immédiatement visible un solde autrefois consulté une fois par mois ».",
  },
  {
    id: "EX-COMP-09",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-idee-principale",
    difficulty: 2,
    passageId: "PASS-EX-02",
    prompt:
      "Quelle thèse centrale l’auteur défend-il dans la conclusion (§4) ?",
    choices: [
      "La dématérialisation des paiements efface uniformément toute vigilance budgétaire chez les ménages.",
      "Le retour aux billets reste le seul moyen fiable de préserver le contrôle des dépenses.",
      "La technologie déplace les ressorts de la vigilance financière plutôt qu’elle ne les supprime.",
      "Les travaux des années 1990 sur la douleur du paiement sont désormais entièrement invalidés.",
      "Les outils numériques de suivi garantissent automatiquement la maîtrise du budget sans effort.",
    ],
    correctIndex: 2,
    hint: "Relis la phrase de conclusion commençant par « Ainsi » au §4.",
    explanation:
      "L’auteur conclut que la technologie « n’efface pas uniformément la vigilance financière : elle en déplace les ressorts » vers les outils numériques de suivi que chacun choisit ou non d’activer.",
    shortMethod: "Déplacement des ressorts de vigilance (et non disparition uniforme) au §4.",
    passageEvidence:
      "§4 : « Ainsi, la technologie n’efface pas uniformément la vigilance financière : elle en déplace les ressorts, du moment matériel de l’échange vers la qualité des outils de suivi ».",
  },
  {
    id: "EX-COMP-10",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 3,
    passageId: "PASS-EX-02",
    prompt:
      "Que laisse entendre l’incise « — ou non — » à la toute fin du texte ?",
    choices: [
      "Que la plupart des banques refusent encore de proposer des alertes en temps réel.",
      "Que la vigilance par les outils numériques suppose une démarche active de l’utilisateur.",
      "Que les commerçants choisissent librement d’activer ou non le suivi des petits paiements.",
      "Que les alertes sur smartphone restent moins fiables que les anciens relevés papier.",
      "Que l’effet du paiement sans contact dépend uniquement du montant payé en caisse.",
    ],
    correctIndex: 1,
    hint: "Regarde le verbe qui entoure l’incise : « choisit — ou non — d’activer ».",
    explanation:
      "En soulignant que l’utilisateur choisit ou non d’activer ces outils, l’auteur suggère que ce nouveau contrôle n’est pas automatique : il repose sur l’engagement de chaque consommateur.",
    shortMethod: "« Choisit — ou non — d’activer » = vigilance non automatique, dépendant de l’utilisateur.",
    passageEvidence:
      "§4 : « vers la qualité des outils de suivi que l’utilisateur choisit — ou non — d’activer. »",
  },

  // Passage EX-03: Archiver le web (5 questions)
  {
    id: "EX-COMP-11",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 1,
    passageId: "PASS-EX-03",
    prompt:
      "Que désigne l’« érosion des liens » mentionnée dans le premier paragraphe ?",
    choices: [
      "La diminution progressive des budgets alloués aux bibliothèques chargées du dépôt légal.",
      "La disparition ou l’inaccessibilité de nombreuses pages web autrefois citées comme sources.",
      "L’obstacle que posent les flux personnalisés et plateformes payantes aux robots d’indexation.",
      "La restriction de la consultation des archives du web aux seuls chercheurs accrédités.",
      "L’affaiblissement des échanges entre la presse, la recherche et les décisions publiques.",
    ],
    correctIndex: 1,
    hint: "Relis la phrase qui précède immédiatement « Ce phénomène, baptisé “érosion des liens” ».",
    explanation:
      "Le texte explique que la durée de vie d’une page web se compte parfois en mois et que des millions de liens cités dans la presse ou la recherche mènent vers des impasses.",
    shortMethod: "Définition immédiate au §1 : liens cités devenus des impasses.",
    passageEvidence:
      "§1 : « des millions de liens cités dans la presse, la recherche scientifique ou les décisions publiques mènent aujourd’hui vers des impasses. Ce phénomène, baptisé “érosion des liens” ».",
  },
  {
    id: "EX-COMP-12",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 2,
    passageId: "PASS-EX-03",
    prompt:
      "Pourquoi les robots d’indexation automatiques peinent-ils aujourd’hui à capter l’intégralité du web (§2) ?",
    choices: [
      "À cause de la suppression progressive du dépôt légal numérique instauré en France en 2006.",
      "À cause des contenus dynamiques, des flux personnalisés, des médias éphémères et des sites payants.",
      "Parce que la capacité des serveurs de stockage limite le volume annuel des pages conservées.",
      "Parce que le droit d’auteur interdit aux institutions de réaliser des collectes larges annuelles.",
      "Parce que les critères éditoriaux limitent les collectes aux seules élections et crises sanitaires.",
    ],
    correctIndex: 1,
    hint: "Repère l’énumération au milieu du paragraphe 2.",
    explanation:
      "Le §2 énumère précisément quatre obstacles techniques : contenus générés dynamiquement par scripts, flux personnalisés des réseaux sociaux, médias éphémères et plateformes payantes.",
    shortMethod: "Énumération directe au §2.",
    passageEvidence:
      "§2 : « contenus générés dynamiquement par des scripts, flux personnalisés sur les réseaux sociaux, médias éphémères et plateformes payantes résistent aux robots d’indexation automatiques. »",
  },
  {
    id: "EX-COMP-13",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-reperage",
    difficulty: 2,
    passageId: "PASS-EX-03",
    prompt:
      "Selon le paragraphe 3, qu’est-ce qui explique généralement la limitation de l’accès aux archives du dépôt légal du web aux chercheurs accrédités ?",
    choices: [
      "La capacité technique limitée des serveurs hébergeant les collectes larges annuelles.",
      "La nécessité de respecter le droit d’auteur et la protection des données personnelles.",
      "La volonté de préserver la neutralité des critères éditoriaux lors des périodes électorales.",
      "L’inaccessibilité des contenus générés dynamiquement par des scripts hors des bibliothèques.",
      "Le caractère encore incomplet des collectes ciblées menées par les institutions depuis 2006.",
    ],
    correctIndex: 1,
    hint: "Cherche « chercheurs accrédités » à la fin du paragraphe 3.",
    explanation:
      "Le §3 relie directement cette restriction d’accès au respect du droit d’auteur et de la protection des données personnelles.",
    shortMethod: "Cause explicite au §3 : droit d’auteur + données personnelles.",
    passageEvidence:
      "§3 : « tout en respectant le droit d’auteur et la protection des données personnelles, ce qui restreint généralement la consultation des archives du dépôt légal aux chercheurs accrédités, dans les emprises des institutions dépositaires. »",
  },
  {
    id: "EX-COMP-14",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-idee-principale",
    difficulty: 2,
    passageId: "PASS-EX-03",
    prompt:
      "Quelle idée directrice relie le premier et le dernier paragraphe du texte ?",
    choices: [
      "Le numérique assure une mémoire presque infinie, mais son accès reste réservé aux seuls chercheurs accrédités.",
      "L’archivage du web dépend avant tout d’investissements massifs dans des serveurs capables de tout stocker.",
      "Loin d’être automatique, la conservation du web protège la vérifiabilité du débat et relève d’un choix collectif.",
      "L’essor des réseaux sociaux et des médias éphémères rend vaine toute préservation de la presse actuelle.",
      "Le tri des pages à archiver doit rester purement technique afin d’écarter toute part de subjectivité.",
    ],
    correctIndex: 2,
    hint: "Relie le mythe de la « mémoire infinie » (§1) à l’expression « choix démocratique » (§4).",
    explanation:
      "Le texte déconstruit l’idée d’une mémoire numérique automatique (§1), montre l’impossibilité de l’exhaustivité (§2–§3) et conclut que préserver le web est un « choix démocratique » et non un simple sujet de serveurs (§4).",
    shortMethod: "Déconstruction du mythe technique (§1) → enjeu démocratique de sélection (§4).",
    passageEvidence:
      "§1 (« menace la vérifiabilité même du débat contemporain ») et §4 (« Loin d’être un simple problème de stockage sur serveurs, la préservation du web apparaît donc comme un choix démocratique »).",
  },
  {
    id: "EX-COMP-15",
    pool: "exam",
    subtest: "comprehension",
    skillId: "comp-inference",
    difficulty: 3,
    passageId: "PASS-EX-03",
    prompt:
      "À la lecture du paragraphe 2, quelle stratégie les institutions françaises ont-elles adoptée face à l’impossibilité de tout archiver ?",
    choices: [
      "Elles limitent le dépôt légal aux sites institutionnels afin d’éviter les contenus générés par scripts.",
      "Elles associent des collectes annuelles étendues à des collectes ciblées autour d’événements majeurs.",
      "Elles s’appuient exclusivement sur des collectes thématiques déclenchées lors des élections ou des crises.",
      "Elles ont abandonné les robots d’indexation automatiques au profit d’une sélection manuelle quotidienne.",
      "Elles délèguent l’archivage des médias éphémères et des flux personnalisés aux plateformes privées.",
    ],
    correctIndex: 1,
    hint: "Relis la dernière phrase du paragraphe 2.",
    explanation:
      "Constatant que « l’exhaustivité étant illusoire », les institutions articulent deux approches complémentaires : des collectes larges annuelles et des collectes ciblées sur des événements majeurs.",
    shortMethod: "Double stratégie explicite au §2 : collectes larges annuelles + collectes ciblées.",
    passageEvidence:
      "§2 : « L’exhaustivité étant illusoire, les institutions combinent désormais des collectes larges annuelles et des collectes ciblées autour d’événements majeurs ».",
  },
];
