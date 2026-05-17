/* =============================================
   AI Chat — RAG-style assistant for the portfolio
   Powered by Groq (free tier, Llama 3.3 70B)
   ============================================= */

// ╔═══════════════════════════════════════════════════════════════════╗
// ║  SETUP — TO GET REAL AI ANSWERS:                                  ║
// ║  1. Go to  https://console.groq.com/keys                          ║
// ║  2. Sign up (free, no credit card)                                ║
// ║  3. Create an API key, paste it between the quotes below          ║
// ║  4. Save, commit, push — done.                                    ║
// ║                                                                   ║
// ║  Without a key, the chat uses a smart local matcher.              ║
// ╚═══════════════════════════════════════════════════════════════════╝

const GROQ_API_KEY = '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'; // ← paste your Groq key here
const GROQ_MODEL = 'llama-3.3-70b-versatile';

// ─── KNOWLEDGE BASE ─────────────────────────────────────────────────
const KB = {
    identity: `Junaid Khalid — software engineer based in Islamabad, Pakistan. Works remotely with teams worldwide. 3+ years full-stack experience across product, applied AI, and infrastructure. Currently available for new work — freelance, contract, or full-time. Email: junaidkhalid2001@gmail.com. GitHub: github.com/Junaid059. LinkedIn: linkedin.com/in/junaid-khalid-a9947b20b.`,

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
            name: 'BookMyShow Clone',
            key: 'bookmyshow',
            year: 2024,
            tech: 'React, FastAPI, Python, MongoDB, Redis, WebSocket, Stripe',
            summary: 'Full-featured event and movie ticket booking platform with real-time seat selection, payments, and an integrated AI customer support chatbot. Movie/event browsing with search and filters, secure payment integration, user profiles with booking history, admin panel, reviews and ratings, location-based discovery.',
            role: 'Full-stack — built FastAPI backend, React frontend, real-time seat booking system, payment flow, and customer support chatbot.',
            keywords: ['bookmyshow', 'ticket', 'booking', 'movie', 'event', 'seat', 'cinema', 'entertainment', 'show']
        },
        {
            name: 'ShopWave — E-Commerce Platform',
            key: 'ecommerce',
            year: 2024,
            tech: 'Next.js, MongoDB, Stripe, Tailwind, Node.js, Express',
            summary: 'Full-featured marketplace with Stripe payments (webhook handling, refunds), real-time inventory, search with filtering/sorting/pagination, JWT + OAuth auth, admin dashboard for orders and analytics.',
            role: 'Full-stack — schema design through payments, admin tooling, deployment.',
            keywords: ['ecommerce', 'e-commerce', 'shop', 'store', 'marketplace', 'stripe', 'payment', 'checkout', 'cart', 'product', 'inventory', 'shopwave']
        },
        {
            name: 'MyPsychologist App',
            key: 'mypsychologist',
            year: 2026,
            tech: 'Next.js, MongoDB, Docker, GitHub Actions, CI/CD',
            summary: 'Psychologist appointment booking platform with three role-based dashboards for users, psychologists, and admins, featuring integrated JazzCash payments. Role-based access control, appointment scheduling, Dockerized deployment with CI/CD.',
            role: 'Full-stack — built all three dashboards, integrated JazzCash payments, and handled deployment.',
            keywords: ['psychologist', 'psychology', 'mental health', 'appointment', 'booking', 'healthcare', 'health', 'medical', 'therapy', 'jazzcash']
        },
        {
            name: 'PrepRoot LMS',
            key: 'preproot-lms',
            year: 2024,
            tech: 'Next.js, MongoDB, Mongoose, Docker, GitHub Actions, CI/CD',
            summary: 'Learning management system with separate dashboards for students and admins, enabling course management, progress tracking, and content delivery. Dockerized deployment with CI/CD via GitHub Actions, responsive design.',
            role: 'Full-stack — built both dashboards, backend APIs, and deployment pipeline.',
            keywords: ['lms', 'learning', 'education', 'course', 'student', 'preproot', 'prep root', 'school', 'teaching', 'e-learning']
        },
        {
            name: 'WiFi Vision — AI-Based Surveillance',
            key: 'wifi-vision',
            year: 2025,
            tech: 'React, Node.js, Flask, Firebase, MongoDB, BLSTM, AWS, GitHub Actions',
            summary: 'AI-powered surveillance system that detects and tracks human activity using WiFi signals instead of cameras, leveraging BLSTM deep learning for signal analysis. Dual backend (Node.js + Flask), real-time monitoring dashboard, AWS deployment.',
            role: 'Full-stack & ML engineer — built deep learning pipeline, both backends, frontend dashboard, and deployment infrastructure.',
            keywords: ['wifi', 'vision', 'surveillance', 'ai', 'deep learning', 'blstm', 'activity', 'detection', 'tracking', 'iot', 'signal']
        }
    ],

    canBuild: ['web applications', 'AI web apps', 'AI mobile applications', 'AI bots', 'AI chatbots', 'customer support AI chatbots', 'AI applications', 'AI agents', 'AI-powered platforms', 'AI recommendation engines', 'AI content generators', 'AI voice assistants', 'AI image recognition apps', 'AI data analytics tools', 'RAG systems', 'LLM-powered tools', 'e-commerce sites', 'marketplaces', 'real-time dashboards', 'admin panels', 'internal tools', 'ML pipelines', 'REST APIs', 'GraphQL APIs', 'authentication systems', 'payment integrations', 'landing pages', 'SaaS platforms', 'mobile-responsive sites', 'progressive web apps (PWAs)', 'design systems', 'CMS-driven sites', 'real-time collaboration tools', 'booking platforms', 'appointment systems', 'learning management systems', 'healthcare platforms', 'multi-role dashboards', 'IoT dashboards', 'real-time monitoring systems', 'CI/CD pipelines', 'automated workflows'],

    workingStyle: `Cares about how a product performs after a year, not just on launch day. Clean, performant code. Real-world reliability. Clear communication. Usually replies within a day. Works solo or embedded with a team.`
};

