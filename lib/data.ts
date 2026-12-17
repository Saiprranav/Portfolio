// All site content lives here. Every fact comes from the resume and certificates.

export const siteUrl = "https://saiprranav.vercel.app";

export const profile = {
  name: "Saiprranav Segar",
  role: "Applied ML / NLP practitioner and team lead",
  location: "Kanchipuram, Tamil Nadu, India",
  email: "saiprranavs@gmail.com",
  links: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/saiprranav-segar-sinkirito/" },
    { name: "GitHub", url: "https://github.com/Saiprranav" },
  ],
  summary:
    "Applied ML / NLP practitioner with about two years of industry experience building and deploying NLP models, LLM applications and agentic systems. Currently leading a four-member team at Zinnov across AI agents, automation and ML model development. Strong in transformer fine-tuning, information extraction, retrieval-augmented generation and cost-efficient model deployment, with a focus on taking models from experiment to production.",
};

export type Label = "role" | "org" | "method" | "result";

export const labels: { id: Label; name: string; colour: string }[] = [
  { id: "role", name: "Role", colour: "var(--l1)" },
  { id: "org", name: "Org", colour: "var(--l2)" },
  { id: "method", name: "Method", colour: "var(--l3)" },
  { id: "result", name: "Result", colour: "var(--l4)" },
];

// The hero sentence. Spans with a label get tagged in order, then filed in the record.
export const intro: { text: string; label?: Label; value?: string }[] = [
  { text: "I’m an " },
  { text: "applied ML and NLP practitioner", label: "role", value: "Applied ML / NLP" },
  { text: " and " },
  { text: "team lead", label: "role", value: "Lead of four" },
  { text: " at " },
  { text: "Zinnov", label: "org", value: "Zinnov" },
  { text: ". I " },
  { text: "fine-tune transformers", label: "method", value: "Transformer fine-tuning" },
  { text: ", build " },
  { text: "vector search for AI agents", label: "method", value: "FAISS retrieval" },
  { text: ", and get models cheap enough to ship. My latest reads resumes at " },
  { text: "about 95% line accuracy", label: "result", value: "~95% on 50 gold CVs" },
  { text: " and runs on a CPU in " },
  { text: "2.59 seconds", label: "result", value: "2.59 s per CV" },
  { text: "." },
];

export const cases = [
  {
    id: "cv",
    title: "CV information extraction",
    period: "November 2026 to present",
    problem:
      "Turn resume PDFs into structured job and project records, without calling a generative LLM at run time.",
    approach: [
      "Built an UltraBERT tagger that labels each line of a CV and marks the word spans inside it.",
      "Rewrote the logic that joins tagged lines into records.",
      "Found and fixed 600+ label errors with a multi-model LLM labelling and audit pipeline covering 15.5M tokens.",
    ],
    headline: "~95%",
    headlineNote: "line accuracy on 50 gold CVs, and ~91% on 150 unseen ones",
    stack: ["UltraBERT", "SmoothQuant", "int8", "PyTorch"],
  },
  {
    id: "titles",
    title: "Org-level job title mapper",
    period: "August to October 2026",
    problem:
      "Map any raw job title to one of 18 org levels, from CEO to Intern, and answer UNKNOWN when unsure.",
    approach: [
      "Fine-tuned DeBERTa-v3 and checked it on held-out folds, three seeds by five folds.",
      "Added contrastive learning, calibration and a five-model vote to target the costly mistakes.",
      "Wrote a 212-rule test suite that lifted coverage from 93% to 98%.",
    ],
    headline: "98.5%",
    headlineNote: "level accuracy on held-out folds, up from 94.4%",
    stack: ["DeBERTa-v3", "Contrastive learning", "Calibration", "Ensembling"],
  },
  {
    id: "deals",
    title: "Contract deal entity extraction",
    period: "February to March 2026",
    problem:
      "Pull the facts of an outsourcing deal out of contract text: who, where, how much, how long and when.",
    approach: [
      "Trained a question-answering encoder to extract each field from the text.",
      "Benchmarked it against prompted commercial LLMs.",
    ],
    headline: "83%",
    headlineNote: "accuracy across client, vendor, locations, value, term and signing date",
    stack: ["Extractive QA", "Transformer encoder", "LLM benchmarking"],
  },
] as const;

export const moreWork = [
  {
    figure: "~96%",
    title: "Company website identification",
    text: "FAISS and RAG system that finds a company’s website, with caching and token reduction to lower inference cost.",
  },
  {
    figure: "89%",
    title: "Address extraction",
    text: "Model built with the team and run across 10 lakh+ (1 million+) web pages.",
  },
  {
    figure: "₹0",
    title: "Parallel LLM annotation tool",
    text: "Labels datasets in parallel at no API cost, feeding the team’s training data.",
  },
];

