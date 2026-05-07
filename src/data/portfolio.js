// ─────────────────────────────────────────────
//  PORTFOLIO DATA  —  edit everything here
// ─────────────────────────────────────────────

export const personal = {
  name: "Aaron Jovanne Sarmiento",
  title: "Creative Developer",
  tagline: "I design & build things that\nlive on the internet.",
  bio: "Junior developer at the intersection of code, art, and play. I craft interfaces with care, draw characters with soul, and build game worlds people want to explore. Currently open to junior roles in front-end development, UI/UX, or game studios.",
  location: "Philippines 🇵🇭",
  email: "aaronjovannesarmiento@gmail.com",
  resumeUrl: "/resume.pdf",
  links: {
    github: "https://github.com/aaronjovannesarmiento",
    linkedin: "https://linkedin.com/in/aaronjovannesarmiento",
    dribbble: "https://dribbble.com/aaronjovannesarmiento",
    itchio: "https://aaronjovannesarmiento.itch.io",
  },
};

export const skills = [
  {
    id: "frontend",
    icon: "🌐",
    title: "Front-End Development",
    description:
      "Building fast, accessible, and responsive web interfaces with a strong focus on user experience and clean code.",
    tags: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS", "Vite", "Framer Motion", "REST APIs"],
    color: "red",
  },
  {
    id: "art",
    icon: "🎨",
    title: "Digital Art",
    description:
      "Creating expressive illustrations, pixel art, and UI designs with strong foundations in color theory, composition, and visual storytelling.",
    tags: ["Procreate", "Pixel Art", "Figma", "Adobe XD", "UI/UX", "Concept Art", "Character Design"],
    color: "amber",
  },
  {
    id: "gamedev",
    icon: "🎮",
    title: "Game Development",
    description:
      "Designing and building playable experiences with a focus on game feel, tight mechanics, and engaging player loops.",
    tags: ["Godot", "Unity", "GDScript", "C#", "Level Design", "Blender", "Aseprite", "2D Physics"],
    color: "teal",
  },
];

export const projects = [
  {
    id: 1,
    title: "ShopFlow",
    subtitle: "E-Commerce UI",
    description:
      "A fully responsive shopping interface with cart management, product filtering, animated transitions, and optimistic UI updates. Scored 98 on Lighthouse.",
    type: "frontend",
    typeLabel: "Front-End",
    emoji: "🛒",
    tags: ["React", "Tailwind CSS", "Zustand", "TypeScript"],
    liveUrl: "#",
    codeUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Dungeon Drift",
    subtitle: "2D Roguelite",
    description:
      "Procedurally generated dungeon crawler with pixel art visuals, fast combat, and an adaptive difficulty system. Built and shipped on Itch.io.",
    type: "game",
    typeLabel: "Game Dev",
    emoji: "⚔️",
    tags: ["Godot", "GDScript", "Pixel Art", "Procedural Gen"],
    liveUrl: "#",
    codeUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Neon City",
    subtitle: "Illustration Series",
    description:
      "A series of six cyberpunk cityscape illustrations exploring light, atmosphere, and urban storytelling through digital painting in Procreate.",
    type: "art",
    typeLabel: "Digital Art",
    emoji: "🌆",
    tags: ["Procreate", "Concept Art", "Lighting"],
    liveUrl: "#",
    codeUrl: null,
    featured: true,
  },
  {
    id: 4,
    title: "DataPulse",
    subtitle: "Analytics Dashboard",
    description:
      "Real-time analytics dashboard with interactive charts, dark mode toggle, and smooth skeleton-loading animations built with Recharts.",
    type: "frontend",
    typeLabel: "Front-End",
    emoji: "📊",
    tags: ["React", "Recharts", "TypeScript", "Context API"],
    liveUrl: "#",
    codeUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Circuit Breach",
    subtitle: "Puzzle Game",
    description:
      "Logic puzzle game about rewiring corrupted AI circuits. Features 30 hand-crafted levels and a built-in level editor shipped to players.",
    type: "game",
    typeLabel: "Game Dev",
    emoji: "🤖",
    tags: ["Unity", "C#", "UI Toolkit", "Level Design"],
    liveUrl: "#",
    codeUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Character Pack",
    subtitle: "Indie RPG Sprites",
    description:
      "20 original character sprites and concept sheets for an indie RPG, with full animation idle loops and walk cycles in pixel art.",
    type: "art",
    typeLabel: "Digital Art",
    emoji: "🎭",
    tags: ["Aseprite", "Pixel Art", "Animation", "Character Design"],
    liveUrl: "#",
    codeUrl: null,
    featured: false,
  },
];

export const experiences = [
  {
    role: "Freelance Front-End Developer",
    company: "Self-Employed",
    period: "2023 — Present",
    bullets: [
      "Delivered 5+ client websites using React and Tailwind CSS",
      "Maintained Lighthouse performance scores above 95",
      "Collaborated with designers to implement pixel-perfect UIs",
    ],
  },
  {
    role: "Game Jam Participant",
    company: "Global Game Jam / Ludum Dare",
    period: "2022 — Present",
    bullets: [
      "Shipped 3 complete games under 48–72 hour constraints",
      "Handled all programming, art, and sound design solo",
      "Received top-20% ratings in the Fun and Innovation categories",
    ],
  },
  {
    role: "Digital Art Commission Work",
    company: "Fiverr / Direct Clients",
    period: "2021 — Present",
    bullets: [
      "Completed 30+ character and concept art commissions",
      "Maintained 5-star rating with on-time delivery",
      "Specialized in game-ready character sprites and UI assets",
    ],
  },
];
