(() => {
  const filters = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.booking-card[data-status]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.status !== button.dataset.filter; });
  }));
  if (location.protocol !== 'file:') history.replaceState(null, '', new URL('Account?tab=bookings', location.href).pathname + '?tab=bookings');
})();
