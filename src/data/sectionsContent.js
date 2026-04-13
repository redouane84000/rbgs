/**
 * Contenus FR pour les 3 sections × 3 parcours (BUILD → SECURE → GROW).
 * Clés section : build | secure | grow
 * Clés page : apprentissage | mise-en-pratique | lancement
 */

export const PAGE_KEYS = ['apprentissage', 'mise-en-pratique', 'lancement']

export const SECTION_ORDER = ['build', 'secure', 'grow']

export const SECTION_META = {
  build: {
    id: 'build',
    label: 'BUILD',
    tagline: 'Création web & applications',
    accentClass: 'section--build',
    theme: 'build',
    homeDescription:
      'Fondations techniques : langages, frameworks et outils pour concevoir des interfaces solides et évolutives.',
  },
  secure: {
    id: 'secure',
    label: 'SECURE',
    tagline: 'Cybersécurité',
    accentClass: 'section--secure',
    theme: 'secure',
    homeDescription:
      'Culture défensive : comprendre les risques, les attaques et les bonnes pratiques pour protéger vos systèmes.',
  },
  grow: {
    id: 'grow',
    label: 'GROW',
    tagline: 'Marketing digital & business',
    accentClass: 'section--grow',
    theme: 'grow',
    homeDescription:
      'Visibilité et conversion : contenus, acquisition et stratégie pour faire croître une activité durablement.',
  },
}

export const PAGE_LABELS = {
  apprentissage: 'Apprentissage',
  'mise-en-pratique': 'Mise en pratique',
  lancement: 'Lancement',
}

