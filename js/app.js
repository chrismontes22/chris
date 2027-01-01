(() => {
  'use strict';

  const { DATA, Visuals } = window.Portfolio;
  if (!DATA || !Visuals) return;

  const currentPage = document.body.dataset.page || 'home';

  const PROJECT_THUMBS = {
    'ai-dogs': { src: './assets/previews/aidogs-scorecard.png', pos: 'center' },
    'nomad-atlas': { src: './assets/previews/nomadatlas-1.png', pos: 'top center' },
    techpulse: { src: './assets/previews/techpulse-1.png', pos: 'top center' },
    'bonk-meadow': { src: './assets/media/aigame1-poster.jpg', pos: 'center' },
    'deep-dungeons': { src: './assets/previews/ddbestiary-1.png', pos: 'top center' },
    upshot: { src: './assets/media/onlyuptps-poster.jpg', pos: 'center' },
  };

  const THEME_STORAGE_KEY = 'cm_portfolio_theme';
  const themeToggleBtn = document.getElementById('theme-toggle-btn');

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

  let activeProjectCategory = 'all';
  let activeSkillFilter = null;
  let skillsSearchQuery = '';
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
  let cmdMatchesCache = [];
  let cmdItemsIndexCache = null;
  let cmdSelectedIdx = 0;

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

  function getCategoryLabel(catId) {
    const cat = DATA.categories.find((c) => c.id === catId);
    return cat ? cat.shortLabel : catId;
  }

  function getCurrentTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function updateThemeToggleUi(theme) {
    if (!themeToggleBtn) return;
    const isDark = theme === 'dark';
    const nextLabel = isDark ? 'Switch to light mode' : 'Switch to night mode';
    themeToggleBtn.setAttribute('aria-label', nextLabel);
    themeToggleBtn.setAttribute('title', nextLabel);
    themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  }

  function applyTheme(theme, persist = true) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#2a2d35' : '#eff2f8');
    }
    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors cleanly
      }
    }
    updateThemeToggleUi(next);
  }

  function toggleTheme() {
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    showToast(next === 'dark' ? 'Switched to Night Mode' : 'Switched to Light Mode');
  }

  function setupThemeToggle() {
    updateThemeToggleUi(getCurrentTheme());
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', toggleTheme);
    }
  }

  function getWorkByCode(code) {
    return (
      DATA.projects.find((item) => item.code === code) ||
      (DATA.repoProjects || []).find((item) => item.code === code) ||
      null
    );
  }

  function wireOptionalLinkedIn() {
    const url = DATA.profile && DATA.profile.linkedin && DATA.profile.linkedin.trim();
    if (!url) return;

    const heroUtility = document.querySelector('.hero-utility-links');
    if (heroUtility && !heroUtility.querySelector('[data-linkedin-link]')) {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'inline-link';
      a.setAttribute('data-linkedin-link', 'true');
      a.textContent = 'LinkedIn ↗';
      heroUtility.appendChild(a);
    }

    const footerActions = document.querySelector('.footer-actions');
    if (footerActions && !footerActions.querySelector('[data-linkedin-link]')) {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'btn-secondary';
      a.setAttribute('data-linkedin-link', 'true');
      a.textContent = 'LinkedIn ↗';
      footerActions.appendChild(a);
    }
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

  function wireVideoElement(v) {
    if (!v || v.dataset.wired === 'true') return;
    v.dataset.wired = 'true';
    v.loop = false;
    v.addEventListener('play', () => updateVideoControls(v));
    v.addEventListener('pause', () => updateVideoControls(v));
    v.addEventListener('ended', () => updateVideoControls(v));
  }

  function wireNonLoopingVideos() {
    const videos = Array.from(document.querySelectorAll('video[data-autoplay-once="true"]'));
    if (!videos.length) return;

    videos.forEach(wireVideoElement);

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
  function renderHomeProjectsFilterBar() {
    const bar = document.getElementById('projects-filter-bar');
    if (!bar) return;

    const featured = DATA.projects.filter((p) => p.tier === 'featured');
    const featuredCats = DATA.categories
      .map((cat) => ({
        id: cat.id,
        label: cat.shortLabel,
        count: featured.filter((p) => p.category === cat.id).length,
      }))
      .filter((c) => c.count > 0);

    const options = [{ id: 'all', label: 'All Featured', count: featured.length }, ...featuredCats];

    bar.innerHTML = options
      .map((opt) => {
        const isActive = opt.id === activeProjectCategory;
        return `
          <button
            type="button"
            class="filter-pill${isActive ? ' is-active' : ''}"
            data-project-filter="${escapeHtml(opt.id)}"
            aria-pressed="${isActive ? 'true' : 'false'}"
          >
            <span>${escapeHtml(opt.label)}</span>
            <span class="filter-pill-count">${opt.count}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderHomeProjectsGrid(useReveal = true) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const featured = DATA.projects.filter((p) => p.tier === 'featured');
    const list =
      activeProjectCategory === 'all'
        ? featured
        : featured.filter((p) => p.category === activeProjectCategory);

    const revealClass = useReveal ? ' reveal' : '';

    grid.innerHTML = list
      .map((p) => {
        const thumb = PROJECT_THUMBS[p.id] || { src: './assets/previews/aidogs-scorecard.png', pos: 'top center' };
        const stat = p.metrics && p.metrics[0];
        return `
          <article class="project-tile${revealClass}" data-cat="${escapeHtml(p.category)}">
            <a href="${escapeHtml(getProjectUrl(p))}" class="project-tile-thumb" aria-label="View ${escapeHtml(p.shortTitle || p.title)}">
              <img
                src="${escapeHtml(thumb.src)}"
                alt="${escapeHtml(p.title)} preview"
                style="object-position: ${escapeHtml(thumb.pos)};"
                loading="lazy"
                decoding="async"
              />
            </a>
            <div class="project-tile-body">
              <div class="project-tile-meta">
                <span class="cat-badge" data-cat="${escapeHtml(p.category)}">
                  <i aria-hidden="true"></i>
                  <span>${escapeHtml(getCategoryLabel(p.category))}</span>
                </span>
                ${
                  stat
                    ? `<span class="project-tile-stat">${escapeHtml(stat.value)} · ${escapeHtml(stat.label)}</span>`
                    : ''
                }
              </div>
              <h3 class="project-tile-title">
                <a href="${escapeHtml(getProjectUrl(p))}">${escapeHtml(p.shortTitle || p.title)}</a>
              </h3>
              <p class="project-tile-desc">${escapeHtml(p.plainShortDesc || p.badge)}</p>
              <div class="project-tile-footer">
                <a href="${escapeHtml(getProjectUrl(p))}" class="project-tile-link">
                  <span>View Case Study</span>
                  <span aria-hidden="true">→</span>
                </a>
                ${
                  p.liveUrl
                    ? `<a
                        href="${escapeHtml(p.liveUrl)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-tile-live"
                        aria-label="Open ${escapeHtml(p.shortTitle || p.title)} live site"
                      >
                        Live ↗
                      </a>`
                    : ''
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderHomeRepoProjects() {
    const grid = document.getElementById('repo-projects-grid');
    if (!grid) return;

    const etfProject = DATA.projects.find((p) => p.id === 'etf-analysis');
    const sc = etfProject && etfProject.sqlShowcase;
    const moneySandbox = (DATA.repoProjects || []).find((r) => r.id === 'money-sandbox');

    const etfCardHtml = etfProject && sc
      ? `
        <article class="repo-card repo-card--featured-sql reveal" data-cat="${escapeHtml(etfProject.category)}">
          <div class="repo-card-head">
            <div>
              <div class="repo-card-badge">${escapeHtml(etfProject.badge)}</div>
              <h4 class="repo-card-title">
                <a href="${escapeHtml(getProjectUrl(etfProject))}">${escapeHtml(etfProject.title)}</a>
              </h4>
            </div>
            <span class="repo-card-code">${escapeHtml(etfProject.code)}</span>
          </div>
          <p class="repo-card-desc">${escapeHtml(etfProject.plainShortDesc)}</p>
          <div class="etf-mini-bars" aria-label="Worst adjusted intraday drops across 4 tech stocks">
            ${(sc.stocks || [])
              .map((st) => {
                const pctWidth = Math.min(100, (Math.abs(st.worstPct) / 60) * 100).toFixed(1);
                const isWipeout = st.worstPct <= -50;
                return `
                  <div class="etf-mini-bar-row">
                    <span class="etf-mini-ticker">${escapeHtml(st.ticker)}</span>
                    <div class="sql-bar-track" aria-hidden="true">
                      <div class="sql-bar-wipeout-line" style="left: 83.33%;"></div>
                      <div class="sql-bar-fill${isWipeout ? ' is-alert' : ''}" style="width: ${pctWidth}%;"></div>
                    </div>
                    <span class="etf-mini-val${isWipeout ? ' is-alert' : ''}">${escapeHtml(st.worstPct.toFixed(2))}%</span>
                  </div>
                `;
              })
              .join('')}
          </div>
          <div class="repo-decision-box">
            <span class="eyebrow-label">Key Finding</span>
            <p>Across 113+ combined stock-years (28,618 trading days, 1980–2024), only Apple during the 2000 dot-com crash touched -50% intraday—the single wipeout day for a 2x daily-reset ETF.</p>
          </div>
          <div class="repo-metrics-row">
            <div class="repo-metric-pill"><strong>28,618</strong><span>Trading Days</span></div>
            <div class="repo-metric-pill"><strong>1 Day</strong><span>Total Wipeout</span></div>
            <div class="repo-metric-pill"><strong>PostgreSQL · SQL</strong><span>Risk Query</span></div>
          </div>
          <div class="repo-card-footer">
            <a href="${escapeHtml(getProjectUrl(etfProject))}" class="btn-primary">
              Explore SQL Risk Study →
            </a>
            <a href="${escapeHtml(etfProject.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
              GitHub ↗
            </a>
          </div>
        </article>
      `
      : '';

    const moneyCardHtml = moneySandbox
      ? `
        <article class="repo-card reveal" data-cat="${escapeHtml(moneySandbox.category)}">
          <div class="repo-card-head">
            <div>
              <div class="repo-card-badge">${escapeHtml(moneySandbox.badge)}</div>
              <h4 class="repo-card-title">${escapeHtml(moneySandbox.title)}</h4>
            </div>
            <span class="repo-card-code">${escapeHtml(moneySandbox.code)}</span>
          </div>
          <p class="repo-card-desc">${escapeHtml(moneySandbox.plainShortDesc)}</p>
          <div class="repo-metrics-row">
            ${(moneySandbox.metrics || [])
              .map(
                (m) => `
                  <div class="repo-metric-pill">
                    <strong>${escapeHtml(m.value)}</strong>
                    <span>${escapeHtml(m.label)}</span>
                  </div>
                `
              )
              .join('')}
          </div>
          ${
            moneySandbox.chapters
              ? `<div class="chapter-strip" aria-label="9 interactive course chapters">
                  ${moneySandbox.chapters.map((ch) => `<span class="chapter-pill">${escapeHtml(ch)}</span>`).join('')}
                </div>`
              : ''
          }
          ${
            moneySandbox.decision
              ? `<div class="repo-decision-box"><span class="eyebrow-label">Key Decision</span><p>${escapeHtml(moneySandbox.decision)}</p></div>`
              : ''
          }
          <div class="skill-chips">
            ${(moneySandbox.skills || []).map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join('')}
          </div>
          <div class="repo-card-footer">
            ${
              moneySandbox.liveUrl
                ? `<a href="${escapeHtml(moneySandbox.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                    Open Live Site ↗
                  </a>`
                : ''
            }
            <a href="${escapeHtml(moneySandbox.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
              GitHub ↗
            </a>
          </div>
        </article>
      `
      : '';

    grid.innerHTML = `${etfCardHtml}${moneyCardHtml}`;
  }

  function renderHomeSecondaryProjects() {
    const grid = document.getElementById('secondary-projects-grid');
    if (!grid) return;

    const secondary = DATA.projects.filter((p) => p.tier === 'secondary');
    if (!secondary.length) return;

    grid.innerHTML = secondary
      .map((p) => {
        const thumb = PROJECT_THUMBS[p.id] || { src: './assets/previews/ddbestiary-1.png', pos: 'top center' };
        return `
          <article class="secondary-card reveal" data-cat="${escapeHtml(p.category)}">
            <a href="${escapeHtml(getProjectUrl(p))}" class="secondary-card-thumb" aria-label="View ${escapeHtml(p.shortTitle || p.title)}">
              <img
                src="${escapeHtml(thumb.src)}"
                alt="${escapeHtml(p.title)} preview"
                style="object-position: ${escapeHtml(thumb.pos)};"
                loading="lazy"
                decoding="async"
              />
            </a>
            <div class="secondary-card-body">
              <div class="project-tile-meta">
                <span class="cat-badge" data-cat="${escapeHtml(p.category)}">
                  <i aria-hidden="true"></i>
                  <span>${escapeHtml(p.badge)}</span>
                </span>
              </div>
              <h4 class="secondary-card-title">
                <a href="${escapeHtml(getProjectUrl(p))}">${escapeHtml(p.shortTitle || p.title)}</a>
              </h4>
              <p class="secondary-card-desc">${escapeHtml(p.plainShortDesc)}</p>
              <div class="project-tile-footer">
                <a href="${escapeHtml(getProjectUrl(p))}" class="project-tile-link">
                  <span>Case Study</span>
                  <span aria-hidden="true">→</span>
                </a>
                ${
                  p.liveUrl
                    ? `<a
                        href="${escapeHtml(p.liveUrl)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-tile-live"
                      >
                        Live ↗
                      </a>`
                    : ''
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderHomePage() {
    renderHomeProjectsFilterBar();
    renderHomeProjectsGrid(true);
    renderHomeRepoProjects();
    renderHomeSecondaryProjects();

    const homeThoughtsEl = document.getElementById('home-thoughts-root');
    if (homeThoughtsEl && DATA.aiThoughts) {
      const thoughts = DATA.aiThoughts;
      const topTopics = (thoughts.topics || []).slice(0, 3);

      homeThoughtsEl.innerHTML = `
        <div class="home-thoughts-compact reveal">
          <div class="home-thoughts-lead">
            ${
              thoughts.updatedLabel
                ? `<span class="snapshot-pill">${escapeHtml(thoughts.updatedLabel)}</span>`
                : ''
            }
            <blockquote class="home-thoughts-quote">“${escapeHtml(thoughts.pullQuote)}”</blockquote>
            <div class="section-footer-actions" style="justify-content:flex-start;margin-top:0.5rem;">
              <a href="./ai-thoughts.html" class="btn-primary">Read All 6 Notes on AI →</a>
              <a href="./ai-thoughts.html#topic-ai-evolution" class="btn-secondary">5-Era History of AI</a>
            </div>
          </div>

          <div class="home-topics-compact-list">
            ${topTopics
              .map(
                (t) => `
                  <a href="./ai-thoughts.html#topic-${escapeHtml(t.id)}" class="home-topic-row">
                    <span class="home-topic-num">${escapeHtml(t.num)}</span>
                    <div class="home-topic-copy">
                      <div class="home-topic-kicker">${escapeHtml(t.kicker)}</div>
                      <h3 class="home-topic-title">${escapeHtml(t.shortTitle)}</h3>
                      <p class="home-topic-preview">${escapeHtml(t.preview)}</p>
                    </div>
                    <span class="home-topic-arrow" aria-hidden="true">→</span>
                  </a>
                `
              )
              .join('')}
          </div>
        </div>
      `;
    }

    const pillarsEl = document.getElementById('home-skills-pillars');
    if (pillarsEl && DATA.capabilityRows && DATA.enterpriseSkills) {
      pillarsEl.innerHTML = `
        <div class="home-skills-column" data-col="ai">
          <div class="home-skills-col-head">
            <div>
              <span class="eyebrow-label">Tier 01 · Proven in Projects &amp; Repos</span>
              <h3 class="home-skills-col-title">Production Engineering &amp; Analysis</h3>
            </div>
            <a href="./skills.html#capabilities" class="inline-link">View matrix →</a>
          </div>
          <div class="home-skills-list">
            ${DATA.capabilityRows
              .map(
                (row) => `
                  <a href="./skills.html#capabilities" class="home-skills-row">
                    <span class="home-skills-row-title">${escapeHtml(row.title)}</span>
                    <span class="home-skills-row-sub">${row.skills.slice(0, 4).join(' · ')} (${row.provenBy.length} ${row.provenBy.length === 1 ? 'work' : 'works'})</span>
                  </a>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="home-skills-column" data-col="data">
          <div class="home-skills-col-head">
            <div>
              <span class="eyebrow-label">Tier 02 · Enterprise &amp; Tooling</span>
              <h3 class="home-skills-col-title">Enterprise &amp; Working Familiarity</h3>
            </div>
            <a href="./skills.html#enterprise-experience" class="inline-link">View all →</a>
          </div>
          <div class="home-skills-list">
            ${DATA.enterpriseSkills
              .slice(0, 4)
              .map(
                (item) => `
                  <a href="./skills.html#enterprise-${escapeHtml(item.id)}" class="home-skills-row">
                    <span class="home-skills-row-title">${escapeHtml(item.kicker)}</span>
                    <span class="home-skills-row-sub">${escapeHtml(item.title)}</span>
                  </a>
                `
              )
              .join('')}
          </div>
        </div>
      `;
    }
  }

  /* ══ DEDICATED SINGLE-PROJECT PAGE RENDERER ══ */
  function renderCardMetrics(project) {
    return `
      <div class="project-metrics-strip">
        ${project.metrics
          .map(
            (m) => `
              <div class="project-metric-item">
                <div class="val">${escapeHtml(m.value)}</div>
                <div class="lbl">${escapeHtml(m.label)}</div>
              </div>
            `
          )
          .join('')}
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

  function wireStickySubnavScrollSpy(attrName) {
    const links = Array.from(document.querySelectorAll(`[${attrName}]`));
    const sections = links
      .map((l) => document.getElementById(l.getAttribute(attrName)))
      .filter(Boolean);
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

    const setActive = (id) => {
      links.forEach((l) => {
        const match = l.getAttribute(attrName) === id;
        l.classList.toggle('is-active', match);
        if (match) l.setAttribute('aria-current', 'true');
        else l.removeAttribute('aria-current');
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.04 }
    );

    sections.forEach((sec) => io.observe(sec));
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
            kicker: '← Previous Case Study',
            title: DATA.projects[projectIdx - 1].shortTitle || DATA.projects[projectIdx - 1].title,
            sub: DATA.projects[projectIdx - 1].plainShortDesc || DATA.projects[projectIdx - 1].badge,
            url: getProjectUrl(DATA.projects[projectIdx - 1]),
          }
        : {
            kicker: '← Previous Section',
            title: 'Thoughts on AI',
            sub: 'Perspectives on AI, model economics & evolution',
            url: './ai-thoughts.html',
          };

    const nextLink =
      projectIdx < DATA.projects.length - 1
        ? {
            kicker: 'Next Case Study →',
            title: DATA.projects[projectIdx + 1].shortTitle || DATA.projects[projectIdx + 1].title,
            sub: DATA.projects[projectIdx + 1].plainShortDesc || DATA.projects[projectIdx + 1].badge,
            url: getProjectUrl(DATA.projects[projectIdx + 1]),
          }
        : {
            kicker: 'Next Section →',
            title: 'Skills & Capabilities',
            sub: 'AI fluency, economics, communication & engineering',
            url: './skills.html',
          };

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
                    ${escapeHtml(sib.shortTitle || sib.title)}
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
          <ol class="workflow-grid">
            ${wf.steps
              .map(
                (st, idx) => `
                  <li class="workflow-step-card">
                    <div class="workflow-step-top">
                      <span class="workflow-step-dot" aria-hidden="true"></span>
                      <h4 class="workflow-step-title">${escapeHtml(st.title)}</h4>
                    </div>
                    <p class="workflow-step-detail">${escapeHtml(st.detail)}</p>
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

    root.innerHTML = `
      <section class="page-header" data-cat="${escapeHtml(project.category)}">
        <div class="container">
          <div class="breadcrumb-row">
            <a href="./index.html">Overview</a>
            <span>/</span>
            <span>${escapeHtml(cat ? cat.shortLabel : project.category)}</span>
            <span>/</span>
            <span>${escapeHtml(project.shortTitle || project.title)}</span>
          </div>

          <div class="project-hero-top">
            <span class="cat-badge" data-cat="${escapeHtml(project.category)}">
              <i aria-hidden="true"></i>
              <span>${escapeHtml(cat ? cat.shortLabel : project.category)}</span>
            </span>
            ${
              project.liveUrl
                ? `<span class="live-dot-badge">${escapeHtml(project.liveHost)}</span>`
                : `<span class="repo-visibility-badge">${escapeHtml(project.liveHost)}</span>`
            }
          </div>

          <h1 class="page-title">${escapeHtml(project.title)}</h1>
          <p class="page-desc">${escapeHtml(project.plainShortDesc || project.subtitle)}</p>

          <div class="project-hero-actions">
            ${
              project.liveUrl
                ? `<a class="btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
                    Open Live Site ↗
                  </a>`
                : ''
            }
            ${
              project.repoUrl
                ? `<a class="${project.liveUrl ? 'btn-secondary' : 'btn-primary'}" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
                    ${project.liveUrl ? 'GitHub ↗' : 'View on GitHub ↗'}
                  </a>`
                : project.repoVisibility
                  ? `<span class="repo-visibility-badge">${escapeHtml(project.repoVisibility)}</span>`
                  : ''
            }
            ${extraLinksHtml}
          </div>

          ${renderPlatformNote(project)}
          ${siblingBarHtml}
          ${renderCardMetrics(project)}
        </div>
      </section>

      <nav class="project-subnav" aria-label="Case study sections">
        <div class="container project-subnav-inner">
          <a href="#demo" class="project-subnav-link is-active" data-project-subnav-target="demo" aria-current="true">
            <span class="subnav-num">01</span>
            <span>Demo &amp; Preview</span>
          </a>
          <a href="#overview" class="project-subnav-link" data-project-subnav-target="overview">
            <span class="subnav-num">02</span>
            <span>Overview &amp; Workflow</span>
          </a>
          <a href="#architecture" class="project-subnav-link" data-project-subnav-target="architecture">
            <span class="subnav-num">03</span>
            <span>Architecture &amp; Data</span>
          </a>
          <a href="#stack" class="project-subnav-link" data-project-subnav-target="stack">
            <span class="subnav-num">04</span>
            <span>Highlights &amp; Stack</span>
          </a>
        </div>
      </nav>

      <section id="demo" class="section-band project-section">
        <div class="container">
          <div class="project-demo-stage">
            ${Visuals.renderPreviewStage(project)}
          </div>
        </div>
      </section>

      <section id="overview" class="section-band section-band--subtle project-section">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <div class="section-kicker">Case Study Overview</div>
              <h2 class="section-title">Overview &amp; <span class="serif-italic">Workflow</span></h2>
            </div>
            <p class="section-desc">
              Plain-English summary of what the project does, what it feels like to use, and how it works at a high level.
            </p>
          </div>

          <div class="plain-overview-split reveal">
            <div class="plain-lead-block">
              <h3 class="overview-subhead">What It Does</h3>
              <p class="plain-lead-text">${escapeHtml(project.plainEnglish)}</p>
            </div>

            ${
              uxItems
                ? `
                  <div class="plain-experience-block">
                    <h3 class="overview-subhead">What You Experience</h3>
                    <ul class="detail-list">${uxItems}</ul>
                  </div>
                `
                : ''
            }
          </div>

          ${
            wf
              ? `
                <div class="plain-workflow-section reveal">
                  <div class="plain-workflow-header">
                    <h3 class="overview-subhead">How the System Works</h3>
                    <p class="plain-workflow-intro">${escapeHtml(wf.overview)}</p>
                  </div>
                  ${workflowStepsHtml}
                </div>
              `
              : ''
          }

          ${project.biomes ? `<div class="reveal" style="margin-top:2rem;">${Visuals.renderBiomeStrip(project.biomes)}</div>` : ''}
        </div>
      </section>

      <section id="architecture" class="section-band project-section">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <div class="section-kicker">Technical Deep Dive</div>
              <h2 class="section-title">Architecture &amp; <span class="serif-italic">Evaluation</span></h2>
            </div>
            <p class="section-desc">${escapeHtml(project.summary)}</p>
          </div>

          <div class="tech-stack-line-bar reveal">
            <span class="eyebrow-label">Stack</span>
            <code>${escapeHtml(project.subtitle)}</code>
          </div>

          <div class="arch-stage-wrap reveal">
            <div class="eyebrow-label" style="margin-bottom:0.65rem;">Signal-Flow Architecture · Click Any Stage to Inspect</div>
            ${Visuals.renderArchitectureFlow(project)}
          </div>

          ${project.dataBenchmark ? `<div class="arch-extra-wrap reveal">${Visuals.renderDataBenchmark(project)}</div>` : ''}
          ${project.inlinePipeline ? `<div class="arch-extra-wrap reveal">${Visuals.renderInlinePipeline(project.inlinePipeline, project.category, `${project.title} pipeline`)}</div>` : ''}

          ${
            project.keyChallenge
              ? `
                <div class="challenge-callout reveal">
                  <span class="eyebrow-label">Key Challenge &amp; Technical Solution</span>
                  <p>${escapeHtml(project.keyChallenge)}</p>
                </div>
              `
              : ''
          }
          ${
            project.decisions && project.decisions.length
              ? `
                <div class="decisions-callout reveal">
                  <span class="eyebrow-label">Key Decisions &amp; Trade-Offs</span>
                  <ul class="detail-list">
                    ${project.decisions.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                  </ul>
                </div>
              `
              : ''
          }
          ${project.originNote ? `<p class="tech-footnote reveal">${escapeHtml(project.originNote)}</p>` : ''}
        </div>
      </section>

      <section id="stack" class="section-band section-band--subtle project-section">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <div class="section-kicker">Implementation Details</div>
              <h2 class="section-title">Highlights &amp; <span class="serif-italic">Stack</span></h2>
            </div>
          </div>

          <div class="arch-two-col reveal">
            <div class="highlights-panel">
              <div class="eyebrow-label" style="margin-bottom:0.85rem;">Engineering Highlights (${(project.highlights || []).length})</div>
              <ul class="ruled-highlights-list">${highlightItems}</ul>
            </div>
            <div class="stack-panel">
              <div class="eyebrow-label" style="margin-bottom:0.85rem;">Skills &amp; Technologies</div>
              <div class="skill-groups-stack">${skillGroupsHtml}</div>
              <div style="margin-top: 1rem;">
                <a href="./skills.html#capabilities" class="btn-secondary">Browse Full Skills Matrix →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="page-turn-band">
        <div class="container page-turn-grid">
          <a href="${escapeHtml(prevLink.url)}" class="page-turn-card">
            <span class="page-turn-kicker">${escapeHtml(prevLink.kicker)}</span>
            <strong class="page-turn-title">${escapeHtml(prevLink.title)}</strong>
            <span class="page-turn-sub">${escapeHtml(prevLink.sub)}</span>
          </a>
          <a href="${escapeHtml(nextLink.url)}" class="page-turn-card page-turn-card--next">
            <span class="page-turn-kicker">${escapeHtml(nextLink.kicker)}</span>
            <strong class="page-turn-title">${escapeHtml(nextLink.title)}</strong>
            <span class="page-turn-sub">${escapeHtml(nextLink.sub)}</span>
          </a>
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
        detailPanel.innerHTML = `
          <div class="arch-detail-head">
            <strong>${escapeHtml(node.title)}</strong>
            <span class="arch-detail-tech">${escapeHtml(node.tech)}</span>
          </div>
          <p>${escapeHtml(node.detail)}</p>
        `;
      });
    });

    wireStickySubnavScrollSpy('data-project-subnav-target');

    if (window.location.hash) {
      const targetEl = document.getElementById(window.location.hash.slice(1));
      if (targetEl) {
        window.setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }

  /* ══ SKILLS PAGE ══ */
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
                  const w = getWorkByCode(code);
                  if (!w) return '';
                  if (w.pageUrl) {
                    return `<button type="button" class="mini-btn" data-lab-project="${escapeHtml(w.id)}" title="Open ${escapeHtml(w.title)}">${escapeHtml(w.shortTitle || w.title)}</button>`;
                  }
                  if (w.repoUrl) {
                    return `<a class="mini-btn" href="${escapeHtml(w.repoUrl)}" target="_blank" rel="noopener noreferrer" title="Open ${escapeHtml(w.title)} on GitHub">${escapeHtml(w.shortTitle || w.title)} ↗</a>`;
                  }
                  return '';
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

    const matchingProjects = DATA.projects.filter((p) => (p.skills || []).includes(activeSkillFilter));
    const matchingRepos = (DATA.repoProjects || []).filter((r) => (r.skills || []).includes(activeSkillFilter));
    nameEl.textContent = activeSkillFilter;
    const projHtml = matchingProjects.map(
      (p) =>
        `<button type="button" class="mini-btn live" data-lab-project="${escapeHtml(p.id)}">${escapeHtml(p.shortTitle || p.title)}</button>`
    );
    const repoHtml = matchingRepos.map(
      (r) =>
        `<a class="mini-btn live" href="${escapeHtml(r.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.shortTitle || r.title)} ↗</a>`
    );
    matchesEl.innerHTML = [...projHtml, ...repoHtml].join(' ');
    banner.classList.add('is-visible');
  }

  function filterSkillItems(list) {
    const q = skillsSearchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) => {
      const hay = `${item.kicker} ${item.title} ${item.summary} ${(item.tags || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderEnterpriseSkills(useReveal = true) {
    const gridEl = document.getElementById('enterprise-skills-grid');
    if (!gridEl || !DATA.enterpriseSkills) return;

    const visibleItems = filterSkillItems(DATA.enterpriseSkills);
    if (!visibleItems.length) {
      gridEl.innerHTML = `
        <div class="skills-empty-state">
          <p>No Bahwan Cybertek items matched “<strong>${escapeHtml(skillsSearchQuery)}</strong>”.</p>
          <button type="button" class="btn-secondary" data-reset-skills-search>Clear Search</button>
        </div>
      `;
      return;
    }

    const revealClass = useReveal ? ' reveal' : '';
    gridEl.innerHTML = visibleItems
      .map(
        (item) => `
          <article id="enterprise-${escapeHtml(item.id)}" class="other-skill-card${revealClass}" data-accent="${escapeHtml(item.accent)}">
            <div class="thought-subcard-kicker">${escapeHtml(item.kicker)}</div>
            <h3 class="other-skill-title">${escapeHtml(item.title)}</h3>
            <p class="other-skill-summary">${escapeHtml(item.summary)}</p>
            <div class="skill-chips">
              ${item.tags.map((tag) => `<span class="skill-chip">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </article>
        `
      )
      .join('');
  }

  function renderFamiliaritySkills(useReveal = true) {
    const gridEl = document.getElementById('familiarity-skills-grid');
    if (!gridEl || !DATA.familiaritySkills) return;

    const visibleItems = filterSkillItems(DATA.familiaritySkills);
    if (!visibleItems.length) {
      gridEl.innerHTML = `
        <div class="skills-empty-state">
          <p>No familiarity items matched “<strong>${escapeHtml(skillsSearchQuery)}</strong>”.</p>
          <button type="button" class="btn-secondary" data-reset-skills-search>Clear Search</button>
        </div>
      `;
      return;
    }

    const revealClass = useReveal ? ' reveal' : '';
    gridEl.innerHTML = visibleItems
      .map(
        (item) => `
          <article id="familiarity-${escapeHtml(item.id)}" class="other-skill-card${revealClass}" data-accent="${escapeHtml(item.accent)}">
            <div class="thought-subcard-kicker">${escapeHtml(item.kicker)}</div>
            <h3 class="other-skill-title">${escapeHtml(item.title)}</h3>
            <p class="other-skill-summary">${escapeHtml(item.summary)}</p>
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
            <h3 class="other-skill-title">Bilingual Communication</h3>
            <p class="other-skill-summary">Clear written and verbal communication across English and Spanish, plus foundational French.</p>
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
            <h3 class="other-skill-title">${escapeHtml(interests.title)}</h3>
            <p class="other-skill-summary">${escapeHtml(interests.summary)}</p>
            <div class="skill-chips">
              ${interests.tags.map((tag) => `<span class="skill-chip">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </article>
        `
      : '';

    gridEl.innerHTML = `${languagesCard}${interestsCard}`;
  }

  function renderAiStrategySkills() {
    const gridEl = document.getElementById('ai-strategy-grid');
    if (!gridEl || !DATA.aiStrategySkills) return;

    gridEl.innerHTML = DATA.aiStrategySkills
      .map(
        (item) => `
          <article id="ai-strategy-${escapeHtml(item.id)}" class="ai-strategy-card reveal" data-accent="${escapeHtml(item.accent)}">
            <div class="thought-subcard-kicker">${escapeHtml(item.kicker)}</div>
            <h3 class="ai-strategy-title">${escapeHtml(item.title)}</h3>
            <p class="other-skill-summary">${escapeHtml(item.summary)}</p>
            <div class="skill-chips">
              ${item.tags.map((tag) => `<span class="skill-chip">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </article>
        `
      )
      .join('');
  }

  function renderSkillsPage() {
    renderCapabilityMatrix();
    renderEnterpriseSkills(true);
    renderFamiliaritySkills(true);
    renderAiStrategySkills();
    renderLanguagesAndInterests();
    wireStickySubnavScrollSpy('data-section-subnav-target');

    const searchInput = document.getElementById('skills-search');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        skillsSearchQuery = searchInput.value || '';
        renderEnterpriseSkills(false);
        renderFamiliaritySkills(false);
      });
    }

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

  /* ══ THOUGHTS ON AI PAGE ══ */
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
        const connector =
          idx < stages.length - 1
            ? `<div class="arch-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></div>`
            : '';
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
          ${connector}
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
                      <span class="eyebrow-label">Core Idea</span>
                      <p>${escapeHtml(st.plainEnglish)}</p>
                    </div>
                    <div class="evo-panel">
                      <span class="eyebrow-label">Under the Hood</span>
                      <p>${escapeHtml(st.technical)}</p>
                    </div>
                    <div class="evo-panel evo-panel--take">
                      <span class="eyebrow-label">My Take</span>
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
              <span class="eyebrow-label">Core Idea</span>
              <p>${escapeHtml(selected.plainEnglish)}</p>
            </div>
            <div class="evo-panel">
              <span class="eyebrow-label">Under the Hood</span>
              <p>${escapeHtml(selected.technical)}</p>
            </div>
            <div class="evo-panel evo-panel--take">
              <span class="eyebrow-label">My Take</span>
              <p>${escapeHtml(selected.takeaway)}</p>
            </div>
          </div>
        </div>
      `;

    bodyEl.innerHTML = `
      <div class="evolution-topbar">
        <span class="eyebrow-label">
          ${showAllEvolutionStages ? 'Showing all 5 eras side by side' : 'Select any era to inspect the core shift, mechanics, and perspective'}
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
      const evo = thoughts.evolutionTopic;

      topicsRoot.innerHTML = `
        <div class="thoughts-layout">
          <aside class="thoughts-toc" aria-label="Thoughts on AI topics">
            <div class="thoughts-toc-rail">
              <div class="eyebrow-label" style="margin-bottom:0.65rem;">Topics (${allTopics.length})</div>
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
                <div class="eyebrow-label" style="margin-bottom:0.5rem;">AI Stack Snapshot · Dec 2026</div>
                <div class="toc-radar-row"><span>Current</span><strong>Opus 5.6, Neon &amp; Astra</strong></div>
                <div class="toc-radar-row"><span>Recent Past</span><strong>Opus 5.5 &amp; DeepSeek-V4.1-Flash-1017</strong></div>
                <div class="toc-radar-row"><span>Watching</span><strong>Gemini Neon-2 / Cobalt &amp; GPT ADA</strong></div>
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
                    class="thought-entry reveal"
                    data-accent="${escapeHtml(topic.accent)}"
                  >
                    <div class="thought-entry-head">
                      <span class="thought-num">${escapeHtml(topic.num)}</span>
                      <span class="cat-badge" data-cat="${escapeHtml(topic.accent === 'game' ? 'gamedev' : topic.accent)}">
                        <i aria-hidden="true"></i>
                        <span>${escapeHtml(topic.kicker)}</span>
                      </span>
                    </div>
                    <h2 class="thought-title">${escapeHtml(topic.title)}</h2>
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

            <article
              id="topic-ai-evolution"
              data-thought-section="ai-evolution"
              class="thought-entry reveal"
              data-accent="${escapeHtml(evo.accent)}"
            >
              <div class="thought-entry-head">
                <span class="thought-num">${escapeHtml(evo.num)}</span>
                <span class="cat-badge" data-cat="gamedev">
                  <i aria-hidden="true"></i>
                  <span>${escapeHtml(evo.kicker)}</span>
                </span>
              </div>
              <h2 class="thought-title">Understanding the <span class="serif-italic">History of AI</span></h2>
              <div class="thought-prose">
                ${evo.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              </div>
              <div class="evolution-card">
                <div id="evolution-card-body" class="evolution-card-body"></div>
              </div>
            </article>
          </div>
        </div>
      `;
    }

    renderEvolutionInteractiveBody();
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

  /* ══ MEDIA SWITCHERS (VIDEO TABS, MIXED STAGE, GALLERY) ══ */
  function setVideoTabIndex(stageEl, nextIdx) {
    if (!stageEl) return;
    const project = DATA.projects.find((p) => p.id === stageEl.dataset.videoTabsProject);
    const clips = project && project.media && project.media.clips;
    if (!clips || !clips.length) return;

    const safeIdx = ((nextIdx % clips.length) + clips.length) % clips.length;
    const clip = clips[safeIdx];
    stageEl.dataset.activeClip = String(safeIdx);

    const viewport = stageEl.querySelector('[data-video-tab-viewport]');
    const captionEl = stageEl.querySelector('[data-video-tab-caption]');
    const toggleBtn = stageEl.querySelector('[data-video-tab-toggle]');
    const replayBtn = stageEl.querySelector('[data-video-tab-replay]');
    const oldVideo = viewport && viewport.querySelector('video');
    if (oldVideo && !oldVideo.paused) oldVideo.pause();

    if (captionEl) {
      captionEl.textContent = clip.label;
      captionEl.title = clip.label;
    }
    if (toggleBtn) {
      toggleBtn.dataset.toggleVideo = clip.id;
      toggleBtn.textContent = 'Play';
      toggleBtn.setAttribute('aria-label', `Play or pause ${clip.label}`);
    }
    if (replayBtn) {
      replayBtn.dataset.replayVideo = clip.id;
      replayBtn.setAttribute('aria-label', `Replay ${clip.label}`);
    }

    if (viewport) {
      viewport.innerHTML = `
        <video
          id="video-${escapeHtml(clip.id)}"
          data-autoplay-once="true"
          muted
          playsinline
          preload="metadata"
          poster="${escapeHtml(clip.posterSrc)}"
          aria-label="${escapeHtml(project.title)} — ${escapeHtml(clip.label)}"
        >
          <source src="${escapeHtml(clip.videoSrc)}" type="video/mp4" />
        </video>
        <span class="media-status-badge" id="vbadge-${escapeHtml(clip.id)}">HD · Click Play</span>
        <button
          type="button"
          class="media-expand-btn"
          data-video-tab-expand
          data-lightbox-type="video"
          data-lightbox-src="${escapeHtml(clip.videoSrc)}"
          data-lightbox-poster="${escapeHtml(clip.posterSrc)}"
          data-lightbox-title="${escapeHtml(project.title + ' — ' + clip.label)}"
          data-lightbox-live="${escapeHtml(project.liveUrl)}"
          aria-label="Expand ${escapeHtml(clip.label)} in theater view"
        >
          Expand HD ⤢
        </button>
      `;
      const newVideo = viewport.querySelector('video');
      if (newVideo) {
        wireVideoElement(newVideo);
        newVideo.dataset.playedOnce = 'true';
        newVideo.play().catch(() => {});
        updateVideoControls(newVideo);
      }
    }

    stageEl.querySelectorAll('[data-video-tab-idx]').forEach((btn) => {
      const match = Number(btn.dataset.videoTabIdx) === safeIdx;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });
  }

  function setMixedStageMode(stageEl, mode, imgIdx = 0) {
    if (!stageEl) return;
    const project = DATA.projects.find((p) => p.id === stageEl.dataset.mixedStageProject);
    const media = project && project.media;
    if (!media) return;

    const video = media.video;
    const images = media.images || [];
    const videoPane = stageEl.querySelector('[data-mixed-video-pane]');
    const galleryPane = stageEl.querySelector('[data-mixed-gallery-pane]');
    const videoControls = stageEl.querySelector('[data-mixed-video-controls]');
    const galleryControls = stageEl.querySelector('[data-mixed-gallery-controls]');
    const captionEl = stageEl.querySelector('[data-mixed-caption]');
    const videoEl = videoPane && videoPane.querySelector('video');

    if (mode === 'image' && images.length) {
      const safeIdx = ((imgIdx % images.length) + images.length) % images.length;
      const imgData = images[safeIdx];
      stageEl.dataset.mixedActive = 'image';
      stageEl.dataset.mixedImgIndex = String(safeIdx);

      if (videoEl && !videoEl.paused) videoEl.pause();
      if (videoPane) videoPane.hidden = true;
      if (galleryPane) {
        galleryPane.hidden = false;
        galleryPane.dataset.lightboxIndex = String(safeIdx);
      }
      if (videoControls) videoControls.hidden = true;
      if (galleryControls) galleryControls.hidden = false;

      const mainImg = stageEl.querySelector('[data-mixed-gallery-img]');
      const badgeEl = stageEl.querySelector('[data-mixed-gallery-badge]');
      if (mainImg) {
        mainImg.src = imgData.src;
        mainImg.alt = `${project.title} — ${imgData.label}`;
      }
      if (badgeEl) {
        badgeEl.textContent = `${safeIdx + 1} / ${images.length} · ${imgData.shortLabel}`;
      }
      if (captionEl) {
        captionEl.textContent = imgData.label;
        captionEl.title = imgData.label;
      }

      stageEl.querySelectorAll('[data-mixed-tab]').forEach((btn) => {
        const isMatch =
          btn.dataset.mixedTab === 'image' && Number(btn.dataset.mixedImgIdx) === safeIdx;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
    } else if (video) {
      stageEl.dataset.mixedActive = 'video';
      if (galleryPane) galleryPane.hidden = true;
      if (videoPane) videoPane.hidden = false;
      if (galleryControls) galleryControls.hidden = true;
      if (videoControls) videoControls.hidden = false;
      if (captionEl) {
        captionEl.textContent = video.label;
        captionEl.title = video.label;
      }

      stageEl.querySelectorAll('[data-mixed-tab]').forEach((btn) => {
        const isMatch = btn.dataset.mixedTab === 'video';
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
    }
  }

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
    if (!cmdItemsIndexCache) {
      const items = [];

      DATA.pages.forEach((pg) => {
        items.push({
          kind: 'Page',
          title: `Go to ${pg.label}`,
          sub: pg.url.replace('./', '/'),
          search: `page go to overview ${pg.label}`.toLowerCase(),
          run: () => {
            window.location.href = pg.url;
          },
        });
      });

    DATA.projects.forEach((p) => {
      items.push({
        kind: 'Case Study',
        title: p.title,
        sub: p.plainShortDesc || p.badge,
        search: `project case study portfolio ${p.title} ${p.shortTitle || ''} ${p.plainShortDesc || ''} ${p.code} ${p.badge} ${p.liveHost} ${p.skills.join(' ')} ${(p.skillGroups || []).flatMap((g) => g.items).join(' ')} ${p.originNote || ''}`.toLowerCase(),
        run: () => {
          window.location.href = getProjectUrl(p);
        },
      });
      if (p.liveUrl) {
        items.push({
          kind: 'Site ↗',
          title: `Open Live Site: ${p.shortTitle || p.title}`,
          sub: p.liveUrl,
          search: `open site live ${p.title} ${p.shortTitle || ''} ${p.liveUrl}`.toLowerCase(),
          run: () => window.open(p.liveUrl, '_blank', 'noopener,noreferrer'),
        });
      }
    });

    (DATA.repoProjects || []).forEach((repo) => {
      items.push({
        kind: 'Repo ↗',
        title: `GitHub Repo: ${repo.title}`,
        sub: repo.badge,
        search: `repo github ${repo.title} ${repo.badge} ${repo.plainShortDesc} ${(repo.skills || []).join(' ')}`.toLowerCase(),
        run: () => window.open(repo.repoUrl, '_blank', 'noopener,noreferrer'),
      });
      if (repo.liveUrl) {
        items.push({
          kind: 'Site ↗',
          title: `Open Live Site: ${repo.shortTitle || repo.title}`,
          sub: repo.liveUrl,
          search: `open site live ${repo.title} ${repo.shortTitle || ''} ${repo.liveUrl}`.toLowerCase(),
          run: () => window.open(repo.liveUrl, '_blank', 'noopener,noreferrer'),
        });
      }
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
            const w = getWorkByCode(code);
            return w ? w.shortTitle || w.title : code;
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

    if (DATA.enterpriseSkills) {
      DATA.enterpriseSkills.forEach((item) => {
        items.push({
          kind: 'Internship',
          title: `Bahwan Cybertek: ${item.title}`,
          sub: item.summary.slice(0, 72) + (item.summary.length > 72 ? '...' : ''),
          search: `bahwan cybertek internship enterprise ${item.kicker} ${item.title} ${item.summary} ${item.tags.join(' ')}`.toLowerCase(),
          run: () => {
            if (currentPage === 'skills') {
              document.getElementById(`enterprise-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.location.href = `./skills.html#enterprise-${encodeURIComponent(item.id)}`;
            }
          },
        });
      });
    }

    if (DATA.familiaritySkills) {
      DATA.familiaritySkills.forEach((item) => {
        items.push({
          kind: 'Familiarity',
          title: `Familiarity: ${item.title}`,
          sub: item.summary.slice(0, 72) + (item.summary.length > 72 ? '...' : ''),
          search: `working familiarity skills ${item.kicker} ${item.title} ${item.summary} ${item.tags.join(' ')}`.toLowerCase(),
          run: () => {
            if (currentPage === 'skills') {
              document.getElementById(`familiarity-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.location.href = `./skills.html#familiarity-${encodeURIComponent(item.id)}`;
            }
          },
        });
      });
    }

    if (DATA.aiStrategySkills) {
      DATA.aiStrategySkills.forEach((item) => {
        items.push({
          kind: 'AI Strategy',
          title: `AI Strategy: ${item.title}`,
          sub: item.summary.slice(0, 72) + (item.summary.length > 72 ? '...' : ''),
          search: `ai fluency economics communication strategy ${item.kicker} ${item.title} ${item.summary} ${item.tags.join(' ')}`.toLowerCase(),
          run: () => {
            if (currentPage === 'skills') {
              document.getElementById(`ai-strategy-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.location.href = `./skills.html#ai-strategy-${encodeURIComponent(item.id)}`;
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
        title: 'Toggle Light / Night Mode',
        sub: 'Switch between soft dusk-slate Night Mode and crisp Light Mode',
        search: 'theme dark night light mode toggle appearance',
        run: () => toggleTheme(),
      },
      {
        kind: 'Action',
        title: 'Replay Animated Intro',
        sub: 'Play the architectural slogan intro',
        search: 'replay play intro slogan animation',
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

      cmdItemsIndexCache = items;
    }

    if (!q) return cmdItemsIndexCache;
    return cmdItemsIndexCache.filter((item) => item.search.includes(q));
  }

  function updateCmdSelection(nextIdx) {
    if (!cmdResults || !cmdMatchesCache.length) return;
    const total = cmdMatchesCache.length;
    cmdSelectedIdx = ((nextIdx % total) + total) % total;
    const els = cmdResults.querySelectorAll('[data-cmd-idx]');
    els.forEach((el, idx) => {
      const active = idx === cmdSelectedIdx;
      el.classList.toggle('is-selected', active);
      if (active) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderCmdResults(query) {
    if (!cmdResults) return;
    const matches = buildCommandItems(query);
    cmdMatchesCache = matches;
    cmdSelectedIdx = 0;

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
    document.documentElement.classList.add('modal-open');
    cmdInput.value = '';
    renderCmdResults('');
    window.setTimeout(() => cmdInput.focus(), 20);
  }

  function closeCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
    if (!lightboxBackdrop || !lightboxBackdrop.classList.contains('is-open')) {
      document.documentElement.classList.remove('modal-open');
    }
  }

  /* ══ SCROLL REVEAL & METRICS COUNT-UP ══ */
  function wireAnimations() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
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
        { threshold: 0.02, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));

      window.setTimeout(() => {
        revealEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight + 60) {
            el.classList.add('is-visible');
            io.unobserve(el);
          }
        });
      }, 180);
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      document.querySelectorAll('[data-count-to]').forEach((el) => {
        const target = Number(el.dataset.countTo);
        const suffix = el.dataset.countSuffix || '';
        const pad = Number(el.dataset.countPad) || 0;
        const duration = 900;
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
      const projectFilterBtn = e.target.closest('[data-project-filter]');
      if (projectFilterBtn) {
        activeProjectCategory = projectFilterBtn.dataset.projectFilter;
        renderHomeProjectsFilterBar();
        renderHomeProjectsGrid(false);
        return;
      }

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

      const videoTabBtn = e.target.closest('[data-video-tab-idx]');
      if (videoTabBtn) {
        const stage = videoTabBtn.closest('[data-video-tabs-project]');
        setVideoTabIndex(stage, Number(videoTabBtn.dataset.videoTabIdx));
        return;
      }

      const mixedTabBtn = e.target.closest('[data-mixed-tab]');
      if (mixedTabBtn) {
        const stage = mixedTabBtn.closest('[data-mixed-stage-project]');
        setMixedStageMode(
          stage,
          mixedTabBtn.dataset.mixedTab,
          Number(mixedTabBtn.dataset.mixedImgIdx) || 0
        );
        return;
      }

      const mixedStepBtn = e.target.closest('[data-mixed-step]');
      if (mixedStepBtn) {
        const stage = mixedStepBtn.closest('[data-mixed-stage-project]');
        if (stage) {
          const cur = Number(stage.dataset.mixedImgIndex) || 0;
          setMixedStageMode(stage, 'image', cur + Number(mixedStepBtn.dataset.mixedStep));
        }
        return;
      }

      const labPill = e.target.closest('[data-lab-project]');
      if (labPill) {
        window.location.href = getProjectUrl(labPill.dataset.labProject, '#architecture');
        return;
      }

      const sqlSplitBtn = e.target.closest('[data-sql-split-mode]');
      if (sqlSplitBtn) {
        const stage = sqlSplitBtn.closest('[data-sql-project]');
        const project = stage && getProjectById(stage.dataset.sqlProject);
        const bodyEl = stage && stage.querySelector('[data-sql-split-body]');
        if (project && project.sqlShowcase && bodyEl) {
          const mode = sqlSplitBtn.dataset.sqlSplitMode;
          bodyEl.innerHTML = Visuals.renderSqlSplitBody(project.sqlShowcase, mode);
          stage.querySelectorAll('[data-sql-split-mode]').forEach((b) => {
            const active = b === sqlSplitBtn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
        }
        return;
      }

      const sqlThresholdBtn = e.target.closest('[data-sql-threshold]');
      if (sqlThresholdBtn) {
        const stage = sqlThresholdBtn.closest('[data-sql-project]');
        const project = stage && getProjectById(stage.dataset.sqlProject);
        const listEl = stage && stage.querySelector('[data-sql-stock-list]');
        const summaryEl = stage && stage.querySelector('[data-sql-threshold-summary]');
        if (project && project.sqlShowcase && listEl) {
          const threshold = Number(sqlThresholdBtn.dataset.sqlThreshold);
          listEl.innerHTML = Visuals.renderSqlStockRows(project.sqlShowcase, threshold);
          if (summaryEl && Visuals.renderSqlThresholdSummary) {
            summaryEl.innerHTML = Visuals.renderSqlThresholdSummary(project.sqlShowcase, threshold);
          }
          stage.querySelectorAll('[data-sql-threshold]').forEach((b) => {
            const active = b === sqlThresholdBtn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
        }
        return;
      }

      const resetSearchBtn = e.target.closest('[data-reset-skills-search]');
      if (resetSearchBtn) {
        skillsSearchQuery = '';
        const searchInput = document.getElementById('skills-search');
        if (searchInput) searchInput.value = '';
        renderEnterpriseSkills(false);
        renderFamiliaritySkills(false);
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

      if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeCmdPalette();
          return;
        }
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          updateCmdSelection(cmdSelectedIdx + 1);
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          updateCmdSelection(cmdSelectedIdx - 1);
          return;
        }
        if (e.key === 'Enter') {
          const selectedItem = cmdMatchesCache[cmdSelectedIdx];
          if (selectedItem) {
            e.preventDefault();
            closeCmdPalette();
            selectedItem.run();
          }
          return;
        }
      }

      if (e.key === 'Escape') {
        if (lightboxBackdrop && lightboxBackdrop.classList.contains('is-open')) closeLightbox();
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

  /* ══ GROUPED PORTFOLIO & SKILLS TOPBAR SUBMENUS ══ */
  function setupNavSubmenus() {
    const panel = document.getElementById('nav-submenu');
    const triggers = Array.from(document.querySelectorAll('[data-nav-menu]'));
    const topbar = document.querySelector('.topbar');
    if (!panel || !triggers.length || !topbar) return;

    const activeProjectId = currentPage === 'project' ? document.body.dataset.projectId : null;
    const projectTrigger = triggers.find((t) => t.dataset.navMenu === 'projects');
    if (activeProjectId && projectTrigger) {
      projectTrigger.classList.add('is-active');
    }

    let openMenuId = null;
    let activeTrigger = null;
    let closeTimer = null;

    function clearCloseTimer() {
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    }

    function positionSubmenu(triggerEl, maxW) {
      if (window.innerWidth <= 920 || !triggerEl) {
        panel.style.left = '';
        panel.style.width = '';
        return;
      }
      const rect = triggerEl.getBoundingClientRect();
      const panelWidth = Math.min(maxW, window.innerWidth - 32);
      const centeredLeft = rect.left + rect.width / 2 - panelWidth / 2;
      const clampedLeft = Math.max(16, Math.min(centeredLeft, window.innerWidth - panelWidth - 16));
      panel.style.width = `${Math.round(panelWidth)}px`;
      panel.style.left = `${Math.round(clampedLeft)}px`;
    }

    function closeSubmenu() {
      clearCloseTimer();
      openMenuId = null;
      activeTrigger = null;
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    }

    function renderPortfolioSubmenu() {
      const repos = DATA.repoProjects || [];
      return `
        <div class="nav-submenu-grid">
          ${DATA.categories
            .map((cat) => {
              const projects = DATA.projects.filter((p) => p.category === cat.id);
              const catRepos = cat.id === 'data' ? repos : [];
              return `
                <div class="nav-submenu-group">
                  <div class="nav-submenu-group-head">
                    <span class="cat-badge" data-cat="${escapeHtml(cat.id)}">
                      <i aria-hidden="true"></i>
                      <span>${escapeHtml(cat.shortLabel)}</span>
                    </span>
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
                            <span class="nav-submenu-item-text">
                              <span class="nav-submenu-item-title">${escapeHtml(p.shortTitle || p.title)}</span>
                              <span class="nav-submenu-item-sub">${escapeHtml(p.plainShortDesc || p.badge)}</span>
                            </span>
                            <span class="nav-submenu-item-end">${isCur ? 'Active' : '→'}</span>
                          </a>
                        `;
                      })
                      .join('')}
                    ${catRepos
                      .map(
                        (r) => `
                          <a
                            href="${escapeHtml(r.repoUrl)}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="nav-submenu-item"
                          >
                            <span class="nav-submenu-item-text">
                              <span class="nav-submenu-item-title">${escapeHtml(r.title)}</span>
                              <span class="nav-submenu-item-sub">${escapeHtml(r.badge)}</span>
                            </span>
                            <span class="nav-submenu-item-end">GitHub ↗</span>
                          </a>
                        `
                      )
                      .join('')}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    function renderSkillsSubmenu() {
      const sections = [
        {
          num: 'TOP',
          title: 'Skills & Experience Overview',
          sub: 'Start at the top of the Skills page',
          href: './skills.html',
          hash: '',
        },
        {
          num: '01',
          title: 'Proven in Live Work',
          sub: 'Interactive matrix across deployed systems & public repos',
          href: './skills.html#capabilities',
          hash: '#capabilities',
        },
        {
          num: '02',
          title: 'Enterprise Internship (Bahwan Cybertek)',
          sub: 'IBM watsonx, LLM batch loops, Slack/Confluence bots & Selenium',
          href: './skills.html#enterprise-experience',
          hash: '#enterprise-experience',
        },
        {
          num: '03',
          title: 'Working Familiarity',
          sub: 'Honest cloud, database, Python & CI/testing familiarity',
          href: './skills.html#working-familiarity',
          hash: '#working-familiarity',
        },
        {
          num: '04',
          title: 'AI Economics, Languages & Interests',
          sub: 'Model economics, stakeholder clarity & bilingual English/Spanish',
          href: './skills.html#ai-strategy-comms',
          hash: '#ai-strategy-comms',
        },
      ];

      return `
        <div class="nav-submenu-skills">
          ${sections
            .map(
              (sec) => `
                <a
                  href="${escapeHtml(sec.href)}"
                  class="nav-submenu-item"
                  data-skills-menu-hash="${escapeHtml(sec.hash)}"
                >
                  <span class="nav-submenu-sec-num">${escapeHtml(sec.num)}</span>
                  <span class="nav-submenu-item-text">
                    <span class="nav-submenu-item-title">${escapeHtml(sec.title)}</span>
                    <span class="nav-submenu-item-sub">${escapeHtml(sec.sub)}</span>
                  </span>
                  <span class="nav-submenu-item-end">→</span>
                </a>
              `
            )
            .join('')}
        </div>
      `;
    }

    function openSubmenu(menuId, triggerEl) {
      clearCloseTimer();
      openMenuId = menuId;
      activeTrigger = triggerEl;

      triggers.forEach((t) => {
        t.setAttribute('aria-expanded', t === triggerEl ? 'true' : 'false');
      });

      if (menuId === 'skills') {
        panel.innerHTML = renderSkillsSubmenu();
        positionSubmenu(triggerEl, 460);
      } else {
        panel.innerHTML = renderPortfolioSubmenu();
        positionSubmenu(triggerEl, 720);
      }

      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
    }

    function scheduleClose() {
      clearCloseTimer();
      closeTimer = window.setTimeout(closeSubmenu, 180);
    }

    const canHover = () =>
      window.innerWidth > 920 && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const menuId = trigger.dataset.navMenu;
        if (openMenuId === menuId) closeSubmenu();
        else openSubmenu(menuId, trigger);
      });

      trigger.addEventListener('mouseenter', () => {
        if (!canHover()) return;
        openSubmenu(trigger.dataset.navMenu, trigger);
      });

      trigger.addEventListener('mouseleave', () => {
        if (!canHover()) return;
        scheduleClose();
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const menuId = trigger.dataset.navMenu;
          if (openMenuId !== menuId) openSubmenu(menuId, trigger);
          const firstLink = panel.querySelector('.nav-submenu-item');
          if (firstLink) firstLink.focus();
        }
      });
    });

    panel.addEventListener('click', (e) => {
      const link = e.target.closest('[data-skills-menu-hash]');
      if (!link) return;
      closeSubmenu();
      if (currentPage === 'skills') {
        const hash = link.dataset.skillsMenuHash;
        if (!hash) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const targetEl = document.getElementById(hash.slice(1));
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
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
      if (!openMenuId) return;
      if (!topbar.contains(e.target)) closeSubmenu();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && openMenuId) {
        const triggerToFocus = activeTrigger;
        closeSubmenu();
        if (triggerToFocus) triggerToFocus.focus();
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (!openMenuId) return;
        positionSubmenu(activeTrigger, openMenuId === 'skills' ? 460 : 720);
      },
      { passive: true }
    );
  }

  /* ══ INIT PER PAGE ══ */
  if (currentPage === 'home') renderHomePage();
  else if (currentPage === 'project') renderProjectPage();
  else if (currentPage === 'skills') renderSkillsPage();
  else if (currentPage === 'thoughts') renderThoughtsPage();

  setupThemeToggle();
  setupNavSubmenus();
  wireOptionalLinkedIn();
  wireAnimations();
  wireNonLoopingVideos();
  wireEvents();
})();
