/**
 * ============================================================================
 * PORTFOLIO & AI PROTOTYPE SHOWCASE DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *
 * HOW TO UPDATE THIS WEBSITE USING GOOGLE GEMINI OR CHATGPT:
 * 1. Copy this entire file (src/data/portfolioData.js).
 * 2. Paste it into Google Gemini or ChatGPT with a prompt like:
 *    - "Add a new AI prototype called '...' to the prototypes array."
 *    - "Update my headline and bio for a Healthcare AI Product Director role."
 *    - "Add a new bullet point under my current role."
 * 3. Ask the AI: "Return ONLY the updated portfolioData.js file."
 * 4. Replace this file's contents with the AI's output and save!
 *
 * NOTE: Keep all prototype descriptions brand-free (generic concept vehicles
 * or domain-agnostic products) to protect proprietary company information.
 */

export const profile = {
  name: 'Sreedevi Menon',
  shortName: 'SM',
  role: 'AI-Native Product & Program Leader',
  tagline:
    '15+ years translating complex vision into measurable business value across Healthcare, E-Commerce, and Enterprise Digital—now pairing executive product strategy with hands-on AI prototyping.',
  location: 'Austin, TX',
  email: 'sreedevi.r.menon@gmail.com',
  phone: '512-909-7716',
  githubUrl: 'https://github.com/sreedevimenon7',
  linkedinUrl: '', // Optional: add your LinkedIn URL here anytime
  availabilityBadge: 'Open to Principal / Director of Product & AI Leadership Roles',
  industries: ['Healthcare & Medicaid', 'E-Commerce & D2C', 'Enterprise Digital & Mobility'],
};

export const heroStats = [
  {
    value: '15+',
    label: 'Years Product & Program Leadership',
    detail: 'Healthcare, E-Commerce & Enterprise Digital',
  },
  {
    value: '12+',
    label: 'Hands-On AI Prototypes Built',
    detail: 'Agents, Vision LLMs, 3D & Spatial AI',
  },
  {
    value: '80%',
    label: 'Healthcare Agile Efficiency Gain',
    detail: 'Across 2,000+ nursing & Medicaid facilities',
  },
  {
    value: '1.5M/s',
    label: 'Real-Time Cloud Data Scale',
    detail: 'Kubernetes, Azure, Kafka & Spark pipelines',
  },
];

export const prototypeCategories = [
  'All',
  'AI Agents & Product Ops',
  'Generative AI & Vision',
  'Spatial & 3D Commerce',
];

export const featuredReel = {
  badge: 'Live AI Prototype Reel · Generic Unbranded Concept Vehicle',
  title: '360° AI Visualization & Dynamic Environment Transitions',
  description:
    'A live demonstration of the generative AI visualization workflows I prototype—combining 360° orbit rendering, automated subject isolation, and real-time environment & reflection swaps using a completely generic, non-branded concept vehicle.',
  videoUrl: './videos/concept-car-env-demo.mp4',
  scenes: ['Minimalist Studio', 'Coastal Highway', 'Desert Sunset', 'Twilight City'],
};

