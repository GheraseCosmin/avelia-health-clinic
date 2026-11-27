(() => {
  // Reading progress bar
  const progressBar = document.getElementById('readingProgressBar');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }, { passive: true });

  const articles = [
    {
      slug: 'early-heart-screening-biomarkers',
      category: 'Cardiology',
      date: 'November 18, 2026',
      readTime: '5 min read',
      specialty: 'Cardiology',
      serviceCtaTitle: 'Book an Advanced Lipid & ApoB Panel',
      serviceCtaDesc: '15-minute morning blood draw across all 8 Canadian clinics with cardiologist-annotated results in 24 hours.',
      servicePrefill: 'Advanced lipid & ApoB panel',
      img: 'assets/images/article-heart.jpg',
      alt: 'Physician performing a preventive heart checkup with stethoscope',
      title: 'Early heart screening: five biomarkers worth checking before age 40',
      lead: 'Standard cholesterol tests miss nearly half of early cardiovascular risk. Here are the five preventive markers Canadian cardiologists use to spot arterial changes years before symptoms appear.',
      author: {
        slug: 'marc-antoine-tremblay',
        name: 'Dr. Marc-Antoine Tremblay',
        role: 'Interventional Cardiologist · Montreal Clinic (FRCPC)',
        bio: 'Fellow of the Royal College of Physicians of Canada specializing in preventive lipidology, hypertension, and non-invasive cardiac diagnostics.',
        img: 'assets/images/doctor-cardiologist.jpg'
      },
      takeaways: [
        'ApoB measures the exact number of plaque-forming lipoprotein particles and is more predictive than standard LDL-C alone.',
        'Lipoprotein(a) is largely genetic and only needs to be tested once in adulthood, yet affects roughly 1 in 5 Canadians.',
        'Checking fasting insulin and hs-CRP alongside blood pressure trends reveals early metabolic and vascular inflammation.'
      ],
      sections: [
        {
          id: 'why-before-40',
          heading: 'Why standard cholesterol panels are not enough',
          paragraphs: [
            'Most Canadian adults expect their first serious cardiovascular check-up around age 50. In preventive cardiology, however, arterial plaque begins developing silently in the late 20s and 30s, often in active people whose basic LDL cholesterol appears completely normal.',
            'A standard lipid panel estimates the weight of cholesterol carried inside LDL particles, but it does not count how many individual particles are circulating in the bloodstream. Two patients with identical LDL readings can carry dramatically different plaque risk.'
          ]
        },
        {
          id: 'five-biomarkers',
          heading: 'The five markers to request on your next panel',
          paragraphs: [
            'First, Apolipoprotein B (ApoB) gives a direct count of every atherogenic particle capable of entering the arterial wall. Second, Lipoprotein(a) is an inherited cholesterol particle that standard statins do not lower and routine check-ups rarely measure.',
            'Third, high-sensitivity C-reactive protein (hs-CRP) detects low-grade vascular inflammation. Fourth, fasting insulin and HbA1c uncover early insulin resistance years before blood sugar reaches the pre-diabetic threshold. Fifth, tracking home blood pressure alongside a resting 12-lead ECG completes the baseline picture.'
          ]
        },
        {
          id: 'turning-data-into-action',
          heading: 'Turning baseline numbers into a simple plan',
          paragraphs: [
            'Knowing your numbers early rarely means immediate medication. More often, clear baseline data lets you target soluble fibre intake, aerobic zone-2 conditioning, sleep quality, and follow-up testing every 12 months with measurable feedback inside MyAvelia.',
            'At Avelia Health, our appointment-only clinic labs complete the entire preventive heart panel in 15 minutes, with cardiologist-reviewed notes posted digitally within 24 hours.'
          ]
        }
      ],
      pullquote: 'Preventive cardiology works best when we measure silent risk markers ten years before symptoms ever appear.'
    },
    {
      slug: 'deep-sleep-memory-metabolic-health',
      category: 'Neurology & Sleep',
      date: 'November 12, 2026',
      readTime: '4 min read',
      specialty: 'Neurology & Sleep',
      serviceCtaTitle: 'Schedule a Home Sleep Study',
      serviceCtaDesc: 'Overnight clinical sensor worn comfortably at home with neurologist interpretation within 72 hours.',
      servicePrefill: 'Home sleep apnea diagnostic study',
      img: 'assets/images/article-sleep.jpg',
      alt: 'Sunlit minimalist bedroom representing restorative morning sleep',
      title: 'Why deep sleep protects memory, mood, and metabolic health',
      lead: 'Spending eight hours in bed does not guarantee restorative sleep. Understanding slow-wave sleep architecture and winter circadian cues can dramatically improve daytime focus.',
      author: {
        slug: 'david-kowalski',
        name: 'Dr. David Kowalski',
        role: 'Neurologist & Sleep Specialist · Calgary Clinic (FRCPC)',
        bio: 'Board-certified neurologist with 18 years of clinical experience in sleep architecture, headache medicine, and cognitive longevity.',
        img: 'assets/images/doctor-neurologist.jpg'
      },
      takeaways: [
        'Slow-wave deep sleep activates the brain\'s glymphatic clearance system and consolidates long-term memory.',
        'Getting 15 minutes of outdoor morning daylight during dark Canadian winters anchors melatonin timing reliably.',
        'Persistent snoring, morning headaches, or afternoon brain fog warrant a simple overnight home sleep study.'
      ],
      sections: [
        {
          id: 'sleep-architecture',
          heading: 'What happens during slow-wave deep sleep',
          paragraphs: [
            'Healthy sleep cycles cleanly between light sleep, slow-wave deep sleep, and REM sleep roughly every 90 minutes. During deep sleep, heart rate and blood pressure dip while the brain clears accumulated metabolic byproducts.',
            'When sleep is repeatedly fragmented by stress, late alcohol, or subtle airway obstruction, total time in bed may still look normal while deep restorative stages shrink sharply.'
          ]
        },
        {
          id: 'canadian-winter-rhythm',
          heading: 'Resetting circadian rhythm during northern winters',
          paragraphs: [
            'Short winter days across Canada frequently cause circadian drift: melatonin rises later at night and lingers after sunrise. Stepping outside for 15 minutes of natural light within an hour of waking signals your brain\'s master clock far more effectively than indoor lighting.',
            'Pairing morning daylight with a cool bedroom (18 to 19 degrees Celsius), dimming overhead screens 60 minutes before bed, and avoiding caffeine after 2:00 PM restores predictable sleep onset within two weeks for most adults.'
          ]
        },
        {
          id: 'when-to-test',
          heading: 'When to consider a home sleep evaluation',
          paragraphs: [
            'If you wake with dry mouth, frequent headaches, or unrefreshing sleep despite good evening habits, an overnight home sleep study can quickly evaluate oxygen saturation and breathing patterns in your own bed without visiting a hospital sleep lab.'
          ]
        }
      ],
      pullquote: 'Restorative sleep and early neurological care are among the strongest levers we have for lifelong cognitive health.'
    },
    {
      slug: 'winter-immunity-guide-canadian-families',
      category: 'Family Medicine',
      date: 'November 5, 2026',
      readTime: '6 min read',
      specialty: 'Family Medicine',
      serviceCtaTitle: 'Book a Winter Nutrient & Family Check-up',
      serviceCtaDesc: 'Check vitamin D, ferritin, and B12 levels in one calm 15-minute clinic visit with results in 24 hours.',
      servicePrefill: 'Canadian winter nutrient check',
      img: 'assets/images/article-immunity.jpg',
      alt: 'Fresh balanced breakfast bowl supporting daily immunity and nutrition',
      title: 'Preparing for winter immunity: a practical guide for Canadian families',
      lead: 'From vitamin D synthesis at northern latitudes to evidence-based seasonal habits, practical preparation keeps both adults and school-age children resilient through winter.',
      author: {
        slug: 'amara-osei',
        name: 'Dr. Amara Osei',
        role: 'Lead Family Physician · Toronto Clinic (CCFP)',
        bio: 'Certified Canadian family physician focused on proactive preventive care, metabolic wellness, and family medicine.',
        img: 'assets/images/doctor-family.jpg'
      },
      takeaways: [
        'Between October and April, UVB sunlight across Canada is too weak for reliable skin production of vitamin D.',
        'Checking baseline vitamin D, iron/ferritin, and B12 allows accurate supplementation instead of guessing doses.',
        'Consistent hydration, protein-rich breakfasts, and indoor humidity control support mucosal barrier immunity.'
      ],
      sections: [
        {
          id: 'northern-vitamin-d',
          heading: 'Why northern latitudes change nutrient needs',
          paragraphs: [
            'Because every major Canadian city sits above the 43rd parallel, winter sunlight angle prevents meaningful vitamin D synthesis for roughly six months of the year. Low vitamin D and borderline ferritin are two of the most common, easily correctable contributors to winter fatigue and recurrent colds.',
            'A quick autumn blood panel lets your family physician recommend an exact daily dose tailored to your actual baseline rather than relying on generic multivitamins.'
          ]
        },
        {
          id: 'everyday-family-habits',
          heading: 'Four daily habits that genuinely move the needle',
          paragraphs: [
            'First, keep indoor home humidity between 40% and 50% during heated winter months so nasal passages stay moist and resilient. Second, anchor children\'s and adults\' mornings with protein and colourful fibre-rich fruit or oats for steady immune energy.',
            'Third, prioritize hand hygiene after transit and school pickup, and fourth, keep routine seasonal vaccinations up to date before peak respiratory months arrive.'
          ]
        },
        {
          id: 'stress-free-care',
          heading: 'Having a fast plan when illness does strike',
          paragraphs: [
            'Even the healthiest families encounter an occasional winter fever or earache. With Avelia Family Plus, parents can speak with a licensed Canadian physician over video 24/7 or reserve a calm next-day clinic appointment without spending hours in a crowded waiting room.'
          ]
        }
      ],
      pullquote: 'Great primary care means having the time to listen closely, check real baselines, and keep families healthy year-round.'
    }
  ];

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || articles[0].slug;
  const art = articles.find((a) => a.slug === slug) || articles[0];

  document.title = `${art.title} | Avelia Health Journal`;
  document.getElementById('artBreadcrumbCat').textContent = art.category;
  document.getElementById('artTitle').textContent = art.title;
  document.getElementById('artLead').textContent = art.lead;
  document.getElementById('artMeta').textContent = `${art.date} · ${art.readTime}`;

  // Author Byline
  const authorLink = `doctor.html?id=${art.author.slug}`;
  document.getElementById('bylineLink').href = authorLink;
  document.getElementById('bylineAvatar').src = art.author.img;
  document.getElementById('bylineAvatar').alt = art.author.name;
  document.getElementById('bylineName').textContent = art.author.name;
  document.getElementById('bylineRole').textContent = art.author.role;

  // Hero Photo
  document.getElementById('artHeroImg').src = art.img;
  document.getElementById('artHeroImg').alt = art.alt;

  // Key Takeaways
  document.getElementById('artTakeaways').innerHTML = art.takeaways.map((t) => `<li>${t}</li>`).join('');

  // Sections & TOC
  const tocList = document.getElementById('artToc');
  tocList.innerHTML = art.sections.map((s) => `
    <li><a href="#${s.id}">${s.heading}</a></li>
  `).join('');

  const proseBody = document.getElementById('artProseBody');
  proseBody.innerHTML = art.sections.map((s, idx) => `
    <div class="prose-section" id="${s.id}">
      <h2>${s.heading}</h2>
      ${s.paragraphs.map((p) => `<p>${p}</p>`).join('')}
    </div>
    ${idx === 1 ? `
      <blockquote class="prose-pullquote">
        "${art.pullquote}"
        <cite>${art.author.name} · ${art.category}</cite>
      </blockquote>
    ` : ''}
  `).join('');

  // Author Review Card
  document.getElementById('reviewPhoto').src = art.author.img;
  document.getElementById('reviewPhoto').alt = art.author.name;
  document.getElementById('reviewName').textContent = `Written & medically reviewed by ${art.author.name}`;
  document.getElementById('reviewBio').textContent = art.author.bio;
  document.getElementById('reviewProfileLink').href = authorLink;

  // Sidebar CTA Card
  document.getElementById('sidebarCtaTitle').textContent = art.serviceCtaTitle;
  document.getElementById('sidebarCtaDesc').textContent = art.serviceCtaDesc;
  document.getElementById('sidebarCtaBtn').dataset.prefillSpecialty = art.servicePrefill;

  // More Articles Grid
  const others = articles.filter((a) => a.slug !== art.slug);
  document.getElementById('moreArticlesGrid').innerHTML = others.map((o) => `
    <article class="article-card">
      <a href="article.html?slug=${o.slug}" class="article-photo" aria-label="Read ${o.title}">
        <img src="${o.img}" alt="${o.alt}" loading="lazy">
      </a>
      <div class="article-body">
        <div>
          <p class="article-meta">${o.category} · ${o.author.name} · ${o.readTime}</p>
          <h3><a href="article.html?slug=${o.slug}">${o.title}</a></h3>
          <p class="article-excerpt">${o.lead}</p>
        </div>
        <a href="article.html?slug=${o.slug}" class="article-read-btn">
          <span>Read article</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `).join('');

  // Booking Modal & Custom Rounded Dropdowns
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  const bookingForm = document.getElementById('bookingForm');
  const bookingConfirm = document.getElementById('bookingConfirm');
  const confirmDetails = document.getElementById('confirmDetails');
  const bookCity = document.getElementById('bookCity');
  const bookSpecialty = document.getElementById('bookSpecialty');
  const bookMode = document.getElementById('bookMode');
  const bookDate = document.getElementById('bookDate');

  const tomorrow = new Date(Date.now() + 86400000);
  bookDate.value = tomorrow.toISOString().split('T')[0];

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

  function openBookingModal(prefill = {}) {
    const spec = prefill.specialty || art.servicePrefill;
    const match = Array.from(bookSpecialty.options).find((o) => o.value === spec);
    if (match) {
      bookSpecialty.value = spec;
    } else {
      bookSpecialty.add(new Option(spec, spec, true, true));
    }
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
    if (!e.target.closest('.custom-select')) closeAllCustomSelects();
    const trigger = e.target.closest('[data-open-booking]');
    if (!trigger) return;
    openBookingModal({ specialty: trigger.dataset.prefillSpecialty });
  });

  modalClose.addEventListener('click', closeBookingModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBookingModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllCustomSelects();
      if (!modal.hidden) closeBookingModal();
    }
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const patientName = document.getElementById('bookName').value.trim() || 'Patient';
    const slot = document.getElementById('bookTime').value;
    confirmDetails.textContent = `${patientName}, your ${bookMode.value.toLowerCase()} booking for ${bookSpecialty.value} in ${bookCity.value} is reserved for ${bookDate.value} at ${slot}. Confirmation details have been sent to MyAvelia.`;
    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
  });
})();
