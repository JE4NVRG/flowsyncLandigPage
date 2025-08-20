/**
 * FlowSync Pro - Landing Page JavaScript
 * Vanilla JavaScript implementation with modern ES6+ features
 */

// ==========================================================================
// Global State Management
// ==========================================================================

const AppState = {
  theme: localStorage.getItem('theme') || 'light',
  currentTestimonial: 0,
  isMenuOpen: false,
  testimonialInterval: null,
  scrollElements: [],
  typewriterTexts: [
    'Automatize seus processos',
    'Aumente sua produtividade',
    'Simplifique seu workflow'
  ],
  currentTypewriterIndex: 0
};

// ==========================================================================
// DOM Utility Functions
// ==========================================================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const createElement = (tag, className = '', content = '') => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
};

const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// ==========================================================================
// Theme Management
// ==========================================================================

class ThemeManager {
  constructor() {
    this.init();
  }

  init() {
    this.applyTheme(AppState.theme);
    this.bindEvents();
  }

  bindEvents() {
    const themeToggle = $('.theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }

  toggleTheme() {
    AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
    this.applyTheme(AppState.theme);
    localStorage.setItem('theme', AppState.theme);
    
    // Add visual feedback
    this.animateThemeToggle();
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update theme toggle icon
    const themeIcon = $('.theme-toggle__icon');
    if (themeIcon) {
      themeIcon.style.transform = theme === 'dark' ? 'rotate(180deg)' : 'rotate(0deg)';
    }
  }

  animateThemeToggle() {
    const themeToggle = $('.theme-toggle');
    if (themeToggle) {
      themeToggle.style.transform = 'scale(0.9)';
      setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
      }, 150);
    }
  }
}

// ==========================================================================
// Navigation Management
// ==========================================================================

class NavigationManager {
  constructor() {
    this.init();
  }

  init() {
    this.bindEvents();
    this.handleScroll();
  }

  bindEvents() {
    // Mobile menu toggle
    const navToggle = $('.nav__toggle');
    const navMenu = $('.nav__menu');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Smooth scroll for navigation links
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => this.handleSmoothScroll(e));
    });

    // Header scroll effect
    window.addEventListener('scroll', throttle(() => this.handleScroll(), 100));

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => this.handleOutsideClick(e));
  }

  toggleMobileMenu() {
    AppState.isMenuOpen = !AppState.isMenuOpen;
    const navMenu = $('.nav__menu');
    const navToggle = $('.nav__toggle');
    
    if (navMenu && navToggle) {
      navMenu.style.display = AppState.isMenuOpen ? 'flex' : 'none';
      navToggle.classList.toggle('active', AppState.isMenuOpen);
      
      // Animate hamburger menu
      this.animateHamburger(navToggle, AppState.isMenuOpen);
    }
  }

  animateHamburger(toggle, isOpen) {
    const spans = toggle.querySelectorAll('span');
    if (spans.length === 3) {
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    }
  }

  handleSmoothScroll(e) {
    const href = e.currentTarget.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = $(href);
      if (target) {
        const headerHeight = $('.header')?.offsetHeight || 80;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (AppState.isMenuOpen) {
          this.toggleMobileMenu();
        }
      }
    }
  }

  handleScroll() {
    const header = $('.header');
    if (header) {
      const scrolled = window.scrollY > 50;
      header.classList.toggle('header--scrolled', scrolled);
    }
  }

  setupSmoothScroll() {
    // Smooth scroll for navigation links
    const navLinks = $$('.nav__link[href^="#"]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = $(`#${targetId}`);
        
        if (targetElement) {
          const headerHeight = $('.header')?.offsetHeight || 0;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
          
          // Close mobile menu if open
          if (AppState.isMenuOpen) {
            this.toggleMobileMenu();
          }
        }
      });
    });
  }

  handleOutsideClick(e) {
    const navMenu = $('.nav__menu');
    const navToggle = $('.nav__toggle');
    
    if (AppState.isMenuOpen && navMenu && navToggle) {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        this.toggleMobileMenu();
      }
    }
  }
}

