(() => {
  let points = 14850;
  const button = document.getElementById('redeem-points');
  button.addEventListener('click', () => {
    if (points < 2000) return;
    points -= 2000;
    document.querySelectorAll('[data-points]').forEach(element => { element.textContent = points.toLocaleString('en-US'); });
    document.querySelectorAll('[data-value]').forEach(element => { element.textContent = `PKR ${Math.round(points / 2).toLocaleString('en-US')}`; });
    document.getElementById('redeem-toast').hidden = false;
    button.disabled = points < 2000;
  });
  if (location.protocol !== 'file:') history.replaceState(null, '', new URL('Account?tab=rewards', location.href).pathname + '?tab=rewards');
})();
