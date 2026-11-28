import expandedPassages from "@/data/questions/expanded/passages.json";
import type { ReadingPassage } from "@/types/domain";

export const READING_PASSAGES: ReadingPassage[] = [
  // ========================
  // TRAINING POOL PASSAGES
  // ========================
  {
    id: "PASS-TR-01",
    pool: "training",
    title: "Le retour mesuré des trains de nuit en Europe",
    sourceNote: "Texte original d’entraînement Déclic",
    paragraphs: [
      "Longtemps jugés obsolètes face à la grande vitesse et aux compagnies aériennes à bas coûts, les trains de nuit connaissent depuis cinq ans un regain d’intérêt en Europe occidentale. Plusieurs opérateurs publics ont rouvert des liaisons emblématiques reliant Paris, Vienne ou Berlin, portés par une demande croissante de voyageurs soucieux de réduire leur empreinte carbone sans sacrifier une journée de travail.",
      "Toutefois, cet essor demeure fragile sur le plan économique. Contrairement à un TGV qui effectue plusieurs allers-retours quotidiens, une rame de nuit ne réalise qu’un seul trajet par vingt-quatre heures, ce qui alourdit mécaniquement l’amortissement du matériel roulant. À cela s’ajoutent des péages ferroviaires hétérogènes d’un pays à l’autre et des travaux de maintenance nocturnes qui obligent parfois à détourner ou annuler les circulations.",
      "Aussi les spécialistes du transport s’accordent-ils à voir dans le train de nuit un complément pertinent sur les distances comprises entre 600 et 1 200 kilomètres, plutôt qu’un remplaçant universel de l’avion. Sans subventions ciblées ni harmonisation technique entre réseaux européens, son développement restera cantonné à quelques axes majeurs.",
    ],
  },
  {
    id: "PASS-TR-02",
    pool: "training",
    title: "Réparabilité des appareils : ce que change l’indice affiché en rayon",
    sourceNote: "Texte original d’entraînement Déclic",
    paragraphs: [
      "Depuis l’introduction en France d’une note de réparabilité sur certains équipements électroniques et électroménagers, les fabricants ont sensiblement revu la documentation technique qu’ils mettent à disposition. Sur les ordinateurs portables et les lave-linge, l’amélioration moyenne de la note provient d’ailleurs autant de l’accès facilité aux manuels et aux pièces détachées que d’une refonte matérielle des châssis.",
      "Du côté des consommateurs, les enquêtes en magasin dessinent un tableau contrasté. Si plus de six acheteurs sur dix disent remarquer l’étiquette au moment de comparer deux modèles, le prix et la disponibilité immédiate restent déterminants lorsque l’écart tarifaire dépasse 10 %. L’indice joue donc surtout un rôle d’arbitrage entre deux produits jugés équivalents par ailleurs.",
      "Pour dépasser cette limite, l’évolution vers un indice de durabilité intégrant la fiabilité dans le temps paraît plus exigeante : elle suppose des essais indépendants coûteux et une traçabilité accrue des pannes, conditions indispensables pour éviter que la note ne se réduise à un argument commercial.",
    ],
  },
  {
    id: "PASS-TR-03",
    pool: "training",
    title: "Bureaux flexibles : pourquoi l’espace ouvert divise encore",
    sourceNote: "Texte original d’entraînement Déclic",
    paragraphs: [
      "Popularisé comme un levier de collaboration spontanée, l’aménagement sans bureaux attribués — ou « flex office » — s’est généralisé dans les grandes métropoles sous l’effet du travail hybride. Pour les directions immobilières, l’équation est lisible : lorsque le taux de présence moyen plafonne autour de 55 %, réduire le nombre de postes individuels libère des mètres carrés pour des salles de réunion ou des zones calmes.",
      "Pourtant, plusieurs études de psychologie du travail observent que la suppression des repères personnels n’accroît pas automatiquement les échanges entre services. Faute de règles claires sur l’acoustique ou la réservation des espaces, les salariés tendent à reconstituer des « territoires » informels en arrivant plus tôt, ou à privilégier le domicile les jours nécessitant une concentration soutenue.",
      "L’efficacité de ce modèle dépend donc moins du mobilier que de son accompagnement managérial : associer les équipes au dessin des usages et garantir de véritables bulles d’isolement pèse davantage que la surface économisée.",
    ],
  },
  ...(expandedPassages as ReadingPassage[]),

  // ========================
  // EXAM POOL PASSAGES (STRICTLY SEPARATE FROM TRAINING)
  // ========================
  {
    id: "PASS-EX-01",
    pool: "exam",
    title: "L’essor des matériaux biosourcés dans la construction urbaine",
    sourceNote: "Texte original d’examen blanc Déclic",
    paragraphs: [
      "Sous la pression conjuguée du renchérissement de l’énergie et de réglementations environnementales plus strictes, le secteur du bâtiment explore activement les matériaux issus de la biomasse : bois d’œuvre, chanvre, paille compressée ou fibre de bois. Contrairement au béton, dont la fabrication du clinker libère d’importantes quantités de dioxyde de carbone, ces matériaux stockent du carbone durant toute la vie de l’ouvrage et améliorent souvent le confort thermique estival grâce à leur déphasage.",
      "Leur déploiement à grande échelle se heurte néanmoins à trois goulets d’étranglement. Le premier est assurantiel : les compagnies exigent des retours d’expérience normalisés avant de couvrir au même tarif des techniques encore peu répandues dans le logement collectif. Le deuxième tient à la structuration des filières locales, certaines régions manquant de scieries ou d’unités de transformation capables d’absorber des commandes publiques volumineuses. Le troisième est culturel : la formation initiale des maîtres d’œuvre reste majoritairement centrée sur les systèmes constructifs minéraux.",
      "Plutôt que d’opposer frontalement béton et biosourcé, nombre d’ingénieurs défendent aujourd’hui une approche hybride : réserver le béton bas-carbone aux fondations et aux noyaux porteurs, tout en recourant au bois et aux isolants végétaux pour les façades et les planchers. Cette hybridation permet d’abaisser sensiblement l’empreinte carbone des chantiers sans bouleverser d’un seul coup l’ensemble de la chaîne industrielle.",
      "Reste que la transition ne se jouera pas uniquement sur le choix des matériaux. La réhabilitation du bâti existant, moins spectaculaire que les tours en bois neuves mais nettement plus économe en ressources, représente selon l’ADEME le gisement prioritaire des vingt prochaines années.",
    ],
  },
  {
    id: "PASS-EX-02",
    pool: "exam",
    title: "Paiement sans contact et perception de la dépense",
    sourceNote: "Texte original d’examen blanc Déclic",
    paragraphs: [
      "En moins d’une décennie, le règlement par carte sans contact ou par téléphone mobile a supplanté les espèces pour la majorité des achats du quotidien en France. Salué pour sa rapidité en caisse et la réduction des coûts de manipulation du numéraire pour les commerçants, ce glissement suscite l’attention des chercheurs en économie comportementale.",
      "Dès les années 1990, des travaux pionniers avaient formulé l’hypothèse de la « douleur du paiement » : plus un moyen de règlement rend la sortie d’argent concrète — comme tendre des billets et observer son portefeuille s’amincir —, plus le consommateur exerce spontanément un contrôle sur son panier. À l’inverse, la dématérialisation fluide atténue ce frein psychologique et tend à accroître légèrement le montant moyen des petits achats impulsifs.",
      "Les méta-analyses publiées récemment invitent toutefois à nuancer l’ampleur de cet effet. Si l’écart de dépense reste mesurable lors d’achats de loisirs ou de restauration rapide, il devient presque négligeable pour les courses alimentaires planifiées ou les dépenses contraintes. Par ailleurs, la multiplication des notifications bancaires instantanées sur smartphone pourrait partiellement recréer un signal de contrôle, en rendant immédiatement visible un solde autrefois consulté une fois par mois sur un relevé papier.",
      "Ainsi, la technologie n’efface pas uniformément la vigilance financière : elle en déplace les ressorts, du moment matériel de l’échange vers la qualité des outils de suivi que l’utilisateur choisit — ou non — d’activer.",
    ],
  },
  {
    id: "PASS-EX-03",
    pool: "exam",
    title: "Archiver le web : une mémoire collective sous tension",
    sourceNote: "Texte original d’examen blanc Déclic",
    paragraphs: [
      "Nous associons volontiers le numérique à une mémoire infinie, où rien ne disparaîtrait jamais. Les archivistes dressent un constat bien différent : la durée de vie moyenne d’une page web se compte parfois en mois, et des millions de liens cités dans la presse, la recherche scientifique ou les décisions publiques mènent aujourd’hui vers des impasses. Ce phénomène, baptisé « érosion des liens », menace la vérifiabilité même du débat contemporain.",
      "En France, la Bibliothèque nationale et l’Institut national de l’audiovisuel collectent depuis 2006 une partie du web au titre du dépôt légal. Mais capter l’internet actuel ne ressemble plus aux collectes des débuts : contenus générés dynamiquement par des scripts, flux personnalisés sur les réseaux sociaux, médias éphémères et plateformes payantes résistent aux robots d’indexation automatiques. L’exhaustivité étant illusoire, les institutions combinent désormais des collectes larges annuelles et des collectes ciblées autour d’événements majeurs — élections, crises sanitaires ou compétitions sportives.",
      "Ce travail de tri soulève inévitablement des questions éditoriales et juridiques. Choisir ce qui mérite d’être préservé suppose d’assumer une part de subjectivité, tout en respectant le droit d’auteur et la protection des données personnelles, ce qui restreint généralement la consultation des archives du dépôt légal aux chercheurs accrédités, dans les emprises des institutions dépositaires.",
      "Loin d’être un simple problème de stockage sur serveurs, la préservation du web apparaît donc comme un choix démocratique : décider collectivement quelles traces du présent resteront lisibles pour les historiens de demain.",
    ],
  },
];

export const PASSAGE_MAP: Record<string, ReadingPassage> =
  READING_PASSAGES.reduce(
    (acc, passage) => {
      acc[passage.id] = passage;
      return acc;
    },
    {} as Record<string, ReadingPassage>,
  );
