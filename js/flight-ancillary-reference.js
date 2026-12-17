
    const MEALS = [
      { id: 'none', name: 'No Meal', desc: 'Continue without pre-ordered meal', price: 0, img: null },
      { id: 'veg', name: 'Vegetarian Meal', desc: 'Hot seasonal plate · 420 kcal', price: 1800, img: 'images/meal2.jpg' },
      { id: 'chicken', name: 'Chicken Rice', desc: 'Grilled spiced chicken · 540 kcal', price: 2200, img: 'images/meal1.jpg' },
      { id: 'sandwich', name: 'Chicken Sandwich', desc: 'Artisan sourdough · 380 kcal', price: 1500, img: 'images/meal3.jpg' },
      { id: 'fruit', name: 'Fresh Fruit Plate', desc: 'Chilled tropical cut · 190 kcal', price: 1200, img: 'images/meal4.jpg' },
      { id: 'biryani', name: 'Halal Lamb Biryani', desc: 'Saffron basmati · 610 kcal', price: 2600, img: 'images/meal1.jpg' },
      { id: 'salmon', name: 'Grilled Salmon & Herbs', desc: 'Lemon butter & greens · 490 kcal', price: 3200, img: 'images/meal2.jpg' },
      { id: 'vegan', name: 'Asian Vegan Bowl', desc: 'Sesame tofu & edamame · 410 kcal', price: 1950, img: 'images/meal2.jpg' },
      { id: 'panini', name: 'Smoked Turkey Panini', desc: 'Melted cheddar & pesto · 430 kcal', price: 1750, img: 'images/meal3.jpg' },
      { id: 'kids', name: 'Kids Mini Meal Box', desc: 'Pasta, fruit cup & juice · 350 kcal', price: 1400, img: 'images/meal6.jpg' },
      { id: 'gf_chicken', name: 'Gluten-Free Roast Chicken', desc: 'Herb potatoes & jus · 510 kcal', price: 2400, img: 'images/meal1.jpg' },
      { id: 'mezze', name: 'Mediterranean Mezze', desc: 'Hummus, pita & olives · 390 kcal', price: 2100, img: 'images/meal4.jpg' }
    ];

    const BAGGAGE = [
      { id: 'none', label: 'No Baggage', status: 'No Baggage', desc: 'Keep included 30 kg allowance', price: 0, filter: 'grayscale(1) opacity(0.55)' },
      { id: '5kg', label: '+ 5 KG Extra', status: 'Extra 5 KG Added', desc: 'Total 35 kg checked baggage', price: 4500, filter: 'hue-rotate(0deg) saturate(1.15)' },
      { id: '10kg', label: '+ 10 KG Extra', status: 'Extra 10 KG Added', desc: 'Total 40 kg checked baggage', price: 8000, filter: 'hue-rotate(45deg) saturate(1.3)' },
      { id: '15kg', label: '+ 15 KG Extra', status: 'Extra 15 KG Added', desc: 'Total 45 kg checked baggage', price: 11000, filter: 'hue-rotate(140deg) saturate(1.25)' },
      { id: '20kg', label: '+ 20 KG Extra', status: 'Extra 20 KG Added', desc: 'Total 50 kg checked baggage', price: 14000, filter: 'hue-rotate(195deg) saturate(1.3)' },
      { id: '25kg', label: '+ 25 KG Extra', status: 'Extra 25 KG Added', desc: 'Total 55 kg checked baggage', price: 17500, filter: 'hue-rotate(265deg) saturate(1.25)' },
      { id: '30kg', label: '+ 30 KG Extra', status: 'Extra 30 KG Added', desc: 'Total 60 kg checked baggage', price: 20500, filter: 'hue-rotate(95deg) saturate(1.25)' },
      { id: '35kg', label: '+ 35 KG Extra', status: 'Extra 35 KG Added', desc: 'Total 65 kg checked baggage', price: 23500, filter: 'hue-rotate(175deg) saturate(1.35)' },
      { id: '40kg', label: '+ 40 KG Extra', status: 'Extra 40 KG Added', desc: 'Total 70 kg checked baggage', price: 26500, filter: 'hue-rotate(305deg) saturate(1.25)' },
      { id: '50kg', label: '+ 50 KG Heavy', status: 'Extra 50 KG Added', desc: 'Total 80 kg checked baggage', price: 32000, filter: 'sepia(0.4) hue-rotate(12deg) saturate(1.45)' }
    ];

    const TAKEN_SEATS = new Set(['1A', '1F', '2C', '2D', '3B', '4E', '5A', '5B', '6D', '8C', '9F', '11A', '12D', '14B']);
    const EXTRA_LEG_ROWS = new Set([1, 2, 3, 8]);

    let activeTab = 'meals';
    let activePax = 'ali';
    const state = {
      ali: { name: 'Ali Khan', seat: null, seatPrice: 0, mealId: 'none', bagId: 'none' },
      sara: { name: 'Sara Khan', seat: null, seatPrice: 0, mealId: 'none', bagId: 'none' }
    };

    const fmtPKR = n => 'PKR ' + n.toLocaleString('en-US');

    function switchTab(tab) {
      activeTab = tab;
      ['meals', 'seats', 'baggage'].forEach(t => {
        const panel = document.getElementById('panel-' + t);
        const btn = document.getElementById('tab-' + t);
        const isOn = (t === tab);
        if (panel) panel.hidden = !isOn;
        if (btn) {
          btn.setAttribute('aria-selected', String(isOn));
          btn.className = isOn
            ? 'anc-tab py-2.5 px-4 rounded-lg bg-logo-navy text-light-on-primary shadow-sm flex items-center justify-center gap-2 font-label text-label-md transition-all'
            : 'anc-tab py-2.5 px-4 rounded-lg text-logo-navy hover:bg-ice-tint flex items-center justify-center gap-2 font-label text-label-md transition-all';
          const icon = btn.querySelector('.material-symbols-outlined');
          if (icon) icon.className = isOn ? 'material-symbols-outlined text-title-sm text-logo-gold' : 'material-symbols-outlined text-title-sm text-logo-cobalt';
        }
      });
    }

    function setActivePax(pax) {
      activePax = pax;
      const aliBtn = document.getElementById('pax-btn-ali');
      const saraBtn = document.getElementById('pax-btn-sara');
      if (aliBtn) {
        aliBtn.className = pax === 'ali'
          ? 'px-3.5 py-2 rounded-xl bg-logo-navy text-light-on-primary border-2 border-logo-navy flex items-center justify-between gap-2 text-left transition-all'
          : 'px-3.5 py-2 rounded-xl bg-ice-mist text-logo-navy border border-light-outline-variant hover:border-logo-cobalt flex items-center justify-between gap-2 text-left transition-all';
      }
      if (saraBtn) {
        saraBtn.className = pax === 'sara'
          ? 'px-3.5 py-2 rounded-xl bg-logo-navy text-light-on-primary border-2 border-logo-navy flex items-center justify-between gap-2 text-left transition-all'
          : 'px-3.5 py-2 rounded-xl bg-ice-mist text-logo-navy border border-light-outline-variant hover:border-logo-cobalt flex items-center justify-between gap-2 text-left transition-all';
      }
      document.getElementById('meals-active-name').textContent = state[pax].name;
      document.getElementById('seats-active-name').textContent = state[pax].name;
      document.getElementById('baggage-active-name').textContent = state[pax].name;
      renderAll();
    }

    function selectMeal(mealId) {
      state[activePax].mealId = mealId;
      mState[activePax].mealId = mealId;
      renderAll();
    }

    function selectBaggage(bagId) {
      state[activePax].bagId = bagId;
      mState[activePax].bagId = bagId;
      renderAll();
    }

    function selectSeat(code, row) {
      const other = activePax === 'ali' ? 'sara' : 'ali';
      const alertBox = document.getElementById('seat-alert');
      const alertMsg = document.getElementById('seat-alert-msg');
      if (TAKEN_SEATS.has(code)) {
        alertMsg.textContent = `Seat ${code} is already booked. Please pick an available seat.`;
        alertBox.hidden = false;
        return;
      }
      if (state[other].seat === code) {
        alertMsg.textContent = `Seat ${code} is already reserved by ${state[other].name}. Choose another seat for ${state[activePax].name}.`;
        alertBox.hidden = false;
        return;
      }
      alertBox.hidden = true;
      document.getElementById('continue-validation').hidden = true;
      state[activePax].seat = code;
      state[activePax].seatPrice = EXTRA_LEG_ROWS.has(row) ? 4500 : 0;
      mState[activePax].seat = code;
      mState[activePax].seatPrice = state[activePax].seatPrice;
      renderAll();
    }

    function renderMeals() {
      const grid = document.getElementById('meals-grid');
      const curMeal = state[activePax].mealId;
      grid.innerHTML = MEALS.map(m => {
        const sel = m.id === curMeal;
        return `
          <button type="button" onclick="selectMeal('${m.id}')" class="p-3 rounded-xl ${sel ? 'border-2 border-logo-cobalt bg-ice-tint shadow-sm' : 'border border-light-outline-variant hover:border-logo-cobalt bg-light-surface-container-lowest'} flex items-center gap-3 text-left transition-all">
            ${m.img
              ? `<img src="${m.img}" alt="${m.name}" class="w-16 h-16 rounded-lg object-cover shrink-0">`
              : `<div class="w-16 h-16 rounded-lg bg-ice-mist border border-light-outline-variant flex items-center justify-center shrink-0"><span class="material-symbols-outlined text-title-lg text-light-on-surface-variant">no_meals</span></div>`
            }
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <strong class="font-title text-title-sm text-logo-navy truncate">${m.name}</strong>
                ${sel ? `<span class="px-2 py-0.5 rounded-full bg-logo-navy text-logo-gold font-mono text-mono-sm font-bold shrink-0">Selected</span>` : ''}
              </div>
              <span class="text-body-sm text-light-on-surface-variant block truncate mt-0.5">${m.desc}</span>
              <strong class="font-mono text-mono-sm text-logo-cobalt block mt-1">${m.price === 0 ? 'PKR 0 (Included)' : fmtPKR(m.price)}</strong>
            </div>
          </button>
        `;
      }).join('');
    }

    function renderBaggage() {
      const grid = document.getElementById('baggage-grid');
      const curBag = state[activePax].bagId;
      grid.innerHTML = BAGGAGE.map(b => {
        const sel = b.id === curBag;
        return `
          <button type="button" onclick="selectBaggage('${b.id}')" class="p-3 rounded-xl ${sel ? 'border-2 border-logo-cobalt bg-ice-tint shadow-sm' : 'border border-light-outline-variant hover:border-logo-cobalt bg-light-surface-container-lowest'} flex items-center gap-3 text-left transition-all">
            <img src="images/ancillary-baggage.png" alt="${b.label}" style="filter: ${b.filter};" class="w-16 h-16 rounded-lg object-cover shrink-0 border border-light-outline-variant">
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <strong class="font-title text-title-sm text-logo-navy truncate">${b.label}</strong>
                ${sel ? `<span class="px-2 py-0.5 rounded-full bg-logo-navy text-logo-gold font-mono text-mono-sm font-bold shrink-0">${b.id === 'none' ? 'Selected' : b.status}</span>` : ''}
              </div>
              <span class="text-body-sm text-light-on-surface-variant block truncate mt-0.5">${b.desc}</span>
              <strong class="font-mono text-mono-sm text-logo-cobalt block mt-1">${b.price === 0 ? 'PKR 0 (Included)' : fmtPKR(b.price)}</strong>
            </div>
          </button>
        `;
      }).join('');
    }

    function renderSeats() {
      const grid = document.getElementById('seat-cabin-grid');
      const scrollTop = grid.scrollTop;
      const cols = ['A', 'B', 'C', '', 'D', 'E', 'F'];
      let html = '';
      for (let r = 1; r <= 14; r++) {
        html += `<div class="grid grid-cols-7 gap-2 items-center text-center font-mono text-mono-sm">`;
        cols.forEach(c => {
          if (!c) {
            html += `<span class="text-light-on-surface-variant font-bold text-mono-sm">${r}</span>`;
            return;
          }
          const code = r + c;
          const isAli = state.ali.seat === code;
          const isSara = state.sara.seat === code;
          const isTaken = TAKEN_SEATS.has(code);
          const isLeg = EXTRA_LEG_ROWS.has(r);
          const reserved = (isAli && activePax !== 'ali') || (isSara && activePax !== 'sara');

          if (isAli) {
            html += `<button type="button" data-seat="${code}" ${reserved ? 'disabled' : ''} onclick="selectSeat('${code}', ${r})" title="Selected by Ali Khan" class="py-1.5 rounded-t-lg rounded-b-sm bg-logo-navy text-light-on-primary border-b-4 border-logo-gold font-bold shadow-sm">${code}<span class="block text-[9px] leading-none text-logo-gold">AK</span></button>`;
          } else if (isSara) {
            html += `<button type="button" data-seat="${code}" ${reserved ? 'disabled' : ''} onclick="selectSeat('${code}', ${r})" title="Selected by Sara Khan" class="py-1.5 rounded-t-lg rounded-b-sm bg-logo-gold text-logo-navy border-b-4 border-logo-navy font-bold shadow-sm">${code}<span class="block text-[9px] leading-none text-logo-navy">SK</span></button>`;
          } else if (isTaken) {
            html += `<button type="button" disabled onclick="selectSeat('${code}', ${r})" title="Already booked" class="py-2 rounded-t-lg rounded-b-sm bg-light-surface-container-highest text-light-on-surface-variant border border-light-outline cursor-not-allowed opacity-60 line-through">${code}</button>`;
          } else if (isLeg) {
            html += `<button type="button" data-seat="${code}" onclick="selectSeat('${code}', ${r})" title="Extra Legroom · PKR 4,500" class="py-2 rounded-t-lg rounded-b-sm bg-ice-tint text-logo-cobalt border border-logo-cobalt border-b-4 hover:bg-logo-cobalt hover:text-white transition-colors">${code}</button>`;
          } else {
            html += `<button type="button" data-seat="${code}" onclick="selectSeat('${code}', ${r})" title="Available · Included (PKR 0)" class="py-2 rounded-t-lg rounded-b-sm bg-light-surface-container-lowest text-logo-navy border border-light-outline-variant border-b-4 hover:border-logo-cobalt transition-colors">${code}</button>`;
          }
        });
        html += `</div>`;
      }
      grid.innerHTML = html;
      grid.scrollTop = scrollTop;
    }

    function renderSummary() {
      let grand = 0;
      ['ali', 'sara'].forEach(key => {
        const p = state[key];
        const meal = MEALS.find(m => m.id === p.mealId) || MEALS[0];
        const bag = BAGGAGE.find(b => b.id === p.bagId) || BAGGAGE[0];
        const paxTotal = p.seatPrice + meal.price + bag.price;
        grand += paxTotal;

        document.getElementById(`sum-${key}-seat`).textContent = p.seat ? `${p.seat}${p.seatPrice ? ' (Extra Legroom)' : ''}` : 'Not selected';
        document.getElementById(`sum-${key}-meal`).textContent = meal.price > 0 ? `${meal.name} (${fmtPKR(meal.price)})` : 'No Meal';
        document.getElementById(`sum-${key}-bag`).textContent = bag.price > 0 ? `${bag.status} (${fmtPKR(bag.price)})` : 'No Baggage';
        document.getElementById(`sum-${key}-total`).textContent = fmtPKR(paxTotal);

        document.getElementById(`pax-pill-${key}`).textContent = `Seat: ${p.seat || 'None'} · ${meal.id === 'none' ? 'No Meal' : meal.name}`;
        document.getElementById(`meal-status-${key}`).textContent = `${p.name} – ${meal.name}`;
        document.getElementById(`bag-status-${key}`).textContent = `${p.name} – ${bag.status}`;
      });

      document.getElementById('sum-grand-total').textContent = fmtPKR(grand);
      const badge = document.getElementById('seats-tab-badge');
      if (state.ali.seat && (ancillaryPassengerCount === 1 || state.sara.seat)) {
        badge.textContent = ancillaryPassengerCount === 1 ? `${state.ali.seat} ✓` : `${state.ali.seat} & ${state.sara.seat} ✓`;
        badge.className = 'px-2 py-0.5 rounded-full bg-logo-gold text-logo-navy font-mono text-mono-sm';
      } else {
        badge.textContent = 'Required';
        badge.className = 'px-2 py-0.5 rounded-full bg-logo-gold text-logo-navy font-mono text-mono-sm';
      }
    }

    function handleContinue() {
      const missing = [];
      if (!state.ali.seat) missing.push('Ali Khan');
      if (ancillaryPassengerCount > 1 && !state.sara.seat) missing.push('Sara Khan');
      const box = document.getElementById('continue-validation');
      const msg = document.getElementById('continue-validation-msg');
      if (ancillaryPassengerCount > 2) {
        msg.textContent = 'This selection screen currently supports up to two travellers. Please return to the passenger manifest.';
        box.hidden = false;
        return;
      }
      if (missing.length) {
        msg.textContent = `Seat selection is mandatory: please select a seat for ${missing.join(' and ')} before continuing.`;
        box.hidden = false;
        switchTab('seats');
        setActivePax(!state.ali.seat ? 'ali' : 'sara');
        return;
      }
      box.hidden = true;
      window.location.href = ancillaryPaymentUrl(state, MEALS, BAGGAGE);
    }

    function renderAll() {
      renderMeals();
      renderSeats();
      renderBaggage();
      renderSummary();
    }

    renderAll();
  

    const MMEALS = [
      { id: 'none', name: 'No Meal', price: 0, img: null },
      { id: 'veg', name: 'Vegetarian Meal', price: 1800, img: 'images/meal2.jpg' },
      { id: 'chicken', name: 'Chicken Rice', price: 2200, img: 'images/meal1.jpg' },
      { id: 'sandwich', name: 'Chicken Sandwich', price: 1500, img: 'images/meal3.jpg' },
      { id: 'fruit', name: 'Fresh Fruit Plate', price: 1200, img: 'images/meal4.jpg' },
      { id: 'biryani', name: 'Lamb Biryani', price: 2600, img: 'images/meal1.jpg' },
      { id: 'salmon', name: 'Grilled Salmon', price: 3200, img: 'images/meal2.jpg' },
      { id: 'vegan', name: 'Asian Vegan Bowl', price: 1950, img: 'images/meal2.jpg' },
      { id: 'panini', name: 'Turkey Panini', price: 1750, img: 'images/meal3.jpg' },
      { id: 'kids', name: 'Kids Meal Box', price: 1400, img: 'images/meal6.jpg' },
      { id: 'gf_chicken', name: 'GF Roast Chicken', price: 2400, img: 'images/meal1.jpg' },
      { id: 'mezze', name: 'Med Mezze Plate', price: 2100, img: 'images/meal4.jpg' }
    ];
    const MBAG = [
      { id: 'none', label: 'No Baggage', status: 'No Baggage', price: 0, filter: 'grayscale(1) opacity(0.55)' },
      { id: '5kg', label: '+ 5 KG', status: 'Extra 5 KG Added', price: 4500, filter: 'hue-rotate(0deg) saturate(1.15)' },
      { id: '10kg', label: '+ 10 KG', status: 'Extra 10 KG Added', price: 8000, filter: 'hue-rotate(45deg) saturate(1.3)' },
      { id: '15kg', label: '+ 15 KG', status: 'Extra 15 KG Added', price: 11000, filter: 'hue-rotate(140deg) saturate(1.25)' },
      { id: '20kg', label: '+ 20 KG', status: 'Extra 20 KG Added', price: 14000, filter: 'hue-rotate(195deg) saturate(1.3)' },
      { id: '25kg', label: '+ 25 KG', status: 'Extra 25 KG Added', price: 17500, filter: 'hue-rotate(265deg) saturate(1.25)' },
      { id: '30kg', label: '+ 30 KG', status: 'Extra 30 KG Added', price: 20500, filter: 'hue-rotate(95deg) saturate(1.25)' },
      { id: '35kg', label: '+ 35 KG', status: 'Extra 35 KG Added', price: 23500, filter: 'hue-rotate(175deg) saturate(1.35)' },
      { id: '40kg', label: '+ 40 KG', status: 'Extra 40 KG Added', price: 26500, filter: 'hue-rotate(305deg) saturate(1.25)' },
      { id: '50kg', label: '+ 50 KG', status: 'Extra 50 KG Added', price: 32000, filter: 'sepia(0.4) hue-rotate(12deg) saturate(1.45)' }
    ];
    const MTAKEN = new Set(['1A', '1F', '2C', '3B', '5A', '6D', '8C', '9F', '11A']);
    const MLEG = new Set([1, 2, 3, 8]);
    let mTab = 'meals', mPax = 'ali';
    const mState = {
      ali: { name: 'Ali Khan', seat: null, seatPrice: 0, mealId: 'none', bagId: 'none' },
      sara: { name: 'Sara Khan', seat: null, seatPrice: 0, mealId: 'none', bagId: 'none' }
    };
    const mFmt = n => 'PKR ' + n.toLocaleString('en-US');

    function mSwitchTab(tab) {
      mTab = tab;
      ['meals', 'seats', 'baggage'].forEach(t => {
        document.getElementById('mpanel-' + t).hidden = (t !== tab);
        const btn = document.getElementById('mtab-' + t);
        const on = (t === tab);
        btn.setAttribute('aria-selected', String(on));
        btn.className = on
          ? 'py-2 px-2 rounded-lg bg-logo-navy text-light-on-primary font-label text-label-sm flex items-center justify-center gap-1 transition-all'
          : 'py-2 px-2 rounded-lg text-logo-navy font-label text-label-sm flex items-center justify-center gap-1 transition-all';
        const ic = btn.querySelector('.material-symbols-outlined');
        if (ic) ic.className = on ? 'material-symbols-outlined text-title-sm text-logo-gold' : 'material-symbols-outlined text-title-sm text-logo-cobalt';
      });
    }

    function mSetActivePax(p) {
      mPax = p;
      document.getElementById('mpax-btn-ali').className = p === 'ali' ? 'p-2 rounded-xl bg-logo-navy text-light-on-primary border-2 border-logo-navy text-left transition-all' : 'p-2 rounded-xl bg-ice-mist text-logo-navy border border-light-outline-variant text-left transition-all';
      document.getElementById('mpax-btn-sara').className = p === 'sara' ? 'p-2 rounded-xl bg-logo-navy text-light-on-primary border-2 border-logo-navy text-left transition-all' : 'p-2 rounded-xl bg-ice-mist text-logo-navy border border-light-outline-variant text-left transition-all';
      document.getElementById('mmeals-active').textContent = mState[p].name;
      document.getElementById('mseats-active').textContent = mState[p].name;
      document.getElementById('mbag-active').textContent = mState[p].name;
      mRenderAll();
    }

    function mSelectMeal(id) { mState[mPax].mealId = id; state[mPax].mealId = id; mRenderAll(); }
    function mSelectBag(id) { mState[mPax].bagId = id; state[mPax].bagId = id; mRenderAll(); }
    function mSelectSeat(code, r) {
      const other = mPax === 'ali' ? 'sara' : 'ali';
      const box = document.getElementById('mseat-alert');
      const msg = document.getElementById('mseat-alert-msg');
      if (MTAKEN.has(code)) { msg.textContent = `Seat ${code} is already booked.`; box.hidden = false; return; }
      if (mState[other].seat === code) { msg.textContent = `Seat ${code} is already selected by ${mState[other].name}.`; box.hidden = false; return; }
      box.hidden = true;
      document.getElementById('mcontinue-err').hidden = true;
      mState[mPax].seat = code;
      mState[mPax].seatPrice = MLEG.has(r) ? 4500 : 0;
      state[mPax].seat = code;
      state[mPax].seatPrice = mState[mPax].seatPrice;
      mRenderAll();
    }

    function mRenderAll() {
      const curM = mState[mPax].mealId;
      document.getElementById('mmeals-grid').innerHTML = MMEALS.map(m => {
        const sel = m.id === curM;
        return `<button type="button" onclick="mSelectMeal('${m.id}')" class="rounded-xl ${sel ? 'border-2 border-logo-cobalt bg-ice-tint' : 'border border-light-outline-variant bg-light-surface-container-lowest'} overflow-hidden text-left transition-all">
          ${m.img ? `<img src="${m.img}" alt="${m.name}" class="w-full h-16 object-cover">` : `<div class="w-full h-16 bg-ice-mist flex items-center justify-center"><span class="material-symbols-outlined text-title-lg text-light-on-surface-variant">no_meals</span></div>`}
          <div class="p-2">
            <strong class="block text-logo-navy text-body-sm truncate">${m.name}</strong>
            <div class="flex items-center justify-between gap-1 mt-0.5">
              <span class="font-mono text-mono-sm text-logo-cobalt">${m.price === 0 ? 'PKR 0' : mFmt(m.price)}</span>
              ${sel ? `<span class="px-1.5 py-0.5 rounded bg-logo-navy text-logo-gold font-mono text-[10px]">Selected</span>` : ''}
            </div>
          </div>
        </button>`;
      }).join('');

      const curB = mState[mPax].bagId;
      document.getElementById('mbag-grid').innerHTML = MBAG.map(b => {
        const sel = b.id === curB;
        return `<button type="button" onclick="mSelectBag('${b.id}')" class="rounded-xl ${sel ? 'border-2 border-logo-cobalt bg-ice-tint' : 'border border-light-outline-variant bg-light-surface-container-lowest'} overflow-hidden text-left transition-all">
          <img src="images/ancillary-baggage.png" alt="${b.label}" style="filter: ${b.filter};" class="w-full h-16 object-cover">
          <div class="p-2">
            <strong class="block text-logo-navy text-body-sm truncate">${b.label}</strong>
            <div class="flex items-center justify-between gap-1 mt-0.5">
              <span class="font-mono text-mono-sm text-logo-cobalt">${b.price === 0 ? 'PKR 0' : mFmt(b.price)}</span>
              ${sel ? `<span class="px-1.5 py-0.5 rounded bg-logo-navy text-logo-gold font-mono text-mono-sm">${b.id === 'none' ? 'Selected' : b.status}</span>` : ''}
            </div>
          </div>
        </button>`;
      }).join('');

      const seatGrid = document.getElementById('mseat-cabin-grid');
      const seatScrollTop = seatGrid.scrollTop;
      const cols = ['A', 'B', 'C', '', 'D', 'E', 'F'];
      let sh = '';
      for (let r = 1; r <= 12; r++) {
        sh += `<div class="grid grid-cols-7 gap-1 items-center text-center font-mono text-mono-sm">`;
        cols.forEach(c => {
          if (!c) { sh += `<span class="text-light-on-surface-variant font-bold">${r}</span>`; return; }
          const code = r + c;
          if (mState.ali.seat === code) sh += `<button type="button" data-seat="${code}" ${mPax !== 'ali' ? 'disabled' : ''} onclick="mSelectSeat('${code}',${r})" title="Selected by Ali Khan" class="py-1.5 rounded-t bg-logo-navy text-white border-b-2 border-logo-gold font-bold">${code}</button>`;
          else if (mState.sara.seat === code) sh += `<button type="button" data-seat="${code}" ${mPax !== 'sara' ? 'disabled' : ''} onclick="mSelectSeat('${code}',${r})" title="Selected by Sara Khan" class="py-1.5 rounded-t bg-logo-gold text-logo-navy border-b-2 border-logo-navy font-bold">${code}</button>`;
          else if (MTAKEN.has(code)) sh += `<button type="button" disabled class="py-1.5 rounded-t bg-light-surface-container-highest text-light-on-surface-variant border border-light-outline opacity-60 line-through">${code}</button>`;
          else if (MLEG.has(r)) sh += `<button type="button" data-seat="${code}" onclick="mSelectSeat('${code}',${r})" class="py-1.5 rounded-t bg-ice-tint text-logo-cobalt border border-logo-cobalt">${code}</button>`;
          else sh += `<button type="button" data-seat="${code}" onclick="mSelectSeat('${code}',${r})" class="py-1.5 rounded-t bg-light-surface-container-lowest text-logo-navy border border-light-outline-variant">${code}</button>`;
        });
        sh += `</div>`;
      }
      seatGrid.innerHTML = sh;
      seatGrid.scrollTop = seatScrollTop;

      let grand = 0;
      ['ali', 'sara'].forEach(k => {
        const p = mState[k];
        const m = MMEALS.find(x => x.id === p.mealId) || MMEALS[0];
        const b = MBAG.find(x => x.id === p.bagId) || MBAG[0];
        const tot = p.seatPrice + m.price + b.price;
        grand += tot;
        document.getElementById(`mpax-pill-${k}`).textContent = `Seat: ${p.seat || 'None'}`;
        document.getElementById(`msum-${k}-tot`).textContent = mFmt(tot);
        document.getElementById(`msum-${k}-seat`).textContent = `Seat: ${p.seat || 'Not selected'}`;
        document.getElementById(`msum-${k}-meal`).textContent = m.name;
        document.getElementById(`msum-${k}-bag`).textContent = b.status;
      });
      document.getElementById('msum-grand').textContent = mFmt(grand);
    }

    function mContinue() {
      const missing = [];
      if (!mState.ali.seat) missing.push('Ali Khan');
      if (ancillaryPassengerCount > 1 && !mState.sara.seat) missing.push('Sara Khan');
      const err = document.getElementById('mcontinue-err');
      if (ancillaryPassengerCount > 2) {
        err.textContent = 'This selection screen currently supports up to two travellers. Please return to the passenger manifest.';
        err.hidden = false;
        return;
      }
      if (missing.length) {
        err.textContent = `Select a seat for ${missing.join(' and ')} to continue.`;
        err.hidden = false;
        mSwitchTab('seats');
        mSetActivePax(!mState.ali.seat ? 'ali' : 'sara');
        return;
      }
      err.hidden = true;
      window.location.href = ancillaryPaymentUrl(mState, MMEALS, MBAG);
    }

    mRenderAll();
    window.addEventListener('resize', () => {
      if (window.innerWidth <= 767) {
        mPax = activePax;
        mSetActivePax(mPax);
      } else {
        activePax = mPax;
        setActivePax(activePax);
      }
    });
  
