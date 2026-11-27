(() => {
  const header = document.querySelector('.site-header');
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const departmentCatalog = [
    {
      slug: 'family-medicine',
      name: 'Family Medicine',
      heroImg: 'assets/images/dept-family-medicine.jpg',
      heroSubtitle: 'Unhurried 30-minute primary care consultations, annual preventive check-ups, and same-week access across all 8 Canadian clinics.',
      overviewTitle: 'Your long-term partner in preventive care',
      overviewCopy: [
        'Our board-certified Canadian family physicians focus on proactive prevention rather than rushed symptom management. Every new patient begins with a comprehensive baseline review covering blood biomarkers, family history, medications, and lifestyle goals.',
        'Whether you need a same-week consultation, prescription renewal, or coordinated specialist referral, your family doctor remains connected to your full MyAvelia record across Toronto, Montreal, Ottawa, Vancouver, and Calgary.'
      ],
      highlights: [
        'Next-day in-clinic and virtual availability',
        '30-minute standard consultation length',
        'On-site blood collection and immunizations',
        'Direct specialist referral coordination'
      ],
      specialist: {
        name: 'Dr. Amara Osei',
        role: 'Lead Family Physician · Toronto Clinic (EN)',
        bio: '12 years in Canadian preventive and family medicine with a focus on metabolic health, women\'s care, and chronic disease prevention.',
        img: 'assets/images/doctor-family.jpg',
        city: 'Toronto'
      },
      services: [
        { name: 'Comprehensive new patient assessment', detail: '45-minute full medical history, physical exam, and preventive plan', duration: '45 min', price: '$195 CAD' },
        { name: 'Standard family consultation', detail: 'In-clinic or virtual video visit with prescription and follow-up notes', duration: '30 min', price: '$135 CAD' },
        { name: 'Annual preventive check-up', detail: 'Complete physical, cardiovascular risk review, and lab panel order', duration: '45 min', price: '$220 CAD' },
        { name: 'Travel medicine & immunizations', detail: 'Destination-specific vaccine guidance and on-site administration', duration: '25 min', price: '$95 CAD' }
      ],
      steps: [
        { title: '1. Complete your digital intake', text: 'Share your health history and current medications securely in MyAvelia before arriving.' },
        { title: '2. Meet your family physician', text: 'Enjoy a calm, on-time consultation with on-site blood collection if needed.' },
        { title: '3. Follow your care roadmap', text: 'Receive annotated lab results in 24 hours and message your care team anytime.' }
      ],
      faqs: [
        { q: 'Do I need a membership to book a Family Medicine appointment?', a: 'No. You can book individual consultations pay-per-visit, or save up to 25% with an Essential Care or Family Plus membership.' },
        { q: 'Can my family doctor refer me to public or private specialists?', a: 'Yes. All Avelia physicians are licensed in Canada and can issue referrals to both provincial public specialists and Avelia in-house specialists.' }
      ]
    },
    {
      slug: 'cardiology',
      name: 'Cardiology',
      heroImg: 'assets/images/dept-cardiology.jpg',
      heroSubtitle: 'Preventive and interventional heart diagnostics including ECG, echocardiography, lipid risk mapping, and 48-hour specialist reporting.',
      overviewTitle: 'Detect cardiovascular risk years before symptoms appear',
      overviewCopy: [
        'Heart disease remains one of the most preventable conditions when evaluated early. Our cardiology team combines advanced lipid biomarkers (ApoB, Lipoprotein(a)) with non-invasive cardiac imaging to map your vascular health clearly.',
        'All diagnostic findings are reviewed directly by a board-certified Canadian cardiologist and delivered inside MyAvelia with clear, actionable next steps.'
      ],
      highlights: [
        'Resting 12-lead ECG and Holter monitoring',
        'On-site transthoracic echocardiography',
        'Advanced ApoB & Lipoprotein(a) lipid screening',
        '48-hour cardiologist report turnaround'
      ],
      specialist: {
        name: 'Dr. Marc-Antoine Tremblay',
        role: 'Interventional Cardiologist · Montreal Clinic (EN / FR)',
        bio: 'Fellow of the Royal College of Physicians of Canada specializing in preventive cardiology, hypertension, and non-invasive diagnostics.',
        img: 'assets/images/doctor-cardiologist.jpg',
        city: 'Montreal'
      },
      services: [
        { name: 'Cardiology specialist consultation', detail: 'Full cardiovascular risk assessment with personalized prevention strategy', duration: '40 min', price: '$260 CAD' },
        { name: 'Resting 12-lead ECG', detail: 'Immediate heart rhythm evaluation with cardiologist interpretation', duration: '15 min', price: '$85 CAD' },
        { name: 'Echocardiogram (cardiac ultrasound)', detail: 'Detailed non-invasive heart valve and chamber imaging', duration: '45 min', price: '$340 CAD' },
        { name: '24-hour Holter rhythm monitor', detail: 'Compact wearable patch for detecting arrhythmias during daily life', duration: '24 hrs', price: '$210 CAD' }
      ],
      steps: [
        { title: '1. Baseline labs & ECG', text: 'Complete your fasting lipid profile and resting ECG in a single clinic visit.' },
        { title: '2. Cardiologist consultation', text: 'Review your imaging, blood pressure trends, and family risk profile with Dr. Tremblay.' },
        { title: '3. Longitudinal tracking', text: 'Monitor blood pressure and biomarker improvements inside MyAvelia.' }
      ],
      faqs: [
        { q: 'Do I need a referral to see an Avelia cardiologist?', a: 'For preventive cardiac assessments and ECG screening, you can book directly online without waiting months for a referral.' },
        { q: 'How fast are ECG and echocardiogram results ready?', a: 'Resting ECG results are reviewed the same day, and full echocardiogram reports are posted in MyAvelia within 48 hours.' }
      ]
    },
    {
      slug: 'pediatrics',
      name: 'Pediatrics',
      heroImg: 'assets/images/dept-pediatrics.jpg',
      heroSubtitle: 'Gentle, unhurried pediatric care from newborn milestones to adolescence, with same-week visits and direct parent support.',
      overviewTitle: 'Calm, attentive care built for growing families',
      overviewCopy: [
        'Parents deserve reassurance without waiting hours in a crowded walk-in clinic. Our pediatric clinics are designed to feel warm and welcoming for infants, children, and teenagers.',
        'From developmental milestone checks and childhood vaccinations to rapid sick visits, your pediatrician stays connected with your family through MyAvelia.'
      ],
      highlights: [
        'Same-week well-child and sick visits',
        'Newborn, infant, and adolescent growth tracking',
        'Routine Canadian vaccination schedule',
        'Direct parent follow-up messaging in MyAvelia'
      ],
      specialist: {
        name: 'Dr. Claire Beaumont',
        role: 'Lead Pediatrician · Ottawa Clinic (EN / FR)',
        bio: 'Bilingual pediatric specialist focused on early childhood development, respiratory care, nutrition, and family-centered medicine.',
        img: 'assets/images/doctor-pediatrician.jpg',
        city: 'Ottawa'
      },
      services: [
        { name: 'Well-child & milestone visit', detail: 'Growth tracking, developmental screening, and parent Q&A', duration: '35 min', price: '$165 CAD' },
        { name: 'Rapid sick-child consultation', detail: 'Same-day or next-day evaluation for fevers, earaches, or rashes', duration: '25 min', price: '$130 CAD' },
        { name: 'Newborn first-month care package', detail: 'Feeding guidance, weight checks, and direct pediatric check-ins', duration: '45 min', price: '$210 CAD' },
        { name: 'School & sports physical exam', detail: 'Complete physical clearance and official documentation', duration: '30 min', price: '$125 CAD' }
      ],
      steps: [
        { title: '1. Book a stress-free slot', text: 'Choose a morning or after-school clinic time with zero crowded waiting rooms.' },
        { title: '2. Child-friendly consultation', text: 'Gentle examination with plenty of time to answer every parent question.' },
        { title: '3. Connected family record', text: 'Access immunization records, growth charts, and prescriptions in MyAvelia.' }
      ],
      faqs: [
        { q: 'Are children included in the Family Plus membership?', a: 'Yes. Family Plus covers up to 2 adults and 2 children with priority pediatric scheduling and 24/7 virtual doctor access.' },
        { q: 'Can we book bilingual English or French pediatric visits?', a: 'Yes. Bilingual pediatric care is available in Ottawa, Montreal, and nationwide via virtual video visits.' }
      ]
    },
    {
      slug: 'neurology-sleep',
      name: 'Neurology & Sleep',
      heroImg: 'assets/images/dept-neurology-sleep.jpg',
      heroSubtitle: 'Evidence-based care for migraines, restorative sleep disorders, memory health, and neurological prevention across Canada.',
      overviewTitle: 'Protecting cognitive clarity and restorative sleep',
      overviewCopy: [
        'Persistent headaches, fragmented sleep, and brain fog quietly erode daily performance and long-term brain health. Our neurology and sleep specialists use modern diagnostics to pinpoint root causes quickly.',
        'From compact home sleep apnea studies to individualized migraine protocols, we deliver clear neurological care in 3 to 5 days rather than months.'
      ],
      highlights: [
        'Migraine and chronic headache prevention',
        'Home sleep study kits with 72h scoring',
        'Memory and cognitive longevity screening',
        'Peripheral nerve and balance assessments'
      ],
      specialist: {
        name: 'Dr. David Kowalski',
        role: 'Neurologist & Sleep Specialist · Calgary Clinic (EN)',
        bio: 'Board-certified neurologist with 18 years of clinical experience in headache medicine, sleep architecture, and cognitive health.',
        img: 'assets/images/doctor-neurologist.jpg',
        city: 'Calgary'
      },
      services: [
        { name: 'Neurology specialist consultation', detail: 'Comprehensive neurological exam and diagnostic plan', duration: '45 min', price: '$275 CAD' },
        { name: 'Migraine & headache care plan', detail: 'Trigger mapping, preventive therapy, and acute relief protocol', duration: '40 min', price: '$230 CAD' },
        { name: 'Home sleep apnea diagnostic study', detail: 'Overnight clinical sensor kit with specialist interpretation', duration: '1 night', price: '$290 CAD' },
        { name: 'Cognitive longevity assessment', detail: 'Baseline memory, focus, and vascular brain-health evaluation', duration: '50 min', price: '$310 CAD' }
      ],
      steps: [
        { title: '1. Symptom & sleep profile', text: 'Complete a concise headache or sleep quality questionnaire online.' },
        { title: '2. Targeted neurological review', text: 'Meet your neurologist in-clinic or virtually to plan diagnostics.' },
        { title: '3. Actionable recovery plan', text: 'Track sleep metrics, migraine frequency, and medication response in MyAvelia.' }
      ],
      faqs: [
        { q: 'How does the home sleep study work?', a: 'You pick up (or receive by courier) a lightweight clinical sensor worn overnight in your own bed, and Dr. Kowalski reviews the results within 72 hours.' },
        { q: 'Are follow-up neurology visits available virtually?', a: 'Yes. Once your initial exam is complete, follow-ups and prescription adjustments can be handled over secure video.' }
      ]
    },
    {
      slug: 'orthopedics-sports',
      name: 'Orthopedics & Sports',
      heroImg: 'assets/images/dept-orthopedics.jpg',
      heroSubtitle: 'Rapid musculoskeletal diagnostics, sports injury care, ultrasound-guided treatments, and coordinated recovery plans.',
      overviewTitle: 'Move without pain and return to activity faster',
      overviewCopy: [
        'Whether you are recovering from a ski injury, managing knee osteoarthritis, or dealing with chronic shoulder stiffness, waiting months for imaging delays healing.',
        'Our orthopedic and sports medicine specialists provide rapid joint evaluation, point-of-care musculoskeletal ultrasound, and direct physiotherapy coordination.'
      ],
      highlights: [
        'Same-week joint and sports injury visits',
        'Rapid MRI, X-ray, and ultrasound coordination',
        'Non-surgical joint preservation therapies',
        'Return-to-sport rehabilitation roadmaps'
      ],
      specialist: {
        name: 'Dr. Liam Chen',
        role: 'Orthopedic & Sports Medicine · Vancouver Clinic (EN)',
        bio: 'Sports medicine specialist helping active Canadians recover from knee, shoulder, and spine injuries through evidence-based care.',
        img: 'assets/images/doctor-orthopedic.jpg',
        city: 'Vancouver'
      },
      services: [
        { name: 'Orthopedic & sports assessment', detail: 'Comprehensive joint, tendon, or spine evaluation with imaging review', duration: '40 min', price: '$240 CAD' },
        { name: 'Musculoskeletal ultrasound', detail: 'High-resolution dynamic imaging of tendons, ligaments, and joints', duration: '30 min', price: '$195 CAD' },
        { name: 'Ultrasound-guided joint therapy', detail: 'Precision targeted relief for knee, shoulder, or hip inflammation', duration: '30 min', price: '$320 CAD' },
        { name: 'Post-injury return-to-sport plan', detail: 'Structured milestones coordinated with your physiotherapist', duration: '30 min', price: '$160 CAD' }
      ],
      steps: [
        { title: '1. Rapid injury evaluation', text: 'Get assessed within days instead of waiting months for a specialist.' },
        { title: '2. Clear diagnostic imaging', text: 'Complete ultrasound or rapid MRI scheduling to confirm the exact injury.' },
        { title: '3. Guided recovery milestones', text: 'Follow your tailored rehab plan and check-ins through MyAvelia.' }
      ],
      faqs: [
        { q: 'Can you review MRI or X-ray scans I already had done?', a: 'Yes. Simply upload your prior imaging report to MyAvelia before your consultation so Dr. Chen can review it ahead of time.' },
        { q: 'Do you treat non-athletes with everyday joint or back pain?', a: 'Absolutely. We care for adults of all ages experiencing arthritis, tendonitis, postural pain, or mobility limitations.' }
      ]
    },
    {
      slug: 'mental-health',
      name: 'Mental Health',
      heroImg: 'assets/images/dept-mental-health.jpg',
      heroSubtitle: 'Confidential, evidence-based psychotherapy and burnout recovery with licensed Canadian psychologists in English and French.',
      overviewTitle: 'Compassionate support for emotional resilience',
      overviewCopy: [
        'Mental wellbeing is inseparable from physical health. Our licensed psychologists and psychiatric consultants offer a calm, confidential space to work through anxiety, burnout, life transitions, and sleep disruption.',
        'Sessions are available within 48 hours both in-clinic and over encrypted Canadian video, with itemized receipts ready for private extended health insurance reimbursement.'
      ],
      highlights: [
        '48-hour first session availability',
        'CBT, ACT, and evidence-based psychotherapy',
        'Bilingual English and French practitioners',
        'Insurance & HSA itemized receipts included'
      ],
      specialist: {
        name: 'Dr. Hannah Lindqvist',
        role: 'Clinical Psychologist · Vancouver Clinic (EN)',
        bio: 'Registered psychologist specializing in stress resilience, executive burnout, anxiety disorders, and behavioural sleep therapy.',
        img: 'assets/images/doctor-psychologist.jpg',
        city: 'Vancouver'
      },
      services: [
        { name: 'Individual psychotherapy session', detail: '50-minute confidential session in-clinic or via secure video', duration: '50 min', price: '$185 CAD' },
        { name: 'Stress & burnout recovery intake', detail: 'Structured assessment and 6-week resilience plan', duration: '60 min', price: '$220 CAD' },
        { name: 'Couples or family counseling', detail: 'Guided communication and relational wellbeing session', duration: '60 min', price: '$235 CAD' },
        { name: 'CBT-I sleep therapy session', detail: 'Evidence-based cognitive behavioural therapy for chronic insomnia', duration: '50 min', price: '$190 CAD' }
      ],
      steps: [
        { title: '1. Choose in-clinic or virtual', text: 'Select the setting and language (EN or FR) where you feel most comfortable.' },
        { title: '2. First confidential conversation', text: 'Clarify your goals and build a practical, evidence-based care rhythm.' },
        { title: '3. Automated insurance receipts', text: 'Download itemized receipts immediately in MyAvelia for benefits claims.' }
      ],
      faqs: [
        { q: 'Are psychology sessions covered by Canadian employer insurance?', a: 'Most Canadian extended health plans and Health Spending Accounts reimburse registered psychologist sessions. We provide official receipts with registration numbers.' },
        { q: 'Is everything I share kept strictly confidential?', a: 'Yes. Mental health notes follow strict Canadian privacy standards (PHIPA, PIPEDA, Law 25) and are never shared with employers.' }
      ]
    },
    {
      slug: 'internal-medicine',
      name: 'Internal Medicine',
      heroImg: 'assets/images/dept-internal-medicine.jpg',
      heroSubtitle: 'Comprehensive management of complex and chronic adult conditions including thyroid, metabolic, autoimmune, and blood pressure care.',
      overviewTitle: 'Connecting the dots for complex adult health',
      overviewCopy: [
        'When symptoms span multiple systems such as fatigue, hormone shifts, blood sugar fluctuations, or resistant hypertension, an internal medicine specialist brings clarity.',
        'We take the time to synthesize lab work, medication interactions, and diagnostic imaging into one coherent, long-term clinical plan.'
      ],
      highlights: [
        'Thyroid, metabolic, and diabetes optimization',
        'Complex fatigue and multi-symptom workups',
        'Medication reconciliation and prevention',
        'Coordinated lab panels in 24 hours'
      ],
      specialist: {
        name: 'Dr. Amara Osei',
        role: 'Internal & Preventive Medicine · Toronto Clinic (EN)',
        bio: 'Dedicated to thorough diagnostic workups, insulin sensitivity optimization, and holistic long-term adult care.',
        img: 'assets/images/doctor-family.jpg',
        city: 'Toronto'
      },
      services: [
        { name: 'Comprehensive internal medicine consult', detail: 'Deep multi-system review and diagnostic roadmap', duration: '50 min', price: '$265 CAD' },
        { name: 'Metabolic & thyroid optimization panel', detail: 'Full hormone, HbA1c, insulin, and thyroid review', duration: '35 min', price: '$195 CAD' },
        { name: 'Hypertension management review', detail: '24-hour blood pressure strategy and vascular risk check', duration: '30 min', price: '$165 CAD' },
        { name: 'Executive 360 medical synthesis', detail: 'Full-body preventive review combining labs and imaging', duration: '60 min', price: '$390 CAD' }
      ],
      steps: [
        { title: '1. Consolidate prior records', text: 'Upload previous lab results securely to MyAvelia before your visit.' },
        { title: '2. Thorough 50-minute review', text: 'Address interconnected symptoms without feeling rushed.' },
        { title: '3. Cohesive care roadmap', text: 'Leave with clear targets, lab follow-ups, and ongoing physician oversight.' }
      ],
      faqs: [
        { q: 'When should I book Internal Medicine vs. Family Medicine?', a: 'Choose Internal Medicine if you are managing multiple chronic conditions, unexplained systemic symptoms, or complex metabolic/hormone questions.' },
        { q: 'Can lab tests be drawn during the same appointment?', a: 'Yes. Every Avelia clinic has an on-site phlebotomy suite so you do not need a separate trip to an external lab.' }
      ]
    },
    {
      slug: 'preventive-diagnostics',
      name: 'Preventive Diagnostics',
      heroImg: 'assets/images/dept-preventive-diagnostics.jpg',
      heroSubtitle: 'On-site blood panels, longevity biomarkers, ultrasound, and rapid imaging with physician-annotated digital results in 24 hours.',
      overviewTitle: 'Fast, accurate answers without waiting weeks',
      overviewCopy: [
        'Clear diagnostics are the foundation of modern preventive medicine. Instead of navigating crowded external lab clinics, Avelia members complete blood collection and imaging in calm, appointment-only suites.',
        'Every result is reviewed by a Canadian physician and displayed clearly in MyAvelia with trend graphs and plain-language explanations.'
      ],
      highlights: [
        '15-minute appointment-only blood draws',
        '24-hour annotated digital lab results',
        'Longevity, hormone, and vitamin D panels',
        'On-site ultrasound & rapid MRI booking'
      ],
      specialist: {
        name: 'Dr. Marc-Antoine Tremblay',
        role: 'Director of Preventive Diagnostics · Montreal Clinic (EN / FR)',
        bio: 'Oversees Avelia\'s national biomarker screening protocols and rapid diagnostic reporting standards.',
        img: 'assets/images/doctor-cardiologist.jpg',
        city: 'Montreal'
      },
      services: [
        { name: 'Essential preventive blood panel', detail: 'CBC, metabolic, liver, kidney, iron, B12, and vitamin D', duration: '15 min', price: '$145 CAD' },
        { name: 'Advanced longevity & heart panel', detail: 'Includes ApoB, Lp(a), hs-CRP, fasting insulin, and thyroid', duration: '20 min', price: '$285 CAD' },
        { name: 'Abdominal or pelvic ultrasound', detail: 'High-resolution diagnostic ultrasound with radiologist report', duration: '30 min', price: '$260 CAD' },
        { name: 'Comprehensive hormone profile', detail: 'Targeted endocrine panel with physician interpretation', duration: '20 min', price: '$210 CAD' }
      ],
      steps: [
        { title: '1. Book your morning slot', text: 'Reserve a 15-minute fasting window at your nearest Avelia clinic.' },
        { title: '2. Calm on-site collection', text: 'Gentle phlebotomy or imaging with zero waiting-room delays.' },
        { title: '3. Physician-annotated results', text: 'Read clear explanations and trend charts in MyAvelia within 24 hours.' }
      ],
      faqs: [
        { q: 'Do I need to fast before my preventive blood panel?', a: 'For lipid, glucose, and fasting insulin markers, we recommend an 8 to 10 hour overnight fast with plain water allowed.' },
        { q: 'Will someone explain my results if a marker is out of range?', a: 'Yes. Every lab panel is reviewed by an Avelia physician who adds plain-language notes and flags any values needing follow-up.' }
      ]
    }
  ];

  // Resolve requested department from URL ?dept=<slug>
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get('dept') || 'family-medicine';
  const current = departmentCatalog.find((d) => d.slug === requestedSlug) || departmentCatalog[0];

  // Update document title & breadcrumb
  document.title = `${current.name} | Avelia Health Canada`;
  document.getElementById('deptBreadcrumbCurrent').textContent = current.name;

  // Populate Hero
  const heroImg = document.getElementById('deptHeroImg');
  heroImg.src = current.heroImg;
  heroImg.alt = `${current.name} at Avelia Health`;
  document.getElementById('deptHeroTitle').textContent = current.name;
  document.getElementById('deptHeroSubtitle').textContent = current.heroSubtitle;
  document.getElementById('deptHeroCta').dataset.prefillSpecialty = current.name;

  // Populate Department Switcher Strip
  const switcherNav = document.getElementById('deptSwitcherNav');
  switcherNav.innerHTML = departmentCatalog.map((d) => `
    <a href="department.html?dept=${d.slug}" class="dept-switch-link" ${d.slug === current.slug ? 'aria-current="page"' : ''}>
      ${d.name}
    </a>
  `).join('');

  // Populate Clinical Overview & Lead Specialist
  document.getElementById('deptOverviewTitle').textContent = current.overviewTitle;
  document.getElementById('deptOverviewCopy').innerHTML = current.overviewCopy.map((p) => `<p>${p}</p>`).join('');
  document.getElementById('deptHighlights').innerHTML = current.highlights.map((h) => `<li>${h}</li>`).join('');

  const sp = current.specialist;
  const docSlugMap = {
    'Dr. Marc-Antoine Tremblay': 'marc-antoine-tremblay',
    'Dr. Amara Osei': 'amara-osei',
    'Dr. Liam Chen': 'liam-chen',
    'Dr. Claire Beaumont': 'claire-beaumont',
    'Dr. David Kowalski': 'david-kowalski',
    'Dr. Hannah Lindqvist': 'hannah-lindqvist'
  };
  const spSlug = docSlugMap[sp.name] || 'marc-antoine-tremblay';
  document.getElementById('leadImg').src = sp.img;
  document.getElementById('leadImg').alt = sp.name;
  document.getElementById('leadName').innerHTML = `<a href="doctor.html?id=${spSlug}">${sp.name}</a>`;
  document.getElementById('leadRole').textContent = sp.role;
  document.getElementById('leadBio').textContent = sp.bio;
  const leadBookBtn = document.getElementById('leadBookBtn');
  leadBookBtn.textContent = `Book with ${sp.name.split(' ')[0]} ${sp.name.split(' ').slice(-1)[0]}`;
  leadBookBtn.dataset.prefillCity = sp.city;
  leadBookBtn.dataset.prefillSpecialty = `${current.name} (${sp.name})`;

  // Populate Transparent CAD Pricing Table
  document.getElementById('deptPricingTable').innerHTML = current.services.map((s) => `
    <div class="pricing-row">
      <div class="pricing-service">
        <strong>${s.name}</strong>
        <span>${s.detail}</span>
      </div>
      <div class="pricing-meta tabular">${s.duration}</div>
      <div class="pricing-cost tabular">${s.price}</div>
      <button type="button" class="btn-subtle" data-open-booking data-prefill-specialty="${s.name}">Book</button>
    </div>
  `).join('');

  // Populate Visit Preparation Steps
  document.getElementById('deptPrepGrid').innerHTML = current.steps.map((st) => `
    <article class="prep-step">
      <h3>${st.title}</h3>
      <p>${st.text}</p>
    </article>
  `).join('');

  // Populate Department FAQs
  const faqList = document.getElementById('deptFaqList');
  faqList.innerHTML = current.faqs.map((item, idx) => `
    <div class="faq-item">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0}" aria-controls="deptFaq${idx}">
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="faq-answer" id="deptFaq${idx}" ${idx === 0 ? '' : 'hidden'}>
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

  // Closing CTA prefill
  document.getElementById('deptClosingCta').dataset.prefillSpecialty = current.name;

  // Interactive Booking Modal (shared logic)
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

  // Custom Rounded Dropdowns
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
    if (prefill.city) bookCity.value = prefill.city;
    const spec = prefill.specialty || current.name;
    const match = Array.from(bookSpecialty.options).find((o) => o.value === spec);
    if (match) {
      bookSpecialty.value = spec;
    } else {
      const opt = new Option(spec, spec, true, true);
      bookSpecialty.add(opt);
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
    const slot = document.getElementById('bookTime').value;
    confirmDetails.textContent = `${patientName}, your ${bookMode.value.toLowerCase()} visit for ${bookSpecialty.value} in ${bookCity.value} is reserved for ${bookDate.value} at ${slot}. A confirmation summary has been sent to your MyAvelia account.`;
    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
  });
})();
