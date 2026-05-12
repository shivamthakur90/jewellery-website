// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Animate sections on scroll
gsap.utils.toArray('.section').forEach(section => {
  gsap.from(section, {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      end: 'bottom 20%',
      toggleActions: 'play none none reverse'
    }
  });
});

// Animate service cards
gsap.utils.toArray('.service-card').forEach((card, index) => {
  gsap.from(card, {
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    delay: index * 0.1,
    ease: 'back.out(1.7)',
    scrollTrigger: {
      trigger: card,
      start: 'top 90%'
    }
  });
});

// Animate testimonials
gsap.utils.toArray('.testimonial-card').forEach((card, index) => {
  gsap.from(card, {
    opacity: 0,
    x: index % 2 === 0 ? -50 : 50,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: card,
      start: 'top 85%'
    }
  });
});

// Header animation on load
gsap.from('.site-header', {
  y: -100,
  opacity: 0,
  duration: 1,
  ease: 'power2.out'
});

// Hero animation
gsap.from('.hero-copy h1', {
  opacity: 0,
  y: 30,
  duration: 1.5,
  delay: 0.5,
  ease: 'power2.out'
});

gsap.from('.hero-copy p', {
  opacity: 0,
  y: 20,
  duration: 1.2,
  delay: 0.8,
  ease: 'power2.out'
});

gsap.from('.hero-actions', {
  opacity: 0,
  y: 20,
  duration: 1,
  delay: 1,
  ease: 'power2.out'
});

gsap.from('.hero-image', {
  opacity: 0,
  x: 50,
  duration: 1.5,
  delay: 0.3,
  ease: 'power2.out'
});

// Load header and footer dynamically
fetch('header.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('header-placeholder').innerHTML = data;
    // Re-initialize menu toggle after loading
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    menuToggle?.addEventListener('click', () => {
      siteNav.classList.toggle('open');
    });
    const navLinks = document.querySelectorAll('.site-nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
      });
    });
  });

fetch('footer.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('footer-placeholder').innerHTML = data;
  });

// Live Review System
let reviews = JSON.parse(localStorage.getItem('reviews')) || [];

function displayReviews() {
  const reviewsDisplay = document.getElementById('reviews-display');
  reviewsDisplay.className = 'testimonials-grid';
  reviewsDisplay.innerHTML = '';
  reviews.forEach(review => {
    const reviewCard = document.createElement('article');
    reviewCard.className = 'testimonial-card';
    reviewCard.innerHTML = `
      <p>"${review.text}"</p>
      <strong>— ${review.name}</strong>
    `;
    reviewsDisplay.appendChild(reviewCard);
  });
}

document.getElementById('review-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('review-name').value;
  const text = document.getElementById('review-text').value;
  reviews.push({ name, text });
  localStorage.setItem('reviews', JSON.stringify(reviews));
  displayReviews();
  document.getElementById('review-form').reset();
});

// Display reviews on load
displayReviews();
