// // serviceData.js
// // Single source of truth for the Services page, service detail pages, forms and footer.

// const THEME = {
//   primary: "rgb(116, 61, 245)",
//   secondary: "rgb(11, 182, 217)",
//   accent: "rgb(235, 73, 181)",
// };

// const COMMON_DELIVERABLES = [
//   "Complete source code (GitHub repo)",
//   "Hosted live demo URL",
//   "Setup & deployment documentation",
//   "Architecture diagram",
//   "Free 30-day bug-fix support",
// ];

// export const serviceData = [
//   {
//     id: 1,
//     // slug: "webdevelopment",
//     slug: "web-development",
//     routePath: "/Webdevelopment",
//     title: "Web Development",
//     shortTitle: "Web development",
//     tagline: "Production grade web apps",
//     heroTag: "Production-grade web apps",
//     subtitle: "Full-stack web platforms engineered like real products — fast, scalable, and beautiful.",
//     icon: "CodeXml",
//     consultationText: "Pre-filled for Web Development. We respond within 24 hours.",
//     theme: THEME,
//     features: [
//       "Custom multi-page web applications",
//       "Authentication, dashboards & admin panels",
//       "Database integration with secure APIs",
//       "Responsive design across all devices", 
//       "SEO optimization & performance tuning",
//       "Cloud deployment with CI/CD",
//     ],
//     technologies: ["React", "Next.js", "Node.js", "MongoDB", "Postgres", "TailwindCSS", "Typescript"],
//     deliverables: COMMON_DELIVERABLES,
//     steps: [
//       { step: "STEP 1", title: "Requirement", desc: "We discuss your idea, scope & goals on a free call." },
//       { step: "STEP 2", title: "Design", desc: "Wireframes & UI mockups for your approval." },
//       { step: "STEP 3", title: "Development", desc: "Iterative builds with weekly progress demos." },
//       { step: "STEP 4", title: "Testing", desc: "Cross-browser, responsive & performance testing." },
//       { step: "STEP 5", title: "Delivery", desc: "Deployment, handover & onboarding session." },
//     ],
//     faqs: [
//       { question: "Do I get the source code?", answer: "Yes — you receive the full GitHub repository with clean, documented code upon project completion." },
//       { question: "Can you deploy it for me?", answer: "Absolutely. We handle cloud deployment on Vercel, Railway, or your preferred platform at no extra charge." },
//       { question: "Will it be mobile-friendly?", answer: "Every project is built with responsive design from the ground up — tested across devices and browsers." },
//     ],
//     portfolio: [
//       { title: "SaaS Dashboard", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop", tags: ["React", "Node.js"] },
//       { title: "Learning Platform", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop", tags: ["Next.js", "MongoDB"] },
//       { title: "Crypto Trading UI", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop", tags: ["React", "WebSocket"] },
//     ],
//   },