// ==========================================================================
// Typewriter Animation
// ==========================================================================

class TypewriterAnimation {
  constructor(element, texts, options = {}) {
    this.element = element;
    this.texts = texts;
    this.options = {
      typeSpeed: 100,
      deleteSpeed: 50,
      pauseTime: 2000,
      loop: true,
      ...options
    };
    this.currentTextIndex = 0;
    this.currentCharIndex = 0;
    this.isDeleting = false;
    this.init();
  }

  init() {
    if (this.element) {
      this.type();
    }
  }

  type() {
    const currentText = this.texts[this.currentTextIndex];
    
    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.currentCharIndex - 1);
      this.currentCharIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.currentCharIndex + 1);
      this.currentCharIndex++;
    }

    let typeSpeed = this.isDeleting ? this.options.deleteSpeed : this.options.typeSpeed;

    if (!this.isDeleting && this.currentCharIndex === currentText.length) {
      typeSpeed = this.options.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharIndex === 0) {
      this.isDeleting = false;
      this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
      typeSpeed = 500;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// ==========================================================================
// Testimonials Carousel
// ==========================================================================

class TestimonialsCarousel {
  constructor() {
    this.track = $('.testimonials__track');
    this.cards = $$('.testimonial-card');
    this.prevBtn = $('.testimonials__btn--prev');
    this.nextBtn = $('.testimonials__btn--next');
    this.dots = $$('.testimonials__dot');
    this.currentIndex = 0;
    this.autoPlayInterval = null;
    this.init();
  }

  init() {
    if (this.track && this.cards.length > 0) {
      this.bindEvents();
      this.createDots();
      this.updateCarousel();
      this.startAutoPlay();
    }
  }

  bindEvents() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }

    // Touch/swipe support
    let startX = 0;
    let endX = 0;

    this.track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });

    this.track.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      this.handleSwipe(startX, endX);
    });

    // Pause auto-play on hover
    this.track.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.track.addEventListener('mouseleave', () => this.startAutoPlay());
  }

  createDots() {
    const dotsContainer = $('.testimonials__dots');
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      this.cards.forEach((_, index) => {
        const dot = createElement('button', 'testimonials__dot');
        dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
        dot.addEventListener('click', () => this.goTo(index));
        dotsContainer.appendChild(dot);
      });
      this.dots = $$('.testimonials__dot');
    }
  }

  updateCarousel() {
    if (this.track) {
      const translateX = -this.currentIndex * 100;
      this.track.style.transform = `translateX(${translateX}%)`;
    }

    // Update dots
    this.dots.forEach((dot, index) => {
      dot.classList.toggle('testimonials__dot--active', index === this.currentIndex);
    });

    // Update buttons state
    if (this.prevBtn) {
      this.prevBtn.disabled = this.currentIndex === 0;
    }
    if (this.nextBtn) {
      this.nextBtn.disabled = this.currentIndex === this.cards.length - 1;
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateCarousel();
    }
  }

  next() {
    if (this.currentIndex < this.cards.length - 1) {
      this.currentIndex++;
      this.updateCarousel();
    }
  }

  goTo(index) {
    if (index >= 0 && index < this.cards.length) {
      this.currentIndex = index;
      this.updateCarousel();
    }
  }

  handleSwipe(startX, endX) {
    const threshold = 50;
    const diff = startX - endX;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => {
      if (this.currentIndex < this.cards.length - 1) {
        this.next();
      } else {
        this.goTo(0);
      }
    }, 5000);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }
}

// ==========================================================================
// FAQ Accordion
// ==========================================================================