export const prototypes = [
  {
    id: 'ai-360-studio',
    title: '360° AI Studio & Environment',
    category: 'Generative AI & Vision',
    visualType: 'studio-360',
    videoUrl: './videos/concept-car-env-demo.mp4',
    tagline:
      'Generates consistent 12-angle photoreal 360° turntables for generic concept vehicles and seamlessly places them into AI-generated environments with realistic reflections.',
    problem:
      'Traditional CGI studio shoots, location photography, and manual 3D asset pipelines are slow, expensive, and bottleneck digital product configurators.',
    solution:
      'Built a web studio combining (1) an AI 360° Turntable generator that renders 12 consistent angles for any generic concept model, color, and trim, and (2) in-browser AI segmentation and scene composition that drops the vehicle into any environment with auto-aligned ground shadows and painted reflections.',
    impact: 'Proved end-to-end AI + 3D automation for rapid 360° and lifestyle product merchandising.',
    workflow: [
      'Select generic concept model, finish, and trim',
      'AI renders 12-angle consistent 360° turntable',
      'Isolate subject & swap into any AI-generated scene',
      'Auto-applies grounded shadows & body reflections',
    ],
    techStack: ['Generative Vision AI', 'In-Browser Segmentation', 'Node.js', 'Web 3D'],
    domainNote: 'Uses generic fictional concept vehicles — zero brand IP',
  },
  {
    id: 'prd-agent',
    title: 'Discovery to Backlog Agent',
    category: 'AI Agents & Product Ops',
    visualType: 'prd-agent',
    tagline:
      'Transforms raw meeting minutes and discovery notes into a structured visual PRD, then automatically breaks requirements down into Jira Initiatives, Features, and User Stories.',
    problem:
      'Product managers spend days manually turning scattered meeting notes into formal PRDs and then re-keying requirements into Jira hierarchies.',
    solution:
      'Built an end-to-end AI agent workflow that ingests meeting minutes and stakeholder notes, synthesizes a decision-ready visual PRD with clickable prototype, and automatically decomposes requirements into structured Jira Initiatives, Features, and User Stories with acceptance criteria.',
    impact: 'Eliminated manual handoffs between discovery meetings, PRD authoring, and agile backlog creation.',
    workflow: [
      'Ingest raw meeting minutes & stakeholder discovery notes',
      'AI synthesizes a lean, structured visual PRD',
      'Auto-decomposes requirements into Jira Initiatives & Features',
      'Generates ready-to-sprint User Stories with acceptance criteria',
    ],
    techStack: ['Cursor Agents', 'Claude / GPT', 'Jira / Agile MCP', 'Automated Workflows'],
    domainNote: 'Domain-agnostic — works for Healthcare, SaaS, E-Commerce, or Enterprise',
  },
  {
    id: 'vehicle-colorizer',
    title: 'Vehicle Colorizer',
    category: 'Generative AI & Vision',
    visualType: 'studio-360',
    videoUrl: './videos/concept-suv-colorizer.mp4',
    tagline:
      'AI-powered exterior finish & paint colorizer that swaps studio finishes on a generic concept SUV in real time while preserving reflections, glass, and lighting.',
    problem:
      'Shooting or manually rendering every exterior paint color across trims and lighting conditions multiplies digital merchandising cost and turnaround time.',
    solution:
      'Prototyped an AI colorization workflow that isolates painted bodywork on a generic concept SUV and renders photorealistic metallic, satin, and pearl finishes—keeping studio reflections, shadows, and glass untouched.',
    impact: 'Enabled instant multi-color catalog generation from a single base studio render.',
    workflow: [
      'Upload or select a base generic SUV studio render',
      'AI segments painted bodywork from glass & trim',
      'Apply target metallic, satin, or pearl paint swatches',
      'Preserves authentic specular highlights & shadows',
    ],
    techStack: ['Generative Vision AI', 'Body Segmentation', 'Color Grading Engine', 'Web Studio'],
    domainNote: 'Generic unbranded concept SUV — zero brand IP',
  },
  {
    id: 'release-mission-control',
    title: 'Product Release Tracker',
    category: 'AI Agents & Product Ops',
    visualType: 'mission-control',
    videoUrl: './videos/product-release-tracker.mp4?v=3',
    tagline:
      'Unified executive storytelling hub and release readiness command center for tracking multi-product launches, comparisons, and team alignment.',
    problem:
      'Complex multi-track product launches suffer from fragmented status decks, inconsistent release metrics, and low executive visibility.',
    solution:
      'Rapidly prototyped a full-stack web platform combining public-facing product storytelling with a PIN-gated Release Mission Control dashboard, side-by-side release comparisons, and shared UI component architecture.',
    impact: 'Unified executive launch storytelling and operational release tracking in one place.',
    workflow: [
      'Executive overview of active product tracks',
      'Side-by-side release & feature comparison view',
      'PIN-gated operational launch readiness dashboard',
      'Shared component library across web & API layers',
    ],
    techStack: ['React', 'Full-Stack API', 'Monorepo Architecture', 'AI-Assisted Dev'],
    domainNote: 'Sanitized generic product launch & portfolio ops concept',
  },
  {
    id: 'vehicle-animations',
    title: 'Vehicle Animations',
    category: 'Generative AI & Vision',
    visualType: 'env-composer',
    videoUrl: './videos/concept-car-animations.mp4',
    tagline:
      'Interactive AI-assisted vehicle animation prototype showcasing smooth door open/close and trunk open/close sequences on a generic concept model.',
    problem:
      'Static product images cannot communicate cabin access, cargo space, or articulated mechanical states to online shoppers.',
    solution:
      'Prototyped an AI-assisted interactive animation pipeline that renders realistic articulated states—doors opening and closing, trunk opening and closing, and detail close-ups—on a completely generic concept vehicle without manual keyframe studio production.',
    impact: 'Demonstrated interactive articulated product storytelling for digital showrooms.',
    workflow: [
      'Load generic concept vehicle configuration',
      'Trigger articulated door open & close sequence',
      'Trigger rear trunk open & close cargo reveal',
      'Preview smooth studio-lit transitions in browser',
    ],
    techStack: ['Generative Video AI', 'Headless Blender', 'USD / GLB Pipeline', 'Web 3D'],
    domainNote: 'Generic unbranded concept vehicle — zero brand IP',
  },
  {
    id: 'cubemap-agent-studio',
    title: '360° Interior Cubemap Agent & Studio',
    category: 'Generative AI & Vision',
    visualType: 'cubemap-360',
    videoUrl: './videos/concept-car-cubemap-interior.mp4?v=3',
    tagline:
      'Vision-LLM agent and client-side studio that classifies partial interior photos into 6 cubemap faces, generates missing angles, and outputs a 360° viewer.',
    problem:
      'Interactive 360° interior experiences typically require specialized camera rigs and complete 6-direction captures.',
    solution:
      'Built both a Vision-LLM Flask agent (which inspects partial interior photos, maps each to front/back/left/right/top/bottom, and fills gaps) and a zero-backend client-side Cubemap Studio with drag-and-drop face validation, auto-square cropping, and live 3D Pannellum preview.',
    impact: 'Turned incomplete photo sets into interactive 360° spatial experiences in minutes.',
    workflow: [
      'Upload 1 to 6 generic interior photos',
      'Vision LLM classifies each photo to its 3D face',
      'Auto-crops, validates dimensions & fills missing views',
      'Exports cubemap cross PNG + live 360° viewer',
    ],
    techStack: ['Vision LLM', 'Python / Flask', 'Pannellum 360°', 'Client-Side Canvas'],
    domainNote: 'Generic cabin & interior spatial prototyping',
  },
  {
    id: 'image-quality-lab',
    title: 'Automated Production Image Quality Lab',
    category: 'Generative AI & Vision',
    visualType: 'image-qa',
    videoUrl: './videos/image-quality-grader.mp4',
    tagline:
      'Nameplate-agnostic visual QA tool that evaluates lighting, exposure, sharpness, and color against studio standards and auto-grades candidate images.',
    problem:
      'Reviewing thousands of digital catalog images for consistent studio lighting, background purity, and sharpness is manual and subjective.',
    solution:
      'Developed a brand-agnostic visual quality inspector that classifies interior vs. exterior frames, scores lighting, shadows, exposure, color balance, and sharpness against reference studio packs, and offers one-click auto-grading to match production quality.',
    impact: 'Standardized visual QA criteria and accelerated asset approval workflows.',
    workflow: [
      'Loads calibrated reference studio quality pack',
      'Drop any candidate image for instant classification',
      'Scores lighting, exposure, color, sharpness & framing',
      'One-click auto-grade to match production standard',
    ],
    techStack: ['Computer Vision', 'Color Grading Engine', 'Static Web App', 'Visual QA'],
    domainNote: '100% nameplate-agnostic — applicable to any e-commerce catalog',
  },
  {
    id: 'web-ar-viewer',
    title: 'AR Product Viewer',
    category: 'Spatial & 3D Commerce',
    visualType: 'web-ar',
    videoUrl: './videos/web-ar-garage-demo.mp4?v=4',
    tagline:
      'QR-code mobile Augmented Reality viewer that lets shoppers place open-license generic 3D models in their real-world space with zero app download.',
    problem:
      'Native AR apps create high friction—most shoppers abandon experiences that require downloading a dedicated mobile app.',
    solution:
      'Built a lightweight, zero-build static web experience powered by Google <model-viewer> that launches one-tap native AR via Scene Viewer (Android) and AR Quick Look (iOS) using open-license generic placeholder 3D models.',
    impact: 'Proved frictionless "View in Your Space" spatial commerce across iOS and Android.',
    workflow: [
      'Scan QR code or open web link on mobile',
      'Inspect interactive 3D generic model in browser',
      'Tap "View in Your Space" (no app install)',
      'Places true-to-scale model via AR Quick Look / Scene Viewer',
    ],
    techStack: ['Google <model-viewer>', 'WebXR / AR Quick Look', 'Scene Viewer', 'GLB/USDZ'],
    domainNote: 'Uses open-license generic 3D models only',
  },
];

