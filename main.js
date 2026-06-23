/**
 * Interactive Scripting for Madhurjya Gogoi Personal Brand Website
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initFAQAccordion();
  initGalleryLightbox();
  initContactForm();
});

/**
 * 1. Sticky Header Scroll Effect
 */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  // Initial check
  handleScroll();
}

/**
 * 2. Mobile Nav Drawer Menu Toggle
 */
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const toggleMenu = () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent background scrolling when menu is active on mobile
    if (!isExpanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };
  
  navToggle.addEventListener('click', toggleMenu);
  
  // Close menu when navigation links are clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
      toggleMenu();
    }
  });
}

/**
 * 3. Viewport Intersection Observer for Scroll Reveals
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-up');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 4. FAQ Accordion with Smooth height Transition
 */
function initFAQAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const isExpanded = header.getAttribute('aria-expanded') === 'true';
      const contentId = header.getAttribute('aria-controls');
      const content = document.getElementById(contentId);
      
      // Close other accordion items
      accordionHeaders.forEach(otherHeader => {
        if (otherHeader !== header && otherHeader.getAttribute('aria-expanded') === 'true') {
          otherHeader.setAttribute('aria-expanded', 'false');
          const otherContent = document.getElementById(otherHeader.getAttribute('aria-controls'));
          otherContent.style.maxHeight = '0';
          setTimeout(() => {
            otherContent.setAttribute('hidden', '');
          }, 400); // Wait for transition to end
        }
      });
      
      // Toggle current item
      if (isExpanded) {
        header.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = '0';
        setTimeout(() => {
          content.setAttribute('hidden', '');
        }, 400);
      } else {
        header.setAttribute('aria-expanded', 'true');
        content.removeAttribute('hidden');
        // Set dynamic max-height based on content height
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/**
 * 5. Lightbox for Visual Gallery Placeholders
 */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  
  let currentIndex = 0;
  const itemsArray = Array.from(galleryItems);
  
  const updateLightboxContent = (index) => {
    const item = itemsArray[index];
    const path = item.getAttribute('data-src');
    const title = item.getAttribute('data-title');
    const imgElement = item.querySelector('img');
    const altText = imgElement ? imgElement.getAttribute('alt') : title;
    
    if (lightboxImage) {
      lightboxImage.setAttribute('src', path);
      lightboxImage.setAttribute('alt', altText);
    }
    
    if (lightboxCaption) {
      lightboxCaption.textContent = title;
    }
  };
  
  const openLightbox = (index) => {
    currentIndex = index;
    updateLightboxContent(currentIndex);
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  
  const closeLightbox = () => {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  
  const nextImage = () => {
    currentIndex = (currentIndex + 1) % itemsArray.length;
    updateLightboxContent(currentIndex);
  };
  
  const prevImage = () => {
    currentIndex = (currentIndex - 1 + itemsArray.length) % itemsArray.length;
    updateLightboxContent(currentIndex);
  };
  
  // Attach listeners using event delegation on the gallery grid container
  const galleryGrid = document.querySelector('.gallery-grid');
  if (galleryGrid) {
    galleryGrid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (item) {
        const index = itemsArray.indexOf(item);
        if (index !== -1) {
          openLightbox(index);
        }
      }
    });
  }
  
  // Close triggers
  lightboxClose.addEventListener('click', closeLightbox);
  
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });
  
  // Nav triggers
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    nextImage();
  });
  
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    prevImage();
  });
  
  // Keyboard access
  document.addEventListener('keydown', (e) => {
    if (lightbox.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    }
  });
}

/**
 * 6. Contact Form Validation & WhatsApp Redirect Compilation
 */
function initContactForm() {
  const form = document.getElementById('connectForm');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get fields
    const name = document.getElementById('formName').value.trim();
    const venture = document.getElementById('formVenture').value;
    const message = document.getElementById('formMessage').value.trim();
    
    if (!name || !message) {
      alert('Please fill out all required fields.');
      return;
    }
    
    // Compile formatted WhatsApp message body
    const introLine = `Hi Madhurjya, I am reaching out from your website portfolio.`;
    const detailsLine = `Name: ${name}\nSubject: Inquiry regarding ${venture}\nMessage: ${message}`;
    const fullText = `${introLine}\n\n${detailsLine}`;
    
    // Encode text
    const encodedText = encodeURIComponent(fullText);
    
    // Redirect url configuration
    // Since no personal phone number is displayed to public without explicit permission,
    // we use a blank phone number string format which launches WhatsApp contact selector or prompts.
    const whatsappUrl = `https://wa.me/?text=${encodedText}`;
    
    // Open in a new tab
    window.open(whatsappUrl, '_blank');
  });
}
