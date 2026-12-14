export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
  routeHref?: string;
}

export interface Venture {
  slug: string;
  index: string;
  name: string;
  category: string;
  filterGroup: "EdTech & AI" | "DeepTech & Security" | "IoT & Hardware" | "Esports & Community";
  title: string;
  shortDescription: string;
  overview: string;
  focusAreas: string[];
  visualDirection: string;
  image: string;
  imageAlt: string;
  stageNote: string;
  disclaimer?: string;
}

export interface ExperienceCategory {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface AchievementItem {
  index: string;
  title: string;
  category: string;
  description: string;
  highlights?: string[];
  partners?: {
    name: string;
    context: string;
  }[];
  imagePlaceholderNote: string;
}

export interface SocialLinkItem {
  id: "linkedin" | "email" | "company";
  label: string;
  displayValue: string;
  href: string | null;
  isPlaceholder: boolean;
  external?: boolean;
}

export const SITE_CONFIG = {
  // Set NEXT_PUBLIC_SITE_URL in production (e.g. https://venkatnalla.in)
  canonicalUrlPlaceholder:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://venkatnalla.example.com"),
  title: "Venkat Nalla | Founder & CEO | Work Wizards Innovations Pvt. Ltd.",
  description:
    "Official executive portfolio of Venkat Nalla, Founder & CEO and Director of Work Wizards Innovations Pvt. Ltd. Building technology ventures across EdTech, Artificial Intelligence, DeepTech, AI Data Protection, Supply Chain Intelligence, and IoT.",
  ogImage: {
    url: "/images/og-portrait.jpg",
    width: 1200,
    height: 630,
    alt: "Venkat Nalla — Founder & CEO & Director, Work Wizards Innovations Pvt. Ltd.",
  },
  monogram: "VN.",
};

export const BRAND_IDENTITY = {
  name: "Venkat Nalla",
  monogram: "VN.",
  designations: [
    "Founder & CEO",
    "Director",
    "Technology Entrepreneur",
    "Product Builder",
  ],
  heroRolesLine: "FOUNDER & CEO  |  DIRECTOR  |  TECHNOLOGY ENTREPRENEUR",
  company: "Work Wizards Innovations Pvt. Ltd.",
  companyShort: "Work Wizards Innovations",
  companyWebsite: "https://wwi.org.in",
  location: "India",
  primaryStatement:
    "Building technology ventures. Driving innovation. Creating impact.",
  supportingStatement:
    "I am a technology entrepreneur passionate about building meaningful products, exploring emerging technologies, and transforming ambitious ideas into practical solutions.",
  secondaryStatement:
    "As the Founder & CEO of Work Wizards Innovations Pvt. Ltd., I focus on product innovation, technology strategy, business development, research, and building teams that turn possibilities into reality.",
  portrait: {
    src: "/images/venkat-nalla-portrait.jpeg",
    alt: "Venkat Nalla — Founder & CEO of Work Wizards Innovations Pvt. Ltd.",
    replaceableHint: "public/images/venkat-nalla-portrait.jpeg",
    caption: "Venkat Nalla — Founder & CEO, Work Wizards Innovations Pvt. Ltd.",
  },
  positioningThemes: [
    "Entrepreneurship & Leadership",
    "EdTech & AI-Powered Education",
    "DeepTech & Intelligent Applications",
    "AI Security & Data Privacy",
    "Supply Chain Intelligence",
    "IoT & Emerging Technologies",
    "Startup Ecosystem & Collaborations",
  ],
};

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Ventures", href: "/#ventures", sectionId: "ventures", routeHref: "/ventures" },
  { label: "Experience", href: "/#experience", sectionId: "experience", routeHref: "/experience" },
  { label: "Achievements", href: "/#achievements", sectionId: "achievements" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const ABOUT_CONTENT = {
  heading: "ABOUT ME",
  subheading: "An entrepreneur driven by ideas, innovation and execution.",
  paragraphs: [
    "My journey revolves around one belief: technology becomes meaningful when it solves real problems.",
    "I am Venkat Nalla, Founder & CEO and Director of Work Wizards Innovations Pvt. Ltd. I work across entrepreneurship, product development, artificial intelligence, research, and technology-driven initiatives.",
    "Through my entrepreneurial journey, I have been involved in building products, leading multidisciplinary teams, organizing technology initiatives, and collaborating with institutions and industry communities.",
    "I enjoy working at the intersection of business and technology — from identifying opportunities and defining product vision to coordinating execution and building solutions that create value.",
    "My goal is to build impactful technology ventures, create opportunities for emerging talent, and contribute to the evolving technology ecosystem.",
  ],
  personalStatement:
    "At the intersection of strategy, product thinking, and disciplined execution.",
};

export const LEADERSHIP_CONTENT = {
  heading: "LEADERSHIP & ENTREPRENEURSHIP",
  company: "Work Wizards Innovations Pvt. Ltd.",
  designation: "Founder & CEO | Director",
  description:
    "Work Wizards Innovations is a technology and research-focused company working towards building innovative digital products, intelligent solutions, and opportunities for the next generation of technology professionals.",
  responsibilities: [
    "Defining company vision, business strategy and long-term direction.",
    "Driving product ideation, planning and development.",
    "Leading technology and research initiatives.",
    "Building and managing multidisciplinary teams.",
    "Developing institutional and industry collaborations.",
    "Organizing technical events and innovation programs.",
    "Exploring emerging opportunities across AI, EdTech and DeepTech.",
  ],
  philosophy: "Build with purpose. Innovate with intent. Grow together.",
  companyWebsite: "https://wwi.org.in",
  logoPlaceholderNote: "Replaceable company emblem (WWI.)",
};

export const VENTURE_FILTERS = [
  "All",
  "EdTech & AI",
  "DeepTech & Security",
  "IoT & Hardware",
  "Esports & Community",
] as const;

export const VENTURES_CONTENT = {
  heading: "VENTURES & INNOVATIONS",
  subheading:
    "Building solutions across education, artificial intelligence and emerging technologies.",
  stageDisclosure:
    "Venture initiatives span active exploration, architecture, and development stages under Work Wizards Innovations.",
};

export const VENTURES: Venture[] = [
  {
    slug: "knora",
    index: "01",
    name: "KNORA",
    category: "EdTech | AI-Powered Education",
    filterGroup: "EdTech & AI",
    title: "KNORA — AI-Powered Career Ecosystem",
    shortDescription:
      "An integrated AI-powered education and career development ecosystem designed to support graduating students throughout their academic and professional journey.",
    overview:
      "KNORA is envisioned as a cohesive AI-powered education and career companion that bridges academic learning with industry readiness. By uniting structured skill development, career intelligence, portfolio tooling, and interview readiness in one coherent ecosystem, KNORA supports graduating students as they transition from classroom foundations to professional execution.",
    focusAreas: [
      "AI-powered learning assistance",
      "Personalized career guidance",
      "Academic learning resources",
      "Skill development",
      "Resume builder and ATS checker",
      "Portfolio creation",
      "Projects and internships",
      "Interview preparation",
    ],
    visualDirection:
      "Modern EdTech ecosystem, structured learning pathways, AI-powered education interfaces.",
    image: "/images/venture-knora.jpg",
    imageAlt: "KNORA editorial architectural visualization of modular learning layers",
    stageNote: "Venture Initiative — EdTech & AI Education",
  },
  {
    slug: "supplychain-intelligence",
    index: "02",
    name: "SupplyChain Intelligence",
    category: "DeepTech | Artificial Intelligence",
    filterGroup: "DeepTech & Security",
    title: "SupplyChain Intelligence",
    shortDescription:
      "An intelligent supply chain technology initiative exploring RAG, GraphRAG and connected knowledge systems to improve supply chain visibility, information retrieval and decision support.",
    overview:
      "SupplyChain Intelligence investigates how connected knowledge architectures—combining Retrieval-Augmented Generation (RAG) and GraphRAG—can unify fragmented operational records, supplier relationships, and logistics signals into context-aware decision support systems.",
    focusAreas: [
      "Retrieval-Augmented Generation",
      "Graph-based knowledge systems",
      "Supply chain visibility",
      "Intelligent information retrieval",
      "Context-aware insights",
      "Decision support systems",
    ],
    visualDirection:
      "Sophisticated supply chain network visualization, interconnected nodes, logistics intelligence and data relationships.",
    image: "/images/venture-supplychain.jpg",
    imageAlt: "SupplyChain Intelligence monochrome network topology visualization",
    stageNote: "Research & DeepTech Initiative — GraphRAG & Knowledge Systems",
  },
  {
    slug: "safeguard",
    index: "03",
    name: "SafeGuard",
    category: "DeepTech | AI Security | Data Privacy",
    filterGroup: "DeepTech & Security",
    title: "SafeGuard — AI Data Protection Layer",
    shortDescription:
      "A DeepTech initiative exploring a personal data protection layer for AI applications, focused on safeguarding sensitive information as it moves through AI-powered workflows and interactions.",
    overview:
      "As individuals and teams increasingly rely on AI workflows, sensitive personal and organizational context frequently crosses external model boundaries. SafeGuard explores architectural approaches for identifying sensitive information and introducing a privacy-aware boundary layer across AI-powered interactions.",
    focusAreas: [
      "Personal data protection",
      "Sensitive information identification",
      "Privacy-aware AI interactions",
      "Data protection across AI workflows",
      "Secure handling of personal information",
      "Privacy-focused AI infrastructure",
    ],
    visualDirection:
      "Minimal cybersecurity architecture, privacy boundaries, protected data flows.",
    image: "/images/venture-safeguard.jpg",
    imageAlt: "SafeGuard minimalist frosted glass and matte monolith privacy visual",
    stageNote: "Exploratory DeepTech Initiative — Privacy-Aware AI",
    disclaimer:
      "Exploratory research initiative; no formal certifications, guaranteed security claims, or commercial production readiness are implied.",
  },
  {
    slug: "aquaguard",
    index: "04",
    name: "AquaGuard",
    category: "IoT | Smart Aquaculture",
    filterGroup: "IoT & Hardware",
    title: "AquaGuard — Smart Aquaculture Monitoring",
    shortDescription:
      "An IoT-based aquaculture monitoring initiative using connected sensors and intelligent dashboards to help monitor pond water quality and support informed farming decisions.",
    overview:
      "AquaGuard explores practical IoT telemetry for aquaculture operations, combining ESP32-based sensor integration with cloud-connected monitoring and threshold alerts so operators can track vital pond water parameters with clarity.",
    focusAreas: [
      "Water quality monitoring",
      "IoT sensor integration",
      "ESP32-based monitoring",
      "Dissolved oxygen and pH monitoring",
      "Temperature and turbidity monitoring",
      "Cloud-connected dashboards",
      "Alert systems",
    ],
    visualDirection:
      "Smart aquaculture hardware telemetry, connected sensors, water monitoring architecture.",
    image: "/images/venture-aquaguard.jpg",
    imageAlt: "AquaGuard precision sensor probe over dark reflective water",
    stageNote: "IoT & Embedded Systems Initiative — Smart Aquaculture",
  },
  {
    slug: "wizoria",
    index: "05",
    name: "WIZORIA",
    category: "Esports | Gaming",
    filterGroup: "Esports & Community",
    title: "WIZORIA — Esports & Gaming",
    shortDescription:
      "An initiative exploring opportunities in esports, gaming communities and digital entertainment.",
    overview:
      "WIZORIA explores structured opportunities across competitive esports, digital entertainment formats, and engaged gaming communities—bringing entrepreneurial organization to next-generation interactive experiences.",
    focusAreas: [
      "Esports ecosystem exploration",
      "Gaming community initiatives",
      "Digital entertainment experiences",
    ],
    visualDirection:
      "Modern gaming ecosystem, architectural arena minimalism and digital community.",
    image: "/images/venture-wizoria.jpg",
    imageAlt: "WIZORIA monochrome architectural arena lighting visualization",
    stageNote: "Ecosystem Initiative — Esports & Digital Entertainment",
  },
];

export const EXPERIENCE_CONTENT = {
  heading: "EXPERIENCE & EXPERTISE",
  subheading: "Where business meets technology.",
  categories: [
    {
      index: "01",
      title: "ENTREPRENEURSHIP & LEADERSHIP",
      summary:
        "Setting strategic direction, structuring ventures, and aligning cross-functional teams toward execution.",
      items: [
        "Startup strategy and business development.",
        "Product vision and execution.",
        "Team leadership and coordination.",
        "Institutional and industry collaborations.",
      ],
    },
    {
      index: "02",
      title: "ARTIFICIAL INTELLIGENCE & RESEARCH",
      summary:
        "Investigating practical applications of modern AI architectures from retrieval pipelines to privacy layers.",
      items: [
        "AI-powered applications.",
        "Large Language Models.",
        "Retrieval-Augmented Generation.",
        "Research-driven product development.",
      ],
    },
    {
      index: "03",
      title: "PRODUCT & TECHNOLOGY DEVELOPMENT",
      summary:
        "Building cohesive software systems, connected hardware prototypes, and scalable deployment foundations.",
      items: [
        "Full-stack application development.",
        "API and backend architecture.",
        "Cloud infrastructure and deployment.",
        "IoT and connected systems.",
      ],
    },
    {
      index: "04",
      title: "COMMUNITY & INNOVATION",
      summary:
        "Catalyzing builder culture through large-scale hackathons, institutional ties, and startup mentorship.",
      items: [
        "Technical event organization.",
        "Hackathons and innovation challenges.",
        "Student entrepreneurship initiatives.",
        "Technology community building.",
      ],
    },
  ] satisfies ExperienceCategory[],
};

export const ACHIEVEMENTS_CONTENT = {
  heading: "ACHIEVEMENTS & COLLABORATIONS",
  subheading: "Building together. Growing through collaboration.",
  items: [
    {
      index: "01",
      title: "Startup Collaborations",
      category: "Ecosystem & Mutual Growth",
      description:
        "Working with multiple startups through mutual collaborations, exchanging expertise, exploring opportunities and supporting product and business development.",
      highlights: [
        "Mutual startup collaborations",
        "Knowledge and resource exchange",
        "Joint initiatives",
        "Product and business development opportunities",
        "Entrepreneurial networking",
      ],
      imagePlaceholderNote: "Replaceable ecosystem collaboration visual",
    },
    {
      index: "02",
      title: "PromptWars X Work Wizards Innovations",
      category: "Flagship Innovation Challenge",
      description:
        "An AI Vibe Coding Challenge that brought together 700+ participants, encouraging students to explore AI-assisted development, prompt engineering and rapid product prototyping.",
      highlights: [
        "700+ participants",
        "₹55,000 prize pool",
        "Collaboration with Hack2Skill",
        "Collaboration with Google for Developers",
        "Venue collaboration with KIET Groups of Institutions",
        "Focus on AI, DeepTech and practical problem-solving",
      ],
      imagePlaceholderNote: "Replaceable PromptWars event photography",
    },
    {
      index: "03",
      title: "Industry & Technology Engagement",
      category: "Technology & Ecosystem Collaborations",
      description:
        "Engaging with developer platforms, innovation networks, and technology initiatives to advance AI adoption, technical programming, and founder-led community impact.",
      partners: [
        {
          name: "Hack2Skill",
          context: "Ecosystem & innovation challenge collaboration (including PromptWars).",
        },
        {
          name: "Google for Developers",
          context: "Developer community & technical program collaboration.",
        },
        {
          name: "SentiNews",
          context: "Technology & digital initiative engagement.",
        },
      ],
      imagePlaceholderNote: "Replaceable industry engagement visual",
    },
    {
      index: "04",
      title: "Institutional Engagement",
      category: "Academic & Campus Ecosystem",
      description:
        "Working with educational institutions and student communities to promote technology, innovation and entrepreneurship.",
      highlights: [
        "Institutional innovation collaborations",
        "Student builder and founder enablement",
        "Applied AI & emerging technology workshops",
      ],
      imagePlaceholderNote: "Replaceable campus & institutional session photography",
    },
    {
      index: "05",
      title: "Team Leadership",
      category: "Multidisciplinary Execution",
      description:
        "Building and coordinating multidisciplinary teams across technology, research, operations and business development.",
      highlights: [
        "Cross-functional engineering & research coordination",
        "Operations and event execution leadership",
        "Product planning and business alignment",
      ],
      imagePlaceholderNote: "Replaceable team collaboration visual",
    },
  ] satisfies AchievementItem[],
};

export const VISION_CONTENT = {
  heading: "MY VISION",
  statement: "Building beyond boundaries.",
  paragraphs: [
    "I believe the future belongs to people who combine curiosity, execution and the courage to build.",
    "My vision is to create technology-driven ventures that solve meaningful problems, empower individuals, support emerging talent and contribute to a stronger innovation ecosystem.",
    "I want to continue exploring, building and collaborating with people who believe in creating something meaningful.",
  ],
};

export const CONTACT_CONTENT = {
  heading: "LET'S CONNECT",
  subheading: "Great ideas begin with conversations.",
  intro:
    "Whether you're an entrepreneur, founder, investor, technology professional, institution or someone with an interesting idea, I'd be glad to connect.",
  closingLine: "Let's explore possibilities and build something meaningful together.",
  socialLinks: [
    {
      id: "company",
      label: "Company",
      displayValue: "wwi.org.in",
      href: "https://wwi.org.in",
      isPlaceholder: false,
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      displayValue: "linkedin.com/in/nallavenkat",
      href: "https://www.linkedin.com/in/nallavenkat/",
      isPlaceholder: false,
      external: true,
    },
    {
      id: "email",
      label: "Email",
      displayValue: "venkatnalla@wwi.org.in",
      href: "mailto:venkatnalla@wwi.org.in",
      isPlaceholder: false,
      external: false,
    },
  ] satisfies SocialLinkItem[],
  web3forms: {
    endpoint: "https://api.web3forms.com/submit",
    accessKey:
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
      "31c84e01-5d5f-4110-880c-9aa089d96cd9",
  },
};

export const FOOTER_CONTENT = {
  monogram: "VN.",
  name: "Venkat Nalla",
  designation: "Founder & CEO | Director",
  company: "Work Wizards Innovations Pvt. Ltd.",
  companyWebsite: "https://wwi.org.in",
  copyright: "© 2026 Venkat Nalla. All rights reserved.",
};