class FAQAccordion {
  constructor() {
    this.items = $$('.faq-item');
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    this.items.forEach(item => {
      const question = item.querySelector('.faq-item__question');
      const answer = item.querySelector('.faq-item__answer');
      
      if (question && answer) {
        question.addEventListener('click', () => this.toggleItem(item, question, answer));
        
        // Keyboard support
        question.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.toggleItem(item, question, answer);
          }
        });
      }
    });
  }

  toggleItem(item, question, answer) {
    const isOpen = question.getAttribute('aria-expanded') === 'true';
    
    // Allow multiple items to be open simultaneously
    if (isOpen) {
      this.closeItem(item);
    } else {
      this.openItem(item);
    }
  }

  openItem(item) {
    const question = item.querySelector('.faq-item__question');
    const answer = item.querySelector('.faq-item__answer');
    
    if (question && answer) {
      question.setAttribute('aria-expanded', 'true');
      answer.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  }

  closeItem(item) {
    const question = item.querySelector('.faq-item__question');
    const answer = item.querySelector('.faq-item__answer');
    
    if (question && answer) {
      question.setAttribute('aria-expanded', 'false');
      answer.classList.remove('active');
      answer.style.maxHeight = '0';
    }
  }
}

// ==========================================================================
// Pricing Toggle
// ==========================================================================

class PricingToggle {
  constructor() {
    this.toggle = $('.pricing__switch');
    this.monthlyPrices = {
      basic: 29,
      pro: 79,
      premium: 149
    };
    this.yearlyPrices = {
      basic: 290,
      pro: 790,
      premium: 1490
    };
    this.init();
  }

  init() {
    if (this.toggle) {
      this.bindEvents();
    }
  }

  bindEvents() {
    this.toggle.addEventListener('click', () => this.togglePricing());
    this.toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.togglePricing();
      }
    });
  }

  togglePricing() {
    const isYearly = this.toggle.getAttribute('aria-checked') === 'true';
    const newState = !isYearly;
    
    this.toggle.setAttribute('aria-checked', newState.toString());
    this.updatePrices(newState);
  }

  updatePrices(isYearly) {
    const prices = isYearly ? this.yearlyPrices : this.monthlyPrices;
    const period = isYearly ? '/ano' : '/mês';
    
    Object.keys(prices).forEach(plan => {
      const priceElement = $(`.pricing-card--${plan} .pricing-card__amount`);
      const periodElement = $(`.pricing-card--${plan} .pricing-card__period`);
      
      if (priceElement) {
        this.animatePrice(priceElement, prices[plan]);
      }
      
      if (periodElement) {
        periodElement.textContent = period;
      }
    });
  }

  animatePrice(element, newPrice) {
    element.style.transform = 'scale(0.8)';
    element.style.opacity = '0.5';
    
    setTimeout(() => {
      element.textContent = newPrice;
      element.style.transform = 'scale(1)';
      element.style.opacity = '1';
    }, 150);
  }
}

// ==========================================================================
// Scroll Reveal Animation
// ==========================================================================

class ScrollReveal {
  constructor() {
    this.elements = $$('.scroll-reveal, .benefit-card, .pricing-card, .testimonial-card, .faq-item');
    this.init();
  }

  init() {
    this.bindEvents();
    this.checkElements();
  }

  bindEvents() {
    window.addEventListener('scroll', throttle(() => this.checkElements(), 100));
    window.addEventListener('resize', debounce(() => this.checkElements(), 250));
  }

  checkElements() {
    this.elements.forEach(element => {
      if (this.isElementInViewport(element)) {
        element.classList.add('revealed');
      }
    });
  }

  isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    return (
      rect.top <= windowHeight * 0.8 &&
      rect.bottom >= 0
    );
  }
}

// ==========================================================================
// Form Validation
// ==========================================================================

class FormValidator {
  constructor() {
    this.forms = $$('form');
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    this.forms.forEach(form => {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
      
      // Real-time validation
      const inputs = form.querySelectorAll('input, textarea');
      inputs.forEach(input => {
        input.addEventListener('blur', () => this.validateField(input));
        input.addEventListener('input', () => this.clearErrors(input));
      });
    });
  }

  handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const isValid = this.validateForm(form);
    
    if (isValid) {
      this.submitForm(form);
    }
  }

  validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });
    
    return isValid;
  }

  validateField(input) {
    const value = input.value.trim();
    const type = input.type;
    let isValid = true;
    let errorMessage = '';
    
    // Required validation
    if (input.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'Este campo é obrigatório';
    }
    
    // Email validation
    if (type === 'email' && value && !this.isValidEmail(value)) {
      isValid = false;
      errorMessage = 'Por favor, insira um email válido';
    }
    
    // Phone validation
    if (type === 'tel' && value && !this.isValidPhone(value)) {
      isValid = false;
      errorMessage = 'Por favor, insira um telefone válido';
    }
    
    this.showFieldError(input, errorMessage);
    return isValid;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
    return phoneRegex.test(phone);
  }

  showFieldError(input, message) {
    this.clearErrors(input);
    
    if (message) {
      input.classList.add('error');
      const errorElement = createElement('div', 'field-error', message);
      input.parentNode.appendChild(errorElement);
    }
  }

  clearErrors(input) {
    input.classList.remove('error');
    const errorElement = input.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.remove();
    }
  }

  async submitForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message
      this.showSuccessMessage(form);
      form.reset();
    } catch (error) {
      // Show error message
      this.showErrorMessage(form, 'Erro ao enviar formulário. Tente novamente.');
    } finally {
      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  showSuccessMessage(form) {
    const message = createElement('div', 'form-message form-message--success', 
      'Mensagem enviada com sucesso! Entraremos em contato em breve.');
    form.appendChild(message);
    
    setTimeout(() => message.remove(), 5000);
  }

  showErrorMessage(form, message) {
    const errorElement = createElement('div', 'form-message form-message--error', message);
    form.appendChild(errorElement);
    
    setTimeout(() => errorElement.remove(), 5000);
  }
}

// ==========================================================================
// Performance Optimization
// ==========================================================================

class PerformanceOptimizer {
  constructor() {
    this.init();
  }

  init() {
    this.lazyLoadImages();
    this.preloadCriticalResources();
    this.optimizeAnimations();
  }

  lazyLoadImages() {
    const images = $$('img[data-src]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('loading');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(img => {
        img.classList.add('loading');
        imageObserver.observe(img);
      });
    } else {
      // Fallback for older browsers
      images.forEach(img => {
        img.src = img.dataset.src;
      });
    }
  }

  preloadCriticalResources() {
    const criticalImages = [
      '/assets/images/hero-dashboard.svg',
      '/assets/icons/logo.svg'
    ];
    
    criticalImages.forEach(src => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);
    });
  }

  optimizeAnimations() {
    // Reduce animations for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.style.setProperty('--transition-fast', '0ms');
      document.documentElement.style.setProperty('--transition-normal', '0ms');
      document.documentElement.style.setProperty('--transition-slow', '0ms');
    }
  }
}

// ==========================================================================
// Analytics and Tracking
// ==========================================================================

class Analytics {
  constructor() {
    this.events = [];
    this.init();
  }

  init() {
    this.trackPageView();
    this.bindEvents();
  }