export const experience = [
  {
    company: "Zinnov",
    place: "Nemili",
    roles: [
      {
        title: "Associate Data Analyst, Team Lead (ML, NLP & AI Agents)",
        period: "December 2025 to present",
        points: [
          "Lead a four-member team, two on AI agents and automation and two on ML models, owning architecture planning, optimization and mentoring.",
          "With the team, developed an address-extraction model at 89% accuracy across 10 lakh+ web pages, and a model that identifies companies and products in text.",
          "Architected FAISS vector search for LangChain agent tool calling, and cut LLM token cost with embedding ranking and caching.",
          "Oversaw the mapping of any company’s job descriptions to internal titles.",
          "Developed a valid / invalid classifier for outsourcing deals, and a model that extracts person names from raw job-title data.",
          "Created a zero-cost LLM tool for parallel dataset annotation and a browser-extension tool that collected 2 lakh+ resumes.",
        ],
      },
      {
        title: "Associate Data Analyst (ML / NLP Focus)",
        period: "July to November 2025",
        points: [
          "Deployed production NLP pipelines for text classification, entity extraction and document processing with SentenceTransformers, LightGBM, spaCy and transformer NER.",
          "Designed a FAISS and RAG company-website identification system reaching ~96% accuracy.",
        ],
      },
      {
        title: "Data Analyst, Trainee",
        period: "April to July 2025",
        points: ["Trained a spaCy classification model to identify degree levels from user profiles."],
      },
    ],
  },
  {
    company: "Draup",
    place: "Bengaluru",
    roles: [
      {
        title: "Research Analyst",
        period: "December 2024 to March 2025",
        points: [
          "Researched primary and secondary data for market trends and competitive insights.",
          "Analysed large datasets in Excel, Python and SQL, and automated data collection and cleaning.",
        ],
      },
    ],
  },
  {
    company: "Wisdom Waves",
    place: "Chennai",
    roles: [
      {
        title: "Security Analyst",
        period: "February to March 2024",
        points: ["Ran vulnerability assessments and penetration tests with OWASP ZAP, and scripted test datasets."],
      },
    ],
  },
  {
    company: "RBCDSAI, IIT Madras",
    place: "Chennai",
    roles: [
      {
        title: "Data Analyst & IoT Device Testing Intern",
        period: "January to July 2023",
        points: [
          "At Thermelgy, developed a reinforcement learning model to automate HVAC systems for the ThermelgyAI energy-efficiency platform.",
          "Cleaned and visualized windmill turbine data to generate maintenance alerts.",
        ],
      },
    ],
  },
  {
    company: "S M Enterprises",
    place: "Chennai",
    roles: [
      {
        title: "Web Developer",
        period: "July to October 2021",
        points: ["Developed an e-commerce website with other developers across front-end and back-end."],
      },
    ],
  },
];

export const skillGroups = [
  { id: "genai", name: "Generative AI & agents", colour: "var(--l1)" },
  { id: "nlp", name: "NLP", colour: "var(--l2)" },
  { id: "ml", name: "Machine learning", colour: "var(--l3)" },
  { id: "eng", name: "ML engineering", colour: "var(--l4)" },
  { id: "data", name: "Data & analytics", colour: "var(--l5)" },
  { id: "code", name: "Programming", colour: "var(--ink)" },
] as const;

export type SkillGroup = (typeof skillGroups)[number]["id"];

