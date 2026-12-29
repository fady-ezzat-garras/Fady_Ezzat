export const CV_PATH = "/Fady_Ezzat_Full_Stack_CV.pdf";

export const profile = {
  name: "Fady Ezzat",
  fullName: "Fady Ezzat Garras Wassef",
  title: "Full-Stack Software Engineer",
  stackLine: "React · Next.js · Node.js · SaaS & E-commerce",
  location: "Assiut, Egypt",
  email: "fadyezzat321@gmail.com",
  phone: "+20 127 325 1511",
  phoneHref: "tel:+201273251511",
  whatsapp: "https://wa.me/201273251511",
  linkedin: "https://www.linkedin.com/in/fady-ezzat-garras/",
  github: "https://github.com/fady-ezzat-garras",
  summary:
    "Full-Stack Software Engineer who designs, builds and ships SaaS products for e-commerce brands in Saudi Arabia and the GCC. Built two live products in the Opex family, both integrated with Salla and Zid: Opex Loyalty, a loyalty and predictive-retention platform, and Opex Engagement (Wahhed), an AI-assisted omnichannel support and marketing workspace for WhatsApp, Instagram, TikTok and X. Strong in React/Next.js, Node.js/Firebase and PHP/Laravel, third-party integrations and Arabic/RTL-first UX, and applies Generative AI to real workflows. Also an External Instructor at ITI and NTI, teaching freelancing: profiles, proposals, pricing, negotiation, and client communication.",
  shortPitch:
    "I build SaaS and e-commerce products end-to-end — loyalty, predictive retention, and AI engagement merchants actually use.",
  cvUrl: CV_PATH,
  galleryUrls: ["/profile.jpeg"],
  education: [
    {
      school: "ITI — Open-Source Track Professional Diploma",
      detail: "9-Month Professional Diploma · Assiut Branch",
      period: "10/2024 – 06/2025",
    },
    {
      school: "ITI — Software Development Fundamentals",
      detail: "3-Month program · Sohag Branch",
      period: "05/2024 – 10/2024",
    },
    {
      school: "Faculty of Specific Education — Information Technology",
      detail: "Bachelor's Degree · Grade: Very Good",
      period: "06/2018 – 06/2022",
    },
  ],
};

export const experience = [
  {
    company: "Opex Loyalty & Opex Engagement",
    role: "Full-Stack Software Engineer · Full-time contract",
    period: "Dec 2025 – Present",
    location: "Remote · KSA / GCC",
    stack: "React · Next.js · Node.js · Firebase · Salla · Zid · WhatsApp API",
    points: [
      "Designed and built Opex Loyalty (useopex.com): configurable points/cashback, Bronze/Gold/Platinum tiers, referral leaderboard, and rewards for birthdays, reviews and social follows.",
      "Engineered predictive Smart Campaigns that model each customer's consumption cycle, plus abandoned-cart, win-back, churn-recovery and points-expiry automations.",
      "Built RFM-style customer segments, merchant tools (import/export, bulk points, audit logs), gamification (wheel-of-fortune, memory cards), and a bilingual embeddable storefront widget.",
      "Integrated Salla, Zid, Shopify, Odoo POS, Mailchimp, Klaviyo, Taqnyat, Twilio and WhatsApp (Meta Cloud API) with 41 SMS, email and WhatsApp notification templates.",
      "Built Opex Engagement / Wahhed (engagement.useopex.com): unified inbox for WhatsApp, Instagram, TikTok, X, Messenger and Telegram with ticketing and CRM.",
      "Developed the AI layer — WhatsApp flow chatbot with human handoff, knowledge base (up to 1M characters) powering smart replies — plus visual workflow builder, broadcasts and analytics.",
    ],
  },
  {
    company: "Freelance · Mostaql & Khamsat",
    role: "Full-Stack & Salla Theme Developer",
    period: "Dec 2022 – Nov 2025",
    location: "Remote",
    stack: "Salla · WooCommerce · WordPress · Custom Themes",
    points: [
      "Delivered 5 custom Salla store themes and a multi-vendor WooCommerce/WordPress marketplace from design to launch.",
      "Rated 5.0/5 in every Mostaql review category with 100% project completion and repeat business from the same client.",
      "Focused on conversion-ready storefronts, RTL support, and merchant-facing customization for GCC e-commerce.",
    ],
  },
  {
    company: "External Instructor – ITI & NTI",
    role: "Information Technology Institute & National Telecommunication Institute",
    period: "Present",
    location: "Egypt",
    stack: "Freelancing · Profiles · Proposals · Pricing · Negotiation · Client communication",
    points: [
      "Train and mentor aspiring freelancers on the full client cycle at the Information Technology Institute (ITI) and National Telecommunication Institute (NTI).",
      "Teach freelancing profiles on Mostaql, Khamsat, Upwork and Fiverr, plus proposals, pricing, negotiation, and client communication.",
    ],
  },
];

