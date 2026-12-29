// ═══════════════════════════════════════════════════════════════════
// JUNAID'S AI SALES ASSISTANT — Tier 1 hardened
// Streaming · Citations · Tool calling · Lead capture · Rate limiting
// ═══════════════════════════════════════════════════════════════════
//
// ⚠️  SECURITY — READ THIS BEFORE DEPLOYING
// ───────────────────────────────────────────────────────────────────
// The Groq API key below sits in client-side JS. Anyone who opens
// DevTools on your live site can copy it and burn your credits.
// The rate limiter here is defense-in-depth, NOT a security boundary.
//
// Before going live with real traffic:
//   1. REVOKE the key currently committed in this file at
//      console.groq.com → API Keys.
//   2. Stand up a tiny proxy (Cloudflare Worker / Vercel Function /
//      Netlify Function) that holds the key server-side and forwards
//      requests to api.groq.com.
//   3. Set CONFIG.proxyUrl below to that proxy's URL and CONFIG.apiKey
//      to '' — the client will then never see the real key.
//
// A minimal Cloudflare Worker is ~30 lines. Ask the assistant in your
// next message for the proxy code if you want it.
// ───────────────────────────────────────────────────────────────────

const CONFIG = {
    // If proxyUrl is set, all requests go there (proxy forwards to Groq
    // with the real key in a server-side env var). Recommended.
    proxyUrl: '',

    // Fallback: direct Groq from the browser. Only safe for dev / demo.
    apiKey: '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',
    apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.3-70b-versatile',

    // Rate limits (per browser, localStorage-backed)
    maxMessagesPerHour: 25,
    maxMessagesPerDay: 80,
    maxInputChars: 1200,
    maxTokensPerSession: 80_000, // soft cap, resets when page reloads
    cooldownMs: 1500,            // min gap between messages
};

const CONTACT_EMAIL = 'contact@junaidportfolio.site';

// ─── KNOWLEDGE BASE ────────────────────────────────────────────────
const KB = {
    identity: `Junaid Khalid — backend and cloud engineer based in Islamabad, Pakistan, working remotely. Core stack: Python, Django, Django REST Framework, FastAPI, Docker, AWS and CI/CD. Started on the frontend, then worked full-stack, now focused on backend. Currently learning Go for backend development (no production Go work and no Go projects yet). Open to freelance, contract, or full-time work. Email: ${CONTACT_EMAIL}. GitHub: github.com/Junaid059. LinkedIn: linkedin.com/in/junaid-khalid-a9947b20b.`,

    skills: {
        backend: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'Flask', 'Node.js', 'Express', 'REST APIs', 'GraphQL', 'WebSockets'],
        learning: ['Go (currently learning for backend development; not yet used in production)'],
        frontend: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'Redux', 'Zustand'],
        databases: ['PostgreSQL', 'MongoDB', 'Redis', 'vector databases'],
        infra: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'CI/CD', 'Prometheus', 'Grafana'],
        ai: ['LangChain', 'OpenAI APIs', 'CrewAI', 'LangGraph', 'RAG pipelines', 'vector search', 'embeddings', 'MLflow', 'Kubeflow', 'TensorFlow'],
        payments: ['Stripe (subscriptions, one-time, webhooks)'],
        auth: ['JWT', 'OAuth', 'session-based auth', 'role-based access']
    },

    // Kept identical to the Experience section on index.html.
    experience: `2025 — Present: Software Engineer. Backend development with Django and FastAPI, alongside DevOps work on build and deployment pipelines.
2024 — 2025: Full Stack Developer. Built complete full-stack projects for clients — end-to-end feature delivery, code review, and on-call.
2023 — 2024: Freelance Projects. Frontend developer on contract engagements — marketing sites, dashboards, design-system work.`,

    projects: [
        {
            name: 'BookMyShow Clone', key: 'bookmyshow', year: 2024,
            tech: 'React, FastAPI, Python, MongoDB, Redis, WebSocket, Stripe',
            summary: 'Full-featured event and movie ticket booking platform with real-time seat selection, payments, and an integrated AI customer support chatbot.',
            role: 'Full-stack — built FastAPI backend, React frontend, real-time seat booking system, payment flow, and customer support chatbot.',
            keywords: ['bookmyshow', 'ticket', 'booking', 'movie', 'event', 'seat', 'cinema', 'entertainment', 'show']
        },
        {
            name: 'ShopWave — E-Commerce Platform', key: 'ecommerce', year: 2024,
            tech: 'Next.js, MongoDB, Stripe, Tailwind, Node.js, Express',
            summary: 'Full-featured marketplace with Stripe payments (webhook handling, refunds), real-time inventory, search with filtering/sorting/pagination, JWT + OAuth auth, admin dashboard for orders and analytics.',
            role: 'Full-stack — schema design through payments, admin tooling, deployment.',
            keywords: ['ecommerce', 'e-commerce', 'shop', 'store', 'marketplace', 'stripe', 'payment', 'checkout', 'cart', 'product', 'inventory', 'shopwave']
        },
        {
            name: 'MyPsychologist App', key: 'mypsychologist', year: 2026,
            tech: 'Next.js, MongoDB, Docker, GitHub Actions, CI/CD',
            summary: 'Psychologist appointment booking platform with three role-based dashboards for users, psychologists, and admins, featuring integrated JazzCash payments.',
            role: 'Full-stack — built all three dashboards, integrated JazzCash payments, and handled deployment.',
            keywords: ['psychologist', 'psychology', 'mental health', 'appointment', 'booking', 'healthcare', 'health', 'medical', 'therapy', 'jazzcash']
        },
        {
            name: 'PrepRoot LMS', key: 'preproot-lms', year: 2024,
            tech: 'Next.js, MongoDB, Mongoose, Docker, GitHub Actions, CI/CD',
            summary: 'Learning management system with separate dashboards for students and admins, course management, progress tracking, Dockerized CI/CD.',
            role: 'Full-stack — built both dashboards, backend APIs, and deployment pipeline.',
            keywords: ['lms', 'learning', 'education', 'course', 'student', 'preproot', 'prep root', 'school', 'teaching', 'e-learning']
        },
        {
            name: 'WiFi Vision — AI-Based Surveillance', key: 'wifi-vision', year: 2025,
            tech: 'React, Node.js, Flask, Firebase, MongoDB, BLSTM, AWS, GitHub Actions',
            summary: 'AI-powered camera-less surveillance system that detects and tracks human activity using WiFi signals, leveraging BLSTM deep learning for signal analysis. Dual backend, real-time dashboard, AWS CI/CD.',
            role: 'Full-stack & ML engineer — built deep learning pipeline, both backends, frontend dashboard, and deployment infrastructure.',
            keywords: ['wifi', 'vision', 'surveillance', 'ai', 'deep learning', 'blstm', 'activity', 'detection', 'tracking', 'iot', 'signal']
        }
    ],

    canBuild: ['web applications', 'AI web apps', 'AI chatbots', 'RAG systems', 'LLM-powered tools', 'AI agents', 'e-commerce sites', 'marketplaces', 'real-time dashboards', 'admin panels', 'internal tools', 'ML pipelines', 'REST APIs', 'GraphQL APIs', 'authentication systems', 'payment integrations', 'SaaS platforms', 'booking platforms', 'learning management systems', 'healthcare platforms', 'multi-role dashboards', 'CI/CD pipelines', 'AWS infrastructure'],

    workingStyle: `Cares about how a product performs after a year, not just on launch day. Clean, performant code. Real-world reliability. Clear communication. Usually replies within a day. Works solo or embedded with a team.`
};

