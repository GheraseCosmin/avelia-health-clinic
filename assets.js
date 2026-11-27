(() => {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  const toast = document.getElementById('copyToast');
  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  const assets = [
    {
      title: 'Hero physician consultation',
      category: 'consultations',
      categoryLabel: 'Consultations',
      ratioClass: 'ratio-16x9',
      spanClass: 'is-wide',
      src: 'assets/images/hero-consultation.jpg',
      meta: '16:9 widescreen · Hero banner with left negative space',
      desc: 'Over-the-shoulder clinic consultation with natural daylight and left-side depth for white hero typography.'
    },
    {
      title: 'Clinic care conversation',
      category: 'consultations',
      categoryLabel: 'Consultations',
      ratioClass: 'ratio-4x3',
      spanClass: 'is-wide',
      src: 'assets/images/consultation-clinic.jpg',
      meta: '4:3 editorial · Appointment & care journey sections',
      desc: 'Female physician reviewing a preventive care plan with a senior patient in a bright wood-and-glass hallway.'
    },
    {
      title: 'Dr. Marc-Antoine Tremblay',
      category: 'specialists',
      categoryLabel: 'Specialists',
      ratioClass: 'ratio-3x4',
      spanClass: 'is-portrait',
      src: 'assets/images/doctor-cardiologist.jpg',
      meta: '3:4 portrait · Interventional Cardiology, Montreal',
      desc: 'Studio portrait matching the unified neutral alabaster backdrop for the Meet Our Specialists grid.'
    },
    {
      title: 'Dr. Amara Osei',
      category: 'specialists',
      categoryLabel: 'Specialists',
      ratioClass: 'ratio-3x4',
      spanClass: 'is-portrait',
      src: 'assets/images/doctor-family.jpg',
      meta: '3:4 portrait · Family & Preventive Medicine, Toronto',
      desc: 'Warm studio portrait with soft sage-grey underlayer aligned to Avelia Health palette.'
    },
    {
      title: 'Dr. Liam Chen',
      category: 'specialists',
      categoryLabel: 'Specialists',
      ratioClass: 'ratio-3x4',
      spanClass: 'is-portrait',
      src: 'assets/images/doctor-orthopedic.jpg',
      meta: '3:4 portrait · Orthopedic & Sports Medicine, Vancouver',
      desc: 'Approachable three-quarter studio portrait for specialist profiles and booking cards.'
    },
    {
      title: 'Dr. Claire Beaumont',
      category: 'specialists',
      categoryLabel: 'Specialists',
      ratioClass: 'ratio-3x4',
      spanClass: 'is-portrait',
      src: 'assets/images/doctor-pediatrician.jpg',
      meta: '3:4 portrait · Pediatrics & Adolescent Care, Ottawa',
      desc: 'Friendly studio portrait designed for Family Plus membership and pediatric department pages.'
    },
    {
      title: 'Dr. David Kowalski',
      category: 'specialists',
      categoryLabel: 'Specialists',
      ratioClass: 'ratio-3x4',
      spanClass: 'is-portrait',
      src: 'assets/images/doctor-neurologist.jpg',
      meta: '3:4 portrait · Neurology & Sleep Medicine, Calgary',
      desc: 'Experienced specialist studio portrait matching the cohesive alabaster backdrop across the medical team.'
    },
    {
      title: 'Dr. Hannah Lindqvist',
      category: 'specialists',
      categoryLabel: 'Specialists',
      ratioClass: 'ratio-3x4',
      spanClass: 'is-portrait',
      src: 'assets/images/doctor-psychologist.jpg',
      meta: '3:4 portrait · Clinical Psychology & Mental Health, Vancouver',
      desc: 'Calm, modern studio portrait in soft sage tailoring for mental health and preventive wellness pages.'
    },
    {
      title: '3D anatomical heart',
      category: 'anatomy',
      categoryLabel: '3D Anatomy',
      ratioClass: 'ratio-1x1',
      spanClass: 'is-wide',
      src: 'assets/images/organ-heart-3d.jpg',
      meta: '1:1 studio 3D · Cardiology & MyAvelia interactive metrics',
      desc: 'Sculptural anatomical heart on soft alabaster studio backdrop, ready to pair with live BPM and blood status metrics.'
    },
    {
      title: '3D anatomical brain',
      category: 'anatomy',
      categoryLabel: '3D Anatomy',
      ratioClass: 'ratio-1x1',
      spanClass: 'is-wide',
      src: 'assets/images/organ-brain-3d.jpg',
      meta: '1:1 studio 3D · Neurology, Mental Health & longevity',
      desc: 'Clean sculptural 3D human brain with subtle deep-pine and sage rim lighting on an alabaster surface.'
    },
    {
      title: 'Primary horizontal logo (SVG)',
      category: 'logos',
      categoryLabel: 'Brand Logos',
      ratioClass: 'ratio-logo',
      spanClass: '',
      src: 'assets/logo/avelia-logo-primary.svg',
      meta: 'Vector SVG · Light headers & documentation',
      desc: 'Transparent primary lockup combining the shield-leaf medical cross mark with Avelia Health wordmark.'
    },
    {
      title: 'Reversed dark logo (SVG)',
      category: 'logos',
      categoryLabel: 'Brand Logos',
      ratioClass: 'ratio-logo is-dark',
      spanClass: '',
      darkPreview: true,
      src: 'assets/logo/avelia-logo-dark.svg',
      meta: 'Vector SVG · Deep Pine (#0F3D3E) headers & footer',
      desc: 'High-contrast white and mint lockup crafted for dark brand stages and footer sections.'
    },
    {
      title: 'Standalone icon mark (SVG)',
      category: 'logos',
      categoryLabel: 'Brand Logos',
      ratioClass: 'ratio-logo',
      spanClass: '',
      src: 'assets/logo/avelia-icon.svg',
      meta: 'Vector SVG · Favicon & MyAvelia mobile app icon',
      desc: 'Square symbol mark optimized for compact spaces, browser tabs, and social avatars.'
    }
  ];

  const grid = document.getElementById('assetsGrid');
  const countEl = document.getElementById('assetsCount');
  const filterBtns = document.querySelectorAll('[data-filter]');

  grid.innerHTML = assets.map((item, idx) => `
    <article class="asset-card ${item.spanClass}" data-category="${item.category}">
      <button type="button" class="asset-media-btn ${item.ratioClass}" data-open-lightbox="${idx}" aria-label="Preview ${item.title} full size">
        <img src="${item.src}" alt="${item.title}" loading="${idx < 4 ? 'eager' : 'lazy'}">
      </button>
      <div class="asset-body">
        <div>
          <h2 class="asset-title">${item.title}</h2>
          <p class="asset-desc">${item.desc}</p>
          <p class="asset-meta tabular">${item.meta}</p>
        </div>
        <div class="asset-actions">
          <button type="button" class="asset-link" data-copy-path="${item.src}">Copy path</button>
          <a href="${item.src}" download class="asset-download">Download file</a>
        </div>
      </div>
    </article>
  `).join('');

  function applyFilter(category) {
    let visible = 0;
    grid.querySelectorAll('.asset-card').forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible += 1;
    });
    countEl.textContent = `Showing ${visible} of ${assets.length} brand assets`;
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      applyFilter(btn.dataset.filter);
    });
  });
  applyFilter('all');

  // Copy relative path
  grid.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('[data-copy-path]');
    if (copyBtn) {
      const path = copyBtn.dataset.copyPath;
      try {
        await navigator.clipboard.writeText(path);
      } catch (_) {
        // Ignore clipboard errors in restricted contexts
      }
      showToast(`Copied ${path}`);
      return;
    }

    const previewBtn = e.target.closest('[data-open-lightbox]');
    if (previewBtn) {
      openLightbox(Number(previewBtn.dataset.openLightbox));
    }
  });

  // Lightbox logic
  const lightbox = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lbTitle');
  const lbStage = document.getElementById('lbStage');
  const lbImg = document.getElementById('lbImg');
  const lbPath = document.getElementById('lbPath');
  const lbDownload = document.getElementById('lbDownload');
  const lbClose = document.getElementById('lbClose');

  function openLightbox(index) {
    const item = assets[index];
    lbTitle.textContent = item.title;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbPath.textContent = item.src;
    lbDownload.href = item.src;
    lbStage.classList.toggle('is-dark', Boolean(item.darkPreview));
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
})();
