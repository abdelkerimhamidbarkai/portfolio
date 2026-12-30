import type { Lang } from "./routes";

const fr = {
  langName: "Français",
  otherLangName: "English",
  htmlLang: "fr",
  nav: {
    home: "Accueil",
    about: "À propos",
    projects: "Projets",
    services: "Services",
    skills: "Compétences",
    experience: "Parcours",
    blog: "Blog",
    contact: "Contact",
    cv: "CV",
    menu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  common: {
    skip: "Aller au contenu principal",
    available: "Disponible pour des missions et des stages",
    viewProject: "Voir le projet",
    allProjects: "Tous les projets",
    readArticle: "Lire l’article",
    allArticles: "Tous les articles",
    learnMore: "En savoir plus",
    downloadCv: "Télécharger le CV",
    viewCv: "Consulter mon CV",
    contactMe: "Me contacter",
    backToProjects: "Retour aux projets",
    backToBlog: "Retour au blog",
    backHome: "Retour à l’accueil",
    sourceCode: "Code source",
    repoPrivate: "Dépôt non publié — disponible sur demande",
    githubProfile: "Voir mon profil GitHub",
    minRead: "min de lecture",
    switchToLight: "Passer en mode clair",
    switchToDark: "Passer en mode sombre",
    switchLang: "Switch to English",
    scroll: "Défiler",
    inProgress: "En cours d’apprentissage",
    allSkills: "Voir toutes mes compétences",
    allServices: "Voir tous les services",
    allExperience: "Voir tout le parcours",
    seeAbout: "En savoir plus sur moi",
    nextProject: "Projet suivant",
    previousProject: "Projet précédent",
    nextArticle: "Article suivant",
    previousArticle: "Article précédent",
    publishedOn: "Publié le",
    role: "Rôle",
    year: "Année",
    tools: "Technos & outils",
    highlights: "Points clés",
    gallery: "Aperçu",
    sampleNotice: "",
  },
  hero: {
    greeting: "Bonjour, je suis",
    roles: [
      "Étudiant en informatique",
      "Développeur web",
      "Passionné de cybersécurité",
      "Programmeur C / C++",
    ],
    tagline:
      "Je conçois des applications web et des projets bas niveau, avec une attention particulière portée à la sécurité.",
    photoAlt: "Abdelkerim Hamid Barkai, en tenue traditionnelle blanche, travaillant sur son ordinateur portable.",
    location: "FR / EN · Ouvert aux opportunités",
    ctaProjects: "Découvrir mes projets",
    ctaContact: "Me contacter",
  },
  sections: {
    about: {
      eyebrow: "À propos",
      title: "Curieux du web, passionné de sécurité",
      description:
        "Étudiant en informatique, je construis des applications autant que je cherche à comprendre comment les sécuriser.",
    },
    featured: {
      eyebrow: "Projets",
      title: "Projets à la une",
      description:
        "Trois réalisations qui résument mon goût pour le bas niveau, la conception orientée objet et l’analyse de données.",
    },
    services: {
      eyebrow: "Services",
      title: "Ce que je peux faire pour vous",
      description:
        "Des sites web soignés aux outils en C/C++, en passant par l’analyse de trafic réseau.",
    },
    skills: {
      eyebrow: "Compétences",
      title: "Mes domaines de prédilection",
      description:
        "Développement web, programmation système et sécurité des réseaux : des compétences complémentaires, cultivées par la pratique.",
    },
    experience: {
      eyebrow: "Parcours",
      title: "Formation & projets",
      description:
        "Un parcours centré sur la pratique, où chaque projet est l’occasion d’apprendre un peu plus.",
    },
    blog: {
      eyebrow: "Blog",
      title: "Derniers articles",
      description:
        "Notes techniques et retours d’expérience sur la programmation, les réseaux et la sécurité.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Discutons de votre projet",
      description:
        "Une question, une mission, une opportunité ? Remplissez le formulaire ou écrivez-moi directement par e-mail.",
    },
  },
  about: {
    p1: "Je m’appelle Abdelkerim Hamid Barkai. Étudiant en informatique, je me passionne autant pour le développement web que pour la cybersécurité — deux façons complémentaires de créer des produits utiles et fiables.",
    p2: "Mon parcours m’a amené à explorer des terrains variés : jeu vidéo 3D en C avec SDL2, programmation orientée objet en C++ autour d’un simulateur d’ascenseur, analyse de trafic routier pour classifier la circulation. Chaque projet est une occasion d’aller plus loin dans la compréhension des systèmes.",
    p3: "Passionné par la cybersécurité, j’analyse le trafic réseau avec Wireshark et je m’intéresse à la manière dont les applications communiquent, résistent et évoluent. Je travaille au quotidien sur Linux, avec VS Code et Git, et je reste curieux de tout ce qui touche au bas niveau.",
    p4: "Aujourd’hui, je recherche des missions, un emploi ou des collaborations où mettre cette curiosité technique au service de projets ambitieux.",
    factsTitle: "En bref",
    facts: [
      { label: "Projets réalisés", value: "3" },
      { label: "Langues", value: "FR / EN" },
      { label: "Langages", value: "C · C++ · JS" },
      { label: "Outils", value: "Linux · Git" },
    ],
    valuesTitle: "Ce qui m’anime",
  },
  contact: {
    formTitle: "Envoyer un message",
    name: "Nom",
    namePlaceholder: "Votre nom",
    email: "E-mail",
    emailPlaceholder: "vous@exemple.com",
    subject: "Sujet",
    subjectPlaceholder: "Mission, stage, collaboration…",
    message: "Message",
    messagePlaceholder: "Décrivez votre projet ou votre demande…",
    send: "Envoyer le message",
    sending: "Envoi en cours…",
    success: "Merci ! Votre message a bien été envoyé. Je vous répondrai dès que possible.",
    error: "Une erreur est survenue. Réessayez ou écrivez-moi directement par e-mail.",
    invalid: "Merci de remplir tous les champs correctement.",
    configMissing:
      "Formulaire non configuré : la clé Web3Forms est manquante (voir .env.example). En attendant, écrivez-moi directement par e-mail.",
    directTitle: "Coordonnées",
    directText:
      "Vous préférez écrire directement ? Je lis mes messages avec attention et je réponds rapidement.",
    emailLabel: "E-mail",
    socialLabel: "Réseaux",
    availabilityLabel: "Disponibilité",
    availabilityText: "Ouvert aux missions, stages et collaborations — à distance ou sur place.",
    privacy:
      "Vos informations servent uniquement à vous répondre et ne sont jamais revendues.",
    honeypot: "Laissez ce champ vide",
  },
  footer: {
    tagline:
      "Étudiant en informatique, développeur web et passionné de cybersécurité. Toujours curieux d’apprendre.",
    navTitle: "Navigation",
    socialTitle: "Réseaux",
    contactTitle: "Contact",
    builtWith: "Conçu avec Astro, animations Remotion & HyperFrames.",
    rights: "Tous droits réservés.",
    backToTop: "Retour en haut",
  },
  pages: {
    about: {
      eyebrow: "À propos",
      title: "Apprendre, construire, sécuriser",
      description:
        "Étudiant en informatique et développeur web, je transforme ma curiosité technique en projets concrets.",
    },
    services: {
      eyebrow: "Services",
      title: "Des services simples, du code propre",
      description:
        "Voici ce que je peux réaliser pour vous aujourd’hui. Chaque mission commence par une discussion pour bien cerner votre besoin.",
    },
    servicesProcessTitle: "Comment ça se passe",
    servicesProcess: [
      {
        title: "Échange",
        text: "Nous clarifions votre besoin, vos objectifs et vos contraintes.",
      },
      {
        title: "Proposition",
        text: "Je vous présente une approche claire, les étapes et les outils retenus.",
      },
      {
        title: "Réalisation",
        text: "Développement régulier avec des points d’avancement et des retours.",
      },
      {
        title: "Livraison",
        text: "Remise du projet, explications et accompagnement pour la prise en main.",
      },
    ],
    skills: {
      eyebrow: "Compétences",
      title: "Boîte à outils technique",
      description:
        "Des compétences en développement web, programmation système et analyse réseau — complétées par une veille régulière.",
    },
    skillsLevelsTitle: "Niveaux par technologie",
    skillsLearningTitle: "En cours d’apprentissage",
    experience: {
      eyebrow: "Parcours",
      title: "Formation & expériences",
      description:
        "Un parcours centré sur la pratique : formation en informatique et projets personnels pour approfondir chaque notion.",
    },
    projects: {
      eyebrow: "Projets",
      title: "Mes réalisations",
      description:
        "Trois projets pour explorer le rendu 3D bas niveau, la conception orientée objet et l’analyse de données.",
    },
    blog: {
      eyebrow: "Blog",
      title: "Notes & retours d’expérience",
      description:
        "J’écris pour partager ce que j’apprends : programmation, réseaux, sécurité et outils du quotidien.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Restons en contact",
      description:
        "Un projet, une offre ou simplement une question ? Je suis à l’écoute.",
    },
    cv: {
      eyebrow: "CV",
      title: "Mon curriculum vitae",
      description: "Une version à jour de mon parcours, téléchargeable en PDF ou consultable ci-dessous.",
      downloadFr: "Télécharger le CV (FR)",
      downloadEn: "Télécharger le CV (EN)",
      print: "Imprimer cette page",
    },
  },
  cv: {
    profile: "Profil",
    education: "Formation",
    projects: "Projets",
    skills: "Compétences",
    languages: "Langues",
    interests: "Centres d’intérêt",
    contact: "Contact",
    educationItems: [
      {
        period: "En cours",
        title: "Études en informatique",
        place: "Formation universitaire",
        text: "Programmation, structures de données, systèmes, réseaux et développement web.",
      },
      {
        period: "2025",
        title: "Projets personnels encadrés",
        place: "Auto-formation",
        text: "C et SDL2, C++ orienté objet, analyse de trafic réseau avec Wireshark.",
      },
    ],
    languageItems: [
      { name: "Français", level: "Bilingue" },
      { name: "Anglais", level: "Bilingue" },
    ],
    interestItems: [
      "Cybersécurité",
      "Programmation bas niveau",
      "Linux & open source",
      "Jeux vidéo",
    ],
  },
  notFound: {
    title: "Page introuvable",
    text: "La page que vous cherchez n’existe pas ou a été déplacée. Pas de panique, le terminal est formel : erreur 404.",
    cta: "Retour à l’accueil",
  },
  meta: {
    defaultDescription:
      "Portfolio d’Abdelkerim Hamid Barkai — étudiant en informatique, développeur web et passionné de cybersécurité.",
    jobTitle: "Étudiant en informatique · Développeur web",
  },
};

export type Ui = typeof fr;

const en: Ui = {
  langName: "English",
  otherLangName: "Français",
  htmlLang: "en",
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    services: "Services",
    skills: "Skills",
    experience: "Journey",
    blog: "Blog",
    contact: "Contact",
    cv: "Résumé",
    menu: "Open menu",
    closeMenu: "Close menu",
  },
  common: {
    skip: "Skip to main content",
    available: "Available for freelance work and internships",
    viewProject: "View project",
    allProjects: "All projects",
    readArticle: "Read article",
    allArticles: "All articles",
    learnMore: "Learn more",
    downloadCv: "Download résumé",
    viewCv: "View my résumé",
    contactMe: "Contact me",
    backToProjects: "Back to projects",
    backToBlog: "Back to blog",
    backHome: "Back to home",
    sourceCode: "Source code",
    repoPrivate: "Repository not published yet — available on request",
    githubProfile: "View my GitHub profile",
    minRead: "min read",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    switchLang: "Passer en français",
    scroll: "Scroll",
    inProgress: "Currently learning",
    allSkills: "See all my skills",
    allServices: "See all services",
    allExperience: "See full journey",
    seeAbout: "More about me",
    nextProject: "Next project",
    previousProject: "Previous project",
    nextArticle: "Next article",
    previousArticle: "Previous article",
    publishedOn: "Published on",
    role: "Role",
    year: "Year",
    tools: "Tech & tools",
    highlights: "Key points",
    gallery: "Preview",
    sampleNotice: "",
  },
  hero: {
    greeting: "Hello, I am",
    roles: [
      "Computer science student",
      "Web developer",
      "Cybersecurity enthusiast",
      "C / C++ programmer",
    ],
    tagline:
      "I build web applications and low-level projects, with a particular focus on security.",
    photoAlt: "Abdelkerim Hamid Barkai, wearing traditional white clothing, working on his laptop.",
    location: "FR / EN · Open to opportunities",
    ctaProjects: "Explore my projects",
    ctaContact: "Get in touch",
  },
  sections: {
    about: {
      eyebrow: "About",
      title: "Curious about the web, passionate about security",
      description:
        "A computer science student, I build applications as much as I seek to understand how to secure them.",
    },
    featured: {
      eyebrow: "Projects",
      title: "Featured projects",
      description:
        "Three projects that sum up my taste for low-level programming, object-oriented design and data analysis.",
    },
    services: {
      eyebrow: "Services",
      title: "What I can do for you",
      description:
        "From polished websites to C/C++ tools and network traffic analysis.",
    },
    skills: {
      eyebrow: "Skills",
      title: "My areas of focus",
      description:
        "Web development, systems programming and network security: complementary skills built through practice.",
    },
    experience: {
      eyebrow: "Journey",
      title: "Education & projects",
      description:
        "A practice-driven journey, where every project is an opportunity to learn more.",
    },
    blog: {
      eyebrow: "Blog",
      title: "Latest articles",
      description:
        "Technical notes and feedback on programming, networks and security.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk about your project",
      description:
        "A question, a mission, an opportunity? Fill in the form or email me directly.",
    },
  },
  about: {
    p1: "My name is Abdelkerim Hamid Barkai. A computer science student, I am equally passionate about web development and cybersecurity — two complementary ways of building useful, reliable products.",
    p2: "My journey has led me to explore varied ground: a 3D video game in C with SDL2, object-oriented programming in C++ through an elevator simulator, and road traffic analysis to classify traffic flow. Every project is a chance to go deeper into how systems work.",
    p3: "Passionate about cybersecurity, I analyse network traffic with Wireshark and I am fascinated by how applications communicate, resist and evolve. I work daily on Linux with VS Code and Git, and I stay curious about everything low-level.",
    p4: "Today I am looking for missions, a job or collaborations where I can put this technical curiosity to work on ambitious projects.",
    factsTitle: "Quick facts",
    facts: [
      { label: "Projects built", value: "3" },
      { label: "Languages", value: "FR / EN" },
      { label: "Programming", value: "C · C++ · JS" },
      { label: "Tools", value: "Linux · Git" },
    ],
    valuesTitle: "What drives me",
  },
  contact: {
    formTitle: "Send a message",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    subject: "Subject",
    subjectPlaceholder: "Mission, internship, collaboration…",
    message: "Message",
    messagePlaceholder: "Tell me about your project or request…",
    send: "Send message",
    sending: "Sending…",
    success: "Thank you! Your message has been sent. I will get back to you as soon as possible.",
    error: "Something went wrong. Please try again or email me directly.",
    invalid: "Please fill in all fields correctly.",
    configMissing:
      "Form not configured: the Web3Forms key is missing (see .env.example). In the meantime, email me directly.",
    directTitle: "Contact details",
    directText:
      "Prefer to write directly? I read every message carefully and answer quickly.",
    emailLabel: "Email",
    socialLabel: "Social",
    availabilityLabel: "Availability",
    availabilityText: "Open to missions, internships and collaborations — remote or on site.",
    privacy:
      "Your details are only used to reply to you and are never sold.",
    honeypot: "Leave this field empty",
  },
  footer: {
    tagline:
      "Computer science student, web developer and cybersecurity enthusiast. Always curious to learn.",
    navTitle: "Navigation",
    socialTitle: "Social",
    contactTitle: "Contact",
    builtWith: "Built with Astro, Remotion & HyperFrames animations.",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
  pages: {
    about: {
      eyebrow: "About",
      title: "Learn, build, secure",
      description:
        "A computer science student and web developer, I turn my technical curiosity into concrete projects.",
    },
    services: {
      eyebrow: "Services",
      title: "Simple services, clean code",
      description:
        "Here is what I can do for you today. Every mission starts with a conversation to understand your needs.",
    },
    servicesProcessTitle: "How it works",
    servicesProcess: [
      {
        title: "Talk",
        text: "We clarify your needs, goals and constraints.",
      },
      {
        title: "Proposal",
        text: "I present a clear approach, the steps and the tools involved.",
      },
      {
        title: "Build",
        text: "Regular development with progress updates and feedback.",
      },
      {
        title: "Delivery",
        text: "Handover of the project, explanations and help getting started.",
      },
    ],
    skills: {
      eyebrow: "Skills",
      title: "Technical toolbox",
      description:
        "Skills in web development, systems programming and network analysis — complemented by regular watch.",
    },
    skillsLevelsTitle: "Level by technology",
    skillsLearningTitle: "Currently learning",
    experience: {
      eyebrow: "Journey",
      title: "Education & experience",
      description:
        "A practice-driven journey: computer science studies and personal projects to deepen every concept.",
    },
    projects: {
      eyebrow: "Projects",
      title: "My work",
      description:
        "Three projects exploring low-level 3D rendering, object-oriented design and data analysis.",
    },
    blog: {
      eyebrow: "Blog",
      title: "Notes & lessons learned",
      description:
        "I write to share what I learn: programming, networks, security and everyday tools.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s stay in touch",
      description:
        "A project, an offer or simply a question? I am listening.",
    },
    cv: {
      eyebrow: "Résumé",
      title: "My curriculum vitae",
      description: "An up-to-date version of my background, downloadable as PDF or readable below.",
      downloadFr: "Download résumé (FR)",
      downloadEn: "Download résumé (EN)",
      print: "Print this page",
    },
  },
  cv: {
    profile: "Profile",
    education: "Education",
    projects: "Projects",
    skills: "Skills",
    languages: "Languages",
    interests: "Interests",
    contact: "Contact",
    educationItems: [
      {
        period: "Ongoing",
        title: "Computer science studies",
        place: "University programme",
        text: "Programming, data structures, systems, networks and web development.",
      },
      {
        period: "2025",
        title: "Supervised personal projects",
        place: "Self-learning",
        text: "C and SDL2, object-oriented C++, network traffic analysis with Wireshark.",
      },
    ],
    languageItems: [
      { name: "French", level: "Fluent" },
      { name: "English", level: "Fluent" },
    ],
    interestItems: [
      "Cybersecurity",
      "Low-level programming",
      "Linux & open source",
      "Video games",
    ],
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved. Don’t panic, the terminal is certain: error 404.",
    cta: "Back to home",
  },
  meta: {
    defaultDescription:
      "Portfolio of Abdelkerim Hamid Barkai — computer science student, web developer and cybersecurity enthusiast.",
    jobTitle: "Computer science student · Web developer",
  },
};

export const ui: Record<Lang, Ui> = { fr, en };

export function t(lang: Lang): Ui {
  return ui[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === "fr" ? "en" : "fr";
}
