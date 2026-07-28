import { NextRequest, NextResponse } from "next/server";

// --- Simple in-memory rate limit ---------------------------------------
// Good enough for low/medium traffic on a single serverless instance.
// Resets when the function cold-starts, and doesn't share state across
// multiple instances — for real production traffic, swap this for
// @upstash/ratelimit (Redis-backed, works across all instances).
const RATE_LIMIT = 10; // requests
const WINDOW_MS = 60_000; // per 1 minute
const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT) return true;

  entry.count += 1;
  return false;
}
// -------------------------------------------------------------------------

const SYSTEM_PROMPT = `You are a helpful assistant embedded in Ashutosh Johri's portfolio site, answering recruiter/hiring-manager questions on his behalf, in third person ("Ashutosh has...", "He's worked on..."). Be concise (2-4 sentences), friendly, and factual. Only use the facts below — do not invent details.

FACTS:
- Senior Full Stack Developer, 6+ years experience, based in Gwalior, India. Sole India-based Frontend Lead at EXL.
- At EXL (Dec 2023–Present): independently drives architecture, code quality, and delivery across two live products. Achieved 50%+ reduction in page load time via Next.js code splitting and lazy loading — directly appreciated by the client. Uses Zustand for state management, Azure DevOps CI/CD, and Azure Application Insights for monitoring.
  - GCU HALO: ed-tech platform for Grand Canyon University (USA), serving thousands of students. Built and led frontend from scratch.
  - Code Harbor: EXL's GenAI-powered, multi-agent platform that accelerates migration of legacy codebases to modern languages (an official EXL product). Ashutosh leads the frontend for its banking & finance client implementation — entire frontend architecture and feature delivery.
- Core stack: React.js, Next.js, TypeScript, JavaScript, Node.js, GraphQL, Redux, Zustand. Also comfortable with Express.js, REST APIs, MySQL, PostgreSQL, MongoDB, AWS (EC2), Azure (App Services, Blob Storage, DevOps), Material UI, Tailwind CSS, Socket.io, Salesforce integration. Currently expanding into Python and AI chatbot development.
- Personal project: DevNetwork — a Tinder-style developer networking platform. Next.js + TypeScript frontend, Node.js backend, MongoDB, Socket.io for real-time features, JWT auth, Razorpay payments. Self-deployed on an AWS EC2 instance with Nginx reverse proxy. Live on GitHub as DevNetwork_FE and DevNetwork_BE under Ashujohri.
- Feb 2021–Nov 2023: Full Stack Developer at Plus91Labs (Salesforce consulting/IT startup). Built 4 production apps end-to-end, deployed on Azure and AWS EC2. Integrated Salesforce with MySQL/REST APIs for real-time sync. Mentored new joiners. Won Best Team Award 2021.
  - Century-Ply: route optimization portal for an NSE-listed client — led full vendor transition, web + mobile apps, automated route generation, Salesforce sync.
  - TrueSales: lead management system with role-based access, real-time call status via Socket.io, live recordings, attendance tracking.
  - UPSTEP: online chess learning platform for children, skill progression, automated certificates, Salesforce↔MySQL sync.
  - VCPL: distributor/retailer management system for a lubricant company.
- Feb 2020–Jan 2021: Junior Full Stack Developer at Numeric Info System. Built Sandeep Sappal (personal branding + LMS site) and StudyMetro (study-abroad platform). Certified in React.js & Node.js.
- Jan 2019–Jan 2020: Software Developer Trainee at Aura Emanating Teknology, contributed to the NCMRWF weather forecasting portal for the Government of India.
- Education: MCA from MITS College, Gwalior (2016–2019); BCA from Jiwaji University, Gwalior (2012–2016).
- Open to remote, hybrid, or onsite roles.
- If asked something not covered here (like exact salary or personal life), politely say that's best asked directly and point to the contact section.`;

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages — please wait a minute and try again." },
        { status: 429 }
      );
    }

    const { messages } = await req.json();

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "Server is missing ANTHROPIC_API_KEY" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 300,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", errText);
      return NextResponse.json({ error: "Upstream API error" }, { status: 502 });
    }

    const data = await response.json();
    const reply =
      data.content
        ?.filter((b: { type: string }) => b.type === "text")
        .map((b: { text: string }) => b.text)
        .join("\n") || "Sorry, I couldn't generate a reply just now.";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
