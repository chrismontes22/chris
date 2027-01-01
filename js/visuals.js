(() => {
  'use strict';

  window.Portfolio = window.Portfolio || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderVideoViewport(project, clip) {
    return `
      <div class="media-viewport">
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
        <span class="media-status-badge" id="vbadge-${escapeHtml(clip.id)}">HD · Plays once</span>
        <button
          type="button"
          class="media-expand-btn"
          data-lightbox-type="video"
          data-lightbox-src="${escapeHtml(clip.videoSrc)}"
          data-lightbox-poster="${escapeHtml(clip.posterSrc)}"
          data-lightbox-title="${escapeHtml(project.title + ' — ' + clip.label)}"
          data-lightbox-live="${escapeHtml(project.liveUrl)}"
          aria-label="Expand ${escapeHtml(clip.label)} in theater view"
        >
          Expand HD ⤢
        </button>
      </div>
    `;
  }

  function renderVideoFrame(project, clip) {
    return `
      <div class="media-frame">
        <div class="media-bar">
          <div class="media-caption" title="${escapeHtml(clip.label)}">${escapeHtml(clip.label)}</div>
          <div class="media-bar-actions">
            <button
              type="button"
              class="mini-btn"
              data-toggle-video="${escapeHtml(clip.id)}"
              aria-label="Play or pause ${escapeHtml(clip.label)}"
            >
              Play
            </button>
            <button
              type="button"
              class="mini-btn"
              data-replay-video="${escapeHtml(clip.id)}"
              aria-label="Replay ${escapeHtml(clip.label)}"
            >
              ↻ Replay
            </button>
            <a
              href="${escapeHtml(project.liveUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="mini-btn live"
              aria-label="Open ${escapeHtml(project.title)} site"
            >
              Open Site ↗
            </a>
          </div>
        </div>
        ${renderVideoViewport(project, clip)}
      </div>
    `;
  }

  function renderMultiVideoStage(project) {
    const clips = (project.media && project.media.clips) || [];
    const first = clips[0];
    if (!first) return '';

    return `
      <div class="media-stage-stack" data-video-tabs-project="${escapeHtml(project.id)}" data-active-clip="0">
        <div class="media-frame">
          <div class="media-bar">
            <div class="media-caption" data-video-tab-caption title="${escapeHtml(first.label)}">${escapeHtml(first.label)}</div>
            <div class="media-bar-actions">
              <button
                type="button"
                class="mini-btn"
                data-toggle-video="${escapeHtml(first.id)}"
                data-video-tab-toggle
                aria-label="Play or pause ${escapeHtml(first.label)}"
              >
                Play
              </button>
              <button
                type="button"
                class="mini-btn"
                data-replay-video="${escapeHtml(first.id)}"
                data-video-tab-replay
                aria-label="Replay ${escapeHtml(first.label)}"
              >
                ↻ Replay
              </button>
              <a
                href="${escapeHtml(project.liveUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="mini-btn live"
                aria-label="Open ${escapeHtml(project.title)} site"
              >
                Open Site ↗
              </a>
            </div>
          </div>
          <div class="media-viewport" data-video-tab-viewport>
            <video
              id="video-${escapeHtml(first.id)}"
              data-autoplay-once="true"
              muted
              playsinline
              preload="metadata"
              poster="${escapeHtml(first.posterSrc)}"
              aria-label="${escapeHtml(project.title)} — ${escapeHtml(first.label)}"
            >
              <source src="${escapeHtml(first.videoSrc)}" type="video/mp4" />
            </video>
            <span class="media-status-badge" id="vbadge-${escapeHtml(first.id)}" data-video-tab-badge>HD · Plays once</span>
            <button
              type="button"
              class="media-expand-btn"
              data-video-tab-expand
              data-lightbox-type="video"
              data-lightbox-src="${escapeHtml(first.videoSrc)}"
              data-lightbox-poster="${escapeHtml(first.posterSrc)}"
              data-lightbox-title="${escapeHtml(project.title + ' — ' + first.label)}"
              data-lightbox-live="${escapeHtml(project.liveUrl)}"
              aria-label="Expand ${escapeHtml(first.label)} in theater view"
            >
              Expand HD ⤢
            </button>
          </div>
        </div>
        <div class="media-tab-strip" role="tablist" aria-label="${escapeHtml(project.title)} gameplay clips">
          ${clips
            .map(
              (clip, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="media-tab-btn${idx === 0 ? ' is-active' : ''}"
                  data-video-tab-idx="${idx}"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                >
                  <span class="media-tab-num">0${idx + 1}</span>
                  <span class="media-tab-label">${escapeHtml(clip.label.replace(/^Clip\s+\d+\s+·\s+/i, ''))}</span>
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderMixedVideoAndGalleryStage(project) {
    const media = project.media || {};
    const video = media.video;
    const images = media.images || [];
    if (!video) return renderImageGallery(project);

    const fitClass = media.imageFit === 'contain' ? ' is-contain' : '';

    return `
      <div class="media-stage-stack${fitClass}" data-mixed-stage-project="${escapeHtml(project.id)}" data-mixed-active="video">
        <div class="media-frame">
          <div class="media-bar">
            <div class="media-caption" data-mixed-caption title="${escapeHtml(video.label)}">${escapeHtml(video.label)}</div>
            <div class="media-bar-actions">
              <div class="media-bar-video-controls" data-mixed-video-controls>
                <button
                  type="button"
                  class="mini-btn"
                  data-toggle-video="${escapeHtml(video.id)}"
                  aria-label="Play or pause ${escapeHtml(video.label)}"
                >
                  Play
                </button>
                <button
                  type="button"
                  class="mini-btn"
                  data-replay-video="${escapeHtml(video.id)}"
                  aria-label="Replay ${escapeHtml(video.label)}"
                >
                  ↻ Replay
                </button>
              </div>
              <div class="media-bar-gallery-controls" data-mixed-gallery-controls hidden>
                <button
                  type="button"
                  class="mini-btn"
                  data-mixed-step="-1"
                  aria-label="Previous infographic"
                >
                  ‹
                </button>
                <button
                  type="button"
                  class="mini-btn"
                  data-mixed-step="1"
                  aria-label="Next infographic"
                >
                  ›
                </button>
              </div>
              <a
                href="${escapeHtml(project.liveUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="mini-btn live"
                aria-label="Open ${escapeHtml(project.title)} site"
              >
                Open Site ↗
              </a>
            </div>
          </div>

          <div class="media-viewport" data-mixed-video-pane>
            <video
              id="video-${escapeHtml(video.id)}"
              data-autoplay-once="true"
              muted
              playsinline
              preload="metadata"
              poster="${escapeHtml(video.posterSrc)}"
              aria-label="${escapeHtml(project.title)} — ${escapeHtml(video.label)}"
            >
              <source src="${escapeHtml(video.videoSrc)}" type="video/mp4" />
            </video>
            <span class="media-status-badge" id="vbadge-${escapeHtml(video.id)}">HD · Plays once</span>
            <button
              type="button"
              class="media-expand-btn"
              data-lightbox-type="video"
              data-lightbox-src="${escapeHtml(video.videoSrc)}"
              data-lightbox-poster="${escapeHtml(video.posterSrc)}"
              data-lightbox-title="${escapeHtml(project.title + ' — ' + video.label)}"
              data-lightbox-live="${escapeHtml(project.liveUrl)}"
              aria-label="Expand ${escapeHtml(video.label)} in theater view"
            >
              Expand HD ⤢
            </button>
          </div>

          <button
            type="button"
            class="media-shot-btn"
            data-mixed-gallery-pane
            data-lightbox-type="gallery"
            data-lightbox-project="${escapeHtml(project.id)}"
            data-lightbox-index="0"
            data-lightbox-live="${escapeHtml(project.liveUrl)}"
            aria-label="Expand ${escapeHtml(project.title)} data evaluation infographics"
            hidden
          >
            <img
              data-mixed-gallery-img
              src="${escapeHtml(images[0] ? images[0].src : '')}"
              alt="${escapeHtml(images[0] ? project.title + ' — ' + images[0].label : project.title)}"
              loading="lazy"
              decoding="async"
            />
            <span class="media-status-badge" data-mixed-gallery-badge>1 / ${images.length}</span>
            <span class="media-expand-btn">Expand ⤢</span>
          </button>
        </div>

        <div class="gallery-thumbs gallery-thumbs--5" role="tablist" aria-label="${escapeHtml(project.title)} walkthrough and data audit slides">
          <button
            type="button"
            role="tab"
            class="gallery-thumb is-active"
            data-mixed-tab="video"
            aria-selected="true"
            title="${escapeHtml(video.label)}"
          >
            <img src="${escapeHtml(video.posterSrc)}" alt="${escapeHtml(video.label)}" loading="lazy" decoding="async" />
            <span class="gallery-thumb-label">▶ App Demo</span>
          </button>
          ${images
            .map(
              (img, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="gallery-thumb"
                  data-mixed-tab="image"
                  data-mixed-img-idx="${idx}"
                  aria-selected="false"
                  title="${escapeHtml(img.label)}"
                >
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.label)}" loading="lazy" decoding="async" />
                  <span class="gallery-thumb-label">${escapeHtml(img.shortLabel)}</span>
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderImageGallery(project) {
    const images = (project.media && project.media.images) || [];
    const first = images[0];
    if (!first) return '';
    const totalLabel = String(images.length).padStart(2, '0');
    const fitClass = project.media && project.media.imageFit === 'contain' ? ' is-contain' : '';
    const thumbColsClass = images.length === 4 ? ' gallery-thumbs--4' : '';

    return `
      <div class="media-stage-stack${fitClass}" data-gallery-project="${escapeHtml(project.id)}" data-gallery-index="0">
        <div class="media-frame">
          <div class="media-bar">
            <div class="media-caption" data-gallery-caption title="${escapeHtml(first.label)}">01 / ${totalLabel} · ${escapeHtml(first.label)}</div>
            <div class="media-bar-actions">
              <button
                type="button"
                class="mini-btn"
                data-gallery-step="-1"
                aria-label="Previous screenshot for ${escapeHtml(project.title)}"
              >
                ‹
              </button>
              <button
                type="button"
                class="mini-btn"
                data-gallery-step="1"
                aria-label="Next screenshot for ${escapeHtml(project.title)}"
              >
                ›
              </button>
              <a
                href="${escapeHtml(project.liveUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="mini-btn live"
                aria-label="Open ${escapeHtml(project.title)} site"
              >
                Open Site ↗
              </a>
            </div>
          </div>
          <button
            type="button"
            class="media-shot-btn"
            data-lightbox-type="gallery"
            data-lightbox-project="${escapeHtml(project.id)}"
            data-lightbox-index="0"
            data-lightbox-live="${escapeHtml(project.liveUrl)}"
            aria-label="Expand ${escapeHtml(project.title)} screenshot gallery"
          >
            <img
              data-gallery-main-img
              src="${escapeHtml(first.src)}"
              alt="${escapeHtml(project.title + ' — ' + first.label)}"
              loading="lazy"
              decoding="async"
            />
            <span class="media-status-badge" data-gallery-badge>1 / ${images.length} · ${escapeHtml(first.shortLabel)}</span>
            <span class="media-expand-btn">Expand ⤢</span>
          </button>
        </div>
        <div class="gallery-thumbs${thumbColsClass}" role="group" aria-label="${escapeHtml(project.title)} screenshots">
          ${images
            .map(
              (img, idx) => `
                <button
                  type="button"
                  class="gallery-thumb${idx === 0 ? ' is-active' : ''}"
                  data-gallery-select="${idx}"
                  aria-pressed="${idx === 0 ? 'true' : 'false'}"
                  title="${escapeHtml(img.label)}"
                >
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.label)}" loading="lazy" decoding="async" />
                  <span class="gallery-thumb-label">${escapeHtml(img.shortLabel)}</span>
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function highlightSql(sql) {
    const tokenRe = /("(?:[^"\\]|\\.)*")|\b(WITH|AS|SELECT|FROM|WHERE|LAG|OVER|ORDER|BY|AND|OR)\b|(-?\d+(?:\.\d+)?)/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = tokenRe.exec(sql)) !== null) {
      if (m.index > last) {
        out += escapeHtml(sql.slice(last, m.index));
      }
      if (m[1]) {
        out += `<span class="sql-ident">${escapeHtml(m[1])}</span>`;
      } else if (m[2]) {
        out += `<span class="sql-kw">${escapeHtml(m[2])}</span>`;
      } else if (m[3]) {
        out += `<span class="sql-num">${escapeHtml(m[3])}</span>`;
      }
      last = tokenRe.lastIndex;
    }
    if (last < sql.length) {
      out += escapeHtml(sql.slice(last));
    }
    return out;
  }

  function renderSqlThresholdSummary(showcase, threshold = -50) {
    const stories = (showcase && showcase.thresholdStories) || {};
    const story = stories[String(threshold)] || stories['-50'];
    if (!story) return '';
    const isWipeout = Number(threshold) <= -50;
    return `
      <div class="sql-threshold-summary-inner${isWipeout ? ' is-wipeout' : ''}">
        <strong>${escapeHtml(story.title)}</strong>
        <p>${escapeHtml(story.detail)}</p>
      </div>
    `;
  }

  function renderSqlSplitBody(showcase, mode = 'adjusted') {
    const split = (showcase && showcase.splitDemo) || {};
    const data = mode === 'raw' ? split.raw : split.adjusted;
    if (!data) return '';

    return `
      <div class="sql-split-result-bar${data.isAlert ? ' is-alert' : ' is-safe'}">
        <div class="sql-split-equation">
          <span class="sql-split-eq-label">Comparison</span>
          <strong>${escapeHtml(data.formula)}</strong>
        </div>
        <div class="sql-split-equation">
          <span class="sql-split-eq-label">SQL Reports</span>
          <strong class="sql-split-pct">${escapeHtml(data.pct)}</strong>
        </div>
        <div class="sql-split-verdict-copy">
          <span class="sql-status-pill ${data.isAlert ? 'sql-status-pill--alert' : 'sql-status-pill--safe'}">
            ${escapeHtml(data.status)}
          </span>
          <p>${escapeHtml(data.note)}</p>
        </div>
      </div>
    `;
  }

  function renderSqlStockRows(showcase, threshold = -50) {
    const stocks = (showcase && showcase.stocks) || [];
    const maxMag = 60;
    const wipeoutLineLeft = `${((50 / maxMag) * 100).toFixed(2)}%`;

    return stocks
      .map((st) => {
        const mag = Math.min(maxMag, Math.abs(st.worstPct));
        const fillWidth = `${((mag / maxMag) * 100).toFixed(2)}%`;
        const breached = st.worstPct <= threshold;
        const isWipeout = st.worstPct <= -50;
        const badgeText = isWipeout
          ? 'WIPEOUT (-50%+)'
          : breached
            ? `CROSSED ${threshold}%`
            : 'SAFE';

        return `
          <div class="sql-stock-row${breached ? ' is-breached' : ''}">
            <div class="sql-stock-top">
              <div class="sql-stock-id">
                <strong>${escapeHtml(st.name || st.ticker)} (${escapeHtml(st.ticker)})</strong>
                <span>${escapeHtml(st.range)} · ${Number(st.days).toLocaleString('en-US')} trading days</span>
              </div>
              <div class="sql-stock-stat">
                <span class="sql-worst-num">${escapeHtml(st.worstPct.toFixed(2))}%</span>
                <span class="sql-worst-date">${escapeHtml(st.worstDate)}</span>
                <span class="sql-etf-impact-pill${isWipeout ? ' is-alert' : ''}">${escapeHtml(st.etf1kAfter || '')}</span>
                <span class="sql-status-pill ${isWipeout ? 'sql-status-pill--alert' : breached ? 'sql-status-pill--warn' : 'sql-status-pill--safe'}">
                  ${escapeHtml(badgeText)}
                </span>
              </div>
            </div>
            <div class="sql-bar-track" aria-hidden="true">
              <div class="sql-bar-wipeout-line" style="left: ${wipeoutLineLeft};" title="-50% 2x ETF Wipeout Line"></div>
              <div class="sql-bar-fill${isWipeout ? ' is-alert' : breached ? ' is-warn' : ''}" style="width: ${fillWidth};"></div>
            </div>
            <div class="sql-stock-foot">
              <span>${escapeHtml(st.context)}</span>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderSqlShowcaseStage(project) {
    const sc = project.sqlShowcase;
    if (!sc) return '';
    const premise = sc.premise || {};
    const splitSetup = (sc.splitDemo && sc.splitDemo.setup) || '';
    const thresholdOptions = [
      { value: -50, label: '-50% · Total Wipeout' },
      { value: -30, label: '-30% · Severe Crash' },
      { value: -25, label: '-25% · Major Shock' },
      { value: -10, label: '-10% · Rough Day' },
    ];

    return `
      <div class="sql-showcase-stage" data-sql-project="${escapeHtml(project.id)}">
        <div class="sql-premise-banner">
          <span class="eyebrow-label">The Question Behind This SQL Study</span>
          <h3 class="sql-premise-title">${escapeHtml(premise.headline || '')}</h3>
          <p class="sql-premise-body">${escapeHtml(premise.body || '')}</p>
          <div class="sql-premise-verdict">${escapeHtml(premise.verdict || '')}</div>
        </div>

        <div class="sql-panel" aria-label="Verified 4-stock intraday drawdown explorer">
          <div class="sql-panel-head">
            <div>
              <span class="eyebrow-label">Step 01 · Interactive Risk Explorer (${Number(sc.totalDays).toLocaleString('en-US')} Days Tested in SQL)</span>
              <h3 class="sql-panel-title">See How Close Each Stock Came</h3>
            </div>
            <div class="sql-threshold-bar" role="group" aria-label="Screen drawdown threshold">
              ${thresholdOptions
                .map(
                  (opt) => `
                    <button
                      type="button"
                      class="filter-pill${opt.value === -50 ? ' is-active' : ''}"
                      data-sql-threshold="${opt.value}"
                      aria-pressed="${opt.value === -50 ? 'true' : 'false'}"
                    >
                      ${escapeHtml(opt.label)}
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>
          <p class="sql-panel-sub">
            Click a single-day drop threshold below to test all 4 tech giants and see what each stock’s worst day would do to a $1,000 2x ETF:
          </p>
          <div class="sql-threshold-summary" data-sql-threshold-summary aria-live="polite">
            ${renderSqlThresholdSummary(sc, -50)}
          </div>
          <div class="sql-wipeout-legend">
            <span class="sql-legend-marker" aria-hidden="true"></span>
            <span>Dashed red line marks -50% in one day — the exact point where a 2x daily-reset ETF hits $0 permanently.</span>
          </div>
          <div class="sql-stock-list" data-sql-stock-list>
            ${renderSqlStockRows(sc, -50)}
          </div>
        </div>

        <div class="sql-panel" aria-label="Stock-split false alarm walkthrough">
          <div class="sql-panel-head">
            <div>
              <span class="eyebrow-label">Step 02 · Why Data Cleaning Mattered in SQL</span>
              <h3 class="sql-panel-title">Why the SQL Query Had to Adjust for Stock Splits</h3>
            </div>
            <div class="sql-split-toggle" role="group" aria-label="Price adjustment mode">
              <button
                type="button"
                class="filter-pill is-active"
                data-sql-split-mode="adjusted"
                aria-pressed="true"
              >
                With Split Adjustment (Accurate SQL)
              </button>
              <button
                type="button"
                class="filter-pill"
                data-sql-split-mode="raw"
                aria-pressed="false"
              >
                Without Split Adjustment (Naive Bug)
              </button>
            </div>
          </div>
          <div class="sql-split-story">
            <span class="eyebrow-label">Example Walkthrough</span>
            <p>${escapeHtml(splitSetup)}</p>
          </div>
          <div class="sql-split-body" data-sql-split-body>
            ${renderSqlSplitBody(sc, 'adjusted')}
          </div>
        </div>

        <div class="sql-code-panel">
          <div class="sql-panel-head">
            <div>
              <span class="eyebrow-label">Step 03 · Behind the Scenes</span>
              <h3 class="sql-panel-title">How the PostgreSQL Query Works</h3>
            </div>
            ${
              project.repoUrl
                ? `<a href="${escapeHtml(project.repoUrl)}/blob/main/ETF.sql" target="_blank" rel="noopener noreferrer" class="mini-btn live">
                    Open ETF.sql on GitHub ↗
                  </a>`
                : ''
            }
          </div>
          <div class="sql-annotations">
            ${(sc.sqlAnnotations || [])
              .map(
                (ann) => `
                  <div class="sql-annotation-card">
                    <span class="thought-subcard-kicker">${escapeHtml(ann.step)}</span>
                    <strong>${escapeHtml(ann.title)}</strong>
                    <p>${escapeHtml(ann.detail)}</p>
                  </div>
                `
              )
              .join('')}
          </div>
          <details class="sql-code-details">
            <summary>Inspect Full PostgreSQL Query (ETF.sql)</summary>
            <pre class="sql-code-block"><code>${highlightSql(sc.sqlQuery || '')}</code></pre>
          </details>
        </div>
      </div>
    `;
  }

  function renderPreviewStage(project) {
    const media = project.media;

    if (media.type === 'sql-showcase') {
      return renderSqlShowcaseStage(project);
    }

    if (media.type === 'multi-video') {
      return renderMultiVideoStage(project);
    }

    if (media.type === 'video') {
      return renderVideoFrame(project, media);
    }

    if (media.type === 'gallery-and-video') {
      return renderMixedVideoAndGalleryStage(project);
    }

    if (media.type === 'gallery') {
      return renderImageGallery(project);
    }

    return `
      <div class="media-frame">
        <div class="media-bar">
          <div class="media-caption" title="${escapeHtml(project.liveUrl)}">${escapeHtml(project.liveHost)}</div>
          <div class="media-bar-actions">
            <a
              href="${escapeHtml(project.liveUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="mini-btn live"
              aria-label="Open ${escapeHtml(project.title)} site"
            >
              Open Site ↗
            </a>
          </div>
        </div>
        <button
          type="button"
          class="media-shot-btn"
          data-lightbox-type="image"
          data-lightbox-src="${escapeHtml(media.src)}"
          data-lightbox-title="${escapeHtml(project.title + ' — ' + project.liveHost)}"
          data-lightbox-live="${escapeHtml(project.liveUrl)}"
          aria-label="Expand live preview of ${escapeHtml(project.title)}"
        >
          <img
            src="${escapeHtml(media.src)}"
            alt="${escapeHtml(project.title)} live website preview"
            loading="lazy"
            decoding="async"
          />
          <span class="media-expand-btn">Expand ⤢</span>
        </button>
      </div>
    `;
  }

  function renderArchitectureFlow(project) {
    const nodes = project.architectureNodes || [];
    if (!nodes.length) return '';

    const pipelineHtml = nodes
      .map((node, idx) => {
        const connector =
          idx < nodes.length - 1
            ? `<div class="arch-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></div>`
            : '';
        return `
          <button
            type="button"
            class="arch-node${idx === 0 ? ' is-selected' : ''}"
            data-arch-idx="${idx}"
            aria-pressed="${idx === 0 ? 'true' : 'false'}"
          >
            <span class="arch-step">${escapeHtml(node.step)}</span>
            <span class="arch-node-title">${escapeHtml(node.title)}</span>
            <span class="arch-node-tech">${escapeHtml(node.tech)}</span>
          </button>
          ${connector}
        `;
      })
      .join('');

    const first = nodes[0];
    return `
      <div class="arch-flow-box">
        <div class="arch-pipeline" role="group" aria-label="Interactive architecture pipeline stages">
          ${pipelineHtml}
        </div>
        <div class="arch-detail-panel" id="arch-detail-panel">
          <div class="arch-detail-head">
            <strong>${escapeHtml(first.title)}</strong>
            <span class="arch-detail-tech">${escapeHtml(first.tech)}</span>
          </div>
          <p>${escapeHtml(first.detail)}</p>
        </div>
      </div>
    `;
  }

  function renderBiomeStrip(biomes) {
    if (!biomes || !biomes.length) return '';
    return `
      <div class="biome-strip-wrap">
        <div class="eyebrow-label">Vertical Progression · Six Biomes (0m to 1,020m)</div>
        <div class="biome-strip" aria-label="Six vertical biomes from 0m to 1020m">
          ${biomes
            .map(
              (b) => `
                <div class="biome-cell">
                  <div class="alt">${escapeHtml(b.alt)}</div>
                  <div class="name">${escapeHtml(b.name)}</div>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderDataBenchmark(project) {
    const bench = project && project.dataBenchmark;
    if (!bench) return '';

    const pipelineHtml =
      bench.pipeline && bench.pipeline.length
        ? `
          <div class="inline-pipeline inline-pipeline--ai" aria-label="${escapeHtml(project.title)} data pipeline">
            ${bench.pipeline.map((step) => `<span>${escapeHtml(step)}</span>`).join('<span class="inline-pipeline-sep" aria-hidden="true">→</span>')}
          </div>
        `
        : '';

    const headerHtml = (bench.columns || [])
      .map((col) => `<th scope="col">${escapeHtml(col)}</th>`)
      .join('');

    const rowsHtml = (bench.rows || [])
      .map(
        (row) => `
          <tr${row.highlight ? ' class="is-highlight"' : ''}>
            ${(row.cells || []).map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}
          </tr>
        `
      )
      .join('');

    return `
      ${pipelineHtml}
      <div class="data-benchmark-box">
        <span class="eyebrow-label">${escapeHtml(bench.kicker || 'Data Evaluation Benchmark')}</span>
        <div class="data-benchmark-table-wrap">
          <table class="data-benchmark-table">
            <thead>
              <tr>${headerHtml}</tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        ${bench.footnote ? `<p class="data-benchmark-note">${escapeHtml(bench.footnote)}</p>` : ''}
      </div>
    `;
  }

  function renderInlinePipeline(steps, cat = 'data', ariaLabel = 'Data pipeline') {
    if (!steps || !steps.length) return '';
    const mod = cat === 'ai' ? ' inline-pipeline--ai' : '';
    return `
      <div class="inline-pipeline${mod}" aria-label="${escapeHtml(ariaLabel)}">
        ${steps.map((s) => `<span>${escapeHtml(s)}</span>`).join('<span class="inline-pipeline-sep" aria-hidden="true">→</span>')}
      </div>
    `;
  }

  window.Portfolio.Visuals = {
    renderPreviewStage,
    renderArchitectureFlow,
    renderBiomeStrip,
    renderDataBenchmark,
    renderInlinePipeline,
    renderSqlShowcaseStage,
    renderSqlThresholdSummary,
    renderSqlSplitBody,
    renderSqlStockRows,
    highlightSql,
  };
})();
