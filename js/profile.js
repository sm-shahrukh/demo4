(() => {
  const accountUrl = new URL('Account?tab=profile', window.location.href);
  if (window.location.protocol !== 'file:' && window.location.pathname !== accountUrl.pathname) {
    window.history.replaceState(null, '', accountUrl.pathname + accountUrl.search);
  }
  const form = document.getElementById('profile-form');
  const message = document.getElementById('profile-saved');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    document.getElementById('profile-name').textContent = document.getElementById('name').value;
    document.getElementById('profile-email').textContent = document.getElementById('email').value;
    message.hidden = false;
  });
  form.addEventListener('input', () => { message.hidden = true; });
  document.getElementById('password-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const password = document.getElementById('new-password');
    const confirm = document.getElementById('confirm-password');
    const message = document.getElementById('password-message');
    if (password.value !== confirm.value) {
      confirm.setCustomValidity('Passwords do not match.');
      confirm.reportValidity();
      return;
    }
    confirm.setCustomValidity('');
    message.textContent = 'Password updated for this demo.';
  });
  document.getElementById('confirm-password').addEventListener('input', (event) => event.target.setCustomValidity(''));
})();
