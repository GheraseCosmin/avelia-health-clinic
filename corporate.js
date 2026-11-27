(() => {
  const header = document.querySelector('.site-header');
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Interactive Corporate Plan Calculator
  const tiers = {
    core: { name: 'Team Core', base: 48 },
    plus: { name: 'Corporate Care Plus', base: 95 },
    leadership: { name: 'Leadership Health', base: 260 }
  };

  let activeTierKey = 'plus';
  const slider = document.getElementById('empSlider');
  const empReadout = document.getElementById('empReadout');
  const addonMental = document.getElementById('addonMental');
  const addonOnsite = document.getElementById('addonOnsite');

  const sumTierName = document.getElementById('sumTierName');
  const sumMonthly = document.getElementById('sumMonthly');
  const sumEffective = document.getElementById('sumEffective');
  const sumBaseRate = document.getElementById('sumBaseRate');
  const sumDiscount = document.getElementById('sumDiscount');
  const sumAnnual = document.getElementById('sumAnnual');

  const propTier = document.getElementById('propTier');
  const propCount = document.getElementById('propCount');

  function getVolumeDiscount(count) {
    if (count >= 300) return 0.22;
    if (count >= 150) return 0.15;
    if (count >= 50) return 0.08;
    return 0;
  }

  function formatCad(amount) {
    return `$${Math.round(amount).toLocaleString('en-CA')}`;
  }

  function updateCalculator() {
    const count = Number(slider.value);
    const tier = tiers[activeTierKey];
    const addOnPerEmp = (addonMental.checked ? 14 : 0) + (addonOnsite.checked ? 9 : 0);
    const rawPerEmp = tier.base + addOnPerEmp;
    const discountRate = getVolumeDiscount(count);
    const effectivePerEmp = rawPerEmp * (1 - discountRate);
    const monthlyTotal = effectivePerEmp * count;
    const annualTotal = monthlyTotal * 12;

    empReadout.textContent = `${count} employees`;
    sumTierName.textContent = `${tier.name} · ${count} employees`;
    sumMonthly.innerHTML = `${formatCad(monthlyTotal)} <span>/ month CAD</span>`;
    sumEffective.textContent = `Effective rate: $${effectivePerEmp.toFixed(2)} / employee / month`;
    sumBaseRate.textContent = `$${rawPerEmp} / emp`;
    sumDiscount.textContent = discountRate > 0 ? `${Math.round(discountRate * 100)}% volume discount` : 'Standard rate (< 50 emp)';
    sumAnnual.textContent = `${formatCad(annualTotal)} / year CAD`;

    // Sync directly to proposal form
    propTier.value = tier.name;
    propCount.value = String(count);
    syncAllCustomSelects();
  }

  document.querySelectorAll('[data-corp-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-corp-tier]').forEach((b) => {
        b.setAttribute('aria-selected', String(b === btn));
      });
      activeTierKey = btn.dataset.corpTier;
      updateCalculator();
    });
  });

  slider.addEventListener('input', updateCalculator);
  addonMental.addEventListener('change', updateCalculator);
  addonOnsite.addEventListener('change', updateCalculator);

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

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) closeAllCustomSelects();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllCustomSelects();
  });

  // Initial calculation
  updateCalculator();

  // Corporate Proposal Form Submission
  const proposalForm = document.getElementById('proposalForm');
  const proposalConfirm = document.getElementById('proposalConfirm');
  const proposalConfirmText = document.getElementById('proposalConfirmText');

  proposalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const company = document.getElementById('propCompany').value.trim() || 'your organization';
    const province = document.getElementById('propProvince').value;
    proposalConfirmText.textContent = `Thank you! Our Canadian Corporate Benefits team has prepared a ${propTier.value} estimate for ${company} (${propCount.value} employees, ${province}) and will reach out within one business day.`;
    proposalForm.hidden = true;
    proposalConfirm.hidden = false;
  });
})();
