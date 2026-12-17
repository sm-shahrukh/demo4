(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const readDate = value => {
    if (!value) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const date = new Date(/\b\d{4}\b/.test(value) ? value : `${value} 2026`);
    if (Number.isNaN(date.getTime())) return '';
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  };
  const displayDate = value => {
    const iso = readDate(value);
    if (!iso) return value || '';
    return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };
  const input = id => document.getElementById(id);
  const set = (id, value) => { if (input(id) && value) input(id).value = value; };
  for (const prefix of ['sf-', 'msf-']) {
    set(prefix + 'from', params.get('from'));
    set(prefix + 'to', params.get('to'));
    set(prefix + 'depart', displayDate(params.get('depart')));
  }
  set('sf-return', displayDate(params.get('return')));
  set('m-return-input', displayDate(params.get('return')));
  const travelers = Math.max(1, Math.min(9, parseInt(params.get('travelers'), 10) || 1));
  const cabin = params.get('cabin') || 'Economy';
  if (params.has('travelers') || params.has('cabin')) {
    set('sf-pax', `${travelers} Adult${travelers === 1 ? '' : 's'} · ${cabin}`);
    const mobilePax = input('msf-pax');
    if (mobilePax) {
      const option = [...mobilePax.options].find(item => item.value.toLowerCase().includes(`${travelers} adult`) && item.value.toLowerCase().includes(cabin.toLowerCase()));
      if (option) mobilePax.value = option.value;
    }
  }
  if (params.has('from') || params.has('to') || params.has('depart')) {
    runInlineSearch();
    mRunSearch();
  }

  const metadata = {
    ek: { code: 'EK 613', trip: 'oneway', base: 69200, tax: 15300 },
    rt: { code: 'FZ 338 + QR 632', trip: 'roundtrip', base: 122100, tax: 25700 },
    mc: { code: 'EK 613 + QR 1009 + TK 781', trip: 'multicity', base: 182000, tax: 36400 },
    sv: { code: 'SV 723', trip: 'oneway', base: 91800, tax: 20600 }
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href="flight-booking.html"]');
    if (!link) return;
    const mobile = !!link.closest('.flight-reference-mobile');
    const key = mobile ? mKey : activeFlightKey;
    const pkg = mobile ? MPKGS.find(item => item.id === mPkg) : PACKAGES.find(item => item.id === activePkgId);
    const fare = mobile ? MFLIGHTS[key].base : FLIGHTS[key].basePrice;
    const flight = metadata[key];
    const paxValue = input(mobile ? 'msf-pax' : 'sf-pax')?.value || '';
    const count = Math.max(1, Math.min(9, parseInt(paxValue, 10) || travelers));
    const chosenCabin = /business/i.test(paxValue) ? 'Business' : cabin;
    const from = input(mobile ? 'msf-from' : 'sf-from')?.value || '';
    const to = input(mobile ? 'msf-to' : 'sf-to')?.value || '';
    const depart = readDate(input(mobile ? 'msf-depart' : 'sf-depart')?.value);
    const returnDate = readDate(input(mobile ? 'm-return-input' : 'sf-return')?.value);
    const unitPrice = fare + (pkg?.delta || 0);
    const query = new URLSearchParams({ flight: flight.code, flightId: key, trip: flight.trip, from, to, depart, travelers: String(count), cabin: chosenCabin, package: pkg?.name || 'Economy Saver', unitPrice: String(unitPrice), price: String(unitPrice * count), base: String(flight.base * count), tax: String(flight.tax * count) });
    if (flight.trip === 'roundtrip' && returnDate) query.set('return', returnDate);
    link.href = 'flight-booking.html?' + query;
  });
})();