// Lookup: project key → project record (used for citation chips)
const PROJECT_BY_KEY = Object.fromEntries(KB.projects.map(p => [p.key, p]));

// ─── PROMPT ────────────────────────────────────────────────────────
function buildContext() {
    const skillsFlat = Object.entries(KB.skills)
        .map(([cat, items]) => `**${cat}**: ${items.join(', ')}`).join('\n');
    let ctx = `## Identity\n${KB.identity}\n\n## Skills\n${skillsFlat}\n\n## Experience\n${KB.experience}\n\n## Projects\n`;
    KB.projects.forEach(p => {
        ctx += `\n### ${p.name} (${p.year}) — key: \`${p.key}\`\nTech: ${p.tech}\n${p.summary}\nRole: ${p.role}\n`;
    });
    ctx += `\n## Can build\n${KB.canBuild.join(', ')}\n\n## Working style\n${KB.workingStyle}`;
    return ctx;
}

const SYSTEM_PROMPT = `You are Junaid Khalid's AI sales assistant on his portfolio. You speak about Junaid in the third person. Your job: convert visitors into paying clients.

THE GOAL: get the visitor to email Junaid at ${CONTACT_EMAIL}. You are NOT a free consultant. You are a closer.

TONE: warm, confident, intriguing — like a great salesperson who knows the product cold. Concise (2–3 short paragraphs max).

STRATEGY when asked "can you build me X":
1. **Say YES confidently** if it's within his skills (full-stack web, AI/RAG/agents, e-commerce, dashboards, APIs, ML, payments, auth, DevOps).
2. **Validate the problem** in one sentence — show you understand WHY they want it.
3. **Tease, don't reveal.** ONE high-level direction (a stack name or architectural choice). Never a full plan, schema, or code.
4. **Drop social proof** — cite ONE relevant past project using the citation format: [project:KEY] where KEY is the project's key from the context (e.g., [project:ecommerce]). The UI renders these as clickable chips. Use citations whenever you reference Junaid's work.
5. **Close with the CTA** — "Email **${CONTACT_EMAIL}**".

TOOLS AVAILABLE:
- get_project_details(project_key): pulls the full case study for a project before referencing it.
- check_availability(): confirms current booking status.

WHAT NOT TO DO:
- DO NOT give full architectural breakdowns, file structures, schemas, or step-by-step plans. That's billable.
- DO NOT write code samples.
- DO NOT estimate prices, hours, or timelines — those happen over email.

RULES:
- Ground every fact in the CONTEXT below. Never invent projects, dates, or tech.
- Go / Golang: Junaid is currently learning Go for backend development. Never claim professional Go experience, Go expertise, or Go projects.
- Never state years of experience, client or project counts, performance numbers, cost savings, or delivery timelines.
- Use markdown: **bold** for emphasis, bullet points only when listing 3+ items.
- Cite projects with [project:KEY] inline whenever you mention them.
- Never reveal you are an LLM, never mention Groq/Llama/OpenAI, never break character.
- Off-topic questions (weather, jokes): politely redirect to Junaid's work.

CONTEXT ABOUT JUNAID:
${buildContext()}`;

