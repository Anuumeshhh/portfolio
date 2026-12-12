/* ==========================================================================
   Anumesh Adhikari — Interactive Portfolio UI Engine
   ========================================================================== */

(() => {
  const ICONS = window.PortfolioIcons || {};
  const {
    ORBIT_NODES = [],
    ABOUT_LOGOS = [],
    PROJECTS = [],
    SKILLS_DATA = [],
    TYPING_ROLES = [],
    TERMINAL_COMMANDS = {},
  } = window.PortfolioData || {};

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ── Web Audio API UI Sound Synthesizer ───────────────────────────────────
  const SoundFX = (() => {
    let ctx = null;
    let enabled = localStorage.getItem('ui-sound') !== 'off';

    function getCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(freq, duration, type = 'sine', gainVal = 0.045, slideTo = null) {
      if (!enabled) return;
      const ac = getCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    return {
      isEnabled: () => enabled,
      toggle() {
        enabled = !enabled;
        localStorage.setItem('ui-sound', enabled ? 'on' : 'off');
        if (enabled) this.playSuccess();
        return enabled;
      },
      playClick() { tone(520, 0.045, 'triangle', 0.04, 340); },
      playPop() { tone(440, 0.065, 'sine', 0.045, 680); },
      playSuccess() {
        tone(587.33, 0.08, 'sine', 0.04);
        setTimeout(() => tone(880, 0.11, 'sine', 0.045), 65);
      },
    };
  })();

  function initSoundToggle() {
    const btn = $('#sound-toggle');
    const onIcon = $('#sound-icon-on');
    const offIcon = $('#sound-icon-off');
    if (!btn) return;

    function syncIcons() {
      const on = SoundFX.isEnabled();
      onIcon.classList.toggle('hidden', !on);
      offIcon.classList.toggle('hidden', on);
    }
    syncIcons();

    btn.addEventListener('click', () => {
      SoundFX.toggle();
      syncIcons();
    });
  }

  function initTheme() {
    const html = document.documentElement;
    const toggle = $('#theme-toggle');
    const sunIcon = $('#theme-icon-sun');
    const moonIcon = $('#theme-icon-moon');
    if (!toggle) return;

    if (localStorage.getItem('theme') === 'light') {
      html.classList.remove('dark');
    } else {
      html.classList.add('dark');
    }

    function updateIcons() {
      const isDark = html.classList.contains('dark');
      sunIcon.classList.toggle('hidden', isDark);
      moonIcon.classList.toggle('hidden', !isDark);
    }
    updateIcons();

    toggle.addEventListener('click', () => {
      html.classList.toggle('dark');
      localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
      updateIcons();
      SoundFX.playPop();
    });
  }

  function initCursorGlow() {
    const glow = $('#cursor-glow');
    if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

    window.addEventListener('mousemove', (e) => {
      glow.style.opacity = '1';
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });
  }

  function initParticles() {
    const canvas = $('#particle-canvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(48, Math.floor((w * h) / 28000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 0.8,
      }));
    }

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('resize', resize);
    resize();

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.classList.contains('dark');
      const dotColor = isDark ? 'rgba(0, 229, 255, 0.38)' : 'rgba(8, 145, 178, 0.28)';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isDark
              ? `rgba(0, 229, 255, ${(1 - dist / 120) * 0.14})`
              : `rgba(8, 145, 178, ${(1 - dist / 120) * 0.12})`;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = isDark
            ? `rgba(168, 85, 247, ${(1 - mDist / 150) * 0.28})`
            : `rgba(124, 58, 237, ${(1 - mDist / 150) * 0.2})`;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  function initTiltAndMagnetic() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    $$('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(600px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    $$('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.2;
        const y = (e.clientY - r.top - r.height / 2) * 0.2;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initCounters() {
    $$('[data-count]').forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = `${target.toLocaleString()}+`;
          clearInterval(timer);
        } else {
          el.textContent = current.toLocaleString();
        }
      }, 28);
    });
  }

  function initMobileMenu() {
    const btn = $('#mobile-menu-btn');
    const menu = $('#mobile-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      const open = !menu.classList.contains('hidden');
      menu.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(!open));
    });
    menu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function setActiveNav(sectionId) {
    $$('.nav-link[data-section]').forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        SoundFX.playClick();
        const headerOffset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });

        const id = href.slice(1);
        if (['about', 'projects', 'skills', 'journey', 'contact'].includes(id)) {
          setActiveNav(id);
        } else if (id === 'hero') {
          setActiveNav('');
        }
      });
    });
  }

  function initScrollSpy() {
    const sections = ['about', 'projects', 'skills', 'journey', 'contact'];
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (atBottom) {
          setActiveNav('contact');
          ticking = false;
          return;
        }
        let current = '';
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 160) {
            current = id;
          }
        }
        setActiveNav(current);
        ticking = false;
      });
    }, { passive: true });
  }

  function initTyping() {
    const el = $('#typing-role');
    if (!el || !TYPING_ROLES.length) return;
    let roleIdx = 0, charIdx = 0, deleting = false, pauseMs = 0;

    function tick() {
      const role = TYPING_ROLES[roleIdx];
      if (pauseMs > 0) { pauseMs -= 50; return setTimeout(tick, 50); }
      if (!deleting) {
        charIdx++;
        el.textContent = role.substring(0, charIdx);
        if (charIdx === role.length) { deleting = true; pauseMs = 2000; }
        setTimeout(tick, 50 + Math.random() * 40);
      } else {
        charIdx--;
        el.textContent = role.substring(0, charIdx);
        if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % TYPING_ROLES.length; pauseMs = 350; }
        setTimeout(tick, 28);
      }
    }
    setTimeout(tick, 700);
  }

  function initOrbitNodes() {
    const container = $('#orbit-nodes-container');
    if (!container) return;
    const stage = container.closest('.orbit-stage');
    const cx = stage.offsetWidth / 2;
    const cy = stage.offsetHeight / 2;
    const outerR = stage.offsetWidth * 0.42;
    const innerR = stage.offsetWidth * 0.29;

    function place(nodes, radius, offsetAngle) {
      nodes.forEach((node, i) => {
        const angle = offsetAngle + (2 * Math.PI * i) / nodes.length;
        const el = document.createElement('div');
        el.className = 'orbit-node';
        el.style.left = `${cx + radius * Math.cos(angle)}px`;
        el.style.top = `${cy + radius * Math.sin(angle)}px`;
        el.setAttribute('title', node.name);
        el.innerHTML = `${ICONS[node.icon] || ''}<span class="orbit-tooltip">${node.name}</span>`;
        container.appendChild(el);
      });
    }

    place(ORBIT_NODES.filter((n) => n.ring === 'outer'), outerR, -Math.PI / 2);
    place(ORBIT_NODES.filter((n) => n.ring === 'inner'), innerR, 0);
  }

  function initAboutLogos() {
    const grid = $('#about-logo-grid');
    if (!grid) return;
    grid.innerHTML = ABOUT_LOGOS.map((item) => `
      <div class="bento-logo-tile tilt-card">
        ${ICONS[item.icon] || ''}
        <span>${item.name}</span>
      </div>
    `).join('');
  }

  function openModal(id) {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;

    $('#modal-category').textContent = `${project.categoryLabel} · ${project.badge}`;
    $('#modal-title').textContent = project.title;
    $('#modal-summary').textContent = project.summary;
    $('#modal-highlights').innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
    $('#modal-tags').innerHTML = project.tags.map((t) => `<span class="tag-chip">${t}</span>`).join('');

    const ghLink = $('#modal-github-link');
    if (project.github) {
      ghLink.href = project.github;
      ghLink.classList.remove('hidden');
    } else {
      ghLink.classList.add('hidden');
    }

    $('#project-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    $('#project-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function initProjects() {
    const gridEl = $('#projects-grid');
    const filtersEl = $('#project-filters');
    if (!gridEl || !filtersEl) return;

    function render(filter) {
      const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
      gridEl.innerHTML = list.map((p) => `
        <article class="project-card glass-card tilt-card">
          <div>
            <div class="project-top">
              <span class="project-badge">${p.badge}</span>
              <span class="project-cat">${p.categoryLabel}</span>
            </div>
            <button type="button" class="project-title-btn" data-open-project="${p.id}">${p.title}</button>
            <p class="project-summary">${p.summary}</p>
          </div>
          <div class="project-footer">
            <div class="tag-list">${p.tags.map((t) => `<span class="tag-chip">${t}</span>`).join('')}</div>
            <button type="button" class="details-btn" data-open-project="${p.id}">Details →</button>
          </div>
        </article>
      `).join('');

      gridEl.querySelectorAll('[data-open-project]').forEach((btn) => {
        btn.addEventListener('click', () => {
          SoundFX.playPop();
          openModal(btn.dataset.openProject);
        });
      });
      initTiltAndMagnetic();
    }

    filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        SoundFX.playClick();
        filtersEl.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.filter);
      });
    });

    render('all');
  }

  function initModal() {
    const modal = $('#project-modal');
    if (!modal) return;
    $('#close-modal-btn').addEventListener('click', () => { SoundFX.playClick(); closeModal(); });
    $('#modal-done-btn').addEventListener('click', () => { SoundFX.playClick(); closeModal(); });
    modal.addEventListener('click', (e) => { if (e.target === modal) { SoundFX.playClick(); closeModal(); } });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) { SoundFX.playClick(); closeModal(); }
    });
  }

  function initSkills() {
    const container = $('#skills-categories');
    const filtersEl = $('#skill-filters');
    if (!container) return;

    function renderSkills(filter = 'all') {
      const groups = filter === 'all' ? SKILLS_DATA : SKILLS_DATA.filter((g) => g.category === filter);
      container.innerHTML = groups.map((group) => `
        <div class="skill-group glass-card">
          <h3 class="skill-group-title">${group.title}</h3>
          <div class="skill-bar-list">
            ${group.items.map((item) => `
              <div class="skill-bar-row">
                <div class="skill-bar-head">
                  <span class="skill-bar-name">
                    ${item.icon && ICONS[item.icon] ? ICONS[item.icon] : ''}
                    ${item.name}
                  </span>
                  <span class="skill-pct">${item.pct}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-fill" data-pct="${item.pct}"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');

      requestAnimationFrame(() => {
        container.querySelectorAll('.skill-bar-fill').forEach((bar) => {
          bar.style.width = `${bar.dataset.pct}%`;
        });
      });
    }

    if (filtersEl) {
      filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          SoundFX.playClick();
          filtersEl.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderSkills(btn.dataset.skillFilter);
        });
      });
    }

    renderSkills('all');
  }

  function initTerminal() {
    const output = $('#terminal-output');
    const tabs = $$('.term-tab');
    if (!output || !tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        SoundFX.playClick();
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        output.innerHTML = `<code>${TERMINAL_COMMANDS[tab.dataset.cmd] || ''}</code>`;
      });
    });
  }


  function initCallAnuuPortal() {
    const portal = $('#callanuu-portal');
    if (!portal) return;

    const input = portal.querySelector('.call-input');
    const btn = portal.querySelector('.call-submit');
    const resp = portal.querySelector('.call-response');
    if (!input || !btn || !resp) return;

    btn.addEventListener('click', async () => {
      const msg = input.value.trim();
      if (!msg) return;
      resp.textContent = '⏳ Sending…';
      try {
        const result = await fetch('/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: msg,
            sender: 'PortfolioSite',
            recipient: 'anumesh',
          }),
        }).then(r => {
          if (!r.ok) return r.json().then(err => { throw new Error(err.detail || 'Failed'); });
          return r.json();
        });
        resp.textContent = `✅ Sent to ${result.recipient}`;
        input.value = '';
      } catch (e) {
        resp.textContent = `❌ ${e.message}`;
      }
    });
  }

  function initCopy() {
    const btn = $('#copy-handle-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      SoundFX.playSuccess();
      navigator.clipboard.writeText('https://github.com/Anuumeshhh').then(() => {
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 1800);
      });
    });
  }

  function initScrollAnimations() {
    const animateEls = $$('.glass-card, .timeline-item, .hero-copy, .hero-visual, .metric-card');
    const style = document.createElement('style');
    style.textContent = `
      .reveal-hidden { opacity: 0; transform: translateY(24px); }
      .reveal-visible { opacity: 1; transform: translateY(0); transition: opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1), transform 0.55s cubic-bezier(0.16, 1, 0.3, 1); }
    `;
    document.head.appendChild(style);
    animateEls.forEach((el) => el.classList.add('reveal-hidden'));

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-hidden');
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
      animateEls.forEach((el) => observer.observe(el));
    } else {
      animateEls.forEach((el) => { el.classList.remove('reveal-hidden'); el.classList.add('reveal-visible'); });
    }
  }

  function initOrbitResize() {
    let t;
    window.addEventListener('resize', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const c = $('#orbit-nodes-container');
        if (c) { c.innerHTML = ''; initOrbitNodes(); }
      }, 250);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSoundToggle();
    initTheme();
    initCursorGlow();
    initParticles();
    initMobileMenu();
    initSmoothScroll();
    initScrollSpy();
    initTyping();
    initCounters();
    initOrbitNodes();
    initAboutLogos();
    initProjects();
    initModal();
    initSkills();
    initTerminal();
    initCallAnuuPortal();
    initCopy();
    initTiltAndMagnetic();
    initScrollAnimations();
    initOrbitResize();
  });
})();