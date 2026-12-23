// Entrance and rotation timings follow vbharadwaj-bk.github.io.
(() => {
  const icons = document.querySelectorAll('.identity-icon');
  if (!icons.length) return;
  const choices = icons[0].dataset.icons.split(' ').filter(Boolean);
  if (!choices.length) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 'crow';

  function showNext() {
    const available = choices.filter(name => name !== current);
    const next = available.length ? available[Math.floor(Math.random() * available.length)] : current;
    icons.forEach(icon => {
      icon.classList.remove(`fa-${current}`, 'wink-out');
      icon.classList.add(`fa-${next}`, 'pop-in');
    });
    current = next;
  }

  showNext();
  setInterval(() => {
    if (reducedMotion.matches) return;
    icons.forEach(icon => {
      icon.classList.remove('pop-in');
      icon.classList.add('wink-out');
    });
    setTimeout(showNext, 300);
  }, 10000);
})();
