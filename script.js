const categories = document.querySelectorAll('.category');
const menuCategories = document.querySelectorAll('.mobile-menu button');
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

function selectCategory(name) {
  categories.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === name);
  });

  // The app data is intentionally left for the next step.
  // This makes the category controls visually/interaction-wise functional now.
  mobileMenu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

categories.forEach(btn => {
  btn.addEventListener('click', () => selectCategory(btn.dataset.category));
});

menuCategories.forEach(btn => {
  btn.addEventListener('click', () => selectCategory(btn.dataset.category));
});

menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

let currentSlide = 0;
let timer;

function showSlide(index) {
  currentSlide = index;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

function startSlider() {
  clearInterval(timer);
  timer = setInterval(() => {
    showSlide((currentSlide + 1) % slides.length);
  }, 5000);
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.slide));
    startSlider();
  });
});

searchBtn.addEventListener('click', () => {
  searchInput.focus();
});

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    searchInput.focus();
  }
});

showSlide(0);
startSlider();
