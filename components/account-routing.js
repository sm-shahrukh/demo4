(() => {
  const destinations = { profile: 'profile.html', wallet: 'wallet.html', bookings: 'my-bookings.html', rewards: 'rewards.html' };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    const tab = url.searchParams.get('tab');
    if (url.origin !== location.origin || !url.pathname.endsWith('/Account') || !destinations[tab]) return;
    event.preventDefault();
    location.href = new URL(destinations[tab], url).href;
  });
})();
