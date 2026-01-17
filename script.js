// Lakshyabhedi Coaching Institute - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
  
  // Page transition effect
  document.body.classList.add('page-transition');
  
  // Initialize all components
  initMobileMenu();
  initScrollAnimations();
  initFormValidation();
  initRippleButtons();
  setActiveNavLink();
  
  // Hero text animation
  animateHeroText();
});

// Mobile Navigation Menu
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeMenu = document.querySelector('.close-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      mobileNav.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }
  
  if (closeMenu) {
    closeMenu.addEventListener('click', function() {
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
  
  // Close menu when clicking on a link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    if (mobileNav.classList.contains('active') && 
        !mobileNav.contains(event.target) && 
        !menuToggle.contains(event.target)) {
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// Set active navigation link based on current page
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || 
        (currentPage === '' && linkPage === 'index.html') ||
        (currentPage === 'index.html' && linkPage === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Scroll animations for cards and elements
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.card, .highlight-item');
  
  // Create an Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        
        // Add delay for each card in a container
        if (entry.target.parentElement.classList.contains('cards-container')) {
          const cards = Array.from(entry.target.parentElement.children);
          const index = cards.indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 0.1}s`;
        }
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // Observe each animated element
  animatedElements.forEach(element => {
    observer.observe(element);
  });
  
  // Header scroll effect
  const header = document.querySelector('header');
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
      header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
      header.style.padding = '5px 0';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
      header.style.padding = '15px 0';
    }
    
    // Hide/show header on scroll
    if (scrollTop > lastScrollTop && scrollTop > 200) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
  });
}

// Hero text animation
function animateHeroText() {
  const heroTagline = document.querySelector('.hero-tagline');
  const heroDescription = document.querySelector('.hero-description');
  const heroButtons = document.querySelector('.hero-buttons');
  
  if (heroTagline) {
    setTimeout(() => {
      heroTagline.style.animation = 'slideUp 1s ease forwards';
    }, 300);
  }
  
  if (heroDescription) {
    setTimeout(() => {
      heroDescription.style.animation = 'slideUp 1s ease 0.3s forwards';
    }, 300);
  }
  
  if (heroButtons) {
    setTimeout(() => {
      heroButtons.style.animation = 'slideUp 1s ease 0.6s forwards';
    }, 300);
  }
}

// Ripple button effect
function initRippleButtons() {
  const buttons = document.querySelectorAll('.btn-ripple');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple-effect');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

// Form validation for admission form
function initFormValidation() {
  const admissionForm = document.getElementById('admissionForm');
  
  if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form elements
      const name = document.getElementById('name');
      const mobile = document.getElementById('mobile');
      const formMessage = document.getElementById('formMessage');
      
      let isValid = true;
      
      // Reset previous error states
      const formGroups = admissionForm.querySelectorAll('.form-group');
      formGroups.forEach(group => {
        group.classList.remove('error');
      });
      
      // Validate name
      if (!name.value.trim()) {
        showError(name, 'Please enter your full name');
        isValid = false;
      }
      
      // Validate mobile number
      const mobileRegex = /^[6-9]\d{9}$/;
      if (!mobileRegex.test(mobile.value.trim())) {
        showError(mobile, 'Please enter a valid 10-digit mobile number');
        isValid = false;
      }
      
      // If form is valid, show success message
      if (isValid) {
        formMessage.textContent = 'Thank you! Your admission form has been submitted successfully. We will contact you shortly.';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';
        
        // Reset form
        admissionForm.reset();
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth' });
        
        // Hide message after 5 seconds
        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 5000);
      } else {
        formMessage.textContent = 'Please fix the errors in the form and try again.';
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
      }
    });
    
    // Real-time validation for mobile field
    const mobileField = document.getElementById('mobile');
    if (mobileField) {
      mobileField.addEventListener('input', function() {
        const value = this.value.trim();
        if (value && !/^[6-9]\d{0,9}$/.test(value)) {
          this.value = value.slice(0, -1);
        } else if (value.length > 10) {
          this.value = value.slice(0, 10);
        }
      });
    }
  }
}

// Helper function to show error on form field
function showError(inputElement, message) {
  const formGroup = inputElement.closest('.form-group');
  formGroup.classList.add('error');
  
  // Remove existing error message
  const existingError = formGroup.querySelector('.error-message');
  if (existingError) {
    existingError.remove();
  }
  
  // Add error message
  const errorMessage = document.createElement('div');
  errorMessage.className = 'error-message';
  errorMessage.style.color = '#c62828';
  errorMessage.style.fontSize = '0.9rem';
  errorMessage.style.marginTop = '5px';
  errorMessage.textContent = message;
  
  formGroup.appendChild(errorMessage);
}

// Initialize floating buttons
document.addEventListener('DOMContentLoaded', function() {
  // Call button
  const callBtn = document.querySelector('.floating-call');
  if (callBtn) {
    callBtn.addEventListener('click', function(e) {
      e.preventDefault();
      // Call the first phone number
      window.location.href = 'tel:+918709795750';
    });
  }
  
  // WhatsApp button
  const whatsappBtn = document.querySelector('.floating-whatsapp');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function(e) {
      e.preventDefault();
      // Open WhatsApp with a pre-filled message
      const message = 'Hello, I am interested in admission at Lakshyabhedi Coaching Institute.';
      window.open(`https://wa.me/918709795750?text=${encodeURIComponent(message)}`, '_blank');
    });
  }
});

// Course filter functionality (for future enhancement)
function filterCourses(level) {
  const courseCards = document.querySelectorAll('.course-card');
  
  courseCards.forEach(card => {
    if (level === 'all' || card.dataset.level === level) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}