/* ==========================================================================
   Anumesh Adhikari — Indigo & Brass Journey Interactive Engine
   ========================================================================== */

(() => {
  const DATA = window.PortfolioData || {};
  const WAYPOINTS = DATA.WAYPOINTS || [];
  const PROJECTS = DATA.PROJECTS || [];
  const MILESTONES = DATA.MILESTONES || [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ACCENT_MAP = {
    gold: 'brass',
    kraft: 'brass',
    sage: 'sage',
    clay: 'clay',
    slate: 'indigo'
  };

  function mapAccent(key) {
    return ACCENT_MAP[key] || 'brass';
  }

  // ── UI Synth Sound Effects (Web Audio API) ──────────────────────────────
  const SynthFX = (() => {
    let ctx = null;
    let muted = localStorage.getItem('anumesh_ui_sound') !== 'unmuted';

    function getCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTick(vol = 0.06) {
      if (muted) return;
      const ac = getCtx();
      if (!ac) return;
      try {
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.055);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.06);
      } catch {
        // Ignore audio errors
      }
    }

    function playBell(vol = 0.06) {
      if (muted) return;
      const ac = getCtx();
      if (!ac) return;
      try {
        const now = ac.currentTime;
        [1760, 2200].forEach((freq, idx) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          const start = now + idx * 0.075;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(vol, start + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(start);
          osc.stop(start + 0.28);
        });
      } catch {
        // Ignore audio errors
      }
    }

    return {
      isMuted: () => muted,
      toggle() {
        muted = !muted;
        localStorage.setItem('anumesh_ui_sound', muted ? 'muted' : 'unmuted');
        if (!muted) playBell(0.06);
        return muted;
      },
      tick: playTick,
      bell: playBell
    };
  })();

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function jumpToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ── Sound Toggle ────────────────────────────────────────────────────────
  function initSoundToggle() {
    const btn = $('#sound-toggle');
    const offIcon = $('#sound-icon-off');
    const onIcon = $('#sound-icon-on');
    const label = $('#sound-label');
    if (!btn) return;

    function syncUI() {
      const muted = SynthFX.isMuted();
      btn.classList.toggle('is-sound-muted', muted);
      btn.classList.toggle('is-sound-on', !muted);
      btn.setAttribute('aria-label', muted ? 'Unmute UI sounds' : 'Mute UI sounds');
      btn.title = muted ? 'Unmute UI sounds' : 'Mute UI sounds';
      if (offIcon) offIcon.classList.toggle('hidden', !muted);
      if (onIcon) onIcon.classList.toggle('hidden', muted);
      if (label) label.textContent = muted ? 'Muted' : 'Sound On';
    }

    syncUI();
    btn.addEventListener('click', () => {
      SynthFX.toggle();
      syncUI();
    });
  }

  // ── Brass Plaque Badges ─────────────────────────────────────────────────
  function initPlaques() {
    $$('.plaque-badge').forEach((badge) => {
      const trigger = () => {
        SynthFX.tick();
        badge.classList.add('pinged');
        setTimeout(() => badge.classList.remove('pinged'), 320);
      };
      badge.addEventListener('click', trigger);
      badge.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  // ── Desktop Trail SVG Nodes + Route Drawer Waypoints ────────────────────
  let activeMilestoneIndex = 0;

  function renderTrailNodes(activeIdx) {
    const group = $('#trail-nodes-group');
    if (!group) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    group.innerHTML = '';

    WAYPOINTS.forEach((wp, idx) => {
      const cy = 30 + idx * 105;
      const cx = idx % 2 === 1 ? 46 : 60;
      const isActive = idx === activeIdx;

      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'trail-node');
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', `${wp.mile}: ${wp.title}`);

      const outer = document.createElementNS(svgNS, 'circle');
      outer.setAttribute('cx', String(cx));
      outer.setAttribute('cy', String(cy));
      outer.setAttribute('r', isActive ? '12' : '9');
      outer.setAttribute('fill', isActive ? '#C9A24A' : '#1E2640');
      outer.setAttribute('stroke', isActive ? '#ECD290' : '#46507A');
      outer.setAttribute('stroke-width', isActive ? '2' : '1.5');

      const inner = document.createElementNS(svgNS, 'circle');
      inner.setAttribute('cx', String(cx));
      inner.setAttribute('cy', String(cy));
      inner.setAttribute('r', isActive ? '5' : '3.5');
      inner.setAttribute('fill', isActive ? '#151A2C' : '#C9A24A');

      const txt = document.createElementNS(svgNS, 'text');
      txt.setAttribute('x', String(cx + (idx % 2 === 1 ? -18 : 18)));
      txt.setAttribute('y', String(cy + 4));
      txt.setAttribute('fill', isActive ? '#F5EFE0' : '#8B877A');
      txt.setAttribute('font-size', '10');
      txt.setAttribute('font-family', "'JetBrains Mono', monospace");
      txt.setAttribute('font-weight', isActive ? '700' : '500');
      txt.setAttribute('text-anchor', idx % 2 === 1 ? 'end' : 'start');
      txt.textContent = `0${idx}`;

      const activate = () => {
        SynthFX.tick();
        jumpToSection(wp.id);
      };

      g.addEventListener('click', activate);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });

      g.appendChild(outer);
      g.appendChild(inner);
      g.appendChild(txt);
      group.appendChild(g);
    });
  }

  function renderDrawerWaypoints(activeId) {
    const container = $('#drawer-waypoints');
    if (!container) return;

    container.innerHTML = `
      <p class="font-mono" style="margin: 0 0 0.25rem; font-size: 11px; color: var(--ink-muted); text-transform: uppercase; letter-spacing: 0.08em;">
        Jump to any stop on the trail:
      </p>
      ${WAYPOINTS.map((wp, idx) => `
        <button type="button" class="waypoint-item ${wp.id === activeId ? 'active' : ''}" data-waypoint-id="${escapeHtml(wp.id)}">
          <div class="plaque-badge plaque-sm ${escapeHtml(mapAccent(wp.sealColor))}" style="margin-top: 2px;">
            0${idx}
          </div>
          <div style="flex: 1; min-width: 0;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
              <span class="font-mono" style="font-size: 11px; font-weight: 700; color: var(--brass-light); text-transform: uppercase;">
                ${escapeHtml(wp.mile)} // ${escapeHtml(wp.subtitle)}
              </span>
              <span class="tech-tag" style="font-size: 10px;">${escapeHtml(wp.badge)}</span>
            </div>
            <div class="font-display" style="font-weight: 700; font-size: 1.05rem; color: var(--ink-primary); margin-top: 2px;">
              ${escapeHtml(wp.title)}
            </div>
            <p class="muted-copy" style="font-size: 0.78rem; margin-top: 2px;">
              ${escapeHtml(wp.summary)}
            </p>
          </div>
          <span style="align-self: center; color: var(--ink-muted);">&rarr;</span>
        </button>
      `).join('')}
    `;

    $$('.waypoint-item', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        SynthFX.tick();
        jumpToSection(btn.dataset.waypointId);
        closeDrawer();
      });
    });
  }

  // ── Route Drawer Controls ───────────────────────────────────────────────
  const drawer = () => $('#route-drawer');
  const openMapBtn = () => $('#open-map-btn');

  function openDrawer() {
    const el = drawer();
    if (!el) return;
    const activeWp = WAYPOINTS[activeMilestoneIndex] || WAYPOINTS[0];
    renderDrawerWaypoints(activeWp ? activeWp.id : 'arrival');
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-is-open');
    if (openMapBtn()) openMapBtn().setAttribute('aria-expanded', 'true');
    SynthFX.tick();
  }

  function closeDrawer() {
    const el = drawer();
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-is-open');
    if (openMapBtn()) openMapBtn().setAttribute('aria-expanded', 'false');
  }

  function initDrawerAndSteppers() {
    const openBtn = openMapBtn();
    const closeBtn = $('#close-map-btn');
    const scrim = $('#drawer-scrim');
    const mobileWpBtn = $('#mobile-waypoint-btn');
    const prevBtn = $('#mobile-prev-btn');
    const nextBtn = $('#mobile-next-btn');

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (mobileWpBtn) mobileWpBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (scrim) scrim.addEventListener('click', closeDrawer);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        SynthFX.tick();
        const targetIdx = Math.max(0, activeMilestoneIndex - 1);
        if (WAYPOINTS[targetIdx]) jumpToSection(WAYPOINTS[targetIdx].id);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        SynthFX.tick();
        const targetIdx = Math.min(WAYPOINTS.length - 1, activeMilestoneIndex + 1);
        if (WAYPOINTS[targetIdx]) jumpToSection(WAYPOINTS[targetIdx].id);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer() && drawer().classList.contains('open')) {
        closeDrawer();
      }
    });

    $$('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SynthFX.tick();
        jumpToSection(btn.dataset.jump);
      });
    });
  }

  // ── Scroll-Driven Nepali Cycle Physics & Active Waypoint Sync ───────────
  function initJourneyPhysics() {
    const trailPath = $('#trail-center-path');
    const trailSvg = $('#trail-svg');
    const cycleAnchor = $('#desktop-cycle-anchor');
    const cycleCraft = $('#desktop-cycle');
    const rearWheel = $('.cycle-wheel-rear');
    const frontWheel = $('.cycle-wheel-front');
    const pedalArm = $('#desktop-pedal-arm');
    const mobileMini = $('#mobile-mini-cycle');

    const headerMileNum = $('#header-mile-num');
    const headerMileTitle = $('#header-mile-title');
    const mobileMileLabel = $('#mobile-mile-label');
    const mobileMileName = $('#mobile-mile-name');
    const mobilePrev = $('#mobile-prev-btn');
    const mobileNext = $('#mobile-next-btn');

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener('change', (e) => { reducedMotion = e.matches; });
    }

    const wheelCircumference = Math.PI * 48;
    let lastScrollY = window.scrollY || 0;
    let lastTime = performance.now();
    let velocity = 0;
    let leanAngle = 0;
    let rafId = null;
    let lastRenderedMilestone = -1;

    function syncMilestoneUI(idx) {
      if (idx === lastRenderedMilestone) return;
      lastRenderedMilestone = idx;
      activeMilestoneIndex = idx;
      const wp = WAYPOINTS[idx] || WAYPOINTS[0];
      if (!wp) return;

      if (headerMileNum) headerMileNum.textContent = wp.mile;
      if (headerMileTitle) headerMileTitle.textContent = wp.title;
      if (mobileMileLabel) mobileMileLabel.textContent = wp.mile;
      if (mobileMileName) mobileMileName.textContent = wp.shortName;
      if (mobilePrev) mobilePrev.disabled = idx === 0;
      if (mobileNext) mobileNext.disabled = idx === WAYPOINTS.length - 1;

      renderTrailNodes(idx);
    }

    function detectActiveWaypoint() {
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let activeIdx = 0;
      WAYPOINTS.forEach((wp, idx) => {
        const el = document.getElementById(wp.id);
        if (el && el.offsetTop <= scrollMid) {
          activeIdx = idx;
        }
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        activeIdx = WAYPOINTS.length - 1;
      }
      return activeIdx;
    }

    function updateFrame() {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      const winHeight = window.innerHeight || 800;
      const maxScroll = Math.max(docHeight - winHeight, 1);
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      const now = performance.now();
      const dt = Math.max(now - lastTime, 16);
      lastTime = now;
      const deltaY = scrollY - lastScrollY;
      lastScrollY = scrollY;

      velocity = velocity * 0.75 + (deltaY / (dt / 16)) * 0.25;
      const dir = Math.abs(velocity) < 0.2 ? 0 : velocity > 0 ? 1 : -1;
      const targetLean = reducedMotion ? 0 : dir === 1 ? 3.2 : dir === -1 ? -3.2 : 0;
      leanAngle = leanAngle * 0.82 + targetLean * 0.18;

      const wheelDeg = reducedMotion ? 0 : (scrollY / wheelCircumference) * 360;
      const bobY = reducedMotion ? 0 : Math.sin(scrollY * 0.045) * 1.8;

      if (trailPath && trailSvg && cycleAnchor) {
        try {
          const totalLen = trailPath.getTotalLength();
          const minDist = totalLen * 0.015;
          const maxDist = totalLen * 0.97;
          const dist = minDist + progress * (maxDist - minDist);
          const pt = trailPath.getPointAtLength(dist);
          const nextPt = trailPath.getPointAtLength(Math.min(dist + 6, totalLen));
          const svgRect = trailSvg.getBoundingClientRect();
          const scaleX = svgRect.width / 120;
          const scaleY = svgRect.height / 700;
          const rawAngle = (Math.atan2((nextPt.y - pt.y) * scaleY, (nextPt.x - pt.x) * scaleX) * 180) / Math.PI - 90;
          const trailTilt = Math.max(-14, Math.min(14, rawAngle));
          const pxX = pt.x * scaleX - 80;
          const pxY = pt.y * scaleY - 106;
          cycleAnchor.style.transform = `translate3d(${pxX.toFixed(1)}px, ${pxY.toFixed(1)}px, 0) rotate(${trailTilt.toFixed(1)}deg)`;
        } catch {
          // Safe fallback if SVG path length unavailable
        }
      }

      if (cycleCraft) {
        cycleCraft.style.transform = `scale(0.52) translate3d(0, ${bobY.toFixed(2)}px, 0) rotate(${leanAngle.toFixed(2)}deg)`;
      }

      if (rearWheel) rearWheel.style.transform = `rotate(${wheelDeg.toFixed(1)}deg)`;
      if (frontWheel) frontWheel.style.transform = `rotate(${wheelDeg.toFixed(1)}deg)`;
      if (pedalArm) {
        const rad = ((wheelDeg % 360) * Math.PI) / 180;
        pedalArm.setAttribute('x2', (74 + Math.cos(rad) * 11).toFixed(1));
        pedalArm.setAttribute('y2', (106 + Math.sin(rad) * 11).toFixed(1));
      }

      if (mobileMini) {
        mobileMini.style.left = `calc(${(progress * 78).toFixed(2)}% + 4px)`;
      }

      syncMilestoneUI(detectActiveWaypoint());

      if (Math.abs(velocity) > 0.05 || Math.abs(leanAngle) > 0.05) {
        rafId = requestAnimationFrame(updateFrame);
      } else {
        rafId = null;
      }
    }

    function onScroll() {
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateFrame();
  }

  // ── Mile 04: Interactive Milestones Selector ────────────────────────────
  function initMilestonesSelector() {
    const selector = $('#milestones-selector');
    const detail = $('#milestone-detail');
    if (!selector || !detail || !MILESTONES.length) return;

    let selectedIdx = 0;

    function render() {
      selector.innerHTML = MILESTONES.map((m, idx) => `
        <button type="button" class="milestone-btn ${idx === selectedIdx ? 'active' : ''}" data-milestone-idx="${idx}">
          <div class="milestone-btn-title">${escapeHtml(m.name)}</div>
          <div class="milestone-btn-sub">${escapeHtml(m.place)}</div>
        </button>
      `).join('');

      const active = MILESTONES[selectedIdx];
      detail.innerHTML = `
        <div style="flex: 1;">
          <span class="font-mono" style="font-size: 10px; text-transform: uppercase; color: var(--ink-muted); display: block;">
            Selected Milestone // ${escapeHtml(active.badge)}
          </span>
          <h3 style="font-size: 1.25rem; margin: 0.15rem 0 0.3rem;">${escapeHtml(active.name)}</h3>
          <p class="muted-copy">${escapeHtml(active.detail)}</p>
        </div>
        <div style="flex-shrink: 0;">
          <span class="font-mono" style="font-size: 10px; text-transform: uppercase; color: var(--ink-muted); display: block;">
            Highlight
          </span>
          <div class="font-mono" style="font-weight: 700; color: var(--brass-light); font-size: 0.85rem;">
            ${escapeHtml(active.impact)}
          </div>
        </div>
      `;

      $$('.milestone-btn', selector).forEach((btn) => {
        btn.addEventListener('click', () => {
          SynthFX.tick();
          selectedIdx = Number(btn.dataset.milestoneIdx);
          render();
        });
      });
    }

    render();
  }

  // ── Mile 05: Projects Archive & Specs Modal ─────────────────────────────
  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    const modal = $('#project-modal');
    if (!project || !modal) return;

    $('#modal-category').textContent = project.categoryLabel;
    $('#modal-title').textContent = project.title;
    $('#modal-summary').textContent = project.summary;
    $('#modal-highlights').innerHTML = project.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join('');
    $('#modal-tags').innerHTML = project.tags
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join('');

    const ghLink = $('#modal-github-link');
    if (ghLink) ghLink.href = project.github;

    modal.classList.remove('hidden');
    document.body.classList.add('menu-is-open');
    SynthFX.tick();
  }

  function closeProjectModal() {
    const modal = $('#project-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('menu-is-open');
  }

  function initProjectsArchive() {
    const grid = $('#projects-grid');
    const filters = $('#project-filters');
    if (!grid) return;

    function render(filter = 'all') {
      const items = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
      grid.innerHTML = items.map((p) => `
        <article class="mount-card interactive card-reveal">
          <div class="card-body">
            <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.5rem;">
              <span class="font-mono" style="font-size: 12px; font-weight: 700; color: var(--brass-light);">
                ${escapeHtml(p.code)}
              </span>
              <span class="tech-tag ${escapeHtml(mapAccent(p.badgeVariant))}">${escapeHtml(p.badge)}</span>
            </div>
            <h3 style="font-size: 1.3rem; margin-bottom: 0.35rem;">${escapeHtml(p.title)}</h3>
            <p class="muted-copy">${escapeHtml(p.summary)}</p>
            <div class="ledger-foot">
              <button type="button" class="ledger-link" data-open-project="${escapeHtml(p.id)}">
                <span>Inspect Specs</span>
                <span>&rarr;</span>
              </button>
              <a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="ledger-link">
                <span>GitHub</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>
        </article>
      `).join('');

      $$('[data-open-project]', grid).forEach((btn) => {
        btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
      });
    }

    if (filters) {
      $$('.filter-pill', filters).forEach((btn) => {
        btn.addEventListener('click', () => {
          SynthFX.tick();
          $$('.filter-pill', filters).forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          render(btn.dataset.filter);
        });
      });
    }

    $$('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });

    render('all');
  }

  function initProjectModal() {
    const modal = $('#project-modal');
    if (!modal) return;
    const closeBtn = $('#close-modal-btn');
    const doneBtn = $('#modal-done-btn');

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    if (doneBtn) doneBtn.addEventListener('click', closeProjectModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeProjectModal();
      }
    });
  }

  // ── Mile 06: Copy Email & CallAnuu Dispatch ─────────────────────────────
  function initCopyEmail() {
    const emailBtn = $('#copy-email-btn');
    const emailLabel = $('#copy-email-label');
    if (!emailBtn) return;

    emailBtn.addEventListener('click', () => {
      SynthFX.tick();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('anuumeshh@gmail.com').then(() => {
          if (emailLabel) {
            emailLabel.textContent = 'Copied';
            setTimeout(() => { emailLabel.textContent = 'Copy'; }, 2200);
          }
        }).catch(() => {});
      }
    });
  }

  function initCallAnuuPortal() {
    const form = $('#callanuu-form');
    const senderInput = $('#call-sender');
    const msgInput = $('#call-input');
    const resp = $('#call-response');
    if (!form || !msgInput || !resp) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const message = msgInput.value.trim();
      const sender = (senderInput && senderInput.value.trim()) || 'PortfolioVisitor';
      if (!message) return;

      SynthFX.tick();
      resp.textContent = 'Dispatching signal...';
      resp.style.color = 'var(--ink-muted)';

      try {
        const res = await fetch('/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message,
            sender,
            recipient: 'anumesh'
          })
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.detail || `Dispatch failed (${res.status})`);
        }

        const data = await res.json();
        resp.textContent = `Signal delivered to ${data.recipient || 'Anumesh'}.`;
        resp.style.color = 'var(--sage)';
        msgInput.value = '';
        SynthFX.bell();
      } catch (err) {
        resp.textContent = err.message || 'Could not reach /send endpoint.';
        resp.style.color = 'var(--clay)';
      }
    });
  }

  // ── Initialise ──────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initSoundToggle();
    initPlaques();
    initDrawerAndSteppers();
    initJourneyPhysics();
    initMilestonesSelector();
    initProjectsArchive();
    initProjectModal();
    initCopyEmail();
    initCallAnuuPortal();
  });
})();
