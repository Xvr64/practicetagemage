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
      "Le train de nuit va bientôt remplacer définitivement l’avion sur toutes les liaisons européennes.",
      "Le regain d’intérêt pour les trains de nuit reste prometteur sur certaines distances, mais se heurte à des contraintes économiques et techniques majeures.",
      "Les compagnies aériennes à bas coûts sont responsables des travaux de maintenance nocturnes sur le rail.",
      "Les voyageurs européens refusent désormais de prendre le TGV en journée.",
      "Les trains de nuit sont plus rentables que les TGV grâce à la réduction de leur empreinte carbone.",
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
      "Parce que les trains de nuit circulent uniquement le week-end.",
      "Parce que les voyageurs paient leurs billets moins cher la nuit.",
      "Parce qu’une rame de nuit n’effectue qu’un seul trajet par vingt-quatre heures, contre plusieurs allers-retours quotidiens pour un TGV.",
      "Parce que les rames de nuit consomment davantage d’électricité.",
      "Parce que la construction d’une rame de nuit est interdite en Europe occidentale.",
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
      "Ils disparaîtront totalement d’Europe dès l’an prochain.",
      "Leur réseau restera probablement limité à quelques grands axes plutôt que de se généraliser.",
      "Ils remplaceront le TGV sur les trajets de moins de 300 kilomètres.",
      "Les opérateurs privés harmoniseront seuls tous les réseaux nationaux.",
      "Les travaux de maintenance nocturnes seront supprimés.",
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
          "Rester « cantonné à quelques axes majeurs » ne signifie pas disparaître totalement dès l’an prochain.",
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
      "Uniquement de l’invention de nouveaux matériaux recyclés.",
      "Autant d’un meilleur accès aux manuels et aux pièces détachées que d’une refonte matérielle des châssis.",
      "De la baisse généralisée des prix de vente en magasin.",
      "De la suppression des contrôles techniques en France.",
      "D’une réduction de la garantie légale des appareils.",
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
      "Franchement hostile, estimant que l’indice nuit aux consommateurs.",
      "Enthousiaste sans réserve, affirmant que la réparabilité prime désormais sur le prix.",
      "Nuancée et analytique : il reconnaît des effets concrets tout en soulignant ses limites commerciales et techniques.",
      "Indifférente, car il ne formule aucun constat sur les comportements d’achat.",
      "Ironique à l’égard des acheteurs qui comparent les prix.",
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
      "Lorsqu’un appareil mieux noté coûte 25 % plus cher que son concurrent.",
      "Lorsqu’un modèle est en rupture de stock pendant un mois.",
      "Lorsque deux modèles disponibles sont jugés équivalents et affichent des prix proches.",
      "Lorsque l’acheteur ne regarde aucune étiquette en rayon.",
      "Uniquement pour les produits vendus d’occasion.",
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
      "La disparition immédiate des magasins physiques.",
      "Le fait que la note devienne surtout un outil de marketing sans garantie réelle de fiabilité.",
      "L’interdiction de vendre des ordinateurs portables en France.",
      "Une baisse de la documentation technique disponible.",
      "La gratuité obligatoire des pièces détachées.",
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
      "Parce qu’il oblige tous les salariés à venir cinq jours sur cinq.",
      "Parce qu’avec un taux de présence moyen d’environ 55 %, réduire les postes individuels libère de l’espace pour d’autres usages.",
      "Parce qu’il supprime définitivement le besoin de salles de réunion.",
      "Parce qu’il réduit le nombre de jours de télétravail autorisés.",
      "Parce qu’il rend inutile toute règle acoustique.",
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
      "Le design du mobilier et la superficie maximale économisée.",
      "L’interdiction de télétravailler pour les tâches complexes.",
      "L’accompagnement managérial, la co-construction des usages avec les équipes et de vrais espaces d’isolement.",
      "L’arrivée obligatoire de tous les salariés à la même heure.",
      "La suppression de toutes les cloisons acoustiques.",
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
      "Il conduit les salariés à abandonner totalement le travail hybride.",
      "Il peut pousser les salariés à recréer informellement des places attitrées ou à fuir le bureau les jours de forte concentration.",
      "Il supprime toute hiérarchie dans l’entreprise.",
      "Il améliore spontanément l’acoustique des locaux.",
      "Il force les directions immobilières à agrandir leurs immeubles.",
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
      "Pourquoi le béton va être interdit dès l’an prochain",
      "Matériaux biosourcés : promesses, freins industriels et complémentarité avec la réhabilitation",
      "Comment former les charpentiers aux métiers du numérique",
      "La crise financière des compagnies d’assurance européennes",
      "Les tours en bois : l’unique solution face au réchauffement",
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
      "Le manque d’infrastructures locales de transformation (scieries, unités) dans certaines régions.",
      "Une formation initiale des maîtres d’œuvre encore centrée sur les matériaux minéraux.",
      "L’impossibilité physique pour le bois d’améliorer le confort thermique en été.",
      "La difficulté d’absorber des commandes publiques volumineuses.",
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
      "Remplacer les isolants végétaux dans les cloisons intérieures.",
      "Assurer les fondations et les noyaux porteurs de l’ouvrage.",
      "Être totalement banni au profit de la paille compressée.",
      "Servir uniquement à la décoration des façades.",
      "Remplacer le bois pour les planchers légers.",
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
      "Construire des tours neuves en bois est inutile et doit être arrêté.",
      "Changer les matériaux dans la construction neuve ne suffit pas : rénover les bâtiments existants économise davantage de ressources.",
      "L’ADEME recommande de démolir les bâtiments anciens en béton.",
      "La réhabilitation du bâti existant est plus spectaculaire que les tours en bois.",
      "Les matériaux biosourcés ne peuvent pas être utilisés en réhabilitation.",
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
      "Elle supprime tout besoin d’assurance décennale.",
      "Elle réduit l’empreinte carbone sans exiger une transformation brutale et immédiate de toute la filière.",
      "Elle coûte toujours deux fois moins cher que le béton classique.",
      "Elle dispense les maîtres d’œuvre de toute formation complémentaire.",
      "Elle permet d’importer du bois à moindre coût.",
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
      "Aux commissions bancaires prélevées aux commerçants sur chaque carte.",
      "Au frein psychologique ressenti lorsqu’un moyen de paiement rend concrètement visible la sortie d’argent.",
      "Aux difficultés techniques rencontrées par les terminaux sans contact.",
      "À la perte de temps subie dans les files d’attente en caisse.",
      "Au refus légal de certains magasins d’accepter les pièces de monnaie.",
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
      "La restauration rapide et les cafés.",
      "Les petits achats impulsifs.",
      "Les achats de loisirs imprévus.",
      "Les courses alimentaires planifiées et les dépenses contraintes.",
      "Les achats payés en espèces uniquement.",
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
      "Elles suppriment définitivement tout achat impulsif chez tous les usagers.",
      "Elles pourraient compenser en partie l’effacement du billet en rendant immédiatement visible l’évolution du solde.",
      "Elles obligent les banques à revenir aux relevés papier mensuels.",
      "Elles augmentent le coût de manipulation du numéraire pour les commerçants.",
      "Elles ne fonctionnent que pour les dépenses alimentaires planifiées.",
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
      "La technologie supprime uniformément toute maîtrise budgétaire.",
      "Le retour obligatoire aux espèces est le seul moyen de protéger les consommateurs.",
      "La dématérialisation déplace les mécanismes de vigilance financière plutôt qu’elle ne les fait disparaître uniformément.",
      "Les recherches des années 1990 ont été intégralement réfutées.",
      "Les utilisateurs activent tous automatiquement leurs notifications bancaires.",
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
      "Que les applications bancaires ne proposent aucun outil de suivi.",
      "Que la vigilance via des outils numériques dépend aussi d’une démarche active de l’utilisateur.",
      "Que les commerçants peuvent désactiver les alertes bancaires de leurs clients.",
      "Que les notifications sont interdites pour les petits montants.",
      "Que les relevés papier sont plus fiables que les smartphones.",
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
      "La baisse de fréquentation des bibliothèques physiques.",
      "La disparition ou l’inaccessibilité progressive de nombreuses pages web autrefois citées comme sources.",
      "Le ralentissement des connexions internet dans les zones rurales.",
      "La concurrence entre la presse écrite et les réseaux sociaux.",
      "L’usure physique des serveurs informatiques.",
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
      "Parce que le dépôt légal du web a été supprimé en 2006.",
      "À cause des contenus dynamiques, des flux personnalisés, des médias éphémères et des plateformes payantes.",
      "Parce que les historiens refusent de consulter les archives numériques.",
      "Uniquement en raison du prix des disques durs.",
      "Parce que les sites d’actualité ne publient plus d’articles écrits.",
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
      "Le manque d’intérêt du grand public pour l’histoire contemporaine.",
      "La nécessité de respecter le droit d’auteur et la protection des données personnelles.",
      "L’absence totale de connexion internet dans les bibliothèques.",
      "La volonté d’empêcher la consultation des résultats électoraux.",
      "Le coût prohibitif des billets d’entrée.",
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
      "Le web se conserve tout seul sans aucune intervention humaine.",
      "L’archivage du web est avant tout une question d’achat de serveurs plus puissants.",
      "Loin d’être automatique ou purement technique, la conservation de la mémoire numérique engage la vérifiabilité du débat et relève d’un choix collectif.",
      "Il faudrait interdire les réseaux sociaux pour faciliter le travail des archivistes.",
      "Seules les compétitions sportives méritent d’être archivées.",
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
      "Elles archivent uniquement les sites publics et abandonnent le reste du web.",
      "Elles associent des collectes annuelles étendues à des collectes thématiques focalisées sur des moments marquants.",
      "Elles demandent à chaque internaute d’imprimer ses propres pages.",
      "Elles ont cessé toute collecte automatisée depuis 2006.",
      "Elles délèguent entièrement l’archivage aux plateformes privées.",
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
