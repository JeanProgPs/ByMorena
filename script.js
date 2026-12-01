/**
 * By Morena Brechó - Menu e navegação
 */

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const categoriesNav = document.getElementById('categories-nav');

if (mobileMenuBtn && categoriesNav) {
  mobileMenuBtn.addEventListener('click', () => {
    categoriesNav.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');

    if (categoriesNav.classList.contains('active')) {
      icon.classList.replace('fa-bars', 'fa-xmark');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      icon.classList.replace('fa-xmark', 'fa-bars');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  categoriesNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      categoriesNav.classList.remove('active');
      mobileMenuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}
