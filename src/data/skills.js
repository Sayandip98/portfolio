export const skillDomainGroups = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core Languages & Problem Solving",
    theme: "amber",
    iconName: "Terminal"
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Reactive UIs & Modern Styling",
    theme: "cyan",
    iconName: "Code2"
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Server Runtime & API Architecture",
    theme: "violet",
    iconName: "Server"
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "NoSQL & Relational Data Modeling",
    theme: "emerald",
    iconName: "Database"
  },
  {
    id: "authentication",
    title: "Authentication",
    subtitle: "Stateless Auth & Identity Flows",
    theme: "indigo",
    iconName: "Shield"
  },
  {
    id: "realtime",
    title: "Real-time Technologies",
    subtitle: "Bidirectional Event Communication",
    theme: "cyan",
    iconName: "Radio"
  },
  // {
  //   id: "ai-ml",
  //   title: "AI & Machine Learning",
  //   subtitle: "LLM Systems, Retrieval & Language",
  //   theme: "violet",
  //   iconName: "Brain"
  // },
  {
    id: "tools",
    title: "Developer Tools",
    subtitle: "Version Control, Testing & IDE",
    theme: "amber",
    iconName: "Command"
  },
  {
    id: "deployment",
    title: "Deployment",
    subtitle: "Cloud Hosting & CI/CD Delivery",
    theme: "emerald",
    iconName: "Rocket"
  }
];

export const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "languages", label: "Programming Languages" },
  { id: "frontend", label: "Frontend Development" },
  { id: "backend", label: "Backend Development" },
  { id: "databases", label: "Databases" },
  { id: "authentication", label: "Authentication" },
  { id: "realtime", label: "Real-time Technologies" },
  { id: "ai-ml", label: "AI & Machine Learning" },
  { id: "tools", label: "Developer Tools" },
  { id: "deployment", label: "Deployment" }
];

export const skillsData = [
  // Programming Languages
  {
    name: "JavaScript",
    category: "languages",
    focus: "ES6+, Async/Await, Closures, Event Loop",
    tag: "Core",
    iconName: "FileCode2"
  },
  {
    name: "TypeScript",
    category: "languages",
    focus: "Static Typing, Interfaces, Generics, Type Safety",
    tag: "Typed JS",
    iconName: "Braces"
  },
  {
    name: "Java",
    category: "languages",
    focus: "Object-Oriented Programming, Collections, Data Structures",
    tag: "OOP",
    iconName: "Coffee"
  },
  {
    name: "Python",
    category: "languages",
    focus: "Scripting, Automation, AI Workflows & Data Processing",
    tag: "Language",
    iconName: "Terminal"
  },

  // Frontend Development
  {
    name: "React.js",
    category: "frontend",
    focus: "Component Architecture, Custom Hooks, Virtual DOM",
    tag: "Core Stack",
    iconName: "Code2"
  },
  {
    name: "HTML5",
    category: "frontend",
    focus: "Semantic Markup, Accessibility, Document Structure",
    tag: "Markup",
    iconName: "Layout"
  },
  {
    name: "CSS3",
    category: "frontend",
    focus: "Flexbox, Grid, Responsive Layouts, Animations",
    tag: "Styling",
    iconName: "Palette"
  },
  // {
  //   name: "Redux Toolkit",
  //   category: "frontend",
  //   focus: "Centralized State, Slices, Async Thunks, RTK Query",
  //   tag: "State",
  //   iconName: "Boxes"
  // },
  {
    name: "Tailwind CSS",
    category: "frontend",
    focus: "Utility-First Styling, Design Tokens, Responsive UI",
    tag: "Utility CSS",
    iconName: "Sparkles"
  },

  // Backend Development
  {
    name: "Node.js",
    category: "backend",
    focus: "Event-Driven I/O, Server Runtime, Streams & Modules",
    tag: "Runtime",
    iconName: "Server"
  },
  {
    name: "Express.js",
    category: "backend",
    focus: "Middleware Pipelines, Routing, Request Validation",
    tag: "Framework",
    iconName: "Cpu"
  },
  {
    name: "REST APIs",
    category: "backend",
    focus: "Resource Endpoints, HTTP Semantics, CRUD & Error Handling",
    tag: "Architecture",
    iconName: "Network"
  },

  // Databases
  {
    name: "MongoDB",
    category: "databases",
    focus: "Document Modeling, Mongoose Schemas, Aggregation Pipelines",
    tag: "NoSQL",
    iconName: "Database"
  },
  {
    name: "MySQL",
    category: "databases",
    focus: "Relational Schemas, Joins, Indexing & SQL Queries",
    tag: "Relational",
    iconName: "HardDrive"
  },

  // Authentication
  {
    name: "JWT",
    category: "authentication",
    focus: "Stateless Sessions, Token Signing, Route Protection",
    tag: "Tokens",
    iconName: "KeyRound"
  },
  {
    name: "OAuth 2.0",
    category: "authentication",
    focus: "Third-Party Authorization, Access Scopes, Token Exchange",
    tag: "Identity",
    iconName: "Shield"
  },

  // Real-time Technologies
  {
    name: "Socket.IO",
    category: "realtime",
    focus: "Bidirectional Events, Rooms, Live State Synchronization",
    tag: "WebSockets",
    iconName: "Radio"
  },

  // AI & Machine Learning
  // {
  //   name: "Generative AI",
  //   category: "ai-ml",
  //   focus: "Content Synthesis, Multimodal Workflows, API Integration",
  //   tag: "AI Systems",
  //   iconName: "Sparkles"
  // },
  // {
  //   name: "LLMs",
  //   category: "ai-ml",
  //   focus: "Large Language Model Integration, Context Management, Inference",
  //   tag: "Models",
  //   iconName: "Bot"
  // },
  // {
  //   name: "RAG",
  //   category: "ai-ml",
  //   focus: "Vector Retrieval, Grounded Generation, Document Chunking",
  //   tag: "Retrieval",
  //   iconName: "Layers"
  // },
  // {
  //   name: "NLP",
  //   category: "ai-ml",
  //   focus: "Text Processing, Semantic Understanding, Tokenization",
  //   tag: "Language AI",
  //   iconName: "Brain"
  // },
  // {
  //   name: "Prompt Engineering",
  //   category: "ai-ml",
  //   focus: "Structured Prompts, Few-Shot Design, Output Reliability",
  //   tag: "Optimization",
  //   iconName: "Zap"
  // },

  // Developer Tools
  {
    name: "Git",
    category: "tools",
    focus: "Version Control, Branching, Merging, Rebasing",
    tag: "VCS",
    iconName: "GitBranch"
  },
  {
    name: "GitHub",
    category: "tools",
    focus: "Repositories, Pull Requests, Code Review, Workflows",
    tag: "Collaboration",
    iconName: "GitCommit"
  },
  {
    name: "Postman",
    category: "tools",
    focus: "Endpoint Testing, Collections, Environment Variables",
    tag: "API Testing",
    iconName: "Send"
  },
  {
    name: "VS Code",
    category: "tools",
    focus: "Debugging, Extensions, Integrated Terminal, Refactoring",
    tag: "IDE",
    iconName: "Command"
  },

  // Deployment
  {
    name: "Vercel",
    category: "deployment",
    focus: "Automated Builds, Preview Deployments, Edge Hosting",
    tag: "Frontend Cloud",
    iconName: "Cloud"
  },
  {
    name: "Render",
    category: "deployment",
    focus: "Web Services, Backend Hosting, Environment Management",
    tag: "Cloud Hosting",
    iconName: "Rocket"
  }
];
