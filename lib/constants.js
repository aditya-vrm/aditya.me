// Content Constants for Aditya Verma Portfolio

// Keep #archive anchor intact; label can be renamed to "Projects" if desired
export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#work" },
  { name: "Archive", href: "#archive" },
  { name: "Story", href: "#story" },
  { name: "Contact", href: "#contact" }
];

export const SPECIALTY_TAGS = [
  "Frontend",
  "DSA",
  "OOP",
  "Backend",
  "Databases",
  "PWA",
  "DevOps",
  "System Design",
  "SEO"
];

export const LANGUAGES = [
  { lang: "Spanish", text: "Hola", color: "#F87171" }, // Soft Red
  { lang: "Japanese", text: "こんにちは", color: "#34D399" }, // Emerald Green
  { lang: "Mandarin", text: "你好", color: "#F43F5E" }, // Rose Pink
  { lang: "French", text: "Bonjour", color: "#60A5FA" }, // Sky Blue
  { lang: "German", text: "Hallo", color: "#E2E8F0" }, // Off-White
  { lang: "Italian", text: "Ciao", color: "#4ADE80" }, // Light Green
  { lang: "English", text: "Hello", color: "#FFFFFF" }, // Solid White
  { lang: "Hindi", text: "नमस्ते", color: "#F59E0B" } // Bright Amber
];

export { WORK_EXPERIENCE } from "./workExperience";

export const PROJECTS = [
  {
    id: "error-debug-app",
    index: "01",
    layoutVariant: "hero-lead",
    title: "Error Debug App",
    subtitle: "Bug Root Cause Predictor",
    category: "AI / Debugging",
    year: "2026",
    description:
      "An offline-first mobile application combining an on-device TF-IDF + Multinomial Naive Bayes classifier with a rule-based diagnostic engine to parse multi-language stack traces and surface ranked root causes.",
    tags: ["TypeScript", "React Native", "Expo", "SQLite", "TF-IDF / Naive Bayes"],
    image: "/images/projects/error-debug-main.jpg",
    imageAlt: "DEVTRACE Error Debug App stack inspector and trace analysis interface",
    detailImages: [
      {
        src: "/images/projects/error-debug-trace.jpg",
        alt: "DEVTRACE root-cause stack trace diagnostic readout",
        caption: "Root-cause trace diagnostic",
      },
    ],
    // TODO: Add verified live deployment / APK release URL if available
    link: null,
    github: "https://github.com/aditya-vrm/Error-Debug-App"
  },
  {
    id: "smart-ai-supply-chain",
    index: "02",
    layoutVariant: "duo-primary",
    title: "Smart AI Supply Chain & Demand Forecasting System",
    subtitle: "Full-Stack SaaS · SupplyAI",
    category: "ML / Forecasting",
    year: "2026",
    description:
      "A multi-tenant full-stack SaaS platform optimizing supply chain inventory levels, predicting 7, 30, and 90-day product demand using Random Forest & XGBoost, flagging stock anomalies, and exporting Excel/PDF procurement reports.",
    tags: ["React", "FastAPI", "XGBoost", "Scikit-Learn", "MySQL", "Tailwind CSS"],
    image: "/images/projects/supply-chain-main.jpg",
    imageAlt: "SupplyAI Supply Chain & Demand Forecasting dashboard interface",
    detailImages: [
      {
        src: "/images/projects/supply-chain-curve.jpg",
        alt: "SupplyAI Sales Trend and Projected Demand ML forecast curve",
        caption: "ML demand forecast curve",
      },
    ],
    // TODO: Add verified live deployment URL if available
    link: null,
    github: "https://github.com/aditya-vrm/Smart_AI_Supply_Chain_Project"
  },
  {
    id: "chatgpt-clone",
    index: "03",
    layoutVariant: "duo-offset",
    title: "ChatGPT Clone",
    subtitle: "AI-Powered Conversational Assistant",
    category: "Full Stack / RAG",
    year: "2026",
    description:
      "A full-stack AI chat application featuring a custom RAG memory pipeline, real-time streaming responses, and a modern ChatGPT-like experience.",
    tags: ["React 19", "Node.js", "Gemini AI", "Pinecone"],
    image: "/images/projects/chatgpt-clone-main.jpg",
    imageAlt: "ChatGPT Clone RAG conversational assistant vertical interface",
    detailImages: [],
    link: "https://chatgpt-bfup.onrender.com/",
    // TODO: Add verified GitHub repository URL for ChatGPT Clone if public
    github: null
  },
  {
    id: "virtual-mouse",
    index: "04",
    layoutVariant: "cinema-wide",
    title: "Virtual Mouse & Painter",
    subtitle: "Computer Vision Gestural Toolkit",
    category: "Computer Vision",
    year: "2026",
    description:
      "Virtual Mouse: hand-gesture cursor control (left click, right click, drag, scroll). Virtual Painter: air-drawing with hand tracking.",
    tags: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    image: "/images/projects/virtual-mouse-main.jpg",
    imageAlt: "Virtual Mouse & Painter 21-point hand landmark tracking and air brushstroke",
    // TODO: Optional muted looping hand-tracking demo video path (e.g. "/videos/virtual-mouse-demo.mp4")
    video: null,
    detailImages: [],
    link: "https://www.linkedin.com/posts/aditya-v27_python-opencv-mediapipe-ugcPost-7476573573608923136-DMdh/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFq4PJUB_rGG8qOd2W_gpYiHrhFZBJxFMck",
    // TODO: Add verified GitHub repository URL for Virtual Mouse & Painter if public
    github: null
  },
  {
    id: "devhub",
    index: "05",
    layoutVariant: "closing-mosaic",
    title: "DevHub",
    subtitle: "Social Network for Programmers",
    category: "Full Stack / Social",
    year: "2026",
    description:
      "A specialized social media platform designed for developers to connect, share code fragments, and collaborate on hacksprint projects.",
    tags: ["Full Stack", "Community", "Developers"],
    image: "/images/projects/devhub-main.jpg",
    imageAlt: "DevHub developer social platform feed and hacksprint interface",
    detailImages: [
      {
        src: "/images/projects/devhub-detail-1.jpg",
        alt: "DevHub TypeScript code fragment sharing card detail",
      },
      {
        src: "/images/projects/devhub-detail-2.jpg",
        alt: "DevHub hacksprint team activity status module detail",
      },
    ],
    link: "https://hacksprint-ashy.vercel.app/",
    // TODO: Add verified GitHub repository URL for DevHub if public
    github: null
  }
];

export const TECH_BADGES = [
  { name: "React", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "MongoDB", category: "database" },
  { name: "Python", category: "backend" },
  { name: "Docker", category: "devops" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "OpenCV", category: "ai" },
  { name: "Git", category: "devops" },
  { name: "GitHub", category: "devops" },
  { name: "DSA", category: "cs" },
  { name: "OOP", category: "cs" },
  { name: "System Design", category: "cs" },
  { name: "SEO", category: "frontend" }
];
