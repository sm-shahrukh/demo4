(() => {
  'use strict';

  const toISO = (value, fallback) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const date = new Date(`${value} 2026`);
    if (Number.isNaN(date.getTime())) return fallback;
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  const airportMenu = document.createElement('div');
  airportMenu.id = 'td-flight-airport-menu';
  airportMenu.className = 'td-flight-airport-menu';
  airportMenu.setAttribute('role', 'listbox');
  airportMenu.hidden = true;
  let activeAirport = null;
  let suppressFocus = false;

  function positionAirportMenu() {
    if (!activeAirport || airportMenu.hidden) return;
    const rect = activeAirport.closest('label').getBoundingClientRect();
    const width = Math.min(Math.max(rect.width, 240), window.innerWidth - 16);
    airportMenu.style.width = `${width}px`;
    airportMenu.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - width - 8))}px`;
    const menuHeight = airportMenu.getBoundingClientRect().height;
    const top = rect.bottom + 6 + menuHeight <= window.innerHeight || rect.top < menuHeight + 14
      ? rect.bottom + 6 : rect.top - menuHeight - 6;
    airportMenu.style.top = `${top}px`;
  }

  function closeAirports() {
    if (activeAirport) {
      activeAirport.setAttribute('aria-expanded', 'false');
      activeAirport.closest('label')?.querySelector('.td-flight-airport-toggle')?.setAttribute('aria-expanded', 'false');
    }
    airportMenu.hidden = true;
    activeAirport = null;
  }

  function showAirports(input, query = '') {
    if (activeAirport && activeAirport !== input) closeAirports();
    activeAirport = input;
    const list = document.getElementById(input.dataset.airportList);
    const values = [...(list?.options || [])].map(option => option.value);
    const normalized = query.trim().toLowerCase();
    const matches = values.filter(value => value.toLowerCase().includes(normalized));
    airportMenu.replaceChildren();
    for (const value of matches) {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'td-flight-airport-option';
      option.setAttribute('role', 'option');
      const match = value.match(/^(.*?)\s*\(([A-Z]{3})\)$/);
      const city = document.createElement('span');
      city.textContent = match ? match[1] : value;
      option.append(city);
      if (match) {
        const code = document.createElement('span');
        code.className = 'td-flight-airport-code';
        code.textContent = match[2];
        option.append(code);
      }
      option.addEventListener('mousedown', event => event.preventDefault());
      option.addEventListener('click', () => {
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        closeAirports();
        suppressFocus = true;
        input.focus();
        suppressFocus = false;
      });
      airportMenu.append(option);
    }
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'td-flight-airport-empty';
      empty.textContent = input.dataset.airportList.includes('visa') ? 'No matching options' : 'No matching airports';
      airportMenu.append(empty);
    }
    airportMenu.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.closest('label').querySelector('.td-flight-airport-toggle').setAttribute('aria-expanded', 'true');
    positionAirportMenu();
  }

  function setupAirport(input) {
    if (input.dataset.airportReady) return;
    const listId = input.getAttribute('list');
    if (!listId) return;
    const label = input.closest('label');
    if (!label) return;
    input.dataset.airportReady = 'true';
    input.dataset.airportList = listId;
    input.removeAttribute('list');
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-controls', airportMenu.id);
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('autocomplete', 'off');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'td-flight-airport-toggle';
    toggle.setAttribute('aria-label', `Show ${input.getAttribute('aria-label') || 'options'}`);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    toggle.addEventListener('mousedown', event => event.preventDefault());
    toggle.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      if (activeAirport === input && !airportMenu.hidden) closeAirports();
      else { suppressFocus = true; input.focus(); suppressFocus = false; showAirports(input); }
    });
    label.append(toggle);
    input.addEventListener('focus', () => { if (!suppressFocus) showAirports(input); });
    input.addEventListener('click', () => { if (airportMenu.hidden || activeAirport !== input) showAirports(input); });
    input.addEventListener('input', () => { if (document.activeElement === input) showAirports(input, input.value); });
    input.addEventListener('keydown', event => {
      if (event.key === 'Escape') { closeAirports(); return; }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (airportMenu.hidden) showAirports(input);
        airportMenu.querySelector('button')?.focus();
      }
    });
  }

  function setupFlightTravelers(select) {
    const label = select.closest('label');
    if (!label) return;
    label.classList.add('td-flight-traveler-wrap');
    select.classList.add('td-flight-traveler-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'td-flight-traveler-trigger';
    trigger.setAttribute('aria-label', 'Choose travelers');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.innerHTML = '<span></span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const summary = trigger.querySelector('span');
    summary.textContent = select.value;
    const drawer = document.createElement('div');
    drawer.className = 'td-flight-traveler-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', 'Choose travelers');
    drawer.hidden = true;
    drawer.innerHTML = '<div class="td-us-pax-row"><span class="td-us-pax-copy"><strong>Travelers</strong><small>Up to 9 travelers</small></span><span class="td-us-stepper"><button type="button" data-change="-1" aria-label="Remove traveler">−</button><span></span><button type="button" data-change="1" aria-label="Add traveler">+</button></span></div><button type="button" class="td-flight-traveler-done">Done</button>';
    const value = drawer.querySelector('.td-us-stepper > span');
    const update = () => {
      const count = select.selectedIndex + 1;
      value.textContent = count;
      summary.textContent = select.value;
      drawer.querySelector('[data-change="-1"]').disabled = count <= 1;
      drawer.querySelector('[data-change="1"]').disabled = count >= 9;
    };
    const close = () => { drawer.hidden = true; trigger.setAttribute('aria-expanded', 'false'); };
    const position = () => {
      if (drawer.hidden) return;
      const rect = label.getBoundingClientRect();
      const width = Math.min(286, window.innerWidth - 32);
      drawer.style.width = `${width}px`;
      drawer.style.left = `${Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8))}px`;
      drawer.style.top = `${rect.bottom + 8}px`;
    };
    trigger.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      closeAirports();
      drawer.hidden = !drawer.hidden;
      trigger.setAttribute('aria-expanded', String(!drawer.hidden));
      position();
    });
    drawer.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const step = event.target.closest('[data-change]');
      if (step) {
        select.selectedIndex = Math.max(0, Math.min(8, select.selectedIndex + Number(step.dataset.change)));
        select.dispatchEvent(new Event('change', { bubbles: true }));
        update();
      }
      if (event.target.closest('.td-flight-traveler-done')) { close(); trigger.focus(); }
    });
    document.addEventListener('click', event => { if (!label.contains(event.target) && !drawer.contains(event.target)) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    label.append(trigger);
    document.body.append(drawer);
    update();
  }

  function setupFieldSurface(control) {
    const wrapper = control.matches('.td-hf-field') ? control : control.closest('.td-hf-field, label');
    if (!wrapper || wrapper.dataset.clickableSearchField) return;
    wrapper.dataset.clickableSearchField = 'true';
    wrapper.classList.add('td-clickable-search-field');
    const hasChevron = control.matches('select') || wrapper.querySelector('.td-flight-airport-toggle, .td-flight-traveler-trigger, .td-hf-rooms-chevron, .td-us-chevron, .td-if-chevron');
    if (!hasChevron) wrapper.classList.add('td-search-field-chevron');

    const open = () => {
      if (control.matches('input[type="date"], input[type="month"]')) {
        control.focus();
        if (typeof control.showPicker === 'function') {
          try { control.showPicker(); } catch (_) { /* The input remains available for keyboard entry. */ }
        }
      } else if (control.tagName === 'SELECT') {
        control.focus();
        if (typeof control.showPicker === 'function') {
          try { control.showPicker(); } catch (_) { control.click(); }
        } else control.click();
      } else if (control.tagName === 'INPUT') {
        control.focus();
        control.click();
      } else {
        control.click();
      }
    };

    wrapper.addEventListener('click', event => {
      if (control === wrapper) return;
      if (event.target.closest('input, select, button, a, [role="dialog"], [role="listbox"]')) return;
      event.preventDefault();
      open();
    });
    if (control.matches('input[type="date"], input[type="month"]')) {
      control.addEventListener('click', () => {
        if (typeof control.showPicker === 'function') {
          try { control.showPicker(); } catch (_) { /* Keep the native input usable. */ }
        }
      });
    }
  }

  function setupFlightFields() {
    for (const prefix of ['', 'm-']) {
      for (const name of ['flight-date', 'flight-return-date']) {
        const input = document.getElementById(prefix + name);
        if (!input) continue;
        const value = toISO(input.value, name === 'flight-date' ? '2026-11-21' : '2026-11-26');
        input.type = 'date';
        input.value = value;
      }
      const input = document.getElementById(prefix + 'flight-travelers');
      if (input && input.tagName === 'INPUT') {
        const select = document.createElement('select');
        for (const attr of input.attributes) {
          if (!['type', 'value', 'oninput'].includes(attr.name)) select.setAttribute(attr.name, attr.value);
        }
        for (let count = 1; count <= 9; count++) {
          select.add(new Option(`${count} traveler${count === 1 ? '' : 's'}`, `${count} traveler${count === 1 ? '' : 's'}`));
        }
        select.addEventListener('change', () => prefix ? window.syncMobileHeroCard?.() : window.syncHeroCard?.());
        input.replaceWith(select);
        setupFlightTravelers(select);
      }
    }
  }

  function setupSegments(root) {
    if (!root) return;
    root.querySelectorAll('input').forEach(input => {
      if (input.matches('[list="city-options"], [list="m-city-options"]')) setupAirport(input);
      if (input.getAttribute('aria-label')?.endsWith(' date')) {
        const value = toISO(input.value, '2026-11-21');
        input.type = 'date';
        input.value = value;
      }
      setupFieldSurface(input);
    });
  }

  function addSuggestions(id, values) {
    const list = document.createElement('datalist');
    list.id = id;
    values.forEach(value => list.append(new Option(value)));
    document.body.append(list);
  }

  function init() {
    document.body.append(airportMenu);
    airportMenu.addEventListener('keydown', event => {
      const options = [...airportMenu.querySelectorAll('button')];
      if (event.key === 'Escape') {
        const input = activeAirport;
        closeAirports();
        if (input) { suppressFocus = true; input.focus(); suppressFocus = false; }
        event.preventDefault();
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const index = options.indexOf(document.activeElement);
        const next = event.key === 'ArrowDown' ? (index + 1) % options.length : (index - 1 + options.length) % options.length;
        if (options.length) options[next].focus();
        event.preventDefault();
      } else if (event.key === 'Tab') closeAirports();
    });
    document.querySelectorAll('#panel-flights input[list="city-options"], #m-panel-flights input[list="m-city-options"]').forEach(setupAirport);
    document.addEventListener('click', event => {
      if (airportMenu.contains(event.target) || (activeAirport && activeAirport.closest('label')?.contains(event.target))) return;
      closeAirports();
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeAirports(); });
    window.addEventListener('resize', positionAirportMenu);
    window.addEventListener('scroll', positionAirportMenu, true);
    setupFlightFields();
    for (const id of ['multicity-segments-list', 'm-multicity-segments-list']) {
      const root = document.getElementById(id);
      setupSegments(root);
      if (root) new MutationObserver(() => setupSegments(root)).observe(root, { childList: true, subtree: true });
    }
    addSuggestions('td-visa-countries', ['Pakistan', 'United Arab Emirates', 'Saudi Arabia', 'United Kingdom', 'Turkey', 'Qatar']);
    addSuggestions('td-visa-types', ['30-day tourist', '60-day tourist', 'Business']);
    for (const id of ['visa-from', 'm-visa-from', 'visa-to', 'm-visa-to']) document.getElementById(id)?.setAttribute('list', 'td-visa-countries');
    for (const id of ['visa-type', 'm-visa-type']) document.getElementById(id)?.setAttribute('list', 'td-visa-types');
    for (const id of ['visa-from', 'm-visa-from', 'visa-to', 'm-visa-to', 'visa-type', 'm-visa-type']) {
      const input = document.getElementById(id);
      if (input) setupAirport(input);
    }
    document.querySelectorAll('#panel-visa input[aria-label="Travel month"], #m-panel-visa input[aria-label="Travel month"]').forEach(input => {
      input.type = 'month';
      input.value = '2026-11';
    });

    document.querySelectorAll([
      '#panel-flights input[role="combobox"]', '#m-panel-flights input[role="combobox"]',
      '#panel-flights input[type="date"]', '#m-panel-flights input[type="date"]',
      '#panel-flights .td-flight-traveler-trigger', '#m-panel-flights .td-flight-traveler-trigger',
      '[data-hf-destination]', '[data-hf-date-trigger]', '[data-hf-rooms-trigger]',
      '[data-us-origin]', '[data-us-date-trigger]', '[data-us-travelers-trigger]',
      '#panel-visa input[role="combobox"]', '#m-panel-visa input[role="combobox"]',
      '#panel-visa input[type="month"]', '#m-panel-visa input[type="month"]',
      '[data-if-travel-type]', '[data-if-date-trigger]', '[data-if-cover-trigger]'
    ].join(',')).forEach(setupFieldSurface);

  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
