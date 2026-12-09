const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});

navigation.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const dropdown = navigation.querySelector('details[open]');
  if (dropdown) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

document.addEventListener('click', event => {
  if (event.target.closest('.hub-header')) return;
  menu.setAttribute('aria-expanded', 'false');
  const dropdown = navigation.querySelector('details[open]');
  if (dropdown) dropdown.open = false;
});
