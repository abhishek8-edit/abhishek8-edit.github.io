/* =========================================================================
   ABHISHEK — PORTFOLIO INTERACTIONS, HORIZONTAL WORK CAROUSEL,
   INQUIRY FORM & FAQ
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
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function isEmbed(url) {
    return /youtube\.com\/embed|player\.vimeo\.com/i.test(url);
  }

  /* Year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Apply Brand, Portrait & Showreel */
  const heroReelDur = document.getElementById('heroReelDur');
  if (heroReelDur) heroReelDur.textContent = data.showreel.duration;

  const showreelTitle = document.getElementById('showreelTitle');
  const showreelDuration = document.getElementById('showreelDuration');
  const showreelDesc = document.getElementById('showreelDesc');
  if (showreelTitle) showreelTitle.textContent = data.showreel.title;
  if (showreelDuration) showreelDuration.textContent = `DURATION — ${data.showreel.duration}`;
  if (showreelDesc) showreelDesc.textContent = data.showreel.description;

  if (data.showreel.thumbnailUrl) {
    const bg = document.getElementById('showreelBg');
    const heroBg = document.getElementById('heroFrameBg');
    if (bg) bg.style.backgroundImage = `url("${data.showreel.thumbnailUrl}")`;
    if (heroBg) heroBg.style.backgroundImage = `url("${data.showreel.thumbnailUrl}")`;
  }

  if (data.brand.portraitUrl) {
    const pc = document.getElementById('portraitContainer');
    if (pc) pc.innerHTML = `<img src="${data.brand.portraitUrl}" alt="${data.brand.name} — ${data.brand.role}" />`;
  }

  /* Real Contact Details */
  const emailText = document.getElementById('contactEmailText');
  const waValue = document.getElementById('waValue');
  const waCard = document.getElementById('waCard');
  if (emailText) emailText.textContent = data.brand.email;
  if (waValue && data.brand.whatsappNumber) waValue.textContent = data.brand.whatsappNumber;
  if (waCard && data.brand.whatsappUrl) waCard.href = data.brand.whatsappUrl;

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
      const val = link.querySelector('.channel-card-value');
      if (val) val.textContent = url.replace(/^https?:\/\//, '');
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

  /* Video Preview Modal */
  const modal = document.getElementById('videoModal');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalMedia = document.getElementById('modalMedia');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');

  function openModal(label, title, desc, url) {
    if (!modal) return;
    modalCat.textContent = label;
    modalTitle.textContent = title;
    modalDesc.textContent = desc || '';
    if (url) {
      modalMedia.innerHTML = isEmbed(url)
        ? `<iframe src="${url}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${title}"></iframe>`
        : `<video src="${url}" controls autoplay playsinline></video>`;
    } else {
      modalMedia.innerHTML = `
        <span class="mono" style="font-size:0.72rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--bone-muted);">Video Slot Ready</span>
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

  const triggerShowreel = () =>
    openModal('Showvideo', data.showreel.title, data.showreel.description, data.showreel.videoUrl);
  document.getElementById('openShowreel')?.addEventListener('click', triggerShowreel);
  document.getElementById('watchShowreelBtn')?.addEventListener('click', triggerShowreel);
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  /* Render Visual-First Horizontal Work Carousel (anshworks-inspired) */
  const workCarousel = document.getElementById('workCarousel');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  if (workCarousel) {
    workCarousel.innerHTML = data.projects.map((p, idx) => {
      const hasVideo = p.videoUrl && !isEmbed(p.videoUrl);
      const hasRawVideo = p.rawVideoUrl && !isEmbed(p.rawVideoUrl);
      const mediaHtml = hasVideo && hasRawVideo
        ? `<div class="ba-collage-card" data-ba-card="${p.id}">
             <div class="ba-mini ba-mini-before">
               <span class="ba-mini-label">BEFORE</span>
               <video class="ba-vid-before" src="${p.rawVideoUrl}" poster="${p.rawThumbnailUrl || ''}" muted loop playsinline preload="none" aria-label="${p.title} raw footage"></video>
             </div>
             <div class="ba-mini ba-mini-after">
               <span class="ba-mini-label ba-mini-label-accent">AFTER</span>
               <video class="ba-vid-after" src="${p.videoUrl}" poster="${p.thumbnailUrl || ''}" loop playsinline preload="none" aria-label="${p.title} final edit"></video>
             </div>
             <span class="vid-loading" aria-hidden="true"><span class="vid-spinner"></span></span>
             <button type="button" class="ba-collage-play" data-ba-toggle="${p.id}" aria-label="Play or pause before and after comparison">
               <span class="ba-play-icon">▶</span>
               <span class="ba-play-text">Play Compare</span>
             </button>
           </div>`
        : hasVideo
          ? `<div class="reel-video-shell" data-video-shell="${p.id}">
               <video src="${p.videoUrl}" poster="${p.thumbnailUrl || ''}" controls loop playsinline preload="none" aria-label="${p.title}"></video>
               <button type="button" class="reel-thumb-overlay" style="background-image:url('${p.thumbnailUrl || ''}');" aria-label="Play ${p.title}">
                 <span class="reel-tile-scrim" aria-hidden="true"></span>
                 <span class="reel-tile-play" aria-hidden="true">
                   <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                     <path d="M14.5 9L1.5 16.6V1.4L14.5 9Z" fill="currentColor"/>
                   </svg>
                 </span>
               </button>
               <span class="vid-loading" aria-hidden="true"><span class="vid-spinner"></span></span>
               <span class="vid-error" aria-live="polite">Could not load video</span>
             </div>`
          : `<button type="button" class="reel-tile-placeholder" style="background-color:${p.tone};${p.thumbnailUrl ? `background-image:url('${p.thumbnailUrl}');` : ''}" data-preview="${p.id}" aria-label="Preview ${p.title}">
               <span class="reel-tile-scrim" aria-hidden="true"></span>
               <span class="reel-tile-play" aria-hidden="true">
                 <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                   <path d="M14.5 9L1.5 16.6V1.4L14.5 9Z" fill="currentColor"/>
                 </svg>
               </span>
               <span class="reel-placeholder-title">${p.title}</span>
             </button>`;

      const metaHtml = p.showMeta
        ? `<div class="reel-tile-meta">
             <h3 class="reel-tile-title">${p.title}</h3>
             ${p.description ? `<p class="reel-tile-desc">${p.description}</p>` : ''}
           </div>`
        : '';

      return `
        <li class="reel-slide">
          <div class="reel-tile">
            ${mediaHtml}
          </div>
          ${metaHtml}
        </li>
      `;
    }).join('');

    workCarousel.querySelectorAll('.reel-video-shell').forEach((shell) => {
      const vid = shell.querySelector('video');
      const overlay = shell.querySelector('.reel-thumb-overlay');
      if (!vid || !overlay) return;

      overlay.addEventListener('click', () => {
        shell.classList.add('is-loading');
        shell.classList.remove('is-error');
        overlay.classList.add('is-hidden');
        vid.play().catch(() => {
          shell.classList.remove('is-loading');
          shell.classList.add('is-error');
        });
      });

      vid.addEventListener('waiting', () => shell.classList.add('is-loading'));
      vid.addEventListener('playing', () => {
        shell.classList.remove('is-loading', 'is-error');
        overlay.classList.add('is-hidden');
      });
      vid.addEventListener('canplay', () => shell.classList.remove('is-loading'));
      vid.addEventListener('error', () => {
        shell.classList.remove('is-loading');
        shell.classList.add('is-error');
      });
    });

    workCarousel.querySelectorAll('.ba-collage-card').forEach((card) => {
      const beforeVid = card.querySelector('.ba-vid-before');
      const afterVid = card.querySelector('.ba-vid-after');
      const btn = card.querySelector('.ba-collage-play');
      const icon = btn?.querySelector('.ba-play-icon');
      const text = btn?.querySelector('.ba-play-text');

      afterVid?.addEventListener('waiting', () => card.classList.add('is-loading'));
      afterVid?.addEventListener('playing', () => card.classList.remove('is-loading'));
      afterVid?.addEventListener('canplay', () => card.classList.remove('is-loading'));

      function toggleCompare() {
        if (!beforeVid || !afterVid) return;
        if (afterVid.paused) {
          card.classList.add('is-loading');
          beforeVid.currentTime = afterVid.currentTime;
          beforeVid.play().catch(() => {});
          afterVid.play().catch(() => card.classList.remove('is-loading'));
          if (icon) icon.textContent = '❚❚';
          if (text) text.textContent = 'Pause';
          card.classList.add('is-playing');
        } else {
          beforeVid.pause();
          afterVid.pause();
          card.classList.remove('is-loading');
          if (icon) icon.textContent = '▶';
          if (text) text.textContent = 'Play Compare';
          card.classList.remove('is-playing');
        }
      }

      btn?.addEventListener('click', toggleCompare);
      beforeVid?.addEventListener('click', toggleCompare);
      afterVid?.addEventListener('click', toggleCompare);
    });

    workCarousel.querySelectorAll('[data-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = data.projects.find((x) => x.id === btn.dataset.preview);
        if (item) openModal('Preview', item.title, item.description || '', item.videoUrl);
      });
    });

    const carouselWrap = workCarousel.closest('.reel-carousel-wrap');
    const dotsContainer = document.getElementById('carouselDots');
    const progressBar = document.getElementById('carouselProgressBar');
    const counterEl = document.getElementById('carouselCounter');
    const slideEls = Array.from(workCarousel.querySelectorAll('.reel-slide'));

    let currentIndex = 0;
    let currentX = 0;
    let dragMoved = false;

    function getStep() {
      if (slideEls.length >= 2) {
        return slideEls[1].offsetLeft - slideEls[0].offsetLeft;
      }
      return slideEls[0] ? slideEls[0].offsetWidth + 32 : 300;
    }

    function getMaxIndex() {
      const wrapW = carouselWrap ? carouselWrap.clientWidth : window.innerWidth;
      const maxOffset = Math.max(0, workCarousel.scrollWidth - wrapW);
      return Math.max(0, Math.ceil(maxOffset / getStep()));
    }

    function clampOffset(x) {
      const wrapW = carouselWrap ? carouselWrap.clientWidth : window.innerWidth;
      const maxOffset = Math.max(0, workCarousel.scrollWidth - wrapW);
      return Math.max(0, Math.min(x, maxOffset));
    }

    function applyTransform(offsetX) {
      currentX = offsetX;
      workCarousel.style.transform = `translate3d(${-offsetX}px, 0, 0)`;
    }

    function updateUI() {
      const wrapW = carouselWrap ? carouselWrap.clientWidth : window.innerWidth;
      const maxOffset = Math.max(0, workCarousel.scrollWidth - wrapW);
      const maxIdx = getMaxIndex();
      const atStart = currentX <= 4;
      const atEnd = currentX >= maxOffset - 4;

      if (carouselWrap) {
        carouselWrap.classList.toggle('fade-left', !atStart);
        carouselWrap.classList.toggle('fade-right', !atEnd);
      }
      if (prevBtn) prevBtn.disabled = false; // loops seamlessly
      if (nextBtn) nextBtn.disabled = false;

      slideEls.forEach((slide, i) => {
        const left = slide.offsetLeft - currentX;
        const right = left + slide.offsetWidth;
        const visible = right > 30 && left < wrapW - 30;
        slide.classList.toggle('is-visible', visible);
      });

      dotEls.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
      if (counterEl) {
        counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slideEls.length).padStart(2, '0')}`;
      }
      if (progressBar) {
        const pct = maxOffset > 0 ? Math.min(100, Math.max(12, (currentX / maxOffset) * 100)) : 100;
        progressBar.style.width = `${pct}%`;
      }
      // keep dot active synced safely when looping past maxIdx
      if (currentIndex > maxIdx && maxIdx >= 0) {
        dotEls.forEach((d, i) => d.classList.toggle('active', i === maxIdx));
      }
    }

    function slideTo(idx) {
      const maxIdx = getMaxIndex();
      if (idx > maxIdx) currentIndex = 0; // seamless loop back to start
      else if (idx < 0) currentIndex = maxIdx; // seamless loop to end
      else currentIndex = idx;

      const offset = clampOffset(currentIndex * getStep());
      workCarousel.classList.remove('is-dragging');
      applyTransform(offset);
      updateUI();
    }

    /* Prevent click/toggle when user was dragging */
    workCarousel.addEventListener('click', (e) => {
      if (dragMoved) {
        e.preventDefault();
        e.stopPropagation();
        dragMoved = false;
      }
    }, true);

    /* Build pagination dots */
    if (dotsContainer) {
      dotsContainer.innerHTML = slideEls.map((_, i) =>
        `<button type="button" class="carousel-dot${i === 0 ? ' active' : ''}" data-slide-idx="${i}" aria-label="Go to slide ${i + 1}"></button>`
      ).join('');
      dotsContainer.querySelectorAll('.carousel-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          slideTo(Number(dot.dataset.slideIdx));
        });
      });
    }
    const dotEls = dotsContainer ? Array.from(dotsContainer.querySelectorAll('.carousel-dot')) : [];

    /* Real 1:1 Pointer Drag + Touch Swipe */
    let isDown = false;
    let startPointerX = 0;
    let startOffset = 0;

    workCarousel.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') && !e.target.closest('.reel-tile-placeholder')) return;
      if (e.target.tagName === 'VIDEO') {
        const rect = e.target.getBoundingClientRect();
        if (e.clientY > rect.bottom - 48) return; // keep native video scrubber usable
      }
      isDown = true;
      dragMoved = false;
      startPointerX = e.clientX;
      startOffset = currentX;
      workCarousel.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.clientX - startPointerX;
      if (Math.abs(dx) > 6) dragMoved = true;
      const wrapW = carouselWrap ? carouselWrap.clientWidth : window.innerWidth;
      const maxOffset = Math.max(0, workCarousel.scrollWidth - wrapW);
      let nextOffset = startOffset - dx;
      // Soft rubber-band resistance past ends
      if (nextOffset < 0) nextOffset *= 0.25;
      else if (nextOffset > maxOffset) nextOffset = maxOffset + (nextOffset - maxOffset) * 0.25;
      applyTransform(nextOffset);
    });

    function finishDrag(e) {
      if (!isDown) return;
      isDown = false;
      workCarousel.classList.remove('is-dragging');
      const dx = e.clientX - startPointerX;
      const threshold = 55;
      if (dx < -threshold) slideTo(currentIndex + 1);
      else if (dx > threshold) slideTo(currentIndex - 1);
      else slideTo(currentIndex);
      setTimeout(() => { dragMoved = false; }, 80);
    }
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);

    prevBtn?.addEventListener('click', () => slideTo(currentIndex - 1));
    nextBtn?.addEventListener('click', () => slideTo(currentIndex + 1));

    /* Keyboard navigation */
    workCarousel.setAttribute('tabindex', '0');
    workCarousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        slideTo(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        slideTo(currentIndex - 1);
      }
    });

    window.addEventListener('resize', () => {
      slideTo(Math.min(currentIndex, getMaxIndex()));
    }, { passive: true });

    slideTo(0);
  }

  /* Render Services (staggered) */
  const servicesList = document.getElementById('servicesList');
  if (servicesList) {
    servicesList.innerHTML = data.services.map((s, idx) => `
      <article class="service-item reveal" style="transition-delay:${idx * 70}ms;">
        <span class="service-num">${s.num}</span>
        <div>
          <h3 class="service-title">${s.title}</h3>
          <p class="service-desc">${s.desc}</p>
          <span class="service-for">${s.forWho}</span>
        </div>
      </article>
    `).join('');
  }

  /* Render FAQ Accordion */
  const faqList = document.getElementById('faqList');
  if (faqList && data.faqs) {
    faqList.innerHTML = data.faqs.map((item, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-panel ${idx === 0 ? 'open' : ''}" id="faq-panel-${idx}">
          <p>${item.a}</p>
        </div>
      </div>
    `).join('');

    faqList.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isOpen));
        btn.querySelector('.faq-icon').textContent = isOpen ? '+' : '−';
        panel.classList.toggle('open', !isOpen);
      });
    });
  }

  /* Client Inquiry Form — Real validation + honest draft dispatch */
  const inquiryForm = document.getElementById('inquiryForm');
  const formError = document.getElementById('formError');

  function buildInquiryBrief() {
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('emailAddr').value.trim();
    const company = document.getElementById('companyName').value.trim();
    const service = document.getElementById('serviceType').value;
    const deadline = document.getElementById('deadline').value;
    const details = document.getElementById('projectDetails').value.trim();

    if (!name || !email || !details) {
      formError.textContent = 'Please fill in your Full Name, Email Address, and Project Details.';
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = 'Please enter a valid email address.';
      return null;
    }
    formError.textContent = '';

    const lines = [
      `Hi Abhishek,`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company / Creator: ${company}` : null,
      `Service: ${service}`,
      deadline ? `Expected Deadline: ${deadline}` : null,
      ``,
      `Project Details:`,
      details,
    ].filter((l) => l !== null);

    return { name, service, text: lines.join('\n') };
  }

  inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const brief = buildInquiryBrief();
    if (!brief) return;
    const subject = encodeURIComponent(`Video Editing Inquiry — ${brief.service} (${brief.name})`);
    const body = encodeURIComponent(brief.text);
    window.location.href = `mailto:${data.brand.email}?subject=${subject}&body=${body}`;
    showToast('Opening email draft to send your inquiry.');
  });

  document.getElementById('sendWaBtn')?.addEventListener('click', () => {
    const brief = buildInquiryBrief();
    if (!brief) return;
    const url = `${data.brand.whatsappUrl}?text=${encodeURIComponent(brief.text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp draft.');
  });

  document.getElementById('copyBriefBtn')?.addEventListener('click', async () => {
    const brief = buildInquiryBrief();
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief.text);
      showToast('Project brief copied to clipboard.');
    } catch {
      showToast('Could not copy automatically — please select and copy.');
    }
  });

  /* Scroll-based reveal observer */
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px 40px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  function revealVisibleAndAbove() {
    const fold = window.scrollY + window.innerHeight + 60;
    document.querySelectorAll('.reveal:not(.in-view)').forEach((el) => {
      if (el.getBoundingClientRect().top + window.scrollY <= fold) {
        el.classList.add('in-view');
        revealObs.unobserve(el);
      }
    });
  }
  window.addEventListener('hashchange', () => setTimeout(revealVisibleAndAbove, 120));
  window.addEventListener('pageshow', () => setTimeout(revealVisibleAndAbove, 80));
  window.addEventListener('load', () => setTimeout(revealVisibleAndAbove, 100));
  setTimeout(revealVisibleAndAbove, 120);

  /* Scroll-spy active nav */
  const spyIds = ['top', 'showreel', 'work', 'services', 'about', 'tools', 'faq', 'contact'];
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navSet = new Set(['top', 'work', 'services', 'about']);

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

  /* Subtle parallax on hero editorial frame & showreel stage */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroFrame = document.querySelector('.hero-frame');
  const showreelBg = document.getElementById('showreelBg');
  if (!prefersReduced) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (heroFrame && y < 800) {
          heroFrame.style.transform = `translateY(${y * 0.04}px)`;
        }
        if (showreelBg) {
          const rect = showreelBg.parentElement.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            const offset = (rect.top / window.innerHeight - 0.5) * -28;
            showreelBg.style.transform = `scale(1.06) translateY(${offset}px)`;
          }
        }
        ticking = false;
      });
    }, { passive: true });
  }
})();
