(() => {
  const data = {
    sales: { columns: ['Record #', 'Date', 'Passenger', 'Airline / Product', 'PNR', 'Amount (PKR)'], rows: [
      ['#TD-88412','24 Nov 2026','Ali Khan','Emirates · ISB → DXB','BK7X2P','154,000.00'],
      ['#TD-88390','18 Nov 2026','Ali Ahmed','Saudia · ISB → JED','SV94KL','112,400.00'],
      ['#TD-88214','06 Nov 2026','Muhammad Muneeb','Airblue · KHI → ISB','MVNSZU','23,050.00'],
      ['#TD-88105','14 Oct 2026','Ali Ahmed','Qatar Airways · ISB → IST','QR882M','189,200.00'],
      ['#TD-88019','02 Oct 2026','Ali Ahmed','AirSial · ISB → KHI','F7BCA1','31,150.00']
    ], mobile: [['Emirates · BK7X2P','24 Nov · Ali Khan','154,000'],['Saudia · SV94KL','18 Nov · Ali Ahmed','112,400'],['Airblue · MVNSZU','06 Nov · M. Muneeb','23,050'],['Qatar · QR882M','14 Oct · Ali Ahmed','189,200']] },
    refunds: { columns: ['Refund #','Processed','Reason','PNR','Credited (PKR)'], rows: [['#RF-3012','20 Nov 2026','Schedule change tax refund','EK491P','+12,400.00'],['#RF-2984','09 Nov 2026','Seat upgrade reversal','FZ338Q','+4,500.00'],['#RF-2850','18 Oct 2026','Cashback promo bonus','TD2026','+1,500.00']], mobile: [['Tax Refund · EK491P','20 Nov 2026','+12,400'],['Seat Reversal · FZ338Q','09 Nov 2026','+4,500']] },
    receipts: { columns: ['Receipt #','Issued','Method','Status','Amount (PKR)'], rows: [['#RC-99401','24 Nov 2026','Visa •••• 4242 + Wallet','Settled','154,000.00'],['#RC-99210','18 Nov 2026','Raast IBFT Top-up','Settled','25,000.00'],['#RC-98902','14 Oct 2026','TravelDeals Wallet','Settled','189,200.00'],['#RC-98411','02 Oct 2026','Visa •••• 4242','Settled','31,150.00']], mobile: [['#RC-99401 · Visa 4242','24 Nov 2026','154,000'],['#RC-99210 · Raast IBFT','18 Nov 2026','25,000']] }
  };
  Object.entries(data).forEach(([key, section]) => {
    const panel = document.getElementById(`panel-${key}`);
    const table = document.createElement('table');
    table.className = 'wallet-table';
    const head = table.createTHead().insertRow();
    section.columns.forEach(label => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = label; head.append(th); });
    const body = table.createTBody();
    section.rows.forEach(values => { const row = body.insertRow(); values.forEach(value => { row.insertCell().textContent = value; }); });
    const tableWrap = document.createElement('div'); tableWrap.className = 'wallet-table-wrap'; tableWrap.append(table); panel.append(tableWrap);
    const list = document.createElement('div'); list.className = 'wallet-mobile-list';
    section.mobile.forEach(([title, detail, amount]) => { const row = document.createElement('div'); row.className = 'wallet-mobile-row'; const info = document.createElement('div'); const name = document.createElement('strong'); name.textContent = title; const date = document.createElement('span'); date.textContent = detail; info.append(name, date); const value = document.createElement('strong'); value.className = 'wallet-mobile-amount'; value.textContent = amount; row.append(info, value); list.append(row); });
    panel.append(list);
  });
  document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => {
    const active = button.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach(tab => { const selected = tab === button; tab.setAttribute('aria-selected', String(selected)); document.getElementById(`panel-${tab.dataset.tab}`).hidden = !selected; });
    document.querySelector('.wallet-record-count').textContent = `${data[active].rows.length} records`;
  }));
  document.querySelector('[data-topup]').addEventListener('click', () => { document.getElementById('wallet-topup-banner').hidden = false; });
  document.querySelector('[data-dismiss-topup]').addEventListener('click', () => { document.getElementById('wallet-topup-banner').hidden = true; });
  document.querySelector('[data-add-funds]').addEventListener('click', () => document.getElementById('wallet-funds').showModal());
  document.getElementById('funds-amount').addEventListener('change', event => { document.getElementById('funds-custom').hidden = event.target.value !== 'other'; });
  if (location.protocol !== 'file:') history.replaceState(null, '', new URL('Account?tab=wallet', location.href).pathname + '?tab=wallet');
})();