//   {
//     id: 2,
//     // slug: "appdevelopment",
//     slug: "app-development",
//     routePath: "/Appdevelopment",
//     title: "App Development",
//     shortTitle: "App development",
//     tagline: "Cross-platform mobile apps",
//     heroTag: "Cross-platform mobile apps",
//     subtitle: "Native-feel iOS & Android apps built once, delivered fast — perfect for startups and student innovations.",
//     icon: "Smartphone",
//     consultationText: "Pre-filled for App Development. We respond within 24 hours.",
//     theme: THEME,
//     features: [
//       "Cross-platform iOS + Android builds",
//       "Push notifications & deep links",
//       "Offline-first data sync",
//       "In-app payments & subscriptions",
//       "Native device features (camera, GPS, etc.)",
//     ],
//     technologies: ["React Native", "Expo", "Firebase", "MERN", "Supabase", "TypeScript", "Redux"],
//     deliverables: COMMON_DELIVERABLES,
//     steps: [
//       { step: "STEP 1", title: "Requirement", desc: "We discuss your app idea, target users & platform needs." },
//       { step: "STEP 2", title: "Design", desc: "Mobile-first wireframes & interactive prototypes." },
//       { step: "STEP 3", title: "Development", desc: "Sprint-based builds with TestFlight / Expo previews." },
//       { step: "STEP 4", title: "Testing", desc: "Device testing across iOS & Android, performance checks." },
//       { step: "STEP 5", title: "Delivery", desc: "App store submission, handover & onboarding." },
//     ],
//     faqs: [
//       { question: "Will the app work on both iOS and Android?", answer: "Yes — we use React Native & Expo to build once and deploy to both platforms seamlessly." },
//       { question: "Can you publish it to the App Store / Play Store?", answer: "Absolutely. We handle the full submission process including assets, descriptions, and review compliance." },
//       { question: "Do I need a developer account?", answer: "You will need your own Apple Developer ($99/yr) and Google Play ($25 one-time) accounts. We guide you through the setup." },
//     ],
//     portfolio: [
//       { title: "Fitness Tracker App", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop", tags: ["React Native", "Firebase"] },
//       { title: "Social Analytics", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop", tags: ["Expo", "Supabase"] },
//     ],
//   },

//   {
//     id: 3,
//     // slug: "academicprojects",
//     slug: "academic-projects",
//     routePath: "/Academicprojects",
//     title: "Academic Projects",
//     shortTitle: "Academic projects",
//     tagline: "Major and minor final year builds",
//     heroTag: "Major & minor final year builds",
//     subtitle: "Final-year and semester projects engineered with novel ideas, clean code, documentation and viva prep.",
//     icon: "GraduationCap",
//     consultationText: "Pre-filled for Academic Projects. We respond within 24 hours.",
//     theme: THEME,
//     features: [
//       "Major & minor project end-to-end",
//       "Original problem statement & abstract",
//       "Novel algorithm or methodology",
//       "Project report + research paper draft",
//       "PPT presentation + demo video",
//     ],
//     technologies: ["Python", "Java", "AI/ML", "MERN", "Blockchain", "Django", "Flask"],
//     deliverables: COMMON_DELIVERABLES,
//     steps: [
//       { step: "STEP 1", title: "Topic Selection", desc: "We shortlist novel, evaluator-approved project ideas together." },
//       { step: "STEP 2", title: "Architecture", desc: "System design, tech stack selection & timeline planning." },
//       { step: "STEP 3", title: "Development", desc: "Full build with progress updates at each milestone." },
//       { step: "STEP 4", title: "Documentation", desc: "Report, research paper draft & PPT preparation." },
//       { step: "STEP 5", title: "Viva Prep", desc: "Mock Q&A sessions so you're confident on presentation day." },
//     ],
//     faqs: [
//       { question: "Will the project be plagiarism-free?", answer: "Yes — every project is built from scratch with an original problem statement, ensuring zero plagiarism in code and report." },
//       { question: "Can you help with the viva?", answer: "Absolutely. We conduct mock viva sessions covering the tech stack, methodology, and potential evaluator questions." },
//       { question: "How long does it take?", answer: "Typically 2–4 weeks depending on complexity. We can also accommodate urgent deadlines — just let us know." },
//     ],
//     portfolio: [
//       { title: "AI Chatbot SaaS", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop", tags: ["Next.js", "OpenAI", "Postgres"] },
//       { title: "Health Tracker", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop", tags: ["IoT", "Firebase"] },
//     ],
//   },

