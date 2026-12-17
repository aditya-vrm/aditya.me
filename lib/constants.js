// Content Constants for Aditya Verma Portfolio

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#work" },
  { name: "Story", href: "#story" },
  { name: "Archive", href: "#archive" },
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
    id: "virtual-mouse",
    title: "Virtual Mouse & Painter",
    subtitle: "Computer Vision Gestural Toolkit",
    description: "🖱️ Virtual Mouse: hand-gesture cursor control (left click, right click, drag, scroll). 🎨 Virtual Painter: air-drawing with hand tracking.",
    tags: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    image: "/images/projects/Virtula-mouse.png",
    link: "https://www.linkedin.com/posts/aditya-v27_python-opencv-mediapipe-ugcPost-7476573573608923136-DMdh/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFq4PJUB_rGG8qOd2W_gpYiHrhFZBJxFMck"
  },
  {
    id: "chatgpt-clone",
    title: "ChatGPT Clone",
    subtitle: "AI-Powered Conversational Assistant",
    description: "💬 A full-stack AI chat application featuring a custom RAG memory pipeline, real-time streaming responses, and a modern ChatGPT-like experience.",
    tags: ["React 19", "Node.js", "Gemini AI", "Pinecone"],
    image: "/images/projects/ChatGPT.png",
    link: "https://chatgpt-bfup.onrender.com/"
  },
  {
    id: "goldenhire",
    title: "GoldenHire Consultancy",
    subtitle: "Freelance Business Platform",
    description: "A professional business consultancy website built for a client. Features responsive modern layout, client request flows, and optimized performance.",
    tags: ["Freelance", "Consultancy", "Client Project"],
    image: "/images/projects/Golden-Hire.png",
    link: "https://goldenhire.in"
  },
  {
    id: "devhub",
    title: "DevHub",
    subtitle: "Social Network for Programmers",
    description: "A specialized social media platform designed for developers to connect, share code fragments, and collaborate on hacksprint projects.",
    tags: ["Full Stack", "Community", "Developers"],
    image: "/images/projects/DevHub.png",
    link: "https://hacksprint-ashy.vercel.app/"
  },
  {
    id: "click1studio",
    title: "Click1Studio",
    subtitle: "Fully 3D Creative Website",
    description: "A high-end, immersive fully 3D digital studio website built for a freelance client. Uses interactive 3D elements and smooth motion mechanics.",
    tags: ["Freelance", "3D Web", "WebGL", "Three.js"],
    image: "/images/projects/Click1Studio.png",
    link: "https://click1-studio.vercel.app/"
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
