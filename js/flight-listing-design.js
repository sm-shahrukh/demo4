(() => {
  'use strict';
  const list = document.querySelector('#flight-list');
  if (!list) return;
  const plane = (id, duration = '4s') => `<svg viewBox="0 0 200 22" class="demo-arc" aria-hidden="true"><path id="${id}" d="M8 11 Q100 3 192 11"/><circle cx="8" cy="11" r="3.5" fill="#0a2147"/><circle cx="192" cy="11" r="3.5" fill="#f5b700"/><g><path class="demo-plane" d="M8 0 L2.5 -1.4 L-1.2 -5.8 L-2.6 -5.8 L-0.8 -1 L-4.6 -0.8 L-6.4 -2.6 L-7.6 -2.6 L-6.4 0 L-7.6 2.6 L-6.4 2.6 L-4.6 0.8 L-0.8 1 L-2.6 5.8 L-1.2 5.8 L2.5 1.4 Z"/><animateMotion dur="${duration}" repeatCount="indefinite" rotate="auto"><mpath href="#${id}"/></animateMotion></g></svg>`;
  const mark = (logo, name) => `<img class="demo-logo" src="images/airlines/${logo}" alt="${name}">`;
  const action = `<button type="button" class="details-button">View Details <i class="bi bi-arrow-right"></i></button>`;
  const oneWay = (id, name, logo, code, planeName, depart, origin, originCity, arrival, destination, destCity, duration, price, badge, extra) => `<div class="demo-card-head"><div class="demo-brand">${mark(logo,name)}<div><strong>${name} · ${code}</strong><small>${planeName}</small></div></div><div class="demo-badges"><span>${badge}</span>${extra ? '<span class="demo-gold">Best Value</span>' : ''}</div></div><div class="demo-oneway"><div class="demo-end"><strong>${depart}</strong><b>${origin}</b><small>${originCity}</small></div><div class="demo-path"><span>${duration}</span>${plane('demo-'+id)}<div><span><i class="bi bi-suitcase-lg"></i> 30 kg</span><span><i class="bi bi-cup-hot"></i> Hot Meal</span></div></div><div class="demo-end demo-right"><strong>${arrival}</strong><b>${destination}</b><small>${destCity}</small></div><div class="demo-fare"><small>Total fare</small><strong>${price}</strong>${action}</div></div>`;
  const leg = (id, logo, name, code, detail, from, fromCode, to, toCode, duration) => `<div class="demo-leg"><div class="demo-leg-brand">${mark(logo,name)}<div><strong>${name} · ${code}</strong><small>${detail}</small></div></div><div class="demo-leg-time"><strong>${from}</strong><small>${fromCode}</small></div><div class="demo-leg-path"><span>${duration} · Non-stop</span>${plane('demo-'+id)}</div><div class="demo-leg-time demo-right"><strong>${to}</strong><small>${toCode}</small></div></div>`;
  const seg = (id, logo, name, code, date, from, to) => `<div class="demo-segment"><div class="demo-leg-brand">${mark(logo,name)}<div><strong>${code}</strong><small>${date}</small></div></div><strong>${from}</strong>${plane('demo-'+id)}<strong>${to}</strong></div>`;
  const fareFooter = (perks, price) => `<div class="demo-fare-footer"><span><i class="bi bi-suitcase-lg"></i> ${perks}</span><div><strong>${price}</strong>${action}</div></div>`;
  const cards = {
    ek: oneWay('ek','Emirates','emirates.png','EK 613','Boeing 777-300ER · Economy Saver','08:30','ISB','Islamabad · T1','11:10','DXB','Dubai · Terminal 3','3h 40m','PKR 84,500','One-way · Non-stop',true),
    rt: `<div class="demo-round-head"><div><span>Round-trip · 2 Legs</span><strong>flydubai FZ 338 + Qatar Airways QR 632</strong></div><b>Popular Choice</b></div><div class="demo-legs">${leg('fz','flydubai.svg','flydubai','FZ 338','Outbound · 24 Nov','12:00','ISB (T1)','14:40','DXB (T2)','3h 40m')}${leg('qr','qatar.svg','Qatar','QR 632','Return · 01 Dec','09:00','DXB (T1)','12:40','ISB (T1)','2h 40m')}</div>${fareFooter('7 kg cabin · 20 kg checked　　✓ Economy Saver','PKR 147,800')}`,
    mc: `<div class="demo-multi-head"><div><span>Multi-city · 3 Segments</span><strong>ISB → DXB → DOH → IST</strong></div><b>✈ Emirates · Qatar · Turkish</b></div><div class="demo-segments">${seg('mc1','emirates.png','Emirates','Seg 1 · EK 613','24 Nov · 3h 40m','08:30 ISB','11:10 DXB')}${seg('mc2','qatar.svg','Qatar Airways','Seg 2 · QR 1009','27 Nov · 1h 15m','15:20 DXB','15:35 DOH')}${seg('mc3','turkish.svg','Turkish Airlines','Seg 3 · TK 781','30 Nov · 4h 35m','19:10 DOH','23:45 IST')}</div>${fareFooter('30 kg checked all 3 segments · Hot meals','PKR 218,400')}`,
    sv: oneWay('sv','Saudia','saudia.svg','SV 723','Boeing 787-9 Dreamliner · Economy Guest','14:15','ISB','Islamabad · T1','18:10','JED','Jeddah · Terminal 1','4h 55m','PKR 112,400','One-way · Direct',false)
  };
  const mobileCards = {
    ek: { name: 'Emirates · EK 613', date: '24 Nov 2026 · One-way', logo: 'emirates.png', price: 'PKR 84,500', legs: [['08:30','ISB · T1','11:10','DXB · T3','3h 40m','30 kg · Meal']] },
    rt: { name: 'flydubai + Qatar Airways', date: 'Round-trip · 2 legs', logo: 'flydubai.svg', price: 'PKR 147,800', legs: [['12:00','ISB · T1','14:40','DXB · T2','3h 40m','Outbound · 24 Nov'],['09:00','DXB · T1','12:40','ISB · T1','2h 40m','Return · 01 Dec']] },
    mc: { name: 'Emirates + Qatar + Turkish', date: 'Multi-city · 3 segments', logo: 'emirates.png', price: 'PKR 218,400', legs: [['08:30','ISB','11:10','DXB','3h 40m','24 Nov · Emirates'],['15:20','DXB','15:35','DOH','1h 15m','27 Nov · Qatar'],['19:10','DOH','23:45','IST','4h 35m','30 Nov · Turkish']] },
    sv: { name: 'Saudia · SV 723', date: '24 Nov 2026 · One-way', logo: 'saudia.svg', price: 'PKR 112,400', legs: [['14:15','ISB · T1','18:10','JED · T1','4h 55m','30 kg · Meal']] }
  };
  function mobileCard(id) {
    const flight = mobileCards[id];
    if (!flight) return '';
    return `<div class="mobile-card-head">${mark(flight.logo, flight.name)}<div><strong>${flight.name}</strong><span>${flight.date}</span></div><b>${flight.price}</b></div><div class="mobile-card-legs">${flight.legs.map((leg, index) => `<div class="mobile-card-leg"><div><strong>${leg[0]}</strong><span>${leg[1]}</span></div><div class="mobile-card-route"><span>${leg[4]}</span>${plane('mobile-'+id+'-'+index)}<small>${leg[5]}</small></div><div><strong>${leg[2]}</strong><span>${leg[3]}</span></div></div>`).join('')}</div><div class="mobile-card-footer"><span>Economy Saver · All taxes incl.</span>${action}</div>`;
  }
  function updateCards() {
    observer.disconnect();
    list.querySelectorAll('.flight-card').forEach(card => {
      if (card.querySelector('.demo-desktop-card')) return;
      const mobile = document.createElement('div'); mobile.className = 'demo-mobile-card';
      mobile.innerHTML = mobileCard(card.dataset.id);
      card.replaceChildren();
      const desktop = document.createElement('div'); desktop.className = 'demo-desktop-card'; desktop.innerHTML = cards[card.dataset.id] || '';
      card.append(mobile, desktop);
    });
    const count = document.querySelector('#results-count');
    const n = list.querySelectorAll('.flight-card:not([hidden])').length;
    if (count) count.textContent = `${n} ${n === 1 ? 'itinerary' : 'itineraries'}`;
    observer.observe(list,{childList:true});
  }
  const observer = new MutationObserver(updateCards);
  updateCards();
})();
