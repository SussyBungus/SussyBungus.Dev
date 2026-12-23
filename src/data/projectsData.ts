export interface ProjectCaseStudy {
    slug: string;
    number: string;
    title: string;
    category: string;
    tagline: string;
    status: string;
    year: string;
    image: string;
    demoUrl?: string;
    githubUrl?: string;
    overview: string;
    problem: {
        headline: string;
        details: string[];
    };
    solution: {
        headline: string;
        details: string[];
    };
    architecture: {
        headline: string;
        description: string;
        flow: { step: string; title: string; desc: string }[];
    };
    technologies: { name: string; role: string }[];
    challenges: {
        title: string;
        description: string;
        resolution: string;
    }[];
    learnings: string[];
    metrics: { label: string; value: string }[];
}

export const projectsData: Record<string, ProjectCaseStudy> = {
    "monkey-devs": {
        slug: "monkey-devs",
        number: "01",
        title: "Monkey Devs",
        category: "Web Studio & Engineering",
        tagline: "Developer collective & creative studio crafting high-craft web applications, modern sites, and digital products.",
        status: "Live Production",
        year: "2025 — Present",
        image: "/monkeydevs.svg",
        demoUrl: "http://monkeydevs.com/",
        githubUrl: "https://github.com/SussyBungus",
        overview:
            "Monkey Devs is our flagship software and creative development collective focused on building fast, visually refined, and functional web experiences. From custom full-stack platforms and interactive UI systems to rapid digital prototyping, Monkey Devs bridges clean product engineering with modern design craft.",
        problem: {
            headline: "Small teams and creators often struggle to balance custom visual polish with scalable engineering.",
            details: [
                "Generic website builders feel templated and bottleneck custom interactivity or API integrations.",
                "Slow, bloated front-end bundles hurt mobile load times and user retention.",
                "Connecting modern design systems directly to production full-stack backends often creates handoff friction.",
            ],
        },
        solution: {
            headline: "End-to-end modern Next.js studio pipeline combining glass UI systems with clean backend architecture.",
            details: [
                "Custom React & Next.js architecture engineered for sub-second page transitions and SEO.",
                "Reusable motion & glassmorphism component primitives tuned for 60fps mobile and desktop rendering.",
                "Rapid deployment workflows pairing serverless APIs, edge caching, and Supabase backends.",
            ],
        },
        architecture: {
            headline: "Modular Full-Stack Web Architecture & Edge Delivery",
            description:
                "Designed around a unified Next.js App Router core, composable UI tokens, and globally distributed edge hosting for instant responsiveness.",
            flow: [
                {
                    step: "01",
                    title: "Design System & Prototyping",
                    desc: "Component-driven tokens in Tailwind CSS v4 with responsive glass and dark-mode parity.",
                },
                {
                    step: "02",
                    title: "Frontend Core (Next.js + React)",
                    desc: "Static and dynamic server-rendered routes paired with smooth GSAP and Motion animations.",
                },
                {
                    step: "03",
                    title: "API & Data Layer",
                    desc: "Type-safe TypeScript endpoints backed by Supabase PostgreSQL and serverless functions.",
                },
                {
                    step: "04",
                    title: "Edge Deployment (monkeydevs.com)",
                    desc: "Automated CI/CD builds delivering cached assets and responsive pages globally.",
                },
            ],
        },
        technologies: [
            { name: "Next.js", role: "App Router, static optimization, and full-stack routing" },
            { name: "TypeScript", role: "Strict end-to-end type safety across UI and APIs" },
            { name: "Tailwind CSS", role: "Modular styling tokens and responsive layouts" },
            { name: "GSAP & Motion", role: "Smooth scroll choreography and micro-interactions" },
            { name: "Supabase", role: "PostgreSQL database, auth, and cloud persistence" },
        ],
        challenges: [
            {
                title: "Balancing Rich Motion Effects with Mobile Performance",
                description:
                    "Complex blur layers and scroll-linked animations can degrade frame rates on lower-powered mobile devices.",
                resolution:
                    "Standardized GPU-composited transforms (`translateZ(0)`), reduced-motion fallbacks, and lightweight vector graphics for instant paint times.",
            },
        ],
        learnings: [
            "Shipping cohesive studio work requires aligning visual craft, performance budgets, and clear client communication.",
            "Reusable component primitives speed up project iteration without sacrificing custom personality.",
            "Strong typography and micro-interactions elevate perceived product quality immediately.",
        ],
        metrics: [
            { label: "Live Domain", value: "monkeydevs.com" },
            { label: "Core Stack", value: "Next.js + TS" },
            { label: "Focus", value: "Web & Product Dev" },
        ],
    },
    focusai: {
        slug: "focusai",
        number: "05",
        title: "FocusAI",
        category: "AI & Productivity",
        tagline: "Intelligent study companion that deconstructs complex coursework into adaptive, bite-sized milestones.",
        status: "Production Prototype",
        year: "2024 — 2025",
        image: "/focusai.png",
        demoUrl: "https://focusai-gray.vercel.app",
        githubUrl: "https://github.com/SussyBungus",
        overview:
            "FocusAI is engineered to dismantle the psychological friction of academic procrastination. By transforming intimidating multi-week assignment rubrics into sequenced, prioritized milestone cards with built-in distraction-free study intervals, FocusAI helps students maintain steady momentum and reduce deadline panic.",
        problem: {
            headline: "Cognitive overload and procrastination spikes in high school & university coursework.",
            details: [
                "Vague, lengthy syllabi leave students feeling paralyzed about where to begin.",
                "Static to-do lists don't adapt when a student falls behind or finishes ahead of schedule.",
                "Frequent context switching between calendar apps, timers, and note docs destroys deep focus states.",
            ],
        },
        solution: {
            headline: "Algorithmic syllabus decomposition paired with focused Pomodoro sprints.",
            details: [
                "Automated task chunking: parses assignment requirements and generates day-by-day sub-deliverables.",
                "Adaptive scheduling: dynamically rebalances upcoming workloads when study sessions are missed.",
                "Distraction-free environment: integrated audio cues, interval timers, and minimal glass interface.",
            ],
        },
        architecture: {
            headline: "Full-Stack Serverless Pipeline with Edge Caching & Streaming AI",
            description:
                "Built on Next.js 16 App Router with Supabase PostgreSQL handling relational student state, while OpenAI streaming endpoints power rapid milestone generation.",
            flow: [
                {
                    step: "01",
                    title: "Client Workspace (Next.js 16 + React 19)",
                    desc: "Interactive glass bento UI with optimistic updates and local cache sync.",
                },
                {
                    step: "02",
                    title: "Edge API Routes & Validation",
                    desc: "Validates assignment schema, enforces rate limits, and coordinates secure session tokens.",
                },
                {
                    step: "03",
                    title: "OpenAI GPT-4 Processing Engine",
                    desc: "Streams milestone breakdowns with structured JSON parsing and difficulty weighting.",
                },
                {
                    step: "04",
                    title: "Supabase Database & Real-Time Sync",
                    desc: "Stores user task state, timer logs, and spaced repetition schedules in PostgreSQL.",
                },
            ],
        },
        technologies: [
            { name: "Next.js 16", role: "React framework with Server Components & Turbopack" },
            { name: "TypeScript", role: "End-to-end type safety for data models and API contracts" },
            { name: "Supabase / PostgreSQL", role: "User authentication, database storage, and row-level security" },
            { name: "Tailwind CSS v4", role: "High-performance styling and glossy glass tokens" },
            { name: "OpenAI API", role: "Course rubric parsing and generative milestone creation" },
            { name: "Vercel", role: "Edge network deployment with automated CI/CD" },
        ],
        challenges: [
            {
                title: "Streaming Latency & Inconsistent AI Output Formats",
                description:
                    "Early iterations frequently broke when LLM responses included conversational filler instead of clean array payloads.",
                resolution:
                    "Implemented OpenAI JSON Schema validation (Structured Outputs) and stream-parsed partial tokens into an optimistic UI state, cutting perceived response time by 60%.",
            },
            {
                title: "Optimistic State Management without Data Drift",
                description:
                    "Completing tasks rapidly during study sessions caused race conditions between the browser cache and Supabase DB updates.",
                resolution:
                    "Implemented optimistic cache invalidation with rollback guarantees and debounced synchronization queues.",
            },
        ],
        learnings: [
            "Building AI products requires designing for uncertainty: graceful fallbacks are as crucial as prompt engineering.",
            "Minimalist UI with subtle audio feedback significantly outperforms bloated dashboards in student focus tests.",
            "Relational database modeling with row-level security is essential early on when handling multi-course dependencies.",
        ],
        metrics: [
            { label: "Active Test Sessions", value: "140+" },
            { label: "Perceived Latency Reduction", value: "60%" },
            { label: "Milestone Completion Rate", value: "88%" },
        ],
    },
    "study-smart": {
        slug: "study-smart",
        number: "02",
        title: "Study Smart AI",
        category: "AI & Spaced Repetition",
        tagline: "DIY4Youth Hackathon Bronze Medalist: algorithmic spaced repetition exam planner.",
        status: "Hackathon Award Winner",
        year: "2023",
        image: "/study-smart.svg",
        demoUrl: "https://github.com/SussyBungus",
        githubUrl: "https://github.com/SussyBungus",
        overview:
            "Awarded Bronze at the DIY4Youth Hackathon, Study Smart AI optimizes how students retain technical concepts by modeling the Ebbinghaus forgetting curve. It automatically schedules active recall sessions right before concepts decay from short-term memory.",
        problem: {
            headline: "Inefficient cramming leads to rapid memory decay right before critical exams.",
            details: [
                "Students spend hours passively re-reading notes with minimal long-term information retention.",
                "Determining optimal spaced repetition intervals manually is mathematical overhead nobody keeps up with.",
                "Lack of objective quiz feedback makes students overconfident in topics they haven't mastered.",
            ],
        },
        solution: {
            headline: "Automated SuperMemo-2 spaced repetition engine paired with instant quiz synthesis.",
            details: [
                "Generates conceptual flashcards and diagnostic questions directly from lecture bullet points.",
                "Calculates optimal review days using adaptive SM-2 ease factors based on score ratings.",
                "Tracks retention curves per subject, alerting students when high-priority topics are at risk.",
            ],
        },
        architecture: {
            headline: "FastAPI Async Microservice with Spaced Repetition Engine",
            description:
                "Engineered with a lightweight Python FastAPI backend executing the mathematical decay scheduling algorithm while interfacing with GPT-4 for active recall prompt generation.",
            flow: [
                {
                    step: "01",
                    title: "React Web Client",
                    desc: "Quick capture interface for pasting study notes and taking instant recall quizzes.",
                },
                {
                    step: "02",
                    title: "FastAPI REST Server (Python)",
                    desc: "Async backend that coordinates rate limiting, prompt templates, and quiz grading logic.",
                },
                {
                    step: "03",
                    title: "SM-2 Interval Calculator",
                    desc: "Applies interval multiplication rules (I(1)=1, I(2)=6, I(n)=I(n-1)*EF) to score review intervals.",
                },
                {
                    step: "04",
                    title: "GPT-4 Question Synthesizer",
                    desc: "Produces multiple-choice and conceptual verification queries from raw study notes.",
                },
            ],
        },
        technologies: [
            { name: "Python", role: "Core algorithmic logic and numerical calculations" },
            { name: "FastAPI", role: "High-concurrency async REST API framework" },
            { name: "GPT-4", role: "Extracting conceptual questions and grading open-ended answers" },
            { name: "React", role: "Component-driven frontend UI with instant feedback bars" },
            { name: "Tailwind CSS", role: "Rapid responsive styling under strict hackathon deadlines" },
        ],
        challenges: [
            {
                title: "48-Hour Hackathon Time Constraint",
                description:
                    "Balancing mathematical algorithmic accuracy for spaced repetition with a functional frontend and live pitch demo in under 48 hours.",
                resolution:
                    "Scoped a strict Minimum Viable Product (MVP): prioritized a rock-solid review loop over secondary settings pages, enabling the team to rehearse a flawless live demo for the judges.",
            },
        ],
        learnings: [
            "Hackathons are won by clear storytelling, solving a genuine human pain point, and rock-solid demo reliability.",
            "Async Python with FastAPI provides incredible developer velocity for microservices.",
            "Active recall combined with algorithmic scheduling is significantly more effective than passive reading.",
        ],
        metrics: [
            { label: "Hackathon Placement", value: "Bronze Medal" },
            { label: "Build Window", value: "36 Hours" },
            { label: "Recall Improvement", value: "~40%" },
        ],
    },
    "life-os": {
        slug: "life-os",
        number: "03",
        title: "Life OS",
        category: "Productivity System",
        tagline: "Keyboard-first daily operating workspace uniting habit streaks, sprints, and quick capture.",
        status: "Active Daily Driver",
        year: "2024 — 2025",
        image: "/life-os.svg",
        demoUrl: "https://github.com/SussyBungus",
        githubUrl: "https://github.com/SussyBungus",
        overview:
            "Life OS was built out of frustration with clunky, slow note-taking apps and siloed habit trackers. Designed as a lightweight, keyboard-navigable command center, it unifies daily sprint lists, habit heatmaps, and instantaneous thought capture in a single fluid screen.",
        problem: {
            headline: "Friction in task capture leads to scattered thoughts across multiple disparate apps.",
            details: [
                "Switching between Notion, Apple Notes, and reminders takes 4-5 clicks, losing the thought before it's saved.",
                "Most productivity apps are heavily cloud-dependent and suffer noticeable input latency.",
                "Traditional to-do apps lack visualization for habit momentum over weeks and months.",
            ],
        },
        solution: {
            headline: "Local-first keyboard shortcut interface with GitHub-style contribution heatmaps.",
            details: [
                "Global Cmd+Enter instant capture: add tasks and notes from anywhere without leaving the keyboard.",
                "Visual habit streaks: interactive heatmaps illustrating consistency across athletics, coding, and reading.",
                "Zero latency: local browser storage ensures instant boot time even on offline transit rides.",
            ],
        },
        architecture: {
            headline: "Local-First Architecture with Reactive State & IndexedDB Persistence",
            description:
                "Engineered to work 100% offline with zero cloud lag, utilizing reactive TypeScript state machines and optimistic persistence.",
            flow: [
                {
                    step: "01",
                    title: "Keyboard Command Listener",
                    desc: "Captures vim-style navigation shortcuts and quick-entry hotkeys with zero delay.",
                },
                {
                    step: "02",
                    title: "Reactive State Engine",
                    desc: "Synchronizes habit status, sprint counters, and active focus tags across views.",
                },
                {
                    step: "03",
                    title: "Local-First Persistence Layer",
                    desc: "Instant writes to localStorage / IndexedDB with automatic schema migrations and export backups.",
                },
                {
                    step: "04",
                    title: "GSAP Interactive Data Visualizer",
                    desc: "Renders streak heatmaps, progress arcs, and smooth completion micro-interactions.",
                },
            ],
        },
        technologies: [
            { name: "Next.js", role: "Fast component architecture and responsive viewport scaling" },
            { name: "TypeScript", role: "Strict data modeling for habit events and sprint state" },
            { name: "Tailwind CSS", role: "Bento grid dashboard styling with dark obsidian palette" },
            { name: "GSAP", role: "Dynamic data visualizations and satisfying habit completion physics" },
        ],
        challenges: [
            {
                title: "Maintaining 0ms Input Latency with Dynamic Heatmaps",
                description:
                    "Rendering 365 daily habit cells caused DOM repaints that introduced noticeable stutter when typing fast.",
                resolution:
                    "Memoized month blocks with React `useMemo` and moved SVG heatmap renders to CSS grid containers with hardware acceleration.",
            },
        ],
        learnings: [
            "Tools you build for yourself have the clearest specifications and the highest iteration quality.",
            "Local-first applications offer unmatched responsiveness compared to traditional client-server roundtrips.",
            "Visual momentum (heatmaps & streaks) is the single most effective motivator for consistency.",
        ],
        metrics: [
            { label: "Daily Input Latency", value: "< 2ms" },
            { label: "Offline Availability", value: "100%" },
            { label: "Consecutive Days Used", value: "180+" },
        ],
    },
    portfolio: {
        slug: "portfolio",
        number: "04",
        title: "SussyBungus.Dev",
        category: "Creative Engineering",
        tagline: "Apple-inspired glossy glass design system with synthetic Web Audio and 3D GSAP micro-interactions.",
        status: "Live Production",
        year: "2025",
        image: "/portfolio.svg",
        demoUrl: "https://sussybungusdev.vercel.app",
        githubUrl: "https://github.com/SussyBungus",
        overview:
            "SussyBungus.Dev is an exploration of high-craft web engineering. Blending Apple's frosted glass aesthetic with physical analog details—such as an interactive 3D viewfinder camera, synthesized audio feedback, and seamless Command Palette navigation—the site turns a personal portfolio into an interactive experience.",
        problem: {
            headline: "Most portfolio websites are static, generic templates devoid of personality and craft.",
            details: [
                "Heavy blur filters and complex SVG gradients typically cause sluggish mobile scroll frame drops.",
                "Lack of unified design tokens results in jarring visual inconsistencies between pages.",
                "Standard web portfolios offer zero interactive playfulness or tactile feedback.",
            ],
        },
        solution: {
            headline: "Hardware-accelerated glass tokens, synthetic Web Audio, and Cmd+K command palette.",
            details: [
                "Custom glassmorphism design tokens utilizing `backdrop-filter: blur()`, saturated glare lines, and GPU transforms (`translateZ(0)`).",
                "Browser-native Web Audio synthesizer generating realistic analog camera shutter sounds without external audio files.",
                "Full-featured Command Palette and Night Glass mode with seamless theme persistence.",
            ],
        },
        architecture: {
            headline: "Next.js 16 App Router + Motion + Web Audio Synthesizer",
            description:
                "Combining Next.js server components with GPU-optimized client interaction layers for instant navigation and 60fps animations.",
            flow: [
                {
                    step: "01",
                    title: "Next.js 16 App Router",
                    desc: "Static site generation with route prefetching and streaming layouts.",
                },
                {
                    step: "02",
                    title: "CSS Glass Token System",
                    desc: "Multi-layer specular highlights, saturated blurs, and adaptive dark mode custom properties.",
                },
                {
                    step: "03",
                    title: "GSAP 3D Tilt Engine",
                    desc: "Calculates cursor coordinates and applies mathematical rotational matrices with spring damping.",
                },
                {
                    step: "04",
                    title: "Web Audio Context Oscillator",
                    desc: "Synthesizes dual-oscillator mechanical shutter clicks directly in the browser.",
                },
            ],
        },
        technologies: [
            { name: "Next.js 16.3", role: "App Router, Turbopack, and automatic static optimization" },
            { name: "React 19", role: "Latest concurrent features, action hooks, and compiler optimization" },
            { name: "Tailwind CSS v4", role: "Next-gen CSS-first compiler with custom `@variant dark` rules" },
            { name: "GSAP & Motion", role: "Complex physics-based scroll triggers and 3D mouse tracking" },
            { name: "Web Audio API", role: "Synthesizing dynamic mechanical camera sounds in real time" },
        ],
        challenges: [
            {
                title: "Preventing GPU Frame Drops from Multiple Backdrop Filters",
                description:
                    "Stacking blur backdrops across bento cards caused the mobile browser compositor to drop frames during rapid scrolling.",
                resolution:
                    "Isolated render layers using `transform: translateZ(0)` and `backface-visibility: hidden`, reducing GPU compositing overhead by over 50%.",
            },
        ],
        learnings: [
            "Attention to microscopic details—such as 1px specular inner borders—makes the difference between cheap blur and authentic Apple glass.",
            "Synthesizing audio procedurally is faster, lighter (0 KB asset size), and more reliable than loading MP3 files.",
            "Accessible design (`prefers-reduced-motion`) must be treated as a first-class feature from day one.",
        ],
        metrics: [
            { label: "Lighthouse Performance", value: "98/100" },
            { label: "Shutter Asset Size", value: "0 KB (Synthesized)" },
            { label: "Target Framerate", value: "60 FPS GPU" },
        ],
    },
};