export const projects = [
  {
    title: "Opex Loyalty",
    period: "2025",
    stack: ["React", "Next.js", "Node.js", "Firebase", "Salla", "Zid", "Shopify"],
    description:
      "Loyalty and predictive-retention SaaS for GCC e-commerce. Points/cashback engine, tiers, referral leaderboard, RFM segments, Smart Campaigns, 41 notification templates, and a bilingual embeddable storefront widget — integrated with Salla, Zid, Shopify and more.",
    href: "https://useopex.com/",
    links: [
      { label: "Live", href: "https://useopex.com/" },
      { label: "Merchant Dashboard", href: "https://dashboard.useopex.com/" },
    ],
  },
  {
    title: "Opex Engagement (Wahhed)",
    period: "2025",
    stack: ["React", "Next.js", "AI", "WhatsApp", "Salla", "Zid"],
    description:
      "AI-assisted omnichannel support and marketing workspace. Unified inbox across WhatsApp, Instagram, TikTok, X, Messenger and Telegram; knowledge-base smart replies; visual workflow builder; broadcasts; Salla/Zid sync; analytics and team roles.",
    href: "https://engagement.useopex.com/",
    links: [{ label: "Live", href: "https://engagement.useopex.com/" }],
  },
  {
    title: "CyberLearn AI",
    period: "2025",
    stack: ["Laravel", "React", "Vite", "Tailwind CSS", "Multi-Agent AI"],
    description:
      "Bilingual Arabic/English (RTL) cybersecurity learning platform built end-to-end: lessons, quizzes, curated videos, learner progress, and a multi-agent AI mentor (Guide, Tutor, Video) with hardened auth and rate limiting.",
    href: "https://cyber.codexai.systems/",
    links: [{ label: "Live", href: "https://cyber.codexai.systems/" }],
  },
  {
    title: "Ofoq Themes Series",
    period: "2025",
    stack: ["Salla", "Twig", "Tailwind CSS", "RTL", "SEO"],
    description:
      "Modular multipurpose Salla theme codebase powering industry editions (Fashion & Apparel, Gaming & Digital Cards). Optimized for speed, SEO and mobile-first RTL for GCC merchants.",
    href: "https://salla.design/dev-sazzjmvvlphoa5yi?utm_source=dashboard&identifier=773033357",
    links: [
      {
        label: "Fashion Demo",
        href: "https://salla.design/dev-sazzjmvvlphoa5yi?utm_source=dashboard&identifier=773033357",
      },
      {
        label: "Gaming Demo",
        href: "https://demostore.salla.sa/dev-ps2watjldoasfobh/?expires=1775283780&identifier=497626944&signature=515be3410a3aa219d74f57051e8df5b2413b18298df985d399f5e1dbad94bac4",
      },
    ],
  },
  {
    title: "Dibla — Gold & Jewelry Marketplace",
    period: "2025",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO", "OpenAI", "Stripe"],
    description:
      "Top front-end contributor (99 commits) on an AI-enabled gold-shop marketplace: shop, product, booking and admin pages, OpenAI product descriptions, chat UI, role-based access, Stripe activation and Arabic localization.",
    href: "https://gold-frontend-pi.vercel.app/",
    links: [
      { label: "Live Demo", href: "https://gold-frontend-pi.vercel.app/" },
      {
        label: "Frontend Repo",
        href: "https://github.com/mohamed8112001/Gold-Frontend",
      },
      {
        label: "Backend Repo",
        href: "https://github.com/mohamed8112001/Gold-Backend",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Front-End",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "Tailwind CSS",
      "shadcn/ui",
      "i18next (Arabic/RTL)",
    ],
  },
  {
    title: "Back-End",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "PHP / Laravel",
      "Firebase (Firestore, Auth, Functions)",
      "Socket.IO",
      "REST APIs",
      "OpenAI API",
      "Stripe",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL", "SQL", "Firebase Realtime DB"],
  },
  {
    title: "E-commerce & SaaS",
    items: [
      "Salla / Zid / Shopify",
      "WooCommerce / WordPress",
      "WhatsApp Business API",
      "Storefront widgets",
      "Marketing automation",
      "SaaS architecture",
    ],
  },
  {
    title: "Engineering",
    items: [
      "Component-based architecture",
      "Performance & SEO",
      "Front-end security",
      "Git & GitHub",
      "Linux / Bash",
      "Vercel",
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
