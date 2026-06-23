// Khausik Enterprises - Client Side Interactivity Script

document.addEventListener('DOMContentLoaded', () => {
  
  // --- DOM Elements ---
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  
  const quoteModal = document.getElementById('quoteModal');
  const quoteModalBackdrop = document.getElementById('quoteModalBackdrop');
  const quoteModalClose = document.getElementById('quoteModalClose');
  const quoteModalForm = document.getElementById('quoteModalForm');
  const rfqProductSelect = document.getElementById('rfqProduct');
  
  const faqAccordionTriggers = document.querySelectorAll('.accordion-trigger');
  
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsSection = document.querySelector('.stats-section');

  // --- Sticky Header Scroll ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    scrollSpy();
  });

  // --- Active Nav scroll spy ---
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, footer');

  function scrollSpy() {
    let currentSectionId = 'home';
    const scrollPosition = window.scrollY + 120; // Offset for sticky header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
        if (sectionId) {
          currentSectionId = sectionId;
        }
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // --- Mobile Hamburger Menu ---
  function toggleMobileMenu() {
    mobileNavOverlay.classList.toggle('open');
    menuToggle.classList.toggle('active');
    
    // Animate burger bars
    const spans = menuToggle.querySelectorAll('span');
    if (menuToggle.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  }

  menuToggle.addEventListener('click', toggleMobileMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNavOverlay.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // --- B2B Bulk Quote Modal Operations ---
  function openModal(preSelectedProduct = '') {
    // If quote trigger came from a product card, pre-select it
    if (preSelectedProduct && rfqProductSelect) {
      rfqProductSelect.value = preSelectedProduct;
    } else if (rfqProductSelect) {
      rfqProductSelect.selectedIndex = 0;
    }
    
    quoteModal.style.display = 'flex';
    quoteModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock scrolling
    
    // Trigger paint layout then slide in
    setTimeout(() => {
      quoteModal.classList.add('open');
    }, 10);
  }

  function closeModal() {
    quoteModal.classList.remove('open');
    quoteModalBackdrop.classList.remove('open');
    document.body.style.overflow = 'auto'; // Unlock scrolling
    
    setTimeout(() => {
      quoteModal.style.display = 'none';
    }, 400); // Wait for transition
  }

  // Event delegation to capture modal openings
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('open-quote-modal')) {
      const product = e.target.getAttribute('data-product') || '';
      openModal(product);
    }
  });

  if (quoteModalClose) {
    quoteModalClose.addEventListener('click', closeModal);
  }
  if (quoteModalBackdrop) {
    quoteModalBackdrop.addEventListener('click', closeModal);
  }

  // Esc key closes modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && quoteModal.classList.contains('open')) {
      closeModal();
    }
  });

  // --- WhatsApp RFQ String Compiler ---
  if (quoteModalForm) {
    quoteModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const buyerName = document.getElementById('rfqName').value.trim();
      const companyName = document.getElementById('rfqCompany').value.trim();
      const phoneNum = document.getElementById('rfqPhone').value.trim();
      const emailAddr = document.getElementById('rfqEmail').value.trim() || 'Not Provided';
      const product = document.getElementById('rfqProduct').value;
      const qty = document.getElementById('rfqQty').value;
      const material = document.getElementById('rfqMaterial').value;
      const message = document.getElementById('rfqMessage').value.trim() || 'No additional custom specs provided.';

      // Format B2B RFQ message
      let rfqMsg = `🏭 *B2B BULK RFQ - KHAUSIK ENTERPRISES* 🏭\n`;
      rfqMsg += `----------------------------------------------\n`;
      rfqMsg += `👤 *Buyer Name:* ${buyerName}\n`;
      rfqMsg += `🏢 *Company:* ${companyName}\n`;
      rfqMsg += `📞 *Phone:* ${phoneNum}\n`;
      rfqMsg += `📧 *Email:* ${emailAddr}\n\n`;
      
      rfqMsg += `📦 *Product Category:* ${product}\n`;
      rfqMsg += `🔢 *Required Volume:* ${qty}\n`;
      rfqMsg += `🔬 *Rubber Compound:* ${material}\n\n`;
      
      rfqMsg += `📋 *Specifications & Guidelines:* \n`;
      rfqMsg += `"${message}"\n`;
      rfqMsg += `----------------------------------------------\n`;
      rfqMsg += `⚠️ _I confirm this request meets the factory MOQ of 500+ pieces._`;

      const encodedText = encodeURIComponent(rfqMsg);
      const waUrl = `https://api.whatsapp.com/send?phone=918700672087&text=${encodedText}`;

      // Reset form and close modal
      quoteModalForm.reset();
      closeModal();

      // Alert or open WA
      window.open(waUrl, '_blank');
    });
  }

  // --- FAQ Accordion Toggling ---
  faqAccordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const item = this.parentElement;
      const icon = this.querySelector('.acc-icon');
      
      // Close other accordion items
      document.querySelectorAll('.accordion-item').forEach(accItem => {
        if (accItem !== item && accItem.classList.contains('active')) {
          accItem.classList.remove('active');
          accItem.querySelector('.acc-icon').textContent = '+';
        }
      });

      // Toggle current item
      item.classList.toggle('active');
      
      if (item.classList.contains('active')) {
        icon.textContent = '-';
      } else {
        icon.textContent = '+';
      }
    });
  });

  // --- Animated Counter Stats ---
  let countTriggered = false;

  function runCounter() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      let count = 0;
      // Adjust speed depending on number size
      const duration = 2000; // 2 seconds
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const timer = setInterval(() => {
        if (target <= 50) {
          count += 1;
        } else if (target <= 500) {
          count += 5;
        } else {
          count += 20;
        }
        
        if (count >= target) {
          stat.textContent = target;
          clearInterval(timer);
        } else {
          stat.textContent = count;
        }
      }, stepTime);
    });
  }

  // Intersection Observer for Stats Section
  if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countTriggered) {
          countTriggered = true;
          runCounter();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  } else {
    // Fallback if IntersectionObserver not supported
    setTimeout(runCounter, 1000);
  }
});
