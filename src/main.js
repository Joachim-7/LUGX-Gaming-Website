const menuToggle = document.querySelector('.menu-toggle');
const primaryMenu = document.querySelector('#primary-menu');
const openIcon = document.querySelector('.menu-icon-open');
const closeIcon = document.querySelector('.menu-icon-close');

const setMenuOpen = (isOpen) => {
  if (!menuToggle || !primaryMenu || !openIcon || !closeIcon) return;

  primaryMenu.classList.toggle('hidden', !isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  openIcon.classList.toggle('hidden', isOpen);
  closeIcon.classList.toggle('hidden', !isOpen);
};

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 767px)').matches) {
      setMenuOpen(false);
    }
  });
});

const searchForm = document.querySelector('[data-search-form]');
const searchInput = document.querySelector('[data-search-input]');
const resetSearch = document.querySelector('[data-reset-search]');
const emptyMessage = document.querySelector('[data-search-empty]');
const gameCards = [...document.querySelectorAll('[data-game-card]')];

const filterGames = (query) => {
  const normalizedQuery = query.trim().toLowerCase();
  let visibleCount = 0;

  gameCards.forEach((card) => {
    const title = card.dataset.title?.toLowerCase() ?? '';
    const category = card.dataset.category?.toLowerCase() ?? '';
    const isVisible = !normalizedQuery || title.includes(normalizedQuery) || category.includes(normalizedQuery);

    card.classList.toggle('hidden', !isVisible);
    if (isVisible) visibleCount += 1;
  });

  emptyMessage?.classList.toggle('hidden', visibleCount !== 0);
};

searchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  filterGames(searchInput?.value ?? '');
  document.querySelector('#browse')?.scrollIntoView({ behavior: 'smooth' });
});

searchInput?.addEventListener('input', () => {
  filterGames(searchInput.value);
});

resetSearch?.addEventListener('click', () => {
  if (searchInput) searchInput.value = '';
  filterGames('');
});

const profileForm = document.querySelector('[data-profile-form]');
const profileMessage = document.querySelector('[data-profile-message]');

profileForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  profileMessage?.classList.remove('hidden');
  profileForm.reset();
});
