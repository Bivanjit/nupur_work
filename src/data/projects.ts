export type Project = {
  slug: string;
  number: string;
  name: string;
  category: "AI & Systems" | "EdTech" | "Web3 & Data" | "Experiments" | "Science";
  status: string;
  summary: string;
  description: string;
  stack: string[];
  problem: string;
  architecture: string[];
  outcome: string;
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "ronin-protocol",
    number: "01",
    name: "Ronin Protocol",
    category: "Web3 & Data",
    status: "In development",
    summary: "A Solana-first pipeline for collecting, normalizing and storing on-chain market observations.",
    description: "Ronin Protocol is an on-chain intelligence and data aggregation project. Its first milestone connects market data sources and Solana infrastructure, then turns incoming records into normalized observations that can be stored and analyzed.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "Solana RPC"],
    problem: "Market and on-chain data arrives from different providers with different schemas, identifiers and levels of reliability. Analysis needs a consistent record before it can be useful.",
    architecture: ["Collect source records from DexScreener, Birdeye and Solana RPC or Helius.", "Validate and map provider-specific fields into a shared observation format.", "Persist normalized records in PostgreSQL for later querying and analysis."],
    outcome: "The current milestone is the source-to-database pipeline. Signal generation and broader analytics remain separate future work.",
    link: "https://github.com/Bivanjit/ronin-protocol-bootstrap"
  },
  {
    slug: "bivqa-os",
    number: "02",
    name: "BIVQA OS",
    category: "EdTech",
    status: "In development",
    summary: "A student-focused academic workspace for study planning, official information and contextual AI assistance.",
    description: "BIVQA OS is an independent academic workspace designed to help students organize learning resources, understand academic information and plan self-study in one place.",
    stack: ["React", "TypeScript", "Product design"],
    problem: "Students often split notes, schedules, resources and academic information across unrelated tools. BIVQA explores a more organized workspace around the study process.",
    architecture: ["Organize academic information and learning resources.", "Support personal study planning and workflow organization.", "Provide contextual AI assistance as a separate product capability."],
    outcome: "The project is under active development. External services and production integrations are not represented as complete."
  },
  {
    slug: "bivan-exe",
    number: "03",
    name: "BIVAN.EXE",
    category: "Experiments",
    status: "Frontend build",
    summary: "A browser game built around player choices, challenge sequences, score tracking and animated results.",
    description: "BIVAN.EXE is a frontend-only troll and ragebait game experiment. The current build includes required player selection, challenge flow, score handling and an animated final challenge action.",
    stack: ["JavaScript", "HTML", "CSS", "Browser APIs"],
    problem: "The experiment explores how a simple sequence of choices and escalating challenges can create a playful browser experience.",
    architecture: ["Collect required player selection before starting.", "Run a challenge sequence with stateful outcomes and score updates.", "Present the result and a share-oriented challenge action."],
    outcome: "The current repository describes a frontend build. Audio, backend persistence, public leaderboards and server-side score validation are still planned.",
    link: "https://github.com/Bivanjit/bivan-exe"
  },
  {
    slug: "ai-ops-triage",
    number: "04",
    name: "AI Ops Request Triage",
    category: "AI & Systems",
    status: "Demonstration workflow",
    summary: "An AI-assisted workflow that classifies incoming requests, validates structured output and routes work.",
    description: "This Make workflow automates the first pass of operational request handling. It classifies requests, identifies urgency, extracts useful information and routes the result while preserving a human-review path.",
    stack: ["Make", "Webhooks", "LLM", "JSON", "Conditional routing"],
    problem: "Manual triage requires a person to read every request, identify its category and urgency, extract details and decide where it should go.",
    architecture: ["Receive and deduplicate incoming requests through a webhook.", "Validate input and request a structured classification from an LLM.", "Parse and validate the result before conditional routing.", "Flag uncertain or sensitive cases for human review."],
    outcome: "A working demonstration workflow with structured JSON output, routing logic and human-in-the-loop escalation.",
    link: "https://github.com/Bivanjit/ai-ops-request-triage"
  },
  {
    slug: "project-kavach",
    number: "05",
    name: "Project Kavach",
    category: "Science",
    status: "Presented at NSSS 2026",
    summary: "Melanin-based CubeSat shielding research: Kavach 1.0 proxy testing and a proposed Kavach 2.0 radiation-aware prototype framework.",
    description: "Project Kavach investigates melanin-based bio-shielding for CubeSat applications. Kavach 1.0 explored coated and uncoated samples using UV-C proxy measurements; Kavach 2.0 is a proposed undergraduate framework combining a melanin–polymer composite, radiation trend monitoring, cumulative dose tracking and basic adaptive response logic.",
    stack: ["CubeSat concept", "Materials research", "UV-C testing", "Sensor measurements"],
    problem: "Conventional metal shielding can add mass to small satellites. The project explored whether a melanin-based coating could contribute supplementary protection with a small mass penalty.",
    architecture: ["Prepare coated and uncoated comparison samples.", "Expose samples to UV-C as a radiation proxy.", "Record sensor readings and compare relative intensity reduction.", "Assess the concept as supplementary CubeSat shielding."],
    outcome: "The Kavach 1.0 poster reports a 32% relative reduction for the melanin-coated film and 55% for the 1 mm aluminium sample against the uncoated aluminium reference. These are UV-C proxy measurements, not a demonstration of protection against the full space-radiation environment. Kavach 2.0 is a proposed undergraduate prototype framework; its hybrid composite, sensing, cumulative dose tracking and safe-mode response require further implementation and validation."
  },
  {
    slug: "ra-1",
    number: "06",
    name: "RA-1",
    category: "AI & Systems",
    status: "Experimental",
    summary: "An independent AI chat interface designed around a direct conversational style and remote inference.",
    description: "RA-1 is an experimental AI chat interface. The frontend is designed to connect to a backend inference layer while keeping model execution and provider credentials off the client.",
    stack: ["React", "TypeScript", "Vite", "Node.js", "Ollama-compatible inference"],
    problem: "The experiment explores a more direct conversational interface while keeping inference, authentication and credit enforcement in a separate backend layer.",
    architecture: ["Present a lightweight browser chat interface.", "Send requests to a backend service for authentication and inference.", "Keep provider credentials and credit enforcement server-side."],
    outcome: "An experimental project. Deployment, authentication, credit enforcement and production abuse controls remain in development.",
    link: "https://github.com/Bivanjit/RA-1_The_uncensored_AI"
  }
];