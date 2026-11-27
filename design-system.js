(() => {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  // Toast helper
  const toast = document.getElementById('copyToast');
  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2000);
  }

  // Logo surface toggle
  const logoButtons = document.querySelectorAll('[data-logo-mode]');
  const logoPreviewArea = document.getElementById('logoPreviewArea');
  const logoPreviewImg = document.getElementById('logoPreviewImg');
  const logoModeHeading = document.getElementById('logoModeHeading');
  const logoModeDesc = document.getElementById('logoModeDesc');

  const logoModes = {
    primary: {
      src: 'assets/logo/avelia-logo-primary.svg',
      alt: 'Avelia Health primary logo',
      dark: false,
      heading: 'Primary horizontal lockup',
      desc: 'Used across light headers, patient documentation, and clinic signage. Deep Pine anchors authority while Clinical Sage and the Maple Terracotta accent add warmth.'
    },
    dark: {
      src: 'assets/logo/avelia-logo-dark.svg',
      alt: 'Avelia Health dark surface logo',
      dark: true,
      heading: 'Reversed lockup on Deep Pine',
      desc: 'Designed for the hero header, footer, and MyAvelia dark surfaces. Maintains crisp legibility at small desktop and mobile widths.'
    },
    icon: {
      src: 'assets/logo/avelia-icon.svg',
      alt: 'Avelia Health icon mark',
      dark: false,
      heading: 'Standalone mark and favicon',
      desc: 'Compact shield-leaf icon with a negative-space medical cross for mobile app icons, browser tabs, and compact navigation states.'
    }
  };

  logoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = logoModes[btn.dataset.logoMode];
      logoButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      logoPreviewArea.classList.toggle('is-dark', mode.dark);
      logoPreviewImg.src = mode.src;
      logoPreviewImg.alt = mode.alt;
      logoModeHeading.textContent = mode.heading;
      logoModeDesc.textContent = mode.desc;
    });
  });

  // Swatch click-to-copy
  document.querySelectorAll('.swatch-card').forEach((card) => {
    card.addEventListener('click', async () => {
      const hex = card.dataset.hex;
      const token = card.dataset.token;
      try {
        await navigator.clipboard.writeText(hex);
      } catch (_) {
        // Fallback silently in restricted contexts
      }
      showToast(`Copied ${hex} (${token})`);
    });
  });

  // Quick Appointment Finder specimen
  const finderForm = document.getElementById('finderForm');
  const finderFeedback = document.getElementById('finderFeedback');
  finderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = document.getElementById('finderCity').value;
    const specialty = document.getElementById('finderSpecialty').value;
    const visitType = document.getElementById('finderMode').value;
    finderFeedback.textContent = `Showing 6 next-day ${visitType.toLowerCase()} slots for ${specialty} in ${city}.`;
  });

  // Interactive Departments (CliniCore inspired)
  const deptDetails = {
    'Family Medicine': 'Dedicated family physicians for preventive check-ups, chronic care, and same-week visits across all 8 Canadian clinics.',
    'Cardiology': 'Non-invasive diagnostics including ECG, echocardiography, stress testing, and preventive heart health plans.',
    'Pediatrics': 'Gentle, unhurried care for infants, children, and adolescents with direct messaging to your pediatrician in MyAvelia.',
    'Dermatology': 'Medical and preventive skin screenings, mole mapping, and personalized dermatology treatments.',
    'Diagnostics & Imaging': 'On-site blood collection, ultrasound, digital X-ray, and rapid MRI scheduling with digital lab results in 24 hours.',
    'Mental Health': 'Licensed Canadian psychologists and psychiatrists offering confidential in-clinic and virtual sessions.'
  };

  const deptButtons = document.querySelectorAll('.dept-row');
  const deptDetailText = document.getElementById('deptDetailText');
  deptButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      deptButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      deptDetailText.textContent = deptDetails[btn.dataset.dept];
    });
  });

  // Membership Toggle (Individuals vs Employers)
  const planToggleBtns = document.querySelectorAll('[data-plan-audience]');
  const plansContainer = document.getElementById('plansGrid');
  const planSets = {
    individual: [
      {
        name: 'Essential Care',
        price: '$79',
        unit: '/ month CAD',
        featured: false,
        items: [
          '24/7 virtual doctor consultations',
          'Annual preventive blood panel',
          'Same-week clinic booking',
          'Full MyAvelia digital health record'
        ]
      },
      {
        name: 'Family Plus',
        price: '$189',
        unit: '/ month CAD',
        featured: true,
        items: [
          'Covers 2 adults and up to 2 children',
          'Priority family medicine and pediatrics',
          '25% savings on specialist visits and imaging',
          'Direct nurse care coordination'
        ]
      },
      {
        name: 'Executive Preventive',
        price: '$349',
        unit: '/ month CAD',
        featured: false,
        items: [
          'Comprehensive 360 annual health assessment',
          'Cardiology and longevity screening panel',
          'Dedicated care navigator',
          'Priority diagnostic imaging access'
        ]
      }
    ],
    business: [
      {
        name: 'Team Core',
        price: '$48',
        unit: '/ employee / mo',
        featured: false,
        items: [
          '24/7 bilingual virtual care (EN / FR)',
          'Fast prescription renewals and referrals',
          'Employer onboarding toolkit',
          'Works alongside existing group insurance'
        ]
      },
      {
        name: 'Corporate Care Plus',
        price: '$95',
        unit: '/ employee / mo',
        featured: true,
        items: [
          'In-clinic primary care across Canada',
          'Annual preventive screenings for staff',
          'Mental health counseling sessions included',
          'Dedicated account manager and reporting'
        ]
      },
      {
        name: 'Leadership Health',
        price: '$260',
        unit: '/ executive / mo',
        featured: false,
        items: [
          'Full executive physicals and cardiac screening',
          'Priority specialist referrals in 72 hours',
          'Global travel medicine support',
          'Private concierge scheduling'
        ]
      }
    ]
  };

  function renderPlans(audience) {
    const set = planSets[audience];
    plansContainer.innerHTML = set.map((plan) => `
      <div class="plan-col ${plan.featured ? 'is-featured' : ''}">
        <div>
          <h4>${plan.name}</h4>
          <p class="plan-price tabular">${plan.price} <span>${plan.unit}</span></p>
          <ul class="plan-list">
            ${plan.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="${plan.featured ? 'btn-primary' : 'btn-subtle'}">Select ${plan.name}</button>
      </div>
    `).join('');
  }

  planToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      planToggleBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      renderPlans(btn.dataset.planAudience);
    });
  });
  renderPlans('individual');

  // Interactive Site Architecture Blueprint
  const blueprintData = [
    {
      title: '1. Full-Bleed Hero & Quick Utility Strip',
      pattern: 'Meditalk depth + CliniCore utility access',
      desc: 'Opens with a full-bleed Deep Pine photographic stage bleeding behind a borderless header, bold centered headline, one primary Book Appointment CTA, and a clean 4-column utility strip directly beneath for hours, emergency line, clinic locator, and MyAvelia login.',
      elements: 'Borderless sticky header, monumental display headline, single primary CTA, 4-column quick-access utility bar.',
      goal: 'Immediate trust and zero-friction routing for both new and returning patients.'
    },
    {
      title: '2. Smart Appointment Finder',
      pattern: 'Regina Maria search utility',
      desc: 'Horizontal search bar allowing patients to filter by Canadian city, medical specialty or doctor name, and in-clinic versus virtual care.',
      elements: 'City dropdown, specialty selector, visit mode selector, instant availability results.',
      goal: 'Convert high-intent visitors into booked appointments in under 60 seconds.'
    },
    {
      title: '3. Interactive Medical Departments',
      pattern: 'CliniCore 2-column department grid',
      desc: 'Clean two-column directory of core clinical departments. Selecting a department reveals key diagnostic services, typical wait time, and a direct booking action without cluttering the page with nested cards.',
      elements: 'Selectable department rows, active Deep Pine highlight, contextual summary bar.',
      goal: 'Demonstrate multi-specialty breadth cleanly.'
    },
    {
      title: '4. Avelia Memberships (B2C & B2B)',
      pattern: 'Patholab tabbed packages + Regina Maria subscriptions',
      desc: 'Transparent CAD membership comparison powered by a segmented Individual / Corporate toggle, highlighting Family Plus as the flagship tier.',
      elements: 'Segmented audience toggle, 3-column comparison grid, transparent CAD pricing.',
      goal: 'Drive recurring individual, family, and corporate health subscriptions.'
    },
    {
      title: '5. Meet Our Specialists',
      pattern: 'CliniCore portrait showcase',
      desc: 'Curated showcase of board-certified Canadian physicians with warm natural portraits, languages spoken (EN/FR), clinic location, and direct booking links.',
      elements: '4-column portrait layout, filter by city or specialty, direct profile links.',
      goal: 'Build personal human trust before the first clinic visit.'
    },
    {
      title: '6. MyAvelia Digital Portal & Care Journey',
      pattern: 'Meditalk data clarity + CliniCore care steps',
      desc: 'Showcases the connected digital experience: 24-hour lab results, prescription renewals, secure physician messaging, and a simple 3-step patient journey.',
      elements: 'Live portal metric preview, 3-step care journey, mobile app download links.',
      goal: 'Differentiate Avelia as a modern, digital-first healthcare network.'
    },
    {
      title: '7. Locations, Health Journal & FAQ',
      pattern: 'Patholab research + CliniCore FAQ & footer',
      desc: 'Interactive Canadian city selector (Toronto, Montreal, Ottawa, Vancouver, Calgary), doctor-authored preventive articles, expandable FAQ accordion, and a structured Deep Pine footer.',
      elements: 'Clinic cards by city, 3 editorial articles, accessible accordion, 4-column footer.',
      goal: 'Support local SEO, answer insurance/PHIPA questions, and close remaining objections.'
    }
  ];

  const sitemapList = document.getElementById('sitemapList');
  const bpTitle = document.getElementById('bpTitle');
  const bpDesc = document.getElementById('bpDesc');
  const bpPattern = document.getElementById('bpPattern');
  const bpElements = document.getElementById('bpElements');
  const bpGoal = document.getElementById('bpGoal');

  function selectBlueprint(index) {
    const item = blueprintData[index];
    bpTitle.textContent = item.title;
    bpDesc.textContent = item.desc;
    bpPattern.textContent = item.pattern;
    bpElements.textContent = item.elements;
    bpGoal.textContent = item.goal;
    sitemapList.querySelectorAll('.sitemap-btn').forEach((btn, idx) => {
      btn.setAttribute('aria-selected', String(idx === index));
    });
  }

  sitemapList.innerHTML = blueprintData.map((item, idx) => `
    <button type="button" class="sitemap-btn" aria-selected="${idx === 0}" data-bp-index="${idx}">
      <strong>${item.title}</strong>
      <span>Inspect</span>
    </button>
  `).join('');

  sitemapList.addEventListener('click', (e) => {
    const btn = e.target.closest('.sitemap-btn');
    if (btn) selectBlueprint(Number(btn.dataset.bpIndex));
  });
  selectBlueprint(0);

  // FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      const answer = document.getElementById(trigger.getAttribute('aria-controls'));
      answer.hidden = expanded;
      trigger.querySelector('.faq-icon').textContent = expanded ? '+' : '−';
    });
  });

  // Language switcher visual feedback
  const langButtons = document.querySelectorAll('.lang-switch button');
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      langButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      showToast(btn.dataset.lang === 'FR' ? 'Bilingual mode preview: Avelia Santé (FR)' : 'Bilingual mode preview: Avelia Health (EN)');
    });
  });

  // Custom Rounded Accessible Dropdown Enhancer
  const customSelectInstances = [];
  const chevronSvg = '<svg class="custom-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5.5 7.75L10 12.25L14.5 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const checkSvg = '<svg class="custom-select-check" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.2L6.5 11.2L12.5 5.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function closeAllCustomSelects(except = null) {
    customSelectInstances.forEach((inst) => {
      if (inst !== except) {
        inst.wrapper.classList.remove('is-open');
        inst.trigger.setAttribute('aria-expanded', 'false');
        inst.menu.hidden = true;
      }
    });
  }

  document.querySelectorAll('select.field-control').forEach((select) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select';
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    select.classList.add('custom-select-native');
    select.tabIndex = -1;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `<span class="custom-select-label"></span>${chevronSvg}`;

    const menu = document.createElement('div');
    menu.className = 'custom-select-menu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);

    const labelEl = trigger.querySelector('.custom-select-label');

    function sync() {
      const selectedOpt = select.options[select.selectedIndex] || select.options[0];
      labelEl.textContent = selectedOpt ? selectedOpt.textContent : '';
      menu.innerHTML = Array.from(select.options).map((opt, idx) => `
        <button type="button" class="custom-select-option" role="option" data-opt-idx="${idx}" aria-selected="${idx === select.selectedIndex}">
          <span>${opt.textContent}</span>
          ${checkSvg}
        </button>
      `).join('');
    }

    const inst = { wrapper, trigger, menu, sync };
    customSelectInstances.push(inst);
    sync();

    trigger.addEventListener('click', () => {
      const willOpen = menu.hidden;
      closeAllCustomSelects(inst);
      wrapper.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      menu.hidden = !willOpen;
    });

    menu.addEventListener('click', (e) => {
      const optBtn = e.target.closest('.custom-select-option');
      if (!optBtn) return;
      select.selectedIndex = Number(optBtn.dataset.optIdx);
      select.dispatchEvent(new Event('change', { bubbles: true }));
      sync();
      closeAllCustomSelects();
      trigger.focus();
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) closeAllCustomSelects();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllCustomSelects();
  });
})();