//   {
//     id: 4,
//     // slug: "uidesigns",
//     slug: "ui-ux-design",
//     routePath: "/Uidesigns",
//     title: "UI/UX Design",
//     shortTitle: "UI/UX design",
//     tagline: "Pixel perfect product design",
//     heroTag: "Pixel-perfect product design",
//     subtitle: "Design systems, prototypes and interfaces that look and feel like real launched products.",
//     icon: "Palette",
//     consultationText: "Pre-filled for UI/UX Design. We respond within 24 hours.",
//     theme: THEME,
//     features: [
//       "Wireframes & product strategy",
//       "Design systems & components",
//       "Interactive prototypes",
//       "Mobile & web interface design",
//       "User research & testing",
//     ],
//     technologies: ["Figma", "Framer", "Adobe XD", "Illustrator", "Lottie", "After Effects"],
//     deliverables: [
//       "Complete Figma source files",
//       "Prototype links",
//       "Design system documentation",
//       "Developer handoff assets",
//       "Free revision support",
//     ],
//     steps: [
//       { step: "STEP 1", title: "Discovery", desc: "We understand your users, brand, and product goals." },
//       { step: "STEP 2", title: "Wireframes", desc: "Low-fidelity wireframes to map out the full user flow." },
//       { step: "STEP 3", title: "Visual Design", desc: "High-fidelity screens with your brand identity applied." },
//       { step: "STEP 4", title: "Prototype", desc: "Clickable Figma prototype for stakeholder review." },
//       { step: "STEP 5", title: "Handoff", desc: "Developer-ready assets, specs & design system docs." },
//     ],
//     faqs: [
//       { question: "What tools do you design in?", answer: "Primarily Figma for UI/UX, with Framer for interactive prototypes and After Effects / Lottie for micro-animations." },
//       { question: "How many revisions are included?", answer: "All plans include unlimited revisions until you're fully satisfied with the design direction." },
//       { question: "Can you design for an existing product?", answer: "Yes — we can audit your current UI, identify pain points, and redesign specific flows or the entire product." },
//     ],
//     portfolio: [
//       { title: "Social Analytics", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop", tags: ["Figma", "Framer"] },
//       { title: "Learning Platform", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop", tags: ["Figma", "Lottie"] },
//     ],
//   },
// ];

// export default serviceData;



const THEME = {
  primary: "rgb(116, 61, 245)",
  secondary: "rgb(11, 182, 217)",
  accent: "rgb(235, 73, 181)",
};

const COMMON_DELIVERABLES = [
  "Complete source code (GitHub repo)",
  "Hosted live demo URL",
  "Setup & deployment documentation",
  "Architecture diagram",
  "Free 30-day bug-fix support",
];

