(() => {
  'use strict';

  window.Portfolio = window.Portfolio || {};

  const DATA = {
    profile: {
      name: 'Christopher Montes',
      role: 'AI Engineer',
      slogan: 'Intelligence, engineered to ship.',
      email: 'chrismontes22@outlook.com',
      github: 'https://github.com/chrismontes22',
    },

    pages: [
      { id: 'home', label: 'Home', url: './index.html' },
      { id: 'thoughts', label: 'Thoughts on AI', url: './ai-thoughts.html' },
      { id: 'ai', label: 'AI Systems', url: './ai-projects.html' },
      { id: 'data', label: 'Data Distribution', url: './data-distribution.html' },
      { id: 'gamedev', label: '3D Engine', url: './game-engine.html' },
      { id: 'architecture', label: 'Architecture', url: './architecture.html' },
      { id: 'skills', label: 'Skills', url: './skills.html' },
    ],

    marqueeTerms: [
      'Agentic AI',
      'Multi-Agent Orchestration',
      'RAG (Retrieval-Augmented Generation)',
      'Context Engineering',
      'LLM Guardrails',
      'Prompt Injection Defense',
      'Structured Outputs (JSON Schema)',
      'Streaming Inference (NDJSON)',
      'Serverless Edge AI',
      'PEFT / LoRA Fine-Tuning (Unsloth)',
      'PyTorch & Transfer Learning',
      'ONNX Runtime',
      'Vector Databases (ChromaDB)',
      'Matryoshka Embeddings',
      'Optuna & Weights & Biases',
      'Self-Healing CI/CD',
      'ETL Pipelines',
      'Three.js / WebGL & 2-Bone IK',
    ],

    categories: [
      {
        id: 'ai',
        kicker: 'DOMAIN 01 · AI SYSTEMS',
        shortLabel: 'AI Systems',
        pageUrl: './ai-projects.html',
        title: 'AI Systems, Agentic Workflows & Applied ML',
        description:
          'Interactive multi-character LLM games, an automated newsroom that summarizes tech stories every 12 hours, and a dog breed vision + RAG assistant.',
      },
      {
        id: 'data',
        kicker: 'DOMAIN 02 · DATA DISTRIBUTION',
        shortLabel: 'Data Distribution',
        pageUrl: './data-distribution.html',
        title: 'ETL Pipelines & Global Data Distribution',
        description:
          'Massive public and community datasets cleaned, combined, and packaged into ultra-fast websites with zero backend lag.',
      },
      {
        id: 'gamedev',
        kicker: 'DOMAIN 03 · 3D GAME ENGINE',
        shortLabel: '3D Game Engine',
        pageUrl: './game-engine.html',
        title: 'Standalone 3D Simulation & Game Engine',
        description:
          'A full 3D third-person climbing shooter built from scratch in the browser (computer only as of now)—complete with custom physics, enemy AI, and live synthesized music.',
      },
    ],

    projects: [
      {
        id: 'bonk-meadow',
        code: 'SYS-01',
        category: 'ai',
        badge: 'Multi-Agent LLM Game',
        title: 'Bonk Meadow (LLM Game)',
        subtitle: 'Cloudflare Workers AI · Gemma 4 26B · Three.js',
        liveUrl: 'https://aigame.montevilla.workers.dev/',
        liveHost: 'aigame.montevilla.workers.dev',
        repoUrl: 'https://github.com/chrismontes22/aigame',
        media: {
          type: 'multi-video',
          clips: [
            {
              id: 'aigame-clip-1',
              label: 'Clip 01 · Live 3D World & AI Dialogue',
              videoSrc: './assets/media/aigame1.mp4',
              posterSrc: './assets/media/aigame1-poster.jpg',
            },
            {
              id: 'aigame-clip-2',
              label: 'Clip 02 · Multi-Character LLM Banter & Memory',
              videoSrc: './assets/media/aigame2.mp4',
              posterSrc: './assets/media/aigame2-poster.jpg',
            },
          ],
        },
        plainEnglish:
          'A cozy 3D village game where three AI characters actually notice what you do, remember how you treated them, gossip to each other, and write a custom good or bad ending just for your playthrough.',
        summary:
          'Powered by multi-agent LLM orchestration on Cloudflare Workers AI. Each villager runs inside an isolated persona prompt returning strict JSON schemas for spoken lines, facial emotions, 3D animations, clamped relationship points, and persistent memories—protected by 6 layers of prompt-injection guardrails.',
        userExperience: [
          'Talk directly to three distinct 3D villagers who react in character with matching facial expressions, animations, and spoken dialogue bubbles.',
          'Gifts, bonks, speech, and minigames are witnessed by nearby characters (within 11m–22m), who remember your actions and gossip to each other during idle banter.',
          'Adaptive WebAudio music shifts harmony dynamically based on how well—or poorly—the village currently likes you, leading to a custom playthrough ending.',
        ],
        keyChallenge:
          'Preventing cross-character voice bleed, prompt injection, and runaway serverless inference costs. Solved by isolating each villager’s system prompt, enforcing strict JSON schema bounds in normalizeReact() with optional Llama Guard 3 8B moderation, and batching client events (200ms/900ms) with spatial witness filtering.',
        metrics: [
          { value: 'Gemma 4 26B', label: 'Edge Inference' },
          { value: 'NDJSON', label: 'Streaming Output' },
          { value: '6-Layer', label: 'LLM Guardrails' },
          { value: 'JSON Schema', label: 'Structured Replies' },
        ],
        highlights: [
          'Context Engineering & Persona Isolation: Separate per-agent system prompts (~1,080 tokens) + dynamic first-person witness prompts (~300 tokens) prevent cross-NPC voice bleed.',
          'Structured Outputs (JSON Schema): Every inference call returns typed dialogue, emotion, 3D body action, clamped affinity delta (-3..+3), and episodic memory notes.',
          'Prompt Injection Defense & Guardrails: Strips chat-template tokens, screens speech, wraps player input in <<< >>> delimiters, enforces server-side state validation, and supports concurrent Llama Guard 3 8B moderation.',
          'Latency & Quota Optimization: Client event batching (200ms/900ms) with 11m–22m spatial witness radii minimizes serverless inference cost on Cloudflare Workers AI.',
          'Autonomous Agent Banter & Mood Audio: Idle NPCs exchange /api/banter gossip to propagate memories while a WebAudio engine shifts harmony dynamically from LLM affinity scores.',
        ],
        architectureNodes: [
          {
            step: '01 / CLIENT',
            title: '3D Verbs & Witnesses',
            tech: 'Three.js + Event Batcher',
            detail: 'Captures speech, gifts, bonks, and minigames; filters witnesses within 11m–22m and batches actions to eliminate redundant API calls.',
          },
          {
            step: '02 / GUARDRAILS',
            title: 'Safety & Injection Gate',
            tech: 'Cloudflare Worker + Llama Guard 3',
            detail: 'Validates schema bounds in normalizeReact(), strips prompt-injection tokens, screens profanity, and scores responder priority.',
          },
          {
            step: '03 / AGENTS',
            title: 'Sequential Persona LLM',
            tech: 'Gemma 4 26B / Llama 3.1 8B',
            detail: 'Generates isolated JSON-schema responses sequentially so subsequent villagers react directly to what earlier NPCs just said.',
          },
          {
            step: '04 / STREAM',
            title: 'NDJSON & World Actuation',
            tech: 'Streaming + WebAudio',
            detail: 'Streams each finished reaction over NDJSON to speech bubbles, facial expressions, 3D animations, episodic memory, and adaptive music.',
          },
        ],
        skillGroups: [
          {
            group: 'Agentic AI & Prompt Engineering',
            items: ['Multi-Agent Orchestration', 'Context Engineering', 'Gemma 4 26B', 'Llama 3.1 8B', 'Structured Outputs (JSON Schema)'],
          },
          {
            group: 'Safety & Serverless Edge AI',
            items: ['LLM Guardrails', 'Prompt Injection Defense', 'Llama Guard 3', 'Cloudflare Workers AI', 'Streaming Inference (NDJSON)'],
          },
          {
            group: 'Interactive Client',
            items: ['Three.js / WebGL', 'Procedural WebAudio', 'Event Batching', 'Rate Limiting'],
          },
        ],
        skills: [
          'Agentic AI',
          'Multi-Agent Orchestration',
          'Context Engineering',
          'LLM Guardrails',
          'Prompt Injection Defense',
          'Structured Outputs (JSON Schema)',
          'Streaming Inference (NDJSON)',
          'Serverless Edge AI',
          'Three.js / WebGL',
        ],
      },

      {
        id: 'techpulse',
        code: 'SYS-02',
        category: 'ai',
        badge: 'Autonomous Gemini Pipeline',
        title: 'TechPulse',
        subtitle: 'Google Gemini · Self-Healing CI/CD · Python ETL',
        liveUrl: 'https://automated-website.pages.dev/',
        liveHost: 'automated-website.pages.dev',
        repoUrl: 'https://github.com/chrismontes22/Automated_Website',
        media: {
          type: 'gallery',
          images: [
            {
              src: './assets/previews/techpulse-1.png',
              label: 'Front Page · Latest News & Category Feed',
              shortLabel: 'Front Page',
            },
            {
              src: './assets/previews/techpulse-2.png',
              label: 'Gemini Briefing · AI Summary & Key Points',
              shortLabel: 'AI Briefing',
            },
            {
              src: './assets/previews/techpulse-3.png',
              label: 'Dark Mode · Cybersecurity Vertical (1,871)',
              shortLabel: 'Dark & Filters',
            },
          ],
        },
        plainEnglish:
          'A completely hands-off tech news website that wakes up every 12 hours, reads the latest tech and security articles, writes clean jargon-free summaries, sorts them into categories, and fixes itself automatically if an update ever fails.',
        summary:
          'Two-stage Google Gemini pipeline (temperature=0) running via GitHub Actions. Fetches 20 NewsAPI topics, scrapes full bodies via Trafilatura, generates deterministic summaries and 4-category routing across 7,486 stories, and uses a retry-watcher workflow for delayed self-healing.',
        userExperience: [
          'Browse thousands of deduplicated AI, market, hardware, and cybersecurity stories condensed into crisp, jargon-free briefings.',
          'Filter effortlessly across 4 curated verticals with a balanced mix of sources (capped at 1 article per publisher per batch) and light/dark reading modes.',
          'Fresh updates arrive automatically every 12 hours as static JSON hosted on Cloudflare Pages—so pages load instantly with zero backend wait.',
        ],
        keyChallenge:
          'Keeping an unattended LLM newsroom reliable against API rate limits, flaky scrapes, and transient workflow failures. Solved with temperature=0 deterministic routing, 6-attempt exponential backoff with 5s RPM throttling, resumable state checkpoints, and a retry.flag + retry-watcher.yml workflow that automatically reschedules failed runs ~2 hours later.',
        metrics: [
          { value: '7,486', label: 'AI-Curated Stories' },
          { value: '12 Hours', label: 'Self-Healing Cron' },
          { value: 'Temp = 0', label: 'Deterministic LLM' },
          { value: '6x Retry', label: 'Exponential Backoff' },
        ],
        highlights: [
          'Deterministic LLM Routing: Two-stage Google Gemini (gemini-3.1-flash-lite-preview, temperature=0) extracts clean briefings then classifies into 4 curated verticals or rejects off-topic noise.',
          'Modular Python ETL Package: Separates NewsAPI fetcher, diversity-capped MasterBuilder (max 1 article per publisher), Trafilatura full-text scraper, Summarizer, Classifier, and ProgressTracker.',
          'Self-Healing CI/CD Workflows: If primary execution fails after retries, news-pipeline.yml commits retry.flag so retry-watcher.yml automatically reschedules execution ~2 hours later.',
          'Fault-Tolerant API Guardrails: 6-attempt exponential backoff, 5s RPM throttling, URL + normalized-title deduplication, and resumable state checkpoints.',
        ],
        architectureNodes: [
          {
            step: '01 / INGEST',
            title: '20-Topic News Curation',
            tech: 'NewsAPI + Python ETL',
            detail: 'Queries 20 AI, market, hardware, and cybersecurity topics while capping publisher diversity to 1 article per outlet.',
          },
          {
            step: '02 / SCRAPE',
            title: 'Full-Text Extraction',
            tech: 'Trafilatura',
            detail: 'Extracts clean article text (>=1,000 chars) with polite rate pacing and timeout handling.',
          },
          {
            step: '03 / LLM CORE',
            title: 'Summarize & Classify',
            tech: 'Google Gemini (Temp=0)',
            detail: 'Executes deterministic summarization and 4-category routing with RPM delay guards and 6x exponential backoff.',
          },
          {
            step: '04 / SELF-HEAL',
            title: 'Automated CI/CD Delivery',
            tech: 'GitHub Actions + Pages',
            detail: 'Deduplicates into articles.json every 12h or triggers delayed self-healing via retry.flag + retry-watcher.yml.',
          },
        ],
        skillGroups: [
          {
            group: 'Applied LLM Engineering',
            items: ['Google Gemini', 'Deterministic LLM Routing', 'Abstractive Summarization', 'RPM Throttling'],
          },
          {
            group: 'Data & Resilience',
            items: ['ETL Pipelines', 'Python', 'Web Scraping (Trafilatura)', 'Fault-Tolerant Retries'],
          },
          {
            group: 'DevOps & Delivery',
            items: ['Self-Healing CI/CD', 'GitHub Actions', 'Cloudflare Pages', 'Static JSON Publishing'],
          },
        ],
        skills: [
          'Google Gemini',
          'Deterministic LLM Routing',
          'ETL Pipelines',
          'Self-Healing CI/CD',
          'Web Scraping',
          'Cloudflare Pages',
        ],
      },

      {
        id: 'ai-dogs',
        code: 'SYS-03',
        category: 'ai',
        badge: 'Computer Vision + Multi-Agent RAG',
        title: 'AI Dogs — Sniff & Tell',
        subtitle: 'ONNX Runtime · ChromaDB 3-Agent RAG · FastAPI & Docker',
        liveUrl: 'https://aidogs.pages.dev/',
        liveHost: 'aidogs.pages.dev',
        repoUrl: 'https://github.com/chrismontes22/static_dog_breed_id',
        media: {
          type: 'video',
          id: 'aidogs',
          label: 'Live App Walkthrough · Breed ID & RAG Q&A',
          videoSrc: './assets/media/aidogs.mp4',
          posterSrc: './assets/media/aidogs-poster.jpg',
        },
        plainEnglish:
          'Upload a photo or snap a picture of any dog, and this app identifies the top 3 most likely breeds in seconds—then lets you ask questions about care, temperament, exercise, and diet.',
        originNote:
          'Engineering context: AI Dogs started as an early PyTorch project trained with limited compute and resources. For its time, the custom 73-label classifier was competitive against top models—though today, large general-purpose multimodal LLMs have advanced to offer a significantly better cost-benefit trade-off than training and maintaining a dedicated multi-class vision model from scratch. It also originally experimented with Unsloth LoRA fine-tuning before being refactored into the current ONNX Runtime + ChromaDB RAG deployment.',
        summary:
          'An early PyTorch vision project trained under limited compute—achieving competitive accuracy for its time on a 73-label dog breed classifier—exported from ResNet-18/EfficientNet-B0 transfer learning to a ~44 MB quantized CPU ONNX model and paired with a 3-agent ChromaDB (15,000 vector docs) + Gemini + Tavily live web-search RAG backend.',
        userExperience: [
          'Upload any photo or snap one live with your phone/webcam via WebRTC to get the top 3 most likely dog breeds across 73 classes in seconds.',
          'Ask natural follow-up questions about care, temperament, exercise, and diet—answered from 15,000 indexed breed knowledge chunks with live web fallback if needed.',
          'Runs cleanly across decoupled lightweight microservices so the browser frontend stays fast and mobile-ready.',
        ],
        keyChallenge:
          'Training a competitive 73-label vision classifier on limited hardware and keeping follow-up Q&A grounded without hallucinations. Solved by exporting tuned PyTorch weights to a ~44 MB CPU ONNX model for fast serving, adding a 3-agent Guard → ChromaDB Eval → Tavily fallback RAG pipeline, and honestly documenting why modern multimodal LLMs now beat custom classifiers on cost-benefit for most general use cases.',
        metrics: [
          { value: '73 Breeds', label: 'ONNX Vision API' },
          { value: '15,000', label: 'ChromaDB Vectors' },
          { value: '3 Agents', label: 'Guard · Eval · Web' },
          { value: '512-dim', label: 'Matryoshka Embeds' },
        ],
        highlights: [
          '3-Agent RAG Pipeline: (1) Gemini Guard screens intent for domain safety, (2) SentenceTransformers / 512d Matryoshka Gemini embeddings query 15,000 ChromaDB chunks and Eval verifies sufficiency, (3) Tavily search + synthesis agent fills any knowledge gaps.',
          'Quantized CPU Vision Serving: Exports trained ResNet-18 / EfficientNet-B0 PyTorch weights to a ~44 MB ONNX model (opset 14, constant folding) served via FastAPI + ONNX Runtime.',
          'ML Experimentation & Optimization: Transfer learning notebook features deterministic seeding, Optuna hyperparameter sweeps, Weights & Biases telemetry, and top-3 + per-class F1 evaluation.',
          'Decoupled Microservices: Cloudflare Pages frontend with live WebRTC camera capture communicates with two Dockerized FastAPI backends on Hugging Face Spaces.',
          'Early PyTorch & Cost-Benefit Context: Originally trained in PyTorch on limited resources as a 73-label classifier (alongside Unsloth PEFT/LoRA experiments) where it was competitive against top models for its time; today, large general-purpose LLMs offer a much stronger cost-benefit balance unless lightweight CPU/edge inference is specifically needed.',
        ],
        architectureNodes: [
          {
            step: '01 / CLIENT',
            title: 'Upload & Live Camera',
            tech: 'Cloudflare Pages + WebRTC',
            detail: 'Pings Classifier & Knowledge services, handles drag-and-drop or mobile camera capture, and renders top-3 breed probabilities.',
          },
          {
            step: '02 / VISION',
            title: 'ONNX Breed Inference',
            tech: 'FastAPI + ONNX Runtime',
            detail: 'Preprocesses 224x224 tensors and executes ~44 MB dogmodel.onnx on CPU (trained via PyTorch transfer learning + Optuna + WandB).',
          },
          {
            step: '03 / VECTOR RAG',
            title: 'Guard & ChromaDB Eval',
            tech: 'Gemini + ChromaDB (15k)',
            detail: 'Guard agent validates query safety; vector retrieval pulls top breed chunks and Eval agent checks answer completeness.',
          },
          {
            step: '04 / FALLBACK',
            title: 'Live Web Synthesis',
            tech: 'Tavily Search Agent',
            detail: 'Automatically invokes Tavily search and synthesizes clean answers when vector store context is insufficient (evolved from an Unsloth LoRA LLM base).',
          },
        ],
        skillGroups: [
          {
            group: 'RAG & Agentic Pipelines',
            items: ['RAG (Retrieval-Augmented Generation)', 'Multi-Agent Orchestration', 'Vector Databases (ChromaDB)', 'Matryoshka Embeddings', 'Tavily Fallback'],
          },
          {
            group: 'Deep Learning & Optimization',
            items: ['PyTorch & Transfer Learning', 'PEFT / LoRA (Unsloth)', 'ONNX Runtime', 'Optuna & Weights & Biases'],
          },
          {
            group: 'Serving & Deployment',
            items: ['Microservices (FastAPI)', 'Docker', 'Cloudflare Pages', 'WebRTC Camera API'],
          },
        ],
        skills: [
          'RAG',
          'Vector Databases (ChromaDB)',
          'Matryoshka Embeddings',
          'Multi-Agent Orchestration',
          'ONNX Runtime',
          'PyTorch & Transfer Learning',
          'PEFT / LoRA (Unsloth)',
          'Optuna & Weights & Biases',
          'Microservices (FastAPI)',
          'Docker',
        ],
      },

      {
        id: 'nomad-atlas',
        code: 'SYS-04',
        category: 'data',
        badge: 'Global Open-Data Distribution',
        title: 'NomadAtlas',
        subtitle: '12 Open Datasets · ~610 Pre-Rendered Pages · Isomorphic JS',
        liveUrl: 'https://nomadatlas.montevilla.workers.dev/',
        liveHost: 'nomadatlas.montevilla.workers.dev',
        repoUrl: 'https://github.com/chrismontes22/nomadatlas',
        media: {
          type: 'gallery',
          images: [
            {
              src: './assets/previews/nomadatlas-1.png',
              label: 'Live Solar Terminator Globe · 184 Cities',
              shortLabel: 'Solar Globe',
            },
            {
              src: './assets/previews/nomadatlas-2.png',
              label: 'City Explorer · Ranked Scores & Telemetry',
              shortLabel: 'City Explorer',
            },
            {
              src: './assets/previews/nomadatlas-3.png',
              label: 'Isomorphic Tool · Schengen 90/180 Calculator',
              shortLabel: '90/180 Calc',
            },
          ],
        },
        plainEnglish:
          'Helps remote workers compare 184 cities across 199 countries by monthly budget, weather, internet speed, time-zone overlap, and passport visa rules—with 8 instant calculators and zero server wait times.',
        summary:
          'Fuses 12 commercial-safe open datasets (World Bank, NASA POWER, GeoNames, M-Lab, ECB FX, Natural Earth) via a custom Node.js ETL and zero-framework Static Site Generator (~610 pages), sharing identical calculation modules between build time and the browser.',
        userExperience: [
          'Spin and inspect a live solar-terminator canvas globe showing real-time daylight across 184 remote-work cities.',
          'Filter and compare cities instantly by budget, climate, internet speed, time-zone overlap, and emissions without waiting on a database query.',
          'Use 8 interactive tools—including the Schengen 90/180 rolling-window calculator, dual-passport visa logic, and DST team-overlap planner—right in the browser.',
        ],
        keyChallenge:
          'Unifying 12 mismatched open-data sources while keeping ~610 pre-rendered pages consistent with live client-side calculators. Solved with a single Node.js ETL pipeline (process.mjs), shared isomorphic modules in src/shared/ used identically by both the SSG build and browser runtime, and automated link/canonical/JSON-LD QA checks.',
        metrics: [
          { value: '~610', label: 'Pre-Rendered Pages' },
          { value: '184 / 199', label: 'Cities / Passports' },
          { value: '12 Sources', label: 'Open-Data ETL' },
          { value: '8 Tools', label: 'Isomorphic Calcs' },
        ],
        highlights: [
          '12-Source Commercial-Safe ETL: Fuses World Bank WDI/ICP/WGI, NASA POWER (~50km climate grids), GeoNames, M-Lab NDT speeds, Wikidata, Natural Earth, Passport Index, ECB FX, UK DESNZ 2026 emissions, and IANA time zones.',
          'Isomorphic Architecture (src/shared/): Cost-of-living re-pricing, Schengen 90/180 rolling windows, DST team overlap, and dual-passport visa logic execute identically in Node SSG and live client browsers.',
          'Real-Time Solar Terminator Globe: Rasterizes Natural Earth shapes into a live canvas globe illuminated by real-time solar angle with golden-hour city telemetry.',
          'Minimalist Build & QA Tooling: Single dev dependency (esbuild) compiles ~610 pages in ~40s, verified by automated link/canonical/JSON-LD checks and hardened CSP/HSTS Cloudflare Workers headers.',
        ],
        architectureNodes: [
          {
            step: '01 / FETCH',
            title: '12-Source Ingestion',
            tech: 'Node Fetch + Cache',
            detail: 'Downloads and caches ~150 MB of raw World Bank, NASA POWER, GeoNames, M-Lab, ECB, and Natural Earth open datasets.',
          },
          {
            step: '02 / ETL',
            title: 'Normalize & Derive',
            tech: 'process.mjs ETL',
            detail: 'Elevation-adjusts NASA climate grids, derives city pros/cons and trade-offs, and emits 7 compact JSON datasets.',
          },
          {
            step: '03 / ISOMORPHIC',
            title: 'Shared Calc & SSG',
            tech: 'src/shared/ + esbuild',
            detail: 'Pre-renders ~610 static pages while bundling identical calculation logic for instant zero-backend browser filtering.',
          },
          {
            step: '04 / EDGE',
            title: 'QA & Edge Delivery',
            tech: 'Cloudflare Workers',
            detail: 'Validates every internal route and serves static assets globally with CSP, HSTS, and immutable asset caching.',
          },
        ],
        skillGroups: [
          {
            group: 'Data Distribution & ETL',
            items: ['ETL Pipelines', 'Data Distribution', 'Multi-Source Data Fusion', 'Geospatial Rasterization'],
          },
          {
            group: 'Architecture & Tooling',
            items: ['Static Site Generation (SSG)', 'Isomorphic Architecture', 'esbuild', 'Automated QA Auditing'],
          },
          {
            group: 'Edge & Visualization',
            items: ['Edge Computing (Cloudflare Workers)', 'Canvas Visualization', 'CSP & HSTS Hardening'],
          },
        ],
        skills: [
          'ETL Pipelines',
          'Data Distribution',
          'Static Site Generation (SSG)',
          'Isomorphic Architecture',
          'Edge Computing (Cloudflare Workers)',
          'Canvas Visualization',
        ],
      },

      {
        id: 'deep-dungeons',
        code: 'SYS-05',
        category: 'data',
        badge: 'Multi-View Mobile Data Distribution',
        title: 'Deep Dungeon Floor Guide (FFXIV)',
        subtitle: 'Python Scraper · Cheerio/Sharp ETL · Svelte 5 PWA',
        liveUrl: 'https://ddbestiary.pages.dev/',
        liveHost: 'ddbestiary.pages.dev',
        repoUrl: 'https://github.com/chrismontes22/ddbestiary',
        media: {
          type: 'gallery',
          images: [
            {
              src: './assets/previews/ddbestiary-1.png',
              label: 'Dungeon Overview · All 4 Deep Dungeons',
              shortLabel: 'Overview',
            },
            {
              src: './assets/previews/ddbestiary-2.png',
              label: 'Floor 181 Matrix · Aggro & Threat Icons',
              shortLabel: 'Floor Matrix',
            },
            {
              src: './assets/previews/ddbestiary-3.png',
              label: 'Enemy Cards · Sprites, Attacks & Job Ratings',
              shortLabel: 'Enemy Cards',
            },
          ],
        },
        plainEnglish:
          'A showcase of proving multiple ways to display the same gathered dataset—especially on mobile. Built for Final Fantasy XIV’s 500 Deep Dungeon floors, it lets players switch between dungeon overviews, at-a-glance floor threat matrices, swipeable single-floor cards, and 10-floor sticky scroll views mid-run on a phone without digging through slow wiki pages.',
        summary:
          'Converts nested HTML archives from all 4 Deep Dungeons (PotD, HoH, EO, PT — 500 floors, 726 enemies, 50 bosses) via Python BeautifulSoup + Node Cheerio/Sharp MD5-deduplicated WebP pipelines, then showcases multiple mobile-first data presentation views in an offline-ready Svelte 5 PWA with instant search and Screen Wake Lock.',
        userExperience: [
          'Switch seamlessly between dungeon overviews, at-a-glance floor threat matrices, and detailed enemy cards showing sprites, aggro types, attacks, and 21 job ratings.',
          'Built specifically for mid-run mobile ergonomics: swipeable single-floor view, 10-floor sticky scroll mode, instant search, and Screen Wake Lock so your screen stays awake.',
          'Covers all 4 Deep Dungeons (500 floors, 726 enemies, 50 boss/floor sets) as a fast, offline-ready Svelte 5 PWA.',
        ],
        keyChallenge:
          'Turning dense, inconsistent wiki HTML and duplicate enemy sprites into a compact, readable mobile guide. Solved with a two-stage BeautifulSoup → Cheerio ETL pipeline, an allow-list HTML sanitizer converting inline icons into accessible threat badges, and MD5-deduplicated Sharp WebP compression (<=640px).',
        metrics: [
          { value: '500 Floors', label: '4 Deep Dungeons' },
          { value: '726', label: 'Indexed Enemies' },
          { value: 'Multi-View', label: 'Mobile-First UI' },
          { value: 'MD5 WebP', label: 'Sharp Asset Opt' },
        ],
        highlights: [
          'Multi-View Mobile Data Presentation: Engineered specifically to prove multiple ways of displaying gathered data on phones—combining dungeon overviews, at-a-glance floor threat matrices, detailed enemy cards, swipeable single-floor mode, 10-floor sticky scroll views, instant search, and Screen Wake Lock.',
          'Two-Stage Offline ETL Pipeline: Python BeautifulSoup scraper (data_retrieval.py) archives raw floor-set pages; Node.js + Cheerio (build-data.mjs) normalizes stats, aggro types, vulnerabilities, and 21 job difficulty ratings.',
          'MD5-Deduplicated Media Pipeline: Hashes enemy sprites to eliminate duplicates across 50 floor sets and transcodes via Sharp to <=640px WebP assets.',
          'Allow-List HTML Sanitizer: Strips unsafe DOM elements while translating inline warning icons into accessible interactive threat badges.',
        ],
        architectureNodes: [
          {
            step: '01 / SCRAPE',
            title: 'Resumable Archiver',
            tech: 'Python + BeautifulSoup',
            detail: 'Scrapes PotD (200F), HoH (100F), EO (100F), and PT (100F) floor-set pages locally with skip-existing caching.',
          },
          {
            step: '02 / PARSE',
            title: 'DOM Extract & Sanitize',
            tech: 'Node.js + Cheerio',
            detail: 'Normalizes enemy HP, aggro (sight/sound/proximity), status immunities, and 21 job ratings into compact JSON.',
          },
          {
            step: '03 / MEDIA',
            title: 'MD5 WebP Pipeline',
            tech: 'Sharp Optimization',
            detail: 'Deduplicates identical sprites by MD5 digest and outputs compressed <=640px WebP imagery.',
          },
          {
            step: '04 / PWA',
            title: 'Multi-View Mobile PWA',
            tech: 'Svelte 5 + Pages',
            detail: 'Presents the gathered dataset through multiple mobile-tailored views—overviews, floor matrices, enemy cards, instant search, Wake Lock, and legacy URL redirects on Cloudflare Pages.',
          },
        ],
        skillGroups: [
          {
            group: 'ETL & Media Engineering',
            items: ['ETL Pipelines', 'Web Scraping', 'WebP Asset Optimization', 'HTML Sanitization'],
          },
          {
            group: 'Frontend & Distribution',
            items: ['Data Distribution', 'Svelte 5 PWA', 'Vite', 'Screen Wake Lock API'],
          },
          {
            group: 'Edge Hosting',
            items: ['Cloudflare Pages', 'Automated _redirects', 'Security _headers'],
          },
        ],
        skills: [
          'ETL Pipelines',
          'Data Distribution',
          'Web Scraping',
          'WebP Asset Optimization',
          'Svelte 5 PWA',
          'Cloudflare Pages',
        ],
      },

      {
        id: 'upshot',
        code: 'SYS-06',
        category: 'gamedev',
        badge: 'Standalone 3D Game Category',
        title: 'UPSHOT — Only Up Third-Person Shooter',
        subtitle: 'Three.js / WebGL · Spatial-Hash Physics · 2-Bone IK & WebAudio',
        platformNote: 'UPSHOT is only for computer (desktop/laptop browsers) as of now—mobile and touch controls are not supported yet.',
        liveUrl: 'https://onlyuptps.montevilla.workers.dev/',
        liveHost: 'onlyuptps.montevilla.workers.dev',
        repoUrl: 'https://github.com/chrismontes22/onlyuptps',
        media: {
          type: 'video',
          id: 'upshot',
          label: 'HD Gameplay Highlights · 6 Biomes & Combat',
          videoSrc: './assets/media/onlyuptps.mp4',
          posterSrc: './assets/media/onlyuptps-poster.jpg',
        },
        biomes: [
          { alt: '0–170m', name: 'The Scrapyard' },
          { alt: '170–340m', name: 'Verdant Canopy' },
          { alt: '340–510m', name: 'Frostspire Peaks' },
          { alt: '510–680m', name: 'Cinder Forge' },
          { alt: '680–850m', name: 'Thunderhead' },
          { alt: '850–1020m', name: 'The Outer Reach' },
        ],
        plainEnglish:
          'A high-stakes 3D third-person climbing shooter right inside your web browser: climb 1,020 meters straight up through 6 changing worlds while fighting drones, turrets, and gunships—with zero checkpoints if you fall.',
        summary:
          'Engineered from scratch in Three.js with zero external 3D models or audio files. Combines a 16m spatial-hashed OBB physics engine, overlap-guarded procedural climb generation, a 30-joint articulated pilot rig with 2-bone IK, turn-taking enemy AI, and 7 live WebAudio scores.',
        userExperience: [
          'Climb a continuous 1,020m vertical course through 6 distinct biomes—from The Scrapyard up to The Outer Reach—complete with ice, bounce pads, conveyors, and lava.',
          'Battle strafing drones, hornet swarms, laser turrets, and 5 biome gunships using 3 distinct weapons, including a recoil-boosting sniper rifle for mid-air saves.',
          'Play instantly in a computer browser (desktop/laptop only as of now) with keyboard/mouse or gamepad support, 3 scalable graphics quality tiers, and 7 live-synthesized biome soundtracks.',
        ],
        keyChallenge:
          'Building crisp third-person vertical platforming, collision, character animation, and audio entirely in the browser with zero external assets. Solved with a custom 16m spatial-hash OBB/cylinder physics engine, overlap-guarded procedural platform generation, a 30-joint 2-bone IK pilot skeleton, and procedural WebAudio synthesis.',
        metrics: [
          { value: '1,020m', label: 'Continuous Climb' },
          { value: '6 Biomes', label: 'Zero Checkpoints' },
          { value: '30-Joint', label: '2-Bone IK Rig' },
          { value: '7 Tracks', label: 'Live WebAudio Synth' },
        ],
        highlights: [
          'Spatial-Hash Physics Engine (physics.js): Yaw-rotated OBB and cylinder colliders inside a 16m hash grid supporting ice, bounce, conveyor, and lava surfaces plus auto-ledge climbing.',
          'Overlap-Guarded Procedural Generation: Constructs 1,020m of climb paths, easy/hard branches, and shot-triggered hologram bridges across 6 distinct biomes without geometry clipping.',
          'Inverse Kinematics & Ballistics: 30-channel articulated pilot skeleton with 2-bone hand/foot IK and cloth physics, plus Longshot (mid-air recoil-boosting sniper), Trident burst rifle, and Hailstorm auto.',
          'AI Combat Pacing Director: Coordinates strafing drones, 3-unit hornet swarms, laser turrets, and 5 biome gunships with turn-taking attack pacing inside the forward camera arc.',
          'Zero-Asset Audio & Quality Tiers: Synthesizes 7 dynamic biome soundtracks live in WebAudio alongside 3 scalable post-processing tiers, gamepad support, and Node test verification.',
        ],
        architectureNodes: [
          {
            step: '01 / WORLD GEN',
            title: '6-Biome Climb Generator',
            tech: 'Procedural Generation',
            detail: 'Builds 1,020m of continuous vertical geometry tuned to double-jump reach with collision-tested platform headings.',
          },
          {
            step: '02 / PHYSICS',
            title: 'Spatial-Hash Colliders',
            tech: 'Spatial-Hash Physics (16m)',
            detail: 'Resolves conveyors, cracking ice, rotating gears, bounce pads, wind gusts, and sniper mid-air recoil physics.',
          },
          {
            step: '03 / RIG & AI',
            title: '2-Bone IK & AI Director',
            tech: 'Inverse Kinematics + AI',
            detail: 'Drives 30-joint procedural character animation while pacing visible-arc drone, hornet, turret, and gunship encounters.',
          },
          {
            step: '04 / SYNTH',
            title: 'WebGL & Live WebAudio',
            tech: 'Three.js + WebAudio Synth',
            detail: 'Renders 3 post-processing tiers and synthesizes 7 adaptive biome scores live with zero external media files.',
          },
        ],
        skillGroups: [
          {
            group: '3D Engine & Physics',
            items: ['Three.js / WebGL', 'Spatial-Hash Physics', 'Procedural Generation', 'Inverse Kinematics (2-Bone IK)'],
          },
          {
            group: 'Gameplay & AI',
            items: ['AI Combat Pacing', 'Ballistics & Recoil Physics', 'Gamepad + KB/M Input', 'Node Test Suite'],
          },
          {
            group: 'Audio & Edge Delivery',
            items: ['Procedural WebAudio', 'Post-Processing Tiers', 'Edge Computing (Cloudflare Workers)'],
          },
        ],
        skills: [
          'Three.js / WebGL',
          'Spatial-Hash Physics',
          'Procedural Generation',
          'Inverse Kinematics (2-Bone IK)',
          'Procedural WebAudio',
          'Edge Computing (Cloudflare Workers)',
        ],
      },
    ],

    capabilityRows: [
      {
        kicker: 'Pillar 01',
        title: 'Agentic AI, LLMs & Context Engineering',
        skills: [
          'Agentic AI',
          'Multi-Agent Orchestration',
          'RAG',
          'Context Engineering',
          'LLM Guardrails',
          'Prompt Injection Defense',
          'Structured Outputs (JSON Schema)',
          'Streaming Inference (NDJSON)',
          'Deterministic LLM Routing',
          'Google Gemini',
          'Serverless Edge AI',
        ],
        provenBy: ['SYS-01', 'SYS-02', 'SYS-03'],
      },
      {
        kicker: 'Pillar 02',
        title: 'Fine-Tuning, Vision & Vector Infrastructure',
        skills: [
          'PEFT / LoRA (Unsloth)',
          'PyTorch & Transfer Learning',
          'ONNX Runtime',
          'Vector Databases (ChromaDB)',
          'Matryoshka Embeddings',
          'Optuna & Weights & Biases',
        ],
        provenBy: ['SYS-03'],
      },
      {
        kicker: 'Pillar 03',
        title: 'Data Distribution, ETL & Edge Cloud',
        skills: [
          'ETL Pipelines',
          'Data Distribution',
          'Static Site Generation (SSG)',
          'Isomorphic Architecture',
          'Edge Computing (Cloudflare Workers)',
          'Cloudflare Pages',
          'Microservices (FastAPI)',
          'Docker',
          'Self-Healing CI/CD',
          'Web Scraping',
          'WebP Asset Optimization',
          'Svelte 5 PWA',
        ],
        provenBy: ['SYS-01', 'SYS-02', 'SYS-03', 'SYS-04', 'SYS-05'],
      },
      {
        kicker: 'Pillar 04',
        title: 'Real-Time 3D, Physics & Graphics',
        skills: [
          'Three.js / WebGL',
          'Spatial-Hash Physics',
          'Procedural Generation',
          'Inverse Kinematics (2-Bone IK)',
          'Procedural WebAudio',
          'Canvas Visualization',
        ],
        provenBy: ['SYS-01', 'SYS-04', 'SYS-06'],
      },
    ],

    otherSkillGroups: [
      { id: 'all', label: 'All' },
      { id: 'ai', label: 'AI & ML' },
      { id: 'engineering', label: 'Engineering & Cloud' },
      { id: 'enterprise', label: 'Enterprise & Data' },
      { id: 'leadership', label: 'Strategy & Comms' },
    ],

    otherSkills: [
      {
        id: 'agentic-tools-model-fluency',
        group: 'ai',
        kicker: 'AI Tooling & Model Fluency',
        accent: 'ai',
        title: 'Codex, Antigravity & Claude Code — Model Selection Intuition',
        summary:
          'Hands-on experience working across Codex, Antigravity, and Claude Code, paired with practical judgment for what each model excels at—matching reasoning depth, coding accuracy, latency, and cost to the job at hand.',
        tags: [
          'Codex',
          'Antigravity',
          'Claude Code',
          'Model Strengths & Trade-offs',
          'Agentic Coding Workflows',
        ],
      },
      {
        id: 'enterprise-ai-llm-compute',
        group: 'ai',
        kicker: 'Generative AI & Compute',
        accent: 'ai',
        title: 'OpenAI Batch Loops, Enterprise AI & GPU Acceleration',
        summary:
          'Cost-efficient OpenAI / ChatGPT API batch processing loops for summarization, insight extraction, and mass text classification; scalable prompt design across 10,000+ data points; internal enterprise IBM WatsonX implementation; Hugging Face & Transformers; and deploying models under GPU (CUDA), Google Colab, and CPU-only constraints.',
        tags: [
          'OpenAI / ChatGPT API',
          'Cost-Efficient Batch Loops',
          'Summarization & Insight Extraction',
          'Mass Text Classification',
          'Prompt Engineering (10,000+ Data Points)',
          'IBM WatsonX',
          'Hugging Face & Transformers',
          'CNNs (70+ Classes)',
          'CUDA GPU Acceleration',
          'Google Colab',
          'CPU-Only / Resource-Constrained AI',
        ],
      },
      {
        id: 'python-ml-automation',
        group: 'engineering',
        kicker: 'Programming & ML Ecosystem',
        accent: 'data',
        title: 'Python Ecosystem, ML Libraries & Browser Automation',
        summary:
          'Modular Python scripting for automation, API integration, and database interfacing—paired with Flask, core numerical/data/ML stacks, OpenCV computer vision, multi-modal ML pipelines (text, numerical, image), and Selenium browser automation.',
        tags: [
          'Python (Scripting, APIs & DB)',
          'Flask',
          'NumPy',
          'Pandas',
          'scikit-learn (SKLearn)',
          'OpenCV (cv2)',
          'Selenium (Browser Automation)',
          'Text, Numerical & Image ML Pipelines',
        ],
      },
      {
        id: 'cloud-infra-systems',
        group: 'engineering',
        kicker: 'Cloud, DevOps & Systems',
        accent: 'data',
        title: 'Multi-Cloud (AWS, GCP, Azure), Infrastructure & Systems',
        summary:
          'Cross-cloud fluency across AWS (EC2, S3, IAM, Bedrock, SageMaker), GCP (API calls, auth, Custom Search API), and Microsoft Azure / Azure AI—backed by NGINX reverse proxying/load balancing, SSL/TLS security, Linux administration, shell scripting, and Git.',
        tags: [
          'AWS (EC2 · S3 · IAM)',
          'AWS Bedrock & SageMaker',
          'Google Cloud Platform (GCP & Auth)',
          'Google Custom Search API',
          'Microsoft Azure & Azure AI',
          'NGINX (Reverse Proxy & Load Balancing)',
          'SSL/TLS Encryption',
          'Linux & Linux CLI',
          'Bash',
          'PowerShell',
          'Git',
        ],
      },
      {
        id: 'databases-financial-analytics',
        group: 'enterprise',
        kicker: 'Databases & Analytics',
        accent: 'data',
        title: 'SQL, NoSQL & Financial Data Analytics',
        summary:
          'Relational and document data modeling across SQL/MySQL and MongoDB, applied to large-scale financial dataset analysis, Yahoo! Finance data ingestion, leveraged ETF risk analysis, and Microsoft Excel reporting workflows.',
        tags: [
          'SQL & MySQL',
          'MongoDB (NoSQL)',
          'Large-Scale Financial Analysis',
          'Yahoo! Finance Data Ingestion',
          'Leveraged ETF Risk Analysis',
          'Microsoft Excel',
        ],
      },
      {
        id: 'enterprise-bots-integrations',
        group: 'enterprise',
        kicker: 'Enterprise Integrations',
        accent: 'game',
        title: 'AI Slack Bots & Enterprise Workflow Integrations',
        summary:
          'Multi-functional AI Slack bots connecting multiple third-party APIs, automated AI workflows inside Salesforce CRM and Confluence, and collaborative delivery tracking across Jira.',
        tags: [
          'AI Slack Bots (Multi-API)',
          'Salesforce (CRM Integration)',
          'Confluence (AI Workflows)',
          'Jira',
        ],
      },
      {
        id: 'product-business-strategy',
        group: 'leadership',
        kicker: 'Product, Business & Strategy',
        accent: 'game',
        title: 'Product Strategy, AI ROI & Technology Leadership',
        summary:
          'Balancing technical ambition with business outcomes—evaluating AI ROI and cost-benefit trade-offs, assessing risk, prioritizing user-centric roadmaps in Agile teams, weighing rapid prototyping against scalability, and leading rollout of emerging technologies.',
        tags: [
          'Business Acumen & Decision-Making',
          'Cost-Benefit & AI ROI Evaluation',
          'Risk Assessment',
          'Agile Methodologies',
          'Product Mindset & Prioritization',
          'Roadmap Planning & Adoption Tracking',
          'Rapid Prototyping & Scalability',
          'Technology Leadership',
        ],
      },
      {
        id: 'multidisciplinary-communication',
        group: 'leadership',
        kicker: 'Communication & Customer Experience',
        accent: 'ai',
        title: 'Multidisciplinary Communication, Technical Writing & Client Experience',
        summary:
          'Translating complex technical and AI concepts into clear business value for clients, non-technical users, and cross-functional teams—through plain-English explanations, thorough implementation guides, stakeholder presentations, and relationship-first customer engagement.',
        tags: [
          'Multidisciplinary',
          'Plain-English AI Translation',
          'Technical-to-Everyday Clarity',
          'Technical Communication (Written & Verbal)',
          'Technical Documentation & Writing',
          'Cross-Functional Presentations',
          'Stakeholder Alignment',
          'Customer Engagement & Service',
        ],
      },
    ],

    languages: [
      { name: 'Spanish', level: 'Fluent', detail: 'Reading, speaking, and writing' },
      { name: 'French', level: 'Elementary', detail: 'Foundational reading and conversation' },
    ],

    additionalInterests: {
      kicker: 'Additional Stated Interests',
      title: 'Areas of Ongoing Exploration',
      summary:
        'Adjacent technical and business domains I actively follow and explore alongside my core AI engineering work.',
      tags: [
        'Cybersecurity',
        'Oracle Cloud Infrastructure (OCI)',
        'SaaS (Software as a Service)',
        'Statistical Analysis',
      ],
    },

    aiThoughts: {
      kicker: 'PERSPECTIVES · FIRST PERSON',
      headline: 'Thoughts on AI',
      intro:
        'These are my first-person perspectives on where AI is headed, why model quality just hit an inflection point, and what actually matters when building with it—written plainly for both engineers and non-technical teams.',
      pullQuote:
        'I have always viewed AI as a defining opportunity to advance your work—the real edge belongs to people who learn how to harness it and explain it clearly. I treated LLMs like the mobile phone from day one (look how far we’ve come from flip phones), and since September the leap in model quality has only just begun.',
      pulseMeta: [
        { label: 'Daily Habit', value: 'AI News & Releases' },
        { label: 'Currently Using', value: 'Neon & Astra' },
        { label: 'Excited For', value: 'Opus 5.6' },
        { label: 'Built For', value: 'Tech & Clear Comms' },
      ],
      topics: [
        {
          id: 'harness-ai',
          num: '01',
          kicker: 'Mindset & Daily Habit',
          shortTitle: 'Harnessing AI Clearly',
          title: 'Harnessing AI—and Explaining It So People Trust the Process',
          accent: 'ai',
          preview:
            'Why I treat AI as an opportunity to advance, follow AI news daily, and translate complex shifts into clear language people can trust.',
          tldr:
            'The real advantage belongs to people who learn how to harness AI early—and who can explain it plainly so non-engineers understand and trust the process.',
          paragraphs: [
            'I have always viewed AI as a clear turning point: either you learn how to harness it to advance your craft, or you risk falling behind. Waiting on the sidelines does not protect a career or a product—the real leverage comes from getting hands-on and putting these tools to work in real workflows.',
            'That starts with staying consistently plugged in. I follow AI news daily—keeping up with new model releases, developer tools, and shifts across the ecosystem—so I have a grounded sense of what is genuinely useful today versus passing hype.',
            'Just as important as building with AI is communicating it well. I take real pride in being comfortable and effective at explaining technical concepts to non-engineers—because when people can follow how a tool works, they actually trust the process. Too much AI conversation gets buried under buzzwords that feel like a dictionary of complexity to the everyday person, so stripping away unnecessary jargon is often what turns hesitation into confidence.',
          ],
          relatedProjectId: 'techpulse',
          relatedLabel: 'See TechPulse — my automated 12-hour tech & AI newsroom →',
          searchTags:
            'harness ai advance daily news communication trust process buzzwords non-engineers clarity',
        },
        {
          id: 'flip-phone-trajectory',
          num: '02',
          kicker: 'Trajectory & Terminology',
          shortTitle: 'From LLMs to “Actual AI”',
          title: 'From Flip Phones to “Actual AI”: Trajectory, Terminology & Shifting Sentiment',
          accent: 'game',
          preview:
            'Why I treated LLMs like the early mobile phone from day one—and why, over the past year, my own terminology shifted from calling them “LLMs” to feeling like actual AI.',
          tldr:
            'Early LLMs were like flip phones: limited at first, yet pointing toward a massive platform shift. For years I deliberately viewed them as “LLMs” rather than “AI”—but over the past year, the leap in reasoning and capability has made them start to feel like actual AI.',
          paragraphs: [
            'I have always seen the potential in LLMs since first being introduced to them. From the beginning, I treated this technology the same way people should have treated the phone—look how far we’ve come from flip phones.',
            'My own terminology reflects how much has changed. For a long time, I deliberately saw and referred to these systems as “LLMs” (Large Language Models) rather than “AI”—impressive text predictors with clear ceilings, not true intelligence. Over the past year, however, as reasoning, tool use, and end-to-end follow-through matured, working with them has genuinely started to feel like actual AI.',
            'When a new technology starts out clunky, it is easy for skeptics to focus only on what it cannot do yet. Watching the trajectory matters much more than judging an early snapshot—and public sentiment is finally starting to shift as people experience tools that solve hard problems reliably.',
          ],
          terminologyShift: [
            {
              status: 'How I Used to See Them',
              name: 'Strictly “LLMs”',
              note: 'For years I deliberately viewed and referred to them as Large Language Models—powerful text predictors with real limits, not true intelligence.',
            },
            {
              status: 'Over the Past Year',
              name: 'Feeling Like “Actual AI”',
              note: 'With stronger reasoning, tool use, and end-to-end problem solving over the past year, working with them is genuinely starting to feel like actual AI.',
            },
          ],
          searchTags: 'flip phones phone potential llms trajectory sentiment change skeptics terminology llm actual ai past year',
        },
        {
          id: 'model-takeoff',
          num: '03',
          kicker: 'The Current Inflection',
          shortTitle: 'The Takeoff Is Just Starting',
          title: 'The Takeoff Is Just Starting',
          accent: 'ai',
          preview:
            'Since September, model quality has surged—from past work with Opus 5.5 and DeepSeek-V4.1-Flash-1017 to using Neon and Astra today, with Opus 5.6 ahead.',
          tldr:
            'The takeoff is just starting. Since September we have seen a dramatic leap in model quality—and having used Opus 5.5 and DeepSeek-V4.1-Flash-1017 in the past, working daily with Neon and Astra now makes what is coming with Opus 5.6 genuinely exciting.',
          paragraphs: [
            'Even after years of steady progress, the takeoff is just starting. Since September, we have seen an extraordinary jump in model quality—not just smoother writing, but far stronger reasoning, cleaner tool use, and much better follow-through on complex work.',
            'The newest generation of models feels like a step change from where we were even a short time ago. I have used Opus 5.5 and DeepSeek-V4.1-Flash-1017 in the past, currently rely on Neon and Astra in my day-to-day workflow, and am genuinely excited to see what Opus 5.6 unlocks next.',
            'When capabilities accelerate this quickly in a matter of months, the question shifts from whether AI is capable enough to how thoughtfully we design workflows and products around it.',
          ],
          radarCards: [
            {
              status: 'Currently Using',
              name: 'Neon',
              note: 'Part of my active daily workflow for building and reasoning.',
            },
            {
              status: 'Currently Using',
              name: 'Astra',
              note: 'Another core model I rely on across everyday work.',
            },
            {
              status: 'Used Previously',
              name: 'Opus 5.5 & DeepSeek-V4.1-Flash-1017',
              note: 'Used in past work—gave me a firsthand benchmark for how fast frontier quality is climbing.',
            },
            {
              status: 'Excited For',
              name: 'Opus 5.6',
              note: 'Watching closely to see what the next frontier leap unlocks.',
            },
          ],
          searchTags: 'takeoff september explosion quality neon astra opus 5.5 deepseek deepseek-v4.1-flash-1017 opus 5.6 new models',
        },
        {
          id: 'model-economics',
          num: '04',
          kicker: 'Practical Strategy',
          shortTitle: 'Model Economics',
          title: 'Understanding Model Economics',
          accent: 'data',
          preview:
            'Comparing Flash-tier speed like Gemini Helium against frontier reasoning—and weighing LLM APIs versus hosting and tuning open-source models inside live workflows.',
          tldr:
            'Model economics applies both when building software and when running live AI workflows: pairing fast Flash-tier APIs like Gemini Helium with heavier models—and knowing when to call an API versus host or tune your own open-source model.',
          paragraphs: [
            'Understanding the economics between models matters in two places: not only when picking tools to build a project, but when choosing the models that actually run inside the workflow itself. Every live request trades off intelligence, speed, and cost, and choosing the wrong tier can make a product sluggish or expensive overnight.',
            'For high-volume, structured steps—such as summarizing articles, screening guardrails, routing intent, or powering responsive user interactions—fast Flash-class models like Gemini Helium stand out. They keep latency low and costs predictable, letting you reserve heavier frontier reasoning models for genuinely hard planning, synthesis, or ambiguous edge cases.',
            'Just as important is deciding whether to call a hosted LLM API or host an open-source model yourself. I have seen the balance here shift dramatically: small, fast models served through APIs have gained tremendous ground in price-to-performance efficiency, often outperforming the cost and maintenance overhead of managing your own inference infrastructure.',
            'Even with those gains, there is still a real time and place for hosting—and fine-tuning—your own models. When a workflow requires strict data privacy, offline or edge independence, tight domain specialization, or predictable economics at steady high volume, self-hosting and tuning an open-source model remains a strong strategic choice.',
          ],
          comparisonTiers: [
            {
              tier: 'Flash & Lightweight (e.g., Gemini Helium)',
              fit: 'Live workflow routing, summaries, guardrails & snappy high-volume tasks',
              edge: 'Fastest · Lowest API cost',
            },
            {
              tier: 'Hosted Open-Source & Tuned Models',
              fit: 'Privacy-sensitive apps, edge deployments & specialized fine-tuned domains',
              edge: 'Full control · Custom tuning',
            },
            {
              tier: 'Frontier Reasoning',
              fit: 'Hard architecture, multi-step planning & complex edge cases',
              edge: 'Maximum depth · Use selectively',
            },
          ],
          relatedProjectId: 'bonk-meadow',
          relatedLabel: 'Inspect Bonk Meadow — edge inference & event batching for quota efficiency →',
          searchTags:
            'economics cost speed latency routing lightweight flash gemini helium api self-hosting open source fine-tuning workflow pricing',
        },
        {
          id: 'frameworks-and-cloud',
          num: '05',
          kicker: 'Where Value Compounds',
          shortTitle: 'Frameworks, Cloud & Workflows',
          title: 'Beyond Direct Coding: Frameworks, Cloud Computing & Local AI Workflows',
          accent: 'data',
          preview:
            'As AI takes on more direct coding, durable leverage shifts to frameworks, cloud infrastructure, local AI workflows, reusable skills, and CLI tooling.',
          tldr:
            'Because AI is taking over more direct coding, developing surrounding engineering skills is essential—from cloud computing and application frameworks to local prompt workflows, AI skills, and agentic CLI tools.',
          paragraphs: [
            'Because AI is taking on a growing share of direct coding, it is more important than ever to develop skills beyond writing every line by hand. As base models keep advancing, the real leverage moves into how you architect systems, manage infrastructure, and design repeatable workflows around them.',
            'On the production side, that means frameworks and cloud computing. Frameworks—guardrails, structured schemas, retrieval memory (RAG), tool calling, and multi-agent orchestration—turn raw models into dependable software, while cloud and edge infrastructure keep those systems fast, scalable, and affordable.',
            'On the builder side, it means mastering local AI workflows too. Setting up structured prompt workflows, authoring reusable AI skills, and working smoothly with agentic environments and terminal tools—like Antigravity, Codex, and AI in CLIs—lets you steer complex engineering work with speed and consistency.',
          ],
          pillars: [
            {
              label: 'Application Frameworks',
              summary:
                'Guardrails, structured outputs, tool calling, RAG memory, and orchestration turn raw intelligence into dependable software.',
            },
            {
              label: 'Cloud Computing',
              summary:
                'Scalable compute, edge inference, and resilient deployment infrastructure make AI fast, affordable, and always available.',
            },
            {
              label: 'Local AI Workflows & CLIs',
              summary:
                'Prompt workflows, reusable AI skills, and hands-on fluency with Antigravity, Codex, and AI-powered CLIs.',
            },
          ],
          relatedProjectId: 'ai-dogs',
          relatedLabel: 'Inspect AI Dogs — 3-agent RAG + Dockerized cloud microservices →',
          searchTags:
            'frameworks cloud computing direct coding local ai workflows prompt workflows ai skills antigravity codex cli guardrails rag serverless',
        },
      ],
      evolutionTopic: {
        id: 'ai-evolution',
        num: '06',
        kicker: 'Foundations & History',
        shortTitle: 'The History of AI',
        title: 'Understanding the History & Evolution of AI',
        accent: 'game',
        preview:
          'Tracing the path from Transformers to Scaled & Multimodal LLMs, Chain-of-Thought reasoning, Agentic AI, and Multi-Agent Orchestration.',
        tldr:
          'Understanding the history of AI turns buzzwords into clear building blocks—showing both engineers and non-technical audiences why each new wave unlocked the next.',
        paragraphs: [
          'To build well with AI—or explain it clearly without hype—you need to understand the history of AI and how each breakthrough built directly on the one before it.',
          'Each step solved a specific bottleneck: first how models read context, then how scale unlocked broad capability, then how thinking step-by-step improved reasoning, and now how models use tools and coordinate as teams.',
        ],
        searchTags:
          'history evolution transformers scaled multimodal llms chain of thought reasoning agentic multi-agent orchestration',
        stages: [
          {
            id: 'transformers',
            step: '01 / FOUNDATION',
            title: 'Transformers',
            shortSub: 'Attention & Parallel Context',
            plainEnglish:
              'Before Transformers, AI read sentences one word at a time and quickly forgot the beginning. Attention let models look at an entire passage at once and see how every word connects.',
            technical:
              'Self-attention replaced sequential RNN/LSTM bottlenecks with parallelized token interactions across context windows, enabling efficient pretraining at scale.',
            takeaway:
              'This is the architectural root of modern AI—everything after it sits on top of the Transformer.',
          },
          {
            id: 'scaled-multimodal',
            step: '02 / SCALE',
            title: 'Scaled & Multimodal LLMs',
            shortSub: 'Scale, Text, Vision & Audio',
            plainEnglish:
              'Making these models much larger—and training them on text, images, and audio together—turned narrow predictors into flexible assistants that can read, see, write, and code.',
            technical:
              'Scaling laws over parameters, compute, and datasets—paired with unified multimodal tokenization and alignment—produced general-purpose foundation models.',
            takeaway:
              'This is the era that felt like moving past the flip phone: suddenly one model could handle dozens of everyday jobs.',
          },
          {
            id: 'chain-of-thought',
            step: '03 / REASONING',
            title: 'Chain-of-Thought (Reasoning)',
            shortSub: 'Step-by-Step Thinking',
            plainEnglish:
              'Instead of blurting out the first guess, models learned to pause, break hard questions into steps, check their own logic, and work toward stronger answers.',
            technical:
              'Test-time compute and intermediate reasoning traces allow models to decompose multi-step math, code, and planning problems before emitting a final response.',
            takeaway:
              'For me, this is where reliability jumped—giving a model space to think made complex technical work dramatically better.',
          },
          {
            id: 'agentic-ai',
            step: '04 / ACTION',
            title: 'Agentic AI',
            shortSub: 'Tools, Memory & Autonomy',
            plainEnglish:
              'An agent does more than chat—it can search files, run code, check results, use APIs, and keep working through a task until the goal is actually finished.',
            technical:
              'Closed-loop tool calling, structured outputs, episodic/vector memory (RAG), and error recovery turn static text generation into goal-directed execution.',
            takeaway:
              'This is where frameworks and cloud infrastructure become essential, because an agent interacting with live systems needs guardrails and solid engineering.',
          },
          {
            id: 'multi-agent',
            step: '05 / SYSTEMS',
            title: 'Multi-Agent Orchestration',
            shortSub: 'Coordinated Specialist Teams',
            plainEnglish:
              'Instead of asking one generalist to do everything at once, you coordinate specialized agents—one to check safety, one to research, one to build, and one to verify.',
            technical:
              'Task routing, isolated persona/context boundaries, shared state, and model-tier economics let specialized agents run in parallel or sequence reliably.',
            takeaway:
              'This is where software architecture meets AI—combining model economics, frameworks, and cloud compute into complete systems.',
          },
        ],
      },
    },
  };

  window.Portfolio.DATA = DATA;
})();
