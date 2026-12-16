(() => {
  document.querySelector('[data-print]').addEventListener('click', () => window.print());
  document.querySelector('[data-resend]').addEventListener('click', () => { document.getElementById('detail-feedback').hidden = false; });
})();
