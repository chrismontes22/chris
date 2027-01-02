(() => {
  'use strict';

  window.Portfolio = window.Portfolio || {};

  const DATA = {
    profile: {
      name: 'Christopher Montes',
      role: 'Applied AI · Workflow Automation · Data Systems',
      slogan: 'Intelligence, engineered to ship.',
      email: 'chrismontes22@outlook.com',
      github: 'https://github.com/chrismontes22',
      linkedin: 'https://www.linkedin.com/in/christopher-montevilla/',
    },

    pages: [
      { id: 'home', label: 'Overview', url: './index.html' },
      { id: 'thoughts', label: 'Thoughts on AI', url: './ai-thoughts.html' },
      { id: 'skills', label: 'Skills', url: './skills.html' },
    ],

    marqueeTerms: [
      'Plain-English AI Communication',
      'Practical AI Workflows',
      'Data Quality & Bias Auditing',
      'Model Economics & Trade-Offs',
      'AI Safety & Guardrails',
      'Open-Data ETL & Storytelling',
      'Decision-Support Design',
      'Financial & SQL Risk Modeling',
      'Stakeholder Clarity & ROI',
      'IBM watsonx & Slack Automation',
      'Statistical Evaluation',
      'Self-Healing CI/CD Workflows',
    ],

    categories: [
      {
        id: 'ai',
        kicker: 'Applied AI',
        shortLabel: 'Applied AI & Guardrails',
        title: 'Applied AI Systems & Automated Workflows',
        description:
          'Audited computer vision + RAG, a self-healing automated AI newsroom, and edge multi-agent LLM orchestration with strict guardrails.',
      },
      {
        id: 'data',
        kicker: 'Data & Analytics',
        shortLabel: 'Data & ETL',
        title: 'Open-Data ETL & Decision Tools',
        description:
          'Large public and community datasets cleaned, audited, and turned into fast decision-support tools and mobile references.',
      },
      {
        id: 'gamedev',
        kicker: 'Interactive 3D',
        shortLabel: 'Interactive 3D',
        title: 'Interactive 3D Browser Engine',
        description:
          'A full 3D third-person climbing shooter built from scratch for desktop browsers with custom physics, enemy pacing, and live-synthesized music.',
      },
    ],

    projects: [
      {
        id: 'ai-dogs',
        code: 'SYS-01',
        tier: 'featured',
        category: 'ai',
        badge: 'Data-Centric ML · Vision + RAG',
        title: 'AI Dogs — Sniff & Tell',
        shortTitle: 'AI Dogs',
        plainShortDesc: 'Use AI to identify a dog breed and answer questions about the breed—built on 10,608 images and multiple AI agents',
        pageUrl: './ai-dogs.html',
        subtitle: '10,608-Image Leakage Audit · DINOv2 + EfficientNet-B0 · Calibration & 3-Agent RAG',
        liveUrl: 'https://aidogs.pages.dev/',
        liveHost: 'aidogs.pages.dev',
        repoUrl: 'https://github.com/chrismontes22/static_dog_breed_id',
        extraLinks: [
          {
            label: '5 Visual Infographics (PDF) ↗',
            url: 'https://github.com/chrismontes22/static_dog_breed_id/blob/main/training/docs/dog-breed-five-infographics.pdf',
          },
          {
            label: 'Full Evaluation Report ↗',
            url: 'https://github.com/chrismontes22/static_dog_breed_id/blob/main/training/docs/before-and-after.md',
          },
        ],
        media: {
          type: 'gallery-and-video',
          imageFit: 'contain',
          images: [
            {
              src: './assets/previews/aidogs-scorecard.png',
              label: 'Model Scorecard · 96.2% First-Choice Accuracy (1,075 Photos)',
              shortLabel: 'Scorecard',
            },
            {
              src: './assets/previews/aidogs-label-audit.png',
              label: 'Data Audit · Catching Identical Photos With Conflicting Labels',
              shortLabel: 'Label Audit',
            },
            {
              src: './assets/previews/aidogs-calibration.png',
              label: 'Confidence Check · Making Predicted Percentages Match Reality',
              shortLabel: 'Confidence',
            },
            {
              src: './assets/previews/aidogs-review.png',
              label: 'Safety Net · Flagging Uncertain Photos Catches 70.7% of Mistakes',
              shortLabel: 'Safety Net',
            },
          ],
          video: {
            id: 'aidogs',
            label: 'Live App Walkthrough · Breed ID & RAG Q&A',
            videoSrc: './assets/media/aidogs.mp4',
            posterSrc: './assets/media/aidogs-poster.jpg',
          },
        },
        dataBenchmark: {
          pipeline: [
            '10,608 Source Photos',
            'SHA-256 + DINOv2 / SIFT Audit (1,268 Excluded)',
            '3,200d Frozen Features & 3-Seed Probe',
            'Bootstrap CIs + Temp Scaling (ECE 0.84%)',
            '5-Fold OOF Review & Live V2 + RAG',
          ],
          kicker: 'Paired Benchmark · Same 1,075 Test Photos',
          columns: ['Model', 'Correct / Err', 'Top-1', 'Top-3', 'Macro F1', 'ECE ↓'],
          rows: [
            { cells: ['Archived ResNet (ONNX)', '993 / 82 err', '92.37%', '98.51%', '92.33%', '10.40%'] },
            { cells: ['V1 · Single Head (Exact Dedupe)', '1,032 / 43 err', '96.00%', '99.26%', '96.00%', '1.22%'] },
            { cells: ['V2 · 3-Seed Avg (Visual + Label Audit)', '1,034 / 41 err', '96.19%', '99.16%', '96.20%', '0.84%'], highlight: true },
          ],
          footnote:
            'ResNet → V2 halved errors (82 → 41; +3.81 pp, 2,000-resample paired bootstrap 95% CI +2.42 to +5.12 pp, exact McNemar p = 9.62e-08). On the 843 zero-overlap photos, V2 gained +4.03 pp (+2.49 to +5.46 pp). Smaller sub-changes like 3-seed averaging (+0.28 pp, CI −0.09 to +0.65 pp) are reported as uncertain.',
        },
        plainEnglish:
          'Use AI to identify a dog breed from a photo and answer everyday questions about the breed. Built on 10,608 dog images—audited to remove hidden duplicates and conflicting labels and cut errors in half—and powered by multiple AI agents working together to reach reliable answers on care, training, and temperament.',
        plainWorkflow: {
          overview:
            'Before the app ever guesses a breed, a four-step workflow cleans the photo library, checks accuracy honestly, tunes confidence scores, and answers everyday pet questions.',
          steps: [
            {
              title: 'Clean the photo library first',
              detail:
                'All 10,608 source photos were checked for exact copies, near-duplicates, and conflicting labels—setting aside 1,268 problem photos so accuracy testing stays fair.',
            },
            {
              title: 'Combine visual checks to cut errors in half',
              detail:
                'Instead of relying on a single visual model, the system blends signals across multiple models—cutting first-choice mistakes in half (from 82 errors down to 41).',
            },
            {
              title: 'Make confidence scores honest',
              detail:
                'Confidence percentages are tuned to match reality (a 90%+ match is right nearly 99% of the time), uncertain guesses are flagged for review, and suspect labels are set aside for a human check.',
            },
            {
              title: 'Identify breeds & answer questions live',
              detail:
                'Upload or snap a photo to see the top 3 breed matches in seconds, then ask everyday questions about care, temperament, or diet backed by a curated library and live web search.',
            },
          ],
        },
        originNote:
          'Data & engineering evolution: AI Dogs started as an early PyTorch EfficientNet-B0/ResNet project trained on limited compute (plus an Unsloth LoRA experiment), then grew into a reproducible data-centric ML workflow—auditing 10,608 source images for cross-split leakage (19.91% original test overlap) and label conflicts, caching frozen DINOv2 + EfficientNet-B0 features to train 92.8% fewer parameters in seconds, and publishing paired bootstrap tests, calibration curves, and reproducible CSV/NPZ measurements.',
        summary:
          'End-to-end data-centric ML workflow and live application across 73 dog breeds. Audits 10,608 source images with SHA-256 digests, thumbnail correlation, DINOv2 neighbor graphs, and SIFT affine alignment to exclude 1,268 duplicates and mixed-label conflicts (9,340 leak-free photos, 0 cross-split overlap), averages a 3-seed linear probe over cached 3,200-dim DINOv2 + EfficientNet-B0 features (96.19% top-1, 96.20% macro F1, 0.84% ECE on 1,075 shared test photos—halving archived ResNet errors from 82 to 41), audits 7,249 training images via 5-fold OOF review, and serves live V2 predictions alongside a 3-agent ChromaDB (15,000 vectors) + Gemini + Tavily RAG backend.',
        userExperience: [
          'Upload a photo or snap one with your phone or webcam to see the top 3 most likely breeds across 73 dog breeds in seconds.',
          'Ask follow-up questions about care, temperament, exercise, and diet—answered from a curated breed knowledge library with live web search backup.',
          'Browse the companion visual infographics and full before-and-after data report showing how cleaning the photos cut errors in half.',
        ],
        keyChallenge:
          'Uncovering 19.91% (218 / 1,095) visual train-to-test leakage, 20 mixed-label duplicate groups, and poorly calibrated probabilities (10.40% ECE on the archived ResNet). Solved with a graph-clustered SHA-256 + DINOv2 + SIFT affine deduplication pipeline (1,268 files excluded), cached frozen feature probing (92.8% fewer trainable parameters), paired bootstrap + exact McNemar evaluation on 1,075 shared photos (and the 843 zero-overlap subset), validation temperature scaling (ECE 5.03% → 0.84%), and 5-fold OOF label auditing that flags suspect samples for human review without mutating ground-truth folders.',
        decisions: [
          'Audited 10,608 source photos before trusting headline accuracy, uncovering 19.91% cross-split leakage and 20 mixed-label duplicate groups (1,268 files excluded).',
          'Replaced expensive full fine-tuning with cached 3,200-dim frozen DINOv2 + EfficientNet-B0 features (92.8% fewer trainable parameters; 17.8s CPU refit).',
          'Reported uncertain sub-gains honestly (3-seed averaging 95% CI crosses zero) and applied validation temperature scaling (ECE 5.03% → 0.84%) so a 90% review cutoff catches 70.7% of mistakes.',
        ],
        metrics: [
          { value: '10,608 → 9,340', label: 'Audited & Leak-Free' },
          { value: '96.19% (82→41)', label: 'Top-1 · Errors Halved' },
          { value: '0.84% ECE', label: 'Calibrated (from 5.03%)' },
          { value: '70.7% Caught', label: 'Errors at 90% Cutoff' },
        ],
        highlights: [
          'Leakage & Visual Duplicate Graph Audit (10,608 → 9,340 Photos): Verified SHA-256 manifests and image metadata across all 10,608 files, uncovering 19.91% original test-to-train overlap; excluded 136 exact copies, 1,082 DINOv2/SIFT affine visual matches, and 50 conflicting-label files across 20 mixed-label groups for 0 cross-split overlap.',
          'Frozen Feature Caching & 3-Seed Linear Probing: Cached 3,200-dim centered, L2-normalized features (1,920 DINOv2 ViT-S/14 + 1,280 EfficientNet-B0), cutting trainable parameters 92.8% (3.25M → 233.7k) so refitting 3 seeds takes 17.8s on CPU and merges into one 0.91 MiB checkpoint.',
          'Paired Statistical Testing & Honest Uncertainty Reporting: Replayed archived ResNet vs. V2 on the exact same 1,075 photos (82 → 41 errors, +3.81 pp, 2,000-resample bootstrap 95% CI +2.42 to +5.12 pp, exact McNemar p = 9.62e-08; +4.03 pp on the 843 zero-overlap subset) while transparently noting uncertain sub-gains like 3-seed averaging (+0.28 pp, CI −0.09 to +0.65 pp).',
          'Temperature Calibration & Decision-Threshold QA: Validation temperature scaling (T = 0.6828) cut test ECE from 5.03% to 0.84% (vs. 10.40% archived ResNet) and log loss to 0.1445; a simulated 90% cutoff flags 106 photos to catch 29 of 41 errors (70.7%) while reaching 98.76% accuracy on the remaining 969.',
          '5-Fold OOF Label Auditing & Live V2 + 3-Agent RAG Stack: Stratified 5-fold out-of-fold review across 7,249 training images surfaced 434 disagreements (5.99%) and an 84-photo review worksheet (Lhasa Apso ↔ Shih Tzu, Cockapoo ↔ Labradoodle), published with full CSV/NPZ artifacts alongside the live V2 PyTorch + 3-agent ChromaDB (15k vectors) + Gemini/Tavily RAG services (archived ONNX model kept for reference).',
        ],
        architectureNodes: [
          {
            step: '01 / DATA AUDIT',
            title: 'Dedupe & Leakage Check',
            tech: 'SHA-256 · DINOv2 · SIFT',
            detail: 'Audits 10,608 photos for exact byte copies (136), DINOv2/SIFT affine visual matches (1,082), and 20 conflicting-label groups (50), eliminating 19.91% cross-split leakage to retain 9,340 clean images.',
          },
          {
            step: '02 / FEATURES',
            title: 'Cached Dual Encoders',
            tech: 'DINOv2 + EfficientNet-B0',
            detail: 'Caches 3,200-dim centered, L2-normalized features on CPU and averages 3-seed linear heads (233.7k params, 92.8% fewer than fine-tuning; 17.8s CPU refit) into one 0.91 MiB checkpoint.',
          },
          {
            step: '03 / EVAL & QA',
            title: 'Stats, Calibration & OOF',
            tech: 'Bootstrap · McNemar · ECE',
            detail: 'Runs paired bootstrap CIs & exact McNemar tests on 1,075 shared photos (82→41 errors), fits temperature scaling (ECE 5.03%→0.84%), models 90% review thresholds, and runs 5-fold OOF label auditing (434 flagged).',
          },
          {
            step: '04 / SERVE + RAG',
            title: 'Live V2 & 3-Agent RAG',
            tech: 'FastAPI · ChromaDB · Gemini',
            detail: 'Serves live V2 PyTorch breed inference on Hugging Face Spaces (archived ONNX model kept for reference) paired with a 3-agent Guard → ChromaDB (15k vectors) → Tavily RAG Q&A API.',
          },
        ],
        skillGroups: [
          {
            group: 'Data Auditing & Statistical Evaluation',
            items: ['Data Quality Audits (pandas / NumPy)', 'SIFT & Visual Deduplication', 'Paired Bootstrap & McNemar Tests', 'Model Evaluation & Calibration', '5-Fold OOF Label Auditing', 'Threshold & Error Analysis'],
          },
          {
            group: 'Vision ML & Feature Engineering',
            items: ['PyTorch & Transfer Learning', 'DINOv2 & EfficientNet-B0', 'Frozen Feature Caching', 'Temperature Scaling (ECE)', 'ONNX Runtime', 'PEFT / LoRA (Unsloth)', 'Optuna & Weights & Biases'],
          },
          {
            group: 'RAG & Production Serving',
            items: ['RAG', 'Multi-Agent Orchestration', 'Vector Databases (ChromaDB)', 'Matryoshka Embeddings', 'Microservices (FastAPI)', 'Pydantic & Async APIs', 'Multi-Provider Fallbacks', 'Docker', 'Cloudflare Pages'],
          },
        ],
        skills: [
          'RAG',
          'Vector Databases (ChromaDB)',
          'Matryoshka Embeddings',
          'Multi-Agent Orchestration',
          'ONNX Runtime',
          'PyTorch & Transfer Learning',
          'Model Evaluation & Calibration',
          'Data Quality Audits',
          'Visual Deduplication & Leakage Audits',
          'Statistical Hypothesis Testing',
          '5-Fold OOF Label Auditing',
          'PEFT / LoRA (Unsloth)',
          'Optuna & Weights & Biases',
          'Microservices (FastAPI)',
          'Pydantic & Async APIs',
          'Docker',
        ],
      },

      {
        id: 'nomad-atlas',
        code: 'SYS-02',
        tier: 'featured',
        category: 'data',
        badge: 'Global Open-Data Distribution',
        title: 'NomadAtlas',
        shortTitle: 'NomadAtlas',
        plainShortDesc: 'Compare 184 cities across 199 passports using 12 free public databases for budget, weather, visas & time zones',
        pageUrl: './nomad-atlas.html',
        inlinePipeline: ['12 Open Datasets', 'process.mjs ETL', 'Isomorphic Calc + esbuild', '~610 Edge Pages'],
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
          'Combines 12 free, open public databases so remote workers can compare 184 cities across 199 countries by monthly budget, weather, internet speed, time-zone overlap, and passport visa rules—with 8 instant calculators and zero server wait times.',
        plainWorkflow: {
          overview:
            'Rather than making you wait on slow live servers, NomadAtlas blends 12 trusted public datasets ahead of time so every city comparison and travel calculator responds instantly.',
          steps: [
            {
              title: 'Gather 12 trusted public datasets',
              detail:
                'The workflow collects open data on living costs, weather patterns, internet speeds, currency exchange rates, flight emissions, time zones, and passport visa rules.',
            },
            {
              title: 'Clean, align & credit every source',
              detail:
                'Mismatched city names, units, and climate details are standardized across 184 cities and 199 passports, with transparent attribution for every indicator.',
            },
            {
              title: 'Use one consistent set of rules everywhere',
              detail:
                'Over 600 city and calculator pages use the exact same math that powers the live sliders, so numbers always stay consistent across the whole site.',
            },
            {
              title: 'Check quality & publish globally',
              detail:
                'Automated checks verify every link and page before release so you can compare budgets, weather, visas, and workday overlap instantly in your browser.',
            },
          ],
        },
        summary:
          'Fuses 12 commercial-safe open datasets (World Bank, NASA POWER, GeoNames, M-Lab, ECB FX, Natural Earth) via a custom Node.js ETL and zero-framework Static Site Generator (~610 pages), sharing identical calculation modules between build time and the browser.',
        userExperience: [
          'Spin and inspect a live day-and-night world globe showing real-time daylight across 184 cities.',
          'Filter and compare cities instantly by budget, climate, internet speed, time-zone overlap, and flight emissions with zero loading delays.',
          'Use 8 interactive tools—including the Schengen 90/180 rolling-window calculator, dual-passport visa logic, and daylight-saving team-overlap planner—right in the browser.',
        ],
        keyChallenge:
          'Unifying 12 mismatched open-data sources while keeping ~610 pre-rendered pages consistent with live client-side calculators. Solved with a single Node.js ETL pipeline (process.mjs), shared isomorphic modules in src/shared/ used identically by both the SSG build and browser runtime, and automated link/canonical/JSON-LD QA checks.',
        decisions: [
          'Pre-computed 12 mismatched open datasets at build time (Node ETL + esbuild SSG) instead of maintaining a live database backend, keeping ~610 pages instant with zero server cost.',
          'Shared identical calculation modules (src/shared/) between static page generation and browser runtime so Schengen 90/180, DST overlap, and weighted scores never drift.',
          'Added automated build-time link, canonical URL, and JSON-LD validation so broken routes fail before deployment.',
        ],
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
            items: ['ETL Pipelines', 'Data Distribution', 'Multi-Source Data Fusion', 'Geospatial Rasterization', 'Data Provenance', 'Decision Support Modeling'],
          },
          {
            group: 'Architecture & Tooling',
            items: ['Static Site Generation (SSG)', 'Isomorphic Architecture', 'esbuild', 'Automated QA & Testing', 'Technical SEO', 'IANA Time Zones & Interval Logic'],
          },
          {
            group: 'Edge & Visualization',
            items: ['Edge Computing (Cloudflare Workers)', 'Canvas Visualization', 'CSP & HSTS Hardening'],
          },
        ],
        skills: [
          'ETL Pipelines',
          'Data Distribution',
          'Data Provenance',
          'Decision Support Modeling',
          'Static Site Generation (SSG)',
          'Isomorphic Architecture',
          'Technical SEO',
          'Automated QA & Testing',
          'Edge Computing (Cloudflare Workers)',
          'Canvas Visualization',
        ],
      },

      {
        id: 'techpulse',
        code: 'SYS-03',
        tier: 'featured',
        category: 'ai',
        badge: 'Autonomous Gemini Pipeline',
        title: 'TechPulse',
        shortTitle: 'TechPulse',
        plainShortDesc: 'A tech news website that runs and updates itself automatically using AI to create daily summaries',
        pageUrl: './techpulse.html',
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
              label: 'AI Briefing · Plain-English Summary & Key Points',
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
          'A tech news website that runs and updates itself automatically using AI—gathering fresh stories across 20 topics, removing duplicates, creating daily plain-English summaries, and publishing new updates on its own every 12 hours.',
        plainWorkflow: {
          overview:
            'I do not touch or manually publish anything on this site. Every 12 hours, a four-step workflow runs entirely by itself—gathering tech news, using AI to organize it, using AI again to summarize it, and publishing updates automatically.',
          steps: [
            {
              title: 'Gather tech news & filter repeats on its own',
              detail:
                'Twice a day with zero manual input, the site scans 20 AI, market, hardware, and cybersecurity topics, caps each publisher at one story per batch for variety, reads the full article text, and automatically skips duplicates.',
            },
            {
              title: 'Use AI to organize & sort every story',
              detail:
                'A first AI step reviews each gathered article, drops off-topic noise automatically, and organizes relevant stories into four clean sections: AI, markets, hardware, and cybersecurity.',
            },
            {
              title: 'Use AI again to write plain-English summaries',
              detail:
                'A second AI step reads each article and turns dense tech reporting into a short, jargon-free briefing with clear key points—so anyone can stay current in seconds.',
            },
            {
              title: 'Publish & recover with zero manual touch',
              detail:
                'Updated pages go live automatically without me lifting a finger—and if a news source or connection ever hiccups, a backup check automatically retries two hours later.',
            },
          ],
        },
        summary:
          'Two-stage Google Gemini pipeline (temperature=0) running via GitHub Actions. Fetches 20 NewsAPI topics, scrapes full bodies via Trafilatura, generates deterministic summaries and 4-category routing across 7,486 stories, and uses a retry-watcher workflow for delayed self-healing.',
        userExperience: [
          'Read thousands of tech stories gathered, organized by AI, and summarized again by AI into crisp, jargon-free briefings—maintained completely hands-free with no manual editing.',
          'Filter effortlessly across 4 clean sections (AI, markets, hardware, and cybersecurity) with balanced publisher variety, automatic duplicate removal, and light or dark reading modes.',
          'Fresh updates arrive every 12 hours on their own as fast-loading pages—backed by automatic error recovery if an external news source ever hiccups.',
        ],
        keyChallenge:
          'Keeping an unattended LLM newsroom reliable against API rate limits, flaky scrapes, and transient workflow failures. Solved with temperature=0 deterministic routing, 6-attempt exponential backoff with 5s RPM throttling, resumable state checkpoints, and a retry.flag + retry-watcher.yml workflow that automatically reschedules failed runs ~2 hours later.',
        decisions: [
          'Locked Gemini summarization and 4-vertical routing to temperature=0 and split them into two deterministic stages to eliminate category drift.',
          'Capped publisher diversity at 1 story per outlet per batch alongside URL + normalized-title deduplication to prevent repetitive feeds.',
          'Built a retry.flag + delayed retry-watcher.yml workflow (~2h reschedule) plus 6x exponential backoff after transient API/scrape errors broke single-shot scheduled runs.',
        ],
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
            items: ['ETL Pipelines', 'Python', 'Web Scraping', 'Fault-Tolerant Retries', 'Data Cleaning & Validation'],
          },
          {
            group: 'DevOps & Delivery',
            items: ['Self-Healing CI/CD', 'GitHub Actions', 'Cloudflare Pages', 'Static JSON Publishing', 'Technical SEO'],
          },
        ],
        skills: [
          'Google Gemini',
          'Deterministic LLM Routing',
          'ETL Pipelines',
          'Data Cleaning & Validation',
          'Self-Healing CI/CD',
          'Web Scraping',
          'Technical SEO',
          'Cloudflare Pages',
        ],
      },

      {
        id: 'bonk-meadow',
        code: 'SYS-04',
        tier: 'featured',
        category: 'ai',
        badge: 'Edge LLM Guardrails & Streaming',
        title: 'Bonk Meadow — Edge Multi-Agent LLM System',
        shortTitle: 'Bonk Meadow (Edge LLM)',
        plainShortDesc: 'Cozy 3D village with live unscripted AI conversations, safety checks & character memory',
        pageUrl: './bonk-meadow.html',
        subtitle: 'Cloudflare Workers AI · Gemma 4 26B · Three.js',
        liveUrl: 'https://aigame.montevilla.workers.dev/',
        liveHost: 'aigame.montevilla.workers.dev',
        repoUrl: 'https://github.com/chrismontes22/aigame',
        media: {
          type: 'multi-video',
          clips: [
            {
              id: 'aigame-clip-1',
              label: 'Clip 01 · Live 3D World & AI Conversations',
              videoSrc: './assets/media/aigame1.mp4',
              posterSrc: './assets/media/aigame1-poster.jpg',
            },
            {
              id: 'aigame-clip-2',
              label: 'Clip 02 · Unscripted AI Conversations & Character Memory',
              videoSrc: './assets/media/aigame2.mp4',
              posterSrc: './assets/media/aigame2-poster.jpg',
            },
          ],
        },
        plainEnglish:
          'A cozy 3D village where you hold live, unscripted conversations with three distinct AI characters instead of clicking through pre-written dialogue menus. Each villager notices how you treat them, remembers past interactions, chats with the other characters about your reputation, and shapes a custom ending—while built-in safety checks keep every reply on-topic and in character.',
        plainWorkflow: {
          overview:
            'Every time you talk to a character, give a gift, or play a prank, a four-step workflow keeps each villager believable, safe, and quick to reply.',
          steps: [
            {
              title: 'Check who is nearby to respond',
              detail:
                'Only villagers close enough to hear you or witness your action join in, and rapid inputs are grouped together so replies stay fast and affordable.',
            },
            {
              title: 'Keep every character safe & distinct',
              detail:
                'Built-in safety checks filter out inappropriate input or attempts to break character, while each villager only sees their own personality and memories.',
            },
            {
              title: 'Generate live replies, reactions & memories',
              detail:
                'Nearby characters take turns answering in real time—deciding what to say, which expression and animation to play, how their opinion shifts, and what to remember.',
            },
            {
              title: 'Bring the village to life right away',
              detail:
                'Each character’s reply appears on screen as soon as it is ready, idle villagers spark their own conversations about you, and the music adapts to the village’s mood.',
            },
          ],
        },
        summary:
          'Powered by multi-agent LLM orchestration on Cloudflare Workers AI. Each villager runs inside an isolated persona prompt returning strict JSON schemas for spoken lines, facial emotions, 3D animations, clamped relationship points, and persistent memories—protected by 6 layers of prompt-injection guardrails.',
        userExperience: [
          'Type freely to hold live, unscripted conversations with three distinct 3D villagers—no pre-written dialogue menus—as each responds with matching expressions, animations, and speech bubbles.',
          'Gifts, pranks, minigames, and conversations are noticed by nearby characters, who remember how you treated them and gossip with each other later.',
          'Background music shifts smoothly based on how well the village likes you, leading to a custom ending shaped by your choices.',
        ],
        keyChallenge:
          'Preventing cross-character voice bleed, prompt injection, and runaway serverless inference costs. Solved by isolating each villager’s system prompt, enforcing strict JSON schema bounds in normalizeReact() with optional Llama Guard 3 8B moderation, and batching client events (200ms/900ms) with spatial witness filtering.',
        decisions: [
          'Isolated per-character system prompts and wrapped user text in <<< >>> delimiters with server-side normalizeReact() schema clamping to block prompt injection and cross-character voice bleed.',
          'Batched rapid client events (200ms/900ms) and gated responders by 11m–22m spatial witness radii to prevent runaway Cloudflare Workers AI token spend.',
          'Built test-prompts.mjs scenario suites and scoring rubrics to benchmark jailbreak defenses and dialogue reliability across candidate models instead of eyeballing outputs.',
        ],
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
          'Prompt Evaluation & Model Comparison: Scenario test suite (test-prompts.mjs) and calibrated scoring rubrics benchmark jailbreak defenses, dialogue quality, and judge behavior across candidate models.',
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
            items: ['Multi-Agent Orchestration', 'Context Engineering', 'Gemma 4 26B', 'Llama 3.1 8B', 'Structured Outputs (JSON Schema)', 'Prompt Evaluation'],
          },
          {
            group: 'Safety & Serverless Edge AI',
            items: ['LLM Guardrails', 'Prompt Injection Defense', 'Llama Guard 3', 'Serverless Edge AI', 'Streaming Inference (NDJSON)', 'Wrangler'],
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
          'Prompt Evaluation',
          'Structured Outputs (JSON Schema)',
          'Streaming Inference (NDJSON)',
          'Serverless Edge AI',
          'Edge Computing (Cloudflare Workers)',
          'Automated QA & Testing',
          'Three.js / WebGL',
        ],
      },

      {
        id: 'etf-analysis',
        code: 'SYS-05',
        tier: 'analytics',
        category: 'data',
        badge: 'SQL · Financial Risk Analysis',
        title: 'Leveraged ETF Risk Analysis (SQL)',
        shortTitle: 'ETF Risk Analysis (SQL)',
        plainShortDesc:
          'SQL analysis of 113+ combined stock-years (28,618 trading days) across Apple, Microsoft, Meta & Google to test 2x ETF wipeout risk',
        pageUrl: './etf-analysis.html',
        inlinePipeline: ['113+ Combined Stock-Years', 'Adjust for Stock Splits', 'Measure Daily Intraday Drops', 'Flag -50% Wipeout Risk'],
        subtitle: 'PostgreSQL (SQL) · Historical Market Data · Tail-Risk Screening',
        liveUrl: null,
        liveHost: 'SQL Analysis · 28,618 Trading Days',
        repoUrl: 'https://github.com/chrismontes22/ETF_Analysis',
        media: {
          type: 'sql-showcase',
        },
        sqlShowcase: {
          totalDays: 28618,
          wipeoutDays: 1,
          premise: {
            headline: 'What happens if a stock drops 50% in one day while you hold a 2x leveraged ETF?',
            body: 'A 2x daily-reset ETF doubles a stock’s daily move. If the stock drops -50% at any moment during the day, the ETF loses 100% and hits $0 forever—even if the stock rebounds later. Using SQL, I tested 28,618 trading days across Apple, Microsoft, Meta, and Google to see if that ever happened.',
            verdict: 'Verdict: Across 113+ combined stock-years (28,618 trading days, 1980–2024), it happened only once—Apple during the Sep 2000 dot-com crash (-52.57%).',
          },
          thresholdStories: {
            '-50': {
              title: '1 of 4 stocks crossed -50% (Total Wipeout)',
              detail:
                'Only Apple on Sep 29, 2000 (-52.57%) would have sent a $1,000 2x ETF to $0 permanently. Microsoft, Meta, and Google never came close.',
            },
            '-30': {
              title: '2 of 4 stocks crossed -30% (Severe Crash)',
              detail:
                'Apple and Microsoft (Black Monday, 1987) both crossed -30%. On a -30% day, a $1,000 2x ETF drops to ~$400—painful, but it survives to recover.',
            },
            '-25': {
              title: '3 of 4 stocks crossed -25% (Major Shock)',
              detail:
                'Apple, Microsoft, and Meta (Feb 2022 earnings selloff) all crossed -25%. A -25% stock drop cuts a $1,000 2x ETF roughly in half (~$500) in one session.',
            },
            '-10': {
              title: 'All 4 stocks had at least one -10% intraday drop',
              detail:
                'Even Google—the calmest of the four at -13.29%—briefly knocked a $1,000 2x ETF down to ~$734 in a single trading day.',
            },
          },
          splitDemo: {
            setup:
              'Suppose you own 1 share at $200 on Day 1. Overnight, a 2-for-1 split turns it into 2 shares at $100 each (still $200 total—you lost $0). On Day 2, the stock dips gently by -2% to $98.',
            raw: {
              formula: '$200 → $98',
              pct: '-51.0%',
              status: 'Naive SQL Bug — Fake Total Wipeout!',
              isAlert: true,
              note: 'Without split adjustment, a naive SQL query compares pre-split $200 to post-split $98 and falsely claims your 2x ETF wiped out to $0 on an ordinary day.',
            },
            adjusted: {
              formula: '$100 → $98',
              pct: '-2.0%',
              status: 'Accurate SQL — Normal Day',
              isAlert: false,
              note: 'By adjusting Day 1 and Day 2 onto the same post-split price scale first, the SQL query sees the true -2% dip and avoids a false alarm.',
            },
          },
          stocks: [
            {
              ticker: 'AAPL',
              name: 'Apple',
              range: '1980–2024',
              days: 10963,
              worstPct: -52.57,
              worstDate: '2000-09-29',
              wipeouts50: 1,
              etf1kAfter: '$0 (Wiped Out)',
              context:
                'Only wipeout day across all 113+ combined stock-years — occurred during the Sep 2000 dot-com crash.',
            },
            {
              ticker: 'MSFT',
              name: 'Microsoft',
              range: '1986–2024',
              days: 9637,
              worstPct: -30.5,
              worstDate: '1987-10-19',
              wipeouts50: 0,
              etf1kAfter: '$390 left of $1,000',
              context:
                'Worst day was Black Monday (1987) — steep drop, but well clear of a -50% wipeout.',
            },
            {
              ticker: 'META',
              name: 'Meta',
              range: '2012–2024',
              days: 3033,
              worstPct: -27.01,
              worstDate: '2022-02-03',
              wipeouts50: 0,
              etf1kAfter: '$460 left of $1,000',
              context:
                'Steepest modern drop (Feb 2022 earnings selloff), still safely above -50%.',
            },
            {
              ticker: 'GOOG',
              name: 'Google',
              range: '2004–2024',
              days: 4985,
              worstPct: -13.29,
              worstDate: '2006-02-28',
              wipeouts50: 0,
              etf1kAfter: '$734 left of $1,000',
              context:
                'Calmest tail risk of the four across 2008, 2020, and two decades of trading.',
            },
          ],
          sqlQuery: `WITH Daily_Changes AS (
    SELECT
        "Date",
        "Adj Close",
        "Low",
        "Close",
        ("Adj Close" / "Close") AS "Nominal Event Ratio",
        LAG("Adj Close") OVER (ORDER BY "Date") AS "Previous Adj Close"
    FROM AAPL
),
Percent_Changes AS (
    SELECT
        "Date",
        (("Low" * "Nominal Event Ratio" - "Previous Adj Close")
            / "Previous Adj Close") * 100 AS "Percent Change"
    FROM Daily_Changes
)
SELECT "Date", "Percent Change"
FROM Percent_Changes
WHERE "Percent Change" <= -50;`,
          sqlAnnotations: [
            {
              step: 'Step 01 · Clean the Baseline',
              title: 'Adjust Prices for Splits & Corporate Actions',
              detail:
                'Normalizes historical intraday lows onto the same adjusted price scale so stock splits never trigger phantom crashes.',
            },
            {
              step: 'Step 02 · Measure True Intraday Risk',
              title: 'Compare Each Day’s Low to Yesterday’s Close',
              detail:
                'Uses a SQL window function to line up each trading session against the prior close—capturing mid-day drops that closing prices hide.',
            },
            {
              step: 'Step 03 · Stress-Test Any Threshold',
              title: 'Screen Wipeouts and Near-Misses',
              detail:
                'Flags any session touching -50% (a 2x ETF total wipeout) and lets you test tighter thresholds like -30% or -25% in one change.',
            },
          ],
        },
        plainEnglish:
          'A 2x daily-reset leveraged ETF loses 100% of its value—with no way to recover—if the underlying stock touches -50% at any moment during a trading day. Using SQL, I tested 113+ combined stock-years (28,618 trading days across Apple since 1980, Microsoft since 1986, Google since 2004, and Meta since 2012) and found only one wipeout day: Apple during the September 2000 dot-com crash.',
        plainWorkflow: {
          overview:
            'Closing prices hide mid-day crashes, and stock splits can look like sudden 50% drops if you do not adjust for them. A four-step SQL workflow solves both cleanly.',
          steps: [
            {
              title: 'Gather 113+ combined stock-years of daily prices',
              detail:
                'Daily price histories for Apple (1980–2024), Microsoft (1986–2024), Google (2004–2024), and Meta (2012–2024) are loaded into one SQL database.',
            },
            {
              title: 'Adjust for stock splits first',
              detail:
                'Historical intraday lows are placed on the same split-adjusted price scale as closing prices so routine stock splits never trigger false alarms.',
            },
            {
              title: 'Check the lowest point of every trading day',
              detail:
                'Each session’s lowest price is compared directly against yesterday’s close, catching mid-day crashes that end-of-day prices miss.',
            },
            {
              title: 'Flag wipeout days & near-misses',
              detail:
                'Any trading day hitting -50% or worse is flagged as a total wipeout, while adjustable thresholds show how close each company came during major selloffs.',
            },
          ],
        },
        summary:
          'PostgreSQL time-series screen across 28,618 trading days for AAPL, MSFT, META, and GOOG. Normalizes intraday lows for corporate actions, compares each session against the prior adjusted close via window functions, and isolates historical -50% wipeout risk.',
        userExperience: [
          'Test four risk thresholds (from -50% total wipeout to -10% rough days) to see how each company held up and what a $1,000 2x ETF would be worth on its worst day.',
          'Flip the Stock-Split Trap switch to see how an ordinary 2-for-1 split can fool an unadjusted SQL formula into reporting a fake -51% crash.',
          'Read the 3-step SQL logic in plain English, or expand the full PostgreSQL query whenever you want to inspect the code.',
        ],
        keyChallenge:
          'Two subtle traps break naive leveraged-ETF backtests: checking closing prices misses mid-day wipeouts, while checking raw intraday lows mistakes stock splits for -50% crashes. Solved in PostgreSQL by normalizing intraday lows onto a split-adjusted scale before comparing each session to the prior close.',
        decisions: [
          'Screened intraday lows rather than closing prices because a 2x daily-reset ETF wipes out permanently the moment the underlying touches -50% mid-session.',
          'Adjusted intraday lows for splits and corporate actions before computing percentage drops, eliminating false -50% alarms.',
          'Structured the SQL in clear modular steps with one configurable risk threshold so analysts can audit both -50% wipeouts and severe near-misses like Black Monday (-30.50%).',
        ],
        metrics: [
          { value: '28,618', label: 'Days Tested in SQL' },
          { value: '1 Day', label: 'Total Wipeout (AAPL ’00)' },
          { value: '4 Giants', label: 'AAPL · MSFT · META · GOOG' },
          { value: 'PostgreSQL', label: 'SQL Risk Screen' },
        ],
        highlights: [
          'Intraday Tail-Risk Framing: Tests the lowest point of every trading session rather than closing prices, matching how 2x daily-reset ETFs fail in practice.',
          'Split & Corporate-Action Normalization: Prevents stock splits from appearing as false -50% crashes across multi-decade histories.',
          'Clean Window-Function Design: Compares each day against the prior session in a single ordered pass without complex self-joins.',
          'Combined 113+ Stock-Year Verdict (28,618 Days, 1980–2024): Only Apple on Sep 29, 2000 (-52.57%) hit the -50% wipeout threshold; Microsoft (-30.50%), Meta (-27.01%), and Google (-13.29%) stayed clear.',
        ],
        architectureNodes: [
          {
            step: '01 / DATA',
            title: 'Multi-Decade Market History',
            tech: '28,618 Trading Days',
            detail: 'Ingests daily market history across AAPL, MSFT, META, and GOOG from 1980 through 2024 into PostgreSQL.',
          },
          {
            step: '02 / NORMALIZE',
            title: 'Split & Event Adjustment',
            tech: 'Consistent Price Scale',
            detail: 'Aligns each session’s intraday low with the split- and dividend-adjusted baseline before measuring drops.',
          },
          {
            step: '03 / COMPARE',
            title: 'Day-Over-Day Window',
            tech: 'PostgreSQL LAG()',
            detail: 'Pairs each session’s adjusted intraday low directly against the prior trading day’s close.',
          },
          {
            step: '04 / SCREEN',
            title: 'Wipeout & Near-Miss Screen',
            tech: 'Configurable Risk Filter',
            detail: 'Isolates -50% total wipeout events and makes tighter stress tests (-30%, -25%, -10%) immediate.',
          },
        ],
        skillGroups: [
          {
            group: 'SQL & Time-Series Analysis',
            items: ['PostgreSQL (CTEs & LAG Windows)', 'SQL Time-Series Analysis', 'Data Cleaning & Validation'],
          },
          {
            group: 'Financial Risk Modeling',
            items: ['Financial Scenario Modeling', 'Leveraged ETF Tail-Risk Screening', 'Corporate Action Adjustment'],
          },
        ],
        skills: [
          'PostgreSQL (CTEs & LAG Windows)',
          'SQL Time-Series Analysis',
          'Financial Scenario Modeling',
          'Data Cleaning & Validation',
        ],
      },

      {
        id: 'deep-dungeons',
        code: 'SYS-06',
        tier: 'secondary',
        category: 'data',
        badge: 'Multi-View Mobile Data Distribution',
        title: 'Deep Dungeon Floor Guide (FFXIV)',
        shortTitle: 'Deep Dungeon Guide',
        plainShortDesc: 'Fast mobile-first reference for 500 FFXIV dungeon floors',
        pageUrl: './deep-dungeons.html',
        inlinePipeline: ['Python BeautifulSoup', 'Cheerio + Sanitizer', 'Sharp MD5 WebP', 'Svelte 5 PWA (500F)'],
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
        plainWorkflow: {
          overview:
            'Designed to show how clear presentation turns dense data into a fast mobile tool, the workflow converts cluttered wiki pages into a pocket guide you can glance at mid-run.',
          steps: [
            {
              title: 'Collect all 500 dungeon floors',
              detail:
                'An automated script gathers reference pages across all four Deep Dungeons (500 floors and 726 enemies) without re-downloading work it already saved.',
            },
            {
              title: 'Turn messy wiki tables into clear facts',
              detail:
                'Inconsistent wiki pages are turned into clean, scannable cards—enemy health, sight or sound detection, immunities, and role difficulty—replacing cryptic icons with clear warning badges.',
            },
            {
              title: 'Remove duplicate art & shrink files',
              detail:
                'Repeated enemy images across floor sets are stored just once in a lightweight format so pages open quickly even on mobile data.',
            },
            {
              title: 'Switch views cleanly on a phone',
              detail:
                'Players can toggle between dungeon overviews, floor threat grids, swipeable single-floor cards, or 10-floor scroll views—with a toggle that keeps the phone screen awake.',
            },
          ],
        },
        summary:
          'Converts nested HTML archives from all 4 Deep Dungeons (PotD, HoH, EO, PT — 500 floors, 726 enemies, 50 bosses) via Python BeautifulSoup + Node Cheerio/Sharp MD5-deduplicated WebP pipelines, then showcases multiple mobile-first data presentation views in an offline-ready Svelte 5 PWA with instant search and Screen Wake Lock.',
        userExperience: [
          'Switch seamlessly between dungeon overviews, at-a-glance floor threat matrices, and detailed enemy cards showing sprites, aggro types, attacks, and 21 job ratings.',
          'Built specifically for mid-run mobile ergonomics: swipeable single-floor view, 10-floor sticky scroll mode, instant search, and a keep-screen-awake option.',
          'Covers all 4 Deep Dungeons (500 floors, 726 enemies, 50 boss/floor sets) as a fast, offline-ready mobile web app.',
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
            items: ['Data Distribution', 'Svelte 5 PWA', 'Vite', 'Screen Wake Lock API', 'Mobile Interaction Design'],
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
          'Mobile Interaction Design',
          'Cloudflare Pages',
        ],
      },

      {
        id: 'upshot',
        code: 'SYS-07',
        tier: 'secondary',
        category: 'gamedev',
        badge: 'Interactive 3D Experiment',
        title: 'UPSHOT — Only Up Third-Person Shooter',
        shortTitle: 'UPSHOT',
        plainShortDesc: 'Browser-based 3D vertical climbing shooter (desktop)',
        pageUrl: './upshot.html',
        subtitle: 'Three.js / WebGL · Spatial-Hash Physics · 2-Bone IK & WebAudio',
        platformNote: 'UPSHOT is only for computer (desktop/laptop browsers) as of now—mobile and touch controls are not supported yet.',
        liveUrl: 'https://onlyuptps.montevilla.workers.dev/',
        liveHost: 'onlyuptps.montevilla.workers.dev',
        repoUrl: null,
        repoVisibility: 'Private repository',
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
        plainWorkflow: {
          overview:
            'Instead of downloading gigabytes of 3D art and audio files, UPSHOT generates its 1,020-meter vertical course, character motion, combat pacing, and soundtrack live inside a desktop browser.',
          steps: [
            {
              title: 'Build six vertical worlds from code',
              detail:
                'The course constructs 1,020 meters of platforms across six biomes—testing spacing and overlaps automatically so every jump and shortcut stays fair.',
            },
            {
              title: 'Run custom climbing & recoil physics',
              detail:
                'Custom climbing physics power moving conveyors, cracking ice, bounce pads, wind gusts, automatic ledge grabs, and a sniper rifle whose recoil boosts you mid-air.',
            },
            {
              title: 'Animate movement & pace enemies',
              detail:
                'The pilot’s limbs adapt naturally to running and aiming while smart combat pacing coordinates drones, turrets, and gunships in view so fights stay exciting rather than unfair.',
            },
            {
              title: 'Generate music live with no downloads',
              detail:
                'Seven distinct world soundtracks are generated live in the browser alongside adjustable graphics settings and keyboard, mouse, or controller support.',
            },
          ],
        },
        summary:
          'Engineered from scratch in Three.js with zero external 3D models or audio files. Combines a 16m spatial-hashed OBB physics engine, overlap-guarded procedural climb generation, a 30-joint articulated pilot rig with 2-bone IK, turn-taking enemy AI, and 7 live WebAudio scores.',
        userExperience: [
          'Climb a continuous 1,020m vertical course through 6 distinct biomes—from The Scrapyard up to The Outer Reach—complete with ice, bounce pads, conveyors, and lava.',
          'Battle strafing drones, hornet swarms, laser turrets, and 5 biome gunships using 3 distinct weapons, including a recoil-boosting sniper rifle for mid-air saves.',
          'Play instantly in a computer browser (desktop/laptop only as of now) with keyboard/mouse or gamepad support, adjustable graphics settings, and 7 live-generated soundtracks.',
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
            items: ['AI Combat Pacing', 'Ballistics & Recoil Physics', 'Gamepad + KB/M Input', 'Automated QA & Testing'],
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
          'Automated QA & Testing',
          'Edge Computing (Cloudflare Workers)',
        ],
      },
    ],

    repoProjects: [
      {
        id: 'money-sandbox',
        code: 'REPO-01',
        category: 'data',
        title: 'Money Sandbox',
        shortTitle: 'Money Sandbox',
        badge: 'React 19 · TypeScript · Recharts · Tailwind',
        // Bundled directly inside portfolio/money-sandbox/ — no separate hosting or domain required
        liveUrl: './money-sandbox/',
        liveHost: 'Embedded Live App',
        repoUrl: 'https://github.com/chrismontes22/finapp',
        plainShortDesc:
          'Interactive 9-chapter personal-finance course with hands-on sliders, synced charts & tables, ~130 glossary definitions, and realistic tax, debt, and investing scenarios.',
        metrics: [
          { value: '9 Chapters', label: 'Interactive Course' },
          { value: '~130 Terms', label: 'Searchable Glossary' },
          { value: 'React 19 + TS', label: 'Zero-Backend SPA' },
        ],
        chapters: [
          '01 Cash Flow',
          '02 Banking',
          '03 Debt',
          '04 Income',
          '05 Investing',
          '06 Retirement',
          '07 Assets',
          '08 Protection',
          '09 Freedom',
        ],
        decision:
          'Isolated pure finance math (growth, debt avalanche vs. snowball, 2026 U.S. tax brackets, rent-vs-buy, portfolio drawdowns) in src/lib/ outside React so charts and accessible value tables stay synchronized.',
        highlights: [
          'Pairs interactive Recharts visuals with table views, reading guidance, presets, and Decision Check scenarios across all 9 chapters.',
          'Persists chapter completion, first-try quiz answers, and theme preference in localStorage with zero backend required.',
        ],
        skills: [
          'React',
          'TypeScript',
          'Data Visualization (Recharts)',
          'Financial Scenario Modeling',
          'Decision Support Modeling',
        ],
      },
    ],

    capabilityRows: [
      {
        kicker: 'Pillar 01',
        title: 'Applied AI, LLMs & Guardrails',
        skills: [
          'Agentic AI',
          'Multi-Agent Orchestration',
          'RAG',
          'Context Engineering',
          'LLM Guardrails',
          'Prompt Injection Defense',
          'Prompt Evaluation',
          'Structured Outputs (JSON Schema)',
          'Streaming Inference (NDJSON)',
          'Deterministic LLM Routing',
          'Google Gemini',
          'Serverless Edge AI',
        ],
        provenBy: ['SYS-01', 'SYS-03', 'SYS-04'],
      },
      {
        kicker: 'Pillar 02',
        title: 'Data Auditing, Statistics & Financial Modeling',
        skills: [
          'Data Quality Audits',
          'Visual Deduplication & Leakage Audits',
          'Statistical Hypothesis Testing',
          'Model Evaluation & Calibration',
          '5-Fold OOF Label Auditing',
          'PostgreSQL (CTEs & LAG Windows)',
          'SQL Time-Series Analysis',
          'Financial Scenario Modeling',
          'Data Visualization (Recharts)',
          'PyTorch & Transfer Learning',
          'ONNX Runtime',
          'Vector Databases (ChromaDB)',
          'Matryoshka Embeddings',
          'PEFT / LoRA (Unsloth)',
          'Optuna & Weights & Biases',
        ],
        provenBy: ['SYS-01', 'SYS-02', 'SYS-05', 'REPO-01'],
      },
      {
        kicker: 'Pillar 03',
        title: 'Data Pipelines, Web Apps & Edge Cloud',
        skills: [
          'ETL Pipelines',
          'Data Distribution',
          'Data Cleaning & Validation',
          'Data Provenance',
          'Decision Support Modeling',
          'React',
          'TypeScript',
          'Static Site Generation (SSG)',
          'Isomorphic Architecture',
          'Technical SEO',
          'Edge Computing (Cloudflare Workers)',
          'Cloudflare Pages',
          'Microservices (FastAPI)',
          'Pydantic & Async APIs',
          'Docker',
          'Self-Healing CI/CD',
          'Automated QA & Testing',
          'Web Scraping',
          'WebP Asset Optimization',
          'Svelte 5 PWA',
          'Mobile Interaction Design',
        ],
        provenBy: ['SYS-01', 'SYS-02', 'SYS-03', 'SYS-04', 'SYS-06', 'REPO-01'],
      },
      {
        kicker: 'Pillar 04',
        title: 'Real-Time 3D & Interactive Systems',
        skills: [
          'Three.js / WebGL',
          'Spatial-Hash Physics',
          'Procedural Generation',
          'Inverse Kinematics (2-Bone IK)',
          'Procedural WebAudio',
          'Canvas Visualization',
        ],
        provenBy: ['SYS-04', 'SYS-02', 'SYS-07'],
      },
    ],

    enterpriseSkills: [
      {
        id: 'watsonx-enablement',
        kicker: 'Enterprise AI Rollout',
        accent: 'ai',
        title: 'IBM watsonx Implementation & Team Enablement',
        summary:
          'Supported internal IBM watsonx rollout at Bahwan Cybertek, translating setup and model-usage workflows into clear, usable documentation for both technical and non-technical teams.',
        tags: ['IBM watsonx', 'Internal Rollout', 'Technical Documentation', 'Cross-Functional Onboarding'],
      },
      {
        id: 'llm-batch-classification',
        kicker: 'Cost-Aware Automation',
        accent: 'data',
        title: 'Modular LLM Batch Text Classification',
        summary:
          'Built modular Python classification loops with the OpenAI / ChatGPT API, selecting lighter model tiers and structured prompts to process large text batches efficiently under budget constraints.',
        tags: ['Python', 'OpenAI / ChatGPT API', 'Batch Prompt Loops', 'Cost-Tier Selection'],
      },
      {
        id: 'slack-confluence-bots',
        kicker: 'Workplace Integrations',
        accent: 'ai',
        title: 'Multi-API AI Slack Bots & Confluence Workflows',
        summary:
          'Built internal AI Slack bots connecting team conversations to Confluence knowledge and external APIs to speed up routine information lookup and team workflows.',
        tags: ['AI Slack Bots', 'Slack Bolt / Events', 'Confluence Workflows', 'Multi-API Integration'],
      },
      {
        id: 'selenium-automation',
        kicker: 'Browser & Process Automation',
        accent: 'data',
        title: 'Browser & Workflow Automation with Selenium',
        summary:
          'Applied Selenium and Python scripting to automate repetitive browser interactions, data collection, and web verification steps across both Bahwan Cybertek work and independent projects.',
        tags: ['Selenium WebDriver', 'Python Scripting', 'Browser Automation', 'Workflow Verification'],
      },
      {
        id: 'stakeholder-presentations',
        kicker: 'Communication & Delivery',
        accent: 'game',
        title: 'Cross-Functional Presentations & Jira Delivery',
        summary:
          'Presented automation prototypes and technical trade-offs in plain English to non-technical stakeholders, while collaborating on iterative delivery tracked in Jira.',
        tags: ['Stakeholder Presentations', 'Plain-English Translation', 'Jira', 'Agile Collaboration'],
      },
    ],

    familiaritySkills: [
      {
        id: 'cloud-platforms',
        kicker: 'Cloud Infrastructure · Working Familiarity',
        accent: 'data',
        title: 'Cloud Platforms & Edge Hosting',
        summary:
          'Hands-on familiarity hosting services on AWS (EC2 & cloud fundamentals), working with Microsoft Azure fundamentals, calling Google Cloud APIs (Custom Search & auth), and deploying production apps on Cloudflare Workers & Pages.',
        tags: ['AWS (EC2 & Fundamentals)', 'Microsoft Azure (Fundamentals)', 'Google Cloud APIs & Auth', 'Cloudflare Workers & Pages'],
      },
      {
        id: 'python-data-local-ai',
        kicker: 'Data & AI Tooling · Working Familiarity',
        accent: 'ai',
        title: 'Databases, Python & Local AI Frameworks',
        summary:
          'Working across Python data/API libraries (Flask, FastAPI, pandas, NumPy, scikit-learn, OpenCV), relational and document databases (PostgreSQL, MySQL, MongoDB, ChromaDB), Microsoft Excel, and agent/local-LLM tools (LangChain, LangGraph, Ollama).',
        tags: ['Python (Flask · FastAPI · pandas · NumPy · scikit-learn · OpenCV)', 'PostgreSQL · MySQL · MongoDB', 'ChromaDB', 'Microsoft Excel', 'LangChain · LangGraph · Ollama'],
      },
      {
        id: 'systems-testing-ci',
        kicker: 'Engineering Tooling · Working Familiarity',
        accent: 'game',
        title: 'Systems, Testing & ML Experiment Tooling',
        summary:
          'Daily comfort with Linux CLI, Bash, Git, GitHub Actions CI, Docker containers, headless browser QA, Node.js test runner, PyTorch / ONNX Runtime serving, and Optuna + Weights & Biases experiment tracking.',
        tags: ['Linux CLI & Bash', 'Git & GitHub Actions', 'Docker', 'Headless Chrome QA & Node Tests', 'PyTorch & ONNX Runtime', 'Optuna & Weights & Biases'],
      },
    ],

    aiStrategySkills: [
      {
        id: 'ai-literacy-landscape',
        kicker: 'AI Literacy & Model Fluency',
        accent: 'ai',
        title: 'Frontier AI Fluency, Model Intuition & Ecosystem Tracking',
        summary:
          'Tracking AI model releases, developer workflows, and architectural shifts daily—pairing hands-on fluency across Opus 5.6, Neon, Astra, Gemini Helium, Codex, Antigravity, and Claude Code with clear mental models of how modern AI progressed from Transformers to multi-agent systems.',
        tags: [
          'Daily AI Ecosystem Tracking',
          'Opus 5.6 · Neon · Astra · Gemini',
          'Codex · Antigravity · Claude Code',
          'Model Selection Intuition',
          'Transformer-to-Agentic Literacy',
        ],
      },
      {
        id: 'ai-economics-roi',
        kicker: 'AI Economics & Business Acumen',
        accent: 'data',
        title: 'Model Economics, Cost-Benefit Analysis & AI ROI',
        summary:
          'Grounded in a Business Economics degree and applied AI deployments: evaluating latency, accuracy, and token-cost trade-offs across model tiers, weighing hosted LLM APIs against self-hosted or fine-tuned open-source models, optimizing for resource-constrained compute, and modeling ROI and risk sensitivity.',
        tags: [
          'Model Economics & Tier Routing',
          'API vs. Self-Hosted Trade-Offs',
          'Cost-Benefit & AI ROI Analysis',
          'Risk & Sensitivity Modeling',
          'Resource-Constrained Compute',
        ],
      },
      {
        id: 'ai-communication-translation',
        kicker: 'AI Communication & Enablement',
        accent: 'ai',
        title: 'Cross-Functional Translation, Documentation & Storytelling',
        summary:
          'Grounded in a Communication degree and internship delivery: bridging engineering teams and non-technical decision-makers through stakeholder presentations, user-friendly implementation guides, instructional design, chart and data storytelling, and bilingual English/Spanish fluency.',
        tags: [
          'Cross-Functional Translation',
          'Stakeholder Presentations',
          'Technical Documentation & Guides',
          'Instructional & Learning Design',
          'Data & Chart Storytelling',
          'Stakeholder Alignment & Enablement',
          'Bilingual (English · Spanish)',
        ],
      },
      {
        id: 'ai-product-governance',
        kicker: 'AI Product Strategy & Evaluation Judgment',
        accent: 'game',
        title: 'Product Strategy, Decision Support & Honest Evaluation',
        summary:
          'Scoping practical AI workflows around real user decisions rather than hype—combining weighted decision-support design, balancing rapid prototyping against maintainability, AI guardrail and risk framing, and statistical skepticism (confidence intervals, leakage audits, and honest uncertainty reporting).',
        tags: [
          'AI Product Strategy & Scoping',
          'Weighted Decision Support',
          'AI Guardrails & Risk Assessment',
          'Statistical & Claim Evaluation',
          'Agile Cross-Functional Rollout',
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
        'Adjacent technical and analytical domains I actively follow alongside my core AI and data systems work.',
      tags: [
        'Cybersecurity',
        'SaaS Economics',
        'Statistical Analysis',
        'AI Evaluation & Safety',
      ],
    },

    aiThoughts: {
      kicker: 'PERSPECTIVES · FIRST PERSON',
      headline: 'Thoughts on AI',
      updatedLabel: 'Snapshot · Dec 2026',
      intro:
        'First-person perspectives on model economics, surrounding engineering workflows, where AI is headed, and what actually matters when building with it.',
      pullQuote:
        'I have always viewed AI as a defining opportunity to advance your work—the real edge belongs to people who learn how to harness it and explain it clearly. I treated LLMs like the mobile phone from day one (look how far we’ve come from flip phones), and since September the leap in model quality has only just begun.',
      pulseMeta: [
        { label: 'Snapshot', value: 'Updated Dec 2026' },
        { label: 'Currently Using', value: 'Opus 5.6, Neon & Astra' },
        { label: 'Watching', value: 'Gemini Neon-2 / Cobalt & GPT ADA' },
        { label: 'Focus', value: 'Applied AI & Economics' },
      ],
      topics: [
        {
          id: 'model-economics',
          num: '01',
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
          relatedLabel: 'See Bonk Meadow — live AI conversations kept fast & cost-efficient at the edge →',
          searchTags:
            'economics cost speed latency routing lightweight flash gemini helium api self-hosting open source fine-tuning workflow pricing',
        },
        {
          id: 'frameworks-and-cloud',
          num: '02',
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
          relatedLabel: 'Inspect AI Dogs — 10,608-image data audit, calibrated V2 vision & 3-agent RAG →',
          searchTags:
            'frameworks cloud computing direct coding local ai workflows prompt workflows ai skills antigravity codex cli guardrails rag serverless',
        },
        {
          id: 'harness-ai',
          num: '03',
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
          relatedLabel: 'See TechPulse — my untouched, self-running AI tech newsroom →',
          searchTags:
            'harness ai advance daily news communication trust process buzzwords non-engineers clarity',
        },
        {
          id: 'flip-phone-trajectory',
          num: '04',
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
          num: '05',
          kicker: 'The Current Inflection',
          shortTitle: 'The Takeoff Is Just Starting',
          title: 'The Takeoff Is Just Starting',
          accent: 'ai',
          preview:
            'Since September, model quality has surged—from past work with Opus 5.5 and DeepSeek-V4.1-Flash-1017 to using Opus 5.6, Neon, and Astra today, while watching Gemini Neon-2 / Cobalt and GPT ADA.',
          tldr:
            'The takeoff is just starting. Since September we have seen a dramatic leap in model quality—moving from Opus 5.5 and DeepSeek-V4.1-Flash-1017 to working daily with Opus 5.6, Neon, and Astra today, while watching Gemini Neon-2 / Cobalt and GPT ADA next.',
          paragraphs: [
            'Even after years of steady progress, the takeoff is just starting. Since September, we have seen an extraordinary jump in model quality—not just smoother writing, but far stronger reasoning, cleaner tool use, and much better follow-through on complex work.',
            'The newest generation of models feels like a step change from where we were even a short time ago. Having used Opus 5.5 and DeepSeek-V4.1-Flash-1017 in the past, I now rely on Opus 5.6 alongside Neon and Astra in my day-to-day workflow—and I am closely watching the upcoming Gemini Neon-2 / Cobalt and GPT ADA releases.',
            'When capabilities accelerate this quickly in a matter of months, the question shifts from whether AI is capable enough to how thoughtfully we design workflows and products around it.',
          ],
          radarCards: [
            {
              status: 'Currently Using (Dec 2026)',
              name: 'Opus 5.6',
              note: 'My active frontier reasoning model for complex architecture, coding, and synthesis.',
            },
            {
              status: 'Currently Using (Dec 2026)',
              name: 'Neon & Astra',
              note: 'Core daily models paired alongside Opus 5.6 across everyday building and reasoning.',
            },
            {
              status: 'Used Previously',
              name: 'Opus 5.5 & DeepSeek-V4.1-Flash-1017',
              note: 'Used in past work—gave me a firsthand benchmark for how fast frontier quality is climbing.',
            },
            {
              status: 'Watching Next',
              name: 'Gemini Neon-2 / Cobalt & GPT ADA',
              note: 'Following the newest upcoming Gemini model (Neon-2 / Cobalt) and GPT ADA closely.',
            },
          ],
          searchTags: 'takeoff september explosion quality neon astra opus 5.5 deepseek deepseek-v4.1-flash-1017 opus 5.6 neon-2 cobalt gemini gpt ada new models',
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
