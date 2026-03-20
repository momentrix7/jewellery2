/* =========================================================
   AURUMÉ JEWELS — Premium Luxury Jewellery Website
   JavaScript — Interactions, Animations, Filtering
   ========================================================= */

(function () {
  'use strict';

  /* ---------------------------------------------------
     1. PRELOADER
     --------------------------------------------------- */
  const preloader = document.getElementById('preloader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('loaded');
    }, 2000); // Show preloader for 2 seconds
  });

  /* ---------------------------------------------------
     2. NAVBAR — Scroll Effect & Active Link
     --------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  function updateActiveLink() {
    const scrollPos = window.scrollY + 150;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    updateActiveLink();
  });

  /* ---------------------------------------------------
     3. MOBILE NAV TOGGLE
     --------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close mobile menu on click outside
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ---------------------------------------------------
     4. SCROLL-REVEAL ANIMATIONS
     --------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const triggerPoint = windowHeight * 0.88;

    revealElements.forEach((el) => {
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < triggerPoint) {
        el.classList.add('revealed');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  // Trigger once on load for elements already in view
  window.addEventListener('load', () => {
    setTimeout(revealOnScroll, 100);
  });

  /* ---------------------------------------------------
     5. PRODUCT FILTERING
     --------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      productCards.forEach((card) => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          card.classList.remove('hide');
          card.style.animation = 'productFadeIn 0.5s ease forwards';
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // Add the animation keyframe dynamically
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes productFadeIn {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `;
  document.head.appendChild(styleSheet);

  /* ---------------------------------------------------
     6. BACK TO TOP BUTTON
     --------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------
     7. CONTACT FORM HANDLING
     --------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');

    // Show success feedback
    const submitBtn = contactForm.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<span>✓ Appointment Requested!</span>';
    submitBtn.style.background = '#25D366';
    submitBtn.style.pointerEvents = 'none';

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.background = '';
      submitBtn.style.pointerEvents = '';
      contactForm.reset();
    }, 3000);
  });

  /* ---------------------------------------------------
     8. NEWSLETTER FORM HANDLING
     --------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = newsletterForm.querySelector('button');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = '✓ Subscribed!';
    submitBtn.style.background = '#25D366';

    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.style.background = '';
      newsletterForm.reset();
    }, 2500);
  });

  /* ---------------------------------------------------
     9. SMOOTH SCROLL FOR ANCHOR LINKS
     --------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  /* ---------------------------------------------------
     10. STAGGER ANIMATION DELAYS FOR REVEALS
     --------------------------------------------------- */
  function addStaggerDelays() {
    // Collections grid
    const collectionCards = document.querySelectorAll('.collections-grid .collection-card');
    collectionCards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.1}s`;
    });

    // Why-us cards
    const whyUsCards = document.querySelectorAll('.why-us-grid .why-us-card');
    whyUsCards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.1}s`;
    });

    // Product cards
    const prodCards = document.querySelectorAll('.products-grid .product-card');
    prodCards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.1}s`;
    });

    // Testimonial cards
    const testCards = document.querySelectorAll('.testimonials-grid .testimonial-card');
    testCards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.15}s`;
    });
  }

  addStaggerDelays();

  /* ---------------------------------------------------
     11. COUNTER ANIMATION FOR ABOUT STATS
     --------------------------------------------------- */
  const statElements = document.querySelectorAll('.about-stat h4');
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;

    const statsSection = document.querySelector('.about-stats');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      statsAnimated = true;

      statElements.forEach((el) => {
        const text = el.textContent;
        const match = text.match(/(\d+)/);
        if (!match) return;

        const target = parseInt(match[0], 10);
        const suffix = text.replace(match[0], '');
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Ease-out quad
          const eased = 1 - (1 - progress) * (1 - progress);
          const current = Math.floor(eased * target);

          el.textContent = current + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = target + suffix;
          }
        }

        requestAnimationFrame(updateCounter);
      });
    }
  }

  window.addEventListener('scroll', animateCounters);

  /* ---------------------------------------------------
     12. PARALLAX-LIKE EFFECT ON HERO
     --------------------------------------------------- */
  const heroContent = document.querySelector('.hero-content');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      const opacity = 1 - scrolled / (window.innerHeight * 0.8);
      const translateY = scrolled * 0.3;

      if (heroContent) {
        heroContent.style.opacity = Math.max(opacity, 0);
        heroContent.style.transform = `translateY(${translateY}px)`;
      }
    }
  });

  /* ---------------------------------------------------
     13. IMAGE LAZY LOADING POLYFILL (for older browsers)
     --------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            // If browser doesn't support native lazy, load via JS
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            imageObserver.unobserve(img);
          }
        });
      },
      { rootMargin: '100px' }
    );

    lazyImages.forEach((img) => imageObserver.observe(img));
  }

  /* ---------------------------------------------------
     14. KEYBOARD ACCESSIBILITY
     --------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    // Close mobile nav on Escape
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

})();
