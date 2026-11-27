(() => {
  const header = document.querySelector('.site-header');
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const serviceCatalog = [
    {
      slug: 'specialist-consultations',
      name: 'Specialist Consultations',
      heroImg: 'assets/images/srv-consultations.jpg',
      heroDesc: 'Unhurried 30 to 50 minute appointments with board-certified Canadian physicians across cardiology, pediatrics, neurology, orthopedics, and internal medicine.',
      categories: ['All consultations', 'Primary & Internal', 'Cardiology & Neuro', 'Family & Mental Health'],
      rows: [
        { cat: 'Primary & Internal', name: 'Comprehensive family assessment', desc: 'Full baseline medical history, physical exam, and preventive care roadmap', prep: 'Bring current medication list', turnaround: 'Same-day summary', fee: '$195', member: '$145' },
        { cat: 'Primary & Internal', name: 'Internal medicine consultation', desc: 'Multi-system diagnostic review for complex or chronic adult symptoms', prep: 'Upload prior labs in MyAvelia', turnaround: 'Same-day summary', fee: '$265', member: '$199' },
        { cat: 'Cardiology & Neuro', name: 'Preventive cardiology consult', desc: 'Heart risk mapping, blood pressure strategy, and lipid review', prep: 'Fasting lipid panel optional', turnaround: '24h care plan', fee: '$260', member: '$195' },
        { cat: 'Cardiology & Neuro', name: 'Neurology & migraine consult', desc: 'Headache, sleep, and cognitive evaluation with specialist', prep: 'Bring 2-week symptom log', turnaround: '24h care plan', fee: '$275', member: '$205' },
        { cat: 'Family & Mental Health', name: 'Pediatric well-child visit', desc: 'Growth milestones, vaccination review, and parent Q&A', prep: 'Bring immunization booklet', turnaround: 'Same-day summary', fee: '$165', member: '$124' },
        { cat: 'Family & Mental Health', name: 'Clinical psychology session', desc: 'Confidential 50-minute CBT or burnout recovery session', prep: 'No preparation required', turnaround: 'Instant HSA receipt', fee: '$185', member: '$139' }
      ],
      prepSteps: [
        { title: 'Complete digital intake', text: 'Fill out your concise health history inside MyAvelia before arriving so your full appointment is spent with the doctor.' },
        { title: 'Upload prior records', text: 'Attach recent blood work or imaging reports in PDF format so your specialist can review them beforehand.' },
        { title: 'List your top questions', text: 'Write down your main symptoms, medications, and preventive goals to cover everything calmly.' },
        { title: 'Arrive 10 minutes early', text: 'Check in seamlessly at our reception desk with zero crowded waiting rooms.' }
      ],
      faqs: [
        { q: 'Do I need a referral from a public family doctor to book a specialist?', a: 'For preventive consultations and second opinions at Avelia Health, you can book directly online without a multi-month referral wait.' },
        { q: 'Can I bring a family member to my consultation?', a: 'Yes. Partners, parents, or caregivers are welcome in-clinic or on virtual video appointments.' }
      ]
    },
    {
      slug: 'diagnostic-imaging',
      name: 'Diagnostic Imaging',
      heroImg: 'assets/images/srv-imaging.jpg',
      heroDesc: 'High-resolution ultrasound, digital X-ray, echocardiography, and rapid MRI and CT coordination with clear radiologist reporting in 24 to 48 hours.',
      categories: ['All imaging', 'Ultrasound', 'Cardiac & Vascular', 'MRI & X-Ray'],
      rows: [
        { cat: 'Ultrasound', name: 'Abdominal & pelvic ultrasound', desc: 'High-resolution liver, gallbladder, kidney, and pelvic evaluation', prep: '6h fast, full bladder', turnaround: '24 hours', fee: '$260', member: '$195' },
        { cat: 'Ultrasound', name: 'Musculoskeletal joint ultrasound', desc: 'Dynamic imaging of shoulder, knee, ankle tendons, and ligaments', prep: 'Wear loose clothing', turnaround: '24 hours', fee: '$195', member: '$146' },
        { cat: 'Ultrasound', name: 'Thyroid & neck ultrasound', desc: 'Detailed thyroid nodule and lymph node screening', prep: 'Open-collar top', turnaround: '24 hours', fee: '$210', member: '$158' },
        { cat: 'Cardiac & Vascular', name: 'Transthoracic echocardiogram', desc: 'Non-invasive cardiac ultrasound assessing valves and heart function', prep: 'No prep required', turnaround: '48 hours', fee: '$340', member: '$255' },
        { cat: 'Cardiac & Vascular', name: 'Carotid artery Doppler scan', desc: 'Preventive vascular blood-flow and plaque screening', prep: 'No prep required', turnaround: '48 hours', fee: '$275', member: '$206' },
        { cat: 'MRI & X-Ray', name: 'Rapid private MRI coordination', desc: 'Priority 3T MRI booking for spine, brain, or sports joints', prep: 'Remove all metal items', turnaround: '48 hours', fee: '$790', member: '$640' }
      ],
      prepSteps: [
        { title: 'Follow scan-specific prep', text: 'Check whether your ultrasound requires a 6-hour fast or drinking 750 ml of water 60 minutes prior.' },
        { title: 'Wear comfortable clothing', text: 'Choose a two-piece outfit without metal zippers or heavy jewellery for fast scanning.' },
        { title: 'Bring previous imaging', text: 'Prior reports allow our radiologists to compare subtle changes accurately over time.' },
        { title: 'Review results in MyAvelia', text: 'Both the radiologist report and your physician\'s plain-language summary appear in 24 to 48 hours.' }
      ],
      faqs: [
        { q: 'Will a doctor explain my imaging report rather than just sending technical text?', a: 'Yes. Every imaging study is reviewed by an Avelia physician who adds clear plain-language notes and recommended next steps inside MyAvelia.' },
        { q: 'How quickly can I book an ultrasound or MRI?', a: 'Most ultrasound and X-ray appointments are available within 48 hours; priority MRI slots are typically scheduled within 3 to 5 days.' }
      ]
    },
    {
      slug: 'laboratory-testing',
      name: 'Laboratory Testing',
      heroImg: 'assets/images/srv-laboratory.jpg',
      heroDesc: 'Appointment-only on-site blood collection with comprehensive metabolic, cardiovascular, hormone, and vitamin panels delivered digitally in 24 hours.',
      categories: ['All tests', 'Blood & Metabolic', 'Cardiovascular', 'Hormones & Vitamins'],
      rows: [
        { cat: 'Blood & Metabolic', name: 'Essential preventive blood panel', desc: 'CBC, liver, kidney, electrolytes, fasting glucose, HbA1c, iron & ferritin', prep: '8h overnight fast', turnaround: '24 hours', fee: '$145', member: '$109' },
        { cat: 'Blood & Metabolic', name: 'Insulin sensitivity & metabolic panel', desc: 'Fasting insulin, HOMA-IR, uric acid, and liver enzyme profile', prep: '10h overnight fast', turnaround: '24 hours', fee: '$160', member: '$120' },
        { cat: 'Cardiovascular', name: 'Advanced lipid & ApoB panel', desc: 'ApoB, Lipoprotein(a), hs-CRP, HDL, LDL, and triglycerides', prep: '10h overnight fast', turnaround: '24 hours', fee: '$195', member: '$146' },
        { cat: 'Hormones & Vitamins', name: 'Complete thyroid panel', desc: 'TSH, Free T4, Free T3, and anti-TPO thyroid antibodies', prep: 'Morning draw preferred', turnaround: '24 hours', fee: '$135', member: '$101' },
        { cat: 'Hormones & Vitamins', name: 'Canadian winter nutrient check', desc: 'Vitamin D (25-OH), Vitamin B12, folate, magnesium, and zinc', prep: 'No prep required', turnaround: '24 hours', fee: '$125', member: '$94' },
        { cat: 'Hormones & Vitamins', name: 'Comprehensive endocrine profile', desc: 'Full reproductive, adrenal cortisol, and metabolic hormone panel', prep: 'Before 09:30 AM draw', turnaround: '48 hours', fee: '$230', member: '$172' }
      ],
      prepSteps: [
        { title: 'Fast 8 to 10 hours if required', text: 'Avoid food and caloric drinks overnight for lipid or glucose panels; plain water is always encouraged.' },
        { title: 'Stay well hydrated', text: 'Drinking two glasses of water before your appointment makes blood collection quick and comfortable.' },
        { title: 'Book an early morning slot', text: 'Hormone and cortisol markers are most accurate when drawn between 07:30 and 09:30 AM.' },
        { title: 'Track biomarker trends', text: 'MyAvelia automatically graphs your historical lab values so you see progress year over year.' }
      ],
      faqs: [
        { q: 'How long does an on-site blood draw take?', a: 'Because our lab suites are strictly appointment-only, most patients are in and out in under 15 minutes.' },
        { q: 'Are my lab tests processed at accredited Canadian laboratories?', a: 'Yes. All specimens are analyzed by ISO-accredited Canadian diagnostic laboratories meeting strict provincial quality standards.' }
      ]
    },
    {
      slug: 'preventive-screenings',
      name: 'Preventive Screenings',
      heroImg: 'assets/images/srv-preventive.jpg',
      heroDesc: 'Structured annual health assessments and longevity screenings combining advanced biomarkers, ECG, body composition, and a 60-minute physician synthesis.',
      categories: ['All screenings', 'Annual Check-ups', 'Longevity & Executive', 'Targeted Risk'],
      rows: [
        { cat: 'Annual Check-ups', name: 'Essential annual screening', desc: '40-biomarker blood panel, blood pressure profile, and 45-min physician review', prep: '8h overnight fast', turnaround: '24h digital report', fee: '$290', member: '$218' },
        { cat: 'Longevity & Executive', name: 'Executive 360 preventive exam', desc: '70+ biomarkers, resting ECG, abdominal ultrasound, and 60-min strategy session', prep: '10h overnight fast', turnaround: '48h full dossier', fee: '$690', member: '$518' },
        { cat: 'Targeted Risk', name: 'Heart & vascular longevity screen', desc: 'ApoB, Lp(a), hs-CRP, resting ECG, and cardiologist risk scoring', prep: '10h overnight fast', turnaround: '48 hours', fee: '$420', member: '$315' },
        { cat: 'Targeted Risk', name: 'Women\'s preventive wellness screen', desc: 'Thyroid, iron, bone health markers, hormone review, and breast/pelvic guidance', prep: 'Morning draw', turnaround: '48 hours', fee: '$340', member: '$255' },
        { cat: 'Targeted Risk', name: 'Men\'s 40+ preventive screen', desc: 'Cardiometabolic labs, PSA discussion, hormone profile, and resting ECG', prep: '10h overnight fast', turnaround: '48 hours', fee: '$360', member: '$270' },
        { cat: 'Targeted Risk', name: 'Dermatology full-body mole check', desc: 'High-resolution dermoscopy skin cancer screening and baseline mapping', prep: 'No makeup or nail polish', turnaround: 'Same-day report', fee: '$215', member: '$161' }
      ],
      prepSteps: [
        { title: 'Complete your longevity intake', text: 'Share family history, sleep habits, exercise, and nutrition goals in MyAvelia before your visit.' },
        { title: 'Morning fasting diagnostics', text: 'Complete blood collection, vitals, and resting ECG smoothly in one single clinic visit.' },
        { title: '60-minute physician review', text: 'Walk through every biomarker and imaging result in plain English or French.' },
        { title: 'Receive your 12-month roadmap', text: 'Leave with concrete targets for nutrition, sleep, exercise, and follow-up testing.' }
      ],
      faqs: [
        { q: 'At what age should I start annual preventive screenings?', a: 'Establishing a healthy baseline in your late 20s or 30s makes it far easier to catch subtle metabolic or cardiovascular trends early.' },
        { q: 'Is the Executive 360 screening included in the Executive Preventive membership?', a: 'Yes. Executive Preventive members receive one full 360 annual assessment each year at zero additional charge.' }
      ]
    },
    {
      slug: 'telemedicine-visits',
      name: 'Telemedicine Visits',
      heroImg: 'assets/images/srv-telemedicine.jpg',
      heroDesc: 'Connect with a licensed Canadian physician over encrypted video 24/7 in English or French for rapid prescriptions, lab requisitions, and follow-ups.',
      categories: ['All virtual care', 'Urgent & Prescriptions', 'Follow-ups', 'Mental Health'],
      rows: [
        { cat: 'Urgent & Prescriptions', name: 'On-demand virtual doctor visit', desc: 'Same-day video consult for infections, rashes, allergies, or minor illness', prep: 'Stable Wi-Fi & camera', turnaround: 'Under 2 hours', fee: '$75', member: 'Included' },
        { cat: 'Urgent & Prescriptions', name: 'Prescription renewal & adjustment', desc: 'Fast medication review sent electronically to your Canadian pharmacy', prep: 'Photo of current bottle', turnaround: 'Same day', fee: '$55', member: 'Included' },
        { cat: 'Follow-ups', name: 'Lab & imaging results review', desc: '20-minute video walkthrough of your recent MyAvelia diagnostics', prep: 'Results posted in portal', turnaround: 'Same day', fee: '$85', member: 'Included' },
        { cat: 'Follow-ups', name: 'Specialist virtual follow-up', desc: 'Ongoing cardiology, neurology, or pediatric check-in from home', prep: 'Home BP or symptom log', turnaround: 'Same day', fee: '$125', member: '$94' },
        { cat: 'Mental Health', name: 'Virtual psychotherapy (EN / FR)', desc: '50-minute confidential video session with a licensed psychologist', prep: 'Quiet private space', turnaround: 'Instant HSA receipt', fee: '$185', member: '$139' }
      ],
      prepSteps: [
        { title: 'Choose a quiet, well-lit room', text: 'Good front lighting helps physicians assess skin concerns, throat exams, or pediatric symptoms clearly.' },
        { title: 'Have your pharmacy ready', text: 'Keep your preferred local Canadian pharmacy name and address handy for instant e-prescribing.' },
        { title: 'Join in one click', text: 'Launch your encrypted video visit directly from MyAvelia on mobile or desktop with no extra software.' },
        { title: 'Seamless in-clinic handoff', text: 'If your virtual doctor recommends an in-person exam or blood draw, we book your nearest clinic immediately.' }
      ],
      faqs: [
        { q: 'Can virtual doctors send prescriptions to any pharmacy in Canada?', a: 'Yes. Prescriptions are transmitted directly to your chosen pharmacy across Ontario, Quebec, British Columbia, Alberta, and other provinces.' },
        { q: 'Are virtual visits unlimited with Avelia memberships?', a: 'Yes. Essential Care, Family Plus, Executive Preventive, and all Corporate plans include unlimited 24/7 virtual doctor visits.' }
      ]
    },
    {
      slug: 'minor-procedures',
      name: 'Minor Procedures',
      heroImg: 'assets/images/srv-procedures.jpg',
      heroDesc: 'Safe, comfortable outpatient treatments performed on-site in sterile modern procedure suites, from skin biopsies and suture care to immunizations.',
      categories: ['All procedures', 'Dermatology & Skin', 'Immunizations & IV', 'Joint & Outpatient'],
      rows: [
        { cat: 'Dermatology & Skin', name: 'Skin lesion or mole biopsy', desc: 'Local anesthetic removal with accredited Canadian pathology report', prep: 'No prep required', turnaround: '5 to 7 days', fee: '$285', member: '$214' },
        { cat: 'Dermatology & Skin', name: 'Cryotherapy (liquid nitrogen)', desc: 'Targeted outpatient treatment for benign skin lesions or warts', prep: 'No prep required', turnaround: 'Same-day care', fee: '$120', member: '$90' },
        { cat: 'Immunizations & IV', name: 'Adult & travel vaccinations', desc: 'Shingrix, HPV, Hepatitis A/B, Tdap, and travel immunization suite', prep: 'Wear short sleeves', turnaround: 'Immediate record', fee: '$65 + vaccine', member: '$45 + vaccine' },
        { cat: 'Joint & Outpatient', name: 'Ultrasound-guided joint injection', desc: 'Precision orthopedic relief for knee, shoulder, or hip inflammation', prep: 'Avoid heavy exercise 24h', turnaround: 'Same-day care', fee: '$320', member: '$240' },
        { cat: 'Joint & Outpatient', name: 'Wound care & suture removal', desc: 'Sterile dressing change, stitch removal, and healing check', prep: 'Keep area dry prior', turnaround: 'Same-day care', fee: '$95', member: '$71' }
      ],
      prepSteps: [
        { title: 'Review medications beforehand', text: 'Inform your physician if you take blood thinners or have any allergies to local anesthetics.' },
        { title: 'Comfortable outpatient suite', text: 'All minor procedures take place in calm, modern clinic suites with minimal discomfort and zero hospital wait.' },
        { title: 'Clear written aftercare', text: 'Receive step-by-step wound care and recovery instructions right inside MyAvelia.' },
        { title: 'Direct nursing follow-up', text: 'Message your clinic nurse with a quick photo if you have any healing questions after returning home.' }
      ],
      faqs: [
        { q: 'Can I drive myself home after a minor outpatient procedure?', a: 'Yes. Because our clinic procedures use gentle local anesthesia rather than general sedation, almost all patients return to normal daily activities right away.' },
        { q: 'How do I receive pathology results after a skin biopsy?', a: 'Results are reviewed by your physician and posted in MyAvelia within 5 to 7 business days along with clear follow-up guidance.' }
      ]
    }
  ];

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('type') || 'laboratory-testing';
  const srv = serviceCatalog.find((s) => s.slug === slug) || serviceCatalog[0];

  document.title = `${srv.name} | Avelia Health Canada`;
  document.getElementById('srvBreadcrumbCurrent').textContent = srv.name;
  document.getElementById('srvHeroTitle').textContent = srv.name;
  document.getElementById('srvHeroDesc').textContent = srv.heroDesc;
  document.getElementById('srvHeroImg').src = srv.heroImg;
  document.getElementById('srvHeroImg').alt = srv.name;
  document.getElementById('srvHeroCta').dataset.prefillSpecialty = srv.name;

  // Service Switcher Strip
  document.getElementById('srvSwitcherNav').innerHTML = serviceCatalog.map((s) => `
    <a href="service.html?type=${s.slug}" class="srv-switch-link" ${s.slug === srv.slug ? 'aria-current="page"' : ''}>
      ${s.name}
    </a>
  `).join('');

  // Filterable Clinical Table
  const catTabs = document.getElementById('srvCategoryTabs');
  const tableBody = document.getElementById('srvTableBody');

  catTabs.innerHTML = srv.categories.map((cat, idx) => `
    <button type="button" role="tab" aria-selected="${idx === 0}" data-cat="${cat}">${cat}</button>
  `).join('');

  function renderTable(selectedCat) {
    const filtered = selectedCat === srv.categories[0]
      ? srv.rows
      : srv.rows.filter((r) => r.cat === selectedCat);

    tableBody.innerHTML = filtered.map((r) => `
      <tr>
        <td class="tbl-name">
          <strong>${r.name}</strong>
          <span>${r.desc}</span>
        </td>
        <td>${r.prep}</td>
        <td class="tabular">${r.turnaround}</td>
        <td class="tbl-price tabular">${r.fee}</td>
        <td class="tbl-member tabular">${r.member}</td>
        <td>
          <button type="button" class="btn-subtle tbl-book-btn" data-open-booking data-prefill-specialty="${r.name}">Book</button>
        </td>
      </tr>
    `).join('');
  }

  catTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    catTabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderTable(btn.dataset.cat);
  });
  renderTable(srv.categories[0]);

  // Preparation Steps
  document.getElementById('srvPrepList').innerHTML = srv.prepSteps.map((st, idx) => `
    <li>
      <span class="prep-idx tabular" aria-hidden="true">${idx + 1}</span>
      <div>
        <strong>${st.title}</strong>
        <p>${st.text}</p>
      </div>
    </li>
  `).join('');

  // Service FAQ
  const faqList = document.getElementById('srvFaqList');
  faqList.innerHTML = srv.faqs.map((item, idx) => `
    <div class="faq-item">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0}" aria-controls="srvFaq${idx}">
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="faq-answer" id="srvFaq${idx}" ${idx === 0 ? '' : 'hidden'}>
        ${item.a}
      </div>
    </div>
  `).join('');

  faqList.addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!expanded));
    const answer = document.getElementById(trigger.getAttribute('aria-controls'));
    answer.hidden = expanded;
    trigger.querySelector('.faq-icon').textContent = expanded ? '+' : '−';
  });

  document.getElementById('srvClosingCta').dataset.prefillSpecialty = srv.name;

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
    const spec = prefill.specialty || srv.name;
    const match = Array.from(bookSpecialty.options).find((o) => o.value === spec);
    if (match) {
      bookSpecialty.value = spec;
    } else {
      bookSpecialty.add(new Option(spec, spec, true, true));
    }
    if (srv.slug === 'telemedicine-visits') {
      bookMode.value = 'Virtual video';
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
