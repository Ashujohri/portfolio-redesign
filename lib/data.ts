export interface StackGroup {
  label: string;
  core: boolean;
  items: string[];
}

export const stack: StackGroup[] = [
  {
    label: "core",
    core: true,
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Python",
      "GraphQL",
      "Redux",
      "Zustand",
    ],
  },
  {
    label: "secondary",
    core: false,
    items: [
      "Express.js",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "AWS (EC2)",
      "Azure (App Services, Blob, DevOps)",
      "CI/CD",
      "Material UI",
      "Tailwind CSS",
      "Socket.io",
      "Salesforce Integration",
    ],
  },
];

export interface TimelineEntry {
  role: string;
  company: string;
  dates: string;
  bullets: string[];
}

export const timeline: TimelineEntry[] = [
  {
    role: "Frontend (India Team)",
    company: "EXL",
    dates: "Dec 2023 – Present",
    bullets: [
      "Sole frontend for the India-based team — independently driving architecture, code quality, and delivery across two enterprise products",
      "50%+ reduction in page load time through Next.js code splitting, lazy loading, and performance optimizations — directly appreciated by the client",
      "Delivered complex, business-critical features end-to-end using Next.js, TypeScript, and GraphQL",
      "Implemented scalable state management with Zustand; integrated Azure DevOps CI/CD pipelines for automated deployments",
      "Collaborated directly with US clients to translate business requirements into technical solutions in agile sprints",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Plus91Labs",
    dates: "Feb 2021 – Nov 2023",
    bullets: [
      "Designed and developed 4 production applications end-to-end — React.js frontend, Node.js backend, database design, and cloud deployment (including a chess ed-tech student portal and a client admin panel)",
      "Deployed applications on Microsoft Azure (App Services, Blob Storage) and AWS EC2, ensuring high availability and scalability.",
      "Integrated Salesforce with MySQL and REST APIs for real-time bidirectional data sync across multiple client products",
      "Directly managed client communication and requirement gathering for multiple production projects",
      "Mentored and onboarded new joiners; collaborated with DevOps on Azure DevOps pipeline management",
      "Recognized with Best Team Award for contributions to product delivery"
    ],
  },
  {
    role: "Junior Full Stack Developer",
    company: "Numeric Info System Pvt. Ltd.",
    dates: "Feb 2020 – Jan 2021",
    bullets: [
      "Built and shipped production websites — including an ed-tech company site and the organization's own corporate website — using React.js, HTML5, CSS, and JavaScript",
      "Developed backend APIs with Node.js and Express.js",
      "Received certification in React.js & Node.js upon successful completion",
    ],
  },
  {
    role: "Software Developer Trainee",
    company: "Aura Emanating Teknology Pvt. Ltd.",
    dates: "Jan 2019 – Jan 2020",
    bullets: [
      "Contributed to the Weather Forecasting project at NCMRWF (National Centre for Medium Range Weather Forecasting), Government of India",
      "Monitored and validated real-time numerical weather prediction models",
    ],
  },
];

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  metric: string;
  image?: string;
  githubUrl?: string;
  githubUrlSecondary?: string;
  githubLabelSecondary?: string;
  liveUrl?: string;
  caseStudy?: {
    problem: string;
    approach: string;
    result: string;
  };
}

