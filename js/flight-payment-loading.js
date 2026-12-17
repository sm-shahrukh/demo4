(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const target = new URL('confirm-flight.html', location.href);
  target.search = params.toString();
  const card = document.querySelector('[data-payment-card]');
  const link = document.querySelector('[data-payment-cta]');
  const amount = Number(params.get('amountPaid') || params.get('total'));
  const amountEl = document.querySelector('[data-payment-amount]');
  if (Number.isFinite(amount) && amount > 0) {
    amountEl.textContent = 'PKR ' + amount.toLocaleString('en-US');
  } else {
    amountEl.hidden = true;
  }
  let ready = false;
  link.href = target.toString();
  link.tabIndex = -1;
  link.addEventListener('click', event => { if (!ready) event.preventDefault(); });

  window.setTimeout(() => {
    ready = true;
    card.classList.add('is-success');
    card.dataset.state = 'success';
    document.title = 'Payment Confirmed – Flight – TravelDeals';
    document.querySelector('[data-payment-eyebrow]').textContent = 'PAYMENT SUCCESSFUL';
    document.querySelector('[data-payment-title]').textContent = 'Payment confirmed';
    document.querySelectorAll('[data-payment-description]').forEach(element => {
      element.textContent = 'Your flight payment is confirmed. Redirecting you to your flight booking details.';
    });
    document.querySelectorAll('.tpl-step').forEach(element => element.classList.add('is-complete'));
    document.querySelector('[data-payment-note]').textContent = 'Payment successful · ';
    link.setAttribute('aria-disabled', 'false');
    link.removeAttribute('tabindex');
    link.classList.add('is-ready');
    window.setTimeout(() => location.assign(target.toString()), 1600);
  }, 1000);
})();