export const experienceDomains = [
  'All Domains',
  'Enterprise Digital & AI',
  'Healthcare & Medicaid',
];

export const experiences = [
  {
    id: 'gm-principal-pm',
    role: 'Principal Product Manager — Digital Products & AI Prototyping',
    company: 'General Motors',
    location: 'Austin, TX',
    period: 'Aug 2021 – Present',
    domain: 'Enterprise Digital & AI',
    summary:
      'Leading global digital product strategy, cloud-scale telematics data platforms, D2C e-commerce, and executive AI prototyping initiatives.',
    metrics: ['+40% Brand Awareness', '+20% Engagement', '+15% CSAT', '1.5M msg/sec'],
    highlights: [
      'Advanced AI Practitioner: Hands-on builder using Cursor, ChatGPT, Claude, Microsoft Copilot, Glean, and Codex to rapidly prototype complex product solutions, AI agents, and automated workflows.',
      'Executive Product Strategy & Prototyping: Shaped and presented high-impact AI product opportunities to executive leadership, using working prototypes to validate concepts and translate emerging tech into business value.',
      'Cloud-Based Big Data Infrastructure: Led strategic development of real-time telematics streaming at 1.5M messages/second using Kubernetes, Docker, Azure, Kafka, Spark, Cassandra, and Pulsar.',
      'Global D2C E-Commerce Platform: Delivered mobile apps, mini-programs, and brand web experiences end-to-end from browsing to delivery, driving a 20% boost in engagement and 40% increase in brand awareness.',
      'Global Salesforce CRM Rollout: Led strategic migration from Siebel to Salesforce CRM across global regions, improving operational efficiency and lifting customer satisfaction scores by 15%.',
    ],
  },
  {
    id: 'accenture-healthcare-pm',
    role: 'Senior Product & Program Manager — Healthcare',
    company: 'Accenture',
    location: 'Austin, TX',
    period: 'Jun 2013 – Jul 2021',
    domain: 'Healthcare & Medicaid',
    summary:
      'Directed Agile transformations, Medicaid portal modernization, federal compliance, and clinical reporting dashboards for Texas Medicaid healthcare programs.',
    metrics: ['+80% Team Efficiency', '-40% Report Generation Time', 'HIPAA & Federal Compliance'],
    highlights: [
      'Agile Transformation Leadership: Directed Agile transformations for Texas Medicaid Health projects by implementing Scrum frameworks and ceremonies, achieving an 80% increase in team efficiency.',
      'Digitized Medicaid Portal & Clinical Forms: Digitized critical long-term care (LTC) forms including 3618/3619, MDS 3.0, LTCMI, and PASRR Evaluation Forms with full federal compliance.',
      'Healthcare Reporting Dashboard: Designed and launched a consolidated reporting dashboard for in-patient and nursing facility data, cutting report generation time by 40% for operational decision-making.',
      'Product Roadmap & Compliance Execution: Prioritized Medicaid portal backlogs aligned with HIPAA and Medicaid regulations, authoring comprehensive BRDs, FSDs, and test strategies.',
    ],
  },
  {
    id: 'accenture-dev',
    role: 'Software Developer — Healthcare Platforms',
    company: 'Accenture',
    location: 'Austin, TX',
    period: 'Jun 2011 – May 2013',
    domain: 'Healthcare & Medicaid',
    summary:
      'Engineered object-oriented web platform enhancements and high-performance SQL data pipelines serving statewide healthcare providers.',
    metrics: ['2,000+ Nursing Facilities', '-40% Query & Report Time'],
    highlights: [
      'Developed and deployed object-oriented software solutions across healthcare web platforms, improving load times and usability for over 2,000 nursing facilities.',
      'Optimized data retrieval by designing complex SQL queries and stored procedures in SQL Server, reducing report generation time by 40%.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'AI & Rapid Prototyping',
    accent: 'indigo',
    items: [
      'Cursor AI & Agentic Workflows',
      'Claude AI & ChatGPT',
      'Microsoft 365 Copilot',
      'Glean & Codex',
      'Vision LLMs & RAG',
      'MCP Integrations',
      'Rapid Executive Prototyping',
    ],
  },
  {
    title: 'Product & Program Leadership',
    accent: 'emerald',
    items: [
      'Product Vision & Roadmaps',
      'Agile / Scrum / SAFe / Kanban',
      'Executive Storytelling',
      'KPIs & Outcome Metrics',
      'Risk & Dependency Management',
      'Cross-Functional Alignment',
      'BRD / FSD / Lean PRDs',
    ],
  },
  {
    title: 'Healthcare & Domain Depth',
    accent: 'cyan',
    items: [
      'Texas Medicaid & LTC Systems',
      'HIPAA & Federal Compliance',
      'Clinical Forms Digitization',
      'Healthcare Analytics Dashboards',
      'D2C E-Commerce Platforms',
      'Global CRM (Salesforce)',
    ],
  },
  {
    title: 'Cloud, Data & Engineering',
    accent: 'violet',
    items: [
      'Azure, Kubernetes & Docker',
      'Kafka, Spark, Cassandra & Pulsar',
      'C++, C#, ASP.NET, HTML, PHP',
      'MySQL, MS SQL, Oracle',
      'Azure DevOps, Jira, Confluence',
      'Web 3D & AR (<model-viewer>)',
    ],
  },
];

export const education = {
  degree: 'Master of Science in Computer Science',
  school: 'Texas State University, San Marcos',
};

export const certifications = [
  'Certified Advanced Scrum Master',
  'SAFe Agile Practitioner',
  'SAFe Scrum Master',
  'SAFe DevOps',
];
