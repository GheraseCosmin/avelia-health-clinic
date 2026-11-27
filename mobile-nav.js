(() => {
  const headerActions = document.querySelector('.header-actions');
  const mainNav = document.querySelector('.main-nav');
  if (!headerActions || !mainNav) return;

  // Inject accessible hamburger toggle button (visible <= 1080px via CSS)
  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'mobile-menu-btn';
  toggleBtn.setAttribute('aria-label', 'Open navigation menu');
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.setAttribute('aria-controls', 'mobileDrawer');
  toggleBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7"></line>
      <line x1="4" y1="12" x2="20" y2="12"></line>
      <line x1="4" y1="17" x2="20" y2="17"></line>
    </svg>
  `;
  headerActions.appendChild(toggleBtn);

  // Build slide-over mobile drawer from existing nav links
  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-drawer-backdrop';
  backdrop.id = 'mobileDrawer';
  backdrop.hidden = true;

  const navLinks = Array.from(mainNav.querySelectorAll('a')).map((a) => ({
    href: a.getAttribute('href'),
    label: a.textContent.trim()
  }));

  const hasCorporate = navLinks.some((l) => l.href && l.href.includes('corporate.html'));
  if (!hasCorporate) {
    navLinks.push({ href: 'corporate.html', label: 'For Employers' });
  }

  const hasBookingModal = Boolean(document.getElementById('bookingModal'));

  backdrop.innerHTML = `
    <div class="mobile-drawer-panel" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div class="mobile-drawer-head">
        <a href="index.html" class="brand-link" aria-label="Avelia Health">
          <img src="assets/logo/avelia-logo-primary.svg" alt="Avelia Health">
        </a>
        <button type="button" class="mobile-drawer-close" aria-label="Close navigation menu">Close</button>
      </div>

      <nav class="mobile-drawer-nav" aria-label="Mobile links">
        ${navLinks.map((l) => `<a href="${l.href}">${l.label}</a>`).join('')}
      </nav>

      <div class="mobile-drawer-foot">
        ${hasBookingModal
          ? '<button type="button" class="btn-primary mobile-drawer-cta" data-open-booking>Book appointment</button>'
          : '<a href="index.html#finderForm" class="btn-primary mobile-drawer-cta">Book appointment</a>'}
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);

  const closeBtn = backdrop.querySelector('.mobile-drawer-close');

  function openDrawer() {
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add('is-open'));
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    backdrop.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!backdrop.classList.contains('is-open')) backdrop.hidden = true;
    }, 220);
  }

  toggleBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDrawer();
    if (e.target.closest('.mobile-drawer-nav a') || e.target.closest('.mobile-drawer-cta')) {
      closeDrawer();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) closeDrawer();
  });
})();
