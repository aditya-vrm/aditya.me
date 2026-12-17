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
      "An AI/ML-assisted bug root cause predictor and error debugging application designed to analyze error logs and stack traces to surface probable failure points.",
    // TODO: Add verified tech stack tags for Error Debug App (e.g. ["Python", "Scikit-learn", ...])
    tags: [],
    // TODO: Add screenshot under public/images/projects/ and set image path (e.g. "/images/projects/error-debug-app.png")
    image: null,
    imageAlt: "Error Debug App bug root cause predictor interface preview",
    // TODO: Optional cropped detail inset(s) for root-cause/trace readout (e.g. [{ src: "/images/projects/error-debug-trace.png", alt: "Trace readout", caption: "Root-cause trace readout" }])
    detailImages: [],
    // TODO: Add verified live deployment URL if available
    link: null,
    // TODO: Add verified GitHub repository URL for ErrorDebugApp
    github: null
  },
  {
    id: "smart-ai-supply-chain",
    index: "02",
    layoutVariant: "duo-primary",
    title: "Smart AI Supply Chain & Demand Forecasting System",
    subtitle: "AI-Assisted Demand Forecasting",
    category: "ML / Forecasting",
    year: "2026",
    description:
      "A smart AI-based supply chain and demand forecasting system built to model historical demand signals and support structured inventory planning workflows.",
    // TODO: Add verified tech stack tags for Smart_AI_Supply_Chain_Project
    tags: [],
    // TODO: Add screenshot under public/images/projects/ and set image path (e.g. "/images/projects/smart-ai-supply-chain.png")
    image: null,
    imageAlt: "Smart AI Supply Chain & Demand Forecasting System interface preview",
    // TODO: Optional cropped forecast chart/curve inset(s) (e.g. [{ src: "/images/projects/supply-chain-curve.png", alt: "Demand forecast curve", caption: "Demand forecast curve" }])
    detailImages: [],
    // TODO: Add verified live deployment URL if available
    link: null,
    // TODO: Add verified GitHub repository URL for Smart_AI_Supply_Chain_Project
    github: null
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
    image: "/images/projects/ChatGPT.png",
    imageAlt: "ChatGPT Clone conversational interface screenshot",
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
    image: "/images/projects/Virtula-mouse.png",
    imageAlt: "Virtual Mouse & Painter hand-gesture toolkit screenshot",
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
    image: "/images/projects/DevHub.png",
    imageAlt: "DevHub social network for programmers screenshot",
    // TODO: Optional separate cropped secondary detail screenshots (falls back to object-position crops of DevHub.png)
    detailImages: [],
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
