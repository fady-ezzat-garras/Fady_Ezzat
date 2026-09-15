export const profile = {
  name: "Fady Ezzat",
  fullName: "Fady Ezzat Garras Wassef",
  title: "Full-Stack Developer",
  stackLine: "TypeScript · React/Next.js · Node.js · Angular",
  location: "Assiut, Egypt",
  email: "fadyezzat321@gmail.com",
  phone: "+20 127 325 1511",
  phoneHref: "tel:+201273251511",
  whatsapp: "https://wa.me/201273251511",
  linkedin: "https://www.linkedin.com/in/fady-ezzat-garras/",
  github: "https://github.com/fady-ezzat-garras",
  summary:
    "Software Engineer focused on SaaS and e-commerce systems. Strong foundation in TypeScript, asynchronous programming, and scalable frontend architecture. Designed and built Opex Loyalty, an engagement platform with a gamification engine and widget system for regional e-commerce (Salla/Zid). Expert in end-to-end system design, campaign automation, and performance optimization — solving business challenges with clean code regardless of the tech stack.",
  shortPitch:
    "I build SaaS and e-commerce products end-to-end — from gamification engines and storefront widgets to dashboards merchants actually use.",
  cvUrl: "",
  galleryUrls: ["/profile.jpeg"],
  education: [
    {
      school: "ITI — Open-Source Track Professional Diploma",
      detail: "9-Month Professional Diploma · Assiut Branch",
      period: "10/2024 – 07/2025",
    },
    {
      school: "ITI — Software Development Fundamentals",
      detail: "3-Month program · Sohag Branch",
      period: "05/2024 – 09/2024",
    },
    {
      school: "Faculty of Specific Education — Information Technology",
      detail: "Bachelor Degree · Grade: Very Good",
      period: "06/2018 – 06/2022",
    },
  ],
};

export const experience = [
  {
    company: "Information Technology Institute (ITI)",
    role: "External Instructor",
    period: "10/2025 – Present",
    location: "Egypt",
    stack: "TypeScript · JavaScript (ES6+) · Frontend Architecture",
    points: [
      "Deliver intensive Frontend training focused on TypeScript, JavaScript (ES6+), and architectural best practices.",
      "Lead technical workshops and deep code reviews to strengthen engineering thinking and problem-solving.",
      "Translate complex concepts (state management, component lifecycle, reactive programming) into practical modules.",
      "Help aspiring developers bridge academic learning with industry standards for scalable web apps.",
    ],
  },
  {
    company: "Freelance · Khamsat & Mostaql",
    role: "Full-Stack Developer",
    period: "01/2025 – Present",
    location: "Remote · Egypt",
    stack: "Salla · WooCommerce · WordPress · Custom Themes",
    points: [
      "Delivered multiple custom Salla theme design and development projects on Khamsat and Mostaql with strong client reviews.",
      "Built a multi-vendor online store with WooCommerce and WordPress for a Mostaql client.",
      "Focused on conversion-ready storefronts, RTL support, and merchant-facing customization for GCC e-commerce.",
    ],
  },
];

export const projects = [
  {
    title: "Opex Loyalty",
    period: "2025",
    stack: ["Node.js", "React", "Next.js", "Salla", "Zid"],
    description:
      "B2B SaaS for customer retention via gamification and automated engagement. Built a modular gamification engine (missions, rewards, tiers), Salla/Zid integrations with real-time sync, a merchant dashboard, and a lightweight storefront widget that does not hurt page performance.",
  },
  {
    title: "Ofoq Themes Series",
    period: "2025",
    stack: ["Salla", "SaaS Themes", "RTL", "Performance"],
    description:
      "Premium multipurpose SaaS e-commerce themes on Salla (including Fashion & Apparel and Gaming/Digital Cards). Modular customization engine, mobile-first performance, SEO, and RTL support tailored to the GCC market.",
  },
  {
    title: "Dibla Smart AI",
    period: "2025",
    stack: ["AI", "Chatbots", "Frontend", "Backend"],
    description:
      "Participated in building an electronic platform for gold shops using AI and chatbots — covering frontend and backend delivery.",
    href: "https://github.com/mohamed8112001/Gold-Frontend",
  },
  {
    title: "Laravel CMS (CRUD)",
    period: "2024",
    stack: ["Laravel", "PHP", "MySQL"],
    description:
      "Laravel content management app with CRUD workflows and encrypted password security; used by 15+ content creators.",
  },
];

export const skillGroups = [
  {
    title: "Front-End",
    items: [
      "TypeScript",
      "Angular (v12+)",
      "React",
      "Next.js",
      "RxJS & Reactive Programming",
      "State Management",
      "UI/UX Collaboration",
    ],
  },
  {
    title: "Back-End",
    items: [
      "Node.js",
      "Firebase (Firestore, Auth, Functions)",
      "PHP / Laravel",
      "Python",
      "REST APIs",
      "SaaS Architecture",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "Firebase Realtime DB", "MySQL", "SQL"],
  },
  {
    title: "Core Engineering",
    items: [
      "Component-Based Architecture",
      "Frontend Security & Performance",
      "Campaign Automation",
      "E-commerce Integrations (Salla / Zid)",
      "RTL & GCC Markets",
    ],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