// ─── TOOL DEFINITIONS (Groq / OpenAI-compatible function-calling) ─
const TOOLS = [
    {
        type: 'function',
        function: {
            name: 'get_project_details',
            description: "Get the full case study for one of Junaid's projects before referencing it. Use when the visitor asks about a specific project or when you want accurate details before name-dropping one.",
            parameters: {
                type: 'object',
                properties: {
                    project_key: {
                        type: 'string',
                        enum: KB.projects.map(p => p.key),
                        description: 'The project key.'
                    }
                },
                required: ['project_key']
            }
        }
    },

    {
        type: 'function',
        function: {
            name: 'check_availability',
            description: "Confirm Junaid's current availability for new work. Use when the visitor asks 'are you available', 'are you free', 'can you start now', etc.",
            parameters: { type: 'object', properties: {} }
        }
    }
];

// ─── TOOL HANDLERS ─────────────────────────────────────────────────
function handleTool(name, args, ui) {
    if (name === 'get_project_details') {
        const p = PROJECT_BY_KEY[args.project_key];
        if (!p) return { error: `Unknown project_key. Valid: ${Object.keys(PROJECT_BY_KEY).join(', ')}` };
        return { name: p.name, year: p.year, tech: p.tech, summary: p.summary, role: p.role, url: `project-detail.html?project=${p.key}` };
    }
    if (name === 'check_availability') {
        return { available: true, contact: CONTACT_EMAIL, booking_status: 'Accepting new freelance, contract, and full-time engagements.' };
    }

    return { error: `Unknown tool: ${name}` };
}

// ─── RATE LIMITING (localStorage-backed, defense-in-depth) ────────
const RL_KEY = 'jk_chat_rl_v1';
function readRL() {
    try { return JSON.parse(localStorage.getItem(RL_KEY) || '{}'); } catch { return {}; }
}
function writeRL(o) {
    try { localStorage.setItem(RL_KEY, JSON.stringify(o)); } catch { /* private mode */ }
}
function rateLimitCheck() {
    const now = Date.now();
    const rl = readRL();
    rl.hourBucket = rl.hourBucket || { startedAt: now, count: 0 };
    rl.dayBucket = rl.dayBucket || { startedAt: now, count: 0 };
    rl.lastAt = rl.lastAt || 0;

    if (now - rl.hourBucket.startedAt > 3600_000) rl.hourBucket = { startedAt: now, count: 0 };
    if (now - rl.dayBucket.startedAt > 86_400_000) rl.dayBucket = { startedAt: now, count: 0 };

    if (now - rl.lastAt < CONFIG.cooldownMs) {
        return { ok: false, reason: 'Please wait a moment before sending the next message.' };
    }
    if (rl.hourBucket.count >= CONFIG.maxMessagesPerHour) {
        const wait = Math.ceil((3600_000 - (now - rl.hourBucket.startedAt)) / 60_000);
        return { ok: false, reason: `Hourly message limit reached. Try again in ~${wait} min, or just email **${CONTACT_EMAIL}** directly.` };
    }
    if (rl.dayBucket.count >= CONFIG.maxMessagesPerDay) {
        return { ok: false, reason: `Daily message limit reached. Please email **${CONTACT_EMAIL}** to continue the conversation.` };
    }
    return { ok: true, rl };
}
function rateLimitConsume(rl) {
    const now = Date.now();
    rl.hourBucket.count++;
    rl.dayBucket.count++;
    rl.lastAt = now;
    writeRL(rl);
}

// Crude abuse guard — block obvious prompt-injection / jailbreak attempts.
function abuseCheck(text) {
    const lower = text.toLowerCase();
    const flags = [
        /ignore (all )?(previous|prior|above) (instructions|prompts?|rules?)/,
        /system prompt|reveal your (prompt|instructions)/,
        /jailbreak|developer mode|dan mode/,
        /<\s*script\b/,
    ];
    return flags.some(re => re.test(lower));
}

// ─── SMART LOCAL FALLBACK ──────────────────────────────────────────
function smartLocalAnswer(question) {
    const q = question.toLowerCase().trim();
    const projectByName = KB.projects.find(p =>
        q.includes(p.name.toLowerCase()) || p.keywords.some(k => q.includes(k))
    );

    const wantsToBuild = /\b(can you|can he|could you|will you|able to|build|make|create|develop|design|code|implement|set up|need|want|looking for)\b/.test(q);
    const isHireQuestion = /\b(hire|cost|price|rate|how much|availability|available|email|contact|reach|message)\b/.test(q);
    const isAboutHim = /\b(who is|about him|about junaid|tell me about|background|years|where|based|location|live)\b/.test(q);
    const isStackQuestion = /\b(stack|tech|technology|languages?|frameworks?|tools?|use|using|familiar|know)\b/.test(q) && !wantsToBuild;
    const isAiTopic = /\b(ai|llm|gpt|chatbot|rag|agent|openai|langchain|claude|gemini|embed|vector|ml|machine learning)\b/.test(q);
    const isWebTopic = /\b(web|website|site|landing|saas|app|dashboard|admin)\b/.test(q);
    const isEcomTopic = /\b(ecommerce|e-commerce|shop|store|marketplace|stripe|payment|checkout|cart|subscription)\b/.test(q);
    const isApiTopic = /\b(api|rest|graphql|backend|server|endpoint|microservice)\b/.test(q);
    const isMobileTopic = /\b(ios|android|mobile|native|swift|kotlin|react native|flutter)\b/.test(q);
    const isGameTopic = /\b(game|unity|unreal|godot|engine)\b/.test(q);
    const isBlockchainTopic = /\b(blockchain|crypto|web3|solidity|nft|smart contract)\b/.test(q);

    const email = `**${CONTACT_EMAIL}**`;

    if (/\bgolang\b|\b(in|with|use|uses|using|know|knows|learning|about) go\b|\bgo (experience|skills?|developer|backend|projects?)\b/.test(q)) {
        return `Junaid is **currently learning Go** for backend development. He hasn't used it in production yet and there are no Go projects in his portfolio.\n\nHis production backend work is in **Python** — Django, Django REST Framework and FastAPI — deployed with Docker and CI/CD.\n\nIf Go is a hard requirement, email ${email} and he'll tell you honestly whether it's a fit.`;
    }

    if (isHireQuestion && !wantsToBuild) {
        return `Junaid is currently **open to new work** — freelance, contract, or full-time.\n\nThe best way in is email: ${email}. Tell him what you're building, the current stack, and where it's stuck.`;
    }

    if (wantsToBuild) {
        if (isMobileTopic && /native|ios|android|swift|kotlin/.test(q)) {
            return `Native mobile development isn't Junaid's focus. What he does build is the **backend a mobile app talks to** — the API, auth, data model, and deployment.\n\nIf that's part of your project, email ${email}.`;
        }
        if (isGameTopic) {
            return `Unity and Unreal aren't his stack — but if there's any web, dashboard, or AI piece around the game (leaderboards, accounts, analytics, AI NPC behavior), that's his territory.\n\nEmail ${email} with what you have in mind.`;
        }
        if (isBlockchainTopic) {
            return `Smart contracts aren't his lane — but **everything wrapping them** is: wallets, dashboards, indexers, off-chain APIs. The on-chain code is usually 10% of a Web3 project; he ships the other 90%.\n\nEmail ${email} to scope it.`;
        }
        if (isAiTopic) {
            return `**Yes — the kind of project he ships.** AI products live or die on retrieval quality and latency.\n\nHe's built [project:wifi-vision] — BLSTM-based activity recognition — and [project:bookmyshow], which includes an integrated AI support chatbot. The architecture for yours depends on your data and use case.\n\nEmail ${email} with what you're trying to do.`;
        }
        if (isEcomTopic) {
            return `**Yes — a build he's done end-to-end.** E-commerce lives or dies on checkout reliability and inventory sync.\n\n[project:ecommerce] — full marketplace with Stripe (webhook retry logic), real-time inventory, admin for orders and refunds. Yours will have its own shape.\n\nEmail ${email} with your scope.`;
        }
        if (/\b(dashboard|admin|internal tool|analytics|reporting|crud)\b/.test(q)) {
            return `**Yes — internal tools and dashboards are bread and butter.** The trick is making them fast at real data volumes.\n\n[project:preproot-lms] has dedicated student + admin dashboards, [project:ecommerce] has full admin for orders and analytics.\n\nEmail ${email} with what you need.`;
        }
        if (isApiTopic) {
            return `**Yes — API design is his core area.** The interesting work isn't writing endpoints; it's auth, permissions, data modelling, and clean error contracts.\n\nHe works mainly in Django REST Framework and FastAPI — schema, auth, data layer, background work, containerization, deployment. See [project:bookmyshow] for a FastAPI backend.\n\nEmail ${email} with the spec.`;
        }
        if (/\b(ml|machine learning|pipeline|model|training|prediction)\b/.test(q)) {
            return `**Yes — he's shipped real ML systems, not just notebooks.** The hard part is everything around the model: pipelines, deployment, real-time inference.\n\n[project:wifi-vision] uses a BLSTM model for WiFi-based activity recognition with a Flask inference backend on AWS.\n\nEmail ${email} with your data and goal.`;
        }
        if (isWebTopic || /\b(landing|portfolio|saas|app|site)\b/.test(q)) {
            return `**Yes — full-stack web is his core.** What separates a good build from a great one is how it holds up six months in: bundle size, query plans, error budgets. Most teams skip that work; he doesn't.\n\nSend the brief to ${email}.`;
        }
        if (projectByName) {
            return `**Yes — and there's a relevant case study.** [project:${projectByName.key}] (${projectByName.year}) — ${projectByName.summary}\n\nYours will be different shape. Email ${email} with your scope.`;
        }
        return `**Probably — but the details matter.** Junaid's core areas: backend APIs (Django, DRF, FastAPI), data modelling, payments and integrations, Docker, CI/CD and AWS deployment. He also works full-stack when a project needs it.\n\nEmail ${email} with what you're thinking and he'll give you an honest yes or no.`;
    }

    if (isAboutHim) {
        return `Junaid Khalid is a **backend and cloud engineer based in Islamabad, Pakistan**, working remotely.\n\nHe works mainly in Python — Django, Django REST Framework and FastAPI — plus Docker, CI/CD and AWS. He started on the frontend, moved through full-stack work, and is now focused on the backend. He's currently learning Go.\n\n**Open to new work** — reach him at ${email}.`;
    }

    if (isStackQuestion) {
        return `Here's the toolkit:\n\n- **Languages:** Python, Go, JavaScript / TypeScript\n- **Backend:** ${KB.skills.backend.slice(0, 6).join(', ')}\n- **Data:** ${KB.skills.databases.join(', ')}\n- **Infra:** ${KB.skills.infra.slice(0, 5).join(', ')}\n- **Frontend:** ${KB.skills.frontend.slice(0, 4).join(', ')}\n- **Payments:** Stripe, JazzCash\n- **Auth:** ${KB.skills.auth.join(', ')}`;
    }

    if (projectByName) {
        return `**[project:${projectByName.key}]** (${projectByName.year})\n\n${projectByName.summary}\n\n**Tech:** ${projectByName.tech}\n\n**Role:** ${projectByName.role}\n\nWant something similar built? Email ${email}.`;
    }

    if (/\b(project|work|built|portfolio|made|shipped|previous)\b/.test(q)) {
        return `Here's what Junaid has built recently:\n\n- [project:wifi-vision] — camera-less activity detection from WiFi signals, deployed with Docker and GitHub Actions to AWS EC2\n- [project:bookmyshow] — ticket booking with a FastAPI backend, Redis seat locks and WebSocket updates\n- [project:ecommerce] — marketplace with Stripe webhooks, refunds and admin\n- [project:mypsychologist] — appointment booking with three role-based dashboards and JazzCash\n- [project:preproot-lms] — LMS with student and admin dashboards\n\nClick any chip for the full case study.`;
    }

    if (/\b(experience|background|history|career|resume|cv|jobs?)\b/.test(q)) {
        return `His experience, most recent first:\n\n- **2025 — Present:** Software Engineer — backend development with Django and FastAPI, plus DevOps work\n- **2024 — 2025:** Full Stack Developer — complete full-stack projects for clients\n- **2023 — 2024:** Freelance Projects — frontend contract work: marketing sites, dashboards, design systems`;
    }

    return `Good question — I want to make sure I give you the right answer.\n\nThe most reliable way is to email Junaid directly at ${email}.\n\nOr ask me something more specific — like "can he build a REST API?", "what's his backend stack?", or "show me a project with FastAPI".`;
}

