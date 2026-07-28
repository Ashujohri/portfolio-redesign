export interface KnowledgeEntry {
  keywords: string[];
  answer: string;
}

// Each entry: if the visitor's message contains any of these keywords,
// this answer becomes a candidate. The matcher (lib/chatMatcher.ts) picks
// whichever entry has the most keyword hits. Add new keywords/entries here
// as you think of more questions people might ask.
export const knowledgeBase: KnowledgeEntry[] = [
  {
    keywords: ["hi", "hello", "hey", "namaste"],
    answer:
      "Hey! I can tell you about Ashutosh's experience, skills, projects, or how to get in touch. What would you like to know?",
  },
  {
    keywords: ["experience", "years", "background", "who is ashutosh", "about ashutosh"],
    answer:
      "Ashutosh is a Senior Full Stack Developer with 6+ years of experience, based in Gwalior, India. He's currently the sole India-based Frontend Lead at EXL, working across ed-tech, finance, FMCG, and government domains.",
  },
  {
    keywords: ["current", "exl", "now", "present job", "current role", "current company"],
    answer:
      "Ashutosh is currently the sole India-based Frontend Lead at EXL (since Dec 2023), independently driving architecture, code quality, and delivery across two live products: GCU HALO and Code Harbor.",
  },
  {
    keywords: ["code harbor", "codeharbor", "banking", "finance platform"],
    answer:
      "Code Harbor is EXL's GenAI-powered, multi-agent platform that accelerates migration of legacy codebases to modern languages. Ashutosh leads the entire frontend architecture and feature delivery for its banking & finance client implementation.",
  },
  {
    keywords: ["gcu", "halo", "grand canyon", "ed-tech", "edtech", "university"],
    answer:
      "GCU HALO is an ed-tech platform for Grand Canyon University (USA), serving thousands of students. Ashutosh built and led the frontend from scratch, and achieved a 50%+ page load improvement that the client directly appreciated.",
  },
  {
    keywords: ["stack", "skills", "technology", "technologies", "tech stack", "tools", "languages"],
    answer:
      "Ashutosh's core stack is React.js, Next.js, TypeScript, JavaScript, Node.js, and GraphQL, with Redux and Zustand for state management. He's also comfortable with MySQL, PostgreSQL, MongoDB, AWS (EC2), Azure, and Socket.io — and is currently expanding into Python and AI chatbot development.",
  },
  {
    keywords: ["python", "ai", "chatbot", "learning", "expanding", "growth"],
    answer:
      "Ashutosh is currently expanding into Python and AI chatbot development, on top of his core React/Next.js/TypeScript stack.",
  },
  {
    keywords: ["plus91", "plus91labs", "previous company", "last job", "before exl"],
    answer:
      "Before EXL, Ashutosh spent ~3 years (Feb 2021–Nov 2023) as a Full Stack Developer at Plus91Labs, where he built 4 production applications end-to-end and won the Best Team Award in 2021.",
  },
  {
    keywords: ["project", "projects", "portfolio", "built", "shipped"],
    answer:
      "Ashutosh has shipped 6+ production applications — including GCU HALO and Code Harbor at EXL, plus TrueSales, UPSTEP Academy, Century-Ply, and VCPL at Plus91Labs. He's also built DevNetwork, a personal Tinder-style developer networking app. Ask me about any of these by name for more detail!",
  },
  {
    keywords: ["devnetwork", "tinder", "side project", "personal project"],
    answer:
      "DevNetwork is Ashutosh's personal project — a Tinder-style networking platform for developers, with swipe-based discovery, connection requests, and payments. Next.js + TypeScript frontend, Node.js backend, MongoDB, Socket.io for real-time features, JWT auth, and Razorpay payments — self-deployed on an AWS EC2 instance with Nginx. Code is on GitHub as DevNetwork_FE and DevNetwork_BE under Ashujohri.",
  },
  {
    keywords: ["truesales", "lead management", "lms"],
    answer:
      "TrueSales is a lead management system Ashutosh built at Plus91Labs — role-based access, real-time call status via Socket.io, live recordings, and attendance tracking.",
  },
  {
    keywords: ["upstep", "chess"],
    answer:
      "UPSTEP is an online chess learning platform for children that Ashutosh built — skill-level progression, automated certificate generation, and Salesforce↔MySQL sync.",
  },
  {
    keywords: ["century-ply", "century ply", "route optimization"],
    answer:
      "Century-Ply is a route optimization portal Ashutosh built for an NSE-listed client — he led the full vendor transition, building web + mobile apps with automated monthly route generation and Salesforce sync.",
  },
  {
    keywords: ["vcpl", "lubricant", "distributor"],
    answer:
      "VCPL is a distributor/retailer management system Ashutosh built for a lubricant company — covering oil branding, sales tracking, and vehicle usage reporting.",
  },
  {
    keywords: ["education", "degree", "college", "mca", "bca", "university studied"],
    answer:
      "Ashutosh holds an MCA from MITS College, Gwalior (2016–2019) and a BCA from Jiwaji University, Gwalior (2012–2016).",
  },
  {
    keywords: ["location", "based", "gwalior", "where", "city", "country"],
    answer: "Ashutosh is based in Gwalior, Madhya Pradesh, India.",
  },
  {
    keywords: ["contact", "email", "phone", "reach", "linkedin", "github", "get in touch"],
    answer:
      "You can reach Ashutosh at ashutoshjohri5@gmail.com or +91-8889870969, or use the links in the Contact section below (LinkedIn, GitHub, and resume download).",
  },
  {
    keywords: ["resume", "cv", "download"],
    answer:
      "You can download Ashutosh's resume using the \"Download Resume\" button in the hero section or the contact section.",
  },
  {
    keywords: ["available", "availability", "remote", "hybrid", "onsite", "open to", "hire", "hiring", "job"],
    answer:
      "Ashutosh is open to remote, hybrid, or onsite roles — whatever gets him on the right team.",
  },
  {
    keywords: ["salary", "compensation", "pay", "ctc"],
    answer:
      "That's best discussed directly — please reach out through the contact section and Ashutosh will get back to you.",
  },
  {
    keywords: ["certification", "certified", "award", "recognition"],
    answer:
      "Ashutosh is certified in React.js & Node.js from Numeric Info System, won the Best Team Award at Plus91Labs in 2021, and received direct client appreciation at EXL for a 50%+ performance improvement on GCU HALO.",
  },
];

export const DEFAULT_FALLBACK =
  "I can only answer questions about Ashutosh's work and background — try asking about his experience, skills, or projects. For anything else, feel free to reach out to him directly through the contact section!";
