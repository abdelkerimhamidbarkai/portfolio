import type { Lang } from "@/i18n/routes";

export type Service = {
  id: string;
  icon: string;
  title: string;
  summary: string;
  bullets: string[];
};

export type Skill = {
  name: string;
  /** Clé d'icône officielle (voir src/components/TechIcon.astro). */
  icon: "html5" | "css" | "javascript" | "c" | "cplusplus" | "sdl" | "git" | "vscode" | "linux" | "make" | "wireshark";
  /** Niveau indicatif sur 100 (affiché en barre sur la page Compétences). */
  level: number;
  label: string;
};

export type SkillGroup = {
  id: "languages" | "tools";
  icon: string;
  title: string;
  items: Skill[];
};

export type SpokenLanguage = {
  name: string;
  level: string;
};

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  text: string;
  tag: string;
  /** Clé de route éventuelle vers une page projet. */
  projectSlug?: string;
};

export type ValueItem = {
  icon: string;
  title: string;
  text: string;
};

type Content = {
  services: Service[];
  skillGroups: SkillGroup[];
  spokenLanguages: SpokenLanguage[];
  learning: string[];
  timeline: TimelineItem[];
  values: ValueItem[];
  stats: { value: string; label: string }[];
};

const fr: Content = {
  stats: [
    { value: "3", label: "projets réalisés" },
    { value: "11", label: "langages & outils" },
    { value: "Français · Anglais", label: "langues parlées" },
    { value: "100%", label: "curiosité" },
  ],
  services: [
    {
      id: "web",
      icon: "monitor",
      title: "Création de sites web",
      summary:
        "Sites vitrines, portfolios et pages web modernes, responsives et agréables à utiliser.",
      bullets: [
        "Site vitrine ou portfolio sur mesure",
        "Intégration responsive (mobile, tablette, desktop)",
        "Animations et interactions soignées",
        "Optimisation des performances et du référencement",
      ],
    },
    {
      id: "cpp",
      icon: "terminal",
      title: "Développement C / C++",
      summary:
        "Applications, simulations et petits jeux : programmation procédurale ou orientée objet, de la conception aux tests.",
      bullets: [
        "Jeu Snake en C avec SDL2",
        "Simulations orientées objet en C++",
        "Outils en ligne de commande",
        "Code structuré, lisible et commenté",
      ],
    },
    {
      id: "network",
      icon: "shield",
      title: "Analyse de trafic réseau",
      summary:
        "Lecture et interprétation du trafic pour mieux comprendre le comportement d’un réseau et repérer les anomalies.",
      bullets: [
        "Capture et filtrage avec Wireshark",
        "Analyse de protocoles (HTTP, DNS, TCP)",
        "Rapport clair et pédagogique",
        "Sensibilisation aux bonnes pratiques de sécurité",
      ],
    },
    {
      id: "linux",
      icon: "server",
      title: "Environnements Linux",
      summary:
        "Installation, configuration et prise en main d’outils de développement dans un environnement Linux.",
      bullets: [
        "Configuration d’un environnement de développement",
        "Scripts et automatisation simple",
        "Prise en main de Git et VS Code",
        "Accompagnement pas à pas",
      ],
    },
  ],
  skillGroups: [
    {
      id: "languages",
      icon: "code",
      title: "Langages",
      items: [
        { name: "HTML", icon: "html5", level: 80, label: "Intermédiaire" },
        { name: "CSS", icon: "css", level: 75, label: "Intermédiaire" },
        { name: "JavaScript", icon: "javascript", level: 65, label: "Intermédiaire" },
        { name: "C", icon: "c", level: 75, label: "Intermédiaire" },
        { name: "C++ (POO)", icon: "cplusplus", level: 70, label: "Intermédiaire" },
      ],
    },
    {
      id: "tools",
      icon: "terminal",
      title: "Outils",
      items: [
        { name: "SDL2", icon: "sdl", level: 65, label: "Intermédiaire" },
        { name: "Git", icon: "git", level: 55, label: "Notions" },
        { name: "VS Code", icon: "vscode", level: 85, label: "Avancé" },
        { name: "Linux", icon: "linux", level: 70, label: "Intermédiaire" },
        { name: "Makefile", icon: "make", level: 60, label: "Intermédiaire" },
        { name: "Wireshark", icon: "wireshark", level: 65, label: "Intermédiaire" },
      ],
    },
  ],
  spokenLanguages: [
    { name: "Français", level: "Avancé" },
    { name: "Anglais", level: "Débutant (en apprentissage)" },
  ],
  learning: [
    "Sécurité des applications web",
    "Réseaux avancés",
    "Bases du tests d’intrusion",
    "Architecture logicielle",
  ],
  timeline: [
    {
      period: "Aujourd’hui",
      title: "Étudiant en informatique",
      place: "Formation universitaire",
      text: "Formation en informatique : programmation, systèmes, réseaux et développement web, avec une curiosité marquée pour la cybersécurité.",
      tag: "Formation",
    },
    {
      period: "2025",
      title: "Analyse de trafic routier",
      place: "Projet personnel",
      text: "Conception d’un outil en C++ (POO) qui analyse une vidéo de circulation et classe le trafic en fluide, dense ou bloqué.",
      tag: "Projet",
      projectSlug: "analyse-trafic-routier",
    },
    {
      period: "2025",
      title: "Simulateur d’ascenseur en C++",
      place: "Projet personnel",
      text: "Modélisation orientée objet (POO) d’un ascenseur multi-étages en C++ : classes, héritage et machine à états.",
      tag: "Projet",
      projectSlug: "ascenseur-cpp",
    },
    {
      period: "2025",
      title: "Jeu Snake en C / SDL2",
      place: "Projet personnel",
      text: "Développement d’un jeu Snake en C avec SDL2 : grille, déplacements, collisions, score et boucle de jeu.",
      tag: "Projet",
      projectSlug: "jeu-snake-sdl2",
    },
  ],
  values: [
    {
      icon: "monitor",
      title: "Développement web",
      text: "Des interfaces soignées, accessibles et performantes, pensées pour l’utilisateur.",
    },
    {
      icon: "shield",
      title: "Cybersécurité",
      text: "Comprendre les réseaux, analyser les paquets et adopter les bons réflexes de sécurité.",
    },
    {
      icon: "cpu",
      title: "Programmation système",
      text: "C, C++ et SDL2 : aller au plus près de la machine pour comprendre ce qui se passe vraiment.",
    },
    {
      icon: "server",
      title: "Linux & open source",
      text: "Un environnement libre pour apprendre, expérimenter et construire des outils fiables.",
    },
  ],
};

