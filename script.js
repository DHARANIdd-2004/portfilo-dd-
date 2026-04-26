// ==========================================
// Portfolio JavaScript - Enhanced Version
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all functions
  initMobileNav();
  initScrollReveal();
  initActiveNav();
  initPhotoUpload();
  initInternshipUpload();
  initProjectUpload();
  initFormSubmit();
  initSmoothScroll();
});

// ==========================================
// Mobile Navigation
// ==========================================
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.getElementById('navLinks');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      
      // Animate hamburger lines
      const spans = hamburger.querySelectorAll('span');
      hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
}

// ==========================================
// Scroll Reveal Animation
// ==========================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  if (reveals.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Staggered animation delay
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        
        observer.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  reveals.forEach(el => observer.observe(el));
}

// ==========================================
// Active Navigation on Scroll
// ==========================================
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  
  if (sections.length === 0) return;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        // Remove active class from all links
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.style.color = '';
        });
        
        // Add active class to current section link
        const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        if (activeLink) {
          activeLink.style.color = 'var(--accent)';
        }
      }
    });
  });
}

// ==========================================
// Photo Upload Handler
// ==========================================
function initPhotoUpload() {
  const photoInput = document.getElementById('photoInput');
  
  if (photoInput) {
    photoInput.addEventListener('change', function() {
      const file = this.files[0];
      if (!file) return;
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = function(e) {
        const display = document.getElementById('photoDisplay');
        if (display) {
          display.innerHTML = `<img src="${e.target.result}" alt="Profile Photo" style="width:100%;height:100%;object-fit:cover;border-radius:.5rem;">`;
        }
      };
      reader.onerror = function() {
        alert('Error reading file. Please try again.');
      };
      reader.readAsDataURL(file);
    });
  }
}

// ==========================================
// Internship Image Upload
// ==========================================
function initInternshipUpload() {
  const inputs = ['intern1Input', 'intern2Input'];
  
  inputs.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('change', function() {
        const file = this.files[0];
        if (!file) return;
        
        const displayId = id.replace('Input', 'Display');
        const display = document.getElementById(displayId);
        
        if (display) {
          const reader = new FileReader();
          reader.onload = function(e) {
            display.innerHTML = `<img src="${e.target.result}" alt="Internship Image" style="width:100%;height:200px;object-fit:cover;">`;
          };
          reader.readAsDataURL(file);
        }
      });
    }
  });
}

// ==========================================
// Project Image Upload
// ==========================================
function initProjectUpload() {
  const inputs = ['proj1Input', 'proj2Input', 'proj3Input'];
  
  inputs.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('change', function() {
        const file = this.files[0];
        if (!file) return;
        
        const displayId = id.replace('Input', 'Display');
        const display = document.getElementById(displayId);
        
        if (display) {
          const reader = new FileReader();
          reader.onload = function(e) {
            display.innerHTML = `<img src="${e.target.result}" alt="Project Image" style="width:100%;height:220px;object-fit:cover;">`;
          };
          reader.readAsDataURL(file);
        }
      });
    }
  });
}

// ==========================================
// Contact Form Handler
// ==========================================
function initFormSubmit() {
  const submitBtn = document.querySelector('.form-submit');
  
  if (submitBtn) {
    submitBtn.addEventListener('click', handleSubmit);
  }
}

function handleSubmit() {
  const btn = document.querySelector('.form-submit');
  const name = document.querySelector('input[placeholder="John Doe"]')?.value;
  const email = document.querySelector('input[placeholder="john@example.com"]')?.value;
  const subject = document.querySelector('input[placeholder="Job Opportunity / Project Collaboration..."]')?.value;
  const message = document.querySelector('textarea')?.value;
  
  // Simple validation
  if (!name || !email || !message) {
    alert('Please fill in all required fields!');
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address!');
    return;
  }
  
  // Show success message
  const originalText = btn.textContent;
  btn.textContent = '✅ Message Sent!';
  btn.style.background = '#4caf50';
  
  // Reset form
  document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
    input.value = '';
  });
  
  // Reset button after 3 seconds
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = 'var(--accent)';
  }, 3000);
}

// ==========================================
// Smooth Scroll for Navigation Links
// ==========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const offsetTop = target.offsetTop - 80;
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ==========================================
// Utility: Debounce Function
// ==========================================
function debounce(func, wait) {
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

// ==========================================
// Window Resize Handler
// ==========================================
window.addEventListener('resize', debounce(() => {
  // Recalculate positions on resize
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(section => {
    // Trigger reflow if needed
  });
}, 250));

// ==========================================
// Keyboard Navigation Support
// ==========================================
document.addEventListener('keydown', (e) => {
  // Close mobile nav on Escape key
  if (e.key === 'Escape') {
    const navLinks = document.getElementById('navLinks');
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
    }
  }
});

// ==========================================
// Console Welcome Message
// ==========================================
console.log('%c🎨 Portfolio Loaded Successfully!', 'color: #c8a96e; font-size: 16px; font-weight: bold;');
console.log('%cFeel free to customize this portfolio.', 'color: #888899;');