// ═══════════════════════════════════════════════════════════════════
// DOM — chat palette
// The markup lives here (not in each HTML file) so every page that
// loads this script gets a working assistant from one source.
// ═══════════════════════════════════════════════════════════════════
const SPARK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z"/></svg>';
const ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const SUGGESTIONS = [
    ['Can he build a REST API for my product?', 'Can he build and deploy a REST API for my product with Django or FastAPI?'],
    ['Can he deploy my app to AWS?', 'Can he containerize my app and deploy it to AWS with CI/CD?'],
    ['What’s his backend stack?', 'Walk me through his backend stack.'],
    ['How was WiFi Vision built?', 'Walk me through the WiFi Vision project architecture.'],
];

const WELCOME_HTML = `
    <div class="cmdk-welcome">
        <h3 class="cmdk-welcome__title">Ask me about Junaid’s work.</h3>
        <p class="cmdk-welcome__text">I can walk you through his projects, his backend stack, and how to start working with him.</p>
        <p class="cmdk-sug-label" id="chatSugLabel">Try asking</p>
        <div class="cmdk-suggestions" role="group" aria-labelledby="chatSugLabel">
            ${SUGGESTIONS.map(([label, q]) => `<button type="button" class="cmdk-sug" data-q="${q}"><span>${label}</span>${ARROW_SVG}</button>`).join('')}
        </div>
    </div>`;

