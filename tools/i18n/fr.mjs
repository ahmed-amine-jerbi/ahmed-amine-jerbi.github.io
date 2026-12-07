// French text for fr.html, as [English as it appears in index.html, French, how many times it appears].
// tools/build-fr.mjs swaps each one and stops if an English phrase is missing or found a different
// number of times, so an edit to index.html cannot silently leave English in the French page.
// Whitespace in the English side matches any run of spaces and line breaks.
// Wording follows the French CV (cv/source/cv-fr.html) wherever the two say the same thing.

export const FR = [
  // Head
  ["<title>Ahmed Amine Jerbi | Business Information Systems student</title>", "<title>Ahmed Amine Jerbi | Étudiant en informatique de gestion</title>"],
  ['<meta property="og:title" content="Ahmed Amine Jerbi | Business Information Systems student">', '<meta property="og:title" content="Ahmed Amine Jerbi | Étudiant en informatique de gestion">'],
  [
    'content="Ahmed Amine Jerbi, final-year Business Information Systems student at ESEN (Université de la Manouba), building full-stack web apps in university and personal projects with React, .NET, Java, SQL and Python."',
    'content="Ahmed Amine Jerbi, étudiant en dernière année de Licence en Informatique de Gestion à l’ESEN (Université de la Manouba), qui développe des applications web full-stack avec React, .NET, Java, SQL et Python dans ses projets universitaires et personnels."',
  ],
  ['content="Full-stack web projects with React, .NET, Java, SQL and Python."', 'content="Projets web full-stack avec React, .NET, Java, SQL et Python."'],

  // Header
  ['<a class="skip-link" href="#main">Skip to content</a>', '<a class="skip-link" href="#main">Aller au contenu</a>'],
  ['<a href="#stack">Skills</a>', '<a href="#stack">Compétences</a>'],
  ['<a href="#profile">Profile</a>', '<a href="#profile">Profil</a>'],
  ['<a href="#work">Projects</a>', '<a href="#work">Projets</a>'],
  ['<a href="#education">Education</a>', '<a href="#education">Formation</a>'],
  [
    '<div class="lang-switch" role="group" aria-label="Language" data-current="en"> <span class="lang-switch__item" aria-current="true"><svg class="flag" aria-hidden="true"><use href="#flag-gb"/></svg><span class="lang-switch__code">EN</span></span> <a class="lang-switch__item" href="fr.html" hreflang="fr" lang="fr" data-lang="fr" aria-label="Français"><svg class="flag" aria-hidden="true"><use href="#flag-fr"/></svg><span class="lang-switch__code">FR</span></a> </div>',
    `<div class="lang-switch" role="group" aria-label="Langue" data-current="fr">
      <a class="lang-switch__item" href="index.html" hreflang="en" lang="en" data-lang="en" aria-label="English"><svg class="flag" aria-hidden="true"><use href="#flag-gb"/></svg><span class="lang-switch__code">EN</span></a>
      <span class="lang-switch__item" aria-current="true"><svg class="flag" aria-hidden="true"><use href="#flag-fr"/></svg><span class="lang-switch__code">FR</span></span>
    </div>`,
  ],
  ["Download CV<svg", "Télécharger le CV<svg", 2],

  // Hero
  ['<p class="eyebrow hero__eyebrow">Business Information Systems, ESEN</p>', '<p class="eyebrow hero__eyebrow">Informatique de gestion, ESEN</p>'],
  [
    "Final-year Business Information Systems student at ESEN, Université de la Manouba. In my university and personal projects I build full-stack web apps (React interfaces, .NET and Java back ends, SQL databases, and Python services for the data and AI parts) and interactive 3D software, programmed in Lua and modelled in Blender.",
    "Étudiant en dernière année de Licence en Informatique de Gestion à l’ESEN, Université de la Manouba. Dans mes projets universitaires et personnels, je développe des applications web full-stack (interfaces React, back-ends .NET et Java, bases de données SQL et services Python pour les données et l’IA) et des logiciels 3D interactifs, programmés en Lua et modélisés dans Blender.",
  ],
  ["<dt>Based in</dt>", "<dt>Basé à</dt>"],
  ['<time class="local-time">now</time>', '<time class="local-time">maintenant</time>', 2],
  ["<dt>Looking for</dt><dd>A 4–6 month PFE internship in software development</dd>", "<dt>Recherche</dt><dd>Un stage de fin d’études (PFE) de 4 à 6&nbsp;mois en développement logiciel</dd>"],
  ["<dt>Where</dt><dd>On-site in Tunis, abroad or remote</dd>", "<dt>Où</dt><dd>Sur site à Tunis, à l’étranger ou à distance</dd>"],

  // Tools by layer (the 3D stack)
  ['id="stack-title">What I work with</h2>', 'id="stack-title">Mes outils</h2>'],
  [
    "Business software is built in layers. These are the tools I have used in each one, from the screen a user sees to the server it runs on.",
    "Un logiciel de gestion se construit en couches. Voici les outils que j’ai utilisés dans chacune, de l’écran que voit l’utilisateur jusqu’au serveur qui le fait tourner.",
  ],
  ["C#, ASP.NET Core, Java, Jakarta EE, Spring Boot, REST APIs, FastAPI, PHP, Windows Forms", "C#, ASP.NET Core, Java, Jakarta EE, Spring Boot, API REST, FastAPI, PHP, Windows Forms"],
  ['<span class="layer__name">Data</span>', '<span class="layer__name">Données</span>'],
  ["Entity Framework Core, JPA / Hibernate, UML and BPMN models", "Entity Framework Core, JPA / Hibernate, modèles UML et BPMN"],
  ["Python services for price forecasts and claim scoring", "Services Python de prévision des prix et d’évaluation des réclamations"],
  ['<span class="layer__name">Delivery</span>', '<span class="layer__name">Déploiement</span>'],
  ["Also Kotlin and Lua. Tools: Visual Studio, Postman, Blender.", "Aussi Kotlin et Lua. Outils&nbsp;: Visual Studio, Postman, Blender."],
  ['<li class="ticker__item">REST APIs</li>', '<li class="ticker__item">API REST</li>', 2],

  // Profile
  ['data-split>Profile</h2>', "data-split>Profil</h2>"],
  [
    "I enjoy solving problems and building in small, tested steps. I am organized, methodical and comfortable working with others, and I explain technical choices in plain words.",
    "J’aime résoudre des problèmes et construire par petites étapes testées. Organisé, méthodique et à l’aise en équipe, j’explique mes choix techniques simplement.",
  ],
  ['<dt class="skills__name">Programming</dt>', '<dt class="skills__name">Langages</dt>'],
  ['<dt class="skills__name">Data</dt>', '<dt class="skills__name">Données</dt>'],
  ['<dt class="skills__name">DevOps and tools</dt>', '<dt class="skills__name">DevOps et outils</dt>'],
  ["</svg>REST APIs</li>", "</svg>API REST</li>"],
  ["</svg>Unit testing</li>", "</svg>Tests unitaires</li>"],

  // Projects
  ['data-split>Projects</h2>', "data-split>Projets</h2>"],
  [
    "Four projects from 2026: two for university, two built on my own time, each planned, coded and tested end to end.",
    "Quatre projets de 2026&nbsp;: deux pour l’université, deux réalisés sur mon temps libre, chacun conçu, codé et testé de bout en bout.",
  ],
  ["University project (Java EE course), ESEN · Oct – Dec 2026", "Projet universitaire (module Développement JEE), ESEN · Oct. – Déc. 2026"],
  [
    "Room and equipment booking for a school. Users pick a free slot on the day's planning and add the equipment they need, an administrator approves each request, and a separate service reports how busy every room is.",
    "Réservation de salles et d’équipements pour une école. L’utilisateur choisit un créneau libre sur le planning du jour et ajoute le matériel dont il a besoin, un administrateur valide chaque demande, et un service séparé calcule l’occupation de chaque salle.",
  ],
  [
    "<dt>Rules</dt><dd>No overlapping bookings; room capacity and equipment stock checked over the whole slot, in one transaction</dd>",
    "<dt>Règles</dt><dd>Aucune réservation qui se chevauche&nbsp;; capacité de la salle et stock de matériel vérifiés sur tout le créneau, en une seule transaction</dd>",
  ],
  [
    "<dt>Concurrency</dt><dd>Two requests for the same room at the same moment are handled one after the other (row lock)</dd>",
    "<dt>Concurrence</dt><dd>Deux demandes simultanées sur la même salle sont traitées l’une après l’autre (verrou de ligne)</dd>",
  ],
  [
    "<dt>Two services</dt><dd>A Jakarta EE app on Tomcat takes the bookings; a read-only Spring Boot service computes the reports from the same database</dd>",
    "<dt>Deux services</dt><dd>Une application Jakarta EE sur Tomcat enregistre les réservations&nbsp;; un service Spring Boot en lecture seule calcule les rapports sur la même base</dd>",
  ],
  [
    "<dt>Security</dt><dd>BCrypt passwords, roles checked by a filter, parameterized JPQL queries, escaped output</dd>",
    "<dt>Sécurité</dt><dd>Mots de passe BCrypt, rôles vérifiés par un filtre, requêtes JPQL paramétrées, affichage échappé</dd>",
  ],
  [
    'alt="RéservaSalles occupancy report: hours booked, average occupancy and the busiest room, then the occupancy rate of each room."',
    'alt="Rapport d’occupation de RéservaSalles : heures réservées, taux d’occupation moyen et salle la plus occupée, puis le taux d’occupation de chaque salle."',
  ],
  [
    'alt="RéservaSalles day planning seen by the administrator: one row per room from 8 am to 8 pm, confirmed bookings in blue and a request awaiting approval striped in yellow."',
    'alt="Planning du jour de RéservaSalles vu par l’administrateur : une ligne par salle de 8 h à 20 h, les réservations confirmées en bleu et une demande en attente de validation hachurée en jaune."',
  ],
  [
    'alt="Marketlens home page: a watchlist with live prices, the day\'s biggest crypto moves and a converter."',
    'alt="Page d’accueil de Marketlens : une liste de suivi avec les cours en direct, les plus fortes variations crypto du jour et un convertisseur."',
  ],
  [
    'alt="Marketlens Bitcoin page: the price, a one-month chart that ends in a shaded seven-day forecast range, and a currency converter."',
    'alt="Page Bitcoin de Marketlens : le cours, un graphique sur un mois qui se termine par une fourchette de prévision à sept jours, et un convertisseur de devises."',
  ],
  ["Personal project · Aug – Nov 2026 · Open source", "Projet personnel · Août – Nov. 2026 · Open source"],
  [
    "Prices for currencies, crypto and US stocks, conversion between any two of them, history charts, and seven-day forecast ranges that publish how often they were right.",
    "Cours des devises, des cryptomonnaies et des actions américaines, conversion entre deux d’entre eux, graphiques historiques et fourchettes de prévision à sept jours qui publient leur taux de réussite.",
  ],
  ["<span>currencies</span>", "<span>devises</span>"],
  ["<span>cryptocurrencies</span>", "<span>cryptomonnaies</span>"],
  ["<span>US stocks and ETFs</span>", "<span>actions et ETF américains</span>"],
  [
    "<dt>Live data</dt><dd>Crypto updates every second, pushed to every viewer over SignalR</dd>",
    "<dt>En direct</dt><dd>Les cours crypto sont mis à jour chaque seconde et envoyés à chaque visiteur via SignalR</dd>",
  ],
  [
    "<dt>Forecasts</dt><dd>Python service; each range is back-tested against the last 8 weeks</dd>",
    "<dt>Prévisions</dt><dd>Service Python&nbsp;; chaque fourchette est vérifiée sur les 8 dernières semaines</dd>",
  ],
  [
    "<dt>Quality</dt><dd>Tests in every part, run by GitHub Actions; 7 written architecture decisions</dd>",
    "<dt>Qualité</dt><dd>Des tests dans chaque partie, lancés par GitHub Actions&nbsp;; 7 décisions d’architecture rédigées</dd>",
  ],
  [">View on GitHub<svg", ">Voir sur GitHub<svg", 3],
  ["Personal project · Jun – Sep 2026", "Projet personnel · Juin – Sept. 2026"],
  [
    "Returns and claims for online shops, with the process modelled in BPMN. An AI service reads each claim and scores its risk, plain business rules decide, and a person can always step in.",
    "Retours et réclamations pour boutiques en ligne, avec le processus modélisé en BPMN. Un service d’IA lit chaque réclamation et évalue son risque, des règles métier simples décident, et une personne peut toujours intervenir.",
  ],
  [
    "<dt>Roles</dt><dd>Customer, agent, manager and admin, each with its own permissions</dd>",
    "<dt>Rôles</dt><dd>Client, agent, manager et administrateur, chacun avec ses propres droits</dd>",
  ],
  [
    "<dt>Safety</dt><dd>The AI never rejects; if it is down, claims go to an agent</dd>",
    "<dt>Sécurité</dt><dd>L’IA ne refuse jamais&nbsp;; si elle est en panne, les réclamations vont à un agent</dd>",
  ],
  [
    "<dt>Reporting</dt><dd>Manager KPIs for day, week and lifetime: automation rate, approvals, time to decision</dd>",
    "<dt>Suivi</dt><dd>Indicateurs des managers par jour, par semaine et depuis le début&nbsp;: taux d’automatisation, acceptations, délai de décision</dd>",
  ],
  [
    '<dt>Traceability</dt><dd>Every decision written to an audit log; <span data-count="5">5</span>% of auto-approvals spot-checked by a person</dd>',
    '<dt>Traçabilité</dt><dd>Chaque décision est inscrite dans un journal d’audit&nbsp;; <span data-count="5">5</span>&nbsp;% des acceptations automatiques sont contrôlées par une personne</dd>',
  ],
  // Diagram labels sit in fixed boxes (100 to 160 px at 13 px), so they stay short.
  ['<text x="60" y="65">Claim filed</text>', '<text x="60" y="65">Réclamation</text>'],
  ['<text x="235" y="65">AI analysis</text>', '<text x="235" y="65">Analyse IA</text>'],
  ['<text x="410" y="56">Policy</text><text class="flow__small" x="410" y="75">plain code</text>', '<text x="410" y="56">Politique</text><text class="flow__small" x="410" y="75">code simple</text>'],
  ['<text x="105" y="215">Rejected by rule</text>', '<text x="105" y="215">Refus par règle</text>'],
  ['<text x="300" y="215">Agent queue</text>', '<text x="300" y="215">File d’attente</text>'],
  ['<text x="480" y="215">Auto-approved</text>', '<text x="480" y="215">Acceptée auto</text>'],
  ['<text x="300" y="285">Agent decides</text>', '<text x="300" y="285">L’agent décide</text>'],
  [
    "How a claim moves: the AI advises, the policy decides, and any automatic decision can be sent to a person for review (dashed lines).",
    "Le parcours d’une réclamation&nbsp;: l’IA conseille, la politique décide, et toute décision automatique peut être revue par une personne (lignes pointillées).",
  ],
  ["Web app<small>PHP</small>", "Appli web<small>PHP</small>"],
  ["Desktop app<small>C# Windows Forms</small>", "Appli bureau<small>C# Windows Forms</small>"],
  ["The main tables, and the one database both apps share.", "Les tables principales, et la base unique que partagent les deux applis."],
  ["End-of-year project (PFA), ESEN · Feb – May 2026", "Projet de fin d’année (PFA), ESEN · Févr. – Mai 2026"],
  [
    "A classroom platform for students, teachers and administrators: sign-up by programme, level and group, password-protected course channels, assignments, attendance, grades and timetables.",
    "Une plateforme pédagogique pour étudiants, enseignants et administrateurs&nbsp;: inscription par filière, niveau et groupe, canaux de cours protégés par mot de passe, devoirs, présences, notes et emplois du temps.",
  ],
  [
    "<dt>Access</dt><dd>Hashed passwords, sessions, and separate student, teacher and admin dashboards</dd>",
    "<dt>Accès</dt><dd>Mots de passe hachés, sessions, et tableaux de bord distincts pour étudiants, enseignants et administrateurs</dd>",
  ],
  [
    "<dt>Data</dt><dd>MySQL schema of 18 tables, from programmes down to individual grades (main ones shown)</dd>",
    "<dt>Données</dt><dd>Schéma MySQL de 18 tables, des filières jusqu’aux notes individuelles (les principales sont affichées)</dd>",
  ],
  [
    "<dt>Desktop</dt><dd>A C# Windows Forms version on the same database: the same accounts work in both</dd>",
    "<dt>Bureau</dt><dd>Une version C# Windows Forms sur la même base&nbsp;: les mêmes comptes fonctionnent dans les deux</dd>",
  ],
  [">Web app on GitHub<svg", ">Application web sur GitHub<svg"],
  [">Desktop app on GitHub<svg", ">Application bureau sur GitHub<svg"],

  // Education
  ['data-split>Education</h2>', "data-split>Formation</h2>"],
  ["2024 – 2027 (in progress)", "2024 – 2027 (en cours)"],
  ["Bachelor's Degree in Business Information Systems", "Licence en Informatique de Gestion, spécialité Business Information Systems"],
  ["Université de la Manouba. Final year, graduating in 2027.", "Université de la Manouba. Dernière année, diplôme en 2027."],
  ["Baccalaureate in Computer Science", "Baccalauréat Sciences de l’Informatique"],
  ["Lycée Rue de Russie, Tunis. Sciences de l'Informatique, with honours (mention Bien).", "Lycée Rue de Russie, Tunis. Mention Bien."],
  ["Certificate · May 2026", "Certificat · Mai 2026"],
  ["<li>Cyberattacks</li>", "<li>Cyberattaques</li>"],
  ["<li>Cryptography</li>", "<li>Cryptographie</li>"],
  ["<li>Incident response</li>", "<li>Réponse aux incidents</li>"],
  ["<li>Threat analysis</li>", "<li>Analyse des menaces</li>"],
  [">Verify on Credly<svg", ">Vérifier sur Credly<svg"],
  ['<h3 class="languages__title">Languages</h3>', '<h3 class="languages__title">Langues</h3>'],
  ["<dt>English</dt><dd>Fluent</dd>", "<dt>Anglais</dt><dd>Courant</dd>"],
  ["<dt>French</dt><dd>Fluent</dd>", "<dt>Français</dt><dd>Courant</dd>"],
  ["<dt>German</dt><dd>Intermediate</dd>", "<dt>Allemand</dt><dd>Intermédiaire</dd>"],

  // Contact
  ["The quickest way to reach me is email. I'm in Tunis, where it's", "Le plus rapide pour me joindre, c’est l’e-mail. Je suis à Tunis, où il est"],
];
