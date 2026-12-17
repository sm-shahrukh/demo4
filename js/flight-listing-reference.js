const FLIGHTS = {
      ek: {
        title: 'Islamabad (ISB) → Dubai (DXB)',
        code: 'EK 613',
        tripLabel: 'One-way · Non-stop',
        basePrice: 84500,
        totalDur: '3h 40m',
        stopsLabel: 'Non-stop',
        bagLabel: '7 kg cabin + 30 kg checked',
        logo: `<svg viewBox="0 0 36 36" class="w-10 h-10 rounded-xl shadow-sm"><rect width="36" height="36" rx="8" fill="#D71921"/><path d="M8 22 C11 13, 18 11, 27 12 C22 15, 21 19, 26 22 C20 22, 16 19, 13 22 Z" fill="#FFFFFF"/><circle cx="26" cy="10" r="2" fill="#F5B700"/></svg>`,
        segments: [
          { seg: 'Outbound Flight · Tue, 24 Nov 2026', airline: 'Emirates · EK 613', aircraft: 'Boeing 777-300ER', depTime: '08:30', depAirport: 'Islamabad International (ISB) · Terminal 1', arrTime: '11:10', arrAirport: 'Dubai International (DXB) · Terminal 3', dur: '3h 40m', cabin: 'Economy', meal: 'Hot Meal & Beverages', bag: '30 kg checked', amenities: ['Wi-Fi', 'USB Power', 'ICE Entertainment'] }
        ]
      },
      rt: {
        title: 'Islamabad (ISB) ⇄ Dubai (DXB)',
        code: 'FZ 338 + QR 632',
        tripLabel: 'Round-trip · 2 Flights',
        basePrice: 147800,
        totalDur: '6h 20m (flying)',
        stopsLabel: 'Non-stop both flights',
        bagLabel: '7 kg cabin + 20 kg checked',
        logo: `<svg viewBox="0 0 36 36" class="w-10 h-10 rounded-xl shadow-sm"><rect width="36" height="36" rx="8" fill="#0073CF"/><path d="M7 24 L26 11 L21 24 Z" fill="#F58220"/><circle cx="13" cy="13" r="3" fill="#FFFFFF"/></svg>`,
        segments: [
          { seg: 'Outbound · Tue, 24 Nov 2026', airline: 'flydubai · FZ 338', aircraft: 'Boeing 737 MAX 8', depTime: '12:00', depAirport: 'Islamabad International (ISB) · Terminal 1', arrTime: '14:40', arrAirport: 'Dubai International (DXB) · Terminal 2', dur: '3h 40m', cabin: 'Economy', meal: 'Light Refreshment', bag: '20 kg checked', amenities: ['USB Power', 'HD Screen'], layover: '7-day stay in Dubai before return flight' },
          { seg: 'Return · Tue, 01 Dec 2026', airline: 'Qatar Airways · QR 632', aircraft: 'Airbus A320neo', depTime: '09:00', depAirport: 'Dubai International (DXB) · Terminal 1', arrTime: '12:40', arrAirport: 'Islamabad International (ISB) · Terminal 1', dur: '2h 40m', cabin: 'Economy', meal: 'Hot Meal', bag: '20 kg checked', amenities: ['Wi-Fi', 'Oryx One'] }
        ]
      },
      mc: {
        title: 'ISB → DXB → DOH → IST (Multi-city)',
        code: 'EK 613 + QR 1009 + TK 781',
        tripLabel: 'Multi-city · 3 Flights',
        basePrice: 218400,
        totalDur: '9h 30m (flying)',
        stopsLabel: '2 Stopovers (DXB, DOH)',
        bagLabel: '7 kg cabin + 30 kg checked',
        logo: `<svg viewBox="0 0 36 36" class="w-10 h-10 rounded-xl shadow-sm"><rect width="36" height="36" rx="8" fill="#0A2147"/><path d="M8 24 L18 10 L28 24" stroke="#F5B700" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        segments: [
          { seg: 'Tue, 24 Nov 2026 · Islamabad → Dubai', airline: 'Emirates · EK 613', aircraft: 'Boeing 777-300ER', depTime: '08:30', depAirport: 'Islamabad International (ISB) · Terminal 1', arrTime: '11:10', arrAirport: 'Dubai International (DXB) · Terminal 3', dur: '3h 40m', cabin: 'Economy', meal: 'Hot Meal', bag: '30 kg', amenities: ['Wi-Fi', 'USB Power'], layover: '3-day Dubai stopover · 24–27 Nov' },
          { seg: 'Fri, 27 Nov 2026 · Dubai → Doha', airline: 'Qatar Airways · QR 1009', aircraft: 'Boeing 787-8', depTime: '15:20', depAirport: 'Dubai International (DXB) · Terminal 1', arrTime: '15:35', arrAirport: 'Hamad International, Doha (DOH) · Main', dur: '1h 15m', cabin: 'Economy', meal: 'Snack & Beverage', bag: '30 kg', amenities: ['USB Power'], layover: '3-day Doha stopover · 27–30 Nov' },
          { seg: 'Mon, 30 Nov 2026 · Doha → Istanbul', airline: 'Turkish Airlines · TK 781', aircraft: 'Airbus A350-900', depTime: '19:10', depAirport: 'Hamad International, Doha (DOH) · Main', arrTime: '23:45', arrAirport: 'Istanbul Airport (IST) · International', dur: '4h 35m', cabin: 'Economy', meal: 'Full Turkish Cuisine', bag: '30 kg', amenities: ['Wi-Fi', 'USB Power', 'Live TV'] }
        ]
      },
      sv: {
        title: 'Islamabad (ISB) → Jeddah (JED)',
        code: 'SV 723',
        tripLabel: 'One-way · Direct',
        basePrice: 112400,
        totalDur: '4h 55m',
        stopsLabel: 'Non-stop Direct',
        bagLabel: '7 kg cabin + 46 kg (2×23 kg)',
        logo: `<svg viewBox="0 0 36 36" class="w-10 h-10 rounded-xl shadow-sm"><rect width="36" height="36" rx="8" fill="#006C35"/><path d="M10 24 L26 12 M18 9 L18 25" stroke="#F5B700" stroke-width="2.2" stroke-linecap="round"/></svg>`,
        segments: [
          { seg: 'Outbound Direct · Tue, 24 Nov 2026', airline: 'Saudia · SV 723', aircraft: 'Boeing 787-9 Dreamliner', depTime: '14:15', depAirport: 'Islamabad International (ISB) · Terminal 1', arrTime: '18:10', arrAirport: 'King Abdulaziz Intl, Jeddah (JED) · Terminal 1', dur: '4h 55m', cabin: 'Economy Guest', meal: 'Hot Meal + Zamzam', bag: '46 kg (2×23 kg)', amenities: ['Wi-Fi', 'Prayer Area', 'USB Power'] }
        ]
      }
    };

    const PACKAGES = [
      { id: 'basic', badge: 'ESSENTIAL', name: 'Economy Basic', delta: -6500, cabin: '7 kg cabin bag', checked: 'No checked bag', seat: 'Assigned at check-in', change: 'Non-changeable', refund: 'Non-refundable', bonus: 'Standard boarding', headerCls: 'bg-ice-mist text-logo-navy' },
      { id: 'saver', badge: 'MOST POPULAR', name: 'Economy Saver', delta: 0, cabin: '7 kg cabin bag', checked: '20 kg checked bag', seat: 'Standard seat fee', change: 'Change with fee', refund: 'Partial credit', bonus: 'Hot meal included', headerCls: 'bg-logo-gold text-logo-navy' },
      { id: 'smart', badge: 'MORE FREEDOM', name: 'Economy Smart', delta: 6500, cabin: '7 kg cabin bag', checked: '30 kg checked bag', seat: 'Free standard seat', change: 'Low change fee', refund: '75% refundable', bonus: 'Priority check-in', headerCls: 'bg-logo-cobalt text-light-on-primary' },
      { id: 'flex', badge: 'FLEXIBLE', name: 'Economy Flex', delta: 12000, cabin: '10 kg cabin bag', checked: '35 kg checked bag', seat: 'Free extra legroom', change: 'Free date changes', refund: '90% refundable', bonus: 'Fast-track security', headerCls: 'bg-logo-navy text-logo-gold' },
      { id: 'biz', badge: 'PRIORITY', name: 'Business Saver', delta: 48000, cabin: '14 kg cabin bag', checked: '45 kg + Lounge', seat: 'Lie-flat / Priority', change: 'Unlimited free', refund: 'Full refund', bonus: 'CIP Lounge access', headerCls: 'bg-gradient-to-r from-logo-navy to-logo-cobalt text-logo-gold' }
    ];

    let activeFlightKey = 'rt';
    let activePkgId = 'saver';

    function formatPKR(n) { return 'PKR ' + n.toLocaleString('en-US'); }

    function toggleFilters() {
      const panel = document.getElementById('filter-panel');
      const btn = document.getElementById('filter-toggle-btn');
      const chev = document.getElementById('filter-chevron');
      const isOpen = panel.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      chev.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
    }

    function updateFilterBadge() {
      const active = document.querySelectorAll('#applied-filters-row .applied-chip:not([hidden])').length;
      const total = document.querySelectorAll('#applied-filters-row .applied-chip').length;
      const badge = document.getElementById('filter-count-badge');
      const reset = document.getElementById('reset-filters-btn');
      if (badge) { badge.textContent = active; badge.hidden = active === 0; }
      if (reset) reset.hidden = active === total;
    }

    function removeAppliedFilter(btn) {
      btn.hidden = true;
      updateFilterBadge();
    }

    function resetAppliedFilters() {
      document.querySelectorAll('#applied-filters-row .applied-chip').forEach(el => { el.hidden = false; });
      updateFilterBadge();
    }

    let currentTripMode = 'all';

    function setTripMode(kind, btn) {
      currentTripMode = kind;
      const std = document.getElementById('inline-standard-search');
      const mc = document.getElementById('inline-multicity-search');
      const ret = document.getElementById('sf-return-wrap');
      if (std && mc) {
        std.hidden = (kind === 'multicity');
        mc.hidden = (kind !== 'multicity');
      }
      if (ret) {
        ret.hidden = (kind === 'oneway');
      }
      filterTrips(kind, btn);
    }

    const CITIES = [
      { code: 'ISB', city: 'Islamabad', airport: 'Islamabad Intl · Pakistan' },
      { code: 'LHE', city: 'Lahore', airport: 'Allama Iqbal Intl · Pakistan' },
      { code: 'KHI', city: 'Karachi', airport: 'Jinnah Intl · Pakistan' },
      { code: 'DXB', city: 'Dubai', airport: 'Dubai Intl · UAE' },
      { code: 'JED', city: 'Jeddah', airport: 'King Abdulaziz Intl · KSA' },
      { code: 'DOH', city: 'Doha', airport: 'Hamad Intl · Qatar' },
      { code: 'IST', city: 'Istanbul', airport: 'Istanbul Airport · Turkey' },
      { code: 'LHR', city: 'London', airport: 'Heathrow · United Kingdom' }
    ];

    function renderCityDropdown(which, query = '') {
      const dd = document.getElementById('dd-' + which);
      if (!dd) return;
      const q = query.trim().toLowerCase();
      const list = CITIES.filter(c => !q || c.city.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.airport.toLowerCase().includes(q));
      dd.innerHTML = (list.length ? list : CITIES).map(c => `
        <button type="button" onclick="selectCity('${which}', '${c.city} (${c.code})')" class="w-full px-3 py-2 text-left hover:bg-ice-mist flex items-center justify-between gap-2 transition-colors">
          <div>
            <strong class="font-title text-body-sm text-logo-navy block leading-tight">${c.city}</strong>
            <span class="text-body-sm text-light-on-surface-variant">${c.airport}</span>
          </div>
          <span class="px-2 py-0.5 rounded-md bg-ice-tint text-logo-cobalt font-mono text-mono-sm font-bold shrink-0">${c.code}</span>
        </button>
      `).join('');
    }

    function closeAllCityDropdowns(exceptId = '') {
      document.querySelectorAll('.city-dd').forEach(el => {
        if (el.id !== 'dd-' + exceptId) el.hidden = true;
      });
    }

    function openCityDropdown(id) {
      closeAllCityDropdowns(id);
      renderCityDropdown(id, '');
      const dd = document.getElementById('dd-' + id);
      if (dd) dd.hidden = false;
    }

    function toggleCityDropdown(id) {
      const dd = document.getElementById('dd-' + id);
      if (!dd) return;
      if (dd.hidden) openCityDropdown(id);
      else dd.hidden = true;
    }

    function filterCityDropdown(id, val) {
      closeAllCityDropdowns(id);
      renderCityDropdown(id, val);
      const dd = document.getElementById('dd-' + id);
      if (dd) dd.hidden = false;
    }

    function selectCity(id, label) {
      const inp = document.getElementById(id);
      const dd = document.getElementById('dd-' + id);
      if (inp) inp.value = label;
      if (dd) dd.hidden = true;
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-city-wrap]')) closeAllCityDropdowns();
    });

    function extractCode(str, fallback) {
      const m = (str || '').match(/\(([A-Z]{3})\)/);
      if (m) return m[1];
      const clean = (str || '').trim().slice(0, 3).toUpperCase();
      return clean || fallback;
    }

    function swapAirports() {
      const fromEl = document.getElementById('sf-from');
      const toEl = document.getElementById('sf-to');
      if (fromEl && toEl) {
        const tmp = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = tmp;
      }
    }

    function runInlineSearch() {
      const eyebrow = document.getElementById('banner-eyebrow');
      const datesEl = document.getElementById('banner-dates');
      if (currentTripMode === 'multicity') {
        const c1f = extractCode(document.getElementById('mc-1-from')?.value, 'ISB');
        const c1t = extractCode(document.getElementById('mc-1-to')?.value, 'DXB');
        const d1 = document.getElementById('mc-1-date')?.value || '24 Nov';
        const c2f = extractCode(document.getElementById('mc-2-from')?.value, 'DXB');
        const c2t = extractCode(document.getElementById('mc-2-to')?.value, 'DOH');
        const d2 = document.getElementById('mc-2-date')?.value || '27 Nov';
        const c3f = extractCode(document.getElementById('mc-3-from')?.value, 'DOH');
        const c3t = extractCode(document.getElementById('mc-3-to')?.value, 'IST');
        const d3 = document.getElementById('mc-3-date')?.value || '30 Nov';

        const routeStr = `${c1f} → ${c1t}` + (c2f !== c1t ? ` / ${c2f}` : '') + ` → ${c2t}` + (c3f !== c2t ? ` / ${c3f}` : '') + ` → ${c3t}`;
        if (eyebrow) eyebrow.textContent = 'MULTI-CITY · ' + routeStr;
        if (datesEl) datesEl.textContent = `${d1.toUpperCase()} · ${d2.toUpperCase()} · ${d3.toUpperCase()}`;

        const mcRoute = document.getElementById('mc-route-title');
        if (mcRoute) mcRoute.textContent = routeStr;
        const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
        setTxt('mc-seg1-dep', '08:30 ' + c1f);
        setTxt('mc-seg1-arr', '11:10 ' + c1t);
        setTxt('mc-seg1-meta', d1 + ' · 3h 40m');
        setTxt('mc-seg2-dep', '15:20 ' + c2f);
        setTxt('mc-seg2-arr', '15:35 ' + c2t);
        setTxt('mc-seg2-meta', d2 + ' · 1h 15m');
        setTxt('mc-seg3-dep', '19:10 ' + c3f);
        setTxt('mc-seg3-arr', '23:45 ' + c3t);
        setTxt('mc-seg3-meta', d3 + ' · 4h 35m');
        FLIGHTS.mc.title = `${routeStr} (Multi-city)`;
      } else {
        const from = (document.getElementById('sf-from')?.value || 'Islamabad (ISB)').toUpperCase();
        const to = (document.getElementById('sf-to')?.value || 'Dubai (DXB)').toUpperCase();
        const dep = (document.getElementById('sf-depart')?.value || '24 Nov').toUpperCase();
        const ret = (document.getElementById('sf-return')?.value || '01 Dec').toUpperCase();
        if (eyebrow) eyebrow.textContent = 'LIVE FARES · ' + from + ' TO ' + to;
        if (datesEl) datesEl.textContent = currentTripMode === 'oneway' ? dep + ' 2026 · ONE-WAY' : dep + ' – ' + ret + ' 2026';
      }
      document.querySelectorAll('.flight-card:not([hidden])').forEach((card, idx) => {
        card.classList.remove('anim-enter');
        void card.offsetWidth;
        card.style.animationDelay = (idx * 60) + 'ms';
        card.classList.add('anim-enter');
      });
    }

    function filterTrips(kind, btn) {
      document.querySelectorAll('.tfilter').forEach(b => b.className = 'tfilter px-3.5 py-1 rounded-full text-logo-navy hover:bg-ice-tint font-label text-label-sm whitespace-nowrap text-center transition-colors');
      if (btn) btn.className = 'tfilter px-3.5 py-1 rounded-full bg-logo-navy text-light-on-primary font-label text-label-sm whitespace-nowrap text-center transition-colors';
      let visible = 0;
      document.querySelectorAll('.flight-card').forEach(c => {
        const show = (kind === 'all' || c.dataset.trip === kind);
        c.hidden = !show;
        if (show) visible++;
      });
      document.getElementById('results-count').textContent = visible + (visible === 1 ? ' itinerary' : ' itineraries');
    }

    function sortFlights(mode, btn) {
      document.querySelectorAll('.sbtn').forEach(b => b.className = 'sbtn px-3 py-1 rounded-full text-logo-navy hover:bg-ice-tint font-label text-label-sm transition-colors');
      btn.className = 'sbtn px-3 py-1 rounded-full bg-logo-navy text-light-on-primary font-label text-label-sm transition-colors';
      const list = document.getElementById('flight-cards-list');
      const cards = Array.from(list.children);
      cards.sort((a, b) => {
        if (mode === 'cheapest') return Number(a.dataset.price) - Number(b.dataset.price);
        if (mode === 'fastest') return Number(a.dataset.duration) - Number(b.dataset.duration);
        return Number(a.dataset.rank) - Number(b.dataset.rank);
      });
      cards.forEach(c => list.appendChild(c));
    }

    function openDrawer(key) {
      activeFlightKey = key;
      activePkgId = 'saver';
      renderDrawer();
      document.getElementById('drawer-backdrop').classList.remove('opacity-0', 'pointer-events-none');
      document.getElementById('drawer-panel').classList.remove('translate-x-full');
      document.body.classList.add('overflow-hidden');
    }

    function closeDrawer() {
      document.getElementById('drawer-backdrop').classList.add('opacity-0', 'pointer-events-none');
      document.getElementById('drawer-panel').classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    }

    function switchDrawerTab(tab, btn) {
      ['itinerary', 'summary', 'packages'].forEach(t => {
        document.getElementById('dpanel-' + t).hidden = (t !== tab);
      });
      document.querySelectorAll('.dtab').forEach(b => {
        const isCurrent = b === btn;
        b.className = isCurrent
          ? 'dtab px-4 py-2 rounded-full bg-logo-navy text-light-on-primary shadow-sm inline-flex items-center gap-2 font-label text-label-md transition-colors'
          : 'dtab px-4 py-2 rounded-full bg-light-surface-container-lowest text-logo-navy border border-light-outline-variant hover:border-logo-cobalt inline-flex items-center gap-2 font-label text-label-md transition-colors';
        const icon = b.querySelector('.material-symbols-outlined');
        if (icon) icon.className = isCurrent ? 'material-symbols-outlined text-title-sm text-logo-gold' : 'material-symbols-outlined text-title-sm text-logo-cobalt';
      });
    }

    function selectPackage(pkgId) {
      activePkgId = pkgId;
      renderPackagesAndTotals();
    }

    function scrollPackages(dir) {
      const box = document.getElementById('pkg-carousel');
      box.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }

    function renderDrawer() {
      const f = FLIGHTS[activeFlightKey];
      document.getElementById('drawer-airline-logo').innerHTML = f.logo;
      document.getElementById('drawer-trip-badge').textContent = f.tripLabel;
      document.getElementById('drawer-flight-code').textContent = f.code;
      document.getElementById('drawer-title').textContent = f.title;
      document.getElementById('itin-total-dur').innerHTML = `<span class="material-symbols-outlined text-title-sm">schedule</span>Total: ${f.totalDur}`;

      // Render Vertical Timeline Itinerary with Card-Like Leg Accent & Actual Airline Names
      document.getElementById('itin-segments').innerHTML = f.segments.map((s, idx) => `
        <div class="relative anim-enter" style="animation-delay: ${idx * 90}ms">
          <span class="absolute -left-6 top-5 w-5 h-5 rounded-full bg-logo-navy border-4 border-ice-tint flex items-center justify-center"><span class="w-1.5 h-1.5 rounded-full bg-logo-gold anim-dot"></span></span>
          <div class="rounded-2xl border border-light-outline-variant border-t-2 border-t-logo-cobalt bg-light-surface-container-lowest overflow-hidden shadow-sm hover:border-logo-cobalt transition-all flex flex-col">
            <div class="bg-ice-mist/80 px-4 py-2.5 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <strong class="font-title text-title-sm text-logo-navy">${s.airline}</strong>
                <span class="font-mono text-mono-sm text-light-on-surface-variant">· ${s.aircraft}</span>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-sm text-logo-cobalt">${s.seg}</span>
            </div>
            <div class="p-4 flex flex-col gap-3">
              <div class="grid grid-cols-12 gap-3 items-center">
                <div class="col-span-4">
                  <strong class="font-headline text-headline-md text-logo-navy tabular-nums block leading-none">${s.depTime}</strong>
                  <span class="text-body-sm text-light-on-surface-variant block mt-1">${s.depAirport}</span>
                </div>
                <div class="col-span-4 flex flex-col items-center">
                  <span class="font-mono text-mono-sm text-logo-cobalt">${s.dur}</span>
                  <svg viewBox="0 0 140 18" class="w-full max-w-[140px] h-4 my-0.5" fill="none" aria-hidden="true">
                    <path id="dseg-${idx}" d="M6 9 Q 70 2, 134 9" stroke="#1D4ED8" stroke-width="1.6" class="anim-arc"/>
                    <circle cx="6" cy="9" r="3" fill="#0A2147"/><circle cx="134" cy="9" r="3" fill="#F5B700"/>
                    <g><path d="M7 0 L2.2 -1.2 L-1 -5 L-2.4 -5 L-0.7 -0.9 L-4 -0.7 L-5.6 -2.2 L-6.8 -2.2 L-5.6 0 L-6.8 2.2 L-5.6 2.2 L-4 0.7 L-0.7 0.9 L-2.4 5 L-1 5 L2.2 1.2 Z" fill="#1D4ED8"/><animateMotion dur="3.6s" repeatCount="indefinite" rotate="auto"><mpath href="#dseg-${idx}"/></animateMotion></g>
                  </svg>
                  <span class="text-body-sm text-light-on-surface-variant">Direct</span>
                </div>
                <div class="col-span-4 text-right">
                  <strong class="font-headline text-headline-md text-logo-navy tabular-nums block leading-none">${s.arrTime}</strong>
                  <span class="text-body-sm text-light-on-surface-variant block mt-1">${s.arrAirport}</span>
                </div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-light-outline-variant text-body-sm text-light-on-surface-variant">
                <div class="flex flex-wrap items-center gap-3">
                  <span class="inline-flex items-center gap-1"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">airline_seat_recline_normal</span>${s.cabin}</span>
                  <span class="inline-flex items-center gap-1"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">luggage</span>${s.bag}</span>
                  <span class="inline-flex items-center gap-1"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">restaurant</span>${s.meal}</span>
                </div>
                <div class="flex items-center gap-1.5">
                  ${(s.amenities || []).map(a => `<span class="px-2 py-0.5 rounded-full bg-ice-tint text-logo-cobalt font-mono text-mono-sm">${a}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
          ${s.layover ? `<div class="mt-3 px-4 py-2.5 rounded-xl bg-logo-gold/15 border border-logo-gold/40 text-logo-navy font-label text-label-sm flex items-center justify-between gap-2"><span class="inline-flex items-center gap-2"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">schedule</span><span>${s.layover}</span></span><span class="font-mono text-mono-sm text-logo-cobalt">Baggage checked</span></div>` : ''}
        </div>
      `).join('');

      document.getElementById('sum-route').textContent = f.title;
      document.getElementById('sum-dur').textContent = f.totalDur;
      document.getElementById('sum-bag').textContent = f.bagLabel;
      document.getElementById('sum-stops').textContent = f.stopsLabel;

      renderPackagesAndTotals();
    }

    function renderPackagesAndTotals() {
      const f = FLIGHTS[activeFlightKey];
      const pkg = PACKAGES.find(p => p.id === activePkgId) || PACKAGES[1];
      const total = f.basePrice + pkg.delta;
      const base = Math.round(total * 0.82);
      const tax = Math.round(total * 0.13);
      const surcharge = total - base - tax;

      document.getElementById('sum-base').textContent = formatPKR(base);
      document.getElementById('sum-tax').textContent = formatPKR(tax);
      document.getElementById('sum-surcharge').textContent = formatPKR(surcharge);
      document.getElementById('sum-total').textContent = formatPKR(total);
      document.getElementById('quote-pkg-name').textContent = pkg.name;
      document.getElementById('quote-pkg-price').textContent = formatPKR(total);
      document.getElementById('drawer-rail-pkg').textContent = pkg.name;
      document.getElementById('drawer-footer-meta').textContent = `1 Adult · ${f.tripLabel.split('·')[0].trim()} · ${pkg.name}`;
      document.getElementById('drawer-footer-total').textContent = formatPKR(total);

      document.getElementById('pkg-carousel').innerHTML = PACKAGES.map((p, idx) => {
        const pTotal = f.basePrice + p.delta;
        const selected = p.id === activePkgId;
        const deltaText = p.delta === 0 ? 'Base fare' : (p.delta > 0 ? '+' + formatPKR(p.delta) : formatPKR(p.delta));
        return `
          <div onclick="selectPackage('${p.id}')" style="animation-delay: ${idx * 70}ms" class="anim-enter snap-start shrink-0 w-64 rounded-2xl overflow-hidden ${selected ? 'border-2 border-logo-cobalt shadow-lg ring-2 ring-logo-cobalt/20 -translate-y-0.5' : 'border border-light-outline-variant hover:border-logo-cobalt hover:-translate-y-1 shadow-sm'} bg-light-surface-container-lowest flex flex-col justify-between cursor-pointer transition-all duration-200">
            <div>
              <div class="${p.headerCls} px-4 py-2.5 flex items-center justify-between">
                <span class="font-mono text-mono-sm font-bold">${p.badge}</span>
                ${selected ? '<span class="material-symbols-outlined text-title-md">check_circle</span>' : ''}
              </div>
              <div class="p-4">
                <h4 class="font-title text-title-md text-logo-navy">${p.name}</h4>
                <div class="flex items-baseline justify-between mt-1 pb-3 border-b border-light-outline-variant">
                  <strong class="font-headline text-headline-sm text-logo-cobalt tabular-nums">${formatPKR(pTotal)}</strong>
                  <span class="font-mono text-mono-sm text-light-on-surface-variant">${deltaText}</span>
                </div>
                <ul class="mt-3 flex flex-col gap-2 text-body-sm text-light-on-surface-variant">
                  <li class="flex items-center gap-2"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">work</span>${p.cabin}</li>
                  <li class="flex items-center gap-2"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">luggage</span>${p.checked}</li>
                  <li class="flex items-center gap-2"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">event_seat</span>${p.seat}</li>
                  <li class="flex items-center gap-2"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">sync</span>${p.change}</li>
                  <li class="flex items-center gap-2"><span class="material-symbols-outlined text-title-sm text-logo-cobalt">payments</span>${p.refund}</li>
                  <li class="flex items-center gap-2 font-label text-logo-navy"><span class="material-symbols-outlined text-title-sm text-logo-gold">star</span>${p.bonus}</li>
                </ul>
              </div>
            </div>
            <div class="px-4 pb-4">
              <button type="button" class="w-full py-2.5 rounded-full ${selected ? 'bg-logo-navy text-light-on-primary' : 'bg-ice-tint text-logo-navy hover:bg-logo-navy hover:text-light-on-primary'} font-label text-label-sm transition-colors">${selected ? '✓ Selected Tier' : 'Select this fare'}</button>
            </div>
          </div>
        `;
      }).join('');
    }
  

const MFLIGHTS = {
      ek: { title: 'Islamabad → Dubai', badge: 'ONE-WAY · EK 613', base: 84500, segs: [{ s: 'Emirates · EK 613 · 24 Nov', t: '08:30 ISB (T1) → 11:10 DXB (T3)', m: '3h 40m · 30 kg · Hot Meal · Wi-Fi' }] },
      rt: { title: 'Islamabad ⇄ Dubai', badge: 'ROUND-TRIP · FZ 338 + QR 632', base: 147800, segs: [{ s: 'flydubai · FZ 338 · 24 Nov', t: '12:00 ISB (T1) → 14:40 DXB (T2)', m: '3h 40m · 20 kg · Refreshment' }, { s: 'Qatar Airways · QR 632 · 01 Dec', t: '09:00 DXB (T1) → 12:40 ISB (T1)', m: '2h 40m · 20 kg · Hot Meal' }] },
      mc: { title: 'ISB → DXB → DOH → IST', badge: 'MULTI-CITY · 3 FLIGHTS', base: 218400, segs: [{ s: 'Emirates · EK 613 · 24 Nov', t: '08:30 ISB → 11:10 DXB', m: '3h 40m · 30 kg' }, { s: 'Qatar Airways · QR 1009 · 27 Nov', t: '15:20 DXB → 15:35 DOH', m: '1h 15m · 30 kg' }, { s: 'Turkish Airlines · TK 781 · 30 Nov', t: '19:10 DOH → 23:45 IST', m: '4h 35m · 30 kg' }] },
      sv: { title: 'Islamabad → Jeddah', badge: 'ONE-WAY · SV 723', base: 112400, segs: [{ s: 'Saudia · SV 723 · 24 Nov', t: '14:15 ISB (T1) → 18:10 JED (T1)', m: '4h 55m · 46 kg + Zamzam' }] }
    };
    const MPKGS = [
      { id: 'basic', badge: 'ESSENTIAL', name: 'Economy Basic', delta: -6500, bag: '7 kg cabin only', rule: 'Non-refundable', hdr: 'bg-ice-mist text-logo-navy' },
      { id: 'saver', badge: 'POPULAR', name: 'Economy Saver', delta: 0, bag: '20 kg + 7 kg cabin', rule: 'Change with fee', hdr: 'bg-logo-gold text-logo-navy' },
      { id: 'smart', badge: 'FREEDOM', name: 'Economy Smart', delta: 6500, bag: '30 kg + Free seat', rule: '75% refundable', hdr: 'bg-logo-cobalt text-light-on-primary' },
      { id: 'flex', badge: 'FLEXIBLE', name: 'Economy Flex', delta: 12000, bag: '35 kg + Legroom', rule: 'Free changes · 90%', hdr: 'bg-logo-navy text-logo-gold' },
      { id: 'biz', badge: 'PRIORITY', name: 'Business Saver', delta: 48000, bag: '45 kg + Lounge', rule: 'Full flexibility', hdr: 'bg-gradient-to-r from-logo-navy to-logo-cobalt text-logo-gold' }
    ];
    let mKey = 'rt', mPkg = 'saver';
    const mFmt = n => 'PKR ' + n.toLocaleString('en-US');

    const MCITIES = [
      { code: 'ISB', city: 'Islamabad', airport: 'Islamabad Intl' },
      { code: 'LHE', city: 'Lahore', airport: 'Allama Iqbal Intl' },
      { code: 'KHI', city: 'Karachi', airport: 'Jinnah Intl' },
      { code: 'DXB', city: 'Dubai', airport: 'Dubai Intl' },
      { code: 'JED', city: 'Jeddah', airport: 'King Abdulaziz Intl' },
      { code: 'DOH', city: 'Doha', airport: 'Hamad Intl' },
      { code: 'IST', city: 'Istanbul', airport: 'Istanbul Airport' },
      { code: 'LHR', city: 'London', airport: 'Heathrow' }
    ];
    let mTripMode = 'all';

    function mRenderCityDd(id, query = '') {
      const dd = document.getElementById('mdd-' + id);
      if (!dd) return;
      const q = query.trim().toLowerCase();
      const list = MCITIES.filter(c => !q || c.city.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
      dd.innerHTML = (list.length ? list : MCITIES).map(c => `
        <button type="button" onclick="mSelectCity('${id}', '${c.city} (${c.code})')" class="w-full px-3 py-1.5 text-left hover:bg-ice-mist flex items-center justify-between gap-2">
          <div><strong class="font-title text-body-sm text-logo-navy block leading-tight">${c.city}</strong><span class="text-body-sm text-light-on-surface-variant">${c.airport}</span></div>
          <span class="px-1.5 py-0.5 rounded bg-ice-tint text-logo-cobalt font-mono text-mono-sm font-bold shrink-0">${c.code}</span>
        </button>
      `).join('');
    }
    function mCloseAllCityDd(except = '') {
      document.querySelectorAll('.mcity-dd').forEach(el => { if (el.id !== 'mdd-' + except) el.hidden = true; });
    }
    function mOpenCityDd(id) {
      mCloseAllCityDd(id);
      mRenderCityDd(id, '');
      const dd = document.getElementById('mdd-' + id);
      if (dd) dd.hidden = false;
    }
    function mFilterCityDd(id, val) {
      mCloseAllCityDd(id);
      mRenderCityDd(id, val);
      const dd = document.getElementById('mdd-' + id);
      if (dd) dd.hidden = false;
    }
    function mSelectCity(id, label) {
      const inp = document.getElementById(id);
      const dd = document.getElementById('mdd-' + id);
      if (inp) inp.value = label;
      if (dd) dd.hidden = true;
    }
    document.addEventListener('click', (e) => { if (!e.target.closest('[data-mcity-wrap]')) mCloseAllCityDd(); });

    function mExtractCode(str, fallback) {
      const m = (str || '').match(/\(([A-Z]{3})\)/);
      return m ? m[1] : ((str || '').trim().slice(0, 3).toUpperCase() || fallback);
    }
    function mSwapAirports() {
      const f = document.getElementById('msf-from'), t = document.getElementById('msf-to');
      if (f && t) { const tmp = f.value; f.value = t.value; t.value = tmp; }
    }
    function mToggleFilters() {
      const p = document.getElementById('mfilter-panel');
      const b = document.getElementById('mfilter-toggle-btn');
      b.setAttribute('aria-expanded', String(p.classList.toggle('is-open')));
    }
    function mToggleSearch() {
      const p = document.getElementById('msearch-panel');
      const b = document.getElementById('msearch-toggle-btn');
      const open = p.classList.toggle('is-open');
      if (b) b.setAttribute('aria-expanded', String(open));
    }
    function mSetTripMode(kind, btn) {
      mTripMode = kind;
      const std = document.getElementById('m-std-search');
      const mc = document.getElementById('m-mc-search');
      const ret = document.getElementById('m-return-input');
      const dep = document.getElementById('msf-depart');
      if (std && mc) { std.hidden = (kind === 'multicity'); mc.hidden = (kind !== 'multicity'); }
      const isOneWay = (kind === 'oneway' || kind === 'all');
      if (ret) { ret.hidden = isOneWay; }
      if (dep) { dep.classList.toggle('col-span-2', isOneWay); }
      mFilterTrips(kind, btn);
    }
    function mRunSearch() {
      const eye = document.getElementById('mbanner-eyebrow');
      const dts = document.getElementById('mbanner-dates');
      if (mTripMode === 'multicity') {
        const c1f = mExtractCode(document.getElementById('mmc-1-from')?.value, 'ISB');
        const c1t = mExtractCode(document.getElementById('mmc-1-to')?.value, 'DXB');
        const d1 = document.getElementById('mmc-1-date')?.value || '24 Nov';
        const c2f = mExtractCode(document.getElementById('mmc-2-from')?.value, 'DXB');
        const c2t = mExtractCode(document.getElementById('mmc-2-to')?.value, 'DOH');
        const d2 = document.getElementById('mmc-2-date')?.value || '27 Nov';
        const c3f = mExtractCode(document.getElementById('mmc-3-from')?.value, 'DOH');
        const c3t = mExtractCode(document.getElementById('mmc-3-to')?.value, 'IST');
        const d3 = document.getElementById('mmc-3-date')?.value || '30 Nov';
        const routeStr = `${c1f} → ${c1t} → ${c2t} → ${c3t}`;
        if (eye) eye.textContent = 'MULTI-CITY · ' + routeStr;
        if (dts) dts.textContent = `${d1.toUpperCase()} · ${d3.toUpperCase()}`;
        const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
        setTxt('mmc-leg1-route', `08:30 ${c1f} → 11:10 ${c1t}`);
        setTxt('mmc-leg2-route', `15:20 ${c2f} → 15:35 ${c2t}`);
        setTxt('mmc-leg3-route', `19:10 ${c3f} → 23:45 ${c3t}`);
        MFLIGHTS.mc.title = routeStr;
      } else {
        const cf = mExtractCode(document.getElementById('msf-from')?.value, 'ISB');
        const ct = mExtractCode(document.getElementById('msf-to')?.value, 'DXB');
        const dep = (document.getElementById('msf-depart')?.value || '24 Nov 2026').toUpperCase();
        const ret = (document.getElementById('m-return-input')?.value || '01 Dec 2026').toUpperCase();
        if (eye) eye.textContent = `LIVE FARES · ${cf} → ${ct}`;
        if (dts) dts.textContent = (mTripMode === 'roundtrip') ? `${dep} – ${ret}` : `${dep} · ONE-WAY`;
      }
      document.querySelectorAll('.mflight-card:not([hidden])').forEach((card, idx) => {
        card.classList.remove('anim-enter');
        void card.offsetWidth;
        card.style.animationDelay = (idx * 60) + 'ms';
        card.classList.add('anim-enter');
      });
    }
    function mFilterTrips(kind, btn) {
      document.querySelectorAll('.mtf').forEach(b => b.className = 'mtf flex-1 py-1.5 px-2 rounded-full text-logo-navy hover:bg-ice-mist font-label text-label-sm text-center whitespace-nowrap transition-colors');
      if (btn) btn.className = 'mtf flex-1 py-1.5 px-2 rounded-full bg-logo-navy text-light-on-primary font-label text-label-sm text-center whitespace-nowrap transition-colors';
      let count = 0;
      document.querySelectorAll('.mflight-card').forEach(c => { const show = (kind === 'all' || c.dataset.trip === kind); c.hidden = !show; if (show) count++; });
      document.getElementById('m-count').textContent = count + (count === 1 ? ' flight' : ' flights');
    }
    function mSortFlights(mode, btn) {
      document.querySelectorAll('.msbtn').forEach(b => b.className = 'msbtn px-2 py-0.5 rounded-full text-logo-navy font-label text-label-sm');
      if (btn) btn.className = 'msbtn px-2 py-0.5 rounded-full bg-logo-navy text-light-on-primary font-label text-label-sm';
      const list = document.getElementById('mflight-list');
      if (!list) return;
      const cards = Array.from(list.children);
      cards.sort((a, b) => {
        if (mode === 'cheapest') return Number(a.dataset.price) - Number(b.dataset.price);
        if (mode === 'fastest') return Number(a.dataset.duration) - Number(b.dataset.duration);
        return Number(a.dataset.rank) - Number(b.dataset.rank);
      });
      cards.forEach(c => list.appendChild(c));
    }
    function mOpenDrawer(key) {
      mKey = key; mPkg = 'saver'; mRenderDrawer();
      mSwitchTab('itinerary', document.querySelectorAll('.mdtab')[0]);
      document.getElementById('mdrawer-backdrop').classList.remove('opacity-0', 'pointer-events-none');
      document.getElementById('mdrawer-panel').classList.remove('translate-x-full');
      document.body.classList.add('overflow-hidden');
    }
    function mCloseDrawer() {
      document.getElementById('mdrawer-backdrop').classList.add('opacity-0', 'pointer-events-none');
      document.getElementById('mdrawer-panel').classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    }
    function mSwitchTab(tab, btn) {
      ['itinerary', 'summary', 'packages'].forEach(t => document.getElementById('mdpanel-' + t).hidden = (t !== tab));
      document.querySelectorAll('.mdtab').forEach(b => b.className = b === btn ? 'mdtab py-2 rounded-xl bg-logo-navy text-light-on-primary font-label text-label-sm' : 'mdtab py-2 rounded-xl bg-light-surface-container-lowest text-logo-navy font-label text-label-sm');
    }
    function mSelectPkg(id) { mPkg = id; mRenderPkgs(); }
    function mRenderDrawer() {
      const f = MFLIGHTS[mKey];
      document.getElementById('mdrawer-badge').textContent = f.badge;
      document.getElementById('mdrawer-title').textContent = f.title;
      document.getElementById('mdpanel-itinerary').innerHTML = f.segs.map((s, idx) => `<div class="relative anim-enter" style="animation-delay: ${idx * 80}ms"><span class="absolute -left-5 top-4 w-4 h-4 rounded-full bg-logo-navy border-2 border-ice-tint"></span><div class="rounded-xl border border-light-outline-variant border-t-2 border-t-logo-cobalt bg-light-surface-container-lowest overflow-hidden text-body-sm shadow-sm"><div class="bg-ice-mist/80 px-3 py-2 border-b border-light-outline-variant"><strong class="text-logo-navy font-title block">${s.s}</strong></div><div class="p-3"><strong class="font-title text-title-sm text-logo-cobalt block">${s.t}</strong><span class="text-light-on-surface-variant block mt-1">${s.m}</span></div></div></div>`).join('');
      mRenderPkgs();
    }
    function mRenderPkgs() {
      const f = MFLIGHTS[mKey], p = MPKGS.find(x => x.id === mPkg) || MPKGS[1];
      const total = f.base + p.delta, base = Math.round(total * 0.82);
      document.getElementById('msum-base').textContent = mFmt(base);
      document.getElementById('msum-tax').textContent = mFmt(total - base);
      document.getElementById('msum-total').textContent = mFmt(total);
      document.getElementById('mquote-name').textContent = p.name;
      document.getElementById('mdrawer-pkg-label').textContent = p.name;
      document.getElementById('mdrawer-total').textContent = mFmt(total);
      document.getElementById('mdpanel-packages').innerHTML = MPKGS.map((x, idx) => {
        const sel = x.id === mPkg;
        return `<div onclick="mSelectPkg('${x.id}')" style="animation-delay: ${idx * 60}ms" class="anim-enter snap-start shrink-0 w-52 rounded-xl overflow-hidden ${sel ? 'border-2 border-logo-cobalt shadow-md' : 'border border-light-outline-variant'} bg-light-surface-container-lowest flex flex-col justify-between text-body-sm transition-all"><div><div class="${x.hdr} px-3 py-1.5 font-mono text-mono-sm font-bold">${x.badge}</div><div class="p-3"><strong class="font-title text-title-sm text-logo-navy block">${x.name}</strong><strong class="font-headline text-title-md text-logo-cobalt block mt-0.5">${mFmt(f.base + x.delta)}</strong><span class="block mt-1.5 text-light-on-surface-variant">${x.bag}</span><span class="block text-light-on-surface-variant">${x.rule}</span></div></div><div class="px-3 pb-3"><span class="block py-1.5 rounded-full text-center font-label text-label-sm ${sel ? 'bg-logo-navy text-light-on-primary' : 'bg-ice-tint text-logo-navy'}">${sel ? '✓ Selected' : 'Select'}</span></div></div>`;
      }).join('');
    }
  