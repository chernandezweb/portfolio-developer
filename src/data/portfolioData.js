export const impactMetrics = [
    {
        id: "years",
        value: "8+",
        label_en: "Years in Production",
        label_fr: "Années en production",
        detail_en: "Enterprise & agency delivery",
        detail_fr: "Entreprise & agences numériques"
    },
    {
        id: "learners",
        value: "31K+",
        label_en: "Active Learners",
        label_fr: "Apprenants actifs",
        detail_en: "Bilingual iCité LMS platform",
        detail_fr: "Plateforme bilingue iCité"
    },
    {
        id: "enrollments",
        value: "1.5M+",
        label_en: "Module Enrollments",
        label_fr: "Inscriptions modules",
        detail_en: "1,000+ concurrent users",
        detail_fr: "1 000+ utilisateurs simultanés"
    },
    {
        id: "repos",
        value: "86",
        label_en: "CI/CD Repositories",
        label_fr: "Dépôts CI/CD",
        detail_en: "Azure, Terraform & GitHub Actions",
        detail_fr: "Azure, Terraform & GitHub Actions"
    }
];

export const skillGroups = [
    {
        id: "languages",
        labelKey: "skills-cat-languages",
        items: ["TypeScript", "JavaScript (ES6+)", "SQL", "HTML5 / CSS3 / SASS"]
    },
    {
        id: "frontend",
        labelKey: "skills-cat-frontend",
        items: ["React.js", "Material UI (MUI)", "Ant Design (AntD)", "Angular", "Design Systems", "Web Performance"]
    },
    {
        id: "backend",
        labelKey: "skills-cat-backend",
        items: ["Node.js", "GraphQL (Apollo)", "REST APIs", "Sequelize ORM", "Custom CMS", "SAML SSO / JWT / RBAC"]
    },
    {
        id: "cloud",
        labelKey: "skills-cat-tools",
        items: ["Azure MySQL Flexible Server", "MySQL", "Microsoft Azure", "Terraform", "Docker", "GitHub Actions CI/CD", "Jest / RTL", "Git"]
    }
];

export const careerTimeline = [
    {
        id: "intact",
        role_en: "Full Stack Developer",
        role_fr: "Développeur Full Stack",
        company: "Intact Insurance (Intact Financial Corporation)",
        location: "Montreal, QC",
        period_en: "July 2019 – Present",
        period_fr: "Juillet 2019 – Présent",
        stack: ["React", "TypeScript", "Node.js", "GraphQL", "Sequelize", "Azure MySQL", "Terraform"],
        bullets_en: [
            "Architected and scaled iCité, a bilingual enterprise learning platform and administrative CMS ecosystem (React, Node.js, GraphQL, REST APIs, Sequelize ORM, Azure MySQL, SAML SSO, JWT) serving ~31,000 active learners with 136 published learning paths, ~1.5M module enrollments, and ~125,000 progress records.",
            "Built the iCité Administration Portal & in-house CMS, delivering comprehensive tools for course authoring, SCORM-based training, cohort management, automated certification, assessments, and real-time operational reporting.",
            "Developed Planiflow and internal operational workflow applications (React, Material UI, Node.js APIs, Sequelize, MySQL, SSO integration) centralizing request/task management, milestone tracking, team permissions, and reporting dashboards.",
            "Contributed to cloud infrastructure, security, and automated delivery: Microsoft Azure, Terraform, Azure MySQL Flexible Server, Apache, PM2, Azure Front Door WAF, and shared GitHub Actions CI/CD workflows used across 86 DEV/PROD repositories."
        ],
        bullets_fr: [
            "Architecture et développement d'iCité, écosystème d'apprentissage et d'administration d'entreprise (React, Node.js, GraphQL, API REST, Sequelize, Azure MySQL, SAML SSO, JWT) desservant environ 31 000 apprenants actifs avec 136 parcours publiés, 1,5M d'inscriptions aux modules et 125 000 dossiers de progression.",
            "Développement du Portail d'administration et CMS sur mesure iCité, intégrant la création de cours, formations SCORM, gestion des cohortes, certificats automatisés, évaluations et rapports opérationnels en temps réel.",
            "Conception et maintenance de Planiflow et d'outils de flux opérationnels (React, Material UI, API Node.js, Sequelize, MySQL, SSO) centralisant la gestion des requêtes/tâches, le suivi des jalons, les permissions d'équipe et les tableaux de bord.",
            "Contribution à l'infrastructure infonuagique, à la sécurité et à la livraison continue : Microsoft Azure, Terraform, Azure MySQL, Apache, PM2, Azure Front Door & WAF et pipelines CI/CD partagés (GitHub Actions) sur 86 dépôts DEV/PROD."
        ]
    },
    {
        id: "version10",
        role_en: "Full Stack & Mobile Web Developer",
        role_fr: "Développeur Web Full Stack & Mobile",
        company: "Version 10",
        location: "Montreal, QC",
        period_en: "July 2018 – July 2019",
        period_fr: "Juillet 2018 – Juillet 2019",
        stack: ["Angular", "TypeScript", "JavaScript", "REST APIs", "Custom CMS", "C# / Unity"],
        bullets_en: [
            "Built and launched the cross-platform web and mobile application Léger Opinion (LÉO) across Web, iOS, and Android using Angular, TypeScript, and REST APIs, serving tens of thousands of active survey panelists across Canada.",
            "Developed high-traffic, CMS-driven web applications and digital platforms for major national media and enterprise clients including Radio-Canada, Télé-Québec, ICI Explora, ICI ARTV, and Léger Marketing (Indice du bonheur).",
            "Built real-time interactive digital applications for the Granby Zoo and LÜ / Radio-Canada using C# and modern component architectures."
        ],
        bullets_fr: [
            "Développement et déploiement de l'application web et mobile multiplateforme Léger Opinion (LÉO) sur Web, iOS et Android avec Angular, TypeScript et API REST, utilisée par des dizaines de milliers de panélistes au Canada.",
            "Réalisation de plateformes web à fort trafic propulsées par un CMS sur mesure pour Radio-Canada, Télé-Québec, ICI Explora, ICI ARTV et Léger Marketing (Indice du bonheur).",
            "Création d'applications interactives en temps réel pour le Zoo de Granby et LÜ / Radio-Canada."
        ]
    },
    {
        id: "mirum",
        role_en: "Front-End Web Developer",
        role_fr: "Développeur Web Front-End",
        company: "Mirum Digital Agency (WPP)",
        location: "Montreal, QC",
        period_en: "March 2017 – August 2017",
        period_fr: "Mars 2017 – Août 2017",
        stack: ["JavaScript", "HTML5", "CSS3 / SASS", "PHP"],
        bullets_en: [
            "Developed responsive front-end web interfaces and reusable UI components using JavaScript, HTML, CSS, and PHP for enterprise clients including TD Canada Trust, Adidas, Dairy Farmers of Canada, and UGO."
        ],
        bullets_fr: [
            "Développement d'interfaces web réactives et de composants UI réutilisables avec JavaScript, HTML, CSS et PHP pour TD Canada Trust, Adidas, Producteurs laitiers du Canada et UGO."
        ]
    }
];

