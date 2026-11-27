(() => {
  const header = document.querySelector('.site-header');
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const locations = [
    {
      slug: 'toronto',
      city: 'Toronto',
      title: 'Avelia Toronto',
      heroImg: 'assets/images/city-toronto.jpg',
      address: '120 Bloor St W, Suite 400, Yorkville, Toronto, ON M5S 1M8',
      desc: 'Our flagship Ontario preventive healthcare hub featuring sunlit family exam suites, on-site blood labs, cardiac ECG, and diagnostic ultrasound steps from Bay Station.',
      overviewTitle: 'Three modern preventive care hubs across Toronto',
      overviewCopy: [
        'Designed with warm Canadian white oak, acoustic privacy, and abundant natural daylight, Avelia Toronto replaces rushed waiting rooms with calm, appointment-only care.',
        'All three Toronto hubs are linked through MyAvelia so your family physician, specialist, and blood lab results stay synchronized across Yorkville, the Financial District, and Midtown.'
      ],
      facilities: [
        'On-site appointment-only blood lab (15 min)',
        'Digital ultrasound & resting 12-lead ECG',
        'Dedicated family & pediatric quiet lounge',
        'Executive 360 preventive screening suite',
        'Same-week specialist consultations',
        'Wheelchair-accessible elevators & rooms'
      ],
      branches: [
        { name: 'Yorkville Flagship Hub', address: '120 Bloor St W, Suite 400 · Family, Lab & Imaging' },
        { name: 'Financial District Clinic', address: '181 Bay St, Suite 1420 · Executive & Corporate Care' },
        { name: 'Midtown Yonge & Eglinton', address: '2300 Yonge St, Suite 710 · Family & Pediatrics' }
      ],
      phone: '416-555-2835',
      languages: 'English (French virtual available)',
      transit: 'Bay Subway Station (Line 2) — 2 min walk',
      parking: 'Underground heated parking via St. Thomas St entrance ($4 / hr validated).',
      coords: '43.6696° N, 79.3917° W',
      mapBbox: '-79.402,43.663,-79.381,43.676',
      mapMarker: '43.6696,-79.3917',
      doctors: [
        { slug: 'amara-osei', name: 'Dr. Amara Osei', specialty: 'Family Medicine', lang: 'EN', img: 'assets/images/doctor-family.jpg' },
        { slug: 'marc-antoine-tremblay', name: 'Dr. Marc-Antoine Tremblay', specialty: 'Cardiology (Visiting)', lang: 'EN / FR', img: 'assets/images/doctor-cardiologist.jpg' },
        { slug: 'claire-beaumont', name: 'Dr. Claire Beaumont', specialty: 'Pediatrics (Virtual)', lang: 'EN / FR', img: 'assets/images/doctor-pediatrician.jpg' }
      ]
    },
    {
      slug: 'montreal',
      city: 'Montreal',
      title: 'Avelia Montreal',
      heroImg: 'assets/images/city-montreal.jpg',
      address: '1155 Rue Peel, Suite 310, Downtown Montreal, QC H3B 4T6',
      desc: 'Full bilingual English and French private healthcare in downtown Montreal and Westmount, offering cardiology, family medicine, and 24-hour digital diagnostics.',
      overviewTitle: 'Bilingual private medicine in the heart of Montreal',
      overviewCopy: [
        'Avelia Santé Montreal serves individuals, families, and Quebec employers with unhurried consultations in both French and English across our Peel and Westmount clinics.',
        'Equipped with on-site echocardiography, Holter rhythm monitoring, and phlebotomy suites, patients complete consultations and diagnostic testing under one roof.'
      ],
      facilities: [
        '100% bilingual French & English care team',
        'On-site cardiology ECG & echocardiography',
        'Morning fasting blood lab (24h results)',
        'Quebec Law 25 compliant digital portal',
        'Direct corporate wellness coordination',
        'Connected to underground RESO walkway'
      ],
      branches: [
        { name: 'Downtown Peel Flagship', address: '1155 Rue Peel, Suite 310 · Cardiology, Lab & Family' },
        { name: 'Westmount Family Clinic', address: '4150 Rue Sainte-Catherine O · Family & Pediatrics' }
      ],
      phone: '514-555-2835',
      languages: 'French & English (100% bilingual)',
      transit: 'Peel Metro Station (Green Line) — 1 min walk',
      parking: 'Indoor parking at Place Montreal Trust with direct elevator access.',
      coords: '45.5008° N, 73.5712° W',
      mapBbox: '-73.582,45.495,-73.560,45.507',
      mapMarker: '45.5008,-73.5712',
      doctors: [
        { slug: 'marc-antoine-tremblay', name: 'Dr. Marc-Antoine Tremblay', specialty: 'Cardiology', lang: 'FR / EN', img: 'assets/images/doctor-cardiologist.jpg' },
        { slug: 'claire-beaumont', name: 'Dr. Claire Beaumont', specialty: 'Pediatrics (Visiting)', lang: 'FR / EN', img: 'assets/images/doctor-pediatrician.jpg' },
        { slug: 'amara-osei', name: 'Dr. Amara Osei', specialty: 'Preventive Care (Virtual)', lang: 'EN', img: 'assets/images/doctor-family.jpg' }
      ]
    },
    {
      slug: 'ottawa',
      city: 'Ottawa',
      title: 'Avelia Ottawa',
      heroImg: 'assets/images/city-ottawa.jpg',
      address: '240 Sparks St, Suite 220, Central Ottawa, ON K1P 6C9',
      desc: 'Calm bilingual family medicine, pediatrics, and preventive diagnostics located along Sparks Street, steps from Parliament O-Train Station.',
      overviewTitle: 'Family-focused bilingual care in central Ottawa',
      overviewCopy: [
        'Serving Ottawa and Gatineau families, our Sparks Street clinic blends warm architectural interiors with rapid access to pediatricians, family physicians, and on-site blood labs.',
        'Whether booking a well-child milestone check or an annual executive physical, our team keeps every visit punctual and unhurried.'
      ],
      facilities: [
        'Bilingual English & French physicians',
        'Dedicated child-friendly pediatric rooms',
        'On-site immunizations & blood collection',
        'Same-week family & preventive visits',
        'Private psychology & virtual care rooms',
        'Stroller and wheelchair accessible entrance'
      ],
      branches: [
        { name: 'Sparks Street Central Hub', address: '240 Sparks St, Suite 220 · Pediatrics, Family & Lab' }
      ],
      phone: '613-555-2835',
      languages: 'English & French (bilingual)',
      transit: 'Parliament O-Train Station (Line 1) — 3 min walk',
      parking: 'Public underground garage at 240 Sparks St (Queen St ramp).',
      coords: '45.4209° N, 75.7016° W',
      mapBbox: '-75.712,45.415,-75.691,45.427',
      mapMarker: '45.4209,-75.7016',
      doctors: [
        { slug: 'claire-beaumont', name: 'Dr. Claire Beaumont', specialty: 'Pediatrics', lang: 'EN / FR', img: 'assets/images/doctor-pediatrician.jpg' },
        { slug: 'amara-osei', name: 'Dr. Amara Osei', specialty: 'Family Medicine (Virtual)', lang: 'EN', img: 'assets/images/doctor-family.jpg' },
        { slug: 'marc-antoine-tremblay', name: 'Dr. Marc-Antoine Tremblay', specialty: 'Cardiology (Virtual)', lang: 'EN / FR', img: 'assets/images/doctor-cardiologist.jpg' }
      ]
    },
    {
      slug: 'vancouver',
      city: 'Vancouver',
      title: 'Avelia Vancouver',
      heroImg: 'assets/images/city-vancouver.jpg',
      address: '1055 W Georgia St, Suite 600, Coal Harbour, Vancouver, BC V6E 3P3',
      desc: 'West Coast preventive medicine, sports orthopedics, musculoskeletal ultrasound, and clinical psychology overlooking Coal Harbour.',
      overviewTitle: 'Active longevity and preventive care in Coal Harbour',
      overviewCopy: [
        'Built for Vancouver\'s active lifestyle, our Coal Harbour clinic unites sports orthopedics, point-of-care ultrasound, mental health psychology, and comprehensive longevity blood labs.',
        'Natural daylight, quiet private consultation suites, and 24-hour MyAvelia reporting make proactive healthcare effortless.'
      ],
      facilities: [
        'Musculoskeletal ultrasound & sports injury care',
        'Clinical psychology & burnout recovery suites',
        'On-site longevity & metabolic blood lab',
        'Rapid private MRI coordination in BC',
        'Bicycle storage & SkyTrain access',
        'Saturday morning clinic hours'
      ],
      branches: [
        { name: 'Coal Harbour Flagship', address: '1055 W Georgia St, Suite 600 · Sports, Mental Health & Lab' }
      ],
      phone: '604-555-2835',
      languages: 'English',
      transit: 'Burrard SkyTrain Station (Expo Line) — 2 min walk',
      parking: 'Royal Centre underground parkade accessed from Melville St.',
      coords: '49.2856° N, 123.1225° W',
      mapBbox: '-123.133,49.280,-123.112,49.291',
      mapMarker: '49.2856,-123.1225',
      doctors: [
        { slug: 'liam-chen', name: 'Dr. Liam Chen', specialty: 'Orthopedics & Sports', lang: 'EN', img: 'assets/images/doctor-orthopedic.jpg' },
        { slug: 'hannah-lindqvist', name: 'Dr. Hannah Lindqvist', specialty: 'Mental Health', lang: 'EN', img: 'assets/images/doctor-psychologist.jpg' },
        { slug: 'david-kowalski', name: 'Dr. David Kowalski', specialty: 'Neurology & Sleep (Virtual)', lang: 'EN', img: 'assets/images/doctor-neurologist.jpg' }
      ]
    },
    {
      slug: 'calgary',
      city: 'Calgary',
      title: 'Avelia Calgary',
      heroImg: 'assets/images/city-calgary.jpg',
      address: '525 8 Ave SW, Suite 500, Downtown & Beltline, Calgary, AB T2P 1G1',
      desc: 'Primary care, neurology and sleep diagnostics, executive physicals, and on-site laboratory testing in downtown Calgary with Plus 15 skywalk access.',
      overviewTitle: 'Comprehensive preventive & sleep medicine in Calgary',
      overviewCopy: [
        'Conveniently connected to Calgary\'s Plus 15 indoor skywalk network, Avelia Calgary brings neurology, home sleep apnea studies, executive physicals, and family medicine into one serene space.',
        'Patients benefit from punctual appointments, on-site blood draws, and rapid specialist reporting inside MyAvelia.'
      ],
      facilities: [
        'Neurology & home sleep study center',
        'Executive 360 annual health assessments',
        'On-site fasting blood collection & ECG',
        'Direct Plus 15 indoor skywalk connection',
        'Same-week primary & chronic care',
        'Heated underground downtown parking'
      ],
      branches: [
        { name: '8th Avenue SW Central Hub', address: '525 8 Ave SW, Suite 500 · Neurology, Sleep & Executive' }
      ],
      phone: '403-555-2835',
      languages: 'English',
      transit: '4 Street SW CTrain Station — 2 min walk',
      parking: 'Heated underground parking accessed off 5 Street SW.',
      coords: '51.0457° N, 114.0725° W',
      mapBbox: '-114.083,51.040,-114.062,51.051',
      mapMarker: '51.0457,-114.0725',
      doctors: [
        { slug: 'david-kowalski', name: 'Dr. David Kowalski', specialty: 'Neurology & Sleep', lang: 'EN', img: 'assets/images/doctor-neurologist.jpg' },
        { slug: 'liam-chen', name: 'Dr. Liam Chen', specialty: 'Orthopedics (Virtual)', lang: 'EN', img: 'assets/images/doctor-orthopedic.jpg' },
        { slug: 'hannah-lindqvist', name: 'Dr. Hannah Lindqvist', specialty: 'Mental Health (Virtual)', lang: 'EN', img: 'assets/images/doctor-psychologist.jpg' }
      ]
    }
  ];

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('city') || 'toronto';
  const loc = locations.find((l) => l.slug === slug) || locations[0];

  document.title = `${loc.title} | Private Medical Clinic | Avelia Health`;
  document.getElementById('locBreadcrumbCurrent').textContent = loc.title;
  document.getElementById('locHeroImg').src = loc.heroImg;
  document.getElementById('locHeroImg').alt = `${loc.city} skyline`;
  document.getElementById('locHeroTitle').textContent = loc.title;
  document.getElementById('locHeroAddress').textContent = loc.address;
  document.getElementById('locHeroDesc').textContent = loc.desc;
  document.getElementById('locHeroCta').dataset.prefillCity = loc.city;

  // City Switcher Strip
  document.getElementById('locSwitcherNav').innerHTML = locations.map((l) => `
    <a href="location.html?city=${l.slug}" class="loc-switch-link" ${l.slug === loc.slug ? 'aria-current="page"' : ''}>
      ${l.title}
    </a>
  `).join('');

  // Overview, Facilities & Branches
  document.getElementById('locOverviewTitle').textContent = loc.overviewTitle;
  document.getElementById('locOverviewCopy').innerHTML = loc.overviewCopy.map((p) => `<p>${p}</p>`).join('');
  document.getElementById('locFacilities').innerHTML = loc.facilities.map((f) => `<li>${f}</li>`).join('');
  document.getElementById('locBranches').innerHTML = loc.branches.map((b) => `
    <div class="branch-row">
      <div>
        <strong>${b.name}</strong>
        <span>${b.address}</span>
      </div>
      <button type="button" class="btn-subtle" data-open-booking data-prefill-city="${loc.city}">Book here</button>
    </div>
  `).join('');

  // Hours & Contact Card
  document.getElementById('locPhone').textContent = loc.phone;
  document.getElementById('locLang').textContent = loc.languages;
  document.getElementById('locTransitShort').textContent = loc.transit;
  document.getElementById('locCardBook').dataset.prefillCity = loc.city;

  // Clinic Physicians
  document.getElementById('locDoctorsHeading').textContent = `Physicians serving ${loc.city}`;
  document.getElementById('locDoctorsGrid').innerHTML = loc.doctors.map((d) => `
    <a href="doctor.html?id=${d.slug}" class="loc-doc-card">
      <div class="loc-doc-photo">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
      </div>
      <div class="loc-doc-info">
        <strong>${d.name}</strong>
        <p class="loc-doc-spec">${d.specialty}</p>
        <p class="loc-doc-lang">${d.lang}</p>
      </div>
    </a>
  `).join('');

  // Interactive OpenStreetMap Finale
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${loc.mapBbox}&layer=mapnik&marker=${loc.mapMarker}`;
  const mapIframe = document.getElementById('locMapIframe');
  mapIframe.src = mapUrl;
  mapIframe.title = `Map of ${loc.title} at ${loc.address}`;

  document.getElementById('locMapTitle').textContent = `Find ${loc.title}`;
  document.getElementById('locMapAddress').textContent = loc.address;
  document.getElementById('locMapTransit').textContent = loc.transit;
  document.getElementById('locMapParking').textContent = loc.parking;
  document.getElementById('locMapCoords').textContent = loc.coords;
  document.getElementById('locMapBook').dataset.prefillCity = loc.city;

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
    bookCity.value = prefill.city || loc.city;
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
    openBookingModal({ city: trigger.dataset.prefillCity });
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
    confirmDetails.textContent = `${patientName}, your ${bookMode.value.toLowerCase()} appointment at Avelia ${bookCity.value} (${bookSpecialty.value}) is reserved for ${bookDate.value} at ${slot}. Confirmation sent to MyAvelia.`;
    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
  });
})();