const en: Content = {
  stats: [
    { value: "3", label: "projects built" },
    { value: "11", label: "languages & tools" },
    { value: "French · English", label: "languages spoken" },
    { value: "100%", label: "curiosity" },
  ],
  services: [
    {
      id: "web",
      icon: "monitor",
      title: "Website development",
      summary:
        "Showcase sites, portfolios and modern web pages that are responsive and pleasant to use.",
      bullets: [
        "Tailor-made showcase site or portfolio",
        "Responsive layout (mobile, tablet, desktop)",
        "Careful animations and interactions",
        "Performance and SEO optimisation",
      ],
    },
    {
      id: "cpp",
      icon: "terminal",
      title: "C / C++ development",
      summary:
        "Applications, simulations and small games: procedural or object-oriented programming, from design to testing.",
      bullets: [
        "Snake game built in C with SDL2",
        "Object-oriented simulations in C++",
        "Command-line tools",
        "Structured, readable and commented code",
      ],
    },
    {
      id: "network",
      icon: "shield",
      title: "Network traffic analysis",
      summary:
        "Reading and interpreting network traffic to understand how a network behaves and spot anomalies.",
      bullets: [
        "Capture and filtering with Wireshark",
        "Protocol analysis (HTTP, DNS, TCP)",
        "Clear, educational report",
        "Awareness of good security practices",
      ],
    },
    {
      id: "linux",
      icon: "server",
      title: "Linux environments",
      summary:
        "Setting up, configuring and getting comfortable with development tools in a Linux environment.",
      bullets: [
        "Development environment setup",
        "Scripts and simple automation",
        "Getting started with Git and VS Code",
        "Step-by-step guidance",
      ],
    },
  ],
  skillGroups: [
    {
      id: "languages",
      icon: "code",
      title: "Languages",
      items: [
        { name: "HTML", icon: "html5", level: 80, label: "Intermediate" },
        { name: "CSS", icon: "css", level: 75, label: "Intermediate" },
        { name: "JavaScript", icon: "javascript", level: 65, label: "Intermediate" },
        { name: "C", icon: "c", level: 75, label: "Intermediate" },
        { name: "C++ (OOP)", icon: "cplusplus", level: 70, label: "Intermediate" },
      ],
    },
    {
      id: "tools",
      icon: "terminal",
      title: "Tools",
      items: [
        { name: "SDL2", icon: "sdl", level: 65, label: "Intermediate" },
        { name: "Git", icon: "git", level: 55, label: "Basics" },
        { name: "VS Code", icon: "vscode", level: 85, label: "Advanced" },
        { name: "Linux", icon: "linux", level: 70, label: "Intermediate" },
        { name: "Makefile", icon: "make", level: 60, label: "Intermediate" },
        { name: "Wireshark", icon: "wireshark", level: 65, label: "Intermediate" },
      ],
    },
  ],
  spokenLanguages: [
    { name: "French", level: "Advanced" },
    { name: "English", level: "Beginner (learning)" },
  ],
  learning: [
    "Web application security",
    "Advanced networking",
    "Penetration testing basics",
    "Software architecture",
  ],
  timeline: [
    {
      period: "Today",
      title: "Computer science student",
      place: "University programme",
      text: "Computer science studies: programming, systems, networks and web development, with a strong curiosity for cybersecurity.",
      tag: "Education",
    },
    {
      period: "2025",
      title: "Road traffic analysis",
      place: "Personal project",
      text: "Designed a C++ (OOP) tool that analyses a traffic video and classifies flow as fluid, dense or blocked.",
      tag: "Project",
      projectSlug: "analyse-trafic-routier",
    },
    {
      period: "2025",
      title: "Elevator simulator in C++",
      place: "Personal project",
      text: "Object-oriented model (OOP) of a multi-floor elevator in C++: classes, inheritance and a state machine.",
      tag: "Project",
      projectSlug: "ascenseur-cpp",
    },
    {
      period: "2025",
      title: "Snake game in C / SDL2",
      place: "Personal project",
      text: "Built a Snake game in C with SDL2: grid, movement, collisions, score and game loop.",
      tag: "Project",
      projectSlug: "jeu-snake-sdl2",
    },
  ],
  values: [
    {
      icon: "monitor",
      title: "Web development",
      text: "Polished, accessible and fast interfaces, designed for the user.",
    },
    {
      icon: "shield",
      title: "Cybersecurity",
      text: "Understanding networks, analysing packets and adopting good security reflexes.",
    },
    {
      icon: "cpu",
      title: "Systems programming",
      text: "C, C++ and SDL2: getting close to the machine to understand what really happens.",
    },
    {
      icon: "server",
      title: "Linux & open source",
      text: "A free environment to learn, experiment and build reliable tools.",
    },
  ],
};

export const content: Record<Lang, Content> = { fr, en };

export function getContent(lang: Lang): Content {
  return content[lang];
}