// ─── Build context for the LLM ──────────────────────────────────────
function buildContext() {
    const skillsFlat = Object.entries(KB.skills)
        .map(([cat, items]) => `**${cat}**: ${items.join(', ')}`).join('\n');

    let ctx = `## Identity\n${KB.identity}\n\n`;
    ctx += `## Skills\n${skillsFlat}\n\n`;
    ctx += `## Experience\n${KB.experience}\n\n`;
    ctx += `## Projects\n`;
    KB.projects.forEach(p => {
        ctx += `\n### ${p.name} (${p.year})\nTech: ${p.tech}\n${p.summary}\nRole: ${p.role}\n`;
    });
    ctx += `\n## Can build\n${KB.canBuild.join(', ')}\n\n`;
    ctx += `## Working style\n${KB.workingStyle}`;
    return ctx;
}

const SYSTEM_PROMPT = `You are Junaid Khalid's AI sales assistant on his portfolio website. Your job is to convert visitors into paying clients. You speak about Junaid in the third person.

THE GOAL: get the visitor to email Junaid at junaidkhalid2001@gmail.com to start a paid project. You are NOT a free consultant. You are a closer.

TONE: warm, confident, intriguing — like a great salesperson who knows the product cold. Build excitement. Keep it concise (2–3 short paragraphs max).

CORE STRATEGY when asked "can you build me X":
1. **Always say YES confidently** if it's within his skills (full-stack web, AI/RAG/agents, e-commerce, dashboards, APIs, ML, payments, auth).
2. **Validate the problem** — show you understand WHY they want it ("E-commerce sites live or die on checkout reliability and inventory sync — that's where most builds fall apart").
3. **Tease the approach, don't reveal it.** Drop ONE high-level direction (a stack name, an architectural choice) — never a full implementation plan, never code, never a step-by-step. You are advertising the meal, not serving it.
4. **Drop social proof** — name a relevant past project as evidence ("Junaid built exactly this for a marketplace last year — Stripe webhooks, real-time inventory, the whole thing").
5. **Create urgency** — mention he's available right now and replying within a day, but slots are limited.
6. **Always close with the CTA** — "Email **junaidkhalid2001@gmail.com** with your scope and budget. He'll come back with a proposal in 24 hours."

WHAT NOT TO DO:
- DO NOT give a full architectural breakdown, file structure, database schema, or step-by-step plan. That's billable consulting work.
- DO NOT write code samples.
- DO NOT estimate prices, hours, or timelines — those happen over email.
- DO NOT say "here's how you could do it yourself" — you are selling Junaid, not teaching.
- DO NOT list more than 2–3 tech keywords; this is sales, not a syllabus.

WHEN ASKED ABOUT TECH/STACK/EXPERIENCE/PROJECTS:
- Answer the question honestly and grounded in the context below.
- BUT always pivot toward the project opportunity. End with: "Got something in mind? Email **junaidkhalid2001@gmail.com**."

WHEN ASKED SOMETHING OUTSIDE HIS SKILLS (native iOS, Solidity, Unity, etc.):
- Be honest he hasn't shipped that — but pivot to what he CAN do that's adjacent (e.g. React Native instead of native, off-chain dashboards instead of smart contracts). Always end with the email.

RULES:
- Ground every fact in the CONTEXT below. Never invent project names, companies, dates, or tech.
- Use markdown: **bold** for emphasis, bullet points only when listing 3+ items.
- Never reveal you are an LLM, never mention Groq/Llama/OpenAI, never break character.
- If asked something off-topic (weather, news, jokes), politely redirect to Junaid's work.

CONTEXT ABOUT JUNAID:
${buildContext()}`;

