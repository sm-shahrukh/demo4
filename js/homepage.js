document.addEventListener('DOMContentLoaded', () => {
      const els = document.querySelectorAll('.reveal-section');
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible');
              obs.unobserve(e.target);
            }
          });
        }, { threshold: 0.08 });
        els.forEach(el => obs.observe(el));
      }
      setTimeout(() => els.forEach(el => el.classList.add('is-visible')), 350);
    });

    let activeHeroTab = 'flights';
    let activeTripMode = 'oneway';

    const CITY_VISUALS = {
      isb: { img: 'images/hunza.jpg', landmark: 'Margalla Hills & Capital Hub' },
      islamabad: { img: 'images/hunza.jpg', landmark: 'Margalla Hills & Capital Hub' },
      dxb: { img: 'images/dubai.jpg', landmark: 'Marina Skyline & Desert Hub' },
      dubai: { img: 'images/dubai.jpg', landmark: 'Marina Skyline & Desert Hub' },
      ist: { img: 'images/istanbul.jpg', landmark: 'Bosphorus & Two Continents' },
      istanbul: { img: 'images/istanbul.jpg', landmark: 'Bosphorus & Two Continents' },
      jed: { img: 'images/mosque.jpg', landmark: 'Red Sea Gateway & Corniche' },
      jeddah: { img: 'images/mosque.jpg', landmark: 'Red Sea Gateway & Corniche' },
      makkah: { img: 'images/kaaba.jpg', landmark: 'Sacred Umrah Sanctuary' },
      umrah: { img: 'images/kaaba.jpg', landmark: 'Sacred Umrah Sanctuary' },
      lhe: { img: 'images/hunza.jpg', landmark: 'Walled City & Cultural Hub' },
      lahore: { img: 'images/hunza.jpg', landmark: 'Walled City & Cultural Hub' },
      khi: { img: 'images/mosque.jpg', landmark: 'Arabian Sea Coastal Hub' },
      karachi: { img: 'images/mosque.jpg', landmark: 'Arabian Sea Coastal Hub' },
      mle: { img: 'images/hero-coast-wing.jpg', landmark: 'Overwater Atolls & Lagoons' },
      maldives: { img: 'images/hero-coast-wing.jpg', landmark: 'Overwater Atolls & Lagoons' },
      kix: { img: 'images/hero-forest-wing.jpg', landmark: 'Temples & Cherry Blossoms' },
      kyoto: { img: 'images/hero-forest-wing.jpg', landmark: 'Temples & Cherry Blossoms' },
      jtr: { img: 'images/hero-coast-wing.jpg', landmark: 'Aegean Caldera & Cliffs' },
      santorini: { img: 'images/hero-coast-wing.jpg', landmark: 'Aegean Caldera & Cliffs' },
      gil: { img: 'images/hunza.jpg', landmark: 'Karakoram Peaks & Valleys' },
      hunza: { img: 'images/hunza.jpg', landmark: 'Karakoram Peaks & Valleys' }
    };

    function getCityVisual(text) {
      const lower = (text || '').toLowerCase();
      for (const key of Object.keys(CITY_VISUALS)) {
        if (lower.includes(key)) return CITY_VISUALS[key];
      }
      return { img: 'images/hero-plane.jpg', landmark: 'Global Route Network' };
    }

    function updateCardBackdrop(imgSrc) {
      const photo = document.getElementById('card-city-photo');
      if (photo && photo.getAttribute('src') !== imgSrc) {
        photo.style.opacity = '0.05';
        setTimeout(() => {
          photo.setAttribute('src', imgSrc);
          photo.style.opacity = '0.22';
        }, 120);
      }
    }

    const AIRPORT_CATALOG = {
      islamabad: { code: 'ISB', airport: 'ISB, Islamabad International Airport' },
      isb: { code: 'ISB', airport: 'ISB, Islamabad International Airport' },
      dubai: { code: 'DXB', airport: 'DXB, Dubai International Airport' },
      dxb: { code: 'DXB', airport: 'DXB, Dubai International Airport' },
      istanbul: { code: 'IST', airport: 'IST, Istanbul Airport' },
      ist: { code: 'IST', airport: 'IST, Istanbul Airport' },
      jeddah: { code: 'JED', airport: 'JED, King Abdulaziz International Airport' },
      jed: { code: 'JED', airport: 'JED, King Abdulaziz International Airport' },
      lahore: { code: 'LHE', airport: 'LHE, Allama Iqbal International Airport' },
      lhe: { code: 'LHE', airport: 'LHE, Allama Iqbal International Airport' },
      karachi: { code: 'KHI', airport: 'KHI, Jinnah International Airport' },
      khi: { code: 'KHI', airport: 'KHI, Jinnah International Airport' },
      maldives: { code: 'MLE', airport: 'MLE, Velana International Airport' },
      mle: { code: 'MLE', airport: 'MLE, Velana International Airport' },
      kyoto: { code: 'KIX', airport: 'KIX, Kansai International Airport' },
      kix: { code: 'KIX', airport: 'KIX, Kansai International Airport' },
      santorini: { code: 'JTR', airport: 'JTR, Santorini Airport' },
      jtr: { code: 'JTR', airport: 'JTR, Santorini Airport' }
    };

    function parseAirport(val, fallbackCode, fallbackCity) {
      const m = (val || '').match(/^(.*?)\s*\(([^)]+)\)\s*$/);
      if (m) {
        const c = m[1].trim() || fallbackCity;
        const code = m[2].trim().toUpperCase();
        const cat = AIRPORT_CATALOG[code.toLowerCase()] || AIRPORT_CATALOG[c.toLowerCase()];
        return { city: c, code, airport: cat ? cat.airport : `${code}, ${c} International Airport` };
      }
      const clean = (val || '').trim();
      const cat = AIRPORT_CATALOG[clean.toLowerCase()];
      if (cat) return { city: clean, code: cat.code, airport: cat.airport };
      const code = (clean.slice(0, 3) || fallbackCode).toUpperCase();
      return { city: clean || fallbackCity, code, airport: `${code}, ${clean || fallbackCity} International Airport` };
    }

    const MULTI_CITY_PRESETS = [
      { from: 'Islamabad (ISB)', to: 'Dubai (DXB)', date: 'Sat, Nov 21' },
      { from: 'Dubai (DXB)', to: 'Istanbul (IST)', date: 'Tue, Nov 24' },
      { from: 'Istanbul (IST)', to: 'Jeddah (JED)', date: 'Fri, Nov 27' },
      { from: 'Jeddah (JED)', to: 'Maldives (MLE)', date: 'Mon, Nov 30' },
      { from: 'Maldives (MLE)', to: 'Kyoto (KIX)', date: 'Thu, Dec 03' },
      { from: 'Kyoto (KIX)', to: 'Islamabad (ISB)', date: 'Sun, Dec 06' }
    ];

    let multiCitySegments = [
      { ...MULTI_CITY_PRESETS[0] },
      { ...MULTI_CITY_PRESETS[1] }
    ];

    function renderMultiCitySegments() {
      const list = document.getElementById('multicity-segments-list');
      const addBtn = document.getElementById('add-flight-btn');
      const addLabel = document.getElementById('add-flight-label');
      if (!list) return;

      const canRemove = multiCitySegments.length > 2;
      const canAdd = multiCitySegments.length < 6;

      list.innerHTML = multiCitySegments.map((seg, idx) => `
        <div class="grid grid-cols-12 gap-gutter-xs items-center anim-stage-enter" data-seg-idx="${idx}">
          <div class="col-span-4">
            <label class="flex items-center gap-2 p-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
              <span class="px-1.5 py-0.5 rounded bg-ice-tint text-logo-navy font-mono text-mono-sm shrink-0">${idx + 1}</span>
              <span class="material-symbols-outlined text-title-md text-logo-cobalt shrink-0" aria-hidden="true">flight_takeoff</span>
              <input list="city-options" type="text" value="${seg.from}" oninput="updateMultiCitySegment(${idx}, 'from', this.value)" onchange="updateMultiCitySegment(${idx}, 'from', this.value)" aria-label="Flight ${idx + 1} from" class="w-full border-0 p-0 bg-transparent font-body text-body-sm text-logo-navy focus:ring-0">
            </label>
          </div>
          <div class="col-span-4">
            <label class="flex items-center gap-2 p-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
              <span class="material-symbols-outlined text-title-md text-logo-cobalt shrink-0" aria-hidden="true">flight_land</span>
              <input list="city-options" type="text" value="${seg.to}" oninput="updateMultiCitySegment(${idx}, 'to', this.value)" onchange="updateMultiCitySegment(${idx}, 'to', this.value)" aria-label="Flight ${idx + 1} to" class="w-full border-0 p-0 bg-transparent font-body text-body-sm text-logo-navy focus:ring-0">
            </label>
          </div>
          <div class="${canRemove ? 'col-span-3' : 'col-span-4'}">
            <label class="flex items-center gap-2 p-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
              <span class="material-symbols-outlined text-title-md text-logo-cobalt shrink-0" aria-hidden="true">calendar_today</span>
              <input type="text" value="${seg.date}" oninput="updateMultiCitySegment(${idx}, 'date', this.value)" aria-label="Flight ${idx + 1} date" class="w-full border-0 p-0 bg-transparent font-body text-body-sm text-logo-navy focus:ring-0">
            </label>
          </div>
          ${canRemove ? `
          <div class="col-span-1 flex justify-end">
            <button type="button" onclick="removeMultiCitySegment(${idx})" aria-label="Remove flight ${idx + 1}" class="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-logo-navy hover:bg-ice-tint transition-colors duration-state-change flex items-center justify-center">
              <span class="material-symbols-outlined text-title-sm" aria-hidden="true">close</span>
            </button>
          </div>` : ''}
        </div>
      `).join('');

      if (addLabel) {
        addLabel.textContent = canAdd ? `Add flight (${multiCitySegments.length}/6)` : 'Maximum 6 flights reached';
      }
      if (addBtn) {
        addBtn.disabled = !canAdd;
        addBtn.classList.toggle('opacity-50', !canAdd);
        addBtn.classList.toggle('cursor-not-allowed', !canAdd);
      }
    }

    function addMultiCitySegment() {
      if (multiCitySegments.length >= 6) return;
      const idx = multiCitySegments.length;
      const prevTo = multiCitySegments[idx - 1]?.to || 'Dubai (DXB)';
      const preset = MULTI_CITY_PRESETS[idx] || { from: prevTo, to: 'Istanbul (IST)', date: 'Mon, Dec 01' };
      multiCitySegments.push({
        from: prevTo,
        to: preset.to === prevTo ? 'Istanbul (IST)' : preset.to,
        date: preset.date
      });
      renderMultiCitySegments();
      syncHeroCard();
    }

    function removeMultiCitySegment(idx) {
      if (multiCitySegments.length <= 2) return;
      multiCitySegments.splice(idx, 1);
      renderMultiCitySegments();
      syncHeroCard();
    }

    function updateMultiCitySegment(idx, field, val) {
      if (!multiCitySegments[idx]) return;
      multiCitySegments[idx][field] = val;
      syncHeroCard();
    }

    function renderMultiCityAnimation() {
      const svg = document.getElementById('svg-trip-multicity');
      const stepsEl = document.getElementById('mc-route-steps');
      if (!svg || !stepsEl) return;

      const cities = [];
      multiCitySegments.forEach((seg, i) => {
        const f = parseAirport(seg.from, 'ISB', 'Islamabad');
        const t = parseAirport(seg.to, 'DXB', 'Dubai');
        if (i === 0) cities.push(f);
        cities.push(t);
      });

      const n = cities.length;
      const startX = 28;
      const endX = 332;
      const stepX = n > 1 ? (endX - startX) / (n - 1) : 0;
      const points = cities.map((c, i) => {
        const x = Math.round(startX + i * stepX);
        const y = i === 0 ? 108 : (i % 2 === 1 ? 58 : 94);
        return { ...c, x, y };
      });

      let pathD = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const cx = Math.round((p0.x + p1.x) / 2);
        const cy = Math.min(p0.y, p1.y) - 28;
        pathD += ` Q ${cx} ${cy}, ${p1.x} ${p1.y}`;
      }

      const nodesMarkup = points.map((p, i) => {
        const isEnd = i === 0 || i === points.length - 1;
        const fill = isEnd ? '#F5B700' : '#FFFFFF';
        const halo = isEnd ? '#F5B700' : '#93C5FD';
        const labelY = p.y + 22;
        return `
          <circle cx="${p.x}" cy="${p.y}" r="8" fill="${halo}" fill-opacity="0.28" class="anim-beacon"/>
          <circle cx="${p.x}" cy="${p.y}" r="3.8" fill="${fill}"/>
          <text x="${p.x}" y="${labelY}" text-anchor="middle" fill="${fill}" font-family="Space Mono, monospace" font-size="10" font-weight="700">${p.code}</text>
        `;
      }).join('');

      const dur = Math.max(5.5, multiCitySegments.length * 2.2);
      svg.innerHTML = `
        <line x1="16" y1="132" x2="344" y2="132" stroke="#FFFFFF" stroke-opacity="0.15" stroke-dasharray="4 6"/>
        <path id="side-mc-path" d="${pathD}" stroke="#F5B700" stroke-width="2.2" class="anim-arc"/>
        ${nodesMarkup}
        <g>
          <path d="M11 0 L3 -1.8 L-1.5 -8.5 L-3.8 -8.5 L-1.2 -1.5 L-6.8 -1.2 L-9.2 -3.8 L-11 -3.8 L-9.2 0 L-11 3.8 L-9.2 3.8 L-6.8 1.2 L-1.2 1.5 L-3.8 8.5 L-1.5 8.5 L3 1.8 Z" fill="#F5B700"/>
          <animateMotion dur="${dur}s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines="0.42 0 0.58 1">
            <mpath href="#side-mc-path"/>
          </animateMotion>
        </g>
      `;

      stepsEl.innerHTML = multiCitySegments.map((seg, idx) => {
        const f = parseAirport(seg.from, 'ISB', 'Islamabad');
        const t = parseAirport(seg.to, 'DXB', 'Dubai');
        return `
          <div class="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-light-on-primary/10 border border-light-on-primary/15 anim-stage-enter">
            <div class="flex items-center gap-2 min-w-0">
              <span class="font-mono text-mono-sm text-logo-gold">L${idx + 1}</span>
              <span class="font-body text-body-sm text-light-on-primary truncate">${f.code} → ${t.code}</span>
            </div>
            <span class="font-mono text-mono-sm text-light-on-primary/75 shrink-0">${seg.date}</span>
          </div>
        `;
      }).join('');
    }

    function setTripMode(mode) {
      activeTripMode = mode;
      ['oneway', 'roundtrip'].forEach(m => {
        const el = document.getElementById('svg-trip-' + m);
        if (el) {
          if (m === mode) el.removeAttribute('hidden');
          else el.setAttribute('hidden', '');
        }
      });

      const mcAnimWrap = document.getElementById('mc-anim-wrap');
      if (mcAnimWrap) {
        if (mode === 'multicity') mcAnimWrap.removeAttribute('hidden');
        else mcAnimWrap.setAttribute('hidden', '');
      }

      const singleRow1 = document.getElementById('single-trip-row1');
      const mcPanel = document.getElementById('multicity-panel');
      const retWrap = document.getElementById('return-date-wrap');
      const depWrap = document.getElementById('depart-date-wrap');
      const travWrap = document.getElementById('travelers-wrap');
      const btnWrap = document.getElementById('search-btn-wrap');

      if (singleRow1 && mcPanel) {
        if (mode === 'multicity') {
          singleRow1.setAttribute('hidden', '');
          mcPanel.removeAttribute('hidden');
          renderMultiCitySegments();
        } else {
          singleRow1.removeAttribute('hidden');
          mcPanel.setAttribute('hidden', '');
        }
      }

      if (retWrap && depWrap && travWrap && btnWrap) {
        if (mode === 'roundtrip') {
          retWrap.removeAttribute('hidden');
          depWrap.removeAttribute('hidden');
          depWrap.className = 'col-span-3';
          travWrap.className = 'col-span-3';
          btnWrap.className = 'col-span-3';
        } else if (mode === 'multicity') {
          retWrap.setAttribute('hidden', '');
          depWrap.setAttribute('hidden', '');
          travWrap.className = 'col-span-6';
          btnWrap.className = 'col-span-6';
        } else {
          retWrap.setAttribute('hidden', '');
          depWrap.removeAttribute('hidden');
          depWrap.className = 'col-span-4';
          travWrap.className = 'col-span-4';
          btnWrap.className = 'col-span-4';
        }
      }
      syncHeroCard();
    }

    function syncHeroCard() {
      const icon = document.getElementById('card-radar-icon');
      const label = document.getElementById('card-radar-label');
      const badge = document.getElementById('card-radar-badge');
      const landmarkEl = document.getElementById('card-city-landmark');
      const lCode = document.getElementById('card-left-code');
      const lSub = document.getElementById('card-left-sub');
      const mid = document.getElementById('card-mid-metric');
      const rCode = document.getElementById('card-right-code');
      const rSub = document.getElementById('card-right-sub');
      const mLeft = document.getElementById('card-meta-left');
      const mRight = document.getElementById('card-meta-right');
      if (!label) return;

      if (activeHeroTab === 'flights') {
        const cabin = document.getElementById('cabin-select')?.value || 'Economy';
        const trav = document.getElementById('flight-travelers')?.value || '1 traveler';

        if (activeTripMode === 'multicity') {
          renderMultiCityAnimation();
          const first = parseAirport(multiCitySegments[0]?.from, 'ISB', 'Islamabad');
          const lastSeg = multiCitySegments[multiCitySegments.length - 1];
          const last = parseAirport(lastSeg?.to, 'IST', 'Istanbul');
          const count = multiCitySegments.length;
          const totalHrs = count * 3 + 1;
          const totalPrice = 349 + (count - 1) * 260;

          icon.textContent = 'radar';
          label.textContent = 'MULTI-CITY RADAR';
          badge.textContent = `${count} flights`;
          lCode.textContent = first.code;
          lSub.textContent = first.city;
          rCode.textContent = last.code;
          rSub.textContent = last.city;
          mid.textContent = `${count} legs · ${totalHrs}h+`;
          mLeft.textContent = cabin + ' · ' + trav;
          mRight.textContent = `From PKR ${totalPrice}`;

          const vis = getCityVisual(lastSeg?.to || '');
          updateCardBackdrop(vis.img);
          if (landmarkEl) {
            const chain = [first.city, ...multiCitySegments.map(s => parseAirport(s.to, 'DXB', 'Dubai').city)].join(' → ');
            landmarkEl.textContent = chain + ' · ' + vis.landmark;
          }
          return;
        }

        const oVal = document.getElementById('origin-input')?.value || 'Islamabad (ISB)';
        const dVal = document.getElementById('dest-input')?.value || 'Dubai (DXB)';
        const o = parseAirport(oVal, 'ISB', 'Islamabad');
        const d = parseAirport(dVal, 'DXB', 'Dubai');

        const modeLabels = { oneway: 'One-way', roundtrip: 'Roundtrip' };
        const modeMetrics = { oneway: '3h 25m', roundtrip: 'Return · 3h 25m' };
        const modePrices = { oneway: 'From PKR 349', roundtrip: 'From PKR 649' };

        icon.textContent = 'radar';
        label.textContent = 'LIVE FLIGHT RADAR';
        badge.textContent = modeLabels[activeTripMode] || 'One-way';
        lCode.textContent = o.code;
        lSub.textContent = o.city;
        rCode.textContent = d.code;
        rSub.textContent = d.city;
        mid.textContent = modeMetrics[activeTripMode] || '3h 25m';
        mLeft.textContent = cabin + ' · ' + trav;
        mRight.textContent = modePrices[activeTripMode] || 'From PKR 349';

        const owFrom = document.getElementById('svg-ow-from');
        const owTo = document.getElementById('svg-ow-to');
        const rtFrom = document.getElementById('svg-rt-from');
        const rtTo = document.getElementById('svg-rt-to');
        if (owFrom) owFrom.textContent = o.code;
        if (owTo) owTo.textContent = d.code;
        if (rtFrom) rtFrom.textContent = o.code;
        if (rtTo) rtTo.textContent = d.code;

        const vis = getCityVisual(dVal);
        updateCardBackdrop(vis.img);
        if (landmarkEl) {
          landmarkEl.textContent = o.city + ' → ' + d.city + ' · ' + vis.landmark;
        }
      } else if (activeHeroTab === 'hotels') {
        const dest = document.getElementById('hotel-dest')?.value || 'Dubai Marina, UAE';
        const dates = document.getElementById('hotel-dates')?.value || 'Nov 21 – Nov 25';
        const guests = document.getElementById('hotel-guests')?.value || '2 adults · 1 room';
        const vis = getCityVisual(dest);
        updateCardBackdrop(vis.img);
        icon.textContent = 'hotel';
        label.textContent = 'LIVE STAY RADAR';
        badge.textContent = 'Verified';
        if (landmarkEl) landmarkEl.textContent = dest.split(',')[0] + ' · ' + vis.landmark;
        lCode.textContent = 'IN';
        lSub.textContent = dest.split(',')[0];
        rCode.textContent = '4 ★';
        rSub.textContent = 'Luxury Stays';
        mid.textContent = dates;
        mLeft.textContent = guests;
        mRight.textContent = 'From PKR 189/nt';
      } else if (activeHeroTab === 'visa') {
        const vFrom = document.getElementById('visa-from')?.value || 'Pakistan';
        const vTo = document.getElementById('visa-to')?.value || 'United Arab Emirates';
        const vType = document.getElementById('visa-type')?.value || '30-day tourist';
        const vis = getCityVisual(vTo);
        updateCardBackdrop(vis.img);
        icon.textContent = 'verified_user';
        label.textContent = 'E-VISA TRACKER';
        badge.textContent = 'Express';
        if (landmarkEl) landmarkEl.textContent = vFrom + ' → ' + vTo + ' · Digital Clearance';
        lCode.textContent = vFrom.slice(0, 3).toUpperCase();
        lSub.textContent = vFrom;
        rCode.textContent = vTo.slice(0, 3).toUpperCase();
        rSub.textContent = vTo;
        mid.textContent = '48h avg';
        mLeft.textContent = vType;
        mRight.textContent = 'From PKR 149';
      } else if (activeHeroTab === 'insurance') {
        const reg = document.getElementById('ins-region')?.value || 'Schengen, UAE & Worldwide';
        const dates = document.getElementById('ins-dates')?.value || 'Nov 21 – Dec 05';
        const tier = document.getElementById('ins-tier')?.value || 'Comprehensive';
        const vis = getCityVisual(reg);
        updateCardBackdrop(vis.img);
        icon.textContent = 'health_and_safety';
        label.textContent = 'TRIP PROTECTION';
        badge.textContent = 'Instant';
        if (landmarkEl) landmarkEl.textContent = reg.split(',')[0] + ' · 24/7 Emergency Coverage';
        lCode.textContent = 'COV';
        lSub.textContent = reg.split(',')[0];
        rCode.textContent = '$100K';
        rSub.textContent = 'Medical & Delay';
        mid.textContent = dates;
        mLeft.textContent = tier.split('&')[0].trim();
        mRight.textContent = 'From PKR 49';
      }
    }

    function switchSearchTab(tabName) {
      activeHeroTab = tabName;
      document.querySelectorAll('.search-tab').forEach(t => {
        const active = t.id === 'tab-' + tabName;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('border-logo-cobalt', active);
        t.classList.toggle('text-logo-navy', active);
        t.classList.toggle('border-transparent', !active);
        t.classList.toggle('text-light-on-surface-variant', !active);
      });
      document.querySelectorAll('.search-panel').forEach(p => {
        if (p.id === 'panel-' + tabName) p.removeAttribute('hidden');
        else p.setAttribute('hidden', '');
      });
      ['flights', 'hotels', 'visa', 'insurance'].forEach(s => {
        const stage = document.getElementById('anim-stage-' + s);
        if (stage) {
          if (s === tabName) stage.removeAttribute('hidden');
          else stage.setAttribute('hidden', '');
        }
      });
      syncHeroCard();
    }

    function swapAirports() {
      const o = document.getElementById('origin-input');
      const d = document.getElementById('dest-input');
      if (o && d) {
        const t = o.value;
        o.value = d.value;
        d.value = t;
        syncHeroCard();
      }
    }

    function setRadarRoute(route, meta, price) {
      document.getElementById('radar-info').textContent = meta.split('·')[0].trim() + ' · ' + price;
      document.querySelectorAll('.radar-btn').forEach(b => {
        const isMe = b.textContent.trim() === route;
        b.classList.toggle('bg-logo-gold', isMe);
        b.classList.toggle('text-logo-navy', isMe);
        b.classList.toggle('bg-light-on-primary/10', !isMe);
        b.classList.toggle('text-light-on-primary', !isMe);
      });
    }

    let selectedUmrahIdx = 2;
    const UMRAH_LIGHT_CLASS = 'umrah-pkg-card w-[244px] shrink-0 cursor-pointer relative overflow-hidden bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md hover:-translate-y-1 hover:border-logo-cobalt transition-all duration-300';
    const UMRAH_DARK_CLASS = 'umrah-pkg-card w-[244px] shrink-0 cursor-pointer relative overflow-hidden rounded-xl border border-logo-gold/40 bg-gradient-to-br from-logo-navy via-logo-navy to-logo-cobalt text-light-on-primary p-gutter-md flex flex-col justify-between gap-gutter-md shadow-lg -translate-y-1 transition-all duration-300';
    const UMRAH_BTN_LIGHT_CLASS = 'umrah-btn px-3 py-1.5 rounded-full border border-logo-cobalt text-logo-cobalt hover:bg-logo-cobalt hover:text-light-on-primary transition-colors duration-state-change font-label text-label-sm';
    const UMRAH_BTN_DARK_CLASS = 'umrah-btn px-3 py-1.5 rounded-full border border-logo-gold bg-logo-gold text-logo-navy transition-colors duration-state-change font-label text-label-sm';
    const UMRAH_BADGE_LIGHT_MAP = {
      0: 'umrah-badge px-2.5 py-0.5 rounded-full bg-ice-tint text-logo-navy font-label text-label-sm',
      1: 'umrah-badge px-2.5 py-0.5 rounded-full bg-ice-tint text-logo-navy font-label text-label-sm',
      2: 'umrah-badge px-2.5 py-0.5 rounded-full bg-logo-gold/20 text-logo-navy font-label text-label-sm',
      3: 'umrah-badge px-2.5 py-0.5 rounded-full bg-ice-tint text-logo-navy font-label text-label-sm',
      4: 'umrah-badge px-2.5 py-0.5 rounded-full bg-logo-gold/20 text-logo-navy font-label text-label-sm'
    };

    function selectUmrahPackage(idx) {
      selectedUmrahIdx = selectedUmrahIdx === idx ? null : idx;
      document.querySelectorAll('.umrah-pkg-card').forEach((card) => {
        const cardIdx = Number(card.dataset.umrahCard);
        const isSelected = cardIdx === selectedUmrahIdx;
        card.className = isSelected ? UMRAH_DARK_CLASS : UMRAH_LIGHT_CLASS;
        card.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

        const orbit = card.querySelector('.umrah-orbit');
        if (orbit) orbit.classList.toggle('hidden', !isSelected);

        const nights = card.querySelector('.umrah-nights');
        if (nights) {
          nights.classList.toggle('text-logo-gold', isSelected);
          nights.classList.toggle('text-logo-cobalt', !isSelected);
        }

        const badge = card.querySelector('.umrah-badge');
        if (badge) {
          badge.className = isSelected
            ? 'umrah-badge px-2.5 py-0.5 rounded-full bg-logo-gold text-logo-navy font-label text-label-sm'
            : (UMRAH_BADGE_LIGHT_MAP[cardIdx] || UMRAH_BADGE_LIGHT_MAP[0]);
        }

        const title = card.querySelector('.umrah-title');
        if (title) {
          title.classList.toggle('text-light-on-primary', isSelected);
          title.classList.toggle('text-logo-navy', !isSelected);
        }

        const desc = card.querySelector('.umrah-desc');
        if (desc) {
          desc.classList.toggle('text-light-on-primary/90', isSelected);
          desc.classList.toggle('text-light-on-surface-variant', !isSelected);
        }

        const footer = card.querySelector('.umrah-footer');
        if (footer) {
          footer.classList.toggle('border-light-on-primary/15', isSelected);
          footer.classList.toggle('border-light-outline-variant', !isSelected);
        }

        const fromEl = card.querySelector('.umrah-from');
        if (fromEl) {
          fromEl.classList.toggle('text-light-on-primary/85', isSelected);
          fromEl.classList.toggle('text-light-on-surface-variant', !isSelected);
        }

        const price = card.querySelector('.umrah-price');
        if (price) {
          price.classList.toggle('text-logo-gold', isSelected);
          price.classList.toggle('text-logo-navy', !isSelected);
        }

        const btn = card.querySelector('.umrah-btn');
        if (btn) {
          btn.className = isSelected ? UMRAH_BTN_DARK_CLASS : UMRAH_BTN_LIGHT_CLASS;
          btn.textContent = isSelected ? 'Selected' : 'Select';
        }
      });
    }

