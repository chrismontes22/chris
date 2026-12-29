(() => {
  'use strict';

  const { DATA, Visuals } = window.Portfolio;
  if (!DATA || !Visuals) return;

  const currentPage = document.body.dataset.page || 'home';

  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxMediaWrap = document.getElementById('lightbox-media-wrap');
  const lightboxLiveLink = document.getElementById('lightbox-live-link');
  const lightboxReplayBtn = document.getElementById('lightbox-replay-btn');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

  const cmdBackdrop = document.getElementById('cmd-backdrop');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const cmdOpenBtn = document.getElementById('cmd-open-btn');
  const toastEl = document.getElementById('toast');

  let activeSkillFilter = null;
  let activeOtherSkillGroup = 'all';
  let activeEvolutionStageId =
    (DATA.aiThoughts &&
      DATA.aiThoughts.evolutionTopic &&
      DATA.aiThoughts.evolutionTopic.stages[0] &&
      DATA.aiThoughts.evolutionTopic.stages[0].id) ||
    'transformers';
  let showAllEvolutionStages = false;
  let toastTimer = null;
  let currentLightboxVideo = null;
  let currentLightboxGallery = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function getProjectById(id) {
    return DATA.projects.find((p) => p.id === id) || DATA.projects[0];
  }

  function getProjectUrl(projectOrId, hash = '') {
    const project = typeof projectOrId === 'string' ? getProjectById(projectOrId) : projectOrId;
    const base = (project && project.pageUrl) || './index.html';
    return hash ? `${base}${hash}` : base;
  }

  function copyEmail() {
    const email = DATA.profile.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email} to clipboard`))
        .catch(() => showToast(`Email: ${email}`));
    } else {
      showToast(`Email: ${email}`);
    }
  }

  /* ══ NON-LOOPING HD VIDEO PLAYBACK CONTROLLER ══ */
  function updateVideoControls(videoEl) {
    if (!videoEl || !videoEl.id) return;
    const id = videoEl.id.replace(/^video-/, '');
    const toggleBtn = document.querySelector(`[data-toggle-video="${id}"]`);
    const badgeEl = document.getElementById(`vbadge-${id}`);

    if (videoEl.ended) {
      if (toggleBtn) toggleBtn.textContent = 'Play';
      if (badgeEl) badgeEl.textContent = 'Finished · Click Replay';
    } else if (videoEl.paused) {
      if (toggleBtn) toggleBtn.textContent = 'Play';
      if (badgeEl) badgeEl.textContent = 'Paused';
    } else {
      if (toggleBtn) toggleBtn.textContent = 'Pause';
      if (badgeEl) badgeEl.textContent = 'HD · Playing once';
    }
  }

  function playVideoOnce(videoEl, forceRestart = false) {
    if (!videoEl) return;
    if (forceRestart) {
      videoEl.currentTime = 0;
      videoEl.dataset.playedOnce = 'true';
      videoEl.play().catch(() => {});
      updateVideoControls(videoEl);
      return;
    }
    if (videoEl.dataset.playedOnce === 'true') return;
    videoEl.dataset.playedOnce = 'true';
    videoEl.play().catch(() => {});
    updateVideoControls(videoEl);
  }

  function wireNonLoopingVideos() {
    const videos = Array.from(document.querySelectorAll('video[data-autoplay-once="true"]'));
    if (!videos.length) return;

    videos.forEach((v) => {
      v.loop = false;
      v.addEventListener('play', () => updateVideoControls(v));
      v.addEventListener('pause', () => updateVideoControls(v));
      v.addEventListener('ended', () => updateVideoControls(v));
    });

    const triggerVisible = () => {
      if (!window.Portfolio.introFinished) return;
      videos.forEach((v) => {
        if (v.dataset.playedOnce === 'true') return;
        const rect = v.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0) {
          playVideoOnce(v, false);
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (!window.Portfolio.introFinished) return;
          entries.forEach((entry) => {
            const v = entry.target;
            if (entry.isIntersecting) {
              if (v.dataset.playedOnce !== 'true') {
                playVideoOnce(v, false);
              }
            } else if (!v.paused && !v.ended) {
              v.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      videos.forEach((v) => io.observe(v));
    }

    window.addEventListener('portfolio:intro-done', () => {
      window.setTimeout(triggerVisible, 120);
    });

    if (window.Portfolio.introFinished) {
      window.setTimeout(triggerVisible, 120);
    }
  }

  /* ══ PAGE 1: HOME ══ */
  function renderHomePage() {
    const heroStageEl = document.getElementById('hero-stage');
    if (heroStageEl) {
      const items = [
        {
          project: DATA.projects.find((p) => p.id === 'bonk-meadow'),
          href: getProjectUrl('bonk-meadow'),
          videoSrc: './assets/media/aigame1.mp4',
          posterSrc: './assets/media/aigame1-poster.jpg',
          isWide: false,
        },
        {
          project: DATA.projects.find((p) => p.id === 'nomad-atlas'),
          href: getProjectUrl('nomad-atlas'),
          staticSrc: './assets/previews/nomadatlas-1.png',
          isWide: false,
        },
        {
          project: DATA.projects.find((p) => p.id === 'upshot'),
          href: getProjectUrl('upshot'),
          videoSrc: './assets/media/onlyuptps.mp4',
          posterSrc: './assets/media/onlyuptps-poster.jpg',
          isWide: true,
        },
      ].filter((x) => x.project);

      heroStageEl.innerHTML = items
        .map((item) => {
          const p = item.project;
          const mediaTag = item.videoSrc
            ? `<video data-autoplay-once="true" muted playsinline preload="metadata" poster="${escapeHtml(item.posterSrc)}" aria-label="${escapeHtml(p.title)} preview"><source src="${escapeHtml(item.videoSrc)}" type="video/mp4" /></video>`
            : `<img src="${escapeHtml(item.staticSrc)}" alt="${escapeHtml(p.title)} preview" />`;

          return `
            <a href="${escapeHtml(item.href)}" class="hero-float-card${item.isWide ? ' is-wide' : ''}" title="Explore ${escapeHtml(p.shortTitle || p.title)}">
              ${mediaTag}
              <div class="float-meta">
                <div>
                  <span class="float-title">${escapeHtml(p.shortTitle || p.title)}</span>
                  <span class="float-host">${escapeHtml(p.plainShortDesc || p.badge)}</span>
                </div>
                <span class="live-dot-badge">Explore →</span>
              </div>
            </a>
          `;
        })
        .join('');

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReducedMotion) {
        heroStageEl.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const rect = heroStageEl.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          heroStageEl.style.transform = `perspective(1000px) rotateY(${(nx * 3.2).toFixed(2)}deg) rotateX(${(-ny * 3.2).toFixed(2)}deg)`;
        });
        heroStageEl.addEventListener('pointerleave', () => {
          heroStageEl.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
        });
      }
    }

    const marqueeTrackEl = document.getElementById('marquee-track');
    if (marqueeTrackEl) {
      marqueeTrackEl.innerHTML = [...DATA.marqueeTerms, ...DATA.marqueeTerms]
        .map((term) => `<span class="marquee-item">${escapeHtml(term)}</span>`)
        .join('');
    }

    const gatewaysEl = document.getElementById('domain-gateways');
    if (gatewaysEl) {
      gatewaysEl.innerHTML = DATA.categories
        .map((cat) => {
          const catProjects = DATA.projects.filter((p) => p.category === cat.id);
          const first = catProjects[0];
          return `
            <article class="gateway-card reveal" data-cat="${escapeHtml(cat.id)}">
              <div class="gateway-body">
                <div>
                  <div class="section-kicker" style="margin-bottom:0.45rem;">${escapeHtml(cat.kicker)}</div>
                  <h3 class="card-title">${escapeHtml(cat.title)}</h3>
                </div>
                <p class="card-summary">${escapeHtml(cat.description)}</p>
                <div class="gateway-list" role="list">
                  ${catProjects
                    .map(
                      (p) => `
                        <a href="${escapeHtml(getProjectUrl(p))}" class="gateway-project-link" role="listitem">
                          <span class="gateway-project-copy">
                            <span class="gateway-project-name">${escapeHtml(p.shortTitle || p.title)}</span>
                            <span class="gateway-project-badge">${escapeHtml(p.plainShortDesc || p.badge)}</span>
                          </span>
                          <span class="gateway-project-meta">
                            <span class="gateway-project-arrow" aria-hidden="true">→</span>
                          </span>
                        </a>
                      `
                    )
                    .join('')}
                </div>
                <div class="gateway-footer">
                  ${
                    first
                      ? `<a href="${escapeHtml(getProjectUrl(first))}" class="btn-primary">Start with ${escapeHtml(first.shortTitle || first.title)} →</a>`
                      : ''
                  }
                  <span class="card-subtitle">${catProjects.length} Dedicated ${catProjects.length === 1 ? 'Page' : 'Pages'}</span>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }

    const homeThoughtsEl = document.getElementById('home-thoughts-root');
    if (homeThoughtsEl && DATA.aiThoughts) {
      const thoughts = DATA.aiThoughts;
      const allTopics = [...thoughts.topics, thoughts.evolutionTopic];
      const stages = thoughts.evolutionTopic.stages || [];

      homeThoughtsEl.innerHTML = `
        <div class="home-thoughts-shell">
          <div class="home-thoughts-hero reveal">
            <div class="home-thoughts-hero-top">
              <blockquote class="home-thoughts-quote">“${escapeHtml(thoughts.pullQuote)}”</blockquote>
              <div class="home-thoughts-meta">
                ${thoughts.pulseMeta
                  .map(
                    (m) => `
                      <div class="pulse-pill">
                        <span class="pulse-lbl">${escapeHtml(m.label)}</span>
                        <span class="pulse-val">${escapeHtml(m.value)}</span>
                      </div>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <div class="home-evolution-bar">
              <span class="plain-label" style="margin-bottom:0.45rem;">AI Evolution Path · Click Any Era</span>
              <div class="home-evolution-strip" aria-label="Five eras of modern AI">
                ${stages
                  .map(
                    (st, idx) => `
                      <a
                        href="./ai-thoughts.html?stage=${encodeURIComponent(st.id)}#topic-ai-evolution"
                        class="home-evo-chip"
                      >
                        ${escapeHtml(st.title)}
                      </a>
                      ${idx < stages.length - 1 ? '<span class="home-evo-arrow" aria-hidden="true">→</span>' : ''}
                    `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="home-topics-grid">
            ${allTopics
              .map(
                (t) => `
                  <a
                    href="./ai-thoughts.html#topic-${escapeHtml(t.id)}"
                    class="home-topic-card reveal"
                    data-accent="${escapeHtml(t.accent)}"
                  >
                    <div class="home-topic-head">
                      <span class="thought-num">${escapeHtml(t.num)}</span>
                      <span class="home-topic-kicker">${escapeHtml(t.kicker)}</span>
                    </div>
                    <h3 class="home-topic-title">${escapeHtml(t.shortTitle)}</h3>
                    <p class="home-topic-preview">${escapeHtml(t.preview)}</p>
                    <span class="home-topic-link">Read note →</span>
                  </a>
                `
              )
              .join('')}
          </div>

          <div class="home-thoughts-cta reveal">
            <a href="./ai-thoughts.html" class="btn-primary">Read Full Thoughts on AI (6 Topics) →</a>
            <a href="./ai-thoughts.html#topic-ai-evolution" class="btn-secondary">Explore the 5-Era History of AI</a>
          </div>
        </div>
      `;
    }
  }

  /* ══ SHARED PROJECT CARD RENDERERS FOR DOMAIN PAGES ══ */
  function renderCardMetrics(project) {
    return `
      <div class="metrics-grid-4">
        ${project.metrics
          .map(
            (m) => `
              <div class="metric-box">
                <div class="val">${escapeHtml(m.value)}</div>
                <div class="lbl">${escapeHtml(m.label)}</div>
              </div>
            `
          )
          .join('')}
      </div>
    `;
  }

  function renderCardSkills(project) {
    return `
      <div class="skill-chips">
        ${project.skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join('')}
      </div>
    `;
  }

  function renderCardActions(project, liveLabel = 'Open Site ↗') {
    const extraHtml = (project.extraLinks || [])
      .map(
        (lnk) => `
          <a class="btn-secondary" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(lnk.label)}
          </a>
        `
      )
      .join('');

    return `
      <div class="card-actions">
        <a class="btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(liveLabel)}
        </a>
        <a class="btn-secondary" href="${escapeHtml(getProjectUrl(project, '#architecture'))}">
          Inspect Architecture →
        </a>
        ${extraHtml}
        <a class="btn-secondary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
      </div>
    `;
  }

  function renderProjectDetails(project) {
    const uxItems = (project.userExperience || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
    const highlightItems = (project.highlights || [])
      .map((h) => {
        const colonIdx = h.indexOf(':');
        if (colonIdx > 0 && colonIdx < 56) {
          const lead = h.slice(0, colonIdx + 1);
          const rest = h.slice(colonIdx + 1).trim();
          return `<li><strong>${escapeHtml(lead)}</strong> ${escapeHtml(rest)}</li>`;
        }
        return `<li>${escapeHtml(h)}</li>`;
      })
      .join('');

    const uxHtml = uxItems
      ? `
        <div class="detail-block">
          <span class="plain-label">What You Experience</span>
          <ul class="detail-list">${uxItems}</ul>
        </div>
      `
      : '';

    const challengeHtml = project.keyChallenge
      ? `
        <div class="challenge-box">
          <span class="plain-label">Key Challenge &amp; Solution</span>
          <p>${escapeHtml(project.keyChallenge)}</p>
        </div>
      `
      : '';

    const highlightsHtml = highlightItems
      ? `
        <details class="project-deep-dive" open>
          <summary class="deep-dive-summary">
            <span>Engineering Highlights (${project.highlights.length})</span>
            <span class="deep-dive-chevron" aria-hidden="true">▾</span>
          </summary>
          <ul class="detail-list detail-list--tech">${highlightItems}</ul>
        </details>
      `
      : '';

    return `${uxHtml}${challengeHtml}${highlightsHtml}`;
  }

  function renderPlainAndTechnical(project) {
    const originHtml = project.originNote
      ? `<p class="tech-footnote">${escapeHtml(project.originNote)}</p>`
      : '';
    return `
      <div class="plain-english-box">
        <span class="plain-label">In Plain English</span>
        <p class="plain-text">${escapeHtml(project.plainEnglish)}</p>
      </div>
      <div>
        <span class="plain-label">How It Works Under the Hood</span>
        <p class="card-summary">${escapeHtml(project.summary)}</p>
      </div>
      ${originHtml}
      ${renderProjectDetails(project)}
    `;
  }

  function renderCardTitleRow(project) {
    return `
      <div class="card-title-row">
        <div class="card-title-group">
          <h3 class="card-title">${escapeHtml(project.title)}</h3>
          <div class="card-subtitle">${escapeHtml(project.subtitle)}</div>
        </div>
        <a class="btn-primary btn-top-site" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
          Open Site ↗
        </a>
      </div>
    `;
  }

  function renderPlatformNote(project) {
    if (!project.platformNote) return '';
    return `
      <div class="platform-note-banner" role="note">
        <span class="platform-note-badge">Computer Only</span>
        <p class="platform-note-text">${escapeHtml(project.platformNote)}</p>
      </div>
    `;
  }

  function renderSpreadCard(project, reversed = false, extraHtml = '') {
    return `
      <article class="project-card is-spread reveal${reversed ? ' is-reversed' : ''}" data-project-id="${escapeHtml(project.id)}" data-category="${escapeHtml(project.category)}">
        <div class="preview-stage" data-cat="${escapeHtml(project.category)}">
          <div class="preview-stage-sticky">
            ${Visuals.renderPreviewStage(project)}
          </div>
        </div>
        <div class="card-content">
          <div class="card-header-meta">
            <span class="sys-pill" data-cat="${escapeHtml(project.category)}">${escapeHtml(project.code)} · ${escapeHtml(project.badge)}</span>
            <span class="live-dot-badge">${escapeHtml(project.liveHost)}</span>
          </div>
          ${renderCardTitleRow(project)}
          ${renderPlatformNote(project)}
          ${renderPlainAndTechnical(project)}
          ${extraHtml}
          ${renderCardMetrics(project)}
          ${renderCardSkills(project)}
          ${renderCardActions(project)}
        </div>
      </article>
    `;
  }

  function renderCompactCard(project) {
    return `
      <article class="project-card reveal" data-project-id="${escapeHtml(project.id)}" data-category="${escapeHtml(project.category)}">
        <div class="card-media-top" data-cat="${escapeHtml(project.category)}">
          ${Visuals.renderPreviewStage(project)}
        </div>
        <div class="card-content">
          <div class="card-header-meta">
            <span class="sys-pill" data-cat="${escapeHtml(project.category)}">${escapeHtml(project.code)} · ${escapeHtml(project.badge)}</span>
            <span class="live-dot-badge">${escapeHtml(project.liveHost)}</span>
          </div>
          ${renderCardTitleRow(project)}
          ${renderPlatformNote(project)}
          ${renderPlainAndTechnical(project)}
          ${renderCardMetrics(project)}
          ${renderCardSkills(project)}
          ${renderCardActions(project)}
        </div>
      </article>
    `;
  }

  /* ══ DEDICATED SINGLE-PROJECT PAGE RENDERER ══ */
  function renderProjectExtraVisuals(project) {
    const parts = [];
    if (project.dataBenchmark) {
      parts.push(Visuals.renderDataBenchmark(project));
    }
    if (project.inlinePipeline) {
      parts.push(Visuals.renderInlinePipeline(project.inlinePipeline, project.category, `${project.title} pipeline`));
    }
    if (project.biomes) {
      parts.push(Visuals.renderBiomeStrip(project.biomes));
    }
    return parts.join('');
  }

  function renderProjectPage() {
    const root = document.getElementById('project-page-root');
    if (!root) return;

    const projectId = document.body.dataset.projectId;
    const project = getProjectById(projectId);
    const cat = DATA.categories.find((c) => c.id === project.category);
    const siblings = DATA.projects.filter((p) => p.category === project.category);
    const projectIdx = DATA.projects.findIndex((p) => p.id === project.id);

    const prevLink =
      projectIdx > 0
        ? {
            label: `← Previous: ${DATA.projects[projectIdx - 1].shortTitle || DATA.projects[projectIdx - 1].title}`,
            url: getProjectUrl(DATA.projects[projectIdx - 1]),
          }
        : { label: '← Previous: Thoughts on AI', url: './ai-thoughts.html' };

    const nextLink =
      projectIdx < DATA.projects.length - 1
        ? {
            label: `Next: ${DATA.projects[projectIdx + 1].shortTitle || DATA.projects[projectIdx + 1].title} →`,
            url: getProjectUrl(DATA.projects[projectIdx + 1]),
          }
        : { label: 'Next: Skills & Capabilities →', url: './skills.html' };

    const extraLinksHtml = (project.extraLinks || [])
      .map(
        (lnk) => `
          <a class="btn-secondary" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(lnk.label)}
          </a>
        `
      )
      .join('');

    const siblingBarHtml =
      siblings.length > 1
        ? `
          <nav class="project-sibling-bar" aria-label="${escapeHtml(cat ? cat.shortLabel : 'Domain')} projects">
            <span class="project-sibling-label">Also in ${escapeHtml(cat ? cat.shortLabel : 'this category')}:</span>
            ${siblings
              .map(
                (sib) => `
                  <a
                    href="${escapeHtml(getProjectUrl(sib))}"
                    class="project-sibling-pill${sib.id === project.id ? ' is-current' : ''}"
                    ${sib.id === project.id ? 'aria-current="page"' : ''}
                  >
                    <span>${escapeHtml(sib.shortTitle || sib.title)}</span>
                  </a>
                `
              )
              .join('')}
          </nav>
        `
        : '';

    const uxItems = (project.userExperience || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const wf = project.plainWorkflow;
    const workflowStepsHtml =
      wf && wf.steps && wf.steps.length
        ? `
          <ol class="plain-workflow-list">
            ${wf.steps
              .map(
                (st, idx) => `
                  <li class="plain-workflow-item">
                    <span class="plain-workflow-num">${idx + 1}</span>
                    <div class="plain-workflow-body">
                      <div class="plain-workflow-title">${escapeHtml(st.title)}</div>
                      <p class="plain-workflow-detail">${escapeHtml(st.detail)}</p>
                    </div>
                  </li>
                `
              )
              .join('')}
          </ol>
        `
        : '';

    const highlightItems = (project.highlights || [])
      .map((h) => {
        const colonIdx = h.indexOf(':');
        if (colonIdx > 0 && colonIdx < 56) {
          const lead = h.slice(0, colonIdx + 1);
          const rest = h.slice(colonIdx + 1).trim();
          return `<li><strong>${escapeHtml(lead)}</strong> ${escapeHtml(rest)}</li>`;
        }
        return `<li>${escapeHtml(h)}</li>`;
      })
      .join('');

    const capSkillsSet = new Set((DATA.capabilityRows || []).flatMap((r) => r.skills));
    const skillGroupsHtml = (project.skillGroups || [])
      .map(
        (grp) => `
          <div class="skill-group-card">
            <div class="skill-group-name">${escapeHtml(grp.group)}</div>
            <div class="skill-chips">
              ${grp.items
                .map((item) =>
                  capSkillsSet.has(item)
                    ? `<a class="skill-chip skill-chip--link" href="./skills.html?skill=${encodeURIComponent(item)}#capabilities">${escapeHtml(item)}</a>`
                    : `<span class="skill-chip">${escapeHtml(item)}</span>`
                )
                .join('')}
            </div>
          </div>
        `
      )
      .join('');

    const headerMod = project.category === 'gamedev' ? 'gamedev' : project.category;

    root.innerHTML = `
      <section class="page-header page-header--${escapeHtml(headerMod)}">
        <div class="container">
          <div class="breadcrumb-row">
            <a href="./index.html">Home</a>
            <span>/</span>
            <span>${escapeHtml(cat ? cat.shortLabel : project.category)}</span>
            <span>/</span>
            <span>${escapeHtml(project.shortTitle || project.title)}</span>
          </div>

          <div class="project-hero-top">
            <span class="sys-pill" data-cat="${escapeHtml(project.category)}">${escapeHtml(cat ? cat.shortLabel : project.category)}</span>
            <span class="live-dot-badge">${escapeHtml(project.liveHost)}</span>
          </div>

          <h1 class="page-title">${escapeHtml(project.title)}</h1>
          <p class="project-hero-subtitle">${escapeHtml(project.plainShortDesc || project.subtitle)}</p>

          <div class="project-hero-actions">
            <a class="btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
              Open Live Site ↗
            </a>
            ${extraLinksHtml}
            <a class="btn-secondary" href="#architecture">
              Technical Breakdown ↓
            </a>
            <a class="btn-secondary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>

          ${renderPlatformNote(project)}
          ${siblingBarHtml}
        </div>
      </section>

      <section class="section-band section-band--rose">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <div class="section-kicker">PLAIN-ENGLISH GUIDE · START HERE</div>
              <h2 class="section-title">What It Does &amp; <span class="serif-italic">How It Works</span></h2>
            </div>
            <p class="section-desc">
              A quick two-step explanation written for everyone—technical architecture and metrics are separated below.
            </p>
          </div>

          <article class="project-card is-spread reveal" data-project-id="${escapeHtml(project.id)}" data-category="${escapeHtml(project.category)}">
            <div class="preview-stage" data-cat="${escapeHtml(project.category)}">
              <div class="preview-stage-sticky">
                ${Visuals.renderPreviewStage(project)}
              </div>
            </div>
            <div class="card-content">
              <div class="plain-steps-stack">
                <section class="plain-step-card" aria-label="Step 1: What this project does">
                  <div class="plain-step-head">
                    <span class="plain-step-num">Step 01</span>
                    <span class="plain-step-kicker">What This Project Does</span>
                  </div>
                  <p class="plain-text">${escapeHtml(project.plainEnglish)}</p>
                </section>

                ${
                  wf
                    ? `
                      <section class="plain-step-card" aria-label="Step 2: How the workflow works">
                        <div class="plain-step-head">
                          <span class="plain-step-num">Step 02</span>
                          <span class="plain-step-kicker">How the Workflow Works</span>
                        </div>
                        <p class="plain-workflow-intro">${escapeHtml(wf.overview)}</p>
                        ${workflowStepsHtml}
                      </section>
                    `
                    : ''
                }
              </div>

              ${
                uxItems
                  ? `
                    <div class="detail-block">
                      <span class="plain-label">What You Experience</span>
                      <ul class="detail-list">${uxItems}</ul>
                    </div>
                  `
                  : ''
              }
              ${project.biomes ? Visuals.renderBiomeStrip(project.biomes) : ''}

              <div class="technical-jump-bar">
                <span>Want the technical breakdown, metrics, and system architecture?</span>
                <a href="#architecture" class="mini-btn live">Technical Details ↓</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="architecture" class="section-band section-band--mauve">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <div class="section-kicker">FOR TECHNICAL READERS · UNDER THE HOOD</div>
              <h2 class="section-title">Technical Breakdown &amp; <span class="serif-italic">Architecture</span></h2>
            </div>
            <p class="section-desc">${escapeHtml(project.summary)}</p>
          </div>

          <div class="arch-lab-card reveal">
            <div class="arch-lab-body">
              <div class="tech-stack-banner">
                <span class="plain-label">Technical Stack</span>
                <p class="tech-stack-line">${escapeHtml(project.subtitle)}</p>
              </div>

              ${renderCardMetrics(project)}
              ${project.dataBenchmark ? Visuals.renderDataBenchmark(project) : ''}
              ${project.inlinePipeline ? Visuals.renderInlinePipeline(project.inlinePipeline, project.category, `${project.title} pipeline`) : ''}

              ${
                project.keyChallenge
                  ? `
                    <div class="challenge-box">
                      <span class="plain-label">Key Challenge &amp; Technical Solution</span>
                      <p>${escapeHtml(project.keyChallenge)}</p>
                    </div>
                  `
                  : ''
              }
              ${project.originNote ? `<p class="tech-footnote">${escapeHtml(project.originNote)}</p>` : ''}

              <div>
                <div class="skill-group-name">Live Signal-Flow Architecture (Click any stage to inspect)</div>
                ${Visuals.renderArchitectureFlow(project)}
              </div>

              <div class="arch-two-col">
                <div>
                  <div class="skill-group-name">Engineering Highlights (${(project.highlights || []).length})</div>
                  <ul class="detail-list detail-list--tech">${highlightItems}</ul>
                </div>
                <div>
                  <div class="skill-group-name">Skills &amp; Stack</div>
                  <div class="skill-groups-stack">${skillGroupsHtml}</div>
                  <div style="margin-top: 0.9rem;">
                    <a href="./skills.html#capabilities" class="btn-secondary">Browse Full Skills Matrix →</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="page-turn-band">
        <div class="container page-turn-nav">
          <a href="${escapeHtml(prevLink.url)}" class="btn-secondary">${escapeHtml(prevLink.label)}</a>
          <a href="${escapeHtml(nextLink.url)}" class="btn-primary">${escapeHtml(nextLink.label)}</a>
        </div>
      </section>
    `;

    const nodes = root.querySelectorAll('[data-arch-idx]');
    const detailPanel = root.querySelector('#arch-detail-panel');
    nodes.forEach((btn) => {
      btn.addEventListener('click', () => {
        const node = project.architectureNodes[Number(btn.dataset.archIdx)];
        if (!node || !detailPanel) return;
        nodes.forEach((b) => {
          b.classList.remove('is-selected');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
        detailPanel.innerHTML = `<strong>${escapeHtml(node.title)} (${escapeHtml(node.tech)}):</strong> <span>${escapeHtml(node.detail)}</span>`;
      });
    });

    if (window.location.hash) {
      const targetEl = document.getElementById(window.location.hash.slice(1));
      if (targetEl) {
        window.setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }

  function renderCapabilityMatrix() {
    const matrixTableEl = document.getElementById('capability-matrix');
    if (!matrixTableEl) return;
    matrixTableEl.innerHTML = DATA.capabilityRows
      .map(
        (row) => `
          <div class="matrix-row reveal">
            <div>
              <div class="matrix-pillar-kicker">${escapeHtml(row.kicker)}</div>
              <div class="matrix-pillar-title">${escapeHtml(row.title)}</div>
            </div>
            <div class="matrix-skills-wrap">
              ${row.skills
                .map(
                  (skill) => `
                    <button
                      type="button"
                      class="skill-filter-btn"
                      data-skill-filter="${escapeHtml(skill)}"
                      aria-pressed="false"
                    >
                      ${escapeHtml(skill)}
                    </button>
                  `
                )
                .join('')}
            </div>
            <div class="matrix-proven-by">
              ${row.provenBy
                .map((code) => {
                  const p = DATA.projects.find((item) => item.code === code);
                  return p
                    ? `<button type="button" class="mini-btn" data-lab-project="${escapeHtml(p.id)}" title="Open ${escapeHtml(p.title)}">${escapeHtml(p.shortTitle || p.title)}</button>`
                    : '';
                })
                .join('')}
            </div>
          </div>
        `
      )
      .join('');
  }

  function applySkillFilter(skill) {
    activeSkillFilter = activeSkillFilter === skill ? null : skill;
    const banner = document.getElementById('active-skill-banner');
    const nameEl = document.getElementById('active-skill-name');
    const matchesEl = document.getElementById('active-skill-matches');

    document.querySelectorAll('[data-skill-filter]').forEach((btn) => {
      const match = btn.dataset.skillFilter === activeSkillFilter;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    if (!banner || !nameEl || !matchesEl) return;
    if (!activeSkillFilter) {
      banner.classList.remove('is-visible');
      matchesEl.innerHTML = '';
      return;
    }

    const matching = DATA.projects.filter((p) => p.skills.includes(activeSkillFilter));
    nameEl.textContent = activeSkillFilter;
    matchesEl.innerHTML = matching
      .map(
        (p) =>
          `<button type="button" class="mini-btn live" data-lab-project="${escapeHtml(p.id)}">${escapeHtml(p.shortTitle || p.title)}</button>`
      )
      .join(' ');
    banner.classList.add('is-visible');
  }

  function renderOtherSkillsFilters() {
    const filtersEl = document.getElementById('other-skills-filters');
    if (!filtersEl || !DATA.otherSkillGroups || !DATA.otherSkills) return;

    filtersEl.innerHTML = DATA.otherSkillGroups
      .map((grp) => {
        const count =
          grp.id === 'all'
            ? DATA.otherSkills.length
            : DATA.otherSkills.filter((item) => item.group === grp.id).length;
        const isActive = grp.id === activeOtherSkillGroup;
        return `
          <button
            type="button"
            class="arch-sys-pill other-skills-filter-btn${isActive ? ' is-selected' : ''}"
            data-other-skill-group="${escapeHtml(grp.id)}"
            aria-pressed="${isActive ? 'true' : 'false'}"
          >
            <span>${escapeHtml(grp.label)}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderOtherSkills(useReveal = true) {
    const gridEl = document.getElementById('other-skills-grid');
    if (!gridEl || !DATA.otherSkills) return;

    const visibleItems =
      activeOtherSkillGroup === 'all'
        ? DATA.otherSkills
        : DATA.otherSkills.filter((item) => item.group === activeOtherSkillGroup);

    const revealClass = useReveal ? ' reveal' : '';

    gridEl.innerHTML = visibleItems
      .map(
        (item) => `
          <article id="other-skill-${escapeHtml(item.id)}" class="other-skill-card${revealClass}" data-accent="${escapeHtml(item.accent)}">
            <div class="thought-subcard-kicker">${escapeHtml(item.kicker)}</div>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <p class="card-summary">${escapeHtml(item.summary)}</p>
            <div class="skill-chips">
              ${item.tags.map((tag) => `<span class="skill-chip">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </article>
        `
      )
      .join('');
  }

  function renderLanguagesAndInterests() {
    const gridEl = document.getElementById('languages-interests-grid');
    if (!gridEl) return;

    const languagesCard = DATA.languages
      ? `
          <article class="other-skill-card reveal" data-accent="data">
            <div class="thought-subcard-kicker">Spoken &amp; Written Languages</div>
            <h3 class="card-title">Bilingual Communication</h3>
            <p class="card-summary">Clear written and verbal communication across English and Spanish, plus foundational French.</p>
            <ul class="languages-list">
              ${DATA.languages
                .map(
                  (lang) => `
                    <li class="language-row">
                      <div>
                        <div class="language-name">${escapeHtml(lang.name)}</div>
                        <div class="language-detail">${escapeHtml(lang.detail)}</div>
                      </div>
                      <span class="language-badge">${escapeHtml(lang.level)}</span>
                    </li>
                  `
                )
                .join('')}
            </ul>
          </article>
        `
      : '';

    const interests = DATA.additionalInterests;
    const interestsCard = interests
      ? `
          <article class="other-skill-card reveal" data-accent="game">
            <div class="thought-subcard-kicker">${escapeHtml(interests.kicker)}</div>
            <h3 class="card-title">${escapeHtml(interests.title)}</h3>
            <p class="card-summary">${escapeHtml(interests.summary)}</p>
            <div class="skill-chips">
              ${interests.tags.map((tag) => `<span class="skill-chip">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </article>
        `
      : '';

    gridEl.innerHTML = `${languagesCard}${interestsCard}`;
  }

  function renderSkillsPage() {
    renderCapabilityMatrix();
    renderOtherSkillsFilters();
    renderOtherSkills(true);
    renderLanguagesAndInterests();

    const params = new URLSearchParams(window.location.search);
    const requestedSkill = params.get('skill');
    if (requestedSkill) {
      const allSkills = (DATA.capabilityRows || []).flatMap((r) => r.skills);
      if (allSkills.includes(requestedSkill)) {
        applySkillFilter(requestedSkill);
        window.setTimeout(() => {
          document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
    }

    if (window.location.hash) {
      const targetEl = document.getElementById(window.location.hash.slice(1));
      if (targetEl) {
        window.setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }

  /* ══ PAGE 6: THOUGHTS ON AI ══ */
  function renderThoughtSubBlock(topic) {
    if (topic.terminologyShift && topic.terminologyShift.length) {
      return `
        <div class="thought-radar-grid" aria-label="AI terminology and perspective shift">
          ${topic.terminologyShift
            .map(
              (c) => `
                <div class="thought-subcard">
                  <span class="thought-subcard-kicker">${escapeHtml(c.status)}</span>
                  <div class="thought-subcard-title">${escapeHtml(c.name)}</div>
                  <p class="thought-subcard-body">${escapeHtml(c.note)}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `;
    }

    if (topic.radarCards && topic.radarCards.length) {
      return `
        <div class="thought-radar-grid" aria-label="Models in active workflow and watchlist">
          ${topic.radarCards
            .map(
              (c) => `
                <div class="thought-subcard">
                  <span class="thought-subcard-kicker">${escapeHtml(c.status)}</span>
                  <div class="thought-subcard-title">${escapeHtml(c.name)}</div>
                  <p class="thought-subcard-body">${escapeHtml(c.note)}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `;
    }

    if (topic.comparisonTiers && topic.comparisonTiers.length) {
      return `
        <div class="thought-tiers-grid" aria-label="Model economics tiers">
          ${topic.comparisonTiers
            .map(
              (tier) => `
                <div class="thought-subcard">
                  <span class="thought-subcard-kicker">${escapeHtml(tier.edge)}</span>
                  <div class="thought-subcard-title">${escapeHtml(tier.tier)}</div>
                  <p class="thought-subcard-body">${escapeHtml(tier.fit)}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `;
    }

    if (topic.pillars && topic.pillars.length) {
      return `
        <div class="thought-pillars-grid" aria-label="Frameworks and cloud computing pillars">
          ${topic.pillars
            .map(
              (p) => `
                <div class="thought-subcard">
                  <div class="thought-subcard-title">${escapeHtml(p.label)}</div>
                  <p class="thought-subcard-body">${escapeHtml(p.summary)}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `;
    }

    return '';
  }

  function renderEvolutionInteractiveBody() {
    const bodyEl = document.getElementById('evolution-card-body');
    const thoughts = DATA.aiThoughts;
    if (!bodyEl || !thoughts || !thoughts.evolutionTopic) return;

    const stages = thoughts.evolutionTopic.stages || [];
    const selected = stages.find((s) => s.id === activeEvolutionStageId) || stages[0];
    if (!selected) return;

    const pipelineHtml = stages
      .map((st, idx) => {
        const isSelected = !showAllEvolutionStages && st.id === selected.id;
        const conduit = idx < stages.length - 1 ? `<div class="arch-conduit" aria-hidden="true"></div>` : '';
        return `
          <button
            type="button"
            class="evolution-node${isSelected ? ' is-selected' : ''}"
            data-evo-stage="${escapeHtml(st.id)}"
            aria-pressed="${isSelected ? 'true' : 'false'}"
          >
            <span class="arch-step">${escapeHtml(st.step)}</span>
            <span class="arch-node-title">${escapeHtml(st.title)}</span>
            <span class="arch-node-tech">${escapeHtml(st.shortSub)}</span>
          </button>
          ${conduit}
        `;
      })
      .join('');

    const detailHtml = showAllEvolutionStages
      ? `
        <div class="evolution-all-grid">
          ${stages
            .map(
              (st) => `
                <div class="evolution-all-row">
                  <div class="evolution-all-head">
                    <span class="arch-step">${escapeHtml(st.step)}</span>
                    <h4>${escapeHtml(st.title)}</h4>
                    <span class="arch-node-tech">${escapeHtml(st.shortSub)}</span>
                  </div>
                  <div class="evolution-detail-grid">
                    <div class="evo-panel">
                      <span class="plain-label">In Plain English</span>
                      <p>${escapeHtml(st.plainEnglish)}</p>
                    </div>
                    <div class="evo-panel">
                      <span class="plain-label">Under the Hood</span>
                      <p>${escapeHtml(st.technical)}</p>
                    </div>
                    <div class="evo-panel evo-panel--take">
                      <span class="plain-label">My Take</span>
                      <p>${escapeHtml(st.takeaway)}</p>
                    </div>
                  </div>
                </div>
              `
            )
            .join('')}
        </div>
      `
      : `
        <div class="evolution-detail-wrap">
          <div class="evolution-detail-head">
            <span class="arch-step">${escapeHtml(selected.step)}</span>
            <h3>${escapeHtml(selected.title)}</h3>
            <span class="arch-node-tech">${escapeHtml(selected.shortSub)}</span>
          </div>
          <div class="evolution-detail-grid">
            <div class="evo-panel">
              <span class="plain-label">In Plain English</span>
              <p>${escapeHtml(selected.plainEnglish)}</p>
            </div>
            <div class="evo-panel">
              <span class="plain-label">Under the Hood</span>
              <p>${escapeHtml(selected.technical)}</p>
            </div>
            <div class="evo-panel evo-panel--take">
              <span class="plain-label">My Take</span>
              <p>${escapeHtml(selected.takeaway)}</p>
            </div>
          </div>
        </div>
      `;

    bodyEl.innerHTML = `
      <div class="evolution-topbar">
        <span class="skill-group-name" style="margin-bottom:0;">
          ${showAllEvolutionStages ? 'Showing all 5 eras side by side' : 'Click any era to inspect in plain English & under the hood'}
        </span>
        <button
          type="button"
          class="mini-btn${showAllEvolutionStages ? ' live' : ''}"
          data-toggle-all-eras
          aria-pressed="${showAllEvolutionStages ? 'true' : 'false'}"
        >
          ${showAllEvolutionStages ? 'Switch to Interactive View' : 'Show All 5 Eras'}
        </button>
      </div>
      <div class="evolution-pipeline" role="group" aria-label="Five eras of modern AI">
        ${pipelineHtml}
      </div>
      ${detailHtml}
    `;
  }

  function renderEvolutionSection() {
    const evoRoot = document.getElementById('thoughts-evolution-root');
    const thoughts = DATA.aiThoughts;
    if (!evoRoot || !thoughts || !thoughts.evolutionTopic) return;

    const evo = thoughts.evolutionTopic;
    evoRoot.innerHTML = `
      <div class="section-header reveal" style="margin-bottom:1.5rem;">
        <div>
          <div class="section-kicker" style="color: var(--accent-game);">TOPIC ${escapeHtml(evo.num)} · ${escapeHtml(evo.kicker)}</div>
          <h2 class="section-title">Understanding the <span class="serif-italic">History of AI</span></h2>
        </div>
        <p class="section-desc">${escapeHtml(evo.preview)}</p>
      </div>

      <article class="thought-card reveal" data-accent="${escapeHtml(evo.accent)}" style="margin-bottom:1.65rem;">
        <div class="plain-english-box">
          <span class="plain-label">In Plain English</span>
          <p class="plain-text">${escapeHtml(evo.tldr)}</p>
        </div>
        <div class="thought-prose">
          ${evo.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>
      </article>

      <div class="evolution-card reveal">
        <div id="evolution-card-body" class="evolution-card-body"></div>
      </div>
    `;

    renderEvolutionInteractiveBody();
  }

  function wireThoughtsScrollSpy() {
    const sections = Array.from(document.querySelectorAll('[data-thought-section]'));
    const tocLinks = Array.from(document.querySelectorAll('[data-toc-target]'));
    if (!sections.length || !tocLinks.length || !('IntersectionObserver' in window)) return;

    const setActive = (id) => {
      tocLinks.forEach((link) => {
        const match = link.dataset.tocTarget === id;
        link.classList.toggle('is-active', match);
        if (match) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActive(visible[0].target.dataset.thoughtSection);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => io.observe(sec));
  }

  function renderThoughtsPage() {
    const thoughts = DATA.aiThoughts;
    if (!thoughts) return;

    const params = new URLSearchParams(window.location.search);
    const requestedStage = params.get('stage');
    if (
      requestedStage &&
      thoughts.evolutionTopic &&
      thoughts.evolutionTopic.stages.some((s) => s.id === requestedStage)
    ) {
      activeEvolutionStageId = requestedStage;
      showAllEvolutionStages = false;
    }

    const pulseStripEl = document.getElementById('thoughts-pulse-strip');
    if (pulseStripEl) {
      pulseStripEl.innerHTML = thoughts.pulseMeta
        .map(
          (m) => `
            <div class="pulse-pill">
              <span class="pulse-lbl">${escapeHtml(m.label)}</span>
              <span class="pulse-val">${escapeHtml(m.value)}</span>
            </div>
          `
        )
        .join('');
    }

    const topicsRoot = document.getElementById('thoughts-topics-root');
    if (topicsRoot) {
      const allTopics = [...thoughts.topics, thoughts.evolutionTopic];
      topicsRoot.innerHTML = `
        <div class="thoughts-layout">
          <aside class="thoughts-toc" aria-label="Thoughts on AI topics">
            <div class="thoughts-toc-card">
              <div class="skill-group-name">Topics (${allTopics.length})</div>
              <nav class="thoughts-toc-list">
                ${allTopics
                  .map(
                    (t, idx) => `
                      <a
                        href="#topic-${escapeHtml(t.id)}"
                        class="thoughts-toc-link${idx === 0 ? ' is-active' : ''}"
                        data-toc-target="${escapeHtml(t.id)}"
                      >
                        <span class="toc-num">${escapeHtml(t.num)}</span>
                        <span>${escapeHtml(t.shortTitle)}</span>
                      </a>
                    `
                  )
                  .join('')}
              </nav>
              <div class="thoughts-toc-pulse">
                <div class="skill-group-name" style="margin-bottom:0.45rem;">Current AI Radar</div>
                <div class="toc-radar-row"><span>Current</span><strong>Neon &amp; Astra</strong></div>
                <div class="toc-radar-row"><span>Recent Past</span><strong>Opus 5.5 &amp; DeepSeek-V4.1-Flash-1017</strong></div>
                <div class="toc-radar-row"><span>Watching</span><strong>Opus 5.6</strong></div>
              </div>
            </div>
          </aside>

          <div class="thoughts-stream">
            ${thoughts.topics
              .map(
                (topic) => `
                  <article
                    id="topic-${escapeHtml(topic.id)}"
                    data-thought-section="${escapeHtml(topic.id)}"
                    class="thought-card reveal"
                    data-accent="${escapeHtml(topic.accent)}"
                  >
                    <div class="thought-card-head">
                      <span class="thought-num">${escapeHtml(topic.num)}</span>
                      <span class="sys-pill" data-cat="${escapeHtml(topic.accent === 'game' ? 'gamedev' : topic.accent)}">${escapeHtml(topic.kicker)}</span>
                    </div>
                    <h2 class="thought-title">${escapeHtml(topic.title)}</h2>
                    <div class="plain-english-box">
                      <span class="plain-label">In Plain English</span>
                      <p class="plain-text">${escapeHtml(topic.tldr)}</p>
                    </div>
                    <div class="thought-prose">
                      ${topic.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                    </div>
                    ${renderThoughtSubBlock(topic)}
                    ${
                      topic.relatedProjectId
                        ? `
                          <div class="thought-related-wrap">
                            <a href="${escapeHtml(getProjectUrl(topic.relatedProjectId, '#architecture'))}" class="thought-related-link">
                              ${escapeHtml(topic.relatedLabel)}
                            </a>
                          </div>
                        `
                        : ''
                    }
                  </article>
                `
              )
              .join('')}
          </div>
        </div>
      `;
    }

    renderEvolutionSection();
    wireThoughtsScrollSpy();

    if (window.location.hash) {
      const targetEl = document.getElementById(window.location.hash.slice(1));
      if (targetEl) {
        window.setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }

  /* ══ CARD MULTI-SHOT GALLERY SWITCHER ══ */
  function setGalleryIndex(stackEl, nextIdx) {
    if (!stackEl) return;
    const project = DATA.projects.find((p) => p.id === stackEl.dataset.galleryProject);
    const images = project && project.media && project.media.images;
    if (!images || !images.length) return;

    const total = images.length;
    const idx = ((nextIdx % total) + total) % total;
    const imgData = images[idx];

    stackEl.dataset.galleryIndex = String(idx);
    const mainImg = stackEl.querySelector('[data-gallery-main-img]');
    const captionEl = stackEl.querySelector('[data-gallery-caption]');
    const badgeEl = stackEl.querySelector('[data-gallery-badge]');
    const shotBtn = stackEl.querySelector('[data-lightbox-type="gallery"]');

    if (mainImg) {
      mainImg.src = imgData.src;
      mainImg.alt = `${project.title} — ${imgData.label}`;
    }
    if (captionEl) {
      const idxPad = String(idx + 1).padStart(2, '0');
      const totalPad = String(total).padStart(2, '0');
      captionEl.textContent = `${idxPad} / ${totalPad} · ${imgData.label}`;
      captionEl.title = imgData.label;
    }
    if (badgeEl) {
      badgeEl.textContent = `${idx + 1} / ${total} · ${imgData.shortLabel}`;
    }
    if (shotBtn) {
      shotBtn.dataset.lightboxIndex = String(idx);
    }

    stackEl.querySelectorAll('[data-gallery-select]').forEach((btn) => {
      const isMatch = Number(btn.dataset.gallerySelect) === idx;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  /* ══ HD VIDEO & IMAGE GALLERY LIGHTBOX ══ */
  function renderLightboxGallerySlide() {
    if (!currentLightboxGallery || !lightboxMediaWrap || !lightboxTitle) return;
    const { project, images, index } = currentLightboxGallery;
    const total = images.length;
    const safeIdx = ((index % total) + total) % total;
    currentLightboxGallery.index = safeIdx;
    const img = images[safeIdx];

    const fitClass = project.media && project.media.imageFit === 'contain' ? ' class="is-contain"' : '';

    lightboxTitle.textContent = `${project.title} — ${img.label}`;
    lightboxMediaWrap.innerHTML = `
      <img${fitClass} src="${escapeHtml(img.src)}" alt="${escapeHtml(project.title + ' — ' + img.label)}" />
      <div class="lightbox-gallery-bar">
        <button type="button" class="mini-btn" data-lb-gallery-step="-1" aria-label="Previous gallery image">← Prev</button>
        <div class="lightbox-gallery-pills" role="group" aria-label="Select screenshot">
          ${images
            .map(
              (item, i) => `
                <button
                  type="button"
                  class="lightbox-gallery-pill${i === safeIdx ? ' is-active' : ''}"
                  data-lb-gallery-select="${i}"
                  aria-pressed="${i === safeIdx ? 'true' : 'false'}"
                >
                  ${i + 1} / ${total} · ${escapeHtml(item.shortLabel)}
                </button>
              `
            )
            .join('')}
        </div>
        <button type="button" class="mini-btn" data-lb-gallery-step="1" aria-label="Next gallery image">Next →</button>
      </div>
    `;
  }

  function openGalleryLightbox(projectId, startIndex = 0) {
    const project = DATA.projects.find((p) => p.id === projectId);
    const images = project && project.media && project.media.images;
    if (!project || !images || !images.length || !lightboxBackdrop || !lightboxLiveLink) return;

    currentLightboxVideo = null;
    currentLightboxGallery = { project, images, index: startIndex };
    lightboxLiveLink.href = project.liveUrl || '#';
    if (lightboxReplayBtn) lightboxReplayBtn.style.display = 'none';
    renderLightboxGallerySlide();

    lightboxBackdrop.classList.add('is-open');
    lightboxBackdrop.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('modal-open');
  }

  function openLightbox(type, src, title, liveUrl, posterSrc) {
    if (!lightboxBackdrop || !lightboxMediaWrap || !lightboxTitle || !lightboxLiveLink) return;
    lightboxTitle.textContent = title || 'Preview';
    lightboxLiveLink.href = liveUrl || '#';
    currentLightboxVideo = null;
    currentLightboxGallery = null;

    if (type === 'video') {
      lightboxMediaWrap.innerHTML = `
        <video id="lightbox-video-el" controls muted playsinline autoplay poster="${escapeHtml(posterSrc || '')}">
          <source src="${escapeHtml(src)}" type="video/mp4" />
        </video>
      `;
      currentLightboxVideo = document.getElementById('lightbox-video-el');
      if (currentLightboxVideo) currentLightboxVideo.loop = false;
      if (lightboxReplayBtn) lightboxReplayBtn.style.display = 'inline-flex';
    } else {
      lightboxMediaWrap.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(title || 'Preview')}" />`;
      if (lightboxReplayBtn) lightboxReplayBtn.style.display = 'none';
    }

    lightboxBackdrop.classList.add('is-open');
    lightboxBackdrop.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('modal-open');
  }

  function closeLightbox() {
    if (!lightboxBackdrop) return;
    if (currentLightboxVideo && !currentLightboxVideo.paused) {
      currentLightboxVideo.pause();
    }
    if (lightboxMediaWrap) lightboxMediaWrap.innerHTML = '';
    currentLightboxVideo = null;
    currentLightboxGallery = null;
    lightboxBackdrop.classList.remove('is-open');
    lightboxBackdrop.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('modal-open');
  }

  /* ══ CROSS-PAGE COMMAND PALETTE (CMD+K) ══ */
  function buildCommandItems(query) {
    const q = (query || '').trim().toLowerCase();
    const items = [];

    DATA.pages.forEach((pg) => {
      items.push({
        kind: 'Page',
        title: `Go to ${pg.label}`,
        sub: pg.url.replace('./', '/'),
        search: `page go to ${pg.label}`.toLowerCase(),
        run: () => {
          window.location.href = pg.url;
        },
      });
    });

    DATA.projects.forEach((p) => {
      items.push({
        kind: 'Project',
        title: p.title,
        sub: p.plainShortDesc || p.badge,
        search: `${p.title} ${p.shortTitle || ''} ${p.plainShortDesc || ''} ${p.code} ${p.badge} ${p.liveHost} ${p.skills.join(' ')} ${(p.skillGroups || []).flatMap((g) => g.items).join(' ')} ${p.originNote || ''}`.toLowerCase(),
        run: () => {
          window.location.href = getProjectUrl(p);
        },
      });
      items.push({
        kind: 'Site ↗',
        title: `Open Live Site: ${p.shortTitle || p.title}`,
        sub: p.liveUrl,
        search: `open site live ${p.title} ${p.shortTitle || ''} ${p.liveUrl}`.toLowerCase(),
        run: () => window.open(p.liveUrl, '_blank', 'noopener,noreferrer'),
      });
    });

    if (DATA.aiThoughts) {
      const allThoughtTopics = [...DATA.aiThoughts.topics, DATA.aiThoughts.evolutionTopic];
      allThoughtTopics.forEach((t) => {
        items.push({
          kind: `AI ${t.num}`,
          title: `Thoughts on AI: ${t.title}`,
          sub: t.tldr.slice(0, 72) + (t.tldr.length > 72 ? '...' : ''),
          search: `thoughts ai ${t.title} ${t.shortTitle} ${t.kicker} ${t.tldr} ${t.searchTags || ''}`.toLowerCase(),
          run: () => {
            if (currentPage === 'thoughts') {
              document.getElementById(`topic-${t.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.location.href = `./ai-thoughts.html#topic-${encodeURIComponent(t.id)}`;
            }
          },
        });
      });

      (DATA.aiThoughts.evolutionTopic.stages || []).forEach((st) => {
        items.push({
          kind: 'AI Era',
          title: `History of AI: ${st.title}`,
          sub: `${st.step} · ${st.shortSub}`,
          search: `history evolution ai ${st.title} ${st.shortSub} ${st.plainEnglish} ${st.technical}`.toLowerCase(),
          run: () => {
            if (currentPage === 'thoughts') {
              activeEvolutionStageId = st.id;
              showAllEvolutionStages = false;
              renderEvolutionInteractiveBody();
              document.getElementById('topic-ai-evolution')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.location.href = `./ai-thoughts.html?stage=${encodeURIComponent(st.id)}#topic-ai-evolution`;
            }
          },
        });
      });
    }

    if (DATA.capabilityRows) {
      const seenCapSkills = new Set();
      DATA.capabilityRows.forEach((row) => {
        const provenNames = row.provenBy
          .map((code) => {
            const proj = DATA.projects.find((item) => item.code === code);
            return proj ? (proj.shortTitle || proj.title) : code;
          })
          .join(', ');
        row.skills.forEach((skill) => {
          if (seenCapSkills.has(skill)) return;
          seenCapSkills.add(skill);
          items.push({
            kind: 'Skill',
            title: `Verified Skill: ${skill}`,
            sub: `${row.title} · Proven in ${provenNames}`,
            search: `skill verified production capability ${row.title} ${skill} ${provenNames}`.toLowerCase(),
            run: () => {
              if (currentPage === 'skills') {
                if (activeSkillFilter !== skill) applySkillFilter(skill);
                document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                window.location.href = `./skills.html?skill=${encodeURIComponent(skill)}#capabilities`;
              }
            },
          });
        });
      });
    }

    if (DATA.otherSkills) {
      DATA.otherSkills.forEach((item) => {
        items.push({
          kind: 'Skill',
          title: `Other Skills: ${item.title}`,
          sub: item.summary.slice(0, 72) + (item.summary.length > 72 ? '...' : ''),
          search: `other skills ${item.group || ''} ${item.kicker} ${item.title} ${item.summary} ${item.tags.join(' ')}`.toLowerCase(),
          run: () => {
            if (currentPage === 'skills') {
              if (activeOtherSkillGroup !== 'all' && activeOtherSkillGroup !== item.group) {
                activeOtherSkillGroup = 'all';
                renderOtherSkillsFilters();
                renderOtherSkills(false);
              }
              document.getElementById(`other-skill-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.location.href = `./skills.html#other-skill-${encodeURIComponent(item.id)}`;
            }
          },
        });
      });
    }

    if (DATA.languages && DATA.languages.length) {
      items.push({
        kind: 'Language',
        title: `Languages: ${DATA.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}`,
        sub: 'Spoken and written languages',
        search: `languages bilingual ${DATA.languages.map((l) => `${l.name} ${l.level} ${l.detail}`).join(' ')}`.toLowerCase(),
        run: () => {
          if (currentPage === 'skills') {
            document.getElementById('languages-interests')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.location.href = './skills.html#languages-interests';
          }
        },
      });
    }

    if (DATA.additionalInterests) {
      const ai = DATA.additionalInterests;
      items.push({
        kind: 'Interest',
        title: `Interests: ${ai.tags.join(', ')}`,
        sub: ai.summary.slice(0, 72) + (ai.summary.length > 72 ? '...' : ''),
        search: `interests exploration ${ai.kicker} ${ai.title} ${ai.summary} ${ai.tags.join(' ')}`.toLowerCase(),
        run: () => {
          if (currentPage === 'skills') {
            document.getElementById('languages-interests')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.location.href = './skills.html#languages-interests';
          }
        },
      });
    }

    items.push(
      {
        kind: 'Action',
        title: 'Replay Animated Intro',
        sub: 'Trigger the opaque 24h gated slogan intro',
        search: 'replay intro slogan animation',
        run: () => window.Portfolio.Intro && window.Portfolio.Intro.play(),
      },
      {
        kind: 'Action',
        title: `Copy Email (${DATA.profile.email})`,
        sub: 'Copy contact address',
        search: 'copy email contact',
        run: () => copyEmail(),
      }
    );

    if (!q) return items;
    return items.filter((item) => item.search.includes(q));
  }

  function renderCmdResults(query) {
    if (!cmdResults) return;
    const matches = buildCommandItems(query);
    if (!matches.length) {
      cmdResults.innerHTML = `<div class="cmd-item"><span class="cmd-item-sub">No matching pages, systems, or skills.</span></div>`;
      return;
    }

    cmdResults.innerHTML = matches
      .map(
        (m, idx) => `
          <button type="button" class="cmd-item${idx === 0 ? ' is-selected' : ''}" data-cmd-idx="${idx}">
            <div>
              <div class="cmd-item-title">${escapeHtml(m.title)}</div>
              <div class="cmd-item-sub">${escapeHtml(m.sub)}</div>
            </div>
            <span class="cmd-item-kind">${escapeHtml(m.kind)}</span>
          </button>
        `
      )
      .join('');

    cmdResults.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = matches[Number(btn.dataset.cmdIdx)];
        closeCmdPalette();
        if (item) item.run();
      });
    });
  }

  function openCmdPalette() {
    if (!cmdBackdrop || !cmdInput) return;
    cmdBackdrop.classList.add('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    cmdInput.value = '';
    renderCmdResults('');
    window.setTimeout(() => cmdInput.focus(), 20);
  }

  function closeCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
  }

  /* ══ SCROLL REVEAL & METRICS COUNT-UP ══ */
  function wireAnimations() {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      document.querySelectorAll('[data-count-to]').forEach((el) => {
        const target = Number(el.dataset.countTo);
        const suffix = el.dataset.countSuffix || '';
        const pad = Number(el.dataset.countPad) || 0;
        const duration = 1100;
        const start = performance.now();
        function step(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.round(target * eased);
          const txt = pad ? String(val).padStart(pad, '0') : val.toLocaleString('en-US');
          el.textContent = `${txt}${suffix}`;
          if (p < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
      });
    }
  }

  /* ══ GLOBAL EVENT WIRING ══ */
  function wireEvents() {
    document.addEventListener('click', (e) => {
      const toggleVideoBtn = e.target.closest('[data-toggle-video]');
      if (toggleVideoBtn) {
        const v = document.getElementById(`video-${toggleVideoBtn.dataset.toggleVideo}`);
        if (v) {
          if (v.paused || v.ended) {
            if (v.ended) v.currentTime = 0;
            v.play().catch(() => {});
          } else {
            v.pause();
          }
          updateVideoControls(v);
        }
        return;
      }

      const replayVideoBtn = e.target.closest('[data-replay-video]');
      if (replayVideoBtn) {
        const v = document.getElementById(`video-${replayVideoBtn.dataset.replayVideo}`);
        if (v) playVideoOnce(v, true);
        return;
      }

      const labPill = e.target.closest('[data-lab-project]');
      if (labPill) {
        window.location.href = getProjectUrl(labPill.dataset.labProject, '#architecture');
        return;
      }

      const otherSkillGroupBtn = e.target.closest('[data-other-skill-group]');
      if (otherSkillGroupBtn) {
        activeOtherSkillGroup = otherSkillGroupBtn.dataset.otherSkillGroup;
        renderOtherSkillsFilters();
        renderOtherSkills(false);
        return;
      }

      const skillBtn = e.target.closest('[data-skill-filter]');
      if (skillBtn) {
        applySkillFilter(skillBtn.dataset.skillFilter);
        return;
      }

      const evoStageBtn = e.target.closest('[data-evo-stage]');
      if (evoStageBtn) {
        activeEvolutionStageId = evoStageBtn.dataset.evoStage;
        showAllEvolutionStages = false;
        renderEvolutionInteractiveBody();
        return;
      }

      const toggleAllErasBtn = e.target.closest('[data-toggle-all-eras]');
      if (toggleAllErasBtn) {
        showAllEvolutionStages = !showAllEvolutionStages;
        renderEvolutionInteractiveBody();
        return;
      }

      const gallerySelectBtn = e.target.closest('[data-gallery-select]');
      if (gallerySelectBtn) {
        const stack = gallerySelectBtn.closest('[data-gallery-project]');
        setGalleryIndex(stack, Number(gallerySelectBtn.dataset.gallerySelect));
        return;
      }

      const galleryStepBtn = e.target.closest('[data-gallery-step]');
      if (galleryStepBtn) {
        const stack = galleryStepBtn.closest('[data-gallery-project]');
        if (stack) {
          const cur = Number(stack.dataset.galleryIndex) || 0;
          setGalleryIndex(stack, cur + Number(galleryStepBtn.dataset.galleryStep));
        }
        return;
      }

      const lbGallerySelectBtn = e.target.closest('[data-lb-gallery-select]');
      if (lbGallerySelectBtn && currentLightboxGallery) {
        currentLightboxGallery.index = Number(lbGallerySelectBtn.dataset.lbGallerySelect);
        renderLightboxGallerySlide();
        return;
      }

      const lbGalleryStepBtn = e.target.closest('[data-lb-gallery-step]');
      if (lbGalleryStepBtn && currentLightboxGallery) {
        currentLightboxGallery.index += Number(lbGalleryStepBtn.dataset.lbGalleryStep);
        renderLightboxGallerySlide();
        return;
      }

      const lbGalleryOpenBtn = e.target.closest('[data-lightbox-type="gallery"]');
      if (lbGalleryOpenBtn) {
        openGalleryLightbox(
          lbGalleryOpenBtn.dataset.lightboxProject,
          Number(lbGalleryOpenBtn.dataset.lightboxIndex) || 0
        );
        return;
      }

      const lbBtn = e.target.closest('[data-lightbox-src]');
      if (lbBtn) {
        openLightbox(
          lbBtn.dataset.lightboxType || 'image',
          lbBtn.dataset.lightboxSrc,
          lbBtn.dataset.lightboxTitle,
          lbBtn.dataset.lightboxLive,
          lbBtn.dataset.lightboxPoster
        );
        return;
      }

      const copyBtn = e.target.closest('[data-copy-email]');
      if (copyBtn) {
        copyEmail();
      }
    });

    const clearSkillBtn = document.getElementById('clear-skill-btn');
    if (clearSkillBtn) {
      clearSkillBtn.addEventListener('click', () => {
        if (activeSkillFilter) applySkillFilter(activeSkillFilter);
      });
    }

    if (lightboxReplayBtn) {
      lightboxReplayBtn.addEventListener('click', () => {
        if (currentLightboxVideo) {
          currentLightboxVideo.currentTime = 0;
          currentLightboxVideo.play().catch(() => {});
        }
      });
    }

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) {
      lightboxBackdrop.addEventListener('click', (e) => {
        if (e.target === lightboxBackdrop) closeLightbox();
      });
    }

    if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmdPalette);
    if (cmdBackdrop) {
      cmdBackdrop.addEventListener('click', (e) => {
        if (e.target === cmdBackdrop) closeCmdPalette();
      });
    }
    if (cmdInput) {
      cmdInput.addEventListener('input', () => renderCmdResults(cmdInput.value));
    }

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) closeCmdPalette();
        else openCmdPalette();
        return;
      }
      if (e.key === 'Escape') {
        if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) closeCmdPalette();
        else if (lightboxBackdrop && lightboxBackdrop.classList.contains('is-open')) closeLightbox();
        return;
      }
      if (lightboxBackdrop && lightboxBackdrop.classList.contains('is-open') && currentLightboxGallery) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          currentLightboxGallery.index -= 1;
          renderLightboxGallerySlide();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          currentLightboxGallery.index += 1;
          renderLightboxGallerySlide();
        }
      }
    });
  }

  function setupTopbarNav() {
    const wrap = document.querySelector('.topbar-nav-wrap');
    const nav = wrap && wrap.querySelector('.nav-links');
    if (!wrap || !nav) return;

    function createScrollCue(dir) {
      const isRight = dir === 'right';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nav-scroll-cue nav-scroll-cue--${dir}`;
      btn.setAttribute('aria-label', isRight ? 'Scroll navigation right' : 'Scroll navigation left');
      btn.tabIndex = -1;
      btn.innerHTML = isRight
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>';
      btn.addEventListener('click', () => {
        nav.scrollBy({ left: isRight ? 160 : -160, behavior: 'smooth' });
      });
      return btn;
    }

    const leftCue = wrap.querySelector('.nav-scroll-cue--left') || createScrollCue('left');
    const rightCue = wrap.querySelector('.nav-scroll-cue--right') || createScrollCue('right');
    if (!leftCue.isConnected) wrap.appendChild(leftCue);
    if (!rightCue.isConnected) wrap.appendChild(rightCue);

    let lastCanLeft = null;
    let lastCanRight = null;
    let fadeRaf = null;
    let resizeRaf = null;

    function updateNavScrollFades() {
      fadeRaf = null;
      const maxScroll = nav.scrollWidth - nav.clientWidth;
      const canLeft = maxScroll > 2 && nav.scrollLeft > 2;
      const canRight = maxScroll > 2 && nav.scrollLeft < maxScroll - 2;

      if (canLeft !== lastCanLeft) {
        wrap.classList.toggle('can-scroll-left', canLeft);
        leftCue.setAttribute('aria-hidden', canLeft ? 'false' : 'true');
        lastCanLeft = canLeft;
      }
      if (canRight !== lastCanRight) {
        wrap.classList.toggle('can-scroll-right', canRight);
        rightCue.setAttribute('aria-hidden', canRight ? 'false' : 'true');
        lastCanRight = canRight;
      }
    }

    function scheduleFadeUpdate() {
      if (fadeRaf !== null) return;
      fadeRaf = window.requestAnimationFrame(updateNavScrollFades);
    }

    function centerActiveNavLink() {
      const active = nav.querySelector('.nav-link.is-active');
      if (active && nav.scrollWidth > nav.clientWidth) {
        nav.scrollLeft = Math.max(0, active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2);
      }
      updateNavScrollFades();
    }

    nav.addEventListener('scroll', scheduleFadeUpdate, { passive: true });

    window.addEventListener(
      'resize',
      () => {
        if (resizeRaf !== null) return;
        resizeRaf = window.requestAnimationFrame(() => {
          resizeRaf = null;
          centerActiveNavLink();
        });
      },
      { passive: true }
    );

    centerActiveNavLink();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(centerActiveNavLink).catch(() => {});
    }
  }

  function setupProjectSubmenus() {
    const panel = document.getElementById('nav-submenu');
    const triggers = Array.from(document.querySelectorAll('[data-nav-menu]'));
    const topbar = document.querySelector('.topbar');
    if (!panel || !triggers.length || !topbar) return;

    const activeProjectId = currentPage === 'project' ? document.body.dataset.projectId : null;
    const activeProject = activeProjectId ? getProjectById(activeProjectId) : null;
    if (activeProject) {
      triggers.forEach((btn) => {
        if (btn.dataset.navMenu === activeProject.category) {
          btn.classList.add('is-active');
        }
      });
    }

    let openMenuCat = null;
    let activeTrigger = null;
    let closeTimer = null;

    function clearCloseTimer() {
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    }

    function positionSubmenu(triggerEl) {
      if (window.innerWidth <= 1120 || !triggerEl) {
        panel.style.left = '';
        return;
      }
      const rect = triggerEl.getBoundingClientRect();
      const panelWidth = Math.min(370, window.innerWidth - 32);
      const clampedLeft = Math.max(16, Math.min(rect.left, window.innerWidth - panelWidth - 16));
      panel.style.left = `${Math.round(clampedLeft)}px`;
    }

    function closeSubmenu() {
      clearCloseTimer();
      openMenuCat = null;
      activeTrigger = null;
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    }

    function openSubmenu(catId, triggerEl) {
      clearCloseTimer();
      const cat = DATA.categories.find((c) => c.id === catId);
      const projects = DATA.projects.filter((p) => p.category === catId);
      if (!cat || !projects.length) return;

      openMenuCat = catId;
      activeTrigger = triggerEl;

      triggers.forEach((btn) => {
        btn.setAttribute('aria-expanded', btn === triggerEl ? 'true' : 'false');
      });

      panel.dataset.cat = catId;
      panel.innerHTML = `
        <div class="nav-submenu-head">
          <div>
            <div class="nav-submenu-kicker">${escapeHtml(cat.kicker)}</div>
            <div class="nav-submenu-title">${escapeHtml(cat.shortLabel)}</div>
          </div>
          <span class="nav-submenu-count">${projects.length} ${projects.length === 1 ? 'Page' : 'Pages'}</span>
        </div>
        <div class="nav-submenu-list">
          ${projects
            .map((p) => {
              const isCur = p.id === activeProjectId;
              return `
                <a
                  href="${escapeHtml(getProjectUrl(p))}"
                  class="nav-submenu-item${isCur ? ' is-current' : ''}"
                  ${isCur ? 'aria-current="page"' : ''}
                >
                  <span class="nav-submenu-dot" data-cat="${escapeHtml(p.category)}" aria-hidden="true"></span>
                  <span class="nav-submenu-item-text">
                    <span class="nav-submenu-item-title">${escapeHtml(p.shortTitle || p.title)}</span>
                    <span class="nav-submenu-item-sub">${escapeHtml(p.plainShortDesc || p.badge)}</span>
                  </span>
                  <span class="nav-submenu-item-end">${isCur ? 'Current' : '→'}</span>
                </a>
              `;
            })
            .join('')}
        </div>
      `;

      positionSubmenu(triggerEl);
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
    }

    function scheduleClose() {
      clearCloseTimer();
      closeTimer = window.setTimeout(closeSubmenu, 180);
    }

    const canHover = () =>
      window.innerWidth > 1120 && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    triggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const catId = btn.dataset.navMenu;
        if (openMenuCat === catId) closeSubmenu();
        else openSubmenu(catId, btn);
      });

      btn.addEventListener('mouseenter', () => {
        if (!canHover()) return;
        openSubmenu(btn.dataset.navMenu, btn);
      });

      btn.addEventListener('mouseleave', () => {
        if (!canHover()) return;
        scheduleClose();
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (openMenuCat !== btn.dataset.navMenu) {
            openSubmenu(btn.dataset.navMenu, btn);
          }
          const firstLink = panel.querySelector('.nav-submenu-item');
          if (firstLink) firstLink.focus();
        }
      });
    });

    panel.addEventListener('mouseenter', () => {
      if (!canHover()) return;
      clearCloseTimer();
    });

    panel.addEventListener('mouseleave', () => {
      if (!canHover()) return;
      scheduleClose();
    });

    document.addEventListener('click', (e) => {
      if (!openMenuCat) return;
      if (!topbar.contains(e.target)) closeSubmenu();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && openMenuCat) {
        const triggerToFocus = activeTrigger;
        closeSubmenu();
        if (triggerToFocus) triggerToFocus.focus();
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (!openMenuCat) return;
        if (window.innerWidth <= 1120) panel.style.left = '';
        else positionSubmenu(activeTrigger);
      },
      { passive: true }
    );
  }

  /* ══ INIT PER PAGE ══ */
  if (currentPage === 'home') renderHomePage();
  else if (currentPage === 'project') renderProjectPage();
  else if (currentPage === 'skills') renderSkillsPage();
  else if (currentPage === 'thoughts') renderThoughtsPage();

  setupTopbarNav();
  setupProjectSubmenus();

  wireAnimations();
  wireNonLoopingVideos();
  wireEvents();
})();