export const SECTION_CONTENT = {
  build: {
    apprentissage: {
      title: 'Apprentissage web',
      lead: 'Parcours structuré pour maîtriser la stack moderne du front au déploiement.',
      blocks: [
        {
          heading: 'Fondamentaux',
          text: 'HTML sémantique, CSS (layout, responsive, animations légères) et JavaScript ES6+ pour une base professionnelle.',
        },
        {
          heading: 'Écosystème React',
          text: 'Composants, état, hooks et organisation de projet : passer du prototype à une application maintenable.',
        },
        {
          heading: 'Intelligence artificielle au service du dev',
          text: 'Utiliser l’IA comme assistant (génération, revue, tests) tout en gardant le contrôle qualité et la sécurité.',
        },
      ],
    },
    'mise-en-pratique': {
      title: 'Mise en pratique — création de site',
      lead: 'Transformer la théorie en livrable concret : une vitrine ou un mini-produit.',
      blocks: [
        {
          heading: 'Maquette & structure',
          text: 'Arborescence, wireframes rapides et design system minimal pour accélérer l’intégration.',
        },
        {
          heading: 'Intégration responsive',
          text: 'Mobile-first, grilles fluides et accessibilité de base (contrastes, focus, textes alternatifs).',
        },
        {
          heading: 'Qualité & performance',
          text: 'Optimisation des assets, lazy loading et bonnes pratiques pour un rendu rapide et stable.',
        },
      ],
    },
    lancement: {
      title: 'Lancement — hébergement & mise en ligne',
      lead: 'Passer du code local à un service accessible, fiable et observable.',
      blocks: [
        {
          heading: 'Choix d’hébergement',
          text: 'Comprendre statique vs dynamique, CDN et certificats TLS pour sécuriser la diffusion.',
        },
        {
          heading: 'Pipeline simple',
          text: 'Build, variables d’environnement et déploiement continu pour itérer sans friction.',
        },
        {
          heading: 'Suivi post-lancement',
          text: 'Logs, erreurs utilisateur et mises à jour planifiées pour garder le site sain dans le temps.',
        },
      ],
    },
  },
  secure: {
    apprentissage: {
      title: 'Apprentissage cybersécurité',
      lead: 'Cartographier les fondamentaux : réseaux, systèmes et logique offensive / défensive.',
      blocks: [
        {
          heading: 'Réseaux & protocoles',
          text: 'TCP/IP, DNS, HTTP/S : comprendre ce qui transite réellement sur le fil et les points de vigilance.',
        },
        {
          heading: 'Bases de la sécurité',
          text: 'Authentification, autorisation, chiffrement et gestion des secrets : les briques d’une défense raisonnable.',
        },
        {
          heading: 'Culture hacking éthique',
          text: 'Cadre légal, bug bounty et labs : apprendre à tester sans mettre en danger autrui ni soi-même.',
        },
      ],
    },
    'mise-en-pratique': {
      title: 'Mise en pratique — tests & labs',
      lead: 'Mettre les mains dans des environnements contrôlés pour ancrer les réflexes.',
      blocks: [
        {
          heading: 'Laboratoires isolés',
          text: 'VMs, conteneurs ou plateformes dédiées : jamais d’expérimentation sur des systèmes réels sans accord.',
        },
        {
          heading: 'Scénarios guidés',
          text: 'Reconnaissance, analyse de configuration et détection : progresser par étapes documentées.',
        },
        {
          heading: 'Rédaction de compte-rendu',
          text: 'Savoir synthétiser risques, preuves et recommandations pour des équipes techniques et métiers.',
        },
      ],
    },
    lancement: {
      title: 'Lancement — audit, pentest & missions',
      lead: 'Du diagnostic à l’accompagnement opérationnel pour réduire la surface d’attaque.',
      blocks: [
        {
          heading: 'Audit & priorisation',
          text: 'Identifier les écarts par rapport aux standards (OWASP, durcissement) et classer les actions.',
        },
        {
          heading: 'Tests d’intrusion ciblés',
          text: 'Valider les contrôles en conditions réalistes avec un périmètre et des règles d’engagement clairs.',
        },
        {
          heading: 'Missions & transfert de compétences',
          text: 'Remédiation, sensibilisation et documentation pour que la sécurité tienne dans la durée.',
        },
      ],
    },
  },
  grow: {
    apprentissage: {
      title: 'Apprentissage marketing digital',
      lead: 'Les leviers qui comptent : message, canaux et mesure.',
      blocks: [
        {
          heading: 'Fondations marketing',
          text: 'Proposition de valeur, segments et parcours client : aligner l’offre et les contenus.',
        },
        {
          heading: 'Acquisition & rétention',
          text: 'SEO de base, email, communautés : choisir les canaux selon vos ressources et votre audience.',
        },
        {
          heading: 'Analytics & confidentialité',
          text: 'Indicateurs utiles, consentement et respect du cadre légal pour décider avec lucidité.',
        },
      ],
    },
    'mise-en-pratique': {
      title: 'Mise en pratique — réseaux & contenu',
      lead: 'Produire, publier et itérer avec une cadence réaliste.',
      blocks: [
        {
          heading: 'Stratégie éditoriale',
          text: 'Piliers de contenu, calendrier léger et formats adaptés au mobile pour rester lisible.',
        },
        {
          heading: 'Réseaux sociaux professionnels',
          text: 'Ton de marque, modération et veille : bâtir une présence crédible sans dispersion.',
        },
        {
          heading: 'Création & réutilisation',
          text: 'Adapter un même message sur plusieurs supports pour gagner en efficacité.',
        },
      ],
    },
    lancement: {
      title: 'Lancement — business, stratégie & acquisition clients',
      lead: 'Structurer l’activité et convertir l’attention en opportunités.',
      blocks: [
        {
          heading: 'Modèle & pricing',
          text: 'Offres claires, packages et conditions pour faciliter la décision d’achat.',
        },
        {
          heading: 'Stratégie commerciale',
          text: 'Prospection, partenariats et tunnel de vente : objectifs mesurables et suivis réguliers.',
        },
        {
          heading: 'Acquisition clients durable',
          text: 'Réputation, preuves sociales et service client : transformer les premiers clients en ambassadeurs.',
        },
      ],
    },
  },
}

export function getSectionContent(sectionId, pageId) {
  return SECTION_CONTENT[sectionId]?.[pageId] ?? null
}
