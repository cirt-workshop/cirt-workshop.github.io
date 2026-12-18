const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const isCompact = window.matchMedia('(max-width: 58rem)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
isCompact.addEventListener('change', () => setMenu(false));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

function dismissMenu(event) {
  if (!menu.contains(event.target) && !nav.contains(event.target)) setMenu(false);
}
document.addEventListener('click', dismissMenu);
document.addEventListener('focusin', dismissMenu);
nav.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});
