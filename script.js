// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// ===================================
// Smooth Scroll for Navigation Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ===================================
// Mobile Menu Toggle
// ===================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

mobileMenuToggle.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  
  if (navLinks.style.display === 'flex') {
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.flexDirection = 'column';
    navLinks.style.background = 'rgba(10, 10, 15, 0.95)';
    navLinks.style.padding = '1rem';
    navLinks.style.backdropFilter = 'blur(20px)';
  }
});

// Close mobile menu when clicking on a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      navLinks.style.display = 'none';
    }
  });
});

// ===================================
// Intersection Observer for Animations
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all timeline items
document.querySelectorAll('.timeline-item').forEach(item => {
  observer.observe(item);
});

// Observe all skill categories
document.querySelectorAll('.skill-category').forEach(item => {
  observer.observe(item);
});

// Observe all project cards
document.querySelectorAll('.project-card').forEach(item => {
  observer.observe(item);
});

// Observe highlight cards
document.querySelectorAll('.highlight-card').forEach(item => {
  observer.observe(item);
});

// ===================================
// Typing Effect for Hero Section (Optional)
// ===================================
const subtitle = document.querySelector('.hero .subtitle');
if (subtitle) {
  const text = subtitle.textContent;
  subtitle.textContent = '';
  let i = 0;
  
  const typeWriter = () => {
    if (i < text.length) {
      subtitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  };
  
  // Start typing effect after a short delay
  setTimeout(typeWriter, 500);
}

// ===================================
// Skill Tags Hover Effect Enhancement
// ===================================
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px) scale(1.05)';
  });
  
  tag.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// ===================================
// Add Active State to Navigation
// ===================================
const sections = document.querySelectorAll('section[id]');

const highlightNavigation = () => {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add('active');
    } else {
      navLink?.classList.remove('active');
    }
  });
};

window.addEventListener('scroll', highlightNavigation);

// ===================================
// Parallax Effect for Hero Section
// ===================================
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallax = scrolled * 0.5;
  
  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${parallax}px)`;
  }
});

// ===================================
// Counter Animation for Stats (if needed)
// ===================================
const animateCounter = (element, target, duration = 2000) => {
  let start = 0;
  const increment = target / (duration / 16);
  
  const updateCounter = () => {
    start += increment;
    if (start < target) {
      element.textContent = Math.ceil(start);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };
  
  updateCounter();
};

// ===================================
// Add Cursor Trail Effect (Optional Premium Touch)
// ===================================
let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
  cursorTrail.push({ x: e.clientX, y: e.clientY });
  
  if (cursorTrail.length > maxTrailLength) {
    cursorTrail.shift();
  }
});

// ===================================
// Performance: Debounce Scroll Events
// ===================================
function debounce(func, wait = 10) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(() => {
  // Any additional scroll-based animations can go here
}, 10));

// ===================================
// Initialize on Page Load
// ===================================
window.addEventListener('load', () => {
  // Add loaded class to body for any load-based animations
  document.body.classList.add('loaded');
  
  // Trigger initial navigation highlight
  highlightNavigation();
});

// ===================================
// Easter Egg: Console Message
// ===================================
console.log('%c👋 Hey there! Thanks for checking out my portfolio!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cInterested in the code? Check out the source!', 'color: #8b5cf6; font-size: 14px;');
console.log('%cLet\'s connect: ajdsouz1@asu.edu', 'color: #ec4899; font-size: 14px;');
