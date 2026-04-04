import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';

document.addEventListener("DOMContentLoaded", function () {
  // Use progressive loading to unblock the main thread early
  requestAnimationFrame(async () => {
    const isPagesDir = window.location.pathname.includes('/pages/');
    const basePath = isPagesDir ? '..' : '.';

    // Render Layout Components asynchronously
    queueMicrotask(() => {
      renderHeader(basePath);
      renderFooter(basePath);
    });

    // Initialize Application Logic smoothly
    await initApp(basePath);
  });
});

async function initApp(basePath = '.') {
  // Fetch Country Options
  let countryOptionsHTML = '';
  try {
    const assetsPath = basePath === '.' ? 'assets' : '../assets';
    const response = await fetch(`${assetsPath}/js/data/countries.json`);
    const countryCodes = await response.json();
    countryOptionsHTML = countryCodes.map(c => `<option value="${c.code}">${c.flag} ${c.code}</option>`).join('');
  } catch (error) {
    console.error("Error loading countries:", error);
  }
  /* =====================
     SMOOTH SCROLL ANCHOR LINKS
     ===================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  /* =====================
     ACTIVE NAV LINK
     ===================== */
  function setActiveNavLink() {
    const currentPage = window.location.pathname.split("/").pop() || "";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");

      // Home page handle
      if ((currentPage === "" || currentPage === "index.html") && (href === "/" || href === "index.html" || href === "../index.html")) {
        link.classList.add("active");
      }
      // Other pages handle
      else if (
        currentPage === href ||
        "/" + currentPage === href ||
        "../" + currentPage === href ||
        href === currentPage + ".html" ||
        href === "/" + currentPage + ".html" ||
        href === "../" + currentPage + ".html"
      ) {
        link.classList.add("active");
      }
    });
  }

  // Call immediately as we are already in DOMContentLoaded (or after render)
  setActiveNavLink();

  /* =====================
     FORM VALIDATION & UTILS
     ===================== */
  window.validateEmail = function (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  window.validatePhone = function (phone) {
    const phoneRegex = /^[\d\+\-\s\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
  }

  /* =====================
     SCROLL ANIMATIONS (Fast & SEO-Friendly)
     ===================== */
  function initScrollReveal() {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // List of elements to animate smoothly
    const elementsToReveal = document.querySelectorAll(`
      .section-title, 
      .hero-text, 
      .project-card, 
      .project-card-new, 
      .service-card, 
      .stat-card, 
      .office-card, 
      .info-box, 
      .company-info-content, 
      .development-content, 
      .contact-info-wrapper, 
      .contact-form-wrapper,
      .spec-card,
      .gallery-item
    `);

    // Add staggered delay for elements appearing in grids
    elementsToReveal.forEach((el, index) => {
      // Basic styling added via JS to not block CSS paint initially
      el.classList.add('reveal-up');

      // Delay computation for staggered effect mainly used for siblings
      const delay = (index % 4) * 0.1;
      el.style.setProperty('--reveal-delay', `${delay}s`);

      revealObserver.observe(el);
    });

    // Specific scale reveal for main images
    document.querySelectorAll('.company-info-logo img, .carousel-image.active, .hero-background').forEach((img) => {
      img.classList.add('reveal-scale');
      revealObserver.observe(img);
    });
  }

  // Inject animation CSS dynamically (lightweight & avoids render blocking)
  const styles = document.createElement("style");
  styles.textContent = `
    .reveal-up {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.8s cubic-bezier(0.165, 0.84, 0.44, 1), 
                  transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1);
      transition-delay: var(--reveal-delay, 0s);
      will-change: opacity, transform;
    }
    .reveal-scale {
      opacity: 0;
      transform: scale(0.95);
      transition: opacity 1.2s ease-out, transform 1.2s ease-out;
      will-change: opacity, transform;
    }
    .is-revealed {
      opacity: 1 !important;
      transform: translateY(0) scale(1) !important;
    }
    /* Fallback for disabled JS or fast scrolling */
    @media (prefers-reduced-motion: reduce) {
      .reveal-up, .reveal-scale {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }
  `;
  document.head.appendChild(styles);

  setTimeout(initScrollReveal, 100);

  /* =====================
     NUMBER COUNTER ANIMATION
     ===================== */
  function animateCounters() {
    const counterElements = document.querySelectorAll(".stat-card h3");

    counterElements.forEach((element) => {
      const finalValue = element.textContent.replace(/\D/g, "");
      const increment = parseInt(finalValue) / 50;
      let currentValue = 0;

      const counter = setInterval(() => {
        currentValue += increment;
        if (currentValue >= parseInt(finalValue)) {
          element.textContent =
            finalValue +
            (element.textContent.replace(/\d/g, "")
              ? element.textContent.match(/[^\d]/g).join("")
              : "");
          clearInterval(counter);
        } else {
          element.textContent =
            Math.floor(currentValue) +
            (element.textContent.replace(/\d/g, "")
              ? element.textContent.match(/[^\d]/g).join("")
              : "");
        }
      }, 30);
    });
  }

  const statsSection = document.querySelector(".stats-grid");
  if (statsSection) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            !entry.target.hasAttribute("data-animated")
          ) {
            animateCounters();
            entry.target.setAttribute("data-animated", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    observer.observe(statsSection);
  }

  /* =====================
     LAZY LOADING IMAGES
     ===================== */
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll("img[data-src]").forEach((img) => {
      imageObserver.observe(img);
    });
  }

  /* =====================
     HEADER SCROLL EFFECT
     ===================== */
  const header = document.querySelector(".header");
  let lastScrollTop = 0;

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
      if (header) header.classList.add("scrolled");
    } else {
      if (header) header.classList.remove("scrolled");
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });


  /* =====================
     FORM SUBMISSION HANDLERS
     ===================== */

  window.showNotification = function (message, type = 'success') {
    let bgColor = type === 'success' ? "linear-gradient(to right, #00b09b, #96c93d)" : "linear-gradient(to right, #ff5f6d, #ffc371)";

    Toastify({
      text: message,
      duration: 4000,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "left", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
        background: bgColor,
        fontFamily: "'Cairo', sans-serif",
        fontSize: "16px",
        borderRadius: "8px",
        padding: "12px 20px"
      }
    }).showToast();
  };

  const showNotification = window.showNotification;

  window.showLoadingOverlay = function() {
    const overlay = document.createElement('div');
    overlay.id = 'form-loading-overlay';
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background-color: rgba(255, 255, 255, 0.95);
      z-index: 99999; display: flex; flex-direction: column;
      justify-content: center; align-items: center;
      transition: opacity 0.3s ease;
    `;
    
    const spinner = document.createElement('div');
    spinner.style.cssText = `
      width: 70px; height: 70px;
      border: 5px solid rgba(166, 53, 69, 0.1);
      border-top: 5px solid var(--primary-accent, #a63545);
      border-radius: 50%;
      animation: form-spin 1s linear infinite;
    `;
    
    const text = document.createElement('p');
    text.textContent = 'جاري إرسال طلبك...';
    text.style.cssText = `
      margin-top: 24px; font-family: "Cairo", sans-serif;
      font-size: 20px; color: var(--primary-dark, #0d213b);
      font-weight: 700;
    `;
    
    if (!document.getElementById('form-spinner-keyframes')) {
      const style = document.createElement('style');
      style.id = 'form-spinner-keyframes';
      style.textContent = '@keyframes form-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
      document.head.appendChild(style);
    }
    
    overlay.appendChild(spinner);
    overlay.appendChild(text);
    document.body.appendChild(overlay);
  };

  window.hideLoadingOverlay = function() {
    const overlay = document.getElementById('form-loading-overlay');
    if (overlay) overlay.remove();
  };

  async function handleFormSubmit(container, nameInput, phoneCode, phoneInput, submitBtn, selectedBudget, selectedUnitType) {
    const name = nameInput.value.trim();
    const code = phoneCode.value;
    const phone = phoneInput.value.trim();

    if (!name || !phone) {
      showNotification("الرجاء ملء جميع الحقول", "error");
      return;
    }

    if (!window.validatePhone(phone)) {
      showNotification("الرجاء إدخال رقم هاتف صحيح", "error");
      return;
    }

    // Preprocess the phone number: remove non-digits and leading zero
    let cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = cleanPhone.substring(1);
    }
    let cleanCode = code.replace(/[^0-9]/g, '');
    const fullPhone = `+${cleanCode}${cleanPhone}`;
    const provider = selectedBudget ? `madinetmasr (Budget: ${selectedBudget})` : "madinetmasr"; // Appended budget for tracking

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "جاري الإرسال...";
    
    window.showLoadingOverlay();

    try {
      const payload = { name, phone: fullPhone, provider };
      if (selectedUnitType) {
        payload.unitType = selectedUnitType;
      }

      const response = await fetch("https://seashell-koala-848874.hostingersite.com/api/v1/forms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        // Google Ads Conversion tracking
        if (typeof gtag !== 'undefined') {
          gtag('event', 'conversion', {
            'send_to': 'AW-17971576405/ln3fCOuj8f4bENX8wflC',
            'transaction_id': ''
          });
        }

        // Redirect to confirmation page
        setTimeout(() => {
          const isPagesDir = window.location.pathname.includes('/pages/');
          const basePath = isPagesDir ? '../' : './';
          window.location.href = basePath + 'confirmation.html';
        }, 500); // 500ms delay to smoothly show the loading screen
      } else {
        window.hideLoadingOverlay();
        showNotification(data.message || "حدث خطأ أثناء إرسال النموذج.", "error");
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      window.hideLoadingOverlay();
      showNotification("تعذر الاتصال بالخادم. حاول مرة أخرى لاحقاً.", "error");
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }

  // Universal Form Handler (Covers Index and Contact Pages)
  const allForms = document.querySelectorAll(".contact-form-box, .contact-page-form");
  allForms.forEach(formContainer => {
    const isPageForm = formContainer.classList.contains('contact-page-form');

    const nameInput = isPageForm
      ? formContainer.querySelector('input[type="text"]')
      : formContainer.querySelector(".form-input");

    const phoneCode = isPageForm
      ? formContainer.querySelector('select')
      : formContainer.querySelector(".phone-code");

    const phoneInput = isPageForm
      ? formContainer.querySelector('input[type="tel"]')
      : formContainer.querySelector(".phone-input");

    const submitBtn = isPageForm
      ? formContainer.querySelector('button[type="submit"]')
      : formContainer.querySelector(".btn-submit");

    if (phoneCode && countryOptionsHTML) {
      phoneCode.innerHTML = countryOptionsHTML;
    }

    if (nameInput && phoneCode && phoneInput && submitBtn) {
      const triggerEvent = isPageForm ? "submit" : "click";

      const eventTarget = isPageForm ? formContainer : submitBtn;

      eventTarget.addEventListener(triggerEvent, (e) => {
        e.preventDefault();
        
        let selectedUnitType = null;
        let selectedBudget = null;

        const unitInput = formContainer.querySelector('.unit-input');
        const unitSection = formContainer.querySelector('.unit-type-section');
        const budgetInput = formContainer.querySelector('.budget-input');
        const budgetSection = formContainer.querySelector('.budget-section');
        
        if (unitInput) {
          selectedUnitType = unitInput.value;
          if (!selectedUnitType) {
            if (unitSection) unitSection.classList.add('invalid');
            showNotification("الرجاء تحديد نوع الوحدة المطلوية", "error");
            return;
          }
        }

        if (budgetInput) {
          selectedBudget = budgetInput.value;
          if (!selectedBudget) {
            if (budgetSection) budgetSection.classList.add('invalid');
            showNotification("الرجاء تحديد الميزانية المناسبة", "error");
            return;
          }
        }
        
        handleFormSubmit(formContainer, nameInput, phoneCode, phoneInput, submitBtn, selectedBudget, selectedUnitType);
      });
    }
  });

  // Initialize Custom Dropdowns
  const customDropdowns = document.querySelectorAll('.custom-dropdown-container');
  customDropdowns.forEach(dropdown => {
    const selected = dropdown.querySelector('.custom-dropdown-selected');
    const optionsContainer = dropdown.querySelector('.custom-dropdown-options');
    const options = dropdown.querySelectorAll('.custom-dropdown-option');
    const hiddenInput = dropdown.querySelector('input[type="hidden"]');
    const selectedText = selected.querySelector('.selected-text');
    const mainIcon = selected.querySelector('.main-icon');
    const sectionParent = dropdown.closest('div[class*="-section"]');

    selected.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.custom-dropdown-options').forEach(opt => {
        if (opt !== optionsContainer) opt.classList.remove('active');
      });
      document.querySelectorAll('.custom-dropdown-selected').forEach(sel => {
        if (sel !== selected) sel.classList.remove('active');
      });
      optionsContainer.classList.toggle('active');
      selected.classList.toggle('active');
    });

    options.forEach(option => {
      option.addEventListener('click', () => {
        selectedText.textContent = option.textContent.trim();
        hiddenInput.value = option.dataset.value;
        const iconClass = option.querySelector('i').className;
        mainIcon.className = iconClass + ' main-icon';
        
        optionsContainer.classList.remove('active');
        selected.classList.remove('active');
        selected.classList.add('has-value');
        if (sectionParent) sectionParent.classList.remove('invalid');
      });
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.custom-dropdown-options').forEach(opt => opt.classList.remove('active'));
    document.querySelectorAll('.custom-dropdown-selected').forEach(sel => sel.classList.remove('active'));
  });

  /* =====================
     PROJECT FILTER DROPDOWN
     ===================== */
  window.filterProjects = function (category, location) {
    const cards = document.querySelectorAll(".project-card");

    cards.forEach((card) => {
      let shouldShow = true;

      if (category && category !== "all") {
        shouldShow = card.dataset.category === category;
      }

      if (location && location !== "all") {
        shouldShow = shouldShow && card.dataset.location === location;
      }

      card.style.display = shouldShow ? "block" : "none";
      card.style.animation = shouldShow ? "fadeInUp 0.3s ease-out" : "none";
    });
  }

  /* =====================
     THEME TOGGLE
     ===================== */
  function initTheme() {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  initTheme();

  /* =====================
     BACK TO TOP BUTTON
     ===================== */
  function createBackToTopButton() {
    if (document.getElementById("backToTop")) return; // Prevent duplicate

    const backToTopBtn = document.createElement("button");
    backToTopBtn.id = "backToTop";
    backToTopBtn.innerHTML = "↑";
    backToTopBtn.style.cssText = `
          position: fixed;
          bottom: 100px;
          left: 30px;
          width: 50px;
          height: 50px;
          background-color: #a63545;
          color: #ffffff;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1.5rem;
          font-weight: bold;
          display: none;
          align-items: center;
          justify-content: center;
          z-index: 998;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
      `;

    document.body.appendChild(backToTopBtn);

    window.addEventListener("scroll", function () {
      if (window.pageYOffset > 300) {
        backToTopBtn.style.display = "flex";
      } else {
        backToTopBtn.style.display = "none";
      }
    });

    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });

    backToTopBtn.addEventListener("mouseover", function () {
      this.style.backgroundColor = "#8a2a38";
      this.style.transform = "scale(1.1)";
    });

    backToTopBtn.addEventListener("mouseout", function () {
      this.style.backgroundColor = "#a63545";
      this.style.transform = "scale(1)";
    });
  }
  createBackToTopButton();

  /* =====================
     CAROUSEL FUNCTIONALITY
     ===================== */
  const carouselImages = document.querySelectorAll(".carousel-image");
  if (carouselImages.length > 0) {
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    let currentIndex = 0;
    let autoSlideInterval;
    let isTransitioning = false;

    function showSlide(index) {
      if (isTransitioning) return;
      isTransitioning = true;

      carouselImages.forEach((img) => img.classList.remove("active"));
      dots.forEach((dot) => dot.classList.remove("active"));

      carouselImages[index].classList.add("active");
      if (dots[index]) {
        dots[index].classList.add("active");
      }

      setTimeout(() => {
        isTransitioning = false;
      }, 500);
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % carouselImages.length;
      showSlide(currentIndex);
    }

    function prevSlide() {
      currentIndex =
        (currentIndex - 1 + carouselImages.length) % carouselImages.length;
      showSlide(currentIndex);
    }

    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoSlide() {
      clearInterval(autoSlideInterval);
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", function () {
        stopAutoSlide();
        currentIndex = index;
        showSlide(currentIndex);
        startAutoSlide();
      });
    });

    startAutoSlide();

    const carouselContainer = document.querySelector(".carousel-container");
    if (carouselContainer) {
      carouselContainer.addEventListener("mouseenter", stopAutoSlide);
      carouselContainer.addEventListener("mouseleave", startAutoSlide);
    }

  }

  /* =====================
     TAJ CITY CAROUSEL
     ===================== */
  const tajImages = document.querySelectorAll(".taj-carousel-image");
  if (tajImages.length > 0) {
    const tajDots = document.querySelectorAll(".taj-dot");
    const tajPrevBtn = document.querySelector(".taj-prev-btn");
    const tajNextBtn = document.querySelector(".taj-next-btn");
    let tajCurrentIndex = 0;
    let tajAutoSlideInterval;

    function tajShowSlide(index) {
      tajImages.forEach((img) => img.classList.remove("active"));
      tajDots.forEach((dot) => dot.classList.remove("active"));
      tajImages[index].classList.add("active");
      if (tajDots[index]) tajDots[index].classList.add("active");
    }
    function tajNextSlide() {
      tajCurrentIndex = (tajCurrentIndex + 1) % tajImages.length;
      tajShowSlide(tajCurrentIndex);
    }
    function tajPrevSlide() {
      tajCurrentIndex =
        (tajCurrentIndex - 1 + tajImages.length) % tajImages.length;
      tajShowSlide(tajCurrentIndex);
    }
    function tajStartAutoSlide() {
      tajAutoSlideInterval = setInterval(tajNextSlide, 4000);
    }
    function tajStopAutoSlide() {
      clearInterval(tajAutoSlideInterval);
    }
    if (tajNextBtn) {
      tajNextBtn.addEventListener("click", function () {
        tajStopAutoSlide();
        tajNextSlide();
        tajStartAutoSlide();
      });
    }
    if (tajPrevBtn) {
      tajPrevBtn.addEventListener("click", function () {
        tajStopAutoSlide();
        tajPrevSlide();
        tajStartAutoSlide();
      });
    }
    tajDots.forEach((dot, index) => {
      dot.addEventListener("click", function () {
        tajStopAutoSlide();
        tajCurrentIndex = index;
        tajShowSlide(tajCurrentIndex);
        tajStartAutoSlide();
      });
    });
    tajStartAutoSlide();
    const tajCarouselContainer = document.querySelector(
      ".taj-carousel-container",
    );
    if (tajCarouselContainer) {
      tajCarouselContainer.addEventListener("mouseenter", tajStopAutoSlide);
      tajCarouselContainer.addEventListener("mouseleave", tajStartAutoSlide);
    }
  }

  /* =====================
     SMOOTH PAGE TRANSITIONS
     ===================== */
  // Already in DOMContentLoaded, so run immediately
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease-in";
    document.body.style.opacity = "1";
  }, 100);

  /* =====================
     PARALLAX EFFECT
     ===================== */
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll(
      ".hero-background, .hero-overlay",
    );

    parallaxElements.forEach((element) => {
      if (element) {
        element.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    });
  });

  /* =====================
     INTERACTIVE FORM INPUTS
     ===================== */
  const inputs = document.querySelectorAll(".form-input, .phone-input");

  inputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.parentElement.classList.add("focused");
    });

    input.addEventListener("blur", function () {
      if (!this.value) {
        this.parentElement.classList.remove("focused");
      }
    });

    input.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      ripple.classList.add("ripple");

      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* =====================
     ENHANCED BUTTON INTERACTIONS
     ===================== */
  const buttons = document.querySelectorAll(
    ".btn-submit, .contact-btn, .book-now-btn, .taj-more-btn",
  );

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      this.style.setProperty("--x", x + "px");
      this.style.setProperty("--y", y + "px");
    });
  });

  /* =====================
     FAQ TOGGLE
     ===================== */
  const faqToggles = document.querySelectorAll(".faq-toggle");
  faqToggles.forEach((toggle) => {
    toggle.addEventListener("click", function () {
      // Logic for Section 1 (div container) vs Section 2 (h4 trigger)
      let answer = this.querySelector("p"); // Section 1: p is child

      if (!answer) {
        // Section 2: p is sibling. Try next element.
        // Also handle if the p is inside a parent .faq-item and we clicked h4
        const parent = this.closest(".faq-item");
        if (parent) {
          answer = parent.querySelector("p");
          parent.classList.toggle("active"); // Section 2 uses active class
        } else {
          // Fallback for simple sibling
          answer = this.nextElementSibling;
        }
      }

      if (answer) {
        // Toggle display directly if logic 1
        if (!this.closest(".faq-item")) {
          if (answer.style.display === "none" || !answer.style.display || getComputedStyle(answer).display === "none") {
            answer.style.display = "block";
          } else {
            answer.style.display = "none";
          }
        }
      }
    });
  });

  console.log(
    "[v0] Arabic Real Estate Website Loaded Successfully - Modular Version",
  );
}
