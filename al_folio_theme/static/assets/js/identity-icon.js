// Rotating animal identity inspired by vbharadwaj-bk.github.io.
const identityIcons = document.querySelectorAll('.identity-icon');
const identityChoices = ['cow', 'hippo', 'otter', 'frog', 'fish-fins', 'shrimp', 'crow', 'dove', 'kiwi-bird'];
let identityCurrent = 'crow';
function rotateIdentity() {
  const choices = identityChoices.filter(name => name !== identityCurrent);
  const next = choices[Math.floor(Math.random() * choices.length)];
  identityIcons.forEach(icon => {
    icon.classList.remove('fa-' + identityCurrent);
    icon.classList.add('fa-' + next);
  });
  identityCurrent = next;
}
rotateIdentity();
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(rotateIdentity, 10000);
