import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';

document.addEventListener("DOMContentLoaded", async function () {
  // Determine if we are in a subdirectory (pages) or root
  // Simple check: if path includes '/pages/', we need to go up one level
  const isPagesDir = window.location.pathname.includes('/pages/');
  const basePath = isPagesDir ? '..' : '.';

  // Render Layout Components with correct base path
  renderHeader(basePath);
  renderFooter(basePath);

  // Initialize Application Logic
  await initApp(basePath);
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
     MOBILE MENU TOGGLE
     ===================== */
  const mobileToggle = document.getElementById("mobileToggle");
  const nav = document.querySelector(".nav");

  if (mobileToggle) {
    mobileToggle.addEventListener("click", function () {
      nav.classList.toggle("active");
    });

    // Close menu when a link is clicked
    const navLinks = nav.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        nav.classList.remove("active");
      });
    });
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
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");

      // Handle empty path as index.html
      if ((currentPage === "" || currentPage === "/") && href === "index.html") {
        link.classList.add("active");
      } else if (currentPage === href) {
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
     SCROLL ANIMATIONS
     ===================== */
  function observeElements() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = "fadeInUp 0.6s ease-out forwards";
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Add animation class to elements
    document
      .querySelectorAll(".project-card, .service-card, .stat-card, .office-card")
      .forEach((el) => {
        observer.observe(el);
      });
  }

  // Add keyframes for fade-in animation
  const style = document.createElement("style");
  style.textContent = `
      @keyframes fadeInUp {
          from {
              opacity: 0;
              transform: translateY(30px);
          }
          to {
              opacity: 1;
              transform: translateY(0);
          }
      }
  `;
  document.head.appendChild(style);
  observeElements();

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

  function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existing = document.querySelector('.custom-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `custom-notification ${type}`;

    const icon = type === 'success' ? '<i class="fas fa-check"></i>' : '<i class="fas fa-exclamation-circle"></i>';

    notification.innerHTML = `
      <div class="notification-icon">${icon}</div>
      <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 100);

    // Remove after delay
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 500);
    }, 4000);
  }

  async function handleFormSubmit(container, nameInput, phoneCode, phoneInput, submitBtn) {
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

    const fullPhone = `${code}${phone}`;
    const provider = "madinetmasr"; // Hardcoded provider for this website

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "جاري الإرسال...";

    try {
      const response = await fetch("http://localhost:3000/api/v1/forms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, phone: fullPhone, provider }),
      });

      const data = await response.json();

      if (response.ok) {
        showNotification(`شكراً ${name}! تم استلام طلبك بنجاح.`, "success");
        nameInput.value = "";
        phoneInput.value = "";
      } else {
        showNotification(data.message || "حدث خطأ أثناء إرسال النموذج.", "error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      showNotification("تعذر الاتصال بالخادم. حاول مرة أخرى لاحقاً.", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }

  // Hero Form Handler (Index Page)
  const heroFormContainer = document.querySelector(".contact-form-box");
  if (heroFormContainer) {
    const nameInput = heroFormContainer.querySelector(".form-input");
    const phoneCode = heroFormContainer.querySelector(".phone-code");
    const phoneInput = heroFormContainer.querySelector(".phone-input");
    const submitBtn = heroFormContainer.querySelector(".btn-submit");

    if (phoneCode) {
      phoneCode.innerHTML = countryOptionsHTML;
    }

    if (nameInput && phoneCode && phoneInput && submitBtn) {
      submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        handleFormSubmit(heroFormContainer, nameInput, phoneCode, phoneInput, submitBtn);
      });
    }
  }

  // Contact Page Form Handler
  const contactPageForm = document.querySelector(".contact-page-form");
  if (contactPageForm) {
    const nameInput = contactPageForm.querySelector('input[type="text"]');
    const phoneCode = contactPageForm.querySelector('select');
    const phoneInput = contactPageForm.querySelector('input[type="tel"]');
    const submitBtn = contactPageForm.querySelector('button[type="submit"]');

    if (phoneCode) {
      phoneCode.innerHTML = countryOptionsHTML;
    }

    if (nameInput && phoneCode && phoneInput && submitBtn) {
      contactPageForm.addEventListener("submit", (e) => {
        e.preventDefault();
        handleFormSubmit(contactPageForm, nameInput, phoneCode, phoneInput, submitBtn);
      });
    }
  }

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