export const serviceData = [
  {
    id: 1,
    slug: "web-development",
    routePath: "/services/web-development",
    number: "01",
    title: "Web Development",
    shortTitle: "Web development",
    description:
      "Full-stack websites and web applications built for performance, scalability and business growth.",
    tagline: "Production grade web apps",
    heroTag: "Production-grade web apps",
    subtitle:
      "Full-stack web platforms engineered like real products — fast, scalable, and beautiful.",
    icon: "CodeXml",
    consultationText:
      "Pre-filled for Web Development. We respond within 24 hours.",
    theme: THEME,
    features: [
      "Custom multi-page web applications",
      "Authentication, dashboards & admin panels",
      "Database integration with secure APIs",
      "Responsive design across all devices",
      "SEO optimization & performance tuning",
      "Cloud deployment with CI/CD",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "Postgres",
      "TailwindCSS",
      "Typescript",
    ],
    deliverables: COMMON_DELIVERABLES,
    steps: [
      { step: "STEP 1", title: "Requirement", desc: "We discuss your idea, scope & goals on a free call." },
      { step: "STEP 2", title: "Design", desc: "Wireframes & UI mockups for your approval." },
      { step: "STEP 3", title: "Development", desc: "Iterative builds with weekly progress demos." },
      { step: "STEP 4", title: "Testing", desc: "Cross-browser, responsive & performance testing." },
      { step: "STEP 5", title: "Delivery", desc: "Deployment, handover & onboarding session." },
    ],
    faqs: [
      {
        question: "Do I get the source code?",
        answer:
          "Yes — you receive the full GitHub repository with clean, documented code upon project completion.",
      },
      {
        question: "Can you deploy it for me?",
        answer:
          "Absolutely. We handle cloud deployment on Vercel, Railway, or your preferred platform at no extra charge.",
      },
      {
        question: "Will it be mobile-friendly?",
        answer:
          "Every project is built with responsive design from the ground up — tested across devices and browsers.",
      },
    ],
    portfolio: [
      {
        title: "SaaS Dashboard",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
        tags: ["React", "Node.js"],
      },
      {
        title: "Learning Platform",
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
        tags: ["Next.js", "MongoDB"],
      },
      {
        title: "Crypto Trading UI",
        image:
          "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop",
        tags: ["React", "WebSocket"],
      },
    ],
  },

  {
    id: 2,
    slug: "app-development",
    routePath: "/services/app-development",
    number: "02",
    title: "App Development",
    shortTitle: "App development",
    description:
      "Powerful mobile experiences that help your business connect with customers wherever they are.",
    tagline: "Cross-platform mobile apps",
    heroTag: "Cross-platform mobile apps",
    subtitle:
      "Native-feel iOS & Android apps built once, delivered fast — perfect for startups and growing businesses.",
    icon: "Smartphone",
    consultationText:
      "Pre-filled for App Development. We respond within 24 hours.",
    theme: THEME,
    features: [
      "Cross-platform iOS + Android builds",
      "Push notifications & deep links",
      "Offline-first data sync",
      "In-app payments & subscriptions",
      "Native device features (camera, GPS, etc.)",
    ],
    technologies: [
      "React Native",
      "Expo",
      "Firebase",
      "MERN",
      "Supabase",
      "TypeScript",
      "Redux",
    ],
    deliverables: COMMON_DELIVERABLES,
    steps: [
      { step: "STEP 1", title: "Requirement", desc: "We discuss your app idea, target users & platform needs." },
      { step: "STEP 2", title: "Design", desc: "Mobile-first wireframes & interactive prototypes." },
      { step: "STEP 3", title: "Development", desc: "Sprint-based builds with TestFlight / Expo previews." },
      { step: "STEP 4", title: "Testing", desc: "Device testing across iOS & Android, performance checks." },
      { step: "STEP 5", title: "Delivery", desc: "App store submission, handover & onboarding." },
    ],
    faqs: [
      {
        question: "Will the app work on both iOS and Android?",
        answer:
          "Yes — we use React Native & Expo to build once and deploy to both platforms seamlessly.",
      },
      {
        question: "Can you publish it to the App Store / Play Store?",
        answer:
          "Absolutely. We handle the full submission process including assets, descriptions, and review compliance.",
      },
      {
        question: "Do I need a developer account?",
        answer:
          "You will need your own Apple Developer ($99/yr) and Google Play ($25 one-time) accounts. We guide you through the setup.",
      },
    ],
    portfolio: [
      {
        title: "Fitness Tracker App",
        image:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
        tags: ["React Native", "Firebase"],
      },
      {
        title: "Social Analytics",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
        tags: ["Expo", "Supabase"],
      },
    ],
  },

  {
    id: 3,
    slug: "academic-projects",
    routePath: "/services/academic-projects",
    number: "03",
    title: "Academic Projects",
    shortTitle: "Academic projects",
    description:
      "End-to-end academic projects with original ideas, clean implementation, documentation and presentation support.",
    tagline: "Major and minor final year builds",
    heroTag: "Major & minor final year builds",
    subtitle:
      "Final-year and semester projects engineered with novel ideas, clean code, documentation and viva prep.",
    icon: "GraduationCap",
    consultationText:
      "Pre-filled for Academic Projects. We respond within 24 hours.",
    theme: THEME,
    features: [
      "Major & minor project end-to-end",
      "Original problem statement & abstract",
      "Novel algorithm or methodology",
      "Project report + research paper draft",
      "PPT presentation + demo video",
    ],
    technologies: [
      "Python",
      "Java",
      "AI/ML",
      "MERN",
      "Blockchain",
      "Django",
      "Flask",
    ],
    deliverables: COMMON_DELIVERABLES,
    steps: [
      { step: "STEP 1", title: "Topic Selection", desc: "We shortlist novel, evaluator-approved project ideas together." },
      { step: "STEP 2", title: "Architecture", desc: "System design, tech stack selection & timeline planning." },
      { step: "STEP 3", title: "Development", desc: "Full build with progress updates at each milestone." },
      { step: "STEP 4", title: "Documentation", desc: "Report, research paper draft & PPT preparation." },
      { step: "STEP 5", title: "Viva Prep", desc: "Mock Q&A sessions so you're confident on presentation day." },
    ],
    faqs: [
      {
        question: "Will the project be plagiarism-free?",
        answer:
          "Yes — every project is built from scratch with an original problem statement, ensuring zero plagiarism in code and report.",
      },
      {
        question: "Can you help with the viva?",
        answer:
          "Absolutely. We conduct mock viva sessions covering the tech stack, methodology, and potential evaluator questions.",
      },
      {
        question: "How long does it take?",
        answer:
          "Typically 2–4 weeks depending on complexity. We can also accommodate urgent deadlines — just let us know.",
      },
    ],
    portfolio: [
      {
        title: "AI Chatbot SaaS",
        image:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
        tags: ["Next.js", "OpenAI", "Postgres"],
      },
      {
        title: "Health Tracker",
        image:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
        tags: ["IoT", "Firebase"],
      },
    ],
  },

  {
    id: 4,
    slug: "ui-ux-design",
    routePath: "/services/ui-ux-design",
    number: "04",
    title: "UI/UX Design",
    shortTitle: "UI/UX design",
    description:
      "Thoughtful digital interfaces that combine beautiful visuals with intuitive user journeys.",
    tagline: "Pixel perfect product design",
    heroTag: "Pixel-perfect product design",
    subtitle:
      "Design systems, prototypes and interfaces that look and feel like real launched products.",
    icon: "Palette",
    consultationText:
      "Pre-filled for UI/UX Design. We respond within 24 hours.",
    theme: THEME,
    features: [
      "Wireframes & product strategy",
      "Design systems & components",
      "Interactive prototypes",
      "Mobile & web interface design",
      "User research & testing",
    ],
    technologies: [
      "Figma",
      "Framer",
      "Adobe XD",
      "Illustrator",
      "Lottie",
      "After Effects",
    ],
    deliverables: [
      "Complete Figma source files",
      "Prototype links",
      "Design system documentation",
      "Developer handoff assets",
      "Free revision support",
    ],
    steps: [
      { step: "STEP 1", title: "Discovery", desc: "We understand your users, brand, and product goals." },
      { step: "STEP 2", title: "Wireframes", desc: "Low-fidelity wireframes to map out the full user flow." },
      { step: "STEP 3", title: "Visual Design", desc: "High-fidelity screens with your brand identity applied." },
      { step: "STEP 4", title: "Prototype", desc: "Clickable Figma prototype for stakeholder review." },
      { step: "STEP 5", title: "Handoff", desc: "Developer-ready assets, specs & design system docs." },
    ],
    faqs: [
      {
        question: "What tools do you design in?",
        answer:
          "Primarily Figma for UI/UX, with Framer for interactive prototypes and After Effects / Lottie for micro-animations.",
      },
      {
        question: "How many revisions are included?",
        answer:
          "All plans include unlimited revisions until you're fully satisfied with the design direction.",
      },
      {
        question: "Can you design for an existing product?",
        answer:
          "Yes — we can audit your current UI, identify pain points, and redesign specific flows or the entire product.",
      },
    ],
    portfolio: [
      {
        title: "Social Analytics",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
        tags: ["Figma", "Framer"],
      },
      {
        title: "Learning Platform",
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
        tags: ["Figma", "Lottie"],
      },
    ],
  },
];

export default serviceData;
