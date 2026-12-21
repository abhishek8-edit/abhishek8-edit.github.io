/* =========================================================================
   ABHISHEK — PORTFOLIO INTERACTIONS & RENDERING
   Minimal, intentional motion and zero gimmicks.
   ========================================================================= */

(function () {
  const data = window.PORTFOLIO;
  if (!data) return;

  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function isEmbed(url) {
    return /youtube\.com\/embed|player\.vimeo\.com/i.test(url);
  }

  /* Year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Apply Brand & Showreel */
  const heroReelDur = document.getElementById('heroReelDur');
  if (heroReelDur) heroReelDur.textContent = data.showreel.duration.split(' ')[0];

  const showreelTitle = document.getElementById('showreelTitle');
  const showreelDuration = document.getElementById('showreelDuration');
  if (showreelTitle) showreelTitle.textContent = data.showreel.title;
  if (showreelDuration) showreelDuration.textContent = `DURATION — ${data.showreel.duration}`;

  if (data.showreel.thumbnailUrl) {
    const bg = document.getElementById('showreelBg');
    const heroBg = document.getElementById('heroFrameBg');
    if (bg) bg.style.backgroundImage = `linear-gradient(180deg, rgba(48,56,43,0.28), rgba(48,56,43,0.58)), url("${data.showreel.thumbnailUrl}")`;
    if (heroBg) heroBg.style.backgroundImage = `linear-gradient(180deg, rgba(48,56,43,0.34), rgba(48,56,43,0.68)), url("${data.showreel.thumbnailUrl}")`;
  }

  if (data.brand.portraitUrl) {
    const pc = document.getElementById('portraitContainer');
    if (pc) pc.innerHTML = `<img src="${data.brand.portraitUrl}" alt="${data.brand.name} — ${data.brand.role}" />`;
  }

  /* Contact email & social placeholders */
  const emailBtn = document.getElementById('contactEmailBtn');
  const emailText = document.getElementById('contactEmailText');
  if (emailBtn) emailBtn.href = `mailto:${data.brand.email}`;
  if (emailText) emailText.textContent = data.brand.email;

  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(data.brand.email);
      showToast(`Copied ${data.brand.email}`);
    } catch {
      showToast(`Email: ${data.brand.email}`);
    }
  });

  document.querySelectorAll('[data-social]').forEach((link) => {
    const key = link.dataset.social;
    const url = data.social[key];
    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`Add your ${key} URL in data.js → social.${key}`);
      });
    }
  });

  /* Mobile menu */
  const menuBtn = document.getElementById('menuBtn');
  const mobilePanel = document.getElementById('mobilePanel');
  menuBtn?.addEventListener('click', () => {
    const open = mobilePanel.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobilePanel.setAttribute('aria-hidden', String(!open));
  });
  mobilePanel?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobilePanel.classList.remove('open');
      menuBtn?.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
      mobilePanel.setAttribute('aria-hidden', 'true');
    });
  });

  /* Preview Modal */
  const modal = document.getElementById('videoModal');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalMedia = document.getElementById('modalMedia');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');

  function openModal(cat, title, desc, url) {
    if (!modal) return;
    modalCat.textContent = cat;
    modalTitle.textContent = title;
    modalDesc.textContent = desc || '';
    if (url) {
      modalMedia.innerHTML = isEmbed(url)
        ? `<iframe src="${url}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${title}"></iframe>`
        : `<video src="${url}" controls autoplay playsinline></video>`;
    } else {
      modalMedia.innerHTML = `
        <span class="mono" style="font-size:0.72rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--bone-muted);">Editable Video Slot</span>
        <p style="max-width:440px;font-size:0.94rem;color:var(--bone-dim);">
          Drop your MP4 inside the assets folder and set <code>videoUrl</code> in <code>data.js</code> to play it directly here.
        </p>
      `;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalMedia.innerHTML = '';
    document.body.style.overflow = '';
  }

  document.getElementById('openShowreel')?.addEventListener('click', () => {
    openModal('Showreel', data.showreel.title, data.showreel.description, data.showreel.videoUrl);
  });
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  /* Render Selected Work — Asymmetrical Editorial Gallery */
  const grid = document.getElementById('editorialGrid');
  const projectCount = document.getElementById('projectCount');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));

  function renderWork(filter = 'all') {
    if (!grid) return;
    const list = filter === 'all'
      ? data.projects
      : data.projects.filter((p) => p.category === filter);

    grid.classList.toggle('filtered', filter !== 'all');
    if (projectCount) {
      projectCount.textContent = `${list.length} ${list.length === 1 ? 'project' : 'projects'}`;
    }

    grid.innerHTML = list.map((p) => {
      const spanClass = p.layout === 'wide' ? 'span-wide' : p.layout === 'tall' ? 'span-tall' : 'span-half';
      const ratioClass = p.aspect === '9:16' ? 'ratio-9-16' : 'ratio-16-9';
      const bgStyle = p.thumbnailUrl
        ? `background-image: linear-gradient(180deg, rgba(41,40,32,0.18), rgba(41,40,32,0.62)), url('${p.thumbnailUrl}');`
        : `background-color: ${p.tone};`;

      return `
        <article class="work-item ${spanClass}">
          <div class="work-media ${ratioClass}">
            <div class="work-media-bg" style="${bgStyle}"></div>
            <div class="work-media-top">
              <span class="spec-tag">${p.typeLabel}</span>
              <span>${p.aspect}</span>
            </div>
            <div class="work-media-center">
              <button type="button" class="work-preview-btn" data-preview="${p.id}">
                <span>▶ Preview</span>
              </button>
            </div>
            <div class="work-media-bottom">
              <span>${p.thumbnailUrl ? '' : 'Thumbnail placeholder'}</span>
              <span>${p.duration.split(' ')[0]}</span>
            </div>
          </div>
          <div>
            <div class="work-meta-head">
              <span class="work-cat">${p.categoryLabel}</span>
              <span class="work-duration">${p.duration}</span>
            </div>
            <h3 class="work-title">${p.title}</h3>
            <p class="work-desc">${p.shortDesc}</p>
            <div class="work-actions">
              <a href="case-study.html?id=${p.id}" class="text-link">
                <span>View Project</span>
                <span aria-hidden="true">↗</span>
              </a>
              <button type="button" class="text-link text-link-muted" data-preview="${p.id}">
                <span>Quick Preview</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = data.projects.find((x) => x.id === btn.dataset.preview);
        if (item) openModal(item.categoryLabel, item.title, item.shortDesc, item.videoUrl);
      });
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderWork(tab.dataset.filter);
    });
  });
  renderWork('all');

  /* Render Motion Graphics Showcase */
  const motionGrid = document.getElementById('motionGrid');
  if (motionGrid) {
    motionGrid.innerHTML = data.motionShowcases.map((m) => `
      <article class="motion-card reveal">
        <button type="button" class="motion-stage" style="width:100%;text-align:left;" data-motion="${m.id}">
          <div class="motion-stage-top">
            <span>${m.tag}</span>
            <span>${m.duration}</span>
          </div>
          <div class="motion-stage-center">
            <span class="motion-display">${m.title}</span>
            <span class="motion-play-note">▶ CLICK TO PREVIEW REEL SLOT</span>
          </div>
          <div class="motion-stage-top">
            <span>Editable motion asset</span>
            <span>16:10</span>
          </div>
        </button>
        <div class="motion-meta">
          <div>
            <h3 class="motion-title">${m.title}</h3>
            <p class="motion-desc">${m.desc}</p>
          </div>
        </div>
      </article>
    `).join('');

    motionGrid.querySelectorAll('[data-motion]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = data.motionShowcases.find((x) => x.id === btn.dataset.motion);
        if (item) openModal('Motion Graphics', item.title, item.desc, item.videoUrl);
      });
    });
  }

  /* Render Case Studies Index */
  const caseList = document.getElementById('caseList');
  if (caseList) {
    caseList.innerHTML = data.projects.map((p, idx) => `
      <a href="case-study.html?id=${p.id}" class="case-row reveal">
        <span class="case-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="case-row-title">${p.title}</span>
        <span class="case-row-meta">${p.categoryLabel} &bull; ${p.typeLabel}</span>
        <span class="case-row-cta">Read Case Study ↗</span>
      </a>
    `).join('');
  }

  /* Render Services */
  const servicesList = document.getElementById('servicesList');
  if (servicesList) {
    servicesList.innerHTML = data.services.map((s) => `
      <article class="service-item reveal">
        <span class="service-num">${s.num}</span>
        <div>
          <h3 class="service-title">${s.title}</h3>
          <p class="service-desc">${s.desc}</p>
          <span class="service-for">${s.forWho}</span>
        </div>
      </article>
    `).join('');
  }

  /* Scroll-spy active nav (clears cleanly on non-nav bands like Showreel / Contact) */
  const spyIds = ['top', 'showreel', 'work', 'motion', 'case-studies', 'services', 'about', 'tools', 'contact'];
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navSet = new Set(['top', 'work', 'motion', 'case-studies', 'services', 'about']);

  function updateActiveNav() {
    const marker = window.scrollY + window.innerHeight * 0.35;
    let current = 'top';
    for (const id of spyIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= marker) current = id;
    }
    const targetNav = current === 'showreel' ? 'top' : current;
    navLinks.forEach((l) => l.classList.toggle('active', navSet.has(targetNav) && l.dataset.nav === targetNav));
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* Subtle reveal animations — never leave skipped/jumped sections hidden */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px 40px 0px' });
  reveals.forEach((el) => revealObs.observe(el));

  function revealVisibleAndAbove() {
    const fold = window.scrollY + window.innerHeight + 60;
    reveals.forEach((el) => {
      if (!el.classList.contains('in-view') && el.getBoundingClientRect().top + window.scrollY <= fold) {
        el.classList.add('in-view');
        revealObs.unobserve(el);
      }
    });
  }
  window.addEventListener('hashchange', () => setTimeout(revealVisibleAndAbove, 120));
  window.addEventListener('load', () => setTimeout(revealVisibleAndAbove, 100));
  setTimeout(revealVisibleAndAbove, 120);

  /* Subtle parallax on hero editorial frame (respects reduced motion) */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroFrame = document.querySelector('.hero-frame');
  if (heroFrame && !prefersReduced) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        heroFrame.style.transform = `translateY(${y * 0.04}px)`;
        ticking = false;
      });
    }, { passive: true });
  }
})();
