
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  })
);

// Handle both journal entries
const buttons = document.querySelectorAll('[data-open-post]');
const dialogs = document.querySelectorAll('.post-dialog');

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    dialogs[index]?.showModal();
  });
});

// Handle closing both dialogs
dialogs.forEach(dialog => {
  const closeButton = dialog.querySelector('.dialog-close');

  closeButton.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