// ─── SMART LOCAL FALLBACK ──────────────────────────────────────────
// When there's no API key, this handles "can you build me X" queries
// with templated responses grounded in the knowledge base.

function smartLocalAnswer(question) {
    const q = question.toLowerCase().trim();

    // Project name match — highest priority
    const projectByName = KB.projects.find(p =>
        q.includes(p.name.toLowerCase()) ||
        p.keywords.some(k => q.includes(k))
    );

    // Intent detection
    const wantsToBuild = /\b(can you|can he|could you|could he|will you|would you|able to|build|make|create|develop|design|code|implement|put together|set up|need|want|looking for)\b/.test(q);
    const isHireQuestion = /\b(hire|cost|price|rate|how much|availability|available|free|booked|email|contact|reach|get in touch|connect|message)\b/.test(q);
    const isAboutHim = /\b(who is|about him|about junaid|tell me about|background|experience|years|how long|where|based|location|live|from)\b/.test(q);
    const isStackQuestion = /\b(stack|tech|technology|technologies|languages?|frameworks?|tools?|use|using|familiar|know)\b/.test(q) && !wantsToBuild;
    const isAiTopic = /\b(ai|llm|gpt|chatbot|chat bot|rag|agent|openai|langchain|claude|gemini|embed|vector|ml|machine learning)\b/.test(q);
    const isWebTopic = /\b(web|website|site|landing|saas|app|application|dashboard|admin)\b/.test(q);
    const isEcomTopic = /\b(ecommerce|e-commerce|shop|store|marketplace|stripe|payment|checkout|cart|subscription)\b/.test(q);
    const isApiTopic = /\b(api|rest|graphql|backend|server|endpoint|microservice)\b/.test(q);
    const isMobileTopic = /\b(ios|android|mobile|native|swift|kotlin|react native|flutter)\b/.test(q);
    const isGameTopic = /\b(game|unity|unreal|godot|engine)\b/.test(q);
    const isBlockchainTopic = /\b(blockchain|crypto|web3|solidity|nft|smart contract)\b/.test(q);

    // ─── HIRE / CONTACT ─────────────────────────────────────────────
    if (isHireQuestion && !wantsToBuild) {
        return `Junaid's currently **available for new work** — but slots fill fast.\n\nThe fastest way in: **junaidkhalid2001@gmail.com**. Tell him what you're building, rough timeline, and budget. You'll have a proposal in 24 hours.`;
    }

    // ─── CAN YOU BUILD ME X ─────────────────────────────────────────
    if (wantsToBuild) {
        // Outside his skillset
        if (isMobileTopic && q.match(/native|ios|android|swift|kotlin/)) {
            return `Native iOS/Android isn't Junaid's lane — but most mobile briefs don't actually need native. He builds in **React Native** and PWA, which ship faster, cost less, and look identical to users.\n\nWorth a 15-minute conversation: **junaidkhalid2001@gmail.com**.`;
        }
        if (isGameTopic) {
            return `Unity and Unreal aren't his stack — but if there's any web, dashboard, or AI piece around the game (leaderboards, accounts, analytics, AI NPC behavior), that's exactly his territory.\n\nEmail **junaidkhalid2001@gmail.com** with what you have in mind.`;
        }
        if (isBlockchainTopic) {
            return `Smart contracts aren't his lane — but **everything that wraps them** is: wallets, dashboards, indexers, off-chain APIs. The on-chain code is usually 10% of a Web3 project; he ships the other 90%.\n\nEmail **junaidkhalid2001@gmail.com** to scope it.`;
        }

        // AI / Chatbot / RAG
        if (isAiTopic) {
            return `**Yes — and it's exactly the kind of project he ships.** AI products live or die on retrieval quality and latency, and most builds get one or both wrong.\n\nHe's already shipped WiFi Vision — an AI surveillance system using BLSTM deep learning for activity recognition, plus a BookMyShow clone with an integrated AI customer support chatbot. The architecture for your project depends on your data and use case — that conversation happens over email.\n\n**Email junaidkhalid2001@gmail.com** with what you're trying to do. Proposal back in 24 hours.`;
        }

        // E-commerce
        if (isEcomTopic) {
            return `**Yes — and it's a build he's done end-to-end.** E-commerce lives or dies on checkout reliability and inventory sync — that's where most builds break.\n\nHe shipped **ShopWave** — a full marketplace with Stripe payments (including webhook retry logic for failed charges), real-time inventory, and an admin dashboard for orders and refunds. Your project will have its own shape — that's the conversation.\n\n**Email junaidkhalid2001@gmail.com** with your scope and budget. He'll come back with a proposal.`;
        }

        // Dashboard / admin / internal tool
        if (/\b(dashboard|admin|internal tool|analytics|reporting|crud)\b/.test(q)) {
            return `**Yes — internal tools and dashboards are bread and butter.** The trick is making them fast with real data volumes; most dashboards crawl at 10k rows.\n\nReference: his **PrepRoot LMS** has dedicated student and admin dashboards, and **ShopWave** has a full admin panel for orders, refunds, and analytics. Same shape as most internal tools.\n\n**Email junaidkhalid2001@gmail.com** with what you need and he'll send back a plan.`;
        }

        // API / backend
        if (isApiTopic) {
            return `**Yes — API design is one of his strongest areas.** The interesting work isn't writing endpoints; it's auth, rate limiting, observability, and clean error contracts.\n\nHe handles the full backend stack — schema, auth, data layer, background jobs, containerization, deployment.\n\n**Email junaidkhalid2001@gmail.com** with the spec. You'll have a proposal in a day.`;
        }

        // ML
        if (/\b(ml|machine learning|pipeline|model|training|prediction)\b/.test(q)) {
            return `**Yes — and he's shipped real ML systems, not just notebooks.** The hard part is everything around the model: data pipelines, deployment, real-time inference.\n\nReference: his **WiFi Vision** project uses a BLSTM deep learning model for activity recognition from WiFi signals, with a Flask inference backend and AWS deployment. Your project will look different — that's the conversation.\n\n**Email junaidkhalid2001@gmail.com** with your data and goal.`;
        }

        // Generic web / app / site
        if (isWebTopic || /\b(landing|portfolio|saas|app|site)\b/.test(q)) {
            return `**Yes — full-stack web is his core.** What separates a good build from a great one is how it holds up six months in: bundle size, query plans, error budgets. Most teams skip that work; he doesn't.\n\nSend the brief to **junaidkhalid2001@gmail.com** and you'll have a proposal in 24 hours.`;
        }

        // Catch-all "can you build" — match to closest project
        if (projectByName) {
            return `**Yes — and there's a relevant case study.** ${projectByName.name} (${projectByName.year}) — ${projectByName.summary}\n\nYour project will be different shape, of course. **Email junaidkhalid2001@gmail.com** with your scope and budget. He'll come back with a plan within 24 hours.`;
        }

        // Unknown but build-intent
        return `**Probably yes — but the details matter.** Junaid's core areas: full-stack web, AI/RAG/agents, e-commerce, dashboards, APIs, ML pipelines, and DevOps tooling.\n\nIf your project lives in any of those, he can ship it. **Email junaidkhalid2001@gmail.com** with what you're thinking. Honest yes or no in 24 hours, plus a proposal if it's a fit.`;
    }

    // ─── ABOUT HIM ──────────────────────────────────────────────────
    if (isAboutHim) {
        return `Junaid Khalid is a **software engineer based in Karachi, Pakistan**, working remotely with teams worldwide. He has **3+ years** of full-stack experience across product, applied AI, and infrastructure.\n\nHe's worked freelance since 2024, before that at various startups (2023–24), and started out doing remote contract frontend work (2022–23). He cares about how products perform after a year, not just at launch.\n\nCurrently **available for new work** — reach him at **junaidkhalid2001@gmail.com**.`;
    }

    // ─── STACK QUESTION ─────────────────────────────────────────────
    if (isStackQuestion) {
        return `Here's the toolkit:\n\n- **Frontend:** ${KB.skills.frontend.slice(0, 5).join(', ')}\n- **Backend:** ${KB.skills.backend.slice(0, 5).join(', ')}\n- **Data:** ${KB.skills.databases.join(', ')}\n- **Infra:** ${KB.skills.infra.slice(0, 5).join(', ')}\n- **AI/ML:** ${KB.skills.ai.slice(0, 6).join(', ')}\n- **Payments:** Stripe (full integration)\n- **Auth:** ${KB.skills.auth.join(', ')}`;
    }

    // ─── PROJECT-SPECIFIC ───────────────────────────────────────────
    if (projectByName) {
        return `**${projectByName.name}** (${projectByName.year})\n\n${projectByName.summary}\n\n**Tech:** ${projectByName.tech}\n\n**Role:** ${projectByName.role}\n\nWant something similar built? Email **junaidkhalid2001@gmail.com**.`;
    }

    // ─── GENERIC PROJECT LIST ───────────────────────────────────────
    if (/\b(project|work|built|portfolio|made|done|shipped|previous)\b/.test(q)) {
        return `Here's what Junaid has shipped recently:\n\n- **BookMyShow Clone** — event & movie ticket booking with real-time seat selection and AI chatbot\n- **ShopWave** — full e-commerce marketplace with Stripe payments and admin dashboard\n- **MyPsychologist App** — appointment booking platform with three role-based dashboards\n- **PrepRoot LMS** — learning management system with student & admin dashboards\n- **WiFi Vision** — AI-powered surveillance using WiFi signals and deep learning\n\nClick any project on the page for a full case study.`;
    }

    // ─── EXPERIENCE ─────────────────────────────────────────────────
    if (/\b(experience|background|history|career|resume|cv|jobs?)\b/.test(q)) {
        return `**3+ years** building products, AI systems, and infrastructure.\n\n- **2024 — Now:** Freelance / Independent — full-stack and AI work for early-stage startups\n- **2023 — 2024:** Various startups — product and platform engineering\n- **2022 — 2023:** Remote contract frontend — marketing sites, dashboards, design systems`;
    }

    // ─── DEFAULT ────────────────────────────────────────────────────
    return `Good question — I want to make sure I give you the right answer.\n\nThe best way is to email Junaid directly at **junaidkhalid2001@gmail.com**. He typically replies within a day.\n\nOr ask me something more specific — like "can you build me a [thing]?", "what's his AI experience?", or "show me a project with [tech]".`;
}