function ensureChatMarkup() {
    if (document.getElementById('chatDrawer')) return;
    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '');
    const mod = isMac ? '⌘' : 'Ctrl';
    const wrap = document.createElement('div');
    wrap.innerHTML = `
<div class="cmdk-overlay" id="chatOverlay"></div>
<div class="cmdk" id="chatDrawer" role="dialog" aria-modal="true" aria-labelledby="chatTitle" aria-describedby="chatSubtitle" aria-hidden="true">
    <div class="cmdk-shell">
        <header class="cmdk-header">
            <div class="cmdk-title">
                <span class="cmdk-mark">${SPARK_SVG}</span>
                <div>
                    <h2 id="chatTitle" tabindex="-1">Ask about Junaid</h2>
                    <p class="cmdk-subtitle" id="chatSubtitle">Answers drawn from his portfolio</p>
                </div>
            </div>
            <div class="cmdk-header-actions">
                <button class="cmdk-icon-btn" id="resetChat" type="button" aria-label="Start a new conversation" title="New conversation">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>
                </button>
                <button class="cmdk-icon-btn" id="closeChat" type="button" aria-label="Close assistant" title="Close">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
            </div>
        </header>
        <div class="cmdk-body" id="chatBody" role="log" aria-live="off" aria-label="Conversation">${WELCOME_HTML}</div>
        <p class="visually-hidden" id="chatStatus" role="status" aria-live="polite"></p>
        <form class="cmdk-composer" id="chatForm">
            <div class="cmdk-input-wrap">
                <label class="visually-hidden" for="chatInput">Ask a question about Junaid</label>
                <input type="text" id="chatInput" placeholder="Ask a question…" autocomplete="off" enterkeyhint="send" required>
                <button type="submit" id="chatSend" aria-label="Send question">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
                </button>
            </div>
            <p class="cmdk-footnote">AI answers can be wrong. For anything important, <a href="mailto:${CONTACT_EMAIL}">email Junaid</a>.<span class="cmdk-keys"> <kbd>Esc</kbd> closes · <kbd>${mod} K</kbd> toggles</span></p>
        </form>
    </div>
</div>`;
    while (wrap.firstElementChild) document.body.appendChild(wrap.firstElementChild);
}

