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
  /** Niveau indicatif sur 100 (affiché en barre sur la page Compétences). */
  level: number;
  label: string;
};

export type SkillCategory = {
  id: string;
  icon: string;
  title: string;
  summary: string;
  /** Clé média : public/media/<clip>.mp4 / .webm / -poster.jpg */
  clip: string;
  skills: Skill[];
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
  skillCategories: SkillCategory[];
  learning: string[];
  timeline: TimelineItem[];
  values: ValueItem[];
  stats: { value: string; label: string }[];
};

const fr: Content = {
  stats: [
    { value: "3", label: "projets réalisés" },
    { value: "5+", label: "langages & outils" },
    { value: "2", label: "langues maîtrisées" },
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
        "Jeux et rendus 3D avec SDL2",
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
  skillCategories: [
    {
      id: "web",
      icon: "monitor",
      title: "Développement web",
      summary:
        "Construire des interfaces modernes, responsives et interactives avec les technologies du web.",
      clip: "skills/web",
      skills: [
        { name: "HTML", level: 80, label: "Intermédiaire" },
        { name: "CSS", level: 75, label: "Intermédiaire" },
        { name: "JavaScript", level: 65, label: "Intermédiaire" },
        { name: "Responsive design", level: 75, label: "Intermédiaire" },
      ],
    },
    {
      id: "systems",
      icon: "cpu",
      title: "Programmation & systèmes",
      summary:
        "Du C au C++ orienté objet, dans un environnement Linux, avec les bons outils de développement.",
      clip: "skills/programming",
      skills: [
        { name: "C", level: 75, label: "Intermédiaire" },
        { name: "C++ / POO", level: 70, label: "Intermédiaire" },
        { name: "SDL2", level: 65, label: "Intermédiaire" },
        { name: "Linux", level: 70, label: "Intermédiaire" },
        { name: "VS Code", level: 85, label: "Avancé" },
        { name: "Git", level: 55, label: "Notions" },
      ],
    },
    {
      id: "security",
      icon: "shield",
      title: "Cybersécurité & réseaux",
      summary:
        "Observer, comprendre et analyser le trafic réseau pour adopter les bons réflexes de sécurité.",
      clip: "skills/security",
      skills: [
        { name: "Wireshark", level: 65, label: "Intermédiaire" },
        { name: "Analyse de trafic", level: 60, label: "Intermédiaire" },
        { name: "Protocoles réseau", level: 55, label: "Notions" },
        { name: "Sécurité applicative", level: 40, label: "En apprentissage" },
      ],
    },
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
      text: "Conception d’un outil analysant la circulation et classant le trafic en fluide, dense ou bloqué.",
      tag: "Projet",
      projectSlug: "analyse-trafic-routier",
    },
    {
      period: "2025",
      title: "Simulateur d’ascenseur en C++",
      place: "Projet personnel",
      text: "Modélisation orientée objet d’un ascenseur multi-étages : classes, héritage et machine à états.",
      tag: "Projet",
      projectSlug: "ascenseur-cpp",
    },
    {
      period: "2025",
      title: "Jeu vidéo 3D en C / SDL2",
      place: "Projet personnel",
      text: "Développement d’un moteur de rendu 3D logiciel et d’une boucle de jeu complète en C avec SDL2.",
      tag: "Projet",
      projectSlug: "jeu-video-3d-sdl2",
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
    { value: "5+", label: "languages & tools" },
    { value: "2", label: "languages spoken" },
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
        "Games and 3D rendering with SDL2",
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
  skillCategories: [
    {
      id: "web",
      icon: "monitor",
      title: "Web development",
      summary:
        "Building modern, responsive and interactive interfaces with web technologies.",
      clip: "skills/web",
      skills: [
        { name: "HTML", level: 80, label: "Intermediate" },
        { name: "CSS", level: 75, label: "Intermediate" },
        { name: "JavaScript", level: 65, label: "Intermediate" },
        { name: "Responsive design", level: 75, label: "Intermediate" },
      ],
    },
    {
      id: "systems",
      icon: "cpu",
      title: "Programming & systems",
      summary:
        "From C to object-oriented C++, in a Linux environment with the right development tools.",
      clip: "skills/programming",
      skills: [
        { name: "C", level: 75, label: "Intermediate" },
        { name: "C++ / OOP", level: 70, label: "Intermediate" },
        { name: "SDL2", level: 65, label: "Intermediate" },
        { name: "Linux", level: 70, label: "Intermediate" },
        { name: "VS Code", level: 85, label: "Advanced" },
        { name: "Git", level: 55, label: "Basics" },
      ],
    },
    {
      id: "security",
      icon: "shield",
      title: "Cybersecurity & networks",
      summary:
        "Observing, understanding and analysing network traffic to adopt the right security reflexes.",
      clip: "skills/security",
      skills: [
        { name: "Wireshark", level: 65, label: "Intermediate" },
        { name: "Traffic analysis", level: 60, label: "Intermediate" },
        { name: "Network protocols", level: 55, label: "Basics" },
        { name: "Application security", level: 40, label: "Learning" },
      ],
    },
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
      text: "Designed a tool analysing traffic flow and classifying it as fluid, dense or blocked.",
      tag: "Project",
      projectSlug: "analyse-trafic-routier",
    },
    {
      period: "2025",
      title: "Elevator simulator in C++",
      place: "Personal project",
      text: "Object-oriented model of a multi-floor elevator: classes, inheritance and a state machine.",
      tag: "Project",
      projectSlug: "ascenseur-cpp",
    },
    {
      period: "2025",
      title: "3D video game in C / SDL2",
      place: "Personal project",
      text: "Built a software 3D renderer and a complete game loop in C with SDL2.",
      tag: "Project",
      projectSlug: "jeu-video-3d-sdl2",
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