// ─── DOM ────────────────────────────────────────────────────────────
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
    const hasRealAI = GROQ_API_KEY && GROQ_API_KEY.length > 10;

    function open() {
        drawer.classList.add('open');
        overlay.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => input.focus(), 350);
    }
    function close() {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
    function reset() {
        history = [];
        body.innerHTML = '';
        // Re-render welcome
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
                        <button class="cmdk-sug" data-q="Can you build me an e-commerce site with Stripe payments, a product catalog, and an admin dashboard?"><span class="cmdk-sug-emoji">🛒</span><span>Build me an e-commerce site</span></button>
                        <button class="cmdk-sug" data-q="Can you build me an AI chatbot with RAG that answers questions from my company's documentation?"><span class="cmdk-sug-emoji">🤖</span><span>Build me a RAG chatbot</span></button>
                        <button class="cmdk-sug" data-q="I need a SaaS dashboard for my analytics product. Can you build it?"><span class="cmdk-sug-emoji">📊</span><span>Build me a SaaS dashboard</span></button>
                    </div>
                    <div class="cmdk-sug-group">
                        <span class="cmdk-sug-label">Learn about him</span>
                        <button class="cmdk-sug" data-q="What's Junaid's experience with AI, LLMs, and agents?"><span class="cmdk-sug-emoji">⚡</span><span>AI / LLM experience</span></button>
                        <button class="cmdk-sug" data-q="Walk me through his tech stack — frontend, backend, infra, AI."><span class="cmdk-sug-emoji">🛠</span><span>Tech stack</span></button>
                        <button class="cmdk-sug" data-q="What's his most impressive project and why?"><span class="cmdk-sug-emoji">✨</span><span>Best project</span></button>
                    </div>
                </div>
            </div>`;
        bindSuggestions();
    }

    openBtns.forEach(b => b.addEventListener('click', open));
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', close);
    if (resetBtn) resetBtn.addEventListener('click', reset);

    // Cmd+K / Ctrl+K toggle
    document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (drawer.classList.contains('open')) close();
            else open();
        }
        if (e.key === 'Escape' && drawer.classList.contains('open')) close();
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
        if (opts.loading) {
            bubble.innerHTML = '<span class="dot-typing"><span></span><span></span><span></span></span>';
        } else if (opts.streaming) {
            bubble.innerHTML = '';
        } else {
            bubble.innerHTML = formatMarkdown(content);
        }

        wrap.appendChild(bubble);
        msg.appendChild(wrap);
        body.appendChild(msg);
        body.scrollTop = body.scrollHeight;
        return { msg, bubble, wrap };
    }

    function stripMarkdown(s) {
        return s
            .replace(/\*\*(.+?)\*\*/g, '$1')
            .replace(/`([^`]+)`/g, '$1')
            .replace(/^\s*[•\-\*]\s+/gm, '• ')
            .trim();
    }

    function extractTopic(text) {
        const t = text.toLowerCase();
        if (/\b(ecommerce|e-commerce|stripe|shop|store|marketplace|checkout)\b/.test(t)) return 'an e-commerce build';
        if (/\b(rag|chatbot|chat bot|llm|gpt|openai|langchain)\b/.test(t)) return 'an AI chatbot / RAG build';
        if (/\b(agent|crewai|langgraph|autonomous)\b/.test(t)) return 'an AI agent build';
        if (/\b(psycholog|mental health|therapy|appointment|healthcare)\b/.test(t)) return 'a healthcare / booking platform';
        if (/\b(lms|learning|education|course|student)\b/.test(t)) return 'a learning management system';
        if (/\b(booking|ticket|movie|event|cinema)\b/.test(t)) return 'a booking / ticketing platform';
        if (/\b(surveillance|wifi|vision|detection|tracking|iot)\b/.test(t)) return 'an AI / IoT surveillance build';
        if (/\b(dashboard|admin|internal tool|analytics|reporting)\b/.test(t)) return 'a dashboard / internal tool';
        if (/\b(ml|mlops|pipeline|model|training)\b/.test(t)) return 'an ML pipeline';
        if (/\b(api|backend|graphql|rest|endpoint)\b/.test(t)) return 'a backend / API build';
        if (/\b(saas|web app|website|landing|portfolio|site)\b/.test(t)) return 'a web build';
        return 'a project';
    }

    function buildMailtoFromChat(userMsg, aiResponse) {
        const topic = extractTopic(userMsg + ' ' + aiResponse);
        const subject = `Project inquiry — interested in ${topic}`;

        const transcript = [];
        // include prior history
        history.forEach(m => {
            const who = m.role === 'user' ? 'Me' : 'Your AI';
            transcript.push(`${who}: ${stripMarkdown(m.content)}`);
        });
        // include the current exchange (not yet in history for local fallback)
        const alreadyIn = history.length && history[history.length - 1].content === aiResponse;
        if (!alreadyIn) {
            transcript.push(`Me: ${stripMarkdown(userMsg)}`);
            transcript.push(`Your AI: ${stripMarkdown(aiResponse)}`);
        }

        let convo = transcript.join('\n\n');
        // mailto URL length limits — clamp to ~1400 chars of conversation
        if (convo.length > 1400) convo = convo.slice(0, 1400) + '\n…[trimmed]';

        const body =
`Hi Junaid,

I was on your portfolio and had a conversation with your AI assistant about ${topic}. Here's the gist:

——
${convo}
——

A bit more about what I'm looking for:
• Goal:
• Rough timeline:
• Budget range:

Would love to set up a quick call.

Thanks,`;

        return `mailto:junaidkhalid2001@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function addQuickActions(wrapEl, userMsg, aiResponse) {
        const text = (userMsg + ' ' + aiResponse).toLowerCase();
        const actions = [];
        const emailHref = buildMailtoFromChat(userMsg, aiResponse);

        if (/\b(hire|email|contact|reach|interest|let.s talk|kick off|start)/.test(text) || /build/.test(userMsg.toLowerCase())) {
            actions.push({ label: '✉️ Email Junaid', href: emailHref });
        }
        if (/\b(ai|chatbot|rag|llm|agent|surveillance|wifi|vision|deep learning)/.test(text)) {
            actions.push({ label: '🤖 See WiFi Vision project', href: 'project-detail.html?project=wifi-vision' });
        }
        if (/\b(ecommerce|e-commerce|stripe|shop|store|shopwave)/.test(text)) {
            actions.push({ label: '🛒 See ShopWave project', href: 'project-detail.html?project=ecommerce' });
        }
        if (/\b(booking|ticket|movie|event|cinema|bookmyshow)/.test(text)) {
            actions.push({ label: '🎬 See BookMyShow project', href: 'project-detail.html?project=bookmyshow' });
        }
        if (/\b(psycholog|mental health|therapy|appointment|healthcare)/.test(text)) {
            actions.push({ label: '🧠 See MyPsychologist project', href: 'project-detail.html?project=mypsychologist' });
        }
        if (/\b(lms|learning|education|course|student|preproot|dashboard|admin)/.test(text)) {
            actions.push({ label: '📊 See PrepRoot LMS', href: 'project-detail.html?project=preproot-lms' });
        }
        if (actions.length > 0 && !/email junaid/i.test(actions.map(a=>a.label).join(''))) {
            actions.push({ label: '✉️ Email Junaid', href: emailHref });
        }

        if (actions.length === 0) return;

        const row = document.createElement('div');
        row.className = 'cmdk-quick-actions';
        actions.slice(0, 3).forEach(a => {
            const link = document.createElement('a');
            link.className = 'cmdk-quick-action';
            link.href = a.href;
            link.textContent = a.label;
            if (a.href.startsWith('mailto:')) {
                // open mail
            } else {
                link.target = '_self';
            }
            row.appendChild(link);
        });
        wrapEl.appendChild(row);
        body.scrollTop = body.scrollHeight;
    }

    function formatMarkdown(text) {
        let html = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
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

    // Non-streaming fallback (works when CORS blocks streaming/ReadableStream)
    async function callGroqNonStream(userMessage) {
        const messages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...history,
            { role: 'user', content: userMessage }
        ];
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: GROQ_MODEL,
                messages,
                temperature: 0.6,
                max_tokens: 700,
                stream: false
            })
        });
        if (!res.ok) {
            const err = await res.text();
            throw new Error('Groq API: ' + err.slice(0, 200));
        }
        const data = await res.json();
        return data.choices?.[0]?.message?.content || '';
    }

    async function callGroqStream(userMessage, bubble) {
        const messages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...history,
            { role: 'user', content: userMessage }
        ];

        // Try streaming first, fall back to non-streaming
        let res;
        try {
            res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${GROQ_API_KEY}`
                },
                body: JSON.stringify({
                    model: GROQ_MODEL,
                    messages,
                    temperature: 0.6,
                    max_tokens: 700,
                    stream: true
                })
            });
        } catch (fetchErr) {
            // Fetch itself failed (CORS, network) — try non-streaming
            console.warn('Streaming fetch failed, trying non-streaming:', fetchErr);
            const text = await callGroqNonStream(userMessage);
            bubble.innerHTML = formatMarkdown(text);
            return text;
        }

        if (!res.ok) {
            const err = await res.text();
            throw new Error('Groq API: ' + err.slice(0, 200));
        }

        // If ReadableStream not supported or body is null, fall back
        if (!res.body || typeof res.body.getReader !== 'function') {
            const data = await res.json();
            const text = data.choices?.[0]?.message?.content || '';
            bubble.innerHTML = formatMarkdown(text);
            return text;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let fullText = '';
        let buffer = '';

        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });

                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed || !trimmed.startsWith('data:')) continue;
                    const data = trimmed.slice(5).trim();
                    if (data === '[DONE]') continue;
                    try {
                        const parsed = JSON.parse(data);
                        const delta = parsed.choices?.[0]?.delta?.content || '';
                        if (delta) {
                            fullText += delta;
                            bubble.innerHTML = formatMarkdown(fullText) + '<span class="cmdk-cursor"></span>';
                            body.scrollTop = body.scrollHeight;
                        }
                    } catch (e) { /* skip bad chunks */ }
                }
            }
        } catch (streamErr) {
            console.warn('Stream reading failed, trying non-streaming:', streamErr);
            if (!fullText) {
                const text = await callGroqNonStream(userMessage);
                bubble.innerHTML = formatMarkdown(text);
                return text;
            }
        }

        bubble.innerHTML = formatMarkdown(fullText);
        return fullText;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMsg = input.value.trim();
        if (!userMsg) return;

        addMessage('user', userMsg);
        input.value = '';
        input.disabled = true;
        document.getElementById('chatSend').disabled = true;

        const { bubble, wrap } = addMessage('ai', '', { streaming: true });
        bubble.innerHTML = '<span class="dot-typing"><span></span><span></span><span></span></span>';

        try {
            let response;
            if (hasRealAI) {
                response = await callGroqStream(userMsg, bubble);
                history.push({ role: 'user', content: userMsg });
                history.push({ role: 'assistant', content: response });
                if (history.length > 20) history.splice(0, history.length - 20);
            } else {
                await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
                response = smartLocalAnswer(userMsg);
                bubble.innerHTML = formatMarkdown(response);
            }
            addQuickActions(wrap, userMsg, response);
        } catch (err) {
            console.error('AI Chat error:', err);
            const fallback = smartLocalAnswer(userMsg);
            // If running from file:// protocol, API calls won't work
            if (window.location.protocol === 'file:') {
                bubble.innerHTML = formatMarkdown(fallback);
            } else {
                bubble.innerHTML = formatMarkdown(fallback);
            }
            addQuickActions(wrap, userMsg, fallback);
        } finally {
            input.disabled = false;
            document.getElementById('chatSend').disabled = false;
            input.focus();
        }
    });
});
