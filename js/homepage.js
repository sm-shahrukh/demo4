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
        const hotelState = window.TD_HOTEL_FORMS?.getState('desktop');
        if (hotelState) {
          const info = hotelState.info;
          updateCardBackdrop(info.image);
          icon.textContent = 'hotel';
          label.textContent = 'LIVE HOTEL RADAR';
          badge.textContent = hotelState.nightsBadge;
          if (landmarkEl) landmarkEl.textContent = `${hotelState.dateRangeFull} · Verified Stays`;
          lCode.textContent = info.code;
          lSub.textContent = info.city;
          mid.textContent = '5★ Stays';
          rCode.textContent = 'PKR';
          rSub.textContent = 'Instant';
          mLeft.textContent = hotelState.occupancyText;
          mRight.textContent = `From ${hotelState.priceText}`;
        } else {
          const dest = 'Karachi, Pakistan';
          const dates = '15 Dec 2026 – 16 Dec 2026';
          const guests = '1 Room · 1 Adult';
          const vis = getCityVisual(dest);
          updateCardBackdrop(vis.img);
          icon.textContent = 'hotel';
          label.textContent = 'LIVE HOTEL RADAR';
          badge.textContent = '1 Night';
          if (landmarkEl) landmarkEl.textContent = `${dates} · Verified Stays`;
          lCode.textContent = 'KHI';
          lSub.textContent = dest.split(',')[0];
          mid.textContent = '5★ Stays';
          rCode.textContent = 'PKR';
          rSub.textContent = 'Instant';
          mLeft.textContent = guests;
          mRight.textContent = 'From PKR 59,296';
        }
      } else if (activeHeroTab === 'umrah') {
        const umrahState = window.TD_UMRAH_FORMS?.getState('desktop') || {
          from: 'Karachi',
          fromCode: 'KHI',
          dateLabel: "24 Nov '26",
          nights: 7,
          travelers: 1,
          transfers: true,
        };
        const vis = getCityVisual('Makkah');
        updateCardBackdrop(vis.img);
        icon.textContent = 'mosque';
        label.textContent = 'LIVE UMRAH RADAR';
        badge.textContent = `${umrahState.nights} Nights`;
        if (landmarkEl) {
          landmarkEl.textContent = `${umrahState.from} → Makkah & Madinah · ${umrahState.dateLabel}`;
        }
        lCode.textContent = umrahState.fromCode;
        lSub.textContent = umrahState.from;
        mid.textContent = `${umrahState.nights} Nights`;
        rCode.textContent = 'JED';
        rSub.textContent = 'Makkah / Madinah';
        mLeft.textContent = `${umrahState.travelers} Traveler${umrahState.travelers === 1 ? '' : 's'} · ${umrahState.transfers ? 'Transfers included' : 'No transfers'}`;
        mRight.textContent = 'From PKR 223,000';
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
        const insState = window.TD_INSURANCE_FORMS?.getState('desktop') || {
          coverFor: 'Individual',
          package: 'Single Trip',
          travelType: 'Schengen',
          regionCode: 'SCH',
          dateRange: "10 Dec – 11 Dec '26",
          specialCover: 'Regular',
        };
        updateCardBackdrop('images/family.jpg');
        icon.textContent = 'health_and_safety';
        label.textContent = 'LIVE COVER RADAR';
        badge.textContent = insState.package;
        if (landmarkEl) landmarkEl.textContent = `${insState.dateRange} · EFU Allianz`;
        lCode.textContent = insState.regionCode;
        lSub.textContent = insState.travelType;
        mid.textContent = 'USD 50K+';
        rCode.textContent = 'PDF';
        rSub.textContent = 'Instant';
        mLeft.textContent = `${insState.coverFor} · ${insState.specialCover}`;
        mRight.textContent = 'From PKR 83,950';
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
        const ic = t.querySelector('.material-symbols-outlined');
        if (ic) ic.classList.toggle('text-logo-cobalt', active);
      });
      document.querySelectorAll('.search-panel').forEach(p => {
        if (p.id === 'panel-' + tabName) p.removeAttribute('hidden');
        else p.setAttribute('hidden', '');
      });
      ['flights', 'hotels', 'umrah', 'visa', 'insurance'].forEach(s => {
        const stage = document.getElementById('anim-stage-' + s);
        if (stage) {
          if (s === tabName) stage.removeAttribute('hidden');
          else stage.setAttribute('hidden', '');
        }
      });
      if (tabName !== 'hotels') window.TD_HOTEL_FORMS?.closePopovers('desktop');
      if (tabName !== 'umrah') window.TD_UMRAH_FORMS?.closePopovers('desktop');
      if (tabName !== 'insurance') window.TD_INSURANCE_FORMS?.closePopovers('desktop');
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
        const hotelState = window.TD_HOTEL_FORMS?.getState('mobile');
        if (hotelState) {
          const info = hotelState.info;
          if (photo) photo.src = info.image;
          icon.textContent = 'hotel';
          label.textContent = 'LIVE HOTEL RADAR';
          badge.textContent = hotelState.nightsBadge;
          landmarkEl.textContent = `${info.city} · ${hotelState.dateRangeCompact}`;
          mLeft.textContent = hotelState.occupancyText;
          mRight.textContent = `${hotelState.priceText}+`;
        } else {
          const dest = 'Karachi, Pakistan';
          const guests = '1 Room · 1 Adult';
          const vis = mGetCityVisual(dest);
          if (photo) photo.src = vis.img;
          icon.textContent = 'hotel';
          label.textContent = 'LIVE HOTEL RADAR';
          badge.textContent = '1 Night';
          landmarkEl.textContent = `${dest.split(',')[0]} · 15 Dec – 16 Dec 2026`;
          mLeft.textContent = guests;
          mRight.textContent = 'PKR 59,296+';
        }
      } else if (mActiveTab === 'umrah') {
        const umrahState = window.TD_UMRAH_FORMS?.getState('mobile') || {
          from: 'Karachi',
          fromCode: 'KHI',
          dateLabel: "24 Nov '26",
          nights: 7,
          travelers: 1,
          transfers: true,
        };
        const vis = mGetCityVisual('Makkah');
        if (photo) photo.src = vis.img;
        icon.textContent = 'mosque';
        label.textContent = 'LIVE UMRAH RADAR';
        badge.textContent = `${umrahState.nights} Nights`;
        landmarkEl.textContent = `${umrahState.from} → Makkah & Madinah · ${umrahState.dateLabel}`;
        mLeft.textContent = `${umrahState.travelers} Traveler${umrahState.travelers === 1 ? '' : 's'} · ${umrahState.transfers ? 'Transfers' : 'No transfers'}`;
        mRight.textContent = 'From PKR 223,000+';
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
        const insState = window.TD_INSURANCE_FORMS?.getState('mobile') || {
          coverFor: 'Individual',
          package: 'Single Trip',
          travelType: 'Schengen',
          dateRange: "10 Dec – 11 Dec '26",
          specialCover: 'Regular',
        };
        if (photo) photo.src = 'images/family.jpg';
        icon.textContent = 'health_and_safety';
        label.textContent = 'LIVE COVER RADAR';
        badge.textContent = insState.package;
        landmarkEl.textContent = `${insState.travelType} · ${insState.dateRange}`;
        mLeft.textContent = `${insState.coverFor} · ${insState.specialCover}`;
        mRight.textContent = 'From PKR 83,950';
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
      ['flights', 'hotels', 'umrah', 'visa', 'insurance'].forEach(s => {
        const stage = document.getElementById('m-anim-stage-' + s);
        if (stage) {
          if (s === tab) stage.removeAttribute('hidden');
          else stage.setAttribute('hidden', '');
        }
      });
      if (tab !== 'hotels') window.TD_HOTEL_FORMS?.closePopovers('mobile');
      if (tab !== 'umrah') window.TD_UMRAH_FORMS?.closePopovers('mobile');
      if (tab !== 'insurance') window.TD_INSURANCE_FORMS?.closePopovers('mobile');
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

    /* ======================================================================
       Hotel search form inside the existing homepage
       ====================================================================== */
    (() => {
      'use strict';

      const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
      const NATIONALITIES = ['Pakistan', 'UAE', 'Saudi Arabia', 'United Kingdom', 'United States', 'Åland Islands'];
      const STAY_TYPES = ['all', 'hotels', 'resorts'];
      const DESTINATIONS = [
        { value: 'Karachi, Pakistan', city: 'Karachi', country: 'Pakistan', code: 'KHI', price: 59296, image: 'images/about-hotels.jpg' },
        { value: 'Dubai, UAE', city: 'Dubai', country: 'UAE', code: 'DXB', price: 82400, image: 'images/dubai.jpg' },
        { value: 'Istanbul, Türkiye', city: 'Istanbul', country: 'Türkiye', code: 'IST', price: 64150, image: 'images/istanbul.jpg' },
        { value: 'Jeddah, Saudi Arabia', city: 'Jeddah', country: 'Saudi Arabia', code: 'JED', price: 71900, image: 'images/mosque.jpg' },
        { value: 'Makkah, Saudi Arabia', city: 'Makkah', country: 'Saudi Arabia', code: 'JED', price: 78400, image: 'images/kaaba.jpg' },
        { value: 'Islamabad, Pakistan', city: 'Islamabad', country: 'Pakistan', code: 'ISB', price: 48900, image: 'images/islamabad.jpg' },
        { value: 'Maldives', city: 'Maldives', country: 'Maldives', code: 'MLE', price: 118500, image: 'images/hero-coast-wing.jpg' },
      ];

      function startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
      }

      function addDays(date, days) {
        const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        next.setDate(next.getDate() + days);
        return next;
      }

      function compareDates(a, b) {
        return startOfDay(a).getTime() - startOfDay(b).getTime();
      }

      function sameDay(a, b) {
        return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
      }

      function diffDays(start, end) {
        return Math.round((startOfDay(end) - startOfDay(start)) / 86400000);
      }

      function toISO(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      }

      function fromISO(value) {
        const parts = String(value || '').split('-').map(Number);
        if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) return null;
        return startOfDay(date);
      }

      function formatDisplay(date) {
        return `${String(date.getDate()).padStart(2, '0')} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
      }

      function formatLongDisplay(date) {
        return `${date.getDate()} ${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`;
      }

      function formatRangeCompact(start, end) {
        if (start.getFullYear() === end.getFullYear()) {
          return `${String(start.getDate()).padStart(2, '0')} ${MONTHS_SHORT[start.getMonth()]} – ${String(end.getDate()).padStart(2, '0')} ${MONTHS_SHORT[end.getMonth()]} ${end.getFullYear()}`;
        }
        return `${formatDisplay(start)} – ${formatDisplay(end)}`;
      }

      function formatMoney(value) {
        return `PKR ${Number(value).toLocaleString('en-US')}`;
      }

      function normalize(value) {
        return String(value || '').trim().toLowerCase();
      }

      function escapeHtml(value) {
        return String(value)
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')
          .replaceAll("'", '&#39;');
      }

      function getDestinationInfo(value) {
        const normalized = normalize(value);
        const match = DESTINATIONS.find((destination) => {
          const city = normalize(destination.city);
          const full = normalize(destination.value);
          const country = normalize(destination.country);
          return (
            full === normalized ||
            city === normalized ||
            (normalized && full.startsWith(normalized)) ||
            (normalized && normalized.startsWith(city)) ||
            (normalized.length >= 3 && country && normalized === country)
          );
        });
        if (match) return match;

        const city = String(value || '').split(',')[0].trim() || 'Karachi';
        const country = String(value || '').includes(',') ? String(value).split(',').slice(1).join(',').trim() : '';
        return {
          value,
          city,
          country,
          code: (city.replace(/[^a-z]/gi, '').slice(0, 3) || 'HTL').toUpperCase(),
          price: 59296,
          image: 'images/about-hotels.jpg',
        };
      }

      function filterDestinations(query) {
        const normalized = normalize(query);
        if (!normalized) return DESTINATIONS;
        return DESTINATIONS.map((destination, index) => {
          const city = normalize(destination.city);
          const country = normalize(destination.country);
          const code = normalize(destination.code);
          const full = normalize(destination.value);
          let score = null;
          if (city.startsWith(normalized)) score = 0;
          else if (full.startsWith(normalized)) score = 1;
          else if (city.includes(normalized)) score = 2;
          else if (code === normalized || code.startsWith(normalized)) score = 2;
          else if (country.includes(normalized) || full.includes(normalized)) score = 3;
          return score === null ? null : { destination, score, index };
        })
          .filter(Boolean)
          .sort((a, b) => a.score - b.score || a.index - b.index)
          .map((entry) => entry.destination);
      }

      function optionsMarkup(values, selected) {
        return values
          .map((value) => `<option value="${escapeHtml(value)}"${Number(value) === Number(selected) || value === selected ? ' selected' : ''}>${escapeHtml(value)}</option>`)
          .join('');
      }

      const actualToday = startOfDay(new Date());
      const designDate = startOfDay(new Date(2026, 11, 15));
      const MIN_DATE = actualToday > designDate ? actualToday : designDate;
      const DEFAULT_CHECKIN = MIN_DATE;
      const DEFAULT_CHECKOUT = addDays(DEFAULT_CHECKIN, 1);

      function createHotelFormController(root) {
        const mode = root.dataset.hfForm || 'desktop';
        const heroGrid = root.closest('.grid.grid-cols-12');
        const heroSection = root.closest('section');
        const state = {
          destination: 'Karachi, Pakistan',
          checkin: new Date(DEFAULT_CHECKIN),
          checkout: new Date(DEFAULT_CHECKOUT),
          nights: 1,
          stayType: 'all',
          rooms: [{ adults: 1, children: 0, nationality: 'Pakistan', expanded: true }],
          freeCancellation: true,
          openPopover: null,
          calendarView: { year: DEFAULT_CHECKIN.getFullYear(), month: DEFAULT_CHECKIN.getMonth() },
          suggestionIndex: -1,
          filteredSuggestions: [],
        };
        let suppressSuggestionOpen = false;

        const q = (selector) => root.querySelector(selector);
        const qa = (selector) => [...root.querySelectorAll(selector)];
        const dom = {
          form: root,
          destination: q('[data-hf-destination]'),
          suggestions: q('[data-hf-suggestions]'),
          nights: q('[data-hf-nights]'),
          stayRadios: qa('[data-hf-stay-type]'),
          freeCancellation: q('[data-hf-free-cancellation]'),
          error: q('[data-hf-error]'),
          date: {
            checkin: {
              control: q('[data-hf-date-control="checkin"]'),
              trigger: q('[data-hf-date-trigger="checkin"]'),
              calendar: q('[data-hf-calendar="checkin"]'),
              hidden: q('[data-hf-date-input="checkin"]'),
              label: q('[data-hf-date-label="checkin"]'),
            },
            checkout: {
              control: q('[data-hf-date-control="checkout"]'),
              trigger: q('[data-hf-date-trigger="checkout"]'),
              calendar: q('[data-hf-calendar="checkout"]'),
              hidden: q('[data-hf-date-input="checkout"]'),
              label: q('[data-hf-date-label="checkout"]'),
            },
          },
          roomsWrap: q('.td-hf-rooms-wrap'),
          roomsTrigger: q('[data-hf-rooms-trigger]'),
          roomsDrawer: q('[data-hf-rooms-drawer]'),
          roomsList: q('[data-hf-rooms-list]'),
          roomsSummary: q('[data-hf-rooms-summary]'),
          addRoomButton: q('[data-hf-add-room]'),
          addRoomLabel: q('[data-hf-add-room-label]'),
          roomsLimit: q('[data-hf-rooms-limit]'),
        };
        dom.destinationWrap = dom.destination.closest('.td-hf-relative');

        function getTotals() {
          return state.rooms.reduce(
            (totals, room) => ({
              adults: totals.adults + room.adults,
              children: totals.children + room.children,
            }),
            { adults: 0, children: 0 }
          );
        }

        function getRoomSummary() {
          const totals = getTotals();
          const guests = totals.adults + totals.children;
          const roomCount = state.rooms.length;
          return `${roomCount} Room${roomCount === 1 ? '' : 's'}, ${guests} Guest${guests === 1 ? '' : 's'} · ${state.rooms[0]?.nationality || 'Pakistan'}`;
        }

        function getOccupancyText() {
          const totals = getTotals();
          const roomCount = state.rooms.length;
          let text = `${roomCount} Room${roomCount === 1 ? '' : 's'} · ${totals.adults} Adult${totals.adults === 1 ? '' : 's'}`;
          if (totals.children > 0) text += `, ${totals.children} Child${totals.children === 1 ? '' : 'ren'}`;
          return text;
        }

        function getState() {
          return {
            destination: state.destination,
            info: getDestinationInfo(state.destination),
            checkin: toISO(state.checkin),
            checkout: toISO(state.checkout),
            nights: state.nights,
            nightsBadge: `${state.nights} Night${state.nights === 1 ? '' : 's'}`,
            dateRangeFull: `${formatDisplay(state.checkin)} – ${formatDisplay(state.checkout)}`,
            dateRangeCompact: formatRangeCompact(state.checkin, state.checkout),
            stayType: state.stayType,
            roomsSummary: getRoomSummary(),
            occupancyText: getOccupancyText(),
            priceText: formatMoney(getDestinationInfo(state.destination).price),
            freeCancellation: state.freeCancellation,
          };
        }

        function refreshPopoverLayer() {
          const open = Boolean(state.openPopover);
          if (heroGrid) heroGrid.classList.toggle('td-hf-hero-grid-open', open);
          if (heroSection) heroSection.classList.toggle('td-hf-hero-open', open);
          root.classList.toggle('td-hf-popover-open', open);
        }

        function closeSuggestions(returnFocus = false) {
          dom.suggestions.hidden = true;
          dom.destination.setAttribute('aria-expanded', 'false');
          dom.destination.removeAttribute('aria-activedescendant');
          if (state.openPopover === 'suggestions') {
            state.openPopover = null;
            refreshPopoverLayer();
          }
          if (returnFocus) dom.destination.focus();
        }

        function closeCalendars(returnFocusType = null) {
          ['checkin', 'checkout'].forEach((type) => {
            const control = dom.date[type];
            control.calendar.hidden = true;
            control.control.classList.remove('is-open');
            control.trigger.classList.remove('is-open');
            control.trigger.setAttribute('aria-expanded', 'false');
            if (returnFocusType === type) control.trigger.focus();
          });
          if (state.openPopover === 'calendar') {
            state.openPopover = null;
            refreshPopoverLayer();
          }
        }

        function closeRooms(returnFocus = false) {
          dom.roomsDrawer.hidden = true;
          dom.roomsTrigger.setAttribute('aria-expanded', 'false');
          dom.roomsWrap.classList.remove('is-open');
          dom.roomsTrigger.classList.remove('is-open');
          if (state.openPopover === 'rooms') {
            state.openPopover = null;
            refreshPopoverLayer();
          }
          if (returnFocus) dom.roomsTrigger.focus();
        }

        function closeAllPopovers() {
          closeSuggestions();
          closeCalendars();
          closeRooms();
        }

        function ensureNightsOption(nights) {
          dom.nights.querySelectorAll('option[data-custom-nights]').forEach((option) => {
            if (Number(option.value) !== nights) option.remove();
          });
          const exists = [...dom.nights.options].some((option) => Number(option.value) === nights);
          if (!exists) {
            const option = document.createElement('option');
            option.value = String(nights);
            option.dataset.customNights = 'true';
            option.textContent = `${nights} Night${nights === 1 ? '' : 's'}`;
            dom.nights.append(option);
          }
          dom.nights.value = String(nights);
        }

        function syncCard() {
          if (root.hidden) return;
          if (mode === 'desktop' && typeof window.syncHeroCard === 'function') window.syncHeroCard();
          if (mode === 'mobile' && typeof window.syncMobileHeroCard === 'function') window.syncMobileHeroCard();
        }

        function syncUI() {
          if (dom.destination.value !== state.destination) dom.destination.value = state.destination;
          dom.date.checkin.hidden.value = toISO(state.checkin);
          dom.date.checkout.hidden.value = toISO(state.checkout);
          dom.date.checkin.label.textContent = formatDisplay(state.checkin);
          dom.date.checkout.label.textContent = formatDisplay(state.checkout);
          ensureNightsOption(state.nights);
          dom.stayRadios.forEach((radio) => {
            radio.checked = radio.value === state.stayType;
          });
          dom.freeCancellation.checked = state.freeCancellation;
          dom.roomsSummary.textContent = getRoomSummary();
          const atLimit = state.rooms.length >= 4;
          dom.addRoomButton.disabled = atLimit;
          dom.addRoomLabel.textContent = atLimit ? '4 Rooms Added' : 'Add Room';
          dom.roomsLimit.textContent = atLimit ? 'Maximum 4 rooms' : 'Up to 4 rooms';
          syncCard();
        }

        function clearError() {
          dom.error.hidden = true;
          dom.error.textContent = '';
        }

        function showError(message, focusTarget) {
          dom.error.textContent = message;
          dom.error.hidden = false;
          focusTarget?.focus();
        }

        function renderRooms() {
          dom.roomsList.innerHTML = state.rooms
            .map((room, index) => {
              const expanded = room.expanded !== false;
              return `
                <section class="td-hf-room${expanded ? ' is-expanded' : ''}" data-hf-room-index="${index}">
                  <div class="td-hf-room__header">
                    <button class="td-hf-room__toggle" type="button" data-hf-toggle-room="${index}" aria-expanded="${expanded}">
                      <span class="material-symbols-outlined" aria-hidden="true">${expanded ? 'expand_less' : 'expand_more'}</span>
                      <span>Room ${index + 1}</span>
                    </button>
                    ${
                      state.rooms.length > 1
                        ? `<button class="td-hf-room__remove" type="button" data-hf-remove-room="${index}" aria-label="Remove Room ${index + 1}"><span class="material-symbols-outlined" aria-hidden="true">delete</span></button>`
                        : ''
                    }
                  </div>
                  <div class="td-hf-room__fields"${expanded ? '' : ' hidden'}>
                    <label class="td-hf-room__field">
                      <span>Adult(s)</span>
                      <select class="td-hf-select td-hf-select--room" data-hf-room-index="${index}" data-hf-room-field="adults" aria-label="Room ${index + 1} adults">
                        ${optionsMarkup([1, 2, 3, 4], room.adults)}
                      </select>
                    </label>
                    <label class="td-hf-room__field">
                      <span>Child(ren)</span>
                      <select class="td-hf-select td-hf-select--room" data-hf-room-index="${index}" data-hf-room-field="children" aria-label="Room ${index + 1} children">
                        ${optionsMarkup([0, 1, 2, 3], room.children)}
                      </select>
                    </label>
                    <label class="td-hf-room__field">
                      <span>Nationality</span>
                      <select class="td-hf-select td-hf-select--room" data-hf-room-index="${index}" data-hf-room-field="nationality" aria-label="Room ${index + 1} nationality">
                        ${NATIONALITIES.map((nationality) => `<option value="${escapeHtml(nationality)}"${nationality === room.nationality ? ' selected' : ''}>${escapeHtml(nationality)}</option>`).join('')}
                      </select>
                    </label>
                  </div>
                </section>
              `;
            })
            .join('');
        }

        function openRooms() {
          closeSuggestions();
          closeCalendars();
          state.openPopover = 'rooms';
          dom.roomsDrawer.hidden = false;
          dom.roomsTrigger.setAttribute('aria-expanded', 'true');
          dom.roomsWrap.classList.add('is-open');
          dom.roomsTrigger.classList.add('is-open');
          refreshPopoverLayer();
          window.requestAnimationFrame(() => {
            dom.roomsList.querySelector('select')?.focus({ preventScroll: true });
          });
        }

        function renderSuggestions() {
          const items = state.filteredSuggestions;
          dom.suggestions.innerHTML = items.length
            ? items
                .map(
                  (destination, index) => `
                    <button class="td-hf-suggestion${index === state.suggestionIndex ? ' is-active' : ''}" type="button" role="option" aria-selected="${index === state.suggestionIndex ? 'true' : 'false'}" data-hf-suggestion-index="${index}">
                      <span class="td-hf-suggestion__main">
                        <span class="material-symbols-outlined" aria-hidden="true">location_on</span>
                        <span class="td-hf-suggestion__copy">
                          <strong>${escapeHtml(destination.city)}</strong>
                          <small>${escapeHtml(destination.country)} · ${escapeHtml(destination.code)}</small>
                        </span>
                      </span>
                      <span class="td-hf-suggestion__price">From ${escapeHtml(formatMoney(destination.price))}</span>
                    </button>
                  `
                )
                .join('')
            : `<p class="td-hf-suggestion-empty">No saved destination matches “${escapeHtml(dom.destination.value)}”. You can still search this location.</p>`;
        }

        function openSuggestions() {
          closeRooms();
          closeCalendars();
          state.openPopover = 'suggestions';
          state.filteredSuggestions = filterDestinations(dom.destination.value);
          state.suggestionIndex = -1;
          renderSuggestions();
          dom.suggestions.hidden = false;
          dom.destination.setAttribute('aria-expanded', 'true');
          refreshPopoverLayer();
        }

        function setSuggestionActive(index) {
          if (!state.filteredSuggestions.length) return;
          const count = state.filteredSuggestions.length;
          state.suggestionIndex = (index + count) % count;
          dom.suggestions.querySelectorAll('.td-hf-suggestion').forEach((button, buttonIndex) => {
            const active = buttonIndex === state.suggestionIndex;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active) button.scrollIntoView({ block: 'nearest' });
          });
        }

        function chooseSuggestion(index) {
          const destination = state.filteredSuggestions[index];
          if (!destination) return;
          state.destination = destination.value;
          dom.destination.value = destination.value;
          closeSuggestions();
          clearError();
          syncUI();
          if (document.activeElement !== dom.destination) {
            suppressSuggestionOpen = true;
            dom.destination.focus();
            suppressSuggestionOpen = false;
          }
        }

        function renderCalendar(type) {
          const control = dom.date[type];
          const year = state.calendarView.year;
          const month = state.calendarView.month;
          const firstDay = new Date(year, month, 1);
          const daysInMonth = new Date(year, month + 1, 0).getDate();
          const leadingBlanks = firstDay.getDay();
          const totalCells = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7;
          const minMonth = new Date(MIN_DATE.getFullYear(), MIN_DATE.getMonth(), 1);
          const previousDisabled = compareDates(new Date(year, month, 1), minMonth) <= 0;
          let cells = '';
          for (let cell = 0; cell < totalCells; cell += 1) {
            const dayNumber = cell - leadingBlanks + 1;
            if (dayNumber < 1 || dayNumber > daysInMonth) {
              cells += '<span class="td-hf-calendar__blank" aria-hidden="true"></span>';
              continue;
            }
            const date = new Date(year, month, dayNumber);
            const iso = toISO(date);
            const disabled =
              compareDates(date, MIN_DATE) < 0 ||
              (type === 'checkout' && compareDates(date, state.checkin) <= 0);
            const selected = sameDay(date, state[type]);
            const inRange = compareDates(date, state.checkin) > 0 && compareDates(date, state.checkout) < 0;
            const classes = ['td-hf-calendar__day', selected ? 'is-selected' : '', inRange ? 'is-range' : '', sameDay(date, MIN_DATE) ? 'is-today' : '']
              .filter(Boolean)
              .join(' ');
            cells += `<button class="${classes}" type="button" data-hf-calendar-day="${iso}" aria-label="${formatLongDisplay(date)}" aria-selected="${selected ? 'true' : 'false'}"${disabled ? ' disabled' : ''}>${dayNumber}</button>`;
          }
          control.calendar.innerHTML = `
            <div class="td-hf-calendar__header">
              <button class="td-hf-calendar__nav" type="button" data-hf-calendar-nav="-1" aria-label="Previous month"${previousDisabled ? ' disabled' : ''}><span class="material-symbols-outlined" aria-hidden="true">chevron_left</span></button>
              <strong class="td-hf-calendar__title" aria-live="polite">${MONTHS_LONG[month]} ${year}</strong>
              <button class="td-hf-calendar__nav" type="button" data-hf-calendar-nav="1" aria-label="Next month"><span class="material-symbols-outlined" aria-hidden="true">chevron_right</span></button>
            </div>
            <div class="td-hf-calendar__weekdays" aria-hidden="true">${WEEKDAYS.map((day) => `<span class="td-hf-calendar__weekday">${day}</span>`).join('')}</div>
            <div class="td-hf-calendar__days" role="grid">${cells}</div>
          `;
        }

        function openCalendar(type) {
          closeRooms();
          closeSuggestions();
          closeCalendars();
          state.openPopover = 'calendar';
          state.calendarView = { year: state[type].getFullYear(), month: state[type].getMonth() };
          const control = dom.date[type];
          control.calendar.hidden = false;
          control.control.classList.add('is-open');
          control.trigger.classList.add('is-open');
          control.trigger.setAttribute('aria-expanded', 'true');
          refreshPopoverLayer();
          renderCalendar(type);
          window.requestAnimationFrame(() => {
            const selected =
              control.calendar.querySelector('.td-hf-calendar__day.is-selected:not(:disabled)') ||
              control.calendar.querySelector('.td-hf-calendar__day:not(:disabled)');
            selected?.focus({ preventScroll: true });
          });
        }

        function selectDate(type, iso) {
          const date = fromISO(iso);
          if (!date) return;
          if (type === 'checkin') {
            state.checkin = date;
            if (compareDates(state.checkout, state.checkin) <= 0) {
              state.checkout = addDays(state.checkin, state.nights);
            } else {
              state.nights = diffDays(state.checkin, state.checkout);
            }
          } else {
            if (compareDates(date, state.checkin) <= 0) return;
            state.checkout = date;
            state.nights = diffDays(state.checkin, state.checkout);
          }
          closeCalendars();
          clearError();
          syncUI();
        }

        function moveCalendar(delta) {
          if (state.openPopover !== 'calendar') return;
          const next = new Date(state.calendarView.year, state.calendarView.month + delta, 1);
          const minMonth = new Date(MIN_DATE.getFullYear(), MIN_DATE.getMonth(), 1);
          if (compareDates(next, minMonth) < 0) return;
          state.calendarView = { year: next.getFullYear(), month: next.getMonth() };
          renderCalendar(dom.date.checkin.calendar.hidden ? 'checkout' : 'checkin');
        }

        function handleCalendarKeyboard(event, type) {
          if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
          const focused = document.activeElement;
          if (!focused?.matches?.('[data-hf-calendar-day]')) return;
          event.preventDefault();
          const current = fromISO(focused.dataset.hfCalendarDay);
          if (!current) return;
          const delta = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : event.key === 'ArrowUp' ? -7 : 7;
          const next = addDays(current, delta);
          if (compareDates(next, MIN_DATE) < 0) return;
          if (next.getMonth() !== state.calendarView.month || next.getFullYear() !== state.calendarView.year) {
            state.calendarView = { year: next.getFullYear(), month: next.getMonth() };
            renderCalendar(type);
          }
          dom.date[type].calendar.querySelector(`[data-hf-calendar-day="${toISO(next)}"]:not(:disabled)`)?.focus();
        }

        function buildSearchParams() {
          const totals = getTotals();
          const params = new URLSearchParams();
          params.set('destination', state.destination.trim());
          params.set('checkin', toISO(state.checkin));
          params.set('checkout', toISO(state.checkout));
          params.set('nights', String(state.nights));
          params.set('stayType', state.stayType);
          params.set('rooms', String(state.rooms.length));
          params.set('adults', String(totals.adults));
          params.set('children', String(totals.children));
          params.set('nationality', state.rooms[0]?.nationality || 'Pakistan');
          params.set('roomConfig', JSON.stringify(state.rooms.map(({ adults, children, nationality }) => ({ adults, children, nationality }))));
          params.set('freeCancellation', state.freeCancellation ? '1' : '0');
          return params;
        }

        function submitSearch(event) {
          event.preventDefault();
          clearError();
          const destination = dom.destination.value.trim();
          if (!destination) {
            showError('Enter a destination, hotel, or location to search.', dom.destination);
            return;
          }
          if (compareDates(state.checkout, state.checkin) <= 0) {
            showError('Check-out date must be after your check-in date.', dom.date.checkout.trigger);
            return;
          }
          state.destination = destination;
          const params = buildSearchParams();
          const url = `hotel-listing.html?${params.toString()}`;
          const searchEvent = new CustomEvent('hotel-search', {
            bubbles: true,
            cancelable: true,
            detail: { url, params, mode },
          });
          if (dom.form.dispatchEvent(searchEvent)) window.location.assign(url);
        }

        function bindEvents() {
          dom.form.addEventListener('submit', submitSearch);
          dom.destination.addEventListener('focus', () => {
            if (!suppressSuggestionOpen) openSuggestions();
          });
          dom.destination.addEventListener('click', () => {
            if (!suppressSuggestionOpen) openSuggestions();
          });
          dom.destination.addEventListener('input', () => {
            state.destination = dom.destination.value;
            clearError();
            syncUI();
            openSuggestions();
          });
          dom.destination.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              if (dom.suggestions.hidden) openSuggestions();
              setSuggestionActive(state.suggestionIndex + 1);
            } else if (event.key === 'ArrowUp') {
              if (dom.suggestions.hidden) return;
              event.preventDefault();
              setSuggestionActive(state.suggestionIndex - 1);
            } else if (event.key === 'Enter' && !dom.suggestions.hidden && state.suggestionIndex >= 0) {
              event.preventDefault();
              chooseSuggestion(state.suggestionIndex);
            } else if (event.key === 'Escape' && !dom.suggestions.hidden) {
              event.preventDefault();
              closeSuggestions(true);
            }
          });
          dom.destinationWrap.addEventListener('focusout', (event) => {
            if (!dom.destinationWrap.contains(event.relatedTarget)) closeSuggestions();
          });
          dom.suggestions.addEventListener('pointerdown', (event) => event.preventDefault());
          dom.suggestions.addEventListener('click', (event) => {
            const option = event.target.closest('[data-hf-suggestion-index]');
            if (option) chooseSuggestion(Number(option.dataset.hfSuggestionIndex));
          });

          dom.nights.addEventListener('change', () => {
            state.nights = Math.max(1, Number(dom.nights.value) || 1);
            state.checkout = addDays(state.checkin, state.nights);
            clearError();
            syncUI();
          });

          ['checkin', 'checkout'].forEach((type) => {
            const control = dom.date[type];
            control.trigger.addEventListener('click', () => {
              if (state.openPopover === 'calendar' && !control.calendar.hidden) closeCalendars(type);
              else openCalendar(type);
            });
            control.calendar.addEventListener('click', (event) => {
              const nav = event.target.closest('[data-hf-calendar-nav]');
              if (nav) {
                event.stopPropagation();
                moveCalendar(Number(nav.dataset.hfCalendarNav));
                return;
              }
              const day = event.target.closest('[data-hf-calendar-day]');
              if (day && !day.disabled) selectDate(type, day.dataset.hfCalendarDay);
            });
            control.calendar.addEventListener('keydown', (event) => handleCalendarKeyboard(event, type));
          });

          dom.roomsTrigger.addEventListener('click', () => {
            if (state.openPopover === 'rooms') closeRooms(true);
            else openRooms();
          });
          dom.roomsList.addEventListener('change', (event) => {
            const select = event.target.closest('[data-hf-room-field]');
            if (!select) return;
            const room = state.rooms[Number(select.dataset.hfRoomIndex)];
            if (!room) return;
            if (select.dataset.hfRoomField === 'nationality') room.nationality = select.value;
            else room[select.dataset.hfRoomField] = Number(select.value);
            clearError();
            syncUI();
          });
          dom.roomsList.addEventListener('click', (event) => {
            const remove = event.target.closest('[data-hf-remove-room]');
            if (remove) {
              const index = Number(remove.dataset.hfRemoveRoom);
              if (state.rooms.length > 1) {
                state.rooms.splice(index, 1);
                renderRooms();
                syncUI();
              }
              return;
            }
            const toggle = event.target.closest('[data-hf-toggle-room]');
            if (toggle) {
              const room = state.rooms[Number(toggle.dataset.hfToggleRoom)];
              if (!room) return;
              room.expanded = room.expanded === false;
              renderRooms();
              syncUI();
              dom.roomsList.querySelector(`[data-hf-toggle-room="${toggle.dataset.hfToggleRoom}"]`)?.focus({ preventScroll: true });
            }
          });
          dom.roomsDrawer.addEventListener('click', (event) => event.stopPropagation());
          dom.addRoomButton.addEventListener('click', () => {
            if (state.rooms.length >= 4) return;
            state.rooms.push({
              adults: 2,
              children: 0,
              nationality: state.rooms[0]?.nationality || 'Pakistan',
              expanded: true,
            });
            renderRooms();
            syncUI();
            window.requestAnimationFrame(() => {
              dom.roomsList.querySelector(`[data-hf-room-index="${state.rooms.length - 1}"] select`)?.focus({ preventScroll: true });
            });
          });

          dom.stayRadios.forEach((radio) => {
            radio.addEventListener('change', () => {
              if (radio.checked) {
                state.stayType = radio.value;
                syncCard();
              }
            });
          });
          dom.freeCancellation.addEventListener('change', () => {
            state.freeCancellation = dom.freeCancellation.checked;
          });

          document.addEventListener('click', (event) => {
            if (state.openPopover === 'rooms' && !dom.roomsWrap.contains(event.target)) closeRooms();
            if (state.openPopover === 'suggestions' && !dom.destinationWrap.contains(event.target)) closeSuggestions();
            if (
              state.openPopover === 'calendar' &&
              !dom.date.checkin.control.contains(event.target) &&
              !dom.date.checkout.control.contains(event.target)
            ) {
              closeCalendars();
            }
          });

          document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape') return;
            if (state.openPopover === 'rooms') closeRooms(true);
            else if (state.openPopover === 'suggestions') closeSuggestions(true);
            else if (state.openPopover === 'calendar') {
              closeCalendars(dom.date.checkin.calendar.hidden ? 'checkout' : 'checkin');
            }
          });
        }

        function init() {
          renderRooms();
          syncUI();
          bindEvents();
        }

        return {
          mode,
          init,
          getState,
          closeAllPopovers,
          syncUI,
        };
      }

      function initHotelForms() {
        const controllers = {};
        const roots = document.querySelectorAll('[data-hf-form]');
        roots.forEach((root) => {
          const mode = root.dataset.hfForm;
          if (mode) controllers[mode] = createHotelFormController(root);
        });

        window.TD_HOTEL_FORMS = {
          getState(mode) {
            return controllers[mode]?.getState();
          },
          closePopovers(mode) {
            if (mode) controllers[mode]?.closeAllPopovers();
            else Object.values(controllers).forEach((controller) => controller.closeAllPopovers());
          },
          sync(mode) {
            if (mode) controllers[mode]?.syncUI();
            else Object.values(controllers).forEach((controller) => controller.syncUI());
          },
        };

        Object.values(controllers).forEach((controller) => controller.init());
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHotelForms, { once: true });
      } else {
        initHotelForms();
      }
    })();

    /* ======================================================================
       Umrah search form inside the existing homepage
       ====================================================================== */
    (() => {
      'use strict';

      const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const NIGHT_NOTES = {
        7: 'Short stay',
        10: 'Flexible stay',
        14: 'Two-week stay',
        21: 'Extended stay',
        28: 'Full four weeks',
      };
      const PAX_LIMITS = {
        adults: { min: 1, max: 9 },
        children: { min: 0, max: 9 },
        infants: { min: 0, max: 9 },
      };

      function parseISODate(value) {
        const parts = String(value || '').split('-').map(Number);
        if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) return null;
        return date;
      }

      function formatDateLabel(date) {
        if (!date) return 'Select date';
        return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} '${String(date.getFullYear()).slice(-2)}`;
      }

      function createUmrahFormController(root) {
        const mode = root.dataset.usForm || 'desktop';
        const heroGrid = root.closest('.grid.grid-cols-12');
        const heroSection = root.closest('section');
        const initialDate = root.querySelector('[data-us-date]')?.value || '2026-11-24';
        const initialOrigin = root.querySelector('[data-us-origin]')?.value || 'Karachi';
        const state = {
          origin: initialOrigin,
          date: initialDate,
          nights: 7,
          adults: 1,
          children: 0,
          infants: 0,
          transfers: root.querySelector('[data-us-transfers]')?.checked !== false,
          openPopover: null,
        };

        const q = (selector) => root.querySelector(selector);
        const qa = (selector) => [...root.querySelectorAll(selector)];
        const dom = {
          form: root,
          origin: q('[data-us-origin]'),
          originNote: q('[data-us-origin-note]'),
          date: q('[data-us-date]'),
          dateTrigger: q('[data-us-date-trigger]'),
          dateDisplay: q('[data-us-date-display]'),
          dateDay: q('[data-us-date-day]'),
          travelersWrap: q('.td-us-travelers-wrap'),
          travelersTrigger: q('[data-us-travelers-trigger]'),
          travelersDrawer: q('[data-us-travelers-drawer]'),
          travelersSummary: q('[data-us-travelers-summary]'),
          paxButtons: qa('[data-us-pax]'),
          paxValues: {
            adults: q('[data-us-pax-value="adults"]'),
            children: q('[data-us-pax-value="children"]'),
            infants: q('[data-us-pax-value="infants"]'),
          },
          nightButtons: qa('[data-us-nights]'),
          nightSummary: q('[data-us-night-summary]'),
          transfers: q('[data-us-transfers]'),
          submit: q('[data-us-submit]'),
          error: q('[data-us-error]'),
        };

        function getOriginInfo() {
          const option = dom.origin?.selectedOptions?.[0];
          const code = (option?.dataset.code || state.origin.slice(0, 3) || 'KHI').toUpperCase();
          const airport = option?.dataset.airport || `${code}, ${state.origin} International Airport`;
          return { code, airport };
        }

        function getTravelersTotal() {
          return state.adults + state.children + state.infants;
        }

        function getState() {
          const date = parseISODate(state.date);
          const info = getOriginInfo();
          return {
            from: state.origin,
            fromCode: info.code,
            airport: info.airport,
            departureDate: date ? state.date : '',
            dateLabel: formatDateLabel(date),
            month: date ? MONTHS_SHORT[date.getMonth()] : '',
            nights: Number(state.nights),
            nightNote: NIGHT_NOTES[Number(state.nights)] || '',
            adults: state.adults,
            children: state.children,
            infants: state.infants,
            travelers: getTravelersTotal(),
            transfers: state.transfers,
          };
        }

        function refreshPopoverLayer() {
          const open = state.openPopover === 'travelers';
          if (heroGrid) heroGrid.classList.toggle('td-hf-hero-grid-open', open);
          if (heroSection) heroSection.classList.toggle('td-hf-hero-open', open);
          root.classList.toggle('td-hf-popover-open', open);
        }

        function closeTravelers(returnFocus = false) {
          dom.travelersDrawer.hidden = true;
          dom.travelersTrigger.setAttribute('aria-expanded', 'false');
          dom.travelersWrap.classList.remove('is-open');
          dom.travelersTrigger.classList.remove('is-open');
          if (state.openPopover === 'travelers') {
            state.openPopover = null;
            refreshPopoverLayer();
          }
          if (returnFocus) dom.travelersTrigger.focus();
        }

        function openTravelers() {
          closeTravelers();
          state.openPopover = 'travelers';
          dom.travelersDrawer.hidden = false;
          dom.travelersTrigger.setAttribute('aria-expanded', 'true');
          dom.travelersWrap.classList.add('is-open');
          dom.travelersTrigger.classList.add('is-open');
          refreshPopoverLayer();
          window.requestAnimationFrame(() => {
            const target =
              dom.travelersDrawer.querySelector('[data-us-pax="adults"][data-us-delta="1"]') ||
              dom.travelersDrawer.querySelector('button:not(:disabled)');
            target?.focus({ preventScroll: true });
          });
        }

        function closeAllPopovers() {
          closeTravelers();
        }

        function syncCard() {
          if (root.hidden) return;
          if (mode === 'desktop' && typeof window.syncHeroCard === 'function') window.syncHeroCard();
          if (mode === 'mobile' && typeof window.syncMobileHeroCard === 'function') window.syncMobileHeroCard();
        }

        function syncUI() {
          if (dom.origin.value !== state.origin) dom.origin.value = state.origin;
          dom.originNote.textContent = getOriginInfo().airport;
          if (dom.date.value !== state.date) dom.date.value = state.date;
          const date = parseISODate(state.date);
          const dateLabel = formatDateLabel(date);
          if (dom.dateDisplay) dom.dateDisplay.textContent = dateLabel;
          if (dom.dateTrigger) {
            dom.dateTrigger.setAttribute('aria-label', `Choose travel date, currently ${dateLabel}`);
          }
          if (dom.dateDay) dom.dateDay.textContent = date ? WEEKDAYS_LONG[date.getDay()] : '';

          const total = getTravelersTotal();
          dom.travelersSummary.textContent = `${total} Traveler${total === 1 ? '' : 's'}`;
          ['adults', 'children', 'infants'].forEach((field) => {
            if (dom.paxValues[field]) dom.paxValues[field].textContent = String(state[field]);
          });
          dom.paxButtons.forEach((button) => {
            const field = button.dataset.usPax;
            const delta = Number(button.dataset.usDelta);
            const limits = PAX_LIMITS[field];
            if (!limits) return;
            button.disabled = delta < 0 ? state[field] <= limits.min : state[field] >= limits.max;
          });

          dom.nightButtons.forEach((button) => {
            const active = Number(button.dataset.usNights) === Number(state.nights);
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          if (dom.nightSummary) {
            const note = NIGHT_NOTES[Number(state.nights)] || '';
            dom.nightSummary.textContent = `${state.nights} Nights${note ? ` · ${note}` : ''}`;
          }
          dom.transfers.checked = state.transfers;
          syncCard();
        }

        function clearError() {
          dom.error.hidden = true;
          dom.error.textContent = '';
        }

        function showError(message, focusTarget) {
          dom.error.textContent = message;
          dom.error.hidden = false;
          focusTarget?.focus();
        }

        function buildSearchParams() {
          const info = getOriginInfo();
          const date = parseISODate(state.date);
          const params = new URLSearchParams();
          params.set('from', state.origin);
          params.set('fromCode', info.code);
          params.set('airport', info.airport);
          params.set('departureDate', state.date);
          params.set('month', date ? MONTHS_SHORT[date.getMonth()] : '');
          params.set('nights', String(state.nights));
          params.set('adults', String(state.adults));
          params.set('children', String(state.children));
          params.set('infants', String(state.infants));
          params.set('travelers', String(getTravelersTotal()));
          params.set('transfers', state.transfers ? '1' : '0');
          return params;
        }

        function submitSearch(event) {
          event.preventDefault();
          clearError();
          const info = getOriginInfo();
          if (!state.origin || !info.code) {
            showError('Select a departure city to search Umrah packages.', dom.origin);
            return;
          }
          if (!parseISODate(state.date)) {
            showError('Select a valid travel date to search Umrah packages.', dom.dateTrigger || dom.date);
            return;
          }
          if (!NIGHT_NOTES[Number(state.nights)]) {
            showError('Select the number of nights for your Umrah stay.', dom.nightButtons[0]);
            return;
          }
          if (state.adults < PAX_LIMITS.adults.min) {
            showError('At least one adult traveler is required.', dom.travelersTrigger);
            return;
          }

          const params = buildSearchParams();
          const url = `umrah-listing.html?${params.toString()}`;
          const searchEvent = new CustomEvent('umrah-search', {
            bubbles: true,
            cancelable: true,
            detail: { url, params, mode, state: getState() },
          });
          if (dom.form.dispatchEvent(searchEvent)) {
            closeTravelers();
            window.location.assign(url);
          }
        }

        function bindEvents() {
          dom.form.addEventListener('submit', submitSearch);
          dom.origin.addEventListener('change', () => {
            state.origin = dom.origin.value;
            clearError();
            syncUI();
          });
          dom.date.addEventListener('input', () => {
            state.date = dom.date.value;
            clearError();
            syncUI();
          });
          dom.date.addEventListener('change', () => {
            state.date = dom.date.value;
            clearError();
            syncUI();
          });
          dom.dateTrigger?.addEventListener('click', () => {
            if (typeof dom.date.showPicker === 'function') {
              try {
                dom.date.showPicker();
              } catch {
                dom.date.focus();
              }
              return;
            }
            dom.date.focus();
            dom.date.click();
          });

          dom.travelersTrigger.addEventListener('click', () => {
            if (state.openPopover === 'travelers' && !dom.travelersDrawer.hidden) closeTravelers();
            else openTravelers();
          });
          dom.travelersDrawer.addEventListener('click', (event) => event.stopPropagation());
          dom.paxButtons.forEach((button) => {
            button.addEventListener('click', () => {
              const field = button.dataset.usPax;
              const delta = Number(button.dataset.usDelta);
              const limits = PAX_LIMITS[field];
              if (!limits || !Number.isFinite(delta)) return;
              state[field] = Math.min(limits.max, Math.max(limits.min, state[field] + delta));
              clearError();
              syncUI();
            });
          });

          dom.nightButtons.forEach((button) => {
            button.addEventListener('click', () => {
              const nights = Number(button.dataset.usNights);
              if (!NIGHT_NOTES[nights]) return;
              state.nights = nights;
              clearError();
              syncUI();
            });
          });

          dom.transfers.addEventListener('change', () => {
            state.transfers = dom.transfers.checked;
            syncUI();
          });

          document.addEventListener('click', (event) => {
            if (state.openPopover === 'travelers' && !dom.travelersWrap.contains(event.target)) closeTravelers();
          });
          document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && state.openPopover === 'travelers') closeTravelers(true);
          });
        }

        function init() {
          syncUI();
          bindEvents();
        }

        return {
          mode,
          init,
          getState,
          closeAllPopovers,
          syncUI,
        };
      }

      function initUmrahForms() {
        const controllers = {};
        const roots = document.querySelectorAll('[data-us-form]');
        roots.forEach((root) => {
          const mode = root.dataset.usForm;
          if (mode) controllers[mode] = createUmrahFormController(root);
        });

        window.TD_UMRAH_FORMS = {
          getState(mode) {
            return controllers[mode]?.getState();
          },
          closePopovers(mode) {
            if (mode) controllers[mode]?.closeAllPopovers();
            else Object.values(controllers).forEach((controller) => controller.closeAllPopovers());
          },
          sync(mode) {
            if (mode) controllers[mode]?.syncUI();
            else Object.values(controllers).forEach((controller) => controller.syncUI());
          },
        };

        Object.values(controllers).forEach((controller) => controller.init());
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUmrahForms, { once: true });
      } else {
        initUmrahForms();
      }
    })();

    /* ======================================================================
       Insurance search form inside the existing homepage
       ====================================================================== */
    (() => {
      'use strict';

      const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const COVER_DESCRIPTIONS = {
        Regular: 'Standard travel cover',
        Student: 'Student travel cover',
        'Armed forces': 'Service cover',
        'Senior citizen': 'Senior medical cover',
        Doctors: 'Healthcare professional cover',
      };

      function parseISODate(value) {
        const parts = String(value || '').split('-').map(Number);
        if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) return null;
        return date;
      }

      function startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
      }

      function formatDateShort(date) {
        if (!date) return '';
        return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} '${String(date.getFullYear()).slice(-2)}`;
      }

      function formatDateRange(start, end) {
        if (!start || !end) return '';
        if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
          return `${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} – ${end.getDate()} ${MONTHS_SHORT[end.getMonth()]} '${String(end.getFullYear()).slice(-2)}`;
        }
        return `${formatDateShort(start)} – ${formatDateShort(end)}`;
      }

      function getRegionCode(travelType) {
        if (travelType === 'Schengen') return 'SCH';
        if (String(travelType).startsWith('Worldwide')) return 'WW';
        return 'ROW';
      }

      function createInsuranceFormController(root) {
        const mode = root.dataset.ifForm || 'desktop';
        const heroGrid = root.closest('.grid.grid-cols-12');
        const heroSection = root.closest('section');
        const checkedCover = root.querySelector('[data-if-cover]:checked')?.value || 'Individual';
        const state = {
          coverFor: checkedCover,
          package: root.querySelector('[data-if-package]')?.value || 'Single Trip',
          travelType: root.querySelector('[data-if-travel-type]')?.value || 'Schengen',
          dates: {
            dob: root.querySelector('[data-if-date="dob"]')?.value || '2008-12-10',
            start: root.querySelector('[data-if-date="start"]')?.value || '2026-12-10',
            end: root.querySelector('[data-if-date="end"]')?.value || '2026-12-11',
          },
          specialCover: 'Regular',
          specialCoverDescription: COVER_DESCRIPTIONS.Regular,
          approved: root.querySelector('[data-if-approved]')?.checked !== false,
          openPopover: null,
        };

        const q = (selector) => root.querySelector(selector);
        const qa = (selector) => [...root.querySelectorAll(selector)];
        const dom = {
          form: root,
          coverInputs: qa('[data-if-cover]'),
          package: q('[data-if-package]'),
          travelType: q('[data-if-travel-type]'),
          dateInputs: {
            dob: q('[data-if-date="dob"]'),
            start: q('[data-if-date="start"]'),
            end: q('[data-if-date="end"]'),
          },
          dateTriggers: {
            dob: q('[data-if-date-trigger="dob"]'),
            start: q('[data-if-date-trigger="start"]'),
            end: q('[data-if-date-trigger="end"]'),
          },
          dateDisplays: {
            dob: q('[data-if-date-display="dob"]'),
            start: q('[data-if-date-display="start"]'),
            end: q('[data-if-date-display="end"]'),
          },
          coverWrap: q('.td-if-cover-wrap'),
          coverTrigger: q('[data-if-cover-trigger]'),
          coverDrawer: q('[data-if-cover-drawer]'),
          coverSummary: q('[data-if-cover-summary]'),
          coverOptions: qa('[data-if-cover-option]'),
          approved: q('[data-if-approved]'),
          error: q('[data-if-error]'),
        };

        function getState() {
          const dob = parseISODate(state.dates.dob);
          const start = parseISODate(state.dates.start);
          const end = parseISODate(state.dates.end);
          return {
            coverFor: state.coverFor,
            package: state.package,
            travelType: state.travelType,
            regionCode: getRegionCode(state.travelType),
            dob: state.dates.dob,
            dobLabel: formatDateShort(dob),
            startDate: state.dates.start,
            endDate: state.dates.end,
            startLabel: formatDateShort(start),
            endLabel: formatDateShort(end),
            dateRange: formatDateRange(start, end),
            specialCover: state.specialCover,
            specialCoverDescription: state.specialCoverDescription,
            approved: state.approved,
            travellers: state.coverFor === 'Family' ? 3 : 1,
            children: state.coverFor === 'Family' ? 1 : 0,
          };
        }

        function refreshPopoverLayer() {
          const open = state.openPopover === 'cover';
          if (heroGrid) heroGrid.classList.toggle('td-hf-hero-grid-open', open);
          if (heroSection) heroSection.classList.toggle('td-hf-hero-open', open);
          root.classList.toggle('td-hf-popover-open', open);
        }

        function closeCover(returnFocus = false) {
          if (!dom.coverDrawer || !dom.coverTrigger) return;
          dom.coverDrawer.hidden = true;
          dom.coverTrigger.setAttribute('aria-expanded', 'false');
          dom.coverWrap?.classList.remove('is-open');
          dom.coverTrigger.classList.remove('is-open');
          if (state.openPopover === 'cover') {
            state.openPopover = null;
            refreshPopoverLayer();
          }
          if (returnFocus) dom.coverTrigger.focus();
        }

        function openCover() {
          if (!dom.coverDrawer || !dom.coverTrigger) return;
          closeCover();
          state.openPopover = 'cover';
          dom.coverDrawer.hidden = false;
          dom.coverTrigger.setAttribute('aria-expanded', 'true');
          dom.coverWrap?.classList.add('is-open');
          dom.coverTrigger.classList.add('is-open');
          refreshPopoverLayer();
          window.requestAnimationFrame(() => {
            const active =
              dom.coverDrawer.querySelector('.td-if-cover-option.is-active') ||
              dom.coverDrawer.querySelector('.td-if-cover-option');
            active?.focus({ preventScroll: true });
          });
        }

        function closeAllPopovers() {
          closeCover();
        }

        function syncCard() {
          if (root.hidden) return;
          if (mode === 'desktop' && typeof window.syncHeroCard === 'function') window.syncHeroCard();
          if (mode === 'mobile' && typeof window.syncMobileHeroCard === 'function') window.syncMobileHeroCard();
        }

        function syncUI() {
          dom.coverInputs.forEach((input) => {
            input.checked = input.value === state.coverFor;
          });
          if (dom.package.value !== state.package) dom.package.value = state.package;
          if (dom.travelType.value !== state.travelType) dom.travelType.value = state.travelType;

          ['dob', 'start', 'end'].forEach((type) => {
            const input = dom.dateInputs[type];
            if (input && input.value !== state.dates[type]) input.value = state.dates[type];
            const date = parseISODate(state.dates[type]);
            if (dom.dateDisplays[type]) dom.dateDisplays[type].textContent = formatDateShort(date);
            if (dom.dateTriggers[type]) {
              const label =
                type === 'dob'
                  ? 'date of birth'
                  : type === 'start'
                    ? 'cover start date'
                    : 'cover end date';
              dom.dateTriggers[type].setAttribute(
                'aria-label',
                `Choose ${label}, currently ${date ? formatDateShort(date) : 'not selected'}`,
              );
            }
          });

          dom.coverOptions.forEach((button) => {
            const active = button.dataset.ifCoverOption === state.specialCover;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          if (dom.coverSummary) {
            dom.coverSummary.textContent = `${state.specialCover} · ${state.specialCoverDescription}`;
          }
          if (dom.approved) dom.approved.checked = state.approved;
          syncCard();
        }

        function clearError() {
          if (!dom.error) return;
          dom.error.hidden = true;
          dom.error.textContent = '';
        }

        function showError(message, focusTarget) {
          if (!dom.error) return;
          dom.error.textContent = message;
          dom.error.hidden = false;
          focusTarget?.focus();
        }

        function buildSearchParams() {
          const current = getState();
          const params = new URLSearchParams();
          params.set('coverFor', current.coverFor);
          params.set('package', current.package);
          params.set('travelType', current.travelType);
          params.set('dob', current.dob);
          params.set('startDate', current.startDate);
          params.set('endDate', current.endDate);
          params.set('specialCover', current.specialCover);
          params.set('specialCoverDescription', current.specialCoverDescription);
          params.set('approved', current.approved ? '1' : '0');
          params.set('travellers', String(current.travellers));
          params.set('children', String(current.children));
          return params;
        }

        function submitSearch(event) {
          event.preventDefault();
          clearError();
          const dob = parseISODate(state.dates.dob);
          const start = parseISODate(state.dates.start);
          const end = parseISODate(state.dates.end);
          if (!dob) {
            showError('Select a valid date of birth to search insurance.', dom.dateTriggers.dob || dom.dateInputs.dob);
            return;
          }
          if (!start) {
            showError('Select a valid cover start date.', dom.dateTriggers.start || dom.dateInputs.start);
            return;
          }
          if (!end) {
            showError('Select a valid cover end date.', dom.dateTriggers.end || dom.dateInputs.end);
            return;
          }
          if (startOfDay(end) < startOfDay(start)) {
            showError('Cover end date must be on or after the start date.', dom.dateTriggers.end || dom.dateInputs.end);
            return;
          }
          if (startOfDay(dob) >= startOfDay(start)) {
            showError('Date of birth must be before the cover start date.', dom.dateTriggers.dob || dom.dateInputs.dob);
            return;
          }
          if (!COVER_DESCRIPTIONS[state.specialCover]) {
            showError('Select a special cover option to continue.', dom.coverTrigger);
            return;
          }

          const params = buildSearchParams();
          const url = `insurance-listing.html?${params.toString()}`;
          const searchEvent = new CustomEvent('insurance-search', {
            bubbles: true,
            cancelable: true,
            detail: { url, params, mode, state: getState() },
          });
          if (dom.form.dispatchEvent(searchEvent)) {
            closeCover();
            window.location.assign(url);
          }
        }

        function bindDateTrigger(type) {
          const trigger = dom.dateTriggers[type];
          const input = dom.dateInputs[type];
          if (!trigger || !input) return;
          trigger.addEventListener('click', () => {
            if (typeof input.showPicker === 'function') {
              try {
                input.showPicker();
              } catch {
                input.focus();
              }
              return;
            }
            input.focus();
            input.click();
          });
        }

        function bindEvents() {
          dom.form.addEventListener('submit', submitSearch);
          dom.coverInputs.forEach((input) => {
            input.addEventListener('change', () => {
              if (!input.checked) return;
              state.coverFor = input.value;
              clearError();
              syncUI();
            });
          });
          dom.package.addEventListener('change', () => {
            state.package = dom.package.value;
            clearError();
            syncUI();
          });
          dom.travelType.addEventListener('change', () => {
            state.travelType = dom.travelType.value;
            clearError();
            syncUI();
          });
          ['dob', 'start', 'end'].forEach((type) => {
            const input = dom.dateInputs[type];
            const update = () => {
              state.dates[type] = input.value;
              clearError();
              syncUI();
            };
            input.addEventListener('input', update);
            input.addEventListener('change', update);
            bindDateTrigger(type);
          });

          dom.approved.addEventListener('change', () => {
            state.approved = dom.approved.checked;
            syncUI();
          });

          dom.coverTrigger?.addEventListener('click', () => {
            if (state.openPopover === 'cover' && !dom.coverDrawer.hidden) closeCover();
            else openCover();
          });
          dom.coverDrawer?.addEventListener('click', (event) => event.stopPropagation());
          dom.coverOptions.forEach((button) => {
            button.addEventListener('click', () => {
              const value = button.dataset.ifCoverOption;
              if (!COVER_DESCRIPTIONS[value]) return;
              state.specialCover = value;
              state.specialCoverDescription =
                button.dataset.ifCoverDescription || COVER_DESCRIPTIONS[value];
              clearError();
              syncUI();
              if (button.closest('[data-if-cover-drawer]')) closeCover(true);
            });
          });

          document.addEventListener('click', (event) => {
            if (
              state.openPopover === 'cover' &&
              dom.coverWrap &&
              !dom.coverWrap.contains(event.target)
            ) {
              closeCover();
            }
          });
          document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && state.openPopover === 'cover') closeCover(true);
          });
        }

        function init() {
          syncUI();
          bindEvents();
        }

        return {
          mode,
          init,
          getState,
          closeAllPopovers,
          syncUI,
        };
      }

      function initInsuranceForms() {
        const controllers = {};
        const roots = document.querySelectorAll('[data-if-form]');
        roots.forEach((root) => {
          const mode = root.dataset.ifForm;
          if (mode) controllers[mode] = createInsuranceFormController(root);
        });

        window.TD_INSURANCE_FORMS = {
          getState(mode) {
            return controllers[mode]?.getState();
          },
          closePopovers(mode) {
            if (mode) controllers[mode]?.closeAllPopovers();
            else Object.values(controllers).forEach((controller) => controller.closeAllPopovers());
          },
          sync(mode) {
            if (mode) controllers[mode]?.syncUI();
            else Object.values(controllers).forEach((controller) => controller.syncUI());
          },
        };

        Object.values(controllers).forEach((controller) => controller.init());
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initInsuranceForms, { once: true });
      } else {
        initInsuranceForms();
      }
    })();

    (() => {
      function findSearchButton(root, excludedPanelSelector) {
        if (!root) return null;
        return [...root.querySelectorAll('button[type="button"]')].find((button) => {
          if (excludedPanelSelector && button.closest(excludedPanelSelector)) return false;
          return button.textContent.trim().toLowerCase().startsWith('search flights');
        }) || null;
      }

      function buildFlightListingUrl(mode) {
        const prefix = mode === 'mobile' ? 'm-' : '';
        const tripName = mode === 'mobile' ? 'mTripType' : 'tripType';
        const trip = document.querySelector(`input[name="${tripName}"]:checked`)?.value || 'oneway';
        const segmentRoot = document.getElementById(
          mode === 'mobile' ? 'm-multicity-segments-list' : 'multicity-segments-list'
        );
        const segmentFrom = segmentRoot?.querySelector('input[aria-label$="from"]')?.value?.trim();
        const segmentToList = segmentRoot ? [...segmentRoot.querySelectorAll('input[aria-label$="to"]')] : [];
        const segmentTo = segmentToList.at(-1)?.value?.trim();
        const segmentDate = segmentRoot?.querySelector('input[aria-label$="date"]')?.value?.trim();

        const valueOf = (id, fallback) => document.getElementById(id)?.value?.trim() || fallback;
        const from = trip === 'multicity'
          ? segmentFrom || 'Islamabad (ISB)'
          : valueOf(`${prefix}${mode === 'mobile' ? 'origin' : 'origin-input'}`, mode === 'mobile'
            ? valueOf('m-origin', 'Islamabad (ISB)')
            : valueOf('origin-input', 'Islamabad (ISB)'));
        const to = trip === 'multicity'
          ? segmentTo || 'Istanbul (IST)'
          : valueOf(`${prefix}${mode === 'mobile' ? 'dest' : 'dest-input'}`, mode === 'mobile'
            ? valueOf('m-dest', 'Dubai (DXB)')
            : valueOf('dest-input', 'Dubai (DXB)'));
        const depart = trip === 'multicity'
          ? segmentDate || 'Sat, Nov 21'
          : valueOf(`${prefix}flight-date`, 'Sat, Nov 21');
        const returnDate = valueOf(`${prefix}flight-return-date`, 'Thu, Nov 26');
        const travelers = valueOf(`${prefix}flight-travelers`, '1 traveler');
        const cabin = valueOf(`${prefix}cabin-select`, 'Economy');

        const params = new URLSearchParams();
        params.set('from', from);
        params.set('to', to);
        params.set('trip', trip);
        params.set('depart', depart);
        if (trip === 'roundtrip') params.set('return', returnDate);
        params.set('travelers', travelers);
        params.set('cabin', cabin);
        return `Flight Listing.html?${params.toString()}`;
      }

      function initFlightSearchNavigation() {
        const desktopRoot = document.getElementById('panel-flights');
        const mobileRoot = document.getElementById('m-panel-flights');
        const desktopButton = findSearchButton(desktopRoot, '#multicity-panel');
        const mobileButton = findSearchButton(mobileRoot, '#m-multicity-panel');

        desktopButton?.addEventListener('click', () => {
          window.location.assign(buildFlightListingUrl('desktop'));
        });
        mobileButton?.addEventListener('click', () => {
          window.location.assign(buildFlightListingUrl('mobile'));
        });
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFlightSearchNavigation, { once: true });
      } else {
        initFlightSearchNavigation();
      }
    })();
