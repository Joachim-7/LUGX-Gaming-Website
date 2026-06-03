// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navMenu?.classList.toggle('hidden');
    menuToggle.classList.toggle('active');
  });
}

// Search functionality
const searchBtn = document.querySelector('[data-action="search"]');
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const searchInput = document.querySelector('input[type="search"]');
    if (searchInput && searchInput.value) {
      console.log('Searching for:', searchInput.value);
      // Add search logic here
    }
  });
}

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