  bindEvents() {
    // Track button clicks
    $$('.btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.trackEvent('button_click', {
          button_text: e.target.textContent.trim(),
          button_class: e.target.className
        });
      });
    });

    // Track form submissions
    $$('form').forEach(form => {
      form.addEventListener('submit', () => {
        this.trackEvent('form_submit', {
          form_id: form.id || 'unknown'
        });
      });
    });

    // Track scroll depth
    let maxScroll = 0;
    window.addEventListener('scroll', throttle(() => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      );
      
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        
        if (maxScroll >= 25 && maxScroll < 50) {
          this.trackEvent('scroll_depth', { depth: '25%' });
        } else if (maxScroll >= 50 && maxScroll < 75) {
          this.trackEvent('scroll_depth', { depth: '50%' });
        } else if (maxScroll >= 75 && maxScroll < 90) {
          this.trackEvent('scroll_depth', { depth: '75%' });
        } else if (maxScroll >= 90) {
          this.trackEvent('scroll_depth', { depth: '90%' });
        }
      }
    }, 1000));
  }

  trackPageView() {
    this.trackEvent('page_view', {
      page: window.location.pathname,
      title: document.title
    });
  }

  trackEvent(eventName, properties = {}) {
    const event = {
      name: eventName,
      properties: {
        ...properties,
        timestamp: new Date().toISOString(),
        user_agent: navigator.userAgent,
        viewport: `${window.innerWidth}x${window.innerHeight}`
      }
    };
    
    this.events.push(event);
    
    // In a real application, you would send this to your analytics service
    console.log('Analytics Event:', event);
  }
}

// ==========================================================================
// Video Modal Manager
// ==========================================================================

class VideoModal {
  constructor() {
    this.modal = document.getElementById('video-modal');
    this.openBtn = document.getElementById('demo-btn');
    this.closeBtn = this.modal?.querySelector('.video-modal__close');
    this.overlay = this.modal?.querySelector('.video-modal__overlay');
    this.isOpen = false;
    this.focusableElements = [];
    this.previousFocus = null;
    
    this.init();
  }
  
  init() {
    if (!this.modal || !this.openBtn) return;
    
    this.openBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.open();
    });
    
    this.closeBtn?.addEventListener('click', () => this.close());
    this.overlay?.addEventListener('click', () => this.close());
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      
      if (e.key === 'Escape') {
        this.close();
      } else if (e.key === 'Tab') {
        this.handleTabNavigation(e);
      }
    });
  }
  
  open() {
    if (this.isOpen) return;
    
    this.isOpen = true;
    this.previousFocus = document.activeElement;
    
    // Update modal attributes
    this.modal.setAttribute('aria-hidden', 'false');
    this.modal.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Focus management
    this.updateFocusableElements();
    if (this.focusableElements.length > 0) {
      this.focusableElements[0].focus();
    }
  }
  
  close() {
    if (!this.isOpen) return;
    
    this.isOpen = false;
    
    // Update modal attributes
    this.modal.setAttribute('aria-hidden', 'true');
    this.modal.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    // Restore focus
    if (this.previousFocus) {
      this.previousFocus.focus();
    }
  }
  
  updateFocusableElements() {
    const focusableSelectors = [
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      'a[href]',
      '[tabindex]:not([tabindex="-1"])'
    ];
    
    this.focusableElements = Array.from(
      this.modal.querySelectorAll(focusableSelectors.join(', '))
    );
  }
  
  handleTabNavigation(e) {
    if (this.focusableElements.length === 0) return;
    
    const firstElement = this.focusableElements[0];
    const lastElement = this.focusableElements[this.focusableElements.length - 1];
    
    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }
}

// ==========================================================================
// Animated Numbers Manager
// ==========================================================================

class AnimatedNumbers {
  constructor() {
    this.numbers = [];
    this.observer = null;
    this.init();
  }
  
  init() {
    this.setupNumbers();
    this.setupObserver();
  }
  
  setupNumbers() {
    const numberElements = $$('.stat__number');
    
    numberElements.forEach(element => {
      const text = element.textContent.trim();
      let targetValue = 0;
      let suffix = '';
      
      // Parse different number formats
      if (text.includes('k+')) {
        targetValue = parseFloat(text.replace('k+', '')) * 1000;
        suffix = 'k+';
      } else if (text.includes('M+')) {
        targetValue = parseFloat(text.replace('M+', '')) * 1000000;
        suffix = 'M+';
      } else if (text.includes('%')) {
        targetValue = parseFloat(text.replace('%', ''));
        suffix = '%';
      } else {
        targetValue = parseFloat(text.replace(/[^0-9.]/g, ''));
        suffix = text.replace(/[0-9.]/g, '');
      }
      
      this.numbers.push({
        element,
        targetValue,
        suffix,
        currentValue: 0,
        hasAnimated: false
      });
      
      // Set initial value to 0
      element.textContent = '0' + (suffix === 'k+' || suffix === 'M+' ? '' : suffix);
    });
  }
  
