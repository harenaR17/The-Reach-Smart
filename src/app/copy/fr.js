// FR site copy. Loaded per language: the server sends only the visitor's
// language, and MainPage fetches another one on demand when the language is switched.
const fr = {
  nav: {
    services: "Services",
    howItWorks: "Comment nous travaillons",
    results: "Résultats",
    whyUs: "Pourquoi Reach Smart",
    faq: "Questions",
    cta: "Réserver un diagnostic gratuit",
  },
  hero: {
    eyebrow: "Automatisations IA pour SaaS & E-commerce",
    headline: "Des automatisations IA pour le SaaS et l'e-commerce",
    subheadline: "Libérez votre équipe des tâches répétitives. Transformez les heures économisées en croissance.",
    body: "Reach Smart conçoit des systèmes IA qui prennent en charge le support client, la prospection, l'outreach personnalisé, la production de contenus publicitaires et la communication post-achat.\n\nVous n'obtenez pas un nouvel outil IA que quelqu'un dans votre équipe doit gérer. Vous obtenez un processus fonctionnel, construit autour de votre activité et connecté aux outils que vous utilisez déjà.",
    cta: "Réserver un diagnostic gratuit",
    microcopy: "30 minutes. Sans engagement. Vous repartez avec un plan concret indiquant quelle automatisation peut vous apporter le plus grand résultat en premier.",
    highlights: [
      { label: "AI Support", desc: "des réponses en quelques secondes", icon: "💬" },
      { label: "Lead Finder", desc: "les bonnes entreprises et les bonnes personnes", icon: "🎯" },
      { label: "Outreach", desc: "un suivi personnalisé", icon: "✉" },
      { label: "UGC Content", desc: "plus de tests publicitaires", icon: "🎥" },
      { label: "Post-Purchase", desc: "plus d'achats répétés", icon: "🔄" },
    ],
  },
  problem: {
    eyebrow: "LE PROBLÈME",
    headline: "Le travail manuel croît plus vite que votre activité.",
    intro: "Votre équipe n'est pas surchargée de travail important. Elle est surchargée de travail qui se répète.",
    bullets: [
      "Le support répond aux mêmes questions encore et encore.",
      "Les commerciaux passent des heures sur LinkedIn et des tableurs au lieu de parler à des prospects.",
      "Le marketing attend de nouveaux contenus créatifs pendant que les publicités gagnantes s'épuisent.",
      "Les clients qui ont déjà acheté et connaissent votre marque ne reçoivent pas de suivi approprié.",
    ],
    summary: "Chacun de ces processus ressemble à un petit problème opérationnel. Ensemble, ils coûtent des dizaines d'heures, des ventes retardées et des revenus manqués chaque mois.",
    option1: "Vous pouvez ajouter plus de personnes au processus.",
    option2: "Ou vous pouvez en retirer le travail qui ne nécessite pas d'être humain.",
    punchline: "Le problème n'est pas la capacité de votre équipe. Le problème, c'est où cette capacité est utilisée.",
  },
  solution: {
    eyebrow: "LA SOLUTION",
    headline: "L'automatisation avec une raison commerciale",
    subheadline: "Chaque système doit retourner du temps, des revenus, ou les deux.",
    notQuestion: "Nous ne commençons pas par la question : « Où pouvons-nous utiliser l'IA ? »",
    startQuestion: "Nous commençons par les questions plus importantes :",
    questions: [
      "Où votre équipe perd-elle le plus de temps ?",
      "Où les prospects attendent-ils trop longtemps ?",
      "Où les budgets publicitaires déjà payés fuient-ils ?",
      "Où l'absence de suivi vous coûte-t-elle des ventes répétées ?",
    ],
    transition: "Ensuite, nous construisons l'automatisation autour du processus avec le plus grand potentiel de retour.\n\nVous ne voyez pas la complexité derrière le système. Vous voyez le résultat :",
    results: [
      "moins de tickets répétitifs",
      "plus de contacts précis",
      "plus de conversations initiées",
      "plus de variantes publicitaires",
      "plus de clients qui reviennent",
    ],
  },
  services: {
    eyebrow: "SERVICES",
    headline: "Systèmes automatisés pour la croissance",
    subheadline: "Choisissez là où le plus de temps et de revenus fuient aujourd'hui.",
    tabSaaS: "Pour les entreprises SaaS",
    tabEcom: "Pour les marques e-commerce",
    lineup: "Notre gamme s'élargit constamment. Si le processus que vous souhaitez automatiser n'est pas listé ici, abordez-le lors de l'appel.",
    custom: {
      eyebrow: "AUTOMATISATIONS PERSONNALISÉES",
      headline: "Vous ne voyez pas votre processus dans la liste ?",
      subheadline: "Cela ne signifie pas qu'il ne peut pas être automatisé.",
      desc: "Lors du diagnostic, nous analyserons comment le processus fonctionne aujourd'hui, à quelle fréquence il se répète, quels systèmes il utilise et quel résultat il doit produire.",
      directHeader: "Nous vous dirons ensuite directement :",
      bullets: [
        "s'il peut être automatisé",
        "s'il vaut la peine d'être automatisé",
        "ce qui doit rester sous contrôle humain"
      ],
      cta: "Discuter de votre processus",
    },
    saas: [
      {
        title: "AI Chat Support Agent",
        hook: "Arrêtez de résoudre le même problème cent fois.",
        desc: "Nous construisons un agent IA formé sur votre documentation, votre base de connaissances, vos conversations précédentes et vos procédures internes. L'agent n'envoie pas simplement un lien vers le centre d'aide. Il comprend la question, pose des questions de clarification et guide l'utilisateur étape par étape vers une résolution.",
        extra: "Quand un cas requiert un jugement humain, le système le transfère à la bonne personne avec le contexte de la conversation. Une fois que votre équipe a résolu un nouveau problème, la solution peut être ajoutée à la base de connaissances. La prochaine fois que le même problème survient, l'agent sait déjà comment réagir.",
        result: "Votre équipe support traite les cas nouveaux et complexes au lieu de réécrire des réponses déjà données.",
        btnText: "Voir comment ça fonctionne",
        icon: "chat",
      },
      {
        title: "Lead Finder System",
        hook: "Laissez vos commerciaux vendre — pas organiser des listes.",
        desc: "Le système trouve les entreprises correspondant à votre profil client idéal et identifie les personnes impliquées dans le processus de décision. Le filtrage peut inclure l'industrie, la taille de l'entreprise, la localisation, les technologies utilisées, les nouvelles embauches et d'autres signaux d'intention d'achat.",
        listHeader: "Vous obtenez une liste structurée et régulièrement mise à jour avec :",
        bullets: [
          "la bonne entreprise",
          "la personne pertinente",
          "poste et coordonnées",
          "la raison pour laquelle l'entreprise a été incluse"
        ],
        result: "Votre équipe commerciale commence la journée avec des prospects, pas avec un champ de recherche vide.",
        btnText: "Voir comment ça fonctionne",
        icon: "target",
      },
      {
        title: "Lead Finder + Outreach System",
        hook: "D'un pipeline vide à des réponses dans votre boîte de réception.",
        desc: "Nous combinons la prospection avec un outreach automatisé et personnalisé. Le système recherche l'entreprise spécifique et prépare un message basé sur son activité, son contexte et son besoin probable. Il n'envoie pas le même modèle à chaque contact. Les messages de suivi sont envoyés automatiquement. Quand quelqu'un répond, l'automatisation s'arrête et la conversation est transmise à votre équipe.",
        listHeader: "Le système suit :",
        bullets: [
          "les messages envoyés",
          "la délivrabilité",
          "les réponses",
          "l'intérêt positif",
          "les conversations planifiées"
        ],
        subdesc: "Vous intervenez quand il y a une vraie raison de converser.",
        result: "Les opportunités qualifiées viennent à l'équipe commerciale, au lieu que l'équipe les poursuive constamment.",
        btnText: "Voir comment ça fonctionne",
        icon: "outreach",
      },
    ],
    ecom: [
      {
        title: "AI Customer Support",
        hook: "Répondez instantanément, même quand votre équipe est hors ligne.",
        desc: "L'agent IA prend en charge les questions répétitives avant et après l'achat. Le système peut fonctionner avec votre catalogue produits, les politiques de votre boutique, les informations d'expédition et les données de commande disponibles.",
        listHeader: "L'agent IA prend en charge les questions répétitives avant et après l'achat :",
        bullets: [
          "Où est ma commande ?",
          "Quelle taille choisir ?",
          "Comment puis-je échanger un produit ?",
          "Quand ma commande sera-t-elle livrée ?",
          "Comment utiliser le produit ?"
        ],
        subdesc: "Quand un cas est sensible, inhabituel ou nécessite une décision humaine, la conversation est transférée à votre équipe.",
        result: "Des réponses plus rapides pour les clients et moins de demandes répétitives pour votre équipe.",
        btnText: "Voir comment ça fonctionne",
        icon: "chat",
      },
      {
        title: "UGC Content Engine",
        hook: "Plus de variantes publicitaires. Moins d'attente pour le prochain contenu créatif.",
        desc: "Nous construisons un système pour créer et organiser des concepts publicitaires UGC, des scripts, des accroches, des directions visuelles et des variantes de messages.",
        listHeader: "Le système peut utiliser :",
        bullets: [
          "les caractéristiques et avantages du produit ;",
          "les avis et questions des clients ;",
          "les objections les plus fréquentes ;",
          "les publicités gagnantes précédentes ;",
          "différentes audiences et niveaux de sensibilisation."
        ],
        subdesc: "Au lieu qu'un seul contenu créatif soit retravaillé pendant des semaines, vous obtenez un flux constant d'idées et de variantes à tester. Un membre de votre équipe conserve le contrôle sur la sélection finale et la publication.",
        result: "Le marketing teste plus de messages et découvre plus rapidement ce qui pousse les clients à s'arrêter, regarder et acheter.",
        btnText: "Voir comment ça fonctionne",
        icon: "video",
      },
      {
        title: "Post-Purchase Revenue Flow",
        hook: "L'achat ne devrait pas être le dernier message qu'un client reçoit de vous.",
        desc: "Nous construisons un suivi automatisé qui commence après la commande et continue selon le produit et le comportement du client.",
        listHeader: "Le système peut inclure :",
        bullets: [
          "des instructions utiles après l'achat ;",
          "des conseils pour une meilleure utilisation du produit ;",
          "une demande d'avis au bon moment ;",
          "un rappel pour un nouvel achat ;",
          "une offre pour un produit complémentaire ;",
          "une campagne de reconquête pour les clients inactifs."
        ],
        subdesc: "Les messages s'adaptent selon ce que le client a acheté, quand il l'a acheté et comment il a répondu aux communications précédentes.",
        result: "Plus de valeur tirée de chaque client déjà acquis et moins de dépendance à l'achat constant de nouveau trafic.",
        btnText: "Voir comment ça fonctionne",
        icon: "refresh",
      },
    ],
  },
  howItWorks: {
    eyebrow: "LE PROCESSUS",
    headline: "Du premier appel à un système fonctionnel",
    subheadline: "Nous construisons et configurons. Vous ne réorganisez pas toute votre activité pour vous adapter à l'automatisation.",
    steps: [
      {
        num: "01",
        title: "Diagnostic",
        desc: "En 30 minutes, nous examinons les processus qui vous coûtent le plus de temps ou de revenus manqués. Nous ne commençons pas par vendre un produit pré-sélectionné. Nous vérifions d'abord s'il y a un sens économique à automatiser. À la fin, vous obtenez une recommandation claire sur par où commencer.",
      },
      {
        num: "02",
        title: "Conception et construction",
        desc: "Nous décrivons comment le système doit fonctionner, quelles données il nécessite et où un humain doit intervenir. Nous le connectons ensuite à votre help desk, CRM, boutique, base de connaissances ou tout autre outil utilisé.",
      },
      {
        num: "03",
        title: "Tests et lancement",
        desc: "Avant le déploiement réel, nous testons les situations normales, limites et problématiques. Après le lancement, nous observons comment le système gère de vrais clients, conversations et données.",
      },
      {
        num: "04",
        title: "Optimisation",
        desc: "Nous examinons les résultats et affinons la logique, les messages et les règles de transfert vers un humain. L'objectif n'est pas que le système soit simplement « actif ». L'objectif est de produire un résultat mesurable.",
      },
      {
        num: "05",
        title: "Mesure",
        desc: "Vous suivez les indicateurs qui comptent pour l'automatisation spécifique :",
        bullets: [
          "demandes résolues",
          "temps économisé",
          "contacts trouvés",
          "réponses reçues",
          "conversations planifiées",
          "contenus créatifs produits",
          "achats répétés",
        ],
      },
    ],
  },
  proof: {
    eyebrow: "RÉSULTATS",
    headline: "Nous ne mesurons pas à quel point l'IA paraît « intelligente ».\nNous mesurons ce qu'elle a accompli.",
    disclaimer: "Les résultats spécifiques dépendent du processus, de la qualité des données, des systèmes utilisés, du marché et du volume de travail. Lors du premier appel, nous déterminons ce qui est réaliste pour votre activité.",
    stats: [
      {
        val: "45–60 %",
        desc: "des demandes de support peuvent être résolues sans intervention humaine.",
        label: "Support automatisé",
      },
      {
        val: "350–500",
        desc: "contacts ciblés peuvent être préparés pour l'équipe commerciale en 30 jours.",
        label: "Prospects ciblés",
      },
      {
        val: "Moins de 30s",
        desc: "le délai de première réponse peut être réduit à avec une communication automatisée.",
        label: "Vitesse de réponse",
      },
      {
        val: "Jusqu'à 90",
        desc: "variantes par mois peuvent être créées pour les tests publicitaires, contre un volume manuel significativement inférieur.",
        label: "Variantes publicitaires",
      },
    ],
    featuredCase: {
      eyebrow: "ÉTUDE DE CAS",
      subheadline: "Nous utilisons le même système que celui avec lequel nous aidons nos clients.",
      title: "Comment Reach Smart a atteint plus de 30 conversations qualifiées par mois",
      client: "Nouvelle marque. Nouveau marché. Pas de flux constant de demandes entrantes.",
      problem: "Pour construire nos premières relations clients et nos études de cas pratiques, nous avions besoin d'un moyen prévisible d'atteindre les bonnes entreprises.",
      solution: "Définition du profil client idéal, prospection automatisée des décideurs, outreach personnalisé et suivi automatique.",
      results: [
        "~2 000 emails envoyés",
        "~8 % de taux de réponse",
        "30+ conversations qualifiées",
        "3 à 6 nouveaux clients",
        "0 heure de recherche manuelle de contacts",
      ],
      whyShow: "Pourquoi nous montrons nos propres résultats : Parce que la meilleure réponse à « Utilisez-vous ce que vous vendez ? » n'est pas une promesse. C'est un système fonctionnel et les chiffres derrière.",
    },
  },
  diagnostic: {
    eyebrow: "DIAGNOSTIC GRATUIT",
    headline: "Ce que vous obtenez dès le premier échange",
    subheadline: "Pas une démo d'IA. Un plan de travail pour votre entreprise.",
    bullets: [
      "identifier les processus les plus répétitifs ;",
      "évaluer où le temps et les revenus fuient ;",
      "classer les options par impact potentiel ;",
      "indiquer quelle automatisation a du sens en premier ;",
      "discuter des intégrations nécessaires et du contrôle humain ;",
      "donner une indication de périmètre, de délai et de prochaine étape."
    ],
    reassurance: "Même si nous ne travaillons pas ensemble, vous repartirez avec une vision claire de ce qu'il est judicieux d'automatiser et de ce qu'il vaut mieux laisser inchangé.",
    btnText: "Réserver un diagnostic gratuit",
    microcopy: "30 minutes. Sans engagement. Sans présentation technique."
  },
  whyUs: {
    eyebrow: "Pourquoi Reach Smart",
    headline: "Marketing thinking. Technical execution. Financial discipline.",
    body: "Nous n'automatisons pas les processus pour les rendre modernes. Nous les automatisons quand il y a une raison.",
    pillars: [
      {
        title: "Nous partons de l'économie",
        desc: "Nous venons du marketing à la performance et comprenons que chaque lead, chaque visite et chaque client a un coût. C'est pourquoi nous cherchons où l'automatisation peut protéger un investissement déjà réalisé ou créer de la valeur supplémentaire.",
      },
      {
        title: "Nous construisons autour de votre activité",
        desc: "Nous ne vous demandons pas d'abandonner toute votre pile technologique pour un nouvel outil. Nous connectons le système à votre façon de travailler, et ne changeons que ce qui doit réellement être changé.",
      },
      {
        title: "Nous gardons les humains là où ils sont nécessaires",
        desc: "Toutes les décisions ne doivent pas être prises par l'IA. Nous définissons des limites claires, des conditions d'escalade et des cas où le système doit remettre le contrôle à un humain.",
      },
      {
        title: "Nous vous dirons quand ça n'en vaut pas la peine",
        desc: "Parfois un processus est trop rare, trop variable ou trop peu coûteux pour justifier l'automatisation. Dans ce cas, nous le dirons directement. Une automatisation coûteuse sans retour mesurable n'est qu'un jouet coûteux.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Questions auxquelles nous répondons directement",
    items: [
      {
        q: "Par quelle automatisation commencer ?",
        a: "Celle qui peut apporter le plus de valeur avec le moins de complexité inutile. Pour une entreprise SaaS, cela peut être le support client. Pour une autre, la prospection. Pour une marque e-commerce, la production de contenus ou la communication post-achat. Lors de l'appel de diagnostic, nous comparons les options et les classons selon leur potentiel d'impact.",
      },
      {
        q: "Combien de temps prend la construction ?",
        a: "Cela dépend du nombre d'intégrations, de la qualité des données disponibles et de la complexité des décisions que le système doit prendre. La plupart des automatisations sont en ligne dans les 3 semaines suivant le premier appel.",
      },
      {
        q: "Est-ce compatible avec nos outils existants ?",
        a: "C'est tout l'intérêt. Nous construisons autour de votre pile : votre help desk, votre boutique, votre CRM, tout ce que vous utilisez. Nous le cartographions ensemble lors de l'appel.",
      },
      {
        q: "Avons-nous besoin d'expertise technique ?",
        a: "Non. Nous construisons, configurons et maintenons tout. Vous obtenez les résultats et un rapport de ce qui a été fait.",
      },
      {
        q: "Les clients sauront-ils qu'il s'agit d'IA ?",
        a: "Pour les automatisations orientées client, certains le sauront, et c'est acceptable. Ce qui compte : le client reçoit une réponse instantanément au lieu d'attendre des heures. Pour les cas complexes, le système transfère toujours vers un humain.",
      },
      {
        q: "Que se passe-t-il si le système fait une erreur ?",
        a: "Les premières semaines, nous surveillons tout et affinons. Ensuite, vous recevez des résumés réguliers et conservez toujours le contrôle humain sur les cas важных.",
      },
      {
        q: "Quelles données seront nécessaires ?",
        a: "Cela dépend du processus. Lors de l'appel de diagnostic, nous identifions exactement quelles données sont nécessaires et comment les connecter au système.",
      },
      {
        q: "Combien ça coûte ?",
        a: "Cela dépend de ce que nous construisons, c'est exactement pourquoi le premier appel est gratuit. Vous repartez avec un prix et un périmètre clairs avant d'avoir dépensé un euro. Une chose est certaine : les processus que vous effectuez manuellement vous coûtent déjà plus cher.",
      },
      {
        q: "Comment saurons-nous si ça en vaut la peine ?",
        a: "Nous définissons des indicateurs de succès avant de commencer. Après le lancement, vous pouvez voir exactement ce que le système a résolu, économisé ou généré. Si les chiffres ne sont pas là, nous le dirons.",
      },
    ],
  },
  ctaSection: {
    headline: "Où le plus de temps fuit-il dans votre entreprise ?",
    body: "Trouvons le processus qui vous coûte le plus cher — et vérifions s'il peut fonctionner seul.\n\nSupport, ventes, contenu ou suivi — il y a presque toujours un processus qui a commencé comme une petite tâche manuelle et s'est progressivement transformé en dépense constante.\n\nEn 30 minutes, nous examinerons le fonctionnement de votre entreprise, trouverons l'opportunité la plus pertinente et vous donnerons une recommandation concrète.",
    btn: "Réserver un diagnostic gratuit",
    microcopy: "Sans engagement. Sans jargon IA. Juste un plan concret.",
  },
  modal: {
    headline: "Réserver un diagnostic gratuit",
    subheadline: "Laissez vos coordonnées et une courte description du processus. Nous vous recontacterons pour convenir d'un créneau.",
    nameLabel: "Nom et prénom",
    emailLabel: "E-mail professionnel",
    companyLabel: "Entreprise",
    websiteLabel: "Site web",
    processLabel: "Quel processus souhaitez-vous automatiser ?",
    messageLabel: "Racontez-nous brièvement comment le processus fonctionne aujourd'hui",
    placeholderName: "Jean Dupont",
    placeholderEmail: "jean@entreprise.com",
    placeholderCompany: "Nom de l'entreprise",
    placeholderWebsite: "entreprise.com",
    placeholderMessage: "À quelle fréquence se répète-t-il, qui l'exécute et où perd-on le plus de temps ?",
    processOptions: [
      "Support client",
      "Prospection de prospects",
      "Outreach et suivi",
      "UGC et contenu publicitaire",
      "Communication post-achat",
      "Autre processus",
      "Pas encore sûr"
    ],
    submit: "Envoyer la demande",
    disclaimer: "Nous utiliserons ces informations uniquement pour préparer et organiser la communication.",
    successTitle: "Demande envoyée.",
    successDesc: "Merci. Nous vous contacterons pour convenir d'un créneau pratique.",
    error: "Quelque chose s'est mal passé. Veuillez réessayer ou nous contacter directement.",
    loading: "Envoi en cours...",
  },
  footer: {
    tagline: "Des automatisations IA pour le SaaS et l'e-commerce qui redonnent du temps à votre équipe et transforment les processus répétitifs en systèmes mesurables.",
    copyright: "© 2026 The Reach Smart. Tous droits réservés.",
    privacyPolicyLink: "Politique de confidentialité",
    cookieSettings: "Gérer les cookies",
  },
  cookieBanner: {
    label: "Consentement aux cookies",
    message:
      "Avec votre accord, nous utilisons des cookies Google Analytics pour mesurer l'audience du site. Vous pouvez modifier votre choix à tout moment depuis le pied de page.",
    learnMore: "Politique de confidentialité",
    accept: "Accepter",
    decline: "Refuser",
  },
  privacyPolicy: {
    title: "Politique de confidentialité",
    lastUpdatedLabel: "Dernière mise à jour :",
    lastUpdatedDate: "1er août 2026",
    closeBtn: "Fermer",
    sections: [
      {
        id: "general",
        title: "1. Informations générales",
        paragraphs: [
          "La présente Politique de confidentialité décrit comment The Reach Smart (Smart Reach EOOD, EIK BG208237010, ayant son siège social au 12 rue Hristo Botev, Entr. A, Ét. 4, App. 10, Silistra, Bulgarie) (ci-après désignée « nous », « notre » ou « la Société ») traite les données personnelles des visiteurs et clients du site web thereachsmart.net (ci-après désigné « le Site »).",
          "Nous sommes responsable du traitement des données personnelles au sens du Règlement (UE) 2016/679 (Règlement général sur la protection des données, « RGPD ») et de la loi bulgare sur la protection des données personnelles.",
          "Pour toute question concernant le traitement de vos données personnelles, vous pouvez nous contacter à :"
        ],
        bullets: [
          "E-mail : hello@thereachsmart.net",
          "Téléphone : +359 899 141 901",
          "Adresse : 12 rue Hristo Botev, Entr. A, Ét. 4, App. 10, Silistra, Bulgarie"
        ]
      },
      {
        id: "data-collected",
        title: "2. Quelles données personnelles nous collectons",
        paragraphs: [
          "Lorsque vous remplissez le formulaire de contact sur notre Site, nous collectons les données suivantes :"
        ],
        bullets: [
          "Nom et prénom",
          "Numéro de téléphone",
          "Adresse e-mail",
          "Site web (facultatif)",
          "Nom de l'entreprise / société"
        ],
        extraParagraphs: [
          "Ces données sont fournies volontairement par vous lorsque vous demandez une consultation, un devis ou une prise de contact avec notre équipe.",
          "De plus, lors de votre visite sur le Site, des informations techniques limitées (ex. adresse IP, type de navigateur, système d'exploitation) peuvent être collectées automatiquement via des cookies techniquement nécessaires au bon fonctionnement du Site. Si nous utilisons à l'avenir des cookies analytiques ou marketing (ex. Google Analytics, Meta Pixel), nous vous en informerons via un bandeau dédié et vous demanderons votre consentement préalable."
        ]
      },
      {
        id: "purposes",
        title: "3. Finalités et bases légales du traitement",
        paragraphs: [
          "Nous traitons vos données personnelles pour les finalités suivantes :"
        ],
        table: [
          { purpose: "Traitement de votre demande et prise de contact", basis: "Exécution de mesures précontractuelles à la demande de la personne concernée (Art. 6, par. 1, f) b) du RGPD)" },
          { purpose: "Fourniture de devis et services marketing/publicitaires", basis: "Exécution d'un contrat (Art. 6, par. 1, f) b) du RGPD)" },
          { purpose: "Envoi de messages marketing (si consentement explicite)", basis: "Consentement (Art. 6, par. 1, f) a) du RGPD)" },
          { purpose: "Respect des obligations légales (ex. exigences comptables)", basis: "Obligation légale (Art. 6, par. 1, f) c) du RGPD)" },
          { purpose: "Amélioration de nos services et protection contre les abus", basis: "Intérêt légitime (Art. 6, par. 1, f) f) du RGPD)" }
        ]
      },
      {
        id: "retention",
        title: "4. Durée de conservation des données",
        paragraphs: [
          "Nous ne conservons vos données personnelles que pendant la durée nécessaire aux finalités décrites ci-dessus :"
        ],
        bullets: [
          "Données du formulaire de prospects sans conclusion de contrat : jusqu'à 12 mois à compter du dernier contact, sauf demande de suppression anticipée.",
          "Données des clients avec lesquels nous avons une relation contractuelle : pendant la durée du contrat plus 5 ans après sa résiliation, conformément à la législation comptable et fiscale."
        ]
      },
      {
        id: "sharing",
        title: "5. À qui nous communiquons vos données",
        paragraphs: [
          "Nous ne vendons ni ne louons vos données personnelles à des tiers à des fins marketing. L'accès à vos données peut être accordé à :"
        ],
        bullets: [
          "Employés et collaborateurs de la Société soumis à une obligation de confidentialité",
          "Prestataires d'hébergement, d'e-mailing et de CRM agissant en tant que sous-traitants",
          "Services de comptabilité et d'audit, le cas échéant",
          "Autorités publiques compétentes lorsque la loi l'exige"
        ],
        extraParagraphs: [
          "Nous concluons des accords de traitement de données avec tous les sous-traitants garantissant un niveau de protection adéquat."
        ]
      },
      {
        id: "transfers",
        title: "6. Transferts de données hors UE/EEE",
        paragraphs: [
          "Dans la mesure où nous utilisons des prestataires situés hors UE/EEE — notamment Google Analytics (Google Ireland Limited / Google LLC, États-Unis) — les transferts s'effectuent moyennant des garanties appropriées, telles que les Clauses contractuelles types approuvées par la Commission européenne conformément à l'Art. 46 du RGPD."
        ]
      },
      {
        id: "rights",
        title: "7. Vos droits en tant que personne concernée",
        paragraphs: [
          "Conformément au RGPD, vous disposez des droits suivants :"
        ],
        bullets: [
          "Droit d'accès — obtenir la confirmation que vos données sont traitées et en recevoir une copie",
          "Droit de rectification — demander la correction de données inexactes ou incomplètes",
          "Droit à l'effacement (« droit à l'oubli ») — sous certaines conditions",
          "Droit à la limitation du traitement",
          "Droit à la portabilité des données — recevoir vos données dans un format structuré et lisible par machine",
          "Droit d'opposition — s'opposer au traitement fondé sur l'intérêt légitime ou le marketing direct",
          "Droit de retirer votre consentement — à tout moment",
          "Droit d'introduire une réclamation — auprès de l'autorité de protection des données compétente (CPDP en Bulgarie : www.cpdp.bg ou la CNIL en France)"
        ],
        extraParagraphs: [
          "Pour exercer ces droits, contactez-nous aux coordonnées indiquées ci-dessus."
        ]
      },
      {
        id: "cookies",
        title: "8. Cookies",
        paragraphs: [
          "Le Site utilise des cookies essentiels pour assurer son bon fonctionnement, ainsi que des cookies analytiques via Google Analytics.",
          "Google Analytics. Nous utilisons Google Analytics (Google Ireland Limited / Google LLC). Google Analytics dépose des cookies pour nous aider à analyser l'utilisation du Site. Vous pouvez retirer votre consentement à tout moment via le module complémentaire : tools.google.com/dlpage/gaoptout."
        ]
      },
      {
        id: "security",
        title: "9. Sécurité des données",
        paragraphs: [
          "Nous appliquons des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte, destruction ou divulgation."
        ]
      },
      {
        id: "changes",
        title: "10. Modifications de cette politique",
        paragraphs: [
          "Nous pouvons mettre à jour cette politique périodiquement. En cas de modification importante, nous publierons la version mise à jour sur ce Site."
        ]
      },
      {
        id: "contact",
        title: "11. Contact",
        paragraphs: [
          "Pour toute question concernant cette Politique de confidentialité, veuillez nous contacter :"
        ],
        bullets: [
          "E-mail : hello@thereachsmart.net",
          "Téléphone : +359 899 141 901",
          "Adresse : 12 rue Hristo Botev, Entr. A, Ét. 4, App. 10, Silistra, Bulgarie"
        ]
      }
    ]
  },
};

export default fr;