// x and y are percentages, placed by hand so related skills sit together.
export const skills: { name: string; group: SkillGroup; x: number; y: number }[] = [
  { name: "LangGraph", group: "genai", x: 9, y: 7 },
  { name: "RAG", group: "genai", x: 27, y: 5 },
  { name: "Semantic search", group: "nlp", x: 45, y: 8 },
  { name: "Extractive QA", group: "nlp", x: 63, y: 5 },
  { name: "Quantization", group: "eng", x: 83, y: 8 },
  { name: "LangChain", group: "genai", x: 17, y: 18 },
  { name: "FAISS vector search", group: "genai", x: 35, y: 18 },
  { name: "NER", group: "nlp", x: 53, y: 19 },
  { name: "Text classification", group: "nlp", x: 70, y: 17 },
  { name: "CPU inference", group: "eng", x: 91, y: 20 },
  { name: "Tool calling", group: "genai", x: 7, y: 30 },
  { name: "LLM evaluation", group: "genai", x: 27, y: 31 },
  { name: "Hugging Face", group: "nlp", x: 46, y: 30 },
  { name: "DeBERTa-v3", group: "nlp", x: 62, y: 31 },
  { name: "Model deployment", group: "eng", x: 81, y: 32 },
  { name: "Prompt engineering", group: "genai", x: 15, y: 42 },
  { name: "Token-cost optimization", group: "genai", x: 35, y: 44 },
  { name: "spaCy", group: "nlp", x: 54, y: 42 },
  { name: "Distillation", group: "ml", x: 71, y: 44 },
  { name: "Data pipelines", group: "eng", x: 91, y: 45 },
  { name: "Trino", group: "data", x: 7, y: 57 },
  { name: "Data annotation", group: "eng", x: 24, y: 56 },
  { name: "PyTorch", group: "ml", x: 49, y: 56 },
  { name: "Contrastive learning", group: "ml", x: 63, y: 56 },
  { name: "Calibration", group: "ml", x: 82, y: 58 },
  { name: "PostgreSQL", group: "data", x: 14, y: 69 },
  { name: "Python", group: "code", x: 33, y: 70 },
  { name: "scikit-learn", group: "ml", x: 54, y: 69 },
  { name: "Ensembling", group: "ml", x: 73, y: 70 },
  { name: "Reinforcement learning", group: "ml", x: 90, y: 72 },
  { name: "MySQL", group: "data", x: 6, y: 81 },
  { name: "SQL Server", group: "data", x: 22, y: 82 },
  { name: "C++", group: "code", x: 41, y: 83 },
  { name: "LightGBM", group: "ml", x: 62, y: 82 },
  { name: "MongoDB", group: "data", x: 13, y: 94 },
  { name: "Power BI", group: "data", x: 28, y: 95 },
  { name: "C", group: "code", x: 48, y: 94 },
  { name: "Tableau", group: "data", x: 39, y: 96 },
];

export const education = {
  school: "Sri Venkateswara College of Engineering (Anna University)",
  degree: "Bachelor of Engineering, Computer Science and Engineering",
  period: "2019 to 2023",
  cgpa: "9.26",
};

export const academic = [
  { title: "HVAC power optimization", text: "ML and IoT model to cut power use", period: "Jan to May 2023" },
  { title: "Music recommender system", text: "CNN genre-classification web app", period: "Aug to Dec 2022" },
  { title: "Chronic kidney disease prediction", text: "IBM Nalaiya Thiran program", period: "Jul to Nov 2022" },
  { title: "Handwritten cheque extraction", text: "AWS Textract, EC2 and Python", period: "Sep to Oct 2022" },
];

export const certificates = [
  {
    title: "Claude Certified Architect – Foundations",
    issuer: "Anthropic",
    detail: "Issued 4 July 2026, valid to 4 July 2027",
    url: "https://www.credly.com/badges/ab38b750-a746-40fa-9c47-a6cf45b360ce",
  },
  {
    title: "Power BI A-Z: Hands-On Power BI Training For Data Science!",
    issuer: "Udemy",
    detail: "16 December 2026, 4.5 hours",
    url: "https://ude.my/UC-ae1974a3-904f-44ae-a2f7-16e23c4a9d1b",
  },
  {
    title: "The Complete SQL Bootcamp: Go from Zero to Hero",
    issuer: "Udemy",
    detail: "13 May 2024, 9 hours",
    url: "https://ude.my/UC-a23cccb8-9125-4155-bb4f-e4fd8e12e095",
  },
  {
    title: "Statistics for Data Science and Business Analysis",
    issuer: "Udemy",
    detail: "7 May 2024, 5 hours",
    url: "https://ude.my/UC-26031c55-25f3-41c2-83e4-89d23aca1ba0",
  },
];

export const themes = [
  { id: "marker", name: "Marker", swatch: ["#eef1f5", "#1d46c9", "#ffd93d"] },
  { id: "night", name: "Night", swatch: ["#111a2e", "#ffc857", "#86c5ff"] },
  { id: "monsoon", name: "Monsoon", swatch: ["#c9e4e0", "#0b5563", "#ff9d76"] },
  { id: "forest", name: "Forest", swatch: ["#12302a", "#f4c04e", "#93dfae"] },
  { id: "plum", name: "Plum", swatch: ["#31143a", "#ff9ebb", "#ffcf6b"] },
  { id: "marigold", name: "Marigold", swatch: ["#fdbb2d", "#8c1c3f", "#fff3d1"] },
] as const;