export const projects = [
    {
        id: "icite-lms",
        featured: true,
        title: "iCité — Enterprise Learning & Education Platform",
        title_fr: "iCité — Plateforme d'apprentissage d'entreprise",
        company: "Intact Insurance",
        year: "2019 – Present",
        category: "fullstack",
        impact_en: "31,000+ Active Learners • 1.5M+ Enrollments • 1,000+ Concurrent Users",
        impact_fr: "31 000+ apprenants actifs • 1,5M+ inscriptions • 1 000+ utilisateurs simultanés",
        images: [
            require('../media/icite-accueil.jpg'),
            require('../media/icite-parcours.jpg'),
            require('../media/icite-formation-detail.jpg'),
            require('../media/icite-certificates.jpg'),
            require('../media/icite-info.jpg'),
            require('../media/icite-login.jpg')
        ],
        desc_fr: "Écosystème bilingue (français/anglais) d'apprentissage en ligne pour les employés, courtiers et apprenants du réseau d'Intact. Conçue pour supporter plus de 1 000 apprenants simultanés avec 136 parcours publiés et 125 000 dossiers de progression, bâtie sur React, Node.js, GraphQL/REST, Sequelize, Azure MySQL Flexible Server, SAML SSO et JWT.",
        desc_en: "Bilingual (French/English) enterprise learning platform ecosystem for Intact employees, insurance brokers, and learners. Built for 1,000+ concurrent learners across 136 published learning paths and ~125,000 progress records, powered by React, Node.js, GraphQL & REST APIs, Sequelize ORM, Azure MySQL Flexible Server, SAML SSO, and JWT access.",
        highlights_en: [
            "End-to-end architecture of React SPA + Apollo GraphQL / REST API layer backed by Azure MySQL",
            "Enterprise SAML SSO & JWT authentication with bilingual (EN/FR) dynamic content delivery",
            "Automated progress tracking, assessments, and dynamic PDF certificate generation"
        ],
        highlights_fr: [
            "Architecture complète SPA React + couche API GraphQL Apollo / REST sur Azure MySQL",
            "Authentification SAML SSO et JWT avec gestion dynamique bilingue (FR/EN)",
            "Suivi de progression automatisé, évaluations et génération dynamique de certificats PDF"
        ],
        accessType: "sso",
        tech: ["React.js", "TypeScript", "Node.js", "GraphQL", "Sequelize", "Azure MySQL", "SAML SSO"]
    },
    {
        id: "icite-admin",
        featured: true,
        title: "iCité — Administration Portal & Custom CMS",
        title_fr: "iCité — Portail d'administration & CMS sur mesure",
        company: "Intact Insurance",
        year: "2019 – Present",
        category: "fullstack",
        impact_en: "136 Published Learning Paths • Full RBAC & Real-Time Reporting",
        impact_fr: "136 parcours publiés • RBAC complet & rapports temps réel",
        images: [
            require('../media/admin-icite-accueil.jpg'),
            require('../media/admin-icite-cms.jpg'),
            require('../media/admin-icite-parcours.jpg'),
            require('../media/admin-icite-rapports.jpg'),
            require('../media/admin-icite-sondages.jpg'),
            require('../media/admin-icite.jpg')
        ],
        desc_fr: "Portail d'administration complet et CMS sur mesure de l'écosystème iCité. Outils dédiés aux formateurs et gestionnaires : création et publication de parcours, modules SCORM, cohortes, classes virtuelles, sondages, certificats automatisés, permissions d'accès RBAC et rapports d'analyse opérationnels en temps réel.",
        desc_en: "Comprehensive administration portal and custom-built Content Management System (CMS) for the iCité ecosystem. Provides instructor and admin tools for authoring learning paths, SCORM-based training, cohort management, virtual classrooms, automated certification, surveys, role-based access control (RBAC), and real-time operational reporting.",
        highlights_en: [
            "Custom visual CMS builder for bilingual course authoring, SCORM modules, and surveys",
            "Granular role-based access control (RBAC) for instructors, managers, and coordinators",
            "Live operational analytics and exportable cohort completion reports"
        ],
        highlights_fr: [
            "CMS visuel sur mesure pour la création de cours bilingues, modules SCORM et sondages",
            "Contrôle d'accès granulaire basé sur les rôles (RBAC) pour formateurs et gestionnaires",
            "Analytique opérationnelle en direct et rapports de complétion exportables"
        ],
        accessType: "sso",
        tech: ["React.js", "TypeScript", "Node.js", "GraphQL", "Custom CMS", "RBAC", "Reporting"]
    },
    {
        id: "intact-underwriter-tools",
        featured: true,
        title: "Planiflow & Internal Workflow Operations Suite",
        title_fr: "Planiflow & Suite de gestion des flux opérationnels",
        company: "Intact Insurance",
        year: "2020 – Present",
        category: "fullstack",
        impact_en: "Centralized Request Tracking • 86 CI/CD Repositories • Azure Cloud",
        impact_fr: "Suivi centralisé des requêtes • 86 dépôts CI/CD • Cloud Azure",
        images: [
            require('../media/outils-intact-accueil.jpg')
        ],
        desc_fr: "Suite d'outils opérationnels et portail de gestion de flux métiers incluant Planiflow (gestion des requêtes, projets, tâches, jalons, permissions d'équipe, suivi du temps et rapports). Développé avec React, Material UI, API Node.js, Sequelize, MySQL et intégration SSO, appuyé par des pipelines CI/CD automatisés (GitHub Actions, Azure).",
        desc_en: "Internal operational systems and workflow management suite including Planiflow (project and workflow management for requests, tasks, milestones, team permissions, time tracking, and operational reporting). Developed with React, Material UI, Node.js APIs, Sequelize, MySQL, and SSO integration, backed by automated CI/CD release practices (GitHub Actions, Microsoft Azure).",
        highlights_en: [
            "Unified request intake, milestone tracking, team permissions, and time-tracking dashboards",
            "Component library built with React & Material UI for rapid internal tooling delivery",
            "Automated DEV/PROD deployments with GitHub Actions, Terraform, and Azure Front Door"
        ],
        highlights_fr: [
            "Gestion unifiée des demandes, jalons, permissions d'équipe et tableaux de suivi du temps",
            "Bibliothèque de composants React & Material UI pour accélérer la livraison d'outils internes",
            "Déploiements automatisés DEV/PROD avec GitHub Actions, Terraform et Azure Front Door"
        ],
        accessType: "sso",
        tech: ["React.js", "Material UI", "Node.js", "Sequelize", "MySQL", "Azure", "GitHub Actions"]
    },
    {
        id: "hookpulse",
        featured: true,
        title: "HookPulse — Webhook Inspector, HMAC Verifier & Replay Console",
        title_fr: "HookPulse — Inspecteur de Webhooks, vérificateur HMAC & console de rejeu",
        company: "Open-Source Full-Stack Project",
        year: "2026",
        category: "fullstack",
        impact_en: "HMAC-SHA256 Verification • Atomic Idempotency • SSRF-Safe Replay • Vitest Suite",
        impact_fr: "Vérification HMAC-SHA256 • Idempotence atomique • Rejeu anti-SSRF • Suite Vitest",
        images: [
            require('../media/hookpulse.png')
        ],
        desc_en: "Full-stack developer tool for inspecting, verifying, and replaying incoming webhooks in real time. Built with React 19, TypeScript, Vite, Netlify Functions, and strongly-consistent Netlify Blobs storage (with a pluggable store adapter and reference PostgreSQL schema). Features constant-time HMAC-SHA256 signature verification, atomic Idempotency-Key deduplication, SSRF-protected replay with latency tracking, and a 1-click simulator.",
        desc_fr: "Outil développeur full-stack pour inspecter, vérifier et rejouer des webhooks entrants en temps réel. Développé avec React 19, TypeScript, Vite, Netlify Functions et stockage persistant Netlify Blobs à cohérence forte (avec adaptateur modulaire et schéma PostgreSQL de référence). Inclut la vérification HMAC-SHA256 à temps constant, la déduplication atomique par clé d'idempotence, le rejeu protégé contre le SSRF avec suivi de latence et un simulateur en un clic.",
        highlights_en: [
            "Constant-time HMAC-SHA256 signature verification (crypto.timingSafeEqual) with 5-minute replay window",
            "Atomic Idempotency-Key deduplication, per-endpoint rate limiting, and SSRF protection blocking private/metadata IPs",
            "Modular domain architecture backed by a passing Vitest unit & integration test suite and 1-click event simulator"
        ],
        highlights_fr: [
            "Vérification de signature HMAC-SHA256 à temps constant (crypto.timingSafeEqual) avec fenêtre anti-rejeu de 5 minutes",
            "Déduplication atomique par clé d'idempotence, limitation de débit et protection SSRF bloquant les IP privées et métadonnées",
            "Architecture de domaine modulaire appuyée par une suite de tests Vitest et un simulateur d'événements en un clic"
        ],
        url: "https://hookpulse.netlify.app",
        githubUrl: "https://github.com/chernandezweb/hookpulse",
        tech: ["React 19", "TypeScript", "Node.js", "Netlify Functions", "Netlify Blobs", "PostgreSQL", "Vitest"]
    },
    {
        id: "triageflow",
        featured: true,
        title: "TriageFlow — Applied AI Incident & Support Triage Console",
        title_fr: "TriageFlow — Console IA de triage d'incidents et de support",
        company: "Open-Source Full-Stack Project",
        year: "2026",
        category: "fullstack",
        impact_en: "SSE Streaming AI • Schema Validation & Fallback • RBAC • HookPulse Bridge",
        impact_fr: "IA en streaming SSE • Validation de schéma & repli • RBAC • Pont HookPulse",
        images: [
            require('../media/triageflow.png')
        ],
        desc_en: "Applied AI support and incident operations console built with React 19, TypeScript, Vite, Netlify Functions, Server-Sent Events (SSE) streaming, and Netlify Blobs. Streams structured severity classification (P0–P3), root-cause hypotheses, recommended next actions, and editable customer replies with strict JSON validation, deterministic fallback, live Admin/Agent/Viewer RBAC enforcement, an immutable audit trail, and SSRF-protected webhook dispatch to HookPulse.",
        desc_fr: "Console opérationnelle IA de triage d'incidents et de support développée avec React 19, TypeScript, Vite, Netlify Functions, streaming Server-Sent Events (SSE) et Netlify Blobs. Diffuse en direct la classification de sévérité (P0–P3), l'hypothèse de cause racine, les actions recommandées et les réponses clients modifiables avec validation JSON stricte, repli déterministe, contrôle d'accès RBAC (Admin/Agent/Viewer), journal d'audit et envoi webhook protégé contre le SSRF vers HookPulse.",
        highlights_en: [
            "Real-time SSE streaming AI triage (Gemini SDK) with strict JSON schema validation and automatic deterministic fallback",
            "End-to-end Role-Based Access Control (Admin / Agent / Viewer) enforced in both UI and backend APIs (403 Forbidden)",
            "Human-in-the-loop reply approval, persistent audit log, SSRF-safe HookPulse dispatch, and 12/12 passing Vitest tests"
        ],
        highlights_fr: [
            "Triage IA en streaming SSE (SDK Gemini) avec validation stricte du schéma JSON et repli déterministe automatique",
            "Contrôle d'accès par rôles (Admin / Agent / Viewer) appliqué côté interface et API serveur (403 Forbidden)",
            "Validation humaine des réponses, journal d'audit persistant, envoi anti-SSRF vers HookPulse et 12/12 tests Vitest"
        ],
        url: "https://triageflow-console.netlify.app",
        githubUrl: "https://github.com/chernandezweb/triageflow",
        tech: ["React 19", "TypeScript", "Node.js", "Gemini AI", "SSE Streaming", "RBAC", "Vitest"]
    },
    {
        id: "leger-opinion",
        featured: false,
        title: "Léger Opinion (LÉO) — Cross-Platform Web & Mobile App",
        title_fr: "Léger Opinion (LÉO) — Application Web & Mobile multiplateforme",
        company: "Version 10 • Léger Marketing",
        year: "2018 – 2019",
        category: "interactive",
        impact_en: "Web, iOS & Android • Tens of Thousands of Canadian Panelists",
        impact_fr: "Web, iOS & Android • Dizaines de milliers de panélistes au Canada",
        images: [
            require('../media/legeropinion.jpg')
        ],
        desc_fr: "Plateforme comprenant un portail web ainsi qu'une application mobile multiplateforme (Web, iOS et Android) permettant à des dizaines de milliers de panélistes à travers le Canada de répondre aux sondages Léger et de gérer leurs récompenses.",
        desc_en: "Cross-platform web portal and mobile application (Web, iOS, and Android) serving tens of thousands of active panelists across Canada to complete Léger surveys, track points, and redeem rewards.",
        highlights_en: [
            "Shared Angular & TypeScript codebase shipped across Web, iOS, and Android",
            "Real-time survey feeds, point balances, and reward redemption workflows"
        ],
        highlights_fr: [
            "Base de code partagée Angular & TypeScript déployée sur Web, iOS et Android",
            "Flux de sondages en temps réel, solde de points et échange de récompenses"
        ],
        url: "https://www.legeropinion.com/",
        tech: ["Angular", "TypeScript", "REST APIs", "Cross-Platform Mobile"]
    },
    {
        id: "indice-bonheur-leger",
        featured: false,
        title: "Indice du bonheur Léger — Interactive Analytics Platform",
        title_fr: "Indice du bonheur Léger — Plateforme analytique interactive",
        company: "Version 10 • Léger Marketing",
        year: "2018 – 2019",
        category: "web",
        impact_en: "High-Traffic National Public Assessment & Visualization Tool",
        impact_fr: "Outil public national à fort trafic d'évaluation et visualisation",
        images: [
            require('../media/ibl.jpg')
        ],
        desc_fr: "Plateforme web interactive à fort trafic permettant aux utilisateurs de répondre à trois questionnaires spécialisés pour calculer, visualiser et suivre leur indice de bonheur personnel, leur indice d'humeur et leur indice de bonheur au travail.",
        desc_en: "High-traffic interactive web platform where users complete three specialized assessment questionnaires to calculate, visualize, and track their personal happiness index, mood index, and workplace happiness index.",
        highlights_en: [
            "Interactive multi-step questionnaires with instant comparative scoring visualizations",
            "Backed by a custom CMS for editorial research articles and benchmark datasets"
        ],
        highlights_fr: [
            "Questionnaires interactifs multi-étapes avec visualisations comparatives instantanées",
            "Propulsée par un CMS sur mesure pour les contenus éditoriaux et données de référence"
        ],
        url: "https://indicedebonheur.com/",
        tech: ["JavaScript", "Custom CMS", "HTML5 / CSS3"]
    },
    {
        id: "radio-canada-media-platforms",
        featured: false,
        title: "ICI Explora & ICI ARTV — National Media Web Portals",
        title_fr: "ICI Explora & ICI ARTV — Portails web médias nationaux",
        company: "Version 10 • Radio-Canada",
        year: "2018 – 2019",
        category: "web",
        impact_en: "National Broadcast Portals • High-Traffic Responsive Redesign",
        impact_fr: "Portails de diffusion nationaux • Refonte réactive à fort trafic",
        images: [
            require('../media/explora.jpg'),
            require('../media/artv.jpg')
        ],
        desc_fr: "Architecture front-end et refonte complète des portails web officiels des chaînes télévisées spécialisées ICI Explora et ICI ARTV de Radio-Canada, propulsés par un gestionnaire de contenu (CMS) sur mesure à fort trafic.",
        desc_en: "Front-end architecture and full redesign of the official high-traffic web portals for Radio-Canada's specialty television networks ICI Explora and ICI ARTV, powered by a custom content management system.",
        highlights_en: [
            "Modular front-end architecture supporting dynamic broadcast schedules and editorial pages",
            "Optimized page load speed and responsive layouts across desktop, tablet, and mobile"
        ],
        highlights_fr: [
            "Architecture front-end modulaire pour grilles horaires dynamiques et pages éditoriales",
            "Optimisation des temps de chargement et mise en page réactive sur tous les écrans"
        ],
        url: "https://ici.exploratv.ca/",
        tech: ["JavaScript", "Custom CMS", "HTML5 / CSS3", "Responsive UI"]
    },
    {
        id: "tournee-zone-jeunesse-lu",
        featured: false,
        title: "La tournée Zone Jeunesse (LÜ) & Interactive Experiences",
        title_fr: "La tournée Zone Jeunesse (LÜ) & Expériences interactives",
        company: "Version 10 • Radio-Canada & Zoo de Granby",
        year: "2018 – 2019",
        category: "interactive",
        impact_en: "Real-Time Spatial Projection Games & Interactive Museum Kiosks",
        impact_fr: "Jeux à projection spatiale temps réel & bornes éducatives",
        images: [
            require('../media/zone-jeunnesse.jpg'),
            require('../media/zoo-granby-lions.jpg')
        ],
        desc_fr: "Développement d'applications interactives en temps réel avec Unity et C#, incluant des jeux projetés sur les murs de gymnases avec détection spatiale (LÜ / Radio-Canada) ainsi que des bornes éducatives interactives pour le pavillon des lions au Zoo de Granby.",
        desc_en: "Developed real-time interactive applications built with Unity and C#, including spatial-detection gymnasium projection games (LÜ / Radio-Canada) and interactive educational kiosk systems for the Granby Zoo.",
        highlights_en: [
            "Real-time motion & spatial-hit detection games projected on full gymnasium walls",
            "Touch-interactive educational kiosk applications built for high daily visitor volume"
        ],
        highlights_fr: [
            "Jeux temps réel avec détection de mouvement projetés sur murs complets de gymnases",
            "Bornes éducatives tactiles conçues pour un fort achalandage quotidien de visiteurs"
        ],
        tech: ["C#", "Unity Engine", "Real-Time Interactive Systems"]
    },
    {
        id: "scorm-maker",
        featured: false,
        title: "SCORM Maker — Code-First E-Learning Framework (R&D)",
        title_fr: "SCORM Maker — Framework e-learning orienté code (R&D)",
        company: "Open-Source R&D",
        year: "2026",
        category: "lab",
        impact_en: "~100 KB SCORM 2004 Zip Payload (vs 30–80 MB Legacy Tools) • 100% Git-Diffable",
        impact_fr: "Paquet SCORM 2004 ~100 Ko (vs 30–80 Mo) • 100 % versionnable dans Git",
        images: [
            require('../media/scorm-maker.png')
        ],
        desc_en: "An open-source, code-first alternative to Articulate Storyline 360 built with React 19, TypeScript, Vite, and Tailwind CSS v4. Replaces proprietary binary course files with modular .tsx/.json components, AI-assisted authoring workflows, and a Node.js CLI packager that outputs compliant SCORM 2004 4th Edition LMS zip packages.",
        desc_fr: "Alternative open-source orientée code à Articulate Storyline 360, bâtie avec React 19, TypeScript, Vite et Tailwind CSS v4. Remplace les fichiers binaires propriétaires par des composants modulaires .tsx/.json, un flux de création assisté par IA et un outil CLI Node.js générant des paquets LMS SCORM 2004 4e édition.",
        highlights_en: [
            "100% text-based React + TypeScript course authoring with instant Git diffs and code reviews",
            "Custom Node.js CLI packager generating imsmanifest.xml and ~100 KB SCORM 2004 zip bundles",
            "Built directly from real enterprise LMS/SCORM production insights"
        ],
        highlights_fr: [
            "Création de formations 100 % texte en React + TypeScript avec suivi Git et revues de code",
            "CLI Node.js générant imsmanifest.xml et des paquets SCORM 2004 ultra-légers (~100 Ko)",
            "Né directement de mon expérience en production sur les plateformes LMS/SCORM"
        ],
        githubUrl: "https://github.com/chernandezweb/scorm-maker",
        tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "SCORM 2004"]
    },
    {
        id: "cyber-spore-207",
        featured: false,
        title: "CYBER-SPORE 207 — 2.5D Action Roguelike Arena Shooter",
        title_fr: "CYBER-SPORE 207 — Jeu d'action roguelike 2.5D",
        company: "Personal Project",
        year: "2026",
        category: "lab",
        impact_en: "60 FPS Canvas Engine • 7-Weapon Arsenal • Web & Tauri Desktop Build",
        impact_fr: "Moteur Canvas 60 FPS • Arsenal de 7 armes • Web & Desktop Tauri",
        images: [
            require('../media/cyber-spore-207.png')
        ],
        desc_en: "Fast-paced 2.5D top-down roguelike arena shooter combining Boxhead-style wave combat with Risk of Rain 2 escalating difficulty and stacking relics. Built from scratch in TypeScript and Vite with custom 2D/2.5D rendering, 360° mouse aiming, multiple survivor classes, and Tauri desktop packaging.",
        desc_fr: "Jeu de tir d'arène roguelike 2.5D combinant combats par vagues et difficulté progressive avec reliques cumulables. Développé en TypeScript et Vite avec moteur de rendu personnalisé, visée 360° à la souris, classes de personnages jouables et empaquetage desktop Tauri.",
        highlights_en: [
            "Custom TypeScript game loop, collision detection, particle effects, and AI wave director",
            "3 playable survivor classes, 7 unlockable weapons, relic synergy system, and tactical barricades",
            "Playable live in the browser via GitHub Pages or as a native desktop app with Tauri"
        ],
        highlights_fr: [
            "Boucle de jeu TypeScript sur mesure, détection de collisions, effets visuels et gestion des vagues",
            "3 personnages jouables, 7 armes, système de synergies de reliques et barricades tactiques",
            "Jouable directement dans le navigateur sur GitHub Pages ou en application native Tauri"
        ],
        url: "https://chernandezweb.github.io/cyber-spore-207/",
        isPlayable: true,
        githubUrl: "https://github.com/chernandezweb/cyber-spore-207",
        tech: ["TypeScript", "HTML5 Canvas", "Vite", "Tauri", "Game Loop Architecture"]
    },
    {
        id: "voxel-spore",
        featured: false,
        title: "VOXEL-SPORE — First-Person 3D Voxel Sandbox",
        title_fr: "VOXEL-SPORE — Bac à sable voxel 3D à la première personne",
        company: "Personal Project",
        year: "2026",
        category: "lab",
        impact_en: "Zero-Dependency TypeScript • First-Person 3D Voxel Engine • Procedural Biomes & Cities",
        impact_fr: "TypeScript sans dépendance • Moteur voxel 3D • Biomes & villes procédurales",
        images: [
            require('../media/voxel-spore.png')
        ],
        desc_en: "First-person 3D voxel sandbox built in pure TypeScript and Vite with zero runtime dependencies. Explore procedural crystal biomes or spawn directly into generated 3D voxel cities (Montreal, Old Montreal, New York, Paris, Tokyo) with Survival & Creative modes, crafting, chunked world streaming, and desktop + mobile touch controls.",
        desc_fr: "Bac à sable voxel 3D à la première personne développé en TypeScript pur et Vite sans aucune dépendance externe. Explorez des biomes procéduraux ou des villes voxel 3D générées (Montréal, Vieux-Montréal, New York, Paris, Tokyo) avec modes Survie et Créatif, artisanat, chargement par chunks et contrôles bureau + tactile mobile.",
        highlights_en: [
            "Zero runtime dependencies — custom TypeScript 3D voxel renderer with chunked world streaming",
            "Playable Survival & Creative modes with mining, block placement, crafting, and localStorage auto-save",
            "Explorable generated 3D voxel cities (Montreal, Old Montreal, New York, Paris, Tokyo) on desktop & mobile"
        ],
        highlights_fr: [
            "Zéro dépendance runtime — moteur voxel 3D personnalisé en TypeScript avec chargement par chunks",
            "Modes Survie et Créatif complets avec minage, construction, artisanat et sauvegarde automatique locale",
            "Villes voxel 3D générées explorables (Montréal, Vieux-Montréal, New York, Paris, Tokyo) sur bureau et mobile"
        ],
        url: "https://chernandezweb.github.io/voxel-spore/",
        isPlayable: true,
        githubUrl: "https://github.com/chernandezweb/voxel-spore",
        tech: ["TypeScript", "3D Voxel Engine", "Chunk Streaming", "Vite", "Mobile-First UI"]
    },
    {
        id: "astrubian-tales",
        featured: false,
        title: "Astrubian Tales — Browser Idle RPG",
        title_fr: "Astrubian Tales — Idle RPG sur navigateur",
        company: "Personal Project",
        year: "2026",
        category: "lab",
        impact_en: "React 19 + TypeScript • Temporis Seasonal Realms • Offline-First Local Save",
        impact_fr: "React 19 + TypeScript • Serveurs saisonniers Temporis • Sauvegarde locale instantanée",
        images: [
            require('../media/astrubian-tales.png')
        ],
        desc_en: "Feature-rich browser-based Idle RPG inspired by Dofus, built with React 19, TypeScript, and Vite. Includes class selection, automated dungeon & world boss progression, Temporis seasonal realms with turbo multipliers, crafting & gathering professions, mounts, equipment loadouts, and instant localStorage persistence.",
        desc_fr: "Idle RPG riche en fonctionnalités inspiré de Dofus, développé avec React 19, TypeScript et Vite. Intègre le choix de classes, la progression automatisée en donjons et boss mondiaux, des serveurs saisonniers Temporis à multiplicateurs turbo, métiers d'artisanat, montures, équipements et sauvegarde locale instantanée.",
        highlights_en: [
            "Multi-realm architecture supporting Classic eternal servers and Temporis seasonal turbo realms",
            "Complex RPG state engine managing combat loops, loot tables, equipment loadouts, crafting, mounts, and prestige",
            "Zero-friction instant browser play backed by persistent localStorage save architecture"
        ],
        highlights_fr: [
            "Architecture multi-serveurs gérant les royaumes Classiques et saisonniers Temporis",
            "Moteur d'état RPG complet : boucles de combat, butins, équipements, artisanat, montures et prestige",
            "Jeu instantané sur navigateur avec persistance locale (localStorage) sans inscription"
        ],
        url: "https://chernandezweb.github.io/Astrubian-Tales/",
        isPlayable: true,
        githubUrl: "https://github.com/chernandezweb/Astrubian-Tales",
        tech: ["React 19", "TypeScript", "Vite", "State Architecture", "LocalStorage"]
    },
    {
        id: "mega-bat-rush",
        featured: false,
        title: "Mega Bat Rush — 3D Infinite Progression Baseball Game",
        title_fr: "Mega Bat Rush — Jeu de baseball 3D à progression infinie",
        company: "Personal Project",
        year: "2026",
        category: "lab",
        impact_en: "Three.js WebGL 3D • Serverless Global Leaderboard (Netlify Functions & Blobs)",
        impact_fr: "Three.js WebGL 3D • Classement mondial serverless (Netlify Functions & Blobs)",
        images: [
            require('../media/mega-bat-rush.jpg')
        ],
        desc_en: "3D infinite-progression arcade baseball game built with TypeScript, Three.js, and Vite. Features physics-driven swing timing, power upgrades, dynamic stadium visuals, and a serverless global leaderboard powered by Netlify Functions and Netlify Blobs.",
        desc_fr: "Jeu d'arcade de baseball 3D à progression infinie développé avec TypeScript, Three.js et Vite. Intègre la physique de frappe, un système d'améliorations progressives et un classement mondial serverless propulsé par Netlify Functions et Netlify Blobs.",
        highlights_en: [
            "Real-time 3D WebGL scene, lighting, camera tracking, and ball physics built with Three.js",
            "Persistent global leaderboard backend using Netlify Functions & Netlify Blobs storage",
            "Responsive touch & desktop controls optimized for instant browser play"
        ],
        highlights_fr: [
            "Scène 3D WebGL temps réel, éclairage, suivi de caméra et physique de balle avec Three.js",
            "Classement mondial persistant via Netlify Functions et stockage Netlify Blobs",
            "Contrôles réactifs tactiles et bureau optimisés pour le jeu instantané sur navigateur"
        ],
        url: "https://chernandezweb.github.io/mega-bat-rush/",
        isPlayable: true,
        githubUrl: "https://github.com/chernandezweb/mega-bat-rush",
        tech: ["TypeScript", "Three.js", "WebGL", "Vite", "Netlify Functions"]
    },
    {
        id: "poke-catch-rush",
        featured: false,
        title: "PokéCatch Rush — 3D Creature-Catching Arcade Game",
        title_fr: "PokéCatch Rush — Jeu d'arcade 3D de capture de créatures",
        company: "Personal Project",
        year: "2026",
        category: "lab",
        impact_en: "Mobile-First 3D WebGL Arcade • Upgrade Economy & Collection Dex",
        impact_fr: "Arcade 3D WebGL orienté mobile • Économie d'améliorations & Dex",
        images: [
            require('../media/poke-catch-rush.png')
        ],
        desc_en: "A small side project built for my 4-year-old nephew Nathaniel: a fast-paced, mobile-first 3D creature-catching arcade game powered by TypeScript, Three.js, and Vite. Includes multiple worlds, shiny spawn mechanics, egg hatching progression, an upgrades shop, and an interactive collection Dex.",
        desc_fr: "Petit projet personnel créé pour mon neveu Nathaniel de 4 ans : un jeu d'arcade 3D rapide orienté mobile développé avec TypeScript, Three.js et Vite. Comprend plusieurs mondes, apparitions rares (shiny), éclosion d'œufs, boutique d'améliorations et encyclopédie interactive.",
        highlights_en: [
            "Procedural 3D Three.js characters, animations, and responsive mobile-first HUD",
            "Persistent progression loop with upgrade economy, shiny odds, and collection tracking",
            "Zero-install instant play directly in mobile and desktop browsers"
        ],
        highlights_fr: [
            "Personnages 3D procéduraux Three.js, animations et interface mobile-first réactive",
            "Boucle de progression persistante avec boutique, taux shiny et suivi de collection",
            "Jouable instantanément sans installation sur mobile et ordinateur"
        ],
        url: "https://chernandezweb.github.io/poke-catch-rush/",
        isPlayable: true,
        githubUrl: "https://github.com/chernandezweb/poke-catch-rush",
        tech: ["TypeScript", "Three.js", "WebGL", "Vite", "Mobile-First UI"]
    }
];
