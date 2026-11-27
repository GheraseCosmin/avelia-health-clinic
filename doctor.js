(() => {
  const header = document.querySelector('.site-header');
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const doctorProfiles = [
    {
      slug: 'marc-antoine-tremblay',
      watermark: 'TREMBLAY',
      name: 'Dr. Marc-Antoine Tremblay',
      specialty: 'Cardiology',
      deptSlug: 'cardiology',
      city: 'Montreal',
      address: '1155 Rue Peel, Downtown Montreal, QC',
      languages: 'English & French',
      experience: '16 years clinical experience',
      fee: '$260 CAD (40 min consult)',
      img: 'assets/images/doctor-cardiologist.jpg',
      quote: 'Preventive cardiology works best when we measure silent risk markers ten years before symptoms ever appear.',
      bio: [
        'Dr. Marc-Antoine Tremblay is a board-certified Canadian cardiologist and Fellow of the Royal College of Physicians of Canada (FRCPC). Before leading Avelia Health\'s Cardiology practice in Montreal, he directed preventive lipid and hypertension clinics at McGill University Health Centre.',
        'Known for his calm, thorough explanations in both French and English, Dr. Tremblay pairs advanced biomarkers such as ApoB and Lipoprotein(a) with same-week ECG and echocardiography so patients leave every visit with complete clarity.'
      ],
      expertise: [
        'Preventive cardiovascular risk mapping',
        'Hypertension & blood pressure optimization',
        'Echocardiography & resting 12-lead ECG',
        'ApoB and Lipoprotein(a) lipid disorders',
        'Arrhythmia & Holter rhythm evaluation',
        'Executive cardiac longevity screening'
      ],
      credentials: [
        { year: '2014', title: 'Fellowship in Interventional & Preventive Cardiology', place: 'McGill University Health Centre, Montreal' },
        { year: '2011', title: 'FRCPC Internal Medicine & Cardiology', place: 'Royal College of Physicians of Canada' },
        { year: '2007', title: 'Doctor of Medicine (MD, CM)', place: 'McGill University Faculty of Medicine' }
      ],
      slots: [
        { day: 'Tomorrow', time: '09:30' },
        { day: 'Tomorrow', time: '14:15' },
        { day: 'Thu', time: '10:30' },
        { day: 'Fri', time: '11:00' }
      ],
      testimonials: [
        { quote: 'Dr. Tremblay took 40 full minutes to walk me through my ECG and ApoB lab results line by line. I felt genuinely heard for the first time.', author: 'Sophie L., Montreal · Cardiology Consult' },
        { quote: 'Booking directly without a six-month waitlist gave our family immense peace of mind. Clear bilingual care from start to finish.', author: 'Jean-Philippe D., Westmount · Preventive Panel' },
        { quote: 'He caught an elevated Lipoprotein(a) level that standard check-ups had missed for years and built a practical prevention plan.', author: 'Marie-Claire B., Montreal · Executive Preventive' }
      ]
    },
    {
      slug: 'amara-osei',
      watermark: 'OSEI',
      name: 'Dr. Amara Osei',
      specialty: 'Family Medicine',
      deptSlug: 'family-medicine',
      city: 'Toronto',
      address: '120 Bloor St W, Yorkville, Toronto, ON',
      languages: 'English',
      experience: '12 years clinical experience',
      fee: '$135 CAD (30 min consult)',
      img: 'assets/images/doctor-family.jpg',
      quote: 'Great primary care means having the time to listen closely, connect the dots, and keep families healthy year-round.',
      bio: [
        'Dr. Amara Osei leads Avelia Health\'s Family & Preventive Medicine team in Toronto. Trained at the University of Toronto with certification from the College of Family Physicians of Canada (CCFP), she specializes in proactive adult and family care.',
        'Patients appreciate her warm, structured approach to annual check-ups, women\'s health, thyroid and metabolic optimization, and long-term care coordination through MyAvelia.'
      ],
      expertise: [
        'Comprehensive annual preventive physicals',
        'Women\'s preventive & hormonal health',
        'Metabolic, thyroid & vitamin optimization',
        'Family care from young adults to seniors',
        'Chronic condition management',
        'Coordinated specialist referrals'
      ],
      credentials: [
        { year: '2016', title: 'Certification in Family Medicine (CCFP)', place: 'College of Family Physicians of Canada' },
        { year: '2014', title: 'Family Medicine Residency', place: 'University of Toronto, St. Michael\'s Hospital' },
        { year: '2012', title: 'Doctor of Medicine (MD)', place: 'University of Toronto Faculty of Medicine' }
      ],
      slots: [
        { day: 'Tomorrow', time: '09:00' },
        { day: 'Tomorrow', time: '11:30' },
        { day: 'Thu', time: '14:00' },
        { day: 'Fri', time: '16:15' }
      ],
      testimonials: [
        { quote: 'Having Dr. Osei as our family doctor in Toronto completely changed how proactive we are about our health. Never rushed, always thorough.', author: 'Daniel & Maya R., Toronto · Family Plus' },
        { quote: 'She reviewed five years of blood work and solved the persistent fatigue I had been brushing off for ages.', author: 'Priya K., Yorkville · Annual Check-up' },
        { quote: 'MyAvelia follow-ups with Dr. Osei are effortless. I received clear notes on my blood panel the very next morning.', author: 'Marcus T., Toronto · Essential Care' }
      ]
    },
    {
      slug: 'liam-chen',
      watermark: 'CHEN',
      name: 'Dr. Liam Chen',
      specialty: 'Orthopedics & Sports',
      deptSlug: 'orthopedics-sports',
      city: 'Vancouver',
      address: '1055 W Georgia St, Coal Harbour, Vancouver, BC',
      languages: 'English',
      experience: '11 years clinical experience',
      fee: '$240 CAD (40 min consult)',
      img: 'assets/images/doctor-orthopedic.jpg',
      quote: 'Every active person deserves rapid diagnostics and a clear path back to pain-free movement.',
      bio: [
        'Dr. Liam Chen is an orthopedic and sports medicine specialist based at Avelia\'s Coal Harbour clinic in Vancouver. Trained at the University of British Columbia, he focuses on non-surgical joint preservation, sports injuries, and dynamic ultrasound diagnostics.',
        'Whether treating marathon runners, backcountry skiers, or adults managing everyday knee and shoulder pain, Dr. Chen coordinates imaging and physiotherapy so recovery starts within days.'
      ],
      expertise: [
        'Knee, shoulder & ankle sports injuries',
        'Point-of-care musculoskeletal ultrasound',
        'Non-surgical osteoarthritis management',
        'Tendonitis & overuse injury recovery',
        'Rapid MRI & X-ray interpretation',
        'Return-to-sport rehabilitation planning'
      ],
      credentials: [
        { year: '2018', title: 'Diploma in Sport & Exercise Medicine', place: 'Canadian Academy of Sport and Exercise Medicine' },
        { year: '2016', title: 'Orthopedic & Musculoskeletal Fellowship', place: 'University of British Columbia, Vancouver' },
        { year: '2013', title: 'Doctor of Medicine (MD)', place: 'University of British Columbia' }
      ],
      slots: [
        { day: 'Tomorrow', time: '10:00' },
        { day: 'Tomorrow', time: '15:30' },
        { day: 'Thu', time: '09:30' },
        { day: 'Fri', time: '13:45' }
      ],
      testimonials: [
        { quote: 'After tweaking my meniscus before a half marathon, Dr. Chen did an ultrasound on the spot and built a rehab plan that got me running again.', author: 'Kevin W., Vancouver · Sports Assessment' },
        { quote: 'Clear, practical, and zero jargon. He showed me my shoulder scan on screen and explained every step of recovery.', author: 'Elena M., North Vancouver · Joint Care' },
        { quote: 'Fastest and most thorough orthopedic consultation I have ever experienced in BC.', author: 'Trevor H., Coal Harbour · Ultrasound Visit' }
      ]
    },
    {
      slug: 'claire-beaumont',
      watermark: 'BEAUMONT',
      name: 'Dr. Claire Beaumont',
      specialty: 'Pediatrics',
      deptSlug: 'pediatrics',
      city: 'Ottawa',
      address: '240 Sparks St, Central Hub, Ottawa, ON',
      languages: 'English & French',
      experience: '14 years clinical experience',
      fee: '$165 CAD (35 min consult)',
      img: 'assets/images/doctor-pediatrician.jpg',
      quote: 'When children feel relaxed and parents feel unhurried, pediatric care becomes a reassuring experience for the whole family.',
      bio: [
        'Dr. Claire Beaumont is a bilingual Canadian pediatrician (FRCPC) leading Avelia\'s family and pediatric practice in Ottawa. Previously an attending pediatrician at CHEO, she brings 14 years of experience caring for newborns, toddlers, and teens.',
        'Parents value her gentle manner, clear developmental guidance, and direct follow-up support inside MyAvelia whenever questions arise between visits.'
      ],
      expertise: [
        'Newborn & infant developmental milestones',
        'Same-week sick-child consultations',
        'Childhood asthma & allergy management',
        'Pediatric nutrition & sleep habits',
        'Canadian routine immunization schedule',
        'Adolescent preventive & sports exams'
      ],
      credentials: [
        { year: '2015', title: 'FRCPC Fellowship in Pediatrics', place: 'Royal College of Physicians of Canada' },
        { year: '2013', title: 'Pediatric Residency', place: 'Children\'s Hospital of Eastern Ontario (CHEO)' },
        { year: '2010', title: 'Doctor of Medicine (MD)', place: 'University of Ottawa Faculty of Medicine' }
      ],
      slots: [
        { day: 'Tomorrow', time: '09:15' },
        { day: 'Tomorrow', time: '13:30' },
        { day: 'Thu', time: '15:45' },
        { day: 'Fri', time: '10:00' }
      ],
      testimonials: [
        { quote: 'Our four-year-old actually looks forward to visiting Dr. Beaumont. She speaks to both of our kids with such warmth and patience.', author: 'Amélie & Marc P., Ottawa · Family Plus' },
        { quote: 'When our baby spiked a fever, getting a calm appointment the next morning instead of an 8-hour ER wait was priceless.', author: 'Rachel S., Ottawa · Rapid Pediatric Visit' },
        { quote: 'Bilingual care, clear immunization tracking in MyAvelia, and genuinely thoughtful parenting advice.', author: 'Nathalie G., Gatineau · Well-Child Visit' }
      ]
    },
    {
      slug: 'david-kowalski',
      watermark: 'KOWALSKI',
      name: 'Dr. David Kowalski',
      specialty: 'Neurology & Sleep',
      deptSlug: 'neurology-sleep',
      city: 'Calgary',
      address: '525 8 Ave SW, Beltline, Calgary, AB',
      languages: 'English',
      experience: '18 years clinical experience',
      fee: '$275 CAD (45 min consult)',
      img: 'assets/images/doctor-neurologist.jpg',
      quote: 'Restorative sleep and early neurological care are among the strongest levers we have for lifelong cognitive health.',
      bio: [
        'Dr. David Kowalski is a board-certified Canadian neurologist and sleep medicine specialist with 18 years of clinical practice in Calgary. He combines clinical neurology with modern home sleep diagnostics to address migraines, insomnia, sleep apnea, and memory concerns.',
        'Patients rely on his calm analytical precision and ability to translate complex neurological findings into clear, manageable daily routines.'
      ],
      expertise: [
        'Migraine & chronic headache prevention',
        'Home sleep apnea & circadian diagnostics',
        'Cognitive longevity & memory screening',
        'Peripheral neuropathy & nerve assessments',
        'Dizziness & balance evaluations',
        'Post-concussion recovery guidance'
      ],
      credentials: [
        { year: '2012', title: 'Subspecialty Certification in Sleep Medicine', place: 'University of Calgary Sleep Centre' },
        { year: '2009', title: 'FRCPC Neurology Residency', place: 'University of Calgary Cumming School of Medicine' },
        { year: '2005', title: 'Doctor of Medicine (MD)', place: 'University of Alberta' }
      ],
      slots: [
        { day: 'Tomorrow', time: '10:30' },
        { day: 'Tomorrow', time: '14:45' },
        { day: 'Thu', time: '11:00' },
        { day: 'Fri', time: '09:30' }
      ],
      testimonials: [
        { quote: 'After years of waking up exhausted, Dr. Kowalski arranged a home sleep study within a week and completely transformed my sleep quality.', author: 'Grant M., Calgary · Sleep Study' },
        { quote: 'My migraine days dropped from twelve a month to two under his preventive protocol. Worth every minute.', author: 'Lauren C., Beltline · Migraine Plan' },
        { quote: 'Uncommonly attentive and clear. He explained every neurological test and followed up personally in MyAvelia.', author: 'Robert K., Calgary · Neurology Consult' }
      ]
    },
    {
      slug: 'hannah-lindqvist',
      watermark: 'LINDQVIST',
      name: 'Dr. Hannah Lindqvist',
      specialty: 'Mental Health',
      deptSlug: 'mental-health',
      city: 'Vancouver',
      address: '1055 W Georgia St, Coal Harbour, Vancouver, BC',
      languages: 'English',
      experience: '13 years clinical experience',
      fee: '$185 CAD (50 min session)',
      img: 'assets/images/doctor-psychologist.jpg',
      quote: 'Evidence-based therapy works best in a calm, practical partnership built around your real daily life.',
      bio: [
        'Dr. Hannah Lindqvist is a Registered Psychologist (PhD, RPsych) leading Avelia Health\'s Mental Health & Burnout Recovery practice in Vancouver. Over 13 years of clinical work, she has helped professionals, parents, and executives build sustainable emotional resilience.',
        'Her practice blends Cognitive Behavioural Therapy (CBT), Acceptance and Commitment Therapy (ACT), and behavioural sleep therapy (CBT-I), with sessions available both in-clinic and via encrypted Canadian video.'
      ],
      expertise: [
        'Executive stress & burnout recovery',
        'Anxiety & panic disorder therapy (CBT)',
        'CBT-I behavioural treatment for insomnia',
        'Life transitions & workplace resilience',
        'Couples communication & family support',
        'Mindfulness-based stress reduction'
      ],
      credentials: [
        { year: '2014', title: 'Registered Psychologist (RPsych)', place: 'College of Health and Care Professionals of BC' },
        { year: '2013', title: 'PhD in Clinical Psychology', place: 'Simon Fraser University, Burnaby, BC' },
        { year: '2009', title: 'MA in Clinical Psychology', place: 'University of British Columbia' }
      ],
      slots: [
        { day: 'Tomorrow', time: '11:00' },
        { day: 'Tomorrow', time: '16:00' },
        { day: 'Thu', time: '10:00' },
        { day: 'Fri', time: '14:30' }
      ],
      testimonials: [
        { quote: 'Dr. Lindqvist gives practical, grounded tools you can actually use during a stressful workday. I felt calmer within our first month.', author: 'Claire H., Vancouver · Burnout Recovery' },
        { quote: 'CBT-I with Dr. Lindqvist fixed my chronic insomnia without medication. Easily the best health investment I have made.', author: 'Aaron B., Vancouver · Sleep Therapy' },
        { quote: 'Warm, structured, and deeply professional. Insurance receipts appear automatically in MyAvelia right after each session.', author: 'Melissa T., Kitsilano · Individual Therapy' }
      ]
    }
  ];

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('id') || 'marc-antoine-tremblay';
  const doc = doctorProfiles.find((d) => d.slug === slug) || doctorProfiles[0];
  const shortName = `${doc.name.split(' ')[0]} ${doc.name.split(' ').slice(-1)[0]}`;

  document.title = `${doc.name} | ${doc.specialty} | Avelia Health`;

  // Populate Hero
  document.getElementById('docWatermark').textContent = doc.watermark;
  document.getElementById('docBreadcrumbName').textContent = doc.name;
  document.getElementById('docName').textContent = doc.name;
  document.getElementById('docRoleLine').textContent = `${doc.specialty} · ${doc.city} Clinic · ${doc.languages}`;
  document.getElementById('docQuote').textContent = `"${doc.quote}"`;
  const heroCta = document.getElementById('docHeroCta');
  heroCta.textContent = `Book with ${shortName}`;
  heroCta.dataset.prefillCity = doc.city;
  heroCta.dataset.prefillSpecialty = `${doc.specialty} (${doc.name})`;

  const portrait = document.getElementById('docPortrait');
  portrait.src = doc.img;
  portrait.alt = `${doc.name}, ${doc.specialty}`;

  // Populate Story, Expertise & Credentials
  document.getElementById('docStoryTitle').textContent = `About ${shortName}`;
  document.getElementById('docBio').innerHTML = doc.bio.map((p) => `<p>${p}</p>`).join('');
  document.getElementById('docExpertise').innerHTML = doc.expertise.map((item) => `<li>${item}</li>`).join('');
  document.getElementById('docCredentials').innerHTML = doc.credentials.map((c) => `
    <li class="credential-row">
      <span class="credential-year tabular">${c.year}</span>
      <div class="credential-detail">
        <strong>${c.title}</strong>
        <span>${c.place}</span>
      </div>
    </li>
  `).join('');

  // Populate Sticky Booking Sidebar
  document.getElementById('docBookingHeading').textContent = `Schedule with ${shortName}`;
  document.getElementById('docBookingClinic').textContent = doc.address;
  document.getElementById('docMetaExp').textContent = doc.experience;
  document.getElementById('docMetaLang').textContent = doc.languages;
  document.getElementById('docMetaFee').textContent = doc.fee;
  document.getElementById('docDeptLink').href = `department.html?dept=${doc.deptSlug}`;
  document.getElementById('docDeptLink').textContent = `Explore ${doc.specialty} department →`;

  // Interactive Avelia Calendar & Time-Slot Picker
  const calMonthLabel = document.getElementById('calMonthLabel');
  const calDaysEl = document.getElementById('calDays');
  const calPrevBtn = document.getElementById('calPrev');
  const calNextBtn = document.getElementById('calNext');
  const docSlotsLabel = document.getElementById('docSlotsLabel');
  const slotGrid = document.getElementById('docSlotGrid');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Pick next available clinic day (skip Sundays)
  let selectedDate = new Date(today.getTime() + 86400000);
  if (selectedDate.getDay() === 0) selectedDate = new Date(selectedDate.getTime() + 86400000);

  let viewYear = selectedDate.getFullYear();
  let viewMonth = selectedDate.getMonth();

  const weekdaySlots = ['09:00', '10:30', '11:45', '14:00', '15:30', '16:45'];
  const saturdaySlots = ['09:00', '10:15', '11:30', '13:00'];

  function formatIsoDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function renderTimeSlotsForDate(d) {
    const isSat = d.getDay() === 6;
    const times = isSat ? saturdaySlots : weekdaySlots;
    const pretty = d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });
    docSlotsLabel.textContent = `Available times · ${pretty}`;
    slotGrid.innerHTML = times.map((t, idx) => `
      <label class="slot-option">
        <input type="radio" name="docSlot" value="${t}" ${idx === 0 ? 'checked' : ''}>
        <span>${t}</span>
      </label>
    `).join('');
  }

  function renderCalendar() {
    const monthStart = new Date(viewYear, viewMonth, 1);
    calMonthLabel.textContent = monthStart.toLocaleDateString('en-CA', { month: 'long', year: 'numeric' });

    const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
    calPrevBtn.disabled = isCurrentMonth;

    // Monday-first offset (0 = Mon ... 6 = Sun)
    const firstWeekday = (monthStart.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    let html = '';
    for (let i = 0; i < firstWeekday; i += 1) {
      html += '<span class="cal-pad" aria-hidden="true"></span>';
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const d = new Date(viewYear, viewMonth, day);
      const isPast = d < today;
      const isSunday = d.getDay() === 0;
      const disabled = isPast || isSunday;
      const isToday = d.getTime() === today.getTime();
      const isSelected = d.getTime() === selectedDate.getTime();

      html += `
        <button
          type="button"
          class="cal-day ${isToday ? 'is-today' : ''}"
          data-date="${formatIsoDate(d)}"
          aria-selected="${isSelected}"
          ${disabled ? 'disabled' : ''}
        >${day}</button>
      `;
    }

    calDaysEl.innerHTML = html;
  }

  calDaysEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cal-day');
    if (!btn || btn.disabled) return;
    const [y, m, d] = btn.dataset.date.split('-').map(Number);
    selectedDate = new Date(y, m - 1, d);
    renderCalendar();
    renderTimeSlotsForDate(selectedDate);
  });

  calPrevBtn.addEventListener('click', () => {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    renderCalendar();
  });

  calNextBtn.addEventListener('click', () => {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    renderCalendar();
  });

  renderCalendar();
  renderTimeSlotsForDate(selectedDate);

  const sidebarBookBtn = document.getElementById('docSidebarBook');
  sidebarBookBtn.dataset.prefillCity = doc.city;
  sidebarBookBtn.dataset.prefillSpecialty = `${doc.specialty} (${doc.name})`;

  // Populate Testimonials
  document.getElementById('docTestimonialsTitle').textContent = `Patient reviews for ${shortName}`;
  document.getElementById('docTestimonials').innerHTML = doc.testimonials.map((t) => `
    <article class="testimonial">
      <blockquote>"${t.quote}"</blockquote>
      <cite>${t.author}</cite>
    </article>
  `).join('');

  // Populate Other Specialists Strip
  const peers = doctorProfiles.filter((p) => p.slug !== doc.slug);
  document.getElementById('docPeersGrid').innerHTML = peers.map((p) => `
    <a href="doctor.html?id=${p.slug}" class="peer-card">
      <div class="peer-photo">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="peer-info">
        <strong>${p.name}</strong>
        <span>${p.specialty} · ${p.city}</span>
      </div>
    </a>
  `).join('');

  // Booking Modal & Custom Dropdowns
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  const bookingForm = document.getElementById('bookingForm');
  const bookingConfirm = document.getElementById('bookingConfirm');
  const confirmDetails = document.getElementById('confirmDetails');
  const bookCity = document.getElementById('bookCity');
  const bookSpecialty = document.getElementById('bookSpecialty');
  const bookMode = document.getElementById('bookMode');
  const bookDate = document.getElementById('bookDate');
  const bookTime = document.getElementById('bookTime');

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
    bookCity.value = prefill.city || doc.city;
    const spec = prefill.specialty || `${doc.specialty} (${doc.name})`;
    const match = Array.from(bookSpecialty.options).find((o) => o.value === spec);
    if (match) {
      bookSpecialty.value = spec;
    } else {
      const opt = new Option(spec, spec, true, true);
      bookSpecialty.add(opt);
    }

    const chosenSlot = document.querySelector('input[name="docSlot"]:checked');
    if (chosenSlot) {
      const timeMatch = Array.from(bookTime.options).find((o) => o.value === chosenSlot.value);
      if (timeMatch) {
        bookTime.value = chosenSlot.value;
      } else {
        bookTime.add(new Option(chosenSlot.value, chosenSlot.value, true, true));
      }
    }

    if (selectedDate) {
      bookDate.value = formatIsoDate(selectedDate);
    }

    const activeModeBtn = document.querySelector('[data-doc-mode][aria-selected="true"]');
    if (activeModeBtn) bookMode.value = activeModeBtn.dataset.docMode;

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

  document.querySelectorAll('[data-doc-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-doc-mode]').forEach((b) => {
        b.setAttribute('aria-selected', String(b === btn));
      });
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) closeAllCustomSelects();
    const trigger = e.target.closest('[data-open-booking]');
    if (!trigger) return;
    openBookingModal({
      city: trigger.dataset.prefillCity,
      specialty: trigger.dataset.prefillSpecialty
    });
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
    confirmDetails.textContent = `${patientName}, your ${bookMode.value.toLowerCase()} appointment with ${doc.name} in ${bookCity.value} is reserved for ${bookDate.value} at ${bookTime.value}. Confirmation details have been sent to MyAvelia.`;
    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
  });
})();
