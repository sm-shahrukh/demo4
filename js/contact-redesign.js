(() => {
  document.querySelectorAll('.contact-topics button').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.contact-topics button').forEach(topic => topic.setAttribute('aria-pressed', String(topic === button)));
  }));
  document.getElementById('contact-form').addEventListener('submit', event => {
    event.preventDefault();
    document.getElementById('contact-status').hidden = false;
  });
})();