  setupObserver() {
    const options = {
      threshold: 0.5,
      rootMargin: '0px 0px -50px 0px'
    };
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statsContainer = entry.target;
          this.animateNumbers();
        }
      });
    }, options);
    
    const statsContainer = $('.hero__stats');
    if (statsContainer) {
      this.observer.observe(statsContainer);
    }
  }
  
  animateNumbers() {
    this.numbers.forEach(numberData => {
      if (numberData.hasAnimated) return;
      
      numberData.hasAnimated = true;
      this.animateNumber(numberData);
    });
  }
  
  animateNumber(numberData) {
    const { element, targetValue, suffix } = numberData;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = targetValue * easeOut;
      
      // Format the number based on suffix
      let displayValue;
      if (suffix === 'k+') {
        displayValue = (currentValue / 1000).toFixed(currentValue >= 1000 ? 0 : 1) + 'k+';
      } else if (suffix === 'M+') {
        displayValue = (currentValue / 1000000).toFixed(currentValue >= 1000000 ? 0 : 1) + 'M+';
      } else if (suffix === '%') {
        displayValue = currentValue.toFixed(1) + '%';
      } else {
        displayValue = Math.floor(currentValue) + suffix;
      }
      
      element.textContent = displayValue;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }
  
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// ==========================================================================
// Application Initialization
// ==========================================================================

class FlowSyncApp {
  constructor() {
    this.components = {};
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
    } else {
      this.initializeComponents();
    }
  }

  initializeComponents() {
    try {
      // Initialize core components
      this.components.themeManager = new ThemeManager();
      this.components.navigationManager = new NavigationManager();
      this.components.navigationManager.setupSmoothScroll();
      this.components.scrollReveal = new ScrollReveal();
      this.components.performanceOptimizer = new PerformanceOptimizer();
      this.components.analytics = new Analytics();
      
      // Update footer year
      this.updateFooterYear();
      
      // Initialize typewriter animation
      const typewriterElement = $('.hero__highlight');
      if (typewriterElement) {
        this.components.typewriter = new TypewriterAnimation(
          typewriterElement,
          AppState.typewriterTexts,
          { typeSpeed: 80, deleteSpeed: 40, pauseTime: 2000 }
        );
      }
      
      // Initialize testimonials carousel
      if ($('.testimonials__track')) {
        this.components.testimonials = new TestimonialsCarousel();
      }
      
      // Initialize FAQ accordion
      if ($('.faq-item')) {
        this.components.faq = new FAQAccordion();
      }
      
      // Initialize pricing toggle
      if ($('.pricing__switch')) {
        this.components.pricing = new PricingToggle();
      }
      
      // Initialize form validation
      if ($$('form').length > 0) {
        this.components.formValidator = new FormValidator();
      }
      
      // Initialize video modal
      this.components.videoModal = new VideoModal();
      
      // Initialize animated numbers
      this.components.animatedNumbers = new AnimatedNumbers();
      
      console.log('FlowSync Pro initialized successfully!');
      
    } catch (error) {
      console.error('Error initializing FlowSync Pro:', error);
    }
  }

  // Public API for external integrations
  getComponent(name) {
    return this.components[name];
  }

  updateFooterYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  trackEvent(eventName, properties) {
    if (this.components.analytics) {
      this.components.analytics.trackEvent(eventName, properties);
    }
  }
}

// ==========================================================================
// Global Initialization
// ==========================================================================

// Initialize the application
const app = new FlowSyncApp();

// Make app globally available for debugging and external integrations
window.FlowSyncApp = app;

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FlowSyncApp;
}