let mActiveTab = 'flights';
    let mActiveTripMode = 'oneway';

    const M_CITY_VISUALS = {
      dubai: { img: 'images/dubai.jpg', landmark: 'Marina Skyline & Desert Hub' },
      dxb: { img: 'images/dubai.jpg', landmark: 'Marina Skyline & Desert Hub' },
      uae: { img: 'images/dubai.jpg', landmark: 'Dubai & Abu Dhabi Gateway' },
      istanbul: { img: 'images/istanbul.jpg', landmark: 'Bosphorus & Historic Old City' },
      ist: { img: 'images/istanbul.jpg', landmark: 'Bosphorus & Historic Old City' },
      jeddah: { img: 'images/mosque.jpg', landmark: 'Red Sea Corniche & Makkah Gate' },
      jed: { img: 'images/mosque.jpg', landmark: 'Red Sea Corniche & Makkah Gate' },
      hunza: { img: 'images/hunza.jpg', landmark: 'Karakoram Peaks & Alpine Valleys' },
      gilgit: { img: 'images/hunza.jpg', landmark: 'Karakoram Peaks & Alpine Valleys' },
      maldives: { img: 'images/hero-coast-wing.jpg', landmark: 'Overwater Villas & Turquoise Atolls' },
      mle: { img: 'images/hero-coast-wing.jpg', landmark: 'Overwater Villas & Turquoise Atolls' },
      kyoto: { img: 'images/hero-forest-wing.jpg', landmark: 'Imperial Temples & Arashiyama' },
      kix: { img: 'images/hero-forest-wing.jpg', landmark: 'Imperial Temples & Arashiyama' }
    };

    function mGetCityVisual(text) {
      const lower = (text || '').toLowerCase();
      for (const k of Object.keys(M_CITY_VISUALS)) {
        if (lower.includes(k)) return M_CITY_VISUALS[k];
      }
      return { img: 'images/dubai.jpg', landmark: 'Live Route & Destination Hub' };
    }

    const M_AIRPORT_CATALOG = {
      islamabad: { code: 'ISB', airport: 'ISB, Islamabad International Airport' },
      isb: { code: 'ISB', airport: 'ISB, Islamabad International Airport' },
      dubai: { code: 'DXB', airport: 'DXB, Dubai International Airport' },
      dxb: { code: 'DXB', airport: 'DXB, Dubai International Airport' },
      istanbul: { code: 'IST', airport: 'IST, Istanbul Airport' },
      ist: { code: 'IST', airport: 'IST, Istanbul Airport' },
      jeddah: { code: 'JED', airport: 'JED, King Abdulaziz International Airport' },
      jed: { code: 'JED', airport: 'JED, King Abdulaziz International Airport' },
      lahore: { code: 'LHE', airport: 'LHE, Allama Iqbal International Airport' },
      lhe: { code: 'LHE', airport: 'LHE, Allama Iqbal International Airport' },
      karachi: { code: 'KHI', airport: 'KHI, Jinnah International Airport' },
      khi: { code: 'KHI', airport: 'KHI, Jinnah International Airport' },
      maldives: { code: 'MLE', airport: 'MLE, Velana International Airport' },
      mle: { code: 'MLE', airport: 'MLE, Velana International Airport' },
      kyoto: { code: 'KIX', airport: 'KIX, Kansai International Airport' },
      kix: { code: 'KIX', airport: 'KIX, Kansai International Airport' }
    };

    function mParseAirport(val, fallbackCode, fallbackCity) {
      const m = (val || '').match(/^(.*?)\s*\(([^)]+)\)\s*$/);
      if (m) {
        const c = m[1].trim() || fallbackCity;
        const code = m[2].trim().toUpperCase();
        const cat = M_AIRPORT_CATALOG[code.toLowerCase()] || M_AIRPORT_CATALOG[c.toLowerCase()];
        return { city: c, code, airport: cat ? cat.airport : `${code}, ${c} International Airport` };
      }
      const clean = (val || '').trim();
      const cat = M_AIRPORT_CATALOG[clean.toLowerCase()];
      if (cat) return { city: clean, code: cat.code, airport: cat.airport };
      const code = (clean.slice(0, 3) || fallbackCode).toUpperCase();
      return { city: clean || fallbackCity, code, airport: `${code}, ${clean || fallbackCity} International Airport` };
    }

    const M_MULTI_CITY_PRESETS = [
      { from: 'Islamabad (ISB)', to: 'Dubai (DXB)', date: 'Sat, Nov 21' },
      { from: 'Dubai (DXB)', to: 'Istanbul (IST)', date: 'Tue, Nov 24' },
      { from: 'Istanbul (IST)', to: 'Jeddah (JED)', date: 'Fri, Nov 27' },
      { from: 'Jeddah (JED)', to: 'Maldives (MLE)', date: 'Mon, Nov 30' },
      { from: 'Maldives (MLE)', to: 'Kyoto (KIX)', date: 'Thu, Dec 03' },
      { from: 'Kyoto (KIX)', to: 'Islamabad (ISB)', date: 'Sun, Dec 06' }
    ];

    let mMultiCitySegments = [
      { ...M_MULTI_CITY_PRESETS[0] },
      { ...M_MULTI_CITY_PRESETS[1] }
    ];

    function renderMobileMultiCitySegments() {
      const list = document.getElementById('m-multicity-segments-list');
      const addBtn = document.getElementById('m-add-flight-btn');
      const addLabel = document.getElementById('m-add-flight-label');
      if (!list) return;

      const canRemove = mMultiCitySegments.length > 2;
      const canAdd = mMultiCitySegments.length < 6;

      list.innerHTML = mMultiCitySegments.map((seg, idx) => `
        <div class="p-2 rounded-lg bg-ice-mist border border-light-outline-variant flex flex-col gap-1.5 anim-stage-enter" data-m-seg-idx="${idx}">
          <div class="flex items-center justify-between">
            <span class="font-mono text-mono-sm text-logo-navy">FLIGHT ${idx + 1}</span>
            ${canRemove ? `<button type="button" onclick="removeMobileMultiCitySegment(${idx})" aria-label="Remove flight ${idx + 1}" class="text-light-on-surface-variant hover:text-logo-navy"><span class="material-symbols-outlined text-title-sm" aria-hidden="true">close</span></button>` : ''}
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            <label class="flex items-center gap-1 p-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
              <span class="material-symbols-outlined text-title-sm text-logo-cobalt shrink-0" aria-hidden="true">flight_takeoff</span>
              <input list="m-city-options" type="text" value="${seg.from}" oninput="updateMobileMultiCitySegment(${idx}, 'from', this.value)" aria-label="Flight ${idx + 1} from" class="w-full border-0 p-0 bg-transparent font-body text-body-sm text-logo-navy focus:ring-0">
            </label>
            <label class="flex items-center gap-1 p-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
              <span class="material-symbols-outlined text-title-sm text-logo-cobalt shrink-0" aria-hidden="true">flight_land</span>
              <input list="m-city-options" type="text" value="${seg.to}" oninput="updateMobileMultiCitySegment(${idx}, 'to', this.value)" aria-label="Flight ${idx + 1} to" class="w-full border-0 p-0 bg-transparent font-body text-body-sm text-logo-navy focus:ring-0">
            </label>
          </div>
          <label class="flex items-center gap-1.5 p-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
            <span class="material-symbols-outlined text-title-sm text-logo-cobalt shrink-0" aria-hidden="true">calendar_today</span>
            <input type="text" value="${seg.date}" oninput="updateMobileMultiCitySegment(${idx}, 'date', this.value)" aria-label="Flight ${idx + 1} date" class="w-full border-0 p-0 bg-transparent font-body text-body-sm text-logo-navy tabular-nums focus:ring-0">
          </label>
        </div>
      `).join('');

      if (addLabel) addLabel.textContent = canAdd ? `Add flight (${mMultiCitySegments.length}/6)` : 'Max 6 flights';
      if (addBtn) {
        addBtn.disabled = !canAdd;
        addBtn.classList.toggle('opacity-50', !canAdd);
      }
    }

    function addMobileMultiCitySegment() {
      if (mMultiCitySegments.length >= 6) return;
      const idx = mMultiCitySegments.length;
      const prevTo = mMultiCitySegments[idx - 1]?.to || 'Dubai (DXB)';
      const preset = M_MULTI_CITY_PRESETS[idx] || { from: prevTo, to: 'Istanbul (IST)', date: 'Mon, Dec 01' };
      mMultiCitySegments.push({ from: prevTo, to: preset.to === prevTo ? 'Istanbul (IST)' : preset.to, date: preset.date });
      renderMobileMultiCitySegments();
      syncMobileHeroCard();
    }

    function removeMobileMultiCitySegment(idx) {
      if (mMultiCitySegments.length <= 2) return;
      mMultiCitySegments.splice(idx, 1);
      renderMobileMultiCitySegments();
      syncMobileHeroCard();
    }

    function updateMobileMultiCitySegment(idx, field, val) {
      if (!mMultiCitySegments[idx]) return;
      mMultiCitySegments[idx][field] = val;
      syncMobileHeroCard();
    }

    function renderMobileMultiCityAnimation() {
      const svg = document.getElementById('m-svg-trip-multicity');
      const stepsEl = document.getElementById('m-mc-route-steps');
      if (!svg || !stepsEl) return;

      const cities = [];
      mMultiCitySegments.forEach((seg, i) => {
        const f = mParseAirport(seg.from, 'ISB', 'Islamabad');
        const t = mParseAirport(seg.to, 'DXB', 'Dubai');
        if (i === 0) cities.push(f);
        cities.push(t);
      });

      const n = cities.length;
      const startX = 24;
      const endX = 316;
      const stepX = n > 1 ? (endX - startX) / (n - 1) : 0;
      const points = cities.map((c, i) => ({
        ...c,
        x: Math.round(startX + i * stepX),
        y: i === 0 ? 78 : (i % 2 === 1 ? 42 : 68)
      }));

      let pathD = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1], p1 = points[i];
        pathD += ` Q ${Math.round((p0.x + p1.x) / 2)} ${Math.min(p0.y, p1.y) - 20}, ${p1.x} ${p1.y}`;
      }

      const nodesMarkup = points.map((p, i) => {
        const isEnd = i === 0 || i === points.length - 1;
        const fill = isEnd ? '#F5B700' : '#FFFFFF';
        return `
          <circle cx="${p.x}" cy="${p.y}" r="6" fill="${fill}" fill-opacity="0.28" class="anim-beacon"/>
          <circle cx="${p.x}" cy="${p.y}" r="3" fill="${fill}"/>
          <text x="${p.x}" y="${p.y + 18}" text-anchor="middle" fill="${fill}" font-family="Space Mono, monospace" font-size="9" font-weight="700">${p.code}</text>
        `;
      }).join('');

      svg.innerHTML = `
        <line x1="14" y1="96" x2="326" y2="96" stroke="#FFFFFF" stroke-opacity="0.15" stroke-dasharray="4 6"/>
        <path id="m-side-mc-path" d="${pathD}" stroke="#F5B700" stroke-width="2" class="anim-arc"/>
        ${nodesMarkup}
        <g>
          <path d="M-8 -4 L9 0 L-8 4 L-4 0 Z" fill="#F5B700"/>
          <animateMotion dur="${Math.max(5, mMultiCitySegments.length * 2)}s" repeatCount="indefinite" rotate="auto">
            <mpath href="#m-side-mc-path"/>
          </animateMotion>
        </g>
      `;

      stepsEl.innerHTML = mMultiCitySegments.map((seg, idx) => {
        const f = mParseAirport(seg.from, 'ISB', 'Islamabad');
        const t = mParseAirport(seg.to, 'DXB', 'Dubai');
        return `
          <div class="flex items-center justify-between px-2 py-1 rounded bg-light-on-primary/10 border border-light-on-primary/15">
            <span class="font-mono text-mono-sm text-logo-gold">L${idx + 1} · ${f.code} → ${t.code}</span>
            <span class="font-mono text-mono-sm text-light-on-primary/80">${seg.date}</span>
          </div>
        `;
      }).join('');
    }

    function setMobileTripMode(mode) {
      mActiveTripMode = mode;
      const singleRows = document.getElementById('m-single-trip-rows');
      const mcPanel = document.getElementById('m-multicity-panel');
      const depWrap = document.getElementById('m-depart-wrap');
      const retWrap = document.getElementById('m-return-wrap');
      const travWrap = document.getElementById('m-travelers-wrap');

      ['oneway', 'roundtrip'].forEach(m => {
        const el = document.getElementById('m-svg-trip-' + m);
        if (el) {
          if (m === mode) el.removeAttribute('hidden');
          else el.setAttribute('hidden', '');
        }
      });
      const mcAnim = document.getElementById('m-mc-anim-wrap');
      if (mcAnim) {
        if (mode === 'multicity') mcAnim.removeAttribute('hidden');
        else mcAnim.setAttribute('hidden', '');
      }

      if (singleRows && mcPanel) {
        if (mode === 'multicity') {
          singleRows.setAttribute('hidden', '');
          mcPanel.removeAttribute('hidden');
          renderMobileMultiCitySegments();
        } else {
          singleRows.removeAttribute('hidden');
          mcPanel.setAttribute('hidden', '');
        }
      }

      if (depWrap && retWrap && travWrap) {
        if (mode === 'roundtrip') {
          depWrap.removeAttribute('hidden');
          retWrap.removeAttribute('hidden');
          travWrap.classList.add('col-span-2');
        } else if (mode === 'multicity') {
          depWrap.setAttribute('hidden', '');
          retWrap.setAttribute('hidden', '');
          travWrap.classList.add('col-span-2');
        } else {
          depWrap.removeAttribute('hidden');
          retWrap.setAttribute('hidden', '');
          travWrap.classList.remove('col-span-2');
        }
      }
      syncMobileHeroCard();
    }

    function syncMobileHeroCard() {
      const icon = document.getElementById('m-card-radar-icon');
      const label = document.getElementById('m-card-radar-label');
      const badge = document.getElementById('m-card-radar-badge');
      const landmarkEl = document.getElementById('m-card-city-landmark');
      const mLeft = document.getElementById('m-card-meta-left');
      const mRight = document.getElementById('m-card-meta-right');
      const photo = document.getElementById('m-card-city-photo');
      if (!label) return;

      if (mActiveTab === 'flights') {
        const cabin = document.getElementById('m-cabin-select')?.value || 'Economy';
        const trav = document.getElementById('m-flight-travelers')?.value || '1 traveler';
        if (mActiveTripMode === 'multicity') {
          renderMobileMultiCityAnimation();
          const lastSeg = mMultiCitySegments[mMultiCitySegments.length - 1];
          const vis = mGetCityVisual(lastSeg?.to || '');
          if (photo) photo.src = vis.img;
          icon.textContent = 'radar';
          label.textContent = 'MULTI-CITY RADAR';
          badge.textContent = `${mMultiCitySegments.length} flights`;
          landmarkEl.textContent = mMultiCitySegments.map(s => mParseAirport(s.to, 'DXB', 'Dubai').city).join(' → ') + ' · ' + vis.landmark;
          mLeft.textContent = cabin + ' · ' + trav;
          mRight.textContent = `From PKR ${349 + (mMultiCitySegments.length - 1) * 260}`;
          return;
        }
        const oVal = document.getElementById('m-origin')?.value || 'Islamabad (ISB)';
        const dVal = document.getElementById('m-dest')?.value || 'Dubai (DXB)';
        const o = mParseAirport(oVal, 'ISB', 'Islamabad');
        const d = mParseAirport(dVal, 'DXB', 'Dubai');
        const vis = mGetCityVisual(dVal);
        if (photo) photo.src = vis.img;
        icon.textContent = 'radar';
        label.textContent = 'LIVE FLIGHT RADAR';
        badge.textContent = mActiveTripMode === 'roundtrip' ? 'Roundtrip' : 'One-way';
        landmarkEl.textContent = o.city + ' → ' + d.city + ' · ' + vis.landmark;
        mLeft.textContent = cabin + ' · ' + trav;
        mRight.textContent = mActiveTripMode === 'roundtrip' ? 'From PKR 649' : 'From PKR 349';
        const owF = document.getElementById('m-svg-ow-from');
        const owT = document.getElementById('m-svg-ow-to');
        const rtF = document.getElementById('m-svg-rt-from');
        const rtT = document.getElementById('m-svg-rt-to');
        if (owF) owF.textContent = o.code;
        if (owT) owT.textContent = d.code;
        if (rtF) rtF.textContent = o.code;
        if (rtT) rtT.textContent = d.code;
      } else if (mActiveTab === 'hotels') {
        const dest = document.getElementById('m-hotel-dest')?.value || 'Dubai Marina, UAE';
        const guests = document.getElementById('m-hotel-guests')?.value || '2 adults · 1 room';
        const vis = mGetCityVisual(dest);
        if (photo) photo.src = vis.img;
        icon.textContent = 'hotel';
        label.textContent = 'LIVE STAY RADAR';
        badge.textContent = 'Verified';
        landmarkEl.textContent = dest.split(',')[0] + ' · ' + vis.landmark;
        mLeft.textContent = guests;
        mRight.textContent = 'From PKR 189/nt';
      } else if (mActiveTab === 'visa') {
        const vFrom = document.getElementById('m-visa-from')?.value || 'Pakistan';
        const vTo = document.getElementById('m-visa-to')?.value || 'UAE';
        const vType = document.getElementById('m-visa-type')?.value || '30-day tourist';
        const vis = mGetCityVisual(vTo);
        if (photo) photo.src = vis.img;
        icon.textContent = 'verified_user';
        label.textContent = 'E-VISA TRACKER';
        badge.textContent = 'Express';
        landmarkEl.textContent = vFrom + ' → ' + vTo + ' · Digital Clearance';
        mLeft.textContent = vType;
        mRight.textContent = 'From PKR 149';
      } else if (mActiveTab === 'insurance') {
        const reg = document.getElementById('m-ins-region')?.value || 'Schengen, UAE & Worldwide';
        const dates = document.getElementById('m-ins-dates')?.value || 'Nov 21 – Dec 05';
        const vis = mGetCityVisual(reg);
        if (photo) photo.src = vis.img;
        icon.textContent = 'health_and_safety';
        label.textContent = 'TRIP PROTECTION';
        badge.textContent = 'Instant';
        landmarkEl.textContent = reg.split(',')[0] + ' · 24/7 Emergency Coverage';
        mLeft.textContent = dates;
        mRight.textContent = 'From PKR 49';
      }
    }

    function toggleMobileNav() {
      const d = document.getElementById('m-drawer');
      if (d.hasAttribute('hidden')) d.removeAttribute('hidden');
      else d.setAttribute('hidden', '');
    }

    function switchMobileSearch(tab) {
      mActiveTab = tab;
      document.querySelectorAll('.m-stab').forEach(b => {
        const active = b.id === 'm-tab-' + tab;
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.classList.toggle('border-logo-cobalt', active);
        b.classList.toggle('text-logo-navy', active);
        b.classList.toggle('border-transparent', !active);
        b.classList.toggle('text-light-on-surface-variant', !active);
        const ic = b.querySelector('.material-symbols-outlined');
        if (ic) ic.classList.toggle('text-logo-cobalt', active);
      });
      document.querySelectorAll('.m-spanel').forEach(p => {
        if (p.id === 'm-panel-' + tab) p.removeAttribute('hidden');
        else p.setAttribute('hidden', '');
      });
      ['flights', 'hotels', 'visa', 'insurance'].forEach(s => {
        const stage = document.getElementById('m-anim-stage-' + s);
        if (stage) {
          if (s === tab) stage.removeAttribute('hidden');
          else stage.setAttribute('hidden', '');
        }
      });
      syncMobileHeroCard();
    }

    function swapMobileAirports() {
      const o = document.getElementById('m-origin');
      const d = document.getElementById('m-dest');
      if (o && d) {
        const t = o.value;
        o.value = d.value;
        d.value = t;
        syncMobileHeroCard();
      }
    }

    function setMobileRadarRoute(route, dur, price) {
      document.getElementById('m-radar-info').textContent = dur + ' · ' + price;
      document.querySelectorAll('.m-radar-btn').forEach(b => {
        const isMe = b.textContent.trim() === route;
        b.classList.toggle('bg-logo-gold', isMe);
        b.classList.toggle('text-logo-navy', isMe);
        b.classList.toggle('bg-light-on-primary/15', !isMe);
        b.classList.toggle('text-light-on-primary', !isMe);
      });
    }

    let mSelectedUmrahIdx = 2;
    const M_UMRAH_LIGHT_CLASS = 'm-umrah-pkg-card shrink-0 w-[235px] cursor-pointer relative overflow-hidden bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm transition-all duration-300';
    const M_UMRAH_DARK_CLASS = 'm-umrah-pkg-card shrink-0 w-[235px] cursor-pointer relative overflow-hidden rounded-xl border border-logo-gold/40 bg-gradient-to-br from-logo-navy via-logo-navy to-logo-cobalt text-light-on-primary p-gutter-md flex flex-col justify-between gap-gutter-sm shadow-lg transition-all duration-300';
    const M_UMRAH_BTN_LIGHT_CLASS = 'umrah-btn px-gutter-md py-2 rounded-full border border-logo-cobalt text-logo-cobalt hover:bg-logo-cobalt hover:text-light-on-primary transition-colors duration-state-change font-label text-label-md';
    const M_UMRAH_BTN_DARK_CLASS = 'umrah-btn px-gutter-md py-2 rounded-full border border-logo-gold bg-logo-gold text-logo-navy transition-colors duration-state-change font-label text-label-md';
    const M_UMRAH_BADGE_LIGHT_MAP = {
      0: 'umrah-badge px-2.5 py-0.5 rounded-full bg-ice-tint text-logo-navy font-label text-label-sm',
      1: 'umrah-badge px-2.5 py-0.5 rounded-full bg-ice-tint text-logo-navy font-label text-label-sm',
      2: 'umrah-badge px-2.5 py-0.5 rounded-full bg-logo-gold/20 text-logo-navy font-label text-label-sm',
      3: 'umrah-badge px-2.5 py-0.5 rounded-full bg-ice-tint text-logo-navy font-label text-label-sm',
      4: 'umrah-badge px-2.5 py-0.5 rounded-full bg-logo-gold/20 text-logo-navy font-label text-label-sm'
    };

    function selectMobileUmrahPackage(idx) {
      mSelectedUmrahIdx = mSelectedUmrahIdx === idx ? null : idx;
      document.querySelectorAll('.m-umrah-pkg-card').forEach((card) => {
        const cardIdx = Number(card.dataset.mUmrahCard);
        const isSelected = cardIdx === mSelectedUmrahIdx;
        card.className = isSelected ? M_UMRAH_DARK_CLASS : M_UMRAH_LIGHT_CLASS;
        card.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

        const orbit = card.querySelector('.m-umrah-orbit');
        if (orbit) orbit.classList.toggle('hidden', !isSelected);

        const nights = card.querySelector('.umrah-nights');
        if (nights) {
          nights.classList.toggle('text-logo-gold', isSelected);
          nights.classList.toggle('text-logo-cobalt', !isSelected);
        }

        const badge = card.querySelector('.umrah-badge');
        if (badge) {
          badge.className = isSelected
            ? 'umrah-badge px-2.5 py-0.5 rounded-full bg-logo-gold text-logo-navy font-label text-label-sm'
            : (M_UMRAH_BADGE_LIGHT_MAP[cardIdx] || M_UMRAH_BADGE_LIGHT_MAP[0]);
        }

        const title = card.querySelector('.umrah-title');
        if (title) {
          title.classList.toggle('text-light-on-primary', isSelected);
          title.classList.toggle('text-logo-navy', !isSelected);
        }

        const desc = card.querySelector('.umrah-desc');
        if (desc) {
          desc.classList.toggle('text-light-on-primary/90', isSelected);
          desc.classList.toggle('text-light-on-surface-variant', !isSelected);
        }

        const footer = card.querySelector('.umrah-footer');
        if (footer) {
          footer.classList.toggle('border-light-on-primary/15', isSelected);
          footer.classList.toggle('border-light-outline-variant', !isSelected);
        }

        const fromEl = card.querySelector('.umrah-from');
        if (fromEl) {
          fromEl.classList.toggle('text-light-on-primary/85', isSelected);
          fromEl.classList.toggle('text-light-on-surface-variant', !isSelected);
        }

        const price = card.querySelector('.umrah-price');
        if (price) {
          price.classList.toggle('text-logo-gold', isSelected);
          price.classList.toggle('text-logo-navy', !isSelected);
        }

        const btn = card.querySelector('.umrah-btn');
        if (btn) {
          btn.className = isSelected ? M_UMRAH_BTN_DARK_CLASS : M_UMRAH_BTN_LIGHT_CLASS;
          btn.textContent = isSelected ? 'Selected' : 'Select';
        }
      });
    }
