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
  mostaql: "https://mostaql.com/u/FadyEzzat_foda",
  khamsat: "https://khamsat.com/user/fadyezzat321",
  languages: "Arabic — Native · English — Intermediate (B1)",
  militaryService: "Completed",
  summary:
    "Full-Stack Software Engineer who designs, builds and ships SaaS products for e-commerce brands in Saudi Arabia and the GCC. Built two live products in the Opex family, both integrated with Salla and Zid: Opex Loyalty, a loyalty and predictive-retention platform, and Opex Engagement (Wahhed), an AI-assisted omnichannel support and marketing workspace for WhatsApp, Instagram, TikTok and X. Strong in React/Next.js, Node.js/Firebase and PHP/Laravel, third-party integrations and Arabic/RTL-first UX, and applies Generative AI to real workflows. Also an External Instructor at ITI and NTI, teaching freelancing: profiles, proposals, pricing, negotiation, and client communication.",
  shortPitch:
    "I build SaaS and e-commerce products end-to-end — loyalty, predictive retention, and AI engagement merchants actually use.",
  cvUrl: CV_PATH,
  galleryUrls: ["/profile.jpeg"],
  education: [
    {
      school: "ITI — Open-Source Track Professional Diploma",
      detail: "Open Source Applications Development · Assiut Branch",
      period: "10/2024 – 06/2025",
    },
    {
      school: "ITI — Software Development Fundamentals",
      detail: "Fundamentals Track · 19 May 2024 – 10 Oct 2024 · Sohag Branch",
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
    company: "Opex",
    role: "Full-Stack Software Engineer · Full-time contract",
    period: "Dec 2025 – Present",
    location: "Remote · KSA / GCC",
    stack: "React · Next.js · Node.js · Firebase · Salla · Zid · WhatsApp API",
    points: [
      "Built Opex Loyalty (useopex.com): configurable points and cashback, Bronze-to-Platinum tiers, referral leaderboard, and rewards for birthdays, reviews and social follows.",
      "Engineered predictive Smart Campaigns that model each customer's consumption cycle, plus abandoned-cart, win-back, churn-recovery and points-expiry automations.",
      "Built RFM-style customer segments, merchant tools (import/export, bulk points, audit logs), gamification, and a bilingual embeddable storefront widget.",
      "Integrated Salla, Zid, Shopify (beta), Odoo POS, Mailchimp, Klaviyo, Taqnyat, Twilio and WhatsApp (Meta Cloud API), with bilingual SMS, email and WhatsApp templates.",
      "Built Opex Engagement / Wahhed (engagement.useopex.com), live as وحّد: one inbox for WhatsApp, Instagram, TikTok, X, Messenger and Telegram, with assignment, tickets and saved replies.",
      "Developed the AI layer — a WhatsApp chatbot with order tracking and human handoff, plus knowledge-base replies — and visual workflows, WhatsApp campaigns, social publishing and analytics.",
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
      "Client profiles: mostaql.com/u/FadyEzzat_foda and khamsat.com/user/fadyezzat321.",
      "Focused on conversion-ready storefronts, RTL support, and merchant-facing customization for GCC e-commerce.",
    ],
  },
  {
    company: "Information Technology Institute & National Telecommunication Institute",
    role: "External Instructor",
    period: "Oct 2025 – Present",
    location: "Egypt",
    stack: "Freelancing · Profiles · Proposals · Pricing · Negotiation · Client communication",
    points: [
      "Currently teaching at both the Information Technology Institute (ITI) and the National Telecommunication Institute (NTI).",
      "Teach freelancing profiles on Mostaql, Khamsat, Upwork and Fiverr, plus proposals, pricing, negotiation, and client communication.",
    ],
  },
];