export const projects: Project[] = [
  {
    id: "gcu-halo",
    name: "GCU HALO",
    description:
      "Ed-tech platform for Grand Canyon University (USA), serving thousands of students. Led frontend from scratch.",
    tags: ["Next.js", "TypeScript", "GraphQL", "Zustand", "Azure"],
    metric: "50%+ page load improvement, client-appreciated",
    caseStudy: {
      problem:
        "Grand Canyon University needed a fast, reliable ed-tech portal for thousands of students — the existing frontend had slow page loads and no dedicated frontend ownership from the India team.",
      approach:
        "Built and led the frontend from scratch as sole India-based lead — architecture, component structure, and performance strategy — using Next.js, TypeScript, GraphQL, and Zustand for state, deployed on Azure with Application Insights monitoring.",
      result:
        "50%+ reduction in page load time through code splitting, lazy loading, and targeted performance optimization — called out directly by the client as a win.",
    },
  },
  {
    id: "codeharbor",
    name: "Code Harbor",
    description:
      "Enterprise banking and finance platform, currently in active development. Owns entire frontend architecture and feature delivery.",
    tags: ["Next.js", "TypeScript", "Python", "JIRA", "Git", "Calude"],
    metric: "Enterprise banking platform, active development",
    caseStudy: {
      problem:
        "A banking/finance client needed a new enterprise-grade platform frontend — reliable, maintainable, and built to handle sensitive financial workflows at scale.",
      approach:
        "Responsible for the entire frontend architecture from the ground up using Next.js, TypeScript, and GraphQL, with Azure DevOps CI/CD pipelines for consistent, automated releases.",
      result:
        "Actively shipping business-critical features end-to-end within tight deadlines as one of two flagship products owned solo on the frontend side.",
    },
  },
  {
    id: "century-ply",
    name: "Century-Ply — Route Optimization",
    description:
      "Full vendor transition for Century-Ply (NSE listed) — web + mobile apps with automated monthly route generation and Salesforce sync.",
    tags: ["React.js", "React Native", "Redux", "Node.js", "PostgreSQL", "Salesforce"],
    metric: "Led full transition from previous vendor",
  },
  {
    id: "truesales",
    name: "TrueSales",
    description:
      "Lead management system with role-based access, real-time call status, live recordings, and attendance tracking.",
    tags: ["React.js", "React Native", "Node.js", "MySQL", "Socket.io"],
    metric: "Real-time call tracking via Socket.io",
  },
  {
    id: "upstep",
    name: "UPSTEP Academy",
    description:
      "Online chess learning platform for children with skill-level progression and automated certificate generation.",
    tags: ["React.js", "Node.js", "MySQL", "Salesforce", "CSS"],
    metric: "Automated certification + Salesforce sync",
  },
  {
    id: "devnetwork",
    name: "DevNetwork",
    description:
      "A personal project — a Tinder-style networking platform for developers. Swipe-based discovery, connection requests, real-time features, and payments.",
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Socket.io", "Razorpay", "JWT"],
    metric: "Full-stack build, self-deployed on AWS EC2",
    githubUrl: "https://github.com/Ashujohri/DevNetwork_FE",
    githubUrlSecondary: "https://github.com/Ashujohri/DevNetwork_BE",
    githubLabelSecondary: "Backend repo",
    caseStudy: {
      problem:
        "Wanted to go deeper on real-time systems and payments end-to-end, outside of work projects — login/auth alone doesn't exercise those muscles.",
      approach:
        "Built a Tinder-style developer networking app solo: Next.js + TypeScript frontend, Node.js backend, MongoDB for data, Socket.io for real-time connection requests, JWT-based auth/authorization, and Razorpay for payments. Deployed the full stack on an AWS EC2 instance with Nginx as reverse proxy and PM2 for process management.",
      result:
        "A working end-to-end product covering auth, swiping/matching, real-time requests, and payments — plus hands-on EC2 deployment and Nginx configuration experience.",
    },
  },
  {
    id: "streaming-frontend",
    name: "Streaming Frontend",
    description:
      "Netflix Clone (Streaming Frontend) — A Netflix-inspired video streaming UI built with Next.js 16, React 19, and TypeScript, featuring Firebase authentication, Redux Toolkit state management, and an AI-powered movie recommendation search (Netflix GPT).",
    tags: ["Next.js", "TypeScript", "Firebase", "TMDB movie DB", "Zustand", "TanStack"],
    metric: "Full-stack build, self-deployed",
    githubUrl: "https://github.com/Ashujohri/streaming_frontend",
    githubLabelSecondary: "Frontend repo",
    caseStudy: {
      problem:
        "Wanted hands-on practice with a media-heavy, API-driven UI outside of enterprise CRUD work — dynamic content rendering, third-party data integration, and AI-assisted search aren't things typical work tickets exercise.",
      approach:
        "Built a Netflix-style streaming platform frontend solo: Next.js 16 + React 19 + TypeScript, styled with Tailwind CSS 4. Integrated the TMDB API for real-time movie listings and trailer data, used Firebase for authentication and hosting, and Redux Toolkit for global state (dedicated Auth and Movie slices). Added TanStack React Query for data fetching/caching, and built an AI-assisted 'Netflix GPT' search feature for natural-language movie recommendations.",
      result:
        "A working streaming UI covering auth, dynamic movie browsing with autoplay trailers, and AI-powered search — plus practical experience integrating a BaaS (Firebase) and a public third-party API (TMDB) into a modern Next.js app.",
    },
  },
];

export interface EducationEntry {
  degree: string;
  school: string;
  dates: string;
}

export const education: EducationEntry[] = [
  { degree: "Master of Computer Application (MCA)", school: "MITS College, Gwalior", dates: "2016 – 2019" },
  { degree: "Bachelor of Computer Application (BCA)", school: "Jiwaji University, Gwalior", dates: "2012 – 2016" },
];

export interface CertificationEntry {
  title: string;
  issuer: string;
}

export const certifications: CertificationEntry[] = [
  { title: "Certification in React.js & Node.js", issuer: "Numeric Info System, Gwalior" },
  { title: "Best Team Award — 2021", issuer: "Plus91Labs" },
  { title: "Client Appreciation — 50%+ performance improvement on GCU HALO (USA)", issuer: "EXL" },
];

export const highlights = [
  { value: "6+", label: "years experience" },
  { value: "50%+", label: "page load improvement, client-appreciated" },
  { value: "6+", label: "production apps shipped" },
  { value: "1", label: "sole India-based frontend lead @ EXL" },
];


export const Links = {
  ResumeLink: "https://drive.google.com/file/d/15fAZRyhDsjA6Q8IMvJcsTACwHeIRxIEy/view?usp=sharing"
}