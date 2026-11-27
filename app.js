(() => {
  // Sticky header surface transition
  const header = document.querySelector('.site-header');
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Bilingual EN / FR copy switching for key navigation & hero elements
  const i18n = {
    EN: {
      heroTitle: 'Private care built around your life',
      heroDesc: 'Same-week family medicine, specialist clinics, and 24-hour digital lab results across Toronto, Montreal, Ottawa, Vancouver, and Calgary.',
      heroCta: 'Book an appointment',
      headerCta: 'Book appointment',
      navDepartments: 'Departments',
      navDiagnostics: 'Diagnostics',
      navMemberships: 'Memberships',
      navSpecialists: 'Specialists',
      navLocations: 'Locations',
      navJournal: 'Journal'
    },
    FR: {
      heroTitle: 'Des soins privés pensés pour votre vie',
      heroDesc: 'Médecine familiale cette semaine, cliniques spécialisées et résultats numériques en 24 heures à Toronto, Montréal, Ottawa, Vancouver et Calgary.',
      heroCta: 'Prendre rendez-vous',
      headerCta: 'Rendez-vous',
      navDepartments: 'Spécialités',
      navDiagnostics: 'Diagnostics',
      navMemberships: 'Abonnements',
      navSpecialists: 'Médecins',
      navLocations: 'Cliniques',
      navJournal: 'Journal'
    }
  };

  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      document.querySelectorAll('.lang-switch button').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const dict = i18n[lang];
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
    });
  });

  // Smart Appointment Finder
  const finderForm = document.getElementById('finderForm');
  const finderResults = document.getElementById('finderResults');
  const finderSummary = document.getElementById('finderSummary');
  const finderBookBtn = document.getElementById('finderBookBtn');

  finderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = document.getElementById('finderCity').value;
    const specialty = document.getElementById('finderSpecialty').value;
    const mode = document.getElementById('finderMode').value;
    finderSummary.textContent = `Next available in ${city}: Tomorrow at 09:30 and 14:15 (${mode}, ${specialty}).`;
    finderBookBtn.dataset.prefillCity = city;
    finderBookBtn.dataset.prefillSpecialty = specialty;
    finderBookBtn.dataset.prefillMode = mode;
    finderResults.hidden = false;
  });

  // Interactive Medical Departments (2-Column Photo-Reveal Cards -> Individual Pages)
  const departments = [
    {
      slug: 'family-medicine',
      name: 'Family Medicine',
      wait: 'Next-day visits · All 8 clinics',
      bg: 'assets/images/dept-family-medicine.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>'
    },
    {
      slug: 'cardiology',
      name: 'Cardiology',
      wait: '48h diagnostics · ECG & Echo',
      bg: 'assets/images/dept-cardiology.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>'
    },
    {
      slug: 'pediatrics',
      name: 'Pediatrics',
      wait: 'Same-week care · Infant to teen',
      bg: 'assets/images/dept-pediatrics.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>'
    },
    {
      slug: 'neurology-sleep',
      name: 'Neurology & Sleep',
      wait: '3 to 5 days · Sleep & migraine',
      bg: 'assets/images/dept-neurology-sleep.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>'
    },
    {
      slug: 'orthopedics-sports',
      name: 'Orthopedics & Sports',
      wait: 'Same-week care · Joint & spine',
      bg: 'assets/images/dept-orthopedics.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/></svg>'
    },
    {
      slug: 'mental-health',
      name: 'Mental Health',
      wait: '48h virtual or in-clinic · EN / FR',
      bg: 'assets/images/dept-mental-health.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>'
    },
    {
      slug: 'internal-medicine',
      name: 'Internal Medicine',
      wait: 'Same-week care · Chronic care',
      bg: 'assets/images/dept-internal-medicine.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>'
    },
    {
      slug: 'preventive-diagnostics',
      name: 'Preventive Diagnostics',
      wait: '24h lab results · Blood & imaging',
      bg: 'assets/images/dept-preventive-diagnostics.jpg',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/></svg>'
    }
  ];

  const arrowSvg = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10h11"/><path d="M10.5 5l5 5-5 5"/></svg>';
  const deptGrid = document.getElementById('deptGrid');

  deptGrid.innerHTML = departments.map((dept, idx) => `
    <a href="department.html?dept=${dept.slug}" class="dept-card ${idx === 2 ? 'is-featured' : ''}">
      <span class="dept-card-bg" aria-hidden="true">
        <img src="${dept.bg}" alt="" loading="lazy">
      </span>
      <span class="dept-card-left">
        <span class="dept-icon-box" aria-hidden="true">${dept.icon}</span>
        <span class="dept-text">
          <strong>${dept.name}</strong>
          <span class="tabular">${dept.wait}</span>
        </span>
      </span>
      <span class="dept-arrow">${arrowSvg}</span>
    </a>
  `).join('');

  // Let hover seamlessly transfer the featured visual state across cards
  deptGrid.addEventListener('pointerenter', (e) => {
    const hovered = e.target.closest('.dept-card');
    if (!hovered) return;
    deptGrid.querySelectorAll('.dept-card.is-featured').forEach((c) => {
      if (c !== hovered) c.classList.remove('is-featured');
    });
  }, true);

  // Comprehensive Medical Services & Lab Testing (2x3 Grid -> Individual Service Pages)
  const servicesList = [
    {
      slug: 'specialist-consultations',
      name: 'Specialist Consultations',
      desc: 'Meet with board-certified Canadian physicians for unhurried diagnosis and personalized care plans.',
      featured: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/></svg>'
    },
    {
      slug: 'diagnostic-imaging',
      name: 'Diagnostic Imaging',
      desc: 'On-site ultrasound, digital X-ray, and rapid MRI and CT scheduling with clear specialist reporting.',
      featured: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 12h2l1.5-3 2.5 6 1.5-3H17"/></svg>'
    },
    {
      slug: 'laboratory-testing',
      name: 'Laboratory Testing',
      desc: 'Fast blood panels, hormone profiles, and metabolic biomarkers with digital results in 24 hours.',
      featured: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/></svg>'
    },
    {
      slug: 'preventive-screenings',
      name: 'Preventive Screenings',
      desc: 'Early detection exams and annual check-ups tailored to your age, genetics, and long-term health goals.',
      featured: true,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>'
    },
    {
      slug: 'telemedicine-visits',
      name: 'Telemedicine Visits',
      desc: 'Consult with a licensed Canadian physician online 24/7 in English or French from home.',
      featured: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-3v10l-6-3Z"/></svg>'
    },
    {
      slug: 'minor-procedures',
      name: 'Minor Procedures',
      desc: 'Safe outpatient treatments, vaccinations, and dermatology procedures performed on-site.',
      featured: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/></svg>'
    }
  ];

  const servicesGrid = document.getElementById('servicesGrid');
  servicesGrid.innerHTML = servicesList.map((srv) => `
    <article class="service-card ${srv.featured ? 'is-featured' : ''}">
      <div>
        <span class="service-icon-box" aria-hidden="true">${srv.icon}</span>
        <h3><a href="service.html?type=${srv.slug}">${srv.name}</a></h3>
        <p>${srv.desc}</p>
      </div>
      <a href="service.html?type=${srv.slug}" class="service-link">
        <span>View details &amp; pricing</span>
        <span aria-hidden="true">→</span>
      </a>
    </article>
  `).join('');

  // 3D Preventive Diagnostics Switcher (Heart & Brain)
  const organData = {
    heart: {
      img: 'assets/images/organ-heart-3d.jpg',
      alt: '3D anatomical human heart render',
      title: 'Cardiovascular prevention before symptoms start',
      desc: 'Pair advanced lipid biomarkers, resting ECG, and blood pressure trends directly inside MyAvelia so your physician spots risk years earlier.',
      metrics: [
        { value: '64 bpm', label: 'Resting heart rate' },
        { value: '116 / 72', label: 'Blood pressure (mmHg)' },
        { value: '24 hours', label: 'Lab panel turnaround' }
      ],
      specialty: 'Cardiology'
    },
    brain: {
      img: 'assets/images/organ-brain-3d.jpg',
      alt: '3D anatomical human brain render',
      title: 'Neurological clarity, sleep, and cognitive longevity',
      desc: 'Coordinate sleep diagnostics, migraine management, and mental health care under one connected Canadian clinical team.',
      metrics: [
        { value: '2h 18m', label: 'Deep sleep benchmark' },
        { value: '94%', label: 'Recovery index' },
        { value: '48 hours', label: 'Specialist follow-up' }
      ],
      specialty: 'Neurology & Sleep'
    }
  };

  const organImg = document.getElementById('organImg');
  const organTitle = document.getElementById('organTitle');
  const organDesc = document.getElementById('organDesc');
  const organMetrics = document.getElementById('organMetrics');
  const organCta = document.getElementById('organCta');

  function selectOrgan(key) {
    const data = organData[key];
    organImg.src = data.img;
    organImg.alt = data.alt;
    organTitle.textContent = data.title;
    organDesc.textContent = data.desc;
    organCta.dataset.prefillSpecialty = data.specialty;
    organMetrics.innerHTML = data.metrics.map((m) => `
      <div class="biomarker">
        <strong class="tabular">${m.value}</strong>
        <span>${m.label}</span>
      </div>
    `).join('');
  }

  document.querySelectorAll('[data-organ]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-organ]').forEach((b) => {
        b.setAttribute('aria-selected', String(b === btn));
      });
      selectOrgan(btn.dataset.organ);
    });
  });
  selectOrgan('heart');

  // Memberships (Individuals & Families vs Employers)
  const planSets = {
    individual: [
      {
        name: 'Essential Care',
        price: '$79',
        unit: '/ month CAD',
        summary: 'Proactive primary care and 24/7 virtual access for individuals.',
        featured: false,
        items: [
          'Unlimited 24/7 virtual doctor consultations',
          'Annual preventive blood panel and review',
          'Same-week in-clinic primary care visits',
          'Full MyAvelia digital health record'
        ]
      },
      {
        name: 'Family Plus',
        price: '$189',
        unit: '/ month CAD',
        summary: 'Complete preventive protection for couples and growing families.',
        featured: true,
        items: [
          'Covers 2 adults and up to 2 children',
          'Priority family medicine and pediatric visits',
          '25% savings on specialist consults and imaging',
          'Dedicated nurse care coordination'
        ]
      },
      {
        name: 'Executive Preventive',
        price: '$349',
        unit: '/ month CAD',
        summary: 'Deep annual longevity screening and priority diagnostic access.',
        featured: false,
        items: [
          'Comprehensive 360 annual health assessment',
          'Cardiology and metabolic risk screening',
          'Personal clinical care navigator',
          'Priority MRI and ultrasound scheduling'
        ]
      }
    ],
    business: [
      {
        name: 'Team Core',
        price: '$48',
        unit: '/ employee / mo',
        summary: 'Fast bilingual virtual care that integrates with group benefits.',
        featured: false,
        items: [
          '24/7 bilingual virtual care across Canada',
          'Rapid prescription renewals and lab referrals',
          'Employer onboarding toolkit',
          'Compatible with Canadian HSA plans'
        ]
      },
      {
        name: 'Corporate Care Plus',
        price: '$95',
        unit: '/ employee / mo',
        summary: 'In-clinic primary care and mental health support for modern teams.',
        featured: true,
        items: [
          'In-clinic care across all 8 Canadian hubs',
          'Annual preventive screenings for employees',
          'Licensed mental health sessions included',
          'Dedicated account manager and utilization summary'
        ]
      },
      {
        name: 'Leadership Health',
        price: '$260',
        unit: '/ executive / mo',
        summary: 'Comprehensive annual executive physicals and concierge care.',
        featured: false,
        items: [
          'Full executive physicals and cardiac screening',
          'Specialist referrals within 72 hours',
          'International travel medicine guidance',
          'Private direct scheduling line'
        ]
      }
    ]
  };

  const plansGrid = document.getElementById('plansGrid');
  function renderPlans(audience) {
    plansGrid.innerHTML = planSets[audience].map((plan) => `
      <article class="plan-col ${plan.featured ? 'is-featured' : ''}">
        <div>
          <h3>${plan.name}</h3>
          <p class="plan-price tabular">${plan.price} <span>${plan.unit}</span></p>
          <p class="plan-summary">${plan.summary}</p>
          <ul class="plan-list">
            ${plan.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="${plan.featured ? 'btn-primary' : 'btn-subtle'}" data-open-booking data-prefill-specialty="${plan.name} Membership">
          Choose ${plan.name}
        </button>
      </article>
    `).join('');
  }

  document.querySelectorAll('[data-plan-audience]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-plan-audience]').forEach((b) => {
        b.setAttribute('aria-selected', String(b === btn));
      });
      renderPlans(btn.dataset.planAudience);
    });
  });
  renderPlans('individual');

  // Specialists Directory (All 6 Custom Studio Portraits -> Individual Doctor Pages)
  const doctors = [
    {
      slug: 'marc-antoine-tremblay',
      name: 'Dr. Marc-Antoine Tremblay',
      specialty: 'Cardiology',
      city: 'Montreal',
      languages: 'EN / FR',
      img: 'assets/images/doctor-cardiologist.jpg'
    },
    {
      slug: 'amara-osei',
      name: 'Dr. Amara Osei',
      specialty: 'Family Medicine',
      city: 'Toronto',
      languages: 'EN',
      img: 'assets/images/doctor-family.jpg'
    },
    {
      slug: 'liam-chen',
      name: 'Dr. Liam Chen',
      specialty: 'Orthopedics & Sports',
      city: 'Vancouver',
      languages: 'EN',
      img: 'assets/images/doctor-orthopedic.jpg'
    },
    {
      slug: 'claire-beaumont',
      name: 'Dr. Claire Beaumont',
      specialty: 'Pediatrics',
      city: 'Ottawa',
      languages: 'EN / FR',
      img: 'assets/images/doctor-pediatrician.jpg'
    },
    {
      slug: 'david-kowalski',
      name: 'Dr. David Kowalski',
      specialty: 'Neurology & Sleep',
      city: 'Calgary',
      languages: 'EN',
      img: 'assets/images/doctor-neurologist.jpg'
    },
    {
      slug: 'hannah-lindqvist',
      name: 'Dr. Hannah Lindqvist',
      specialty: 'Mental Health',
      city: 'Vancouver',
      languages: 'EN',
      img: 'assets/images/doctor-psychologist.jpg'
    }
  ];

  const doctorsGrid = document.getElementById('doctorsGrid');
  doctorsGrid.innerHTML = doctors.map((doc) => `
    <article class="doctor-card" data-city="${doc.city}">
      <a href="doctor.html?id=${doc.slug}" class="doctor-portrait" aria-label="View profile of ${doc.name}">
        <img src="${doc.img}" alt="${doc.name}, ${doc.specialty}" loading="lazy">
      </a>
      <div class="doctor-info">
        <div>
          <h3><a href="doctor.html?id=${doc.slug}">${doc.name}</a></h3>
          <p class="doctor-specialty">${doc.specialty}</p>
          <p class="doctor-meta">${doc.city} Clinic · ${doc.languages}</p>
        </div>
        <a href="doctor.html?id=${doc.slug}" class="doctor-book-link">
          <span>View profile &amp; book</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `).join('');

  const doctorCityFilter = document.getElementById('doctorCityFilter');
  const specialistsRunway = document.getElementById('specialistsRunway');
  const specialistsSticky = document.getElementById('specialistsSticky');
  const doctorsViewport = document.getElementById('doctorsViewport');
  const specialistsProgress = document.getElementById('specialistsProgress');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let maxHorizontalTranslate = 0;
  let rafScheduled = false;

  function recalcSpecialistsRunway() {
    const isDesktop = window.innerWidth > 1080 && !reducedMotionQuery.matches;
    if (!isDesktop) {
      specialistsRunway.style.height = 'auto';
      doctorsGrid.style.transform = 'none';
      maxHorizontalTranslate = 0;
      return;
    }

    doctorsGrid.style.transform = 'translate3d(0, 0, 0)';
    const viewportW = doctorsViewport.clientWidth;
    const trackW = doctorsGrid.scrollWidth;
    maxHorizontalTranslate = Math.max(0, trackW - viewportW);

    if (maxHorizontalTranslate <= 4) {
      specialistsRunway.style.height = 'auto';
      specialistsProgress.style.transform = 'scaleX(1)';
      return;
    }

    const stickyH = specialistsSticky.offsetHeight;
    specialistsRunway.style.height = `${stickyH + maxHorizontalTranslate}px`;
    updateSpecialistsScroll();
  }

  function updateSpecialistsScroll() {
    rafScheduled = false;
    if (window.innerWidth <= 1080 || reducedMotionQuery.matches || maxHorizontalTranslate <= 4) {
      return;
    }

    const rect = specialistsRunway.getBoundingClientRect();
    const stickyTop = 82;
    const scrollable = specialistsRunway.offsetHeight - specialistsSticky.offsetHeight;
    if (scrollable <= 0) return;

    const rawProgress = (stickyTop - rect.top) / scrollable;
    const progress = Math.min(1, Math.max(0, rawProgress));
    const translateX = -progress * maxHorizontalTranslate;

    doctorsGrid.style.transform = `translate3d(${translateX.toFixed(1)}px, 0, 0)`;
    specialistsProgress.style.transform = `scaleX(${Math.max(0.14, progress).toFixed(3)})`;
  }

  function onScrollSpecialists() {
    if (!rafScheduled) {
      rafScheduled = true;
      window.requestAnimationFrame(updateSpecialistsScroll);
    }
  }

  window.addEventListener('scroll', onScrollSpecialists, { passive: true });
  window.addEventListener('resize', recalcSpecialistsRunway, { passive: true });

  doctorCityFilter.addEventListener('change', () => {
    const city = doctorCityFilter.value;
    doctorsGrid.querySelectorAll('.doctor-card').forEach((card) => {
      card.hidden = city !== 'All' && card.dataset.city !== city;
    });
    recalcSpecialistsRunway();
  });

  // Initial runway measurement after layout
  window.requestAnimationFrame(recalcSpecialistsRunway);

  // Health Journal Articles -> Individual Editorial Pages
  const articles = [
    {
      slug: 'early-heart-screening-biomarkers',
      category: 'Cardiology',
      author: 'Dr. Marc-Antoine Tremblay',
      readTime: '5 min read',
      img: 'assets/images/article-heart.jpg',
      alt: 'Physician performing a preventive heart checkup with stethoscope',
      title: 'Early heart screening: five biomarkers worth checking before age 40',
      excerpt: 'Standard cholesterol tests miss half of early cardiovascular risk. Learn which preventive markers give a clearer picture years ahead.'
    },
    {
      slug: 'deep-sleep-memory-metabolic-health',
      category: 'Neurology & Sleep',
      author: 'Dr. David Kowalski',
      readTime: '4 min read',
      img: 'assets/images/article-sleep.jpg',
      alt: 'Sunlit minimalist bedroom representing restorative morning sleep',
      title: 'Why deep sleep protects memory, mood, and metabolic health',
      excerpt: 'Consistent restorative sleep regulates cortisol, glucose balance, and brain recovery. Simple evening cues can improve sleep architecture.'
    },
    {
      slug: 'winter-immunity-guide-canadian-families',
      category: 'Family Medicine',
      author: 'Dr. Amara Osei',
      readTime: '6 min read',
      img: 'assets/images/article-immunity.jpg',
      alt: 'Fresh balanced breakfast bowl supporting daily immunity and nutrition',
      title: 'Preparing for winter immunity: a practical guide for Canadian families',
      excerpt: 'From vitamin D levels during northern winters to seasonal check-ups, practical evidence-based habits keep households resilient.'
    }
  ];

  const articlesGrid = document.getElementById('articlesGrid');
  articlesGrid.innerHTML = articles.map((art) => `
    <article class="article-card">
      <a href="article.html?slug=${art.slug}" class="article-photo" aria-label="Read ${art.title}">
        <img src="${art.img}" alt="${art.alt}" loading="lazy">
      </a>
      <div class="article-body">
        <div>
          <p class="article-meta">${art.category} · ${art.author} · ${art.readTime}</p>
          <h3><a href="article.html?slug=${art.slug}">${art.title}</a></h3>
          <p class="article-excerpt">${art.excerpt}</p>
        </div>
        <a href="article.html?slug=${art.slug}" class="article-read-btn">
          <span>Read article</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `).join('');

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

  // Interactive Booking Modal
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  const bookingForm = document.getElementById('bookingForm');
  const bookingConfirm = document.getElementById('bookingConfirm');
  const confirmDetails = document.getElementById('confirmDetails');
  const bookCity = document.getElementById('bookCity');
  const bookSpecialty = document.getElementById('bookSpecialty');
  const bookMode = document.getElementById('bookMode');
  const bookDate = document.getElementById('bookDate');

  // Default tomorrow's date
  const tomorrow = new Date(Date.now() + 86400000);
  bookDate.value = tomorrow.toISOString().split('T')[0];

  function openBookingModal(prefill = {}) {
    if (prefill.city) bookCity.value = prefill.city;
    if (prefill.specialty) {
      const match = Array.from(bookSpecialty.options).find((o) => o.value === prefill.specialty);
      if (match) {
        bookSpecialty.value = prefill.specialty;
      } else {
        const opt = new Option(prefill.specialty, prefill.specialty, true, true);
        bookSpecialty.add(opt);
      }
    }
    if (prefill.mode) bookMode.value = prefill.mode;
    syncAllCustomSelects();
    bookingConfirm.hidden = true;
    bookingForm.hidden = false;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-booking]');
    if (!trigger) return;
    openBookingModal({
      city: trigger.dataset.prefillCity,
      specialty: trigger.dataset.prefillDoctor
        ? `${trigger.dataset.prefillSpecialty} (${trigger.dataset.prefillDoctor})`
        : trigger.dataset.prefillSpecialty,
      mode: trigger.dataset.prefillMode
    });
  });

  modalClose.addEventListener('click', closeBookingModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBookingModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeBookingModal();
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const patientName = document.getElementById('bookName').value.trim() || 'Patient';
    const slot = document.getElementById('bookTime').value;
    confirmDetails.textContent = `${patientName}, your ${bookMode.value.toLowerCase()} visit for ${bookSpecialty.value} in ${bookCity.value} is reserved for ${bookDate.value} at ${slot}. A confirmation summary has been sent to your MyAvelia account.`;
    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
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

  function syncAllCustomSelects() {
    customSelectInstances.forEach((inst) => inst.sync());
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
