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
    identity: `Junaid Khalid — software engineer based in Islamabad, Pakistan. Works remotely with teams worldwide. 3+ years full-stack experience across product, applied AI, and infrastructure. Currently available for new work — freelance, contract, or full-time. Email: ${CONTACT_EMAIL}. GitHub: github.com/Junaid059. LinkedIn: linkedin.com/in/junaid-khalid-a9947b20b.`,

    skills: {
        frontend: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'Redux', 'Zustand'],
        backend: ['Node.js', 'Python', 'FastAPI', 'Django', 'Express', 'REST APIs', 'GraphQL', 'WebSockets'],
        databases: ['PostgreSQL', 'MongoDB', 'Redis', 'vector databases'],
        infra: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'CI/CD', 'Prometheus', 'Grafana'],
        ai: ['LangChain', 'OpenAI APIs', 'CrewAI', 'LangGraph', 'RAG pipelines', 'vector search', 'embeddings', 'MLflow', 'Kubeflow', 'TensorFlow'],
        payments: ['Stripe (subscriptions, one-time, webhooks)'],
        auth: ['JWT', 'OAuth', 'session-based auth', 'role-based access']
    },

    experience: `2024 — Present: Freelance / Independent. Full-stack and AI engineer for early-stage startups across product, platform, and infrastructure.
2023 — 2024: Various Startups. Software engineer across product and platform teams — feature delivery, code review, on-call rotations.
2022 — 2023: Remote Projects. Frontend developer on contract engagements — marketing sites, dashboards, design-system work.`,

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
        return { available: true, response_time: 'within 24 hours', booking_status: 'Accepting new freelance, contract, and full-time engagements.' };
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

    if (isHireQuestion && !wantsToBuild) {
        return `Junaid's currently **available for new work** — slots fill fast.\n\nThe fastest way in: ${email}. Tell him what you're building, rough timeline, and budget. Proposal back in 24 hours.`;
    }

    if (wantsToBuild) {
        if (isMobileTopic && /native|ios|android|swift|kotlin/.test(q)) {
            return `Native iOS/Android isn't Junaid's lane — but most mobile briefs don't actually need native. He builds in **React Native** and PWA, which ship faster and look identical to users.\n\nWorth a 15-minute conversation: ${email}.`;
        }
        if (isGameTopic) {
            return `Unity and Unreal aren't his stack — but if there's any web, dashboard, or AI piece around the game (leaderboards, accounts, analytics, AI NPC behavior), that's his territory.\n\nEmail ${email} with what you have in mind.`;
        }
        if (isBlockchainTopic) {
            return `Smart contracts aren't his lane — but **everything wrapping them** is: wallets, dashboards, indexers, off-chain APIs. The on-chain code is usually 10% of a Web3 project; he ships the other 90%.\n\nEmail ${email} to scope it.`;
        }
        if (isAiTopic) {
            return `**Yes — exactly the kind of project he ships.** AI products live or die on retrieval quality and latency, and most builds get one or both wrong.\n\nHe's already shipped [project:wifi-vision] — BLSTM-based activity recognition — and [project:bookmyshow] which includes an integrated AI support chatbot. The architecture for yours depends on your data and use case.\n\nEmail ${email} with what you're trying to do. Proposal in 24 hours.`;
        }
        if (isEcomTopic) {
            return `**Yes — a build he's done end-to-end.** E-commerce lives or dies on checkout reliability and inventory sync.\n\n[project:ecommerce] — full marketplace with Stripe (webhook retry logic), real-time inventory, admin for orders and refunds. Yours will have its own shape.\n\nEmail ${email} with your scope.`;
        }
        if (/\b(dashboard|admin|internal tool|analytics|reporting|crud)\b/.test(q)) {
            return `**Yes — internal tools and dashboards are bread and butter.** The trick is making them fast at real data volumes.\n\n[project:preproot-lms] has dedicated student + admin dashboards, [project:ecommerce] has full admin for orders and analytics.\n\nEmail ${email} with what you need.`;
        }
        if (isApiTopic) {
            return `**Yes — API design is one of his strongest areas.** The interesting work isn't writing endpoints; it's auth, rate limiting, observability, and clean error contracts.\n\nFull backend stack — schema, auth, data layer, background jobs, containerization, deployment.\n\nEmail ${email} with the spec. Proposal in a day.`;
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
        return `**Probably yes — but the details matter.** Junaid's core areas: full-stack web, AI/RAG/agents, e-commerce, dashboards, APIs, ML pipelines, DevOps.\n\nEmail ${email} with what you're thinking. Honest yes or no in 24 hours.`;
    }

    if (isAboutHim) {
        return `Junaid Khalid is a **software engineer based in Islamabad, Pakistan**, working remotely with teams worldwide. **3+ years** of full-stack experience across product, applied AI, and infrastructure.\n\nFreelance since 2024, before that at startups (2023–24), started doing remote contract frontend work (2022–23). He cares about how products perform after a year, not just at launch.\n\n**Available for new work** — reach him at ${email}.`;
    }

    if (isStackQuestion) {
        return `Here's the toolkit:\n\n- **Frontend:** ${KB.skills.frontend.slice(0, 5).join(', ')}\n- **Backend:** ${KB.skills.backend.slice(0, 5).join(', ')}\n- **Data:** ${KB.skills.databases.join(', ')}\n- **Infra:** ${KB.skills.infra.slice(0, 5).join(', ')}\n- **AI/ML:** ${KB.skills.ai.slice(0, 6).join(', ')}\n- **Payments:** Stripe (full integration)\n- **Auth:** ${KB.skills.auth.join(', ')}`;
    }

    if (projectByName) {
        return `**[project:${projectByName.key}]** (${projectByName.year})\n\n${projectByName.summary}\n\n**Tech:** ${projectByName.tech}\n\n**Role:** ${projectByName.role}\n\nWant something similar built? Email ${email}.`;
    }

    if (/\b(project|work|built|portfolio|made|shipped|previous)\b/.test(q)) {
        return `Here's what Junaid has shipped recently:\n\n- [project:bookmyshow] — event & movie ticket booking with real-time seat selection and AI chatbot\n- [project:ecommerce] — full e-commerce marketplace with Stripe payments and admin\n- [project:mypsychologist] — appointment booking with three role-based dashboards\n- [project:preproot-lms] — LMS with student & admin dashboards\n- [project:wifi-vision] — AI surveillance via WiFi signals and deep learning\n\nClick any chip for the full case study.`;
    }

    if (/\b(experience|background|history|career|resume|cv|jobs?)\b/.test(q)) {
        return `**3+ years** building products, AI systems, and infrastructure.\n\n- **2024 — Now:** Freelance / Independent — full-stack and AI for early-stage startups\n- **2023 — 2024:** Startups — product and platform engineering\n- **2022 — 2023:** Remote contract frontend — marketing sites, dashboards, design systems`;
    }

    return `Good question — I want to make sure I give you the right answer.\n\nFastest way is to email Junaid directly at ${email}. He typically replies within a day.\n\nOr ask me something more specific — like "can you build me a [thing]?", "what's his AI experience?", or "show me a project with [tech]".`;
}