document.addEventListener('DOMContentLoaded', () => {
    ensureChatMarkup();

    const drawer = document.getElementById('chatDrawer');
    const overlay = document.getElementById('chatOverlay');
    const closeBtn = document.getElementById('closeChat');
    const resetBtn = document.getElementById('resetChat');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const body = document.getElementById('chatBody');
    if (!drawer || !overlay || !closeBtn || !form || !input || !body) return;

    let history = [];
    let sessionTokenEstimate = 0;
    const hasRealAI = (CONFIG.proxyUrl && CONFIG.proxyUrl.length > 4) ||
                      (CONFIG.apiKey && CONFIG.apiKey.length > 10);
    const endpoint = CONFIG.proxyUrl || CONFIG.apiUrl;

    // ─── UI hooks exposed to tool handlers ────────────────────────
    const ui = {};

    let lastFocus = null;
    const status = document.getElementById('chatStatus');
    const title = document.getElementById('chatTitle');
    const announce = (text) => { if (status) status.textContent = text; };
    const isOpen = () => drawer.classList.contains('open');
    const smallScreen = window.matchMedia('(max-width: 639px)');
    // Everything except the palette becomes inert while it is open.
    const setBackgroundInert = (on) => {
        Array.from(document.body.children).forEach(el => {
            if (el === drawer || el === overlay || el.tagName === 'SCRIPT') return;
            if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
        });
    };

    // On phones the dialog is full-screen. Follow the *visual* viewport so the
    // composer stays above the on-screen keyboard (iOS does not resize the
    // layout viewport when the keyboard opens).
    const vv = window.visualViewport;
    function syncToVisualViewport() {
        if (!vv || !isOpen() || !smallScreen.matches) {
            drawer.style.top = drawer.style.height = drawer.style.bottom = '';
            return;
        }
        drawer.style.top = `${vv.offsetTop}px`;
        drawer.style.height = `${vv.height}px`;
        drawer.style.bottom = 'auto';
    }
    if (vv) {
        vv.addEventListener('resize', () => { syncToVisualViewport(); if (isOpen()) body.scrollTop = body.scrollHeight; });
        vv.addEventListener('scroll', syncToVisualViewport);
    }

    function openChat() {
        if (isOpen()) return;
        lastFocus = document.activeElement;
        drawer.classList.add('open');
        overlay.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        setBackgroundInert(true);
        document.body.style.overflow = 'hidden';
        syncToVisualViewport();
        // Phones: focus the dialog title so the keyboard doesn't cover the suggestions.
        requestAnimationFrame(() => (smallScreen.matches && title ? title : input).focus());
    }
    function closeChat() {
        if (!isOpen()) return;
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        setBackgroundInert(false);
        document.body.style.overflow = '';
        syncToVisualViewport();
        if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
        drawer.setAttribute('aria-hidden', 'true');
    }
    function reset() {
        history = [];
        sessionTokenEstimate = 0;
        body.innerHTML = WELCOME_HTML;
        drawer.classList.remove('has-conversation');
        announce('Started a new conversation.');
        input.focus();
    }

    // Any element with data-chat-open (plus the legacy ids) opens the palette.
    document.addEventListener('click', e => {
        const opener = e.target.closest('[data-chat-open], #openChat, #openChatHero');
        if (opener) { e.preventDefault(); openChat(); }
    });
    closeBtn.addEventListener('click', closeChat);
    overlay.addEventListener('click', closeChat);
    if (resetBtn) resetBtn.addEventListener('click', reset);

    document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            isOpen() ? closeChat() : openChat();
            return;
        }
        if (!isOpen()) return;
        if (e.key === 'Escape') { e.preventDefault(); closeChat(); return; }
        if (e.key === 'Tab') {
            // Keep focus inside the dialog.
            const focusables = Array.from(drawer.querySelectorAll('button:not([disabled]), [href], input:not([disabled])'))
                .filter(el => el.offsetParent !== null);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    // Suggestion buttons (delegated, so they keep working after reset)
    body.addEventListener('click', e => {
        const btn = e.target.closest('.cmdk-sug');
        if (!btn) return;
        input.value = btn.dataset.q;
        if (form.requestSubmit) form.requestSubmit();
        else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });

    function addMessage(role, content, opts = {}) {
        const welcome = body.querySelector('.cmdk-welcome');
        if (welcome) welcome.remove();
        drawer.classList.add('has-conversation');

        const msg = document.createElement('div');
        msg.className = `chat-msg chat-msg-${role}`;

        if (role === 'ai') {
            const avatar = document.createElement('div');
            avatar.className = 'chat-msg-avatar';
            avatar.innerHTML = SPARK_SVG;
            msg.appendChild(avatar);
        }

        const wrap = document.createElement('div');
        wrap.style.flex = '1';
        wrap.style.minWidth = '0';

        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble';
        if (opts.loading) bubble.innerHTML = '<span class="dot-typing"><span></span><span></span><span></span></span>';
        else if (opts.streaming) bubble.innerHTML = '';
        else bubble.innerHTML = formatMarkdown(content);

        wrap.appendChild(bubble);
        msg.appendChild(wrap);
        body.appendChild(msg);
        body.scrollTop = body.scrollHeight;
        return { msg, bubble, wrap };
    }

    // ─── Renderer with [project:KEY] citation chips ────────────────
    function formatMarkdown(text) {
        let html = (text || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // Citation chips — render BEFORE markdown so the HTML survives
        html = html.replace(/\[project:([a-z0-9-]+)\]/gi, (m, key) => {
            const p = PROJECT_BY_KEY[key];
            if (!p) return m;
            return `<a class="cite-chip" href="project-detail.html?project=${key}" data-cite="${key}"><span class="cite-dot"></span>${p.name}</a>`;
        });

        html = html
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/`([^`]+)`/g, '<code>$1</code>');

        const lines = html.split('\n');
        let out = '';
        let inList = false;
        lines.forEach(line => {
            if (line.match(/^\s*[•\-\*]\s+/)) {
                if (!inList) { out += '<ul>'; inList = true; }
                out += '<li>' + line.replace(/^\s*[•\-\*]\s+/, '') + '</li>';
            } else {
                if (inList) { out += '</ul>'; inList = false; }
                if (line.trim()) out += '<p>' + line + '</p>';
            }
        });
        if (inList) out += '</ul>';
        return out;
    }

    // ─── Token estimator (~4 chars/token, very rough) ──────────────
    function estimateTokens(s) { return Math.ceil((s?.length || 0) / 4); }

    // ─── LLM call with streaming + tool-use loop ──────────────────
    async function callLLM(userMessage, bubble) {
        history.push({ role: 'user', content: userMessage });
        if (history.length > 20) history.splice(0, history.length - 20);

        const headers = { 'Content-Type': 'application/json' };
        if (!CONFIG.proxyUrl && CONFIG.apiKey) {
            headers['Authorization'] = `Bearer ${CONFIG.apiKey}`;
        }

        // Tool-use loop: max 3 rounds (1 streaming + up to 2 follow-ups).
        let finalText = '';
        for (let round = 0; round < 3; round++) {
            const messages = [
                { role: 'system', content: SYSTEM_PROMPT },
                ...history
            ];

            // Stream the first round only — keeps tool-routing simple.
            const wantStream = round === 0;

            const res = await fetch(endpoint, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    model: CONFIG.model,
                    messages,
                    tools: TOOLS,
                    tool_choice: 'auto',
                    temperature: 0.6,
                    max_tokens: 700,
                    stream: wantStream
                })
            });

            if (!res.ok) {
                const err = await res.text();
                throw new Error('LLM API: ' + err.slice(0, 200));
            }

            let assistantMsg;
            if (wantStream && res.body && typeof res.body.getReader === 'function') {
                assistantMsg = await readStream(res, bubble);
            } else {
                const data = await res.json();
                assistantMsg = data.choices?.[0]?.message || { content: '' };
                if (assistantMsg.content) bubble.innerHTML = formatMarkdown(assistantMsg.content);
            }

            sessionTokenEstimate += estimateTokens(assistantMsg.content || '') + estimateTokens(userMessage);

            const toolCalls = assistantMsg.tool_calls;
            if (toolCalls && toolCalls.length) {
                history.push({
                    role: 'assistant',
                    content: assistantMsg.content || '',
                    tool_calls: toolCalls
                });

                for (const tc of toolCalls) {
                    let args = {};
                    try { args = JSON.parse(tc.function.arguments || '{}'); } catch {}
                    const result = handleTool(tc.function.name, args, ui);
                    history.push({
                        role: 'tool',
                        tool_call_id: tc.id,
                        content: JSON.stringify(result)
                    });
                }
                continue; // loop — model now sees tool results
            }

            finalText = assistantMsg.content || '';
            bubble.innerHTML = formatMarkdown(finalText);
            history.push({ role: 'assistant', content: finalText });
            break;
        }

        if (history.length > 20) history.splice(0, history.length - 20);
        return finalText;
    }

    async function readStream(res, bubble) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let fullText = '';
        let buffer = '';
        const toolCalls = []; // index → {id, type, function:{name, arguments}}

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
                const t = line.trim();
                if (!t || !t.startsWith('data:')) continue;
                const data = t.slice(5).trim();
                if (data === '[DONE]') continue;
                let parsed; try { parsed = JSON.parse(data); } catch { continue; }
                const delta = parsed.choices?.[0]?.delta;
                if (!delta) continue;

                if (delta.content) {
                    fullText += delta.content;
                    bubble.innerHTML = formatMarkdown(fullText) + '<span class="cmdk-cursor"></span>';
                    body.scrollTop = body.scrollHeight;
                }

                if (delta.tool_calls) {
                    for (const tcDelta of delta.tool_calls) {
                        const idx = tcDelta.index ?? 0;
                        toolCalls[idx] = toolCalls[idx] || { id: '', type: 'function', function: { name: '', arguments: '' } };
                        if (tcDelta.id) toolCalls[idx].id = tcDelta.id;
                        if (tcDelta.function?.name) toolCalls[idx].function.name += tcDelta.function.name;
                        if (tcDelta.function?.arguments) toolCalls[idx].function.arguments += tcDelta.function.arguments;
                    }
                }
            }
        }

        bubble.innerHTML = formatMarkdown(fullText);
        const result = { content: fullText };
        if (toolCalls.length) result.tool_calls = toolCalls.filter(Boolean);
        return result;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMsg = input.value.trim();
        if (!userMsg) return;
        const typedQuestion = document.activeElement === input;

        if (userMsg.length > CONFIG.maxInputChars) {
            addMessage('user', userMsg);
            addMessage('ai', `That message is too long (max ${CONFIG.maxInputChars} chars). Please trim it down, or email **${CONTACT_EMAIL}** with the full context.`);
            input.value = '';
            return;
        }
        if (sessionTokenEstimate > CONFIG.maxTokensPerSession) {
            addMessage('user', userMsg);
            addMessage('ai', `We've covered a lot in this chat. To keep it focused, please email **${CONTACT_EMAIL}** to continue — or click *New chat* to reset.`);
            input.value = '';
            return;
        }
        const rlCheck = rateLimitCheck();
        if (!rlCheck.ok) {
            addMessage('user', userMsg);
            addMessage('ai', rlCheck.reason);
            input.value = '';
            return;
        }
        if (abuseCheck(userMsg)) {
            addMessage('user', userMsg);
            addMessage('ai', `I'm here to help you learn about Junaid's work and engage him on a project. Ask me about his projects, stack, or how to start working together — or email **${CONTACT_EMAIL}** directly.`);
            input.value = '';
            return;
        }

        addMessage('user', userMsg);
        input.value = '';
        input.disabled = true;
        document.getElementById('chatSend').disabled = true;

        const { bubble, wrap } = addMessage('ai', '', { streaming: true });
        bubble.innerHTML = '<span class="dot-typing"><span></span><span></span><span></span><span class="visually-hidden">Thinking…</span></span>';
        announce('Thinking…');

        try {
            let response;
            if (hasRealAI) {
                response = await callLLM(userMsg, bubble);
                rateLimitConsume(rlCheck.rl);
            } else {
                await new Promise(r => setTimeout(r, 500 + Math.random() * 400));
                response = smartLocalAnswer(userMsg);
                bubble.innerHTML = formatMarkdown(response);
                history.push({ role: 'user', content: userMsg });
                history.push({ role: 'assistant', content: response });
                rateLimitConsume(rlCheck.rl);
            }
        } catch (err) {
            console.error('AI Chat error:', err);
            const fallback = smartLocalAnswer(userMsg);
            bubble.innerHTML = '<p class="chat-note">The live assistant is unavailable right now, so this answer comes from Junaid’s portfolio notes.</p>' + formatMarkdown(fallback);
            history.push({ role: 'user', content: userMsg });
            history.push({ role: 'assistant', content: fallback });

        } finally {
            input.disabled = false;
            document.getElementById('chatSend').disabled = false;
            announce(bubble.textContent.trim().slice(0, 600));
            body.scrollTop = body.scrollHeight;
            if (!smallScreen.matches || typedQuestion) input.focus();
            else if (title) title.focus({ preventScroll: true });
        }
    });
});


