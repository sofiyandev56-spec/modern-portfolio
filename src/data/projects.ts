export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short label used when the image can be switched between (e.g. tabs). */
  label?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  overview: string;
  impact: string;
  facts: { label: string; value: string }[];
  technologies: string[];
  github?: string;
  demo?: string;
  repoPrivate?: boolean;
  /** Set for hackathon work: shown as an eyebrow above the title. */
  hackathon?: string;
  /** Concrete capabilities, rendered as a list when present. */
  features?: string[];
  /** Real screenshots of the running product. */
  images?: ProjectImage[];
  /** A wide detail crop shown beneath the screenshots, with its caption. */
  highlight?: ProjectImage & { caption: string };
  visualType:
    | "origin"
    | "xray"
    | "spendsense"
    | "fairfare"
    | "unfold"
    | "programmer-corner"
    | "happynest"
    | "skilltrace"
    | "star"
    | "portfolio"
    | "oil-grader"
    | "lyra"
    | "drivelab"
    | "orion"
    | "touchbar"
    | "liquid-glass-skill"
    | "rto-simulator"
    | "professor"
    | "shaikh-os"
    | "comeback-arc"
    | "campus-wifi"
    | "student-portfolios";
}

export const projects: Project[] = [
  {
    id: "origin",
    number: "01",
    title: "ORIGIN",
    category: "Work / Website / Liquid Glass",
    tagline: "Youth entrepreneurship and innovation network",
    overview:
      "The website of ORIGIN, a youth entrepreneurship and innovation network for school students, where I’m the Technology and Media Executive. I redesigned it in Apple’s Liquid Glass style, with glass that bends the page behind it, connected its forms to a Google Sheet, and launched it on Vercel.",
    impact:
      "Live on Vercel with a strict Content Security Policy. Enquiries and intern applications go to a Google Sheet through an Apps Script webhook that checks every entry, limits floods and emails an alert for each new one.",
    facts: [
      { label: "Role", value: "Technology & Media Exec." },
      { label: "Since", value: "Dec 2026" },
      { label: "Status", value: "Live" },
    ],
    technologies: ["JavaScript", "React", "Vite", "Tailwind CSS", "Framer Motion", "Google Apps Script", "Vercel"],
    features: [
      "Liquid Glass navigation and sheets whose rims bend and colour-split the page behind them, with SVG displacement maps",
      "A navigation bar that turns from dark glass to light glass over white sections",
      "Enquiry and intern-application forms saved to Google Sheets, with validation, rate limits and email alerts",
      "A hiring page for four intern roles, usable by keyboard and screen reader, and Reduce Motion aware",
    ],
    images: [
      {
        src: "/images/origin/home.jpg",
        alt: "ORIGIN's home page: the pixel ORIGIN wordmark and “Youth entrepreneurship and innovation network”, under a Liquid Glass navigation bar, over a photo of students at laptops",
        width: 1600,
        height: 900,
        label: "Home",
      },
    ],
    demo: "https://origin-web-iota.vercel.app",
    repoPrivate: true,
    visualType: "origin",
  },
  {
    id: "xray-portfolio",
    number: "02",
    title: "X-RAY PORTFOLIO",
    category: "Main Portfolio / WebGL / Fluid Simulation",
    tagline: "My main portfolio",
    overview:
      "My main portfolio. The cursor stirs a fluid simulation that turns the photo into an x-ray, and the autograph signs itself stroke by stroke, at the pace of a real hand.",
    impact:
      "It opens as a blueprint and develops into a photo; under the cursor the photo wipes back to the skeleton and the MacBook's M4 chip. Built with Vite and no framework, so the whole site ships as a small static bundle, and it respects Reduce Motion.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Stack", value: "Vite + Three.js" },
      { label: "Status", value: "Live" },
    ],
    technologies: ["JavaScript", "Vite", "Three.js", "GLSL", "GSAP", "Lenis"],
    images: [
      {
        src: "/images/portfolio/xray-hero.jpg",
        alt: "The X-Ray Portfolio: Sofiyan Shaikh's photo half wiped back to an x-ray of the skull and a MacBook's insides",
        width: 1200,
        height: 630,
        label: "Hero",
      },
    ],
    demo: "https://xray-portfolio-five.vercel.app",
    github: "https://github.com/sofiyandev56-spec/xray-portfolio",
    visualType: "xray",
  },
  {
    id: "lyra",
    number: "03",
    title: "LYRA",
    category: "Native Mac App / Local AI",
    tagline: "A personal AI assistant that lives on the Mac",
    overview:
      "A personal AI assistant that lives on the Mac: a SwiftUI app with a background service as its brain. Its main model runs on the Mac, so mail and memory stay private. It briefs the day from Gmail, Calendar and Classroom, and asks before anything risky. In progress.",
    impact:
      "Every action passes one gate that decides whether to do it, tell me or ask first, and writes it to a sealed log. Text it reads in mail or on web pages is never treated as an instruction, and a kill switch stops everything until Touch ID allows it again.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Platform", value: "macOS" },
      { label: "Status", value: "In progress" },
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "TypeScript",
      "Node.js",
      "MCP",
      "Local LLM",
      "Touch ID",
    ],
    features: [
      "A SwiftUI app and a background service that talk over XPC and check each other’s signature",
      "Today: deadlines, events and mail that wants an answer, from a read-only Google skill",
      "A web search skill that asks first if a search would repeat something private",
      "Memory that stays on the Mac, and an approval step for each risky action",
    ],
    images: [
      {
        src: "/images/lyra/today.jpg",
        alt: "LYRA’s Today page with sample data: the next event, what is due, the day’s calendar and mail that wants an answer",
        width: 1600,
        height: 900,
        label: "Today",
      },
    ],
    repoPrivate: true,
    visualType: "lyra",
  },
  {
    id: "drivelab",
    number: "04",
    title: "DRIVELAB",
    category: "Web App / 3D Simulator / Three.js",
    tagline: "Practise the Gujarat driving test in a browser",
    overview:
      "A free 3D simulator of Gujarat’s four-wheeler driving test, for phones and computers. Practise the hill start, parallel parking, figure 8 and reverse S in three cars, sit a 30-checkpoint exam, and replay your last 12 seconds to see why you failed. Unofficial.",
    impact:
      "A touched kerb ends the run, then it names the part of the car that crossed the line and replays it from above. It has a wheel and pedals on screen for phones and a guide in English and Gujarati. It is unofficial: track dimensions and scoring are approximate.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Stack", value: "Three.js + Vite" },
      { label: "Status", value: "Live" },
    ],
    technologies: [
      "JavaScript",
      "Three.js",
      "WebGL",
      "Vite",
      "Node Test Runner",
      "Vercel",
    ],
    features: [
      "Four exercises on one track: hill start, parallel parking, figure 8 and reverse S",
      "Three cars, each with its own size, turning circle and cabin",
      "Vehicle dynamics at a fixed 120 steps a second, separate from the rendering and covered by tests",
      "Practice with live coaching, or a full exam through 30 checkpoints",
    ],
    images: [
      {
        src: "/images/drivelab/home.jpg",
        alt: "DriveLab’s home page: “RTO Driving Test Simulator” beside a car on a cone-lined test track",
        width: 1600,
        height: 900,
        label: "Home",
      },
    ],
    demo: "https://gujarat-driving-lab.vercel.app",
    github: "https://github.com/sofiyandev56-spec/gujarat-driving-lab",
    visualType: "drivelab",
  },
  {
    id: "spendsense",
    number: "05",
    title: "SPENDSENSE",
    category: "Full-Stack / Personal Finance / AI Assistant",
    tagline: "Your money. Your language. Your control.",
    overview:
      "A personal finance manager for income, expenses, budgets, savings goals and reports, with an assistant you can type or talk to in English, Hindi or Hinglish. It answers only from your own records, and Postgres row-level security keeps each person’s data their own.",
    impact:
      "Live on Vercel, with the API on Render and the database on Supabase. Money is kept as exact decimals and periods follow the user’s time zone, every ₹ figure the assistant gives is checked against the records before it is shown, and it works with or without an AI model.",
    facts: [
      { label: "Stack", value: "Next.js + FastAPI" },
      { label: "Database", value: "Supabase Postgres" },
      { label: "Status", value: "Live" },
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Recharts",
      "TanStack Query",
      "Python",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
    ],
    features: [
      "Income and expenses in ₹ with categories, payment methods, search and filters",
      "Monthly budgets with early warnings, and savings goals that never double-count",
      "Analytics and reports for any month, year or range, as PDF (₹ and Hindi rendered correctly) or CSV",
      "An assistant in English, हिंदी or Hinglish, by text or voice, answering only from your own records",
      "Row Level Security in Postgres, so each person can only ever read their own data",
    ],
    images: [
      {
        src: "/images/spendsense/landing.jpg",
        alt: "SpendSense's landing page: “Your money. Your language. Your control.”, with sign-up buttons and four feature cards",
        width: 1600,
        height: 900,
        label: "Landing",
      },
    ],
    demo: "https://spendsense-nine-delta.vercel.app",
    repoPrivate: true,
    visualType: "spendsense",
  },
  {
    id: "fairfare",
    number: "06",
    title: "FAIRFARE",
    category: "Web App / Flight Metasearch / Collaboration",
    tagline: "Every fare itemised, every seller ranked twice",
    overview:
      "A flight search for India that itemises every fare (base fare, airport taxes and seller fees, with no markup of its own) and ranks sellers twice: cheapest overall and cheapest you can trust. Hari had the idea and the first build; I redesigned it with a liquid-glass interface, wired in live fares, and hardened, tested and shipped it.",
    impact:
      "Live fares come from the Travelpayouts (Aviasales) API through server routes, so the key never reaches the browser, and when that source is unavailable the site says so and shows clearly labelled demo data instead of pretending.",
    facts: [
      { label: "Role", value: "Redesign & release" },
      { label: "Team", value: "With Hari" },
      { label: "Status", value: "Live" },
    ],
    technologies: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Vitest", "Python", "FastAPI"],
    features: [
      "Every fare itemised: base fare, mandatory airport taxes and seller fees, with zero FairFare markup",
      "Two rankings for every search: the cheapest offer and the cheapest from trusted sellers",
      "Live fares and a flexible-date strip from the Travelpayouts (Aviasales) Data API",
      "Liquid-glass interface with airport autocomplete, price alerts and INR, USD or EUR prices",
    ],
    images: [
      {
        src: "/images/fairfare/home.jpg",
        alt: "FairFare's home page: “Pure aviation metasearch.”, a Delhi to Mumbai search, and live fares for each day of the week",
        width: 1600,
        height: 900,
        label: "Home",
      },
    ],
    demo: "https://fairfare-neon.vercel.app",
    github: "https://github.com/sofiyandev56-spec/fairfare",
    visualType: "fairfare",
  },
  {
    id: "orion",
    number: "07",
    title: "ORION",
    category: "Full-Stack / Personal Assistant / PWA",
    tagline: "Assignments, calendar and mail in one private place",
    overview:
      "A private assistant that installs like an app on Mac and Android. It brings assignments, calendar and mail from two Google accounts into one place, ranks the work by rules it can explain, and suggests study time that reaches the calendar only when I approve it.",
    impact:
      "I use it as a private app: only my listed accounts can sign in, Google access to mail and classes is read-only, and it cannot send mail. Its study-time blocks go to a separate calendar, so existing events are never touched.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Stack", value: "Next.js + Neon" },
      { label: "Status", value: "Live, private" },
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "PostgreSQL",
      "Neon",
      "Google APIs",
      "Web Push",
      "Vitest",
    ],
    features: [
      "Several Google accounts under one sign-in, each with its own encrypted token and sync state",
      "Tasks ranked by due date, effort, marks and pins, with the reason shown",
      "Free calendar gaps found and proposed as study blocks, saved only after approval",
      "Mail sorting that learns from corrections, with unclear mail kept for review",
    ],
    images: [
      {
        src: "/images/orion/today.jpg",
        alt: "Orion’s Today page in demo mode: what to do next, overdue and coming tasks, and a timeline with suggested study time to approve",
        width: 1600,
        height: 900,
        label: "Today",
      },
    ],
    repoPrivate: true,
    visualType: "orion",
  },
  {
    id: "touchbar",
    number: "08",
    title: "TOUCHBAR",
    category: "Native Mac App / Utility",
    tagline: "Trackpad edges as volume and brightness sliders",
    overview:
      "A Mac menu bar app that turns the edges and corners of the trackpad into sliders for volume, brightness and media, with a Liquid Glass display and haptic ticks. Native Swift, with no third-party code and no network access.",
    impact:
      "The cursor stays still while a finger slides along an edge, palms and two-finger scrolling are ignored, and hardware writes run off the main thread so the level follows the finger. Open source under a free licence, with nothing sent anywhere.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Platform", value: "macOS 14+" },
      { label: "Status", value: "Open source" },
    ],
    technologies: [
      "Swift 6",
      "SwiftUI",
      "AppKit",
      "CoreAudio",
      "Liquid Glass",
    ],
    features: [
      "Edge sliders and corner swipes for volume, brightness, keyboard light and tracks",
      "Double-tap shortcuts on all four corners",
      "A live map of the trackpad in Settings to test and edit each zone",
      "Three display styles, haptic strength, presets, and import or export as JSON",
    ],
    images: [
      {
        src: "/images/touchbar/blueprint.jpg",
        alt: "Blueprint drawing of TouchBar: a trackpad with slide zones on its edges and the volume level shown above it",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    github: "https://github.com/sofiyandev56-spec/TouchBar",
    visualType: "touchbar",
  },
  {
    id: "unfold",
    number: "09",
    title: "UNFOLD",
    category: "Native iOS App / Apple Intelligence",
    tagline: "A learning arcade for iPhone Duo",
    overview:
      "A learning arcade for Swift and Apple frameworks on iPhone Duo. Its four games use the hinge as the controller, and an on-device Apple Intelligence coach answers from the app's own lessons.",
    impact:
      "The games read the hinge through iOS 27.1's onHingeChange and reservedRegions APIs, and the coach runs on device with FoundationModels, grounded in the app's own curriculum.",
    facts: [
      { label: "Type", value: "Native iOS app" },
      { label: "Platform", value: "iPhone Duo" },
      { label: "Year", value: "2026" },
    ],
    technologies: ["Swift", "SwiftUI", "FoundationModels", "Liquid Glass", "Xcode"],
    images: [
      {
        src: "/images/unfold/arcade.webp",
        alt: "Unfold's Arcade on iPhone Duo's inner display: today's game, Swift Sprint, with a Liquid Glass sidebar",
        width: 1600,
        height: 1126,
        label: "Arcade",
      },
    ],
    github: "https://github.com/sofiyandev56-spec/Unfold",
    visualType: "unfold",
  },
  {
    id: "programmer-corner",
    number: "10",
    title: "PROGRAMMER CORNER",
    category: "Native iOS App / Learning",
    tagline: "A SwiftUI app for learning Swift",
    overview:
      "A SwiftUI app for learning Swift: 52 lessons across 8 topics, 8 mini-games, and XP, levels and badges. Designed with Liquid Glass, with VoiceOver and Reduce Motion support.",
    impact:
      "Every lesson carries code samples, and progress, XP and badges are saved on device. The Liquid Glass interface uses zoom transitions and haptics.",
    facts: [
      { label: "Type", value: "Native iOS app" },
      { label: "Platform", value: "iPhone" },
      { label: "Year", value: "2026" },
    ],
    technologies: ["Swift", "SwiftUI", "Liquid Glass", "Xcode"],
    images: [
      {
        src: "/images/programmer-corner/blueprint.jpg",
        alt: "Blueprint drawing of Programmer Corner: a phone with a lesson list, an XP bar and a badge",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    github: "https://github.com/sofiyandev56-spec/iOS-Development-Workshop",
    visualType: "programmer-corner",
  },
  {
    id: "liquid-glass-skill",
    number: "11",
    title: "LIQUID GLASS SKILL",
    category: "Open Source / Design System / AI Agents",
    tagline: "Teaches AI agents to design in Liquid Glass",
    overview:
      "An open-source skill that teaches AI coding agents to build in Apple’s Liquid Glass style, with kits for websites, PDFs and slides, exact design tokens, and a checker for generic AI-made design. It builds on three MIT-licensed projects, credited in the repo.",
    impact:
      "An agent reads one file and gets tested kits instead of researching the style again for each project. I use it for my own sites, notes and slides. Version 2 merges in work by Emil Kowalski, dickwu and zerowing, all under the MIT licence.",
    facts: [
      { label: "Role", value: "Author" },
      { label: "Licence", value: "MIT" },
      { label: "Status", value: "Open source" },
    ],
    technologies: [
      "CSS",
      "JavaScript",
      "WebGL",
      "Node.js",
      "Swift",
      "Markdown",
    ],
    features: [
      "A framework-free web kit: glass bars, cards, switches, sliders and a theme switch",
      "Markdown to PDF notes, and an outline to an editable PowerPoint deck",
      "Exact iOS 26 colours, materials, type scales, radii and springs",
      "Checkers for contrast and for the common signs of AI-made design",
    ],
    images: [
      {
        src: "/images/liquid-glass/web-kit.jpg",
        alt: "The skill’s web kit demo: glass toolbar and tab bar over frosted cards, switches and a slider",
        width: 1600,
        height: 900,
        label: "Web kit",
      },
    ],
    github: "https://github.com/sofiyandev56-spec/liquid-glass-design-skill",
    visualType: "liquid-glass-skill",
  },
  {
    id: "happynest-clinic",
    number: "12",
    title: "HAPPYNEST CLINIC",
    category: "Full-Stack Web App / Healthcare",
    tagline: "Pediatric Clinic Booking & Patient Management System",
    overview:
      "Booking and patient management for a pediatric clinic. Parents book slots and fill in intake forms from their phones; the doctor runs the day from one dashboard and signs off immunizations against the IAP checklist.",
    impact:
      "Parents book a slot and submit intake details from their phone instead of calling the clinic. On the other side, the doctor gets a queue of upcoming appointments, an immunization checklist to sign off on, and walk-in handling with tiered consultation fees.",
    facts: [
      { label: "Role", value: "Team Project" },
      { label: "Stack", value: "TanStack + Supabase" },
      { label: "Status", value: "Deployed" },
    ],
    technologies: [
      "TypeScript",
      "React",
      "TanStack Start",
      "TanStack Router",
      "Supabase",
      "Tailwind CSS",
      "Zod",
      "Vite",
    ],
    demo: "https://happy-nest-clinic.vercel.app",
    repoPrivate: true,
    images: [
      {
        src: "/images/happynest/dashboard.webp",
        alt: "HappyNest clinic dashboard: appointment timeline, patient queue, and immunization checklist",
        width: 1600,
        height: 900,
        label: "Dashboard",
      },
    ],
    visualType: "happynest",
  },
  {
    id: "skilltrace",
    number: "13",
    title: "SKILLTRACE",
    category: "GovTech / Full-Stack / Data Integrity",
    tagline: "Skilling-outcomes tracking for government training programmes",
    hackathon: "Smart India Hackathon 2026 · Internal Hackathon",
    overview:
      "Government skilling programmes record enrolment, attendance and certification — but rarely what happens afterwards. Trainees change phone numbers, employers report inconsistently, and a placement letter gets counted as a job. Without credible post-training data, nobody can tell which centres actually work.",
    impact:
      "SkillTrace follows trainees after the course ends and attaches an evidence tier to every figure. Employment counts only after three months at the same employer, and each number shows how much of it is bank-verified, corroborated, self-reported or stale. When an employer and a trainee disagree, the record is held out of the totals until a reviewer rules on it.",
    features: [
      "Reported placement vs verified employment shown side by side — on the seeded demo data, 50% on record drops to 6.6% after the 3-month rule, and the dashboard says so",
      "Four evidence tiers (Verified, Corroborated, Self-reported, Stale) with a click-through breakdown on every figure",
      "Disputed records held with both claims visible, excluded from outcomes until resolved or sent for field verification",
      "Consent withdrawal that removes a person from every aggregate immediately, with a before/after receipt",
      "Messaging-style check-in simulator, a public no-login employer confirmation page, and a follow-up queue for unreachable trainees",
      "Government-portal interface in English, Hindi and Marathi, with text-size and high-contrast controls, policy and accessibility pages",
    ],
    facts: [
      { label: "Hackathon", value: "SIH 2026 · Internal" },
      { label: "Role", value: "Team Lead of six" },
      { label: "Team", value: "Tech Titans" },
      { label: "Status", value: "Prototype" },
    ],
    technologies: [
      "React 18",
      "Vite",
      "React Router",
      "Recharts",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "JWT Auth",
    ],
    images: [
      {
        src: "/images/skilltrace/dashboard.webp",
        alt: "SkillTrace governance dashboard: filters for cohort, course, centre, district and demographic, with reported placement rate and verified employment rate shown side by side",
        width: 1600,
        height: 1000,
        label: "Dashboard",
      },
      {
        src: "/images/skilltrace/disputes.webp",
        alt: "SkillTrace disputed records screen: a table of open disputes with Assign field officer and Resolve actions",
        width: 1600,
        height: 1000,
        label: "Disputes",
      },
    ],
    highlight: {
      src: "/images/skilltrace/verified-rule.webp",
      alt: "Reported placement rate 50% next to verified employment rate 6.6%, joined by an 'after the 3-month rule' filter, with a note that 6,499 trainees reported as placed cannot be shown to have held the job for three months",
      width: 1600,
      height: 354,
      caption:
        "The figure the system exists to expose: 50% reported placement becomes 6.6% verified employment once the 3-month rule is applied.",
    },
    github: "https://github.com/sofiyandev56-spec/skilltrace-sih2026",
    visualType: "skilltrace",
  },
  {
    id: "rto-simulator",
    number: "14",
    title: "RTO TRACK SIMULATOR",
    category: "3D Simulator / Vehicle Physics",
    tagline: "The Gujarat driving test on a physics engine",
    overview:
      "A second simulator of the Gujarat driving test, this time on a full physics engine. Rapier drives the chassis and suspension of three automatic cars, the cockpit has three live mirrors, and a rule engine marks each exam run pass or fail. Unofficial.",
    impact:
      "Each car has its own mass, wheelbase, turning circle and centre of gravity, with published figures and engineering estimates labelled apart. An exam run ends in a report that lists each mistake with its time. It is unofficial and made for practice.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Physics", value: "Rapier 3D" },
      { label: "Status", value: "On GitHub" },
    ],
    technologies: [
      "TypeScript",
      "React",
      "Three.js",
      "React Three Fiber",
      "Rapier",
      "Zustand",
      "Tailwind CSS",
      "Vitest",
    ],
    features: [
      "Rigid-body chassis with ray-cast suspension and Ackermann steering",
      "Six stations, from the entry gate through the slope, parking, figure 8 and reverse S to the exit",
      "Three mirrors rendered live, an instrument cluster and a moving gear lever",
      "Tests that drive the physics without a screen",
    ],
    images: [
      {
        src: "/images/rto-simulator/cockpit.jpg",
        alt: "The simulator’s cockpit view: steering wheel, live instruments and mirrors, with coaching for the first station",
        width: 1600,
        height: 900,
        label: "Cockpit",
      },
    ],
    github: "https://github.com/sofiyandev56-spec/gujarat-rto-adtt-simulator",
    visualType: "rto-simulator",
  },
  {
    id: "professor",
    number: "15",
    title: "PROFESSOR",
    category: "AI Web App / Planning / Prototype",
    tagline: "An AI strategist that attacks its own plan",
    overview:
      "An AI planner that interviews you about a goal, drafts a plan in phases, attacks its own plan, fixes the weak points, and writes a fallback for the steps that can fail. It runs on the open-weight gpt-oss-120b, held to strict JSON schemas.",
    impact:
      "Each stage is one model call that must return an exact shape, so the interface never has to guess at the answer. When something goes wrong in real life, you file a field report and it re-plans around what happened. It runs locally with a free API key.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Model", value: "gpt-oss-120b" },
      { label: "Status", value: "Prototype" },
    ],
    technologies: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Zod",
      "NVIDIA API",
    ],
    features: [
      "Five stages: interview, draft, critique, revise and re-plan",
      "The model’s reasoning streamed to the screen while it works",
      "Strict JSON Schema output, checked with schemas shared by the server and the interface",
      "Works with any OpenAI-compatible model, including one on your own computer",
    ],
    images: [
      {
        src: "/images/professor/plan.jpg",
        alt: "Professor’s example plan, “Operation Lisbon”, with tabs for the operation, opposition, risks and field reports",
        width: 1600,
        height: 900,
        label: "Example plan",
      },
    ],
    repoPrivate: true,
    visualType: "professor",
  },
  {
    id: "shaikh-os",
    number: "16",
    title: "SHAIKH OS",
    category: "Android App / Security / Prototype",
    tagline: "A second, locked space on one phone",
    overview:
      "An Android app that gives one phone a second, locked space. It sets up a separate work profile with its own apps and home screen, and pauses them behind a PIN checked with a hardware-backed key. A working prototype on a Galaxy S23 FE.",
    impact:
      "It began with a feasibility study of what Android really allows an app to do, and a written threat model that states what the lock does not protect against. It needs no root: Android itself keeps the two spaces apart.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Platform", value: "Android" },
      { label: "Status", value: "Prototype" },
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Android Keystore",
      "Work Profiles",
    ],
    features: [
      "A separate Android work profile with its own apps, data and home screen",
      "A PIN stretched 600,000 times and tied to a key that cannot leave the phone’s hardware",
      "Growing delays after wrong tries, which survive a restart",
      "Locks itself when the screen turns off and when the phone starts",
    ],
    images: [
      {
        src: "/images/shaikh-os/blueprint.jpg",
        alt: "Blueprint drawing of Shaikh OS: a phone holding a second, locked space with a ring and a keypad",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    github: "https://github.com/sofiyandev56-spec/Shaikh-OS",
    visualType: "shaikh-os",
  },
  {
    id: "comeback-arc",
    number: "17",
    title: "COMEBACK ARC",
    category: "Android App / Productivity",
    tagline: "A semester timetable that keeps score",
    overview:
      "An Android app I built to run my own semester: a timetable you tick off, a daily score, streaks, reminders, and one win and one fix to close each day. It works offline, and everything stays on the phone.",
    impact:
      "Key blocks count more than light ones, and a day at 70% or more keeps the streak. The plan changes with the part of the semester, from normal weeks to exams and holidays, and the app has no internet permission at all.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Platform", value: "Android" },
      { label: "Year", value: "2026" },
    ],
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "Java",
      "Android WebView",
    ],
    features: [
      "Day plans for home, library, travel, exam and holiday days",
      "A weighted daily score and a streak",
      "Exact reminders that survive a restart",
      "Backup and restore, with nothing leaving the phone",
    ],
    images: [
      {
        src: "/images/comeback-arc/blueprint.jpg",
        alt: "Blueprint drawing of Comeback Arc: a phone with the day’s score, a streak and timetable blocks to tick off",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    github: "https://github.com/sofiyandev56-spec/ComebackArc",
    visualType: "comeback-arc",
  },
  {
    id: "campus-wifi",
    number: "18",
    title: "CAMPUS WI-FI",
    category: "Native Mac App / Networking",
    tagline: "Says which part of the Wi-Fi is broken",
    overview:
      "A Mac menu bar app that says in plain language why the college Wi-Fi isn’t working: the radio, the network, the internet or the sign-in page. It uses about 16 MB of memory and next to no processor time when idle.",
    impact:
      "It checks when the network changes, after sleep and when the menu opens, and slows down when all is well. One click copies a report for the IT desk. It only watches and explains: it never signs in or stores a password for you.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Platform", value: "macOS 14+" },
      { label: "Tests", value: "43" },
    ],
    technologies: [
      "Swift 6",
      "AppKit",
      "CoreWLAN",
      "Network.framework",
      "Swift Testing",
    ],
    features: [
      "Four checks: Wi-Fi radio, network, internet and sign-in page",
      "A clear verdict with what to do next",
      "Hints for a VPN, a weak signal or intercepted traffic",
      "About 16 MB of memory, measured on a MacBook Air M4",
    ],
    images: [
      {
        src: "/images/campus-wifi/blueprint.jpg",
        alt: "Blueprint drawing of Campus Wi-Fi: a menu bar panel with four checks, the last one failing",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    repoPrivate: true,
    visualType: "campus-wifi",
  },
  {
    id: "star-portfolio",
    number: "19",
    title: "STAR PORTFOLIO",
    category: "Portfolio / WebGL / Motion Design",
    tagline: "A star-guided scroll portfolio",
    overview:
      "A scroll portfolio guided by a mint star that answers the cursor, draws constellations between words and opens a portal for the name in the hero.",
    impact:
      "Built from scratch in Next.js with Three.js, GSAP and Lenis, with light and dark themes, and the CV and résumé generated from the same source.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Stack", value: "Next.js + Three.js" },
      { label: "Status", value: "Live" },
    ],
    technologies: ["TypeScript", "Next.js", "React", "Three.js", "GSAP", "Lenis", "Tailwind CSS"],
    images: [
      {
        src: "/images/portfolio/star-hero.jpg",
        alt: "The Star Portfolio's hero: 'Sofiyan Shaikh' behind a dust portal with a mint star at its centre",
        width: 1440,
        height: 900,
        label: "Hero",
      },
    ],
    demo: "https://starportfolio-nu.vercel.app",
    visualType: "star",
  },
  {
    id: "modern-portfolio",
    number: "20",
    title: "3D MODEL PORTFOLIO",
    category: "Portfolio / 3D Web / Motion Design",
    tagline: "This site — my first portfolio",
    overview:
      "My first portfolio, and the site you are on, with a scanned 3D bust in the hero and scroll-driven animation. Simplifying the 1.4-million-triangle scan cut the hero from 39 MB to 2.4 MB.",
    impact:
      "Renders the scanned model in the browser alongside spring-based motion, smooth scrolling and an inertial project slider, all typed end to end and built as a static production bundle.",
    facts: [
      { label: "Role", value: "Solo Build" },
      { label: "Stack", value: "Next.js + Three.js" },
      { label: "Rendering", value: "React Three Fiber" },
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Three.js",
      "React Three Fiber",
      "Framer Motion",
      "Tailwind CSS",
      "GSAP",
    ],
    images: [
      {
        src: "/images/portfolio/showcase.webp",
        alt: "The 3D Model Portfolio: interactive WebGL scene, custom shaders and kinetic motion design",
        width: 1600,
        height: 900,
        label: "Showcase",
      },
    ],
    demo: "https://sofiyan-shaikh.vercel.app",
    github: "https://github.com/sofiyandev56-spec/modern-portfolio",
    visualType: "portfolio",
  },
  {
    id: "student-portfolios",
    number: "21",
    title: "STUDENT PORTFOLIOS",
    category: "Websites / WebGL / For Fellow Students",
    tagline: "Six portfolios for fellow students",
    overview:
      "Six portfolio sites I built for fellow students at Karnavati University: five on my Star design and one on my 3D Model design, each with its owner’s own story, projects and links. All six are live.",
    impact:
      "Each site keeps its owner’s words, projects and links in data files, apart from the design, and runs on Vercel under its owner’s name.",
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Sites", value: "6" },
      { label: "Status", value: "Live" },
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Three.js",
      "GSAP",
      "Lenis",
      "Tailwind CSS",
    ],
    features: [
      "Five sites on the Star design and one on the 3D Model design",
      "Their own projects, education and achievements on each site",
      "The scroll-driven 3D scenes of my own sites, carried over",
    ],
    images: [
      {
        src: "/images/student-portfolios/blueprint.jpg",
        alt: "Blueprint drawing of six small browser windows, five with a star and one with a 3D solid",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    visualType: "student-portfolios",
  },
  {
    id: "oil-grader",
    number: "22",
    title: "OIL GRADER",
    category: "IoT / ESP32 / Team Project",
    tagline: "Used cooking oil, graded in 30 seconds",
    overview:
      "A collector for used cooking oil. Pour it through the funnel and in about 30 seconds an ESP32 checks its temperature, darkness, water and thickness, then shows a green, yellow or red grade and credits points per litre to an RFID card. In progress, leading a team of six.",
    impact:
      "Gives street vendors and households a cheap answer, read by colour alone, to whether oil is safe to use again, and a reason not to pour it down the drain: points for every litre, and graded oil ready for collectors. Built to cost under ₹5,000; due December 2026 as a team semester project.",
    facts: [
      { label: "Role", value: "Team Lead of six" },
      { label: "Type", value: "Semester project" },
      { label: "Status", value: "In progress" },
    ],
    technologies: ["ESP32", "Arduino", "Internet of Things", "Sensors", "RFID"],
    features: [
      "Takes only cooled oil, below 40°C, checked by a waterproof temperature probe",
      "Finds water by conductivity between two steel electrodes",
      "Scores darkness with a colour sensor, and thickness by timing the flow past two IR sensors",
      "Shows the grade on green, yellow and red lights and a small screen",
      "Logs litres and points to an RFID card, and alerts the collector over Wi-Fi",
    ],
    images: [
      {
        src: "/images/oil-grader/blueprint.jpg",
        alt: "Blueprint drawing of Oil Grader: a funnel on a collector box with grade lights, a screen and an RFID card",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    highlight: {
      src: "/images/oil-grader/how-it-connects.jpg",
      alt: "Diagram: a temperature probe, colour sensor, steel electrodes, two IR flow sensors, a level sensor and an RFID reader feed an ESP32, which drives an OLED screen, grade lights and a buzzer, a pump relay and a Wi-Fi alert",
      width: 1600,
      height: 900,
      caption:
        "How it connects: six sensors feed the ESP32, which grades the oil and drives the screen, the grade lights, the pump and a Wi-Fi alert to the collector.",
    },
    visualType: "oil-grader",
  },
];