// ═══════════════════════════════════════════════════════════════════
// DOM — chat drawer
// ═══════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    const drawer = document.getElementById('chatDrawer');
    const overlay = document.getElementById('chatOverlay');
    const openBtns = [document.getElementById('openChat'), document.getElementById('openChatHero')].filter(Boolean);
    const closeBtn = document.getElementById('closeChat');
    const resetBtn = document.getElementById('resetChat');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const body = document.getElementById('chatBody');

    let history = [];
    let sessionTokenEstimate = 0;
    const hasRealAI = (CONFIG.proxyUrl && CONFIG.proxyUrl.length > 4) ||
                      (CONFIG.apiKey && CONFIG.apiKey.length > 10);
    const endpoint = CONFIG.proxyUrl || CONFIG.apiUrl;

    // ─── UI hooks exposed to tool handlers ────────────────────────
    const ui = {};

    function openChat() {
        drawer.classList.add('open');
        overlay.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => input.focus(), 350);
    }
    function closeChat() {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
    function reset() {
        history = [];
        sessionTokenEstimate = 0;
        body.innerHTML = '';
        body.innerHTML = `
            <div class="cmdk-welcome">
                <div class="cmdk-orb">
                    <div class="cmdk-orb-inner"></div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z"/></svg>
                </div>
                <h4>What can I help you with?</h4>
                <p>I know everything about Junaid's work, skills, and how he can help you. Ask me anything — or pick a starter below.</p>
                <div class="cmdk-suggestions">
                    <div class="cmdk-sug-group">
                        <span class="cmdk-sug-label">Hire him</span>
                        <button class="cmdk-sug" data-q="Can you build me an e-commerce site with Stripe payments, a product catalog, and an admin dashboard?"><span>Build me an e-commerce site</span></button>
                        <button class="cmdk-sug" data-q="Can you build me an AI chatbot with RAG that answers questions from my company's documentation?"><span>Build me a RAG chatbot</span></button>
                        <button class="cmdk-sug" data-q="I need a SaaS dashboard for my analytics product. Can you build it?"><span>Build me a SaaS dashboard</span></button>
                    </div>
                    <div class="cmdk-sug-group">
                        <span class="cmdk-sug-label">Learn about him</span>
                        <button class="cmdk-sug" data-q="What's Junaid's experience with AI, LLMs, and agents?"><span>AI / LLM experience</span></button>
                        <button class="cmdk-sug" data-q="Walk me through his tech stack — frontend, backend, infra, AI."><span>Tech stack</span></button>
                        <button class="cmdk-sug" data-q="What's his most impressive project and why?"><span>Best project</span></button>
                    </div>
                </div>
            </div>`;
        bindSuggestions();
    }

    openBtns.forEach(b => b.addEventListener('click', openChat));
    closeBtn.addEventListener('click', closeChat);
    overlay.addEventListener('click', closeChat);
    if (resetBtn) resetBtn.addEventListener('click', reset);

    document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            drawer.classList.contains('open') ? closeChat() : openChat();
        }
        if (e.key === 'Escape' && drawer.classList.contains('open')) closeChat();
    });

    function bindSuggestions() {
        document.querySelectorAll('.cmdk-sug').forEach(btn => {
            btn.addEventListener('click', () => {
                input.value = btn.dataset.q;
                form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            });
        });
    }
    bindSuggestions();

    function addMessage(role, content, opts = {}) {
        const welcome = body.querySelector('.cmdk-welcome');
        if (welcome) welcome.remove();

        const msg = document.createElement('div');
        msg.className = `chat-msg chat-msg-${role}`;

        if (role === 'ai') {
            const avatar = document.createElement('div');
            avatar.className = 'chat-msg-avatar';
            avatar.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z"/></svg>';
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
        bubble.innerHTML = '<span class="dot-typing"><span></span><span></span><span></span></span>';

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
            bubble.innerHTML = formatMarkdown(fallback);
            history.push({ role: 'user', content: userMsg });
            history.push({ role: 'assistant', content: fallback });

        } finally {
            input.disabled = false;
            document.getElementById('chatSend').disabled = false;
            input.focus();
        }
    });
});