export const projects = [
  {
    title: "Opex Loyalty",
    period: "2025 – Present",
    stack: ["React", "Next.js", "Node.js", "Firebase", "Salla", "Zid", "Shopify", "Odoo POS"],
    description:
      "Bilingual loyalty and retention SaaS for online merchants, especially in Saudi Arabia and the GCC. A connected Salla, Zid, Shopify beta, or Odoo POS store turns purchases into points, cashback, tiers, and rewards, while automated campaigns recover abandoned carts and bring customers back over email, SMS, and WhatsApp.",
    features: [
      {
        title: "Loyalty engine",
        items: [
          "Configurable order cashback, points per currency unit, minimum order amount, point expiry, and pending points.",
          "Cart redemption, plus rewards for fixed discounts, percentage discounts, and free shipping.",
          "Reward rules by product, category, brand, customer type, date range, and a per-order reward cap.",
        ],
      },
      {
        title: "Tiers, referrals, and earning",
        items: [
          "Arabic and English tiers with point ranges, multipliers, a default tier, and tier statistics.",
          "Extra earning for birthdays, product or store reviews, and social follows across major platforms.",
          "Two-sided referrals with unique codes, referral tracking, and a leaderboard of top referrers.",
        ],
      },
      {
        title: "Retention automation",
        items: [
          "Abandoned-cart, win-back, churn-recovery, retargeting, first-order anniversary, and points-expiry campaigns.",
          "Smart Campaigns that remind a customer near the expected time of a repeat purchase.",
          "Segment-based sends with audience preview, so each customer receives a rule once.",
        ],
      },
      {
        title: "Merchant operations",
        items: [
          "Dynamic and manual customer segments, customer profiles, bulk point adjustments, and CSV or Excel import.",
          "Games with prize probabilities and play limits: memory cards, spin the wheel, and mystery box.",
          "Revenue, redemption, tier, and campaign reports, plus a bilingual storefront widget merchants can brand.",
          "Separate integration layers for Salla, Zid, Shopify, and Odoo POS, with Mailchimp, Klaviyo, Taqnyat, Twilio, and WhatsApp via Meta Cloud API.",
          "Team permissions per module and an activity log for merchant actions and point changes.",
        ],
      },
    ],
    href: "https://useopex.com/",
    links: [
      { label: "Live", href: "https://useopex.com/" },
      { label: "Merchant Login", href: "https://dashboard.useopex.com/login" },
    ],
    screenshots: [
      {
        src: "/projects/opex/tiers.png",
        alt: "Opex Loyalty customer tiers with Bronze, Gold, and Platinum levels",
        caption: "Customer tiers",
      },
      {
        src: "/projects/opex/cashback.png",
        alt: "Opex Loyalty cashback and points settings",
        caption: "Cashback and points",
      },
      {
        src: "/projects/opex/integrations.png",
        alt: "Opex Loyalty integrations for Salla, Zid, Shopify, Klaviyo, Mailchimp, Odoo POS, WhatsApp, and Taqnyat",
        caption: "Integrations",
      },
      {
        src: "/projects/opex/widget.png",
        alt: "Opex Loyalty storefront widget content editor with live preview",
        caption: "Storefront widget",
      },
      {
        src: "/projects/opex/widget-interface.png",
        alt: "Opex Loyalty widget interface, colors, and preview",
        caption: "Widget interface",
      },
      {
        src: "/projects/opex/automation.png",
        alt: "Opex Loyalty automation rules and campaign report",
        caption: "Automations",
      },
      {
        src: "/projects/opex/games.png",
        alt: "Opex Loyalty gamification settings for storefront games",
        caption: "Games",
      },
      {
        src: "/projects/opex/notifications.png",
        alt: "Opex Loyalty SMS and WhatsApp notification templates",
        caption: "Notification templates",
      },
      {
        src: "/projects/opex/rewards.png",
        alt: "Opex Loyalty customer reward rules and point values",
        caption: "Customer rewards",
      },
      {
        src: "/projects/opex/dashboard.png",
        alt: "Opex Loyalty merchant control panel with loyalty metrics and setup checklist",
        caption: "Control panel",
      },
    ],
  },
  {
    title: "Opex Engagement (Wahhed)",
    period: "2025 – Present",
    stack: ["React", "Next.js", "AI", "WhatsApp", "Salla", "Zid"],
    description:
      "Bilingual customer-engagement workspace for merchant teams, live as Wahhed / وحّد. It collects WhatsApp, Instagram, Messenger, Telegram, TikTok, and X conversations in one inbox, then adds ticketing, social publishing, campaigns, and AI-assisted replies connected to Salla and Zid.",
    features: [
      {
        title: "Inbox and support",
        items: [
          "Unified inbox for customer messages across WhatsApp, Instagram, TikTok, X, Facebook Messenger, and Telegram.",
          "Conversation assignment, ownership, and private team notes, so each customer has a responsible agent.",
          "Support tickets with priority, category, status, and assignee, plus saved replies with customer and order variables.",
        ],
      },
      {
        title: "Bot and AI replies",
        items: [
          "WhatsApp chatbot with a welcome message, branching menu buttons, order tracking, and a fallback reply.",
          "Human handoff when the customer needs an agent, including a transfer message and a waiting reply.",
          "Knowledge-base smart replies and an AI chat widget for connected Salla and Zid storefronts.",
        ],
      },
      {
        title: "Marketing and social",
        items: [
          "WhatsApp campaigns using approved templates, with send history, status, and preview.",
          "Visual workflows triggered by messages, conversations, tags, orders, contacts, webhooks, or a schedule.",
          "Multi-account publishing, drafts, a content calendar, platform-specific post settings, comments, and ad accounts.",
        ],
      },
      {
        title: "Workspace and reporting",
        items: [
          "Workspace dashboard for conversations, response activity, channel performance, and items that need attention.",
          "Analytics for inbox response times, outbound message sources, social reach, and best posting times.",
          "Salla and Zid sync, channel connection controls, owner/admin/member roles, and monthly or yearly plans.",
        ],
      },
    ],
    href: "https://engagement.useopex.com/",
    links: [{ label: "Live", href: "https://engagement.useopex.com/" }],
    screenshots: [
      {
        src: "/projects/wahhed/dashboard.png",
        alt: "Wahhed home dashboard with conversations, channels, and team workload",
        caption: "Home dashboard",
      },
      {
        src: "/projects/wahhed/channels.png",
        alt: "Wahhed channel connections for WhatsApp, Instagram, Facebook, TikTok, Telegram, X, Google, Meta, and LinkedIn",
        caption: "Channels",
      },
      {
        src: "/projects/wahhed/platforms.png",
        alt: "Wahhed social platforms page with published posts and engagement counts",
        caption: "Platforms",
      },
      {
        src: "/projects/wahhed/bot.png",
        alt: "Wahhed bot settings with a test conversation and reply controls",
        caption: "Bot",
      },
    ],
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
    href: "https://demostore.salla.sa/dev-ps2watjldoasfobh/",
    links: [
      {
        label: "Fashion Demo",
        href: "https://demostore.salla.sa/dev-ps2watjldoasfobh/",
      },
      {
        label: "Gaming Demo",
        href: "https://demostore.salla.sa/dev-sazzjmvvlphoa5yi/",
      },
    ],
  },
  {
    title: "Dibla — Gold & Jewelry Marketplace",
    period: "2025",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO", "OpenAI", "Stripe"],
    description:
      "Team project. Top front-end contributor (99 commits) on an AI-enabled gold-shop marketplace: shop, product, booking and admin pages, OpenAI product descriptions, chat UI, role-based access, Stripe activation and Arabic localization. Backend work was shared across the team.",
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
      "HTML5 / CSS3",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form / Zod",
      "i18next (Arabic/RTL)",
      "Vite",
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
      "JWT & Google OAuth",
      "OpenAI API",
      "Stripe",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL", "Firebase Realtime DB"],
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
