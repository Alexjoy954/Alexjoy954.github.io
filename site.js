const nav = document.querySelector('#nav');
const button = document.querySelector('.toggle');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));
const compact = matchMedia('(max-width: 850px)');

document.body.classList.add('js');
button.hidden = false;

function menu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
}
button.addEventListener('click', () => menu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!button.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    button.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) menu(false);
});
compact.addEventListener('change', () => menu(false));

function markSection() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const current = atBottom ? sections.length - 1 :
    sections.reduce((active, section, index) =>
      section.getBoundingClientRect().top <= 125 ? index : active, 0);
  links.forEach((link, index) => {
    if (current === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);
