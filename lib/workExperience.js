/**
 * Work Experience Data Config (Reverse-Chronological Order)
 *
 * Visual Aperture Swap Guide:
 * Each entry exposes a `visual` object. Leave `src` as `null` to display the
 * architectural Swiss-editorial placeholder aperture without broken image requests.
 * Once you add your real screenshot or photo under `public/images/work/`,
 * set `src` to that path (e.g. "/images/work/gsa-study-notebook.jpg").
 */
export const WORK_EXPERIENCE = [
  {
    id: "google-student-ambassador",
    index: "01",
    spineLabel: "01 · AMBASSADOR",
    role: "Google Student Ambassador",
    organization: "Google · Sarala Birla University, Ranchi",
    meta: "GID: 17841 · Sem 2, 2026 – Present",
    oneLiner:
      "Leading on-campus AI, cloud, and developer peer-learning initiatives.",
    highlights: [
      "Co-organized and led the university-level AI Bootcamp and Google Game on Night at G.D. Birla Auditorium (Nov 2026).",
      "Hosted the campus product trial session for Google's Study Notebook (Dec 2026).",
    ],
    links: [],
    tags: ["Community Leadership", "AI & Cloud", "Workshops", "Event Ops"],
    visual: {
      // Swap in your real photo path once added to public/images/work/
      // src: "/images/work/google-student-ambassador.jpg",
      src: null,
      placeholderPath: "/images/work/google-student-ambassador.jpg",
      alt: "Study Notebook and campus event session preview",
      slotTitle: "Campus Event & Study Notebook Trial",
      slotNote: "Placeholder for Study Notebook / campus event photo",
      aspectLabel: "4 : 3 APERTURE",
    },
  },
  {
    id: "freelance-full-stack-developer",
    index: "02",
    spineLabel: "02 · FREELANCE",
    role: "Freelance Full Stack Developer",
    organization: "Independent Client Work",
    meta: "2026 (GoldenHire & Click1Studio delivered Aug 2026)",
    oneLiner:
      "Designing and shipping end-to-end client web platforms and interactive 3D studio sites.",
    highlights: [
      "Click1Studio: Built an interactive 3D creative studio website using Three.js and WebGL with smooth motion mechanics.",
      "GoldenHire Consultancy (https://www.goldenhire.in/): Delivered a production consultancy platform with structured client request workflows.",
    ],
    links: [
      {
        label: "GoldenHire",
        href: "https://www.goldenhire.in/",
      },
      // Optional Click1Studio live URL slot (uncomment and supply verified URL when ready):
      // {
      //   label: "Click1Studio",
      //   href: "https://...",
      // },
    ],
    tags: ["Full Stack", "Three.js", "WebGL", "Motion Design", "Client Work"],
    visual: {
      // Swap in your real preview frame once added to public/images/work/
      // src: "/images/work/freelance-client-preview.jpg",
      src: null,
      placeholderPath: "/images/work/freelance-client-preview.jpg",
      alt: "Click1Studio and GoldenHire Consultancy preview frame",
      slotTitle: "Click1Studio / GoldenHire Frame",
      slotNote: "Placeholder for Click1Studio / GoldenHire preview frame",
      aspectLabel: "4 : 3 APERTURE",
    },
  },
  {
    id: "frontend-developer-intern",
    index: "03",
    spineLabel: "03 · INTERN",
    role: "Frontend Developer Intern",
    // TODO: Confirm "Remote / Ranchi" location wording against internship certificate
    organization: "Cognifyz Technologies · Remote / Ranchi",
    meta: "Jan 2026 – Feb 2026 · 4 Weeks",
    oneLiner:
      "Focused on reusable component architecture, layout modernization, and production delivery.",
    highlights: [
      "Built 10+ reusable React.js UI components to streamline frontend consistency.",
      "Refactored 5 legacy CSS modules into modern Flexbox and Grid layouts.",
      "Contributed to 2 production deployments and earned the Frontend Development Internship Certificate.",
    ],
    links: [],
    tags: ["React.js", "CSS Grid & Flexbox", "UI Architecture", "Production"],
    visual: {
      // Swap in your UI component or internship certificate preview once added to public/images/work/
      // src: "/images/work/cognifyz-internship.jpg",
      src: null,
      placeholderPath: "/images/work/cognifyz-internship.jpg",
      alt: "UI component library and Frontend Development Internship Certificate preview",
      slotTitle: "Component System & Certificate",
      slotNote:
        "Placeholder for UI component / internship certificate preview frame",
      aspectLabel: "4 : 3 APERTURE",
    },
  },
];
