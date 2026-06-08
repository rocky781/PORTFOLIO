// ===== TYPED TEXT ANIMATION =====
const roles = ['Web Developer', 'Frontend Developer', 'UI Designer', 'Problem Solver'];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 100;
  if (!isDeleting && charIndex === current.length) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }
  setTimeout(type, speed);
}
type();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  highlightNav();
});

// ===== ACTIVE NAV LINK =====
function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// ===== HAMBURGER MENU =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'));
});

// ===== SCROLL REVEAL (Intersection Observer) - animates every time element enters viewport =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate progress bars
      entry.target.querySelectorAll('.progress').forEach(bar => {
        const targetWidth = bar.dataset.width;
        if (targetWidth) {
          bar.style.width = targetWidth;
        }
      });
    } else {
      // Remove visible class when element leaves viewport to re-trigger animation
      entry.target.classList.remove('visible');
      // Reset progress bars
      entry.target.querySelectorAll('.progress').forEach(bar => {
        bar.style.width = '0';
      });
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

// Observe cards and sections (but not hero which is already visible)
document.querySelectorAll('.skill-card, .project-card, .stat-card, .about-text, .info-grid, .about-stats, .contact-item, .contact-form').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Add visible class styles via JS
const style = document.createElement('style');
style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  const btn = this.querySelector('button[type="submit"]');
  const originalBtnText = btn.innerHTML;
  
  btn.disabled = true;
  btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
  
  try {
    const formData = new FormData(this);
    const response = await fetch(this.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });
    
    if (response.ok) {
      msg.textContent = '✅ Message sent! I\'ll get back to you soon.';
      msg.style.color = '#4caf50';
      this.reset();
    } else {
      throw new Error('Form submission failed');
    }
  } catch (error) {
    msg.textContent = '❌ Failed to send. Please try again or email directly.';
    msg.style.color = '#f44336';
  }
  
  btn.disabled = false;
  btn.innerHTML = originalBtnText;
  setTimeout(() => msg.textContent = '', 5000);
});
