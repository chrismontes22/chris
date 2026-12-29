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

  function renderVideoFrame(project, clip) {
    return `
      <div class="browser-frame">
        <div class="browser-chrome">
          <div class="browser-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <div class="browser-url" title="${escapeHtml(clip.label)}">${escapeHtml(clip.label)}</div>
          <div class="chrome-actions">
            <button
              type="button"
              class="mini-btn"
              data-toggle-video="${escapeHtml(clip.id)}"
              aria-label="Play or pause ${escapeHtml(clip.label)}"
            >
              Pause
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
          <span class="video-badge-left" id="vbadge-${escapeHtml(clip.id)}">HD · Plays once</span>
          <button
            type="button"
            class="shot-zoom-badge"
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
      <div class="gallery-stack${fitClass}" data-gallery-project="${escapeHtml(project.id)}" data-gallery-index="0">
        <div class="browser-frame">
          <div class="browser-chrome">
            <div class="browser-dots" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <div class="browser-url" data-gallery-caption title="${escapeHtml(first.label)}">01 / ${totalLabel} · ${escapeHtml(first.label)}</div>
            <div class="chrome-actions">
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
            class="browser-shot-btn"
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
            />
            <span class="video-badge-left" data-gallery-badge>1 / ${images.length} · ${escapeHtml(first.shortLabel)}</span>
            <span class="shot-zoom-badge">Expand ⤢</span>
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
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.label)}" loading="lazy" />
                  <span class="gallery-thumb-label">${escapeHtml(img.shortLabel)}</span>
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderPreviewStage(project) {
    const media = project.media;

    if (media.type === 'multi-video') {
      return media.clips.map((clip) => renderVideoFrame(project, clip)).join('');
    }

    if (media.type === 'video') {
      return renderVideoFrame(project, media);
    }

    if (media.type === 'gallery-and-video') {
      return `${renderImageGallery(project)}${renderVideoFrame(project, media.video)}`;
    }

    if (media.type === 'gallery') {
      return renderImageGallery(project);
    }

    return `
      <div class="browser-frame">
        <div class="browser-chrome">
          <div class="browser-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <div class="browser-url" title="${escapeHtml(project.liveUrl)}">${escapeHtml(project.liveHost)}</div>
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
        <button
          type="button"
          class="browser-shot-btn"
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
          />
          <span class="shot-zoom-badge">Expand ⤢</span>
        </button>
      </div>
    `;
  }

  function renderArchitectureFlow(project) {
    const nodes = project.architectureNodes || [];
    if (!nodes.length) return '';

    const pipelineHtml = nodes
      .map((node, idx) => {
        const conduit =
          idx < nodes.length - 1 ? `<div class="arch-conduit" aria-hidden="true"></div>` : '';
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
          ${conduit}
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
          <strong>${escapeHtml(first.title)} (${escapeHtml(first.tech)}):</strong>
          <span>${escapeHtml(first.detail)}</span>
        </div>
      </div>
    `;
  }

  function renderBiomeStrip(biomes) {
    if (!biomes || !biomes.length) return '';
    return `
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
    `;
  }

  function renderDataBenchmark(project) {
    const bench = project && project.dataBenchmark;
    if (!bench) return '';

    const pipelineHtml =
      bench.pipeline && bench.pipeline.length
        ? `
          <div class="inline-pipeline inline-pipeline--ai" aria-label="${escapeHtml(project.title)} data pipeline">
            ${bench.pipeline.map((step) => `<span>${escapeHtml(step)}</span>`).join('<span>→</span>')}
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
        <span class="plain-label">${escapeHtml(bench.kicker || 'Data Evaluation Benchmark')}</span>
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
        ${steps.map((s) => `<span>${escapeHtml(s)}</span>`).join('<span>→</span>')}
      </div>
    `;
  }

  window.Portfolio.Visuals = {
    renderPreviewStage,
    renderArchitectureFlow,
    renderBiomeStrip,
    renderDataBenchmark,
    renderInlinePipeline,
  };
})();
