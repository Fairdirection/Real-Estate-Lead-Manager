
document.addEventListener("DOMContentLoaded", async function () {
  const container = document.getElementById("projectDetailContent");
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  let projectId = urlParams.get('id');

  if (!projectId) {
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    projectId = pathParts[pathParts.length - 1];
    if (projectId && projectId.endsWith('.html')) {
      projectId = projectId.replace('.html', '');
    }
  }

  try {
    // Fetch projects and countries data
    const [projectsRes, countriesRes] = await Promise.all([
      fetch('../assets/js/data/projects.json'),
      fetch('../assets/js/data/countries.json')
    ]);

    if (!projectsRes.ok || !countriesRes.ok) {
      throw new Error("Failed to load data assets");
    }

    const projectsData = await projectsRes.json();
    const countryCodes = await countriesRes.json();

    const getCountryOptionsHTML = () => countryCodes.map(c => `<option value="${c.code}">${c.flag} ${c.code}</option>`).join('');

    const project = projectsData.find(p => p.id === projectId);

    if (!project) {
      container.innerHTML = `
          <div class="container" style="padding: 150px 0; text-align: center;">
            <h2 style="color: var(--primary-accent)">المشروع غير موجود</h2>
            <p>عذراً، لم نتمكن من العثور على المشروع الذي تبحث عنه.</p>
            <a href="projects.html" class="btn btn-secondary" style="margin-top: 20px; display: inline-block;">العودة لمشاريعنا</a>
          </div>
        `;
      return;
    }

    // Update Page Title
    document.title = `${project.name} - مدينة مصر للإسكان والتعمير`;

    // Helper function to set or create meta tags
    const setMetaTag = (selector, attribute, value, content) => {
      let tag = document.querySelector(`meta[${attribute}="${value}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, value);
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    // Dynamic Canonical & Hreflang
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://madinetmasr-group.com/${project.id}`;

    let hreflang = document.querySelector('link[hreflang="ar-eg"]');
    if (!hreflang) {
      hreflang = document.createElement('link');
      hreflang.rel = 'alternate';
      hreflang.hreflang = 'ar-eg';
      document.head.appendChild(hreflang);
    }
    hreflang.href = `https://madinetmasr-group.com/${project.id}`;

    // Dynamic Meta Tags
    setMetaTag('name', 'name', 'description', project.description);
    setMetaTag('name', 'name', 'keywords', `مشروع ${project.name}, مدينة مصر, عقارات ${project.location}, اسعار ${project.name}, شقق للبيع ${project.name}`);

    // Open Graph Tags
    setMetaTag('property', 'property', 'og:title', `${project.name} - مدينة مصر للإسكان والتعمير`);
    setMetaTag('property', 'property', 'og:description', project.description);
    setMetaTag('property', 'property', 'og:image', `https://madinetmasr-group.com/${project.mainImage}`);
    setMetaTag('property', 'property', 'og:url', `https://madinetmasr-group.com/${project.id}`);
    setMetaTag('property', 'property', 'og:type', 'article');

    // Twitter Card Tags
    setMetaTag('name', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'name', 'twitter:title', `${project.name} - مدينة مصر للإسكان والتعمير`);
    setMetaTag('name', 'name', 'twitter:description', project.description);
    setMetaTag('name', 'name', 'twitter:image', `https://madinetmasr-group.com/${project.mainImage}`);

    // Schema Definition (RealEstateListing & Product crossover for max visibility)
    const schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": project.name,
      "image": `https://madinetmasr-group.com/${project.mainImage}`,
      "description": project.description,
      "brand": {
        "@type": "Brand",
        "name": "شركة مدينة مصر للإسكان والتعمير"
      },
      "category": project.category === "residential" ? "سكني" : "تجاري",
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "EGP",
        "lowPrice": project.price ? project.price.replace(/[^\d]/g, '') || "1" : "1",
        "offerCount": "1",
        "url": `https://madinetmasr-group.com/${project.id}`
      }
    };

    let schemaScript = document.querySelector('#seo-schema');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'seo-schema';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(schemaMarkup);


    container.innerHTML = `
        <!-- Hero Section -->
        <section class="project-hero" style="background-image: url('../${project.mainImage}')">
          <div class="project-hero-content container">
            <div class="breadcrumb">
                <a href="../index.html">الرئيسية</a> / <a href="projects.html">مشاريعنا</a> / <span>${project.name}</span>
            </div>
            <h1>${project.name}</h1>
            <p style="font-size: 1.2rem; opacity: 0.9;"><i class="fa-solid fa-location-dot" style="color: var(--primary-accent)"></i> ${project.location}</p>
          </div>
        </section>

        <!-- Project Data Section -->
        <section style="padding: 80px 0; background: #fff;">
          <div class="container">
            <div class="project-detail-grid">

              <!-- Sidebar Side (Shown First on Mobile) -->
              <div class="project-sidebar-content">
                <div class="contact-sidebar">
                  <h3>احجز وحدتك الآن</h3>
                  <p>سجل بياناتك وسيقوم أحد مستشارينا العقاريين بالتواصل معك لشرح كافة التفاصيل.</p>
                  
                  <form id="detailsPageForm" style="display: flex; flex-direction: column; gap: 18px;">
                    <div class="form-group-custom">
                        <input type="text" id="det_name" placeholder="الاسم الكامل" style="width: 100%; padding: 15px; border-radius: 12px; border: none; background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.2);" required>
                    </div>
                    <div style="display: flex; gap: 12px;">
                      <select id="det_code" style="padding: 15px; border-radius: 12px; border: none; width: 100px; background: rgba(255,255,255,0.1); color: #fff; border: 1px solid rgba(255,255,255,0.2); cursor: pointer;">
                        ${getCountryOptionsHTML()}
                      </select>
                      <input type="tel" id="det_phone" placeholder="رقم الهاتف" style="flex: 1; padding: 15px; border-radius: 12px; border: none; background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.2);" required>
                    </div>
                    <div class="form-group-custom">
                        <select id="det_unit" style="width: 100%; padding: 15px; border-radius: 12px; border: none; background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.2); cursor: pointer;" required>
                          <option value="" disabled selected hidden style="color: black;">نوع الوحدة المطلوبة</option>
                          <option value="شقة" style="color: black;">شقة سكنية</option>
                          <option value="فيلا" style="color: black;">فيلا مستقلة</option>
                          <option value="دوبلكس" style="color: black;">دوبلكس</option>
                          <option value="تاون هاوس" style="color: black;">تاون هاوس</option>
                          <option value="تجاري - إداري" style="color: black;">تجاري / إداري</option>
                        </select>
                    </div>
                    <input type="hidden" id="det_project" value="${project.name}">
                    <button type="submit" class="book-now-btn" style="margin-top: 10px;">إرسال طلب الحجز</button>
                  </form>
                  
                  <div style="margin-top: 30px; padding-top: 25px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; gap: 15px;">
                    <div style="width: 45px; height: 45px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <i class="fa-solid fa-headset" style="color: var(--primary-accent)"></i>
                    </div>
                    <div>
                        <p style="margin: 0; font-size: 0.85rem; opacity: 0.7;">للمساعدة السريعة</p>
                        <p style="margin: 0; font-weight: 700; font-size: 1.1rem;">اتصل بنا: +20 151 512 4909</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Content Side (Shown Second on Mobile) -->
              <div class="project-main-content">
                <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 30px;">
                    <div style="width: 50px; height: 4px; background: var(--primary-accent); border-radius: 2px;"></div>
                    <h2 style="margin: 0; font-size: 2.2rem;">حول المشروع</h2>
                </div>
                
                <p style="font-size: 1.15rem; line-height: 1.9; color: #444; margin-bottom: 40px; text-align: justify;">${project.fullDescription}</p>
                
                <!-- Specs Grid -->
                <div class="specs-grid">
                  <div class="spec-card">
                    <i class="fa-solid fa-chart-area"></i>
                    <h4>المساحة الكلية</h4>
                    <p>${project.specs.area}</p>
                  </div>
                  <div class="spec-card">
                    <i class="fa-solid fa-building"></i>
                    <h4>أنواع الوحدات</h4>
                    <p>${project.specs.units}</p>
                  </div>
                  <div class="spec-card">
                    <i class="fa-solid fa-credit-card"></i>
                    <h4>نظام السداد</h4>
                    <p>${project.specs.payment}</p>
                  </div>
                </div>

                <!-- Features -->
                <div style="margin-top: 60px;">
                    <h3 style="margin-bottom: 25px; font-size: 1.8rem;">لماذا تختار ${project.name}؟</h3>
                    <div class="features-grid">
                    ${project.features.map(f => `
                        <div class="feature-item">
                        <i class="fa-solid fa-circle-check"></i>
                        <span>${f}</span>
                        </div>
                    `).join('')}
                    </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- Images Gallery -->
        <section style="padding: 100px 0; background: #fafafa;">
          <div class="container">
            <div style="text-align: center; margin-bottom: 50px;">
                <h2 style="font-size: 2.5rem; margin-bottom: 15px;">معرض الصور</h2>
                <p style="color: #888; max-width: 600px; margin: 0 auto;">استكشف جمال التصميمات المعمارية والمساحات الخضراء في مشروع ${project.name}</p>
            </div>
            
            <div class="gallery-grid">
              ${project.images.map(img => `
                <div class="gallery-item">
                    <img src="../${img}" alt="${project.name}" width="800" height="400" loading="lazy">
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Other Projects CTA -->
        <section style="padding: 100px 0; background: var(--primary-dark); color: white; text-align: center;">
            <div class="container">
                <h2 style="color: white; margin-bottom: 25px;">هل تبحث عن خيارات أخرى؟</h2>
                <p style="margin-bottom: 40px; font-size: 1.2rem; opacity: 0.8;">تصفح مجموعتنا الواسعة من المشاريع السكنية والتجارية في أرقى المواقع.</p>
                <a href="projects.html" class="contact-btn" style="background: white; color: var(--primary-dark);">استكشف كافة المشاريع</a>
            </div>
        </section>
      `;

    // Handle Form Submission
    const form = document.getElementById('detailsPageForm');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('det_name').value;
        const code = document.getElementById('det_code').value;
        const phone = document.getElementById('det_phone').value;
        const projectTitle = document.getElementById('det_project').value;
        const unitType = document.getElementById('det_unit').value;

        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'جاري الإرسال...';
        
        if (typeof window.showLoadingOverlay === 'function') {
          window.showLoadingOverlay();
        }

        try {
          const response = await fetch("https://seashell-koala-848874.hostingersite.com/api/v1/forms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              phone: `${code}${phone}`,
              provider: `Website - ${projectTitle}`,
              unitType
            }),
          });

          if (response.ok) {
            form.reset();

            // Google Ads Conversion tracking
            if (typeof gtag !== 'undefined') {
              gtag('event', 'conversion', {
                'send_to': 'AW-17971576405/ln3fCOuj8f4bENX8wflC',
                'transaction_id': ''
              });
            }
            
            // Redirect to confirmation page smoothly
            setTimeout(() => {
              window.location.href = '../confirmation.html';
            }, 500);
          } else {
            if (typeof window.hideLoadingOverlay === 'function') window.hideLoadingOverlay();
            if (window.showNotification) {
              window.showNotification('فشل الإرسال، حاول مرة أخرى.', 'error');
            } else {
               alert('فشل الإرسال، حاول مرة أخرى.');
            }
            btn.disabled = false;
            btn.textContent = originalText;
          }
        } catch (error) {
          if (typeof window.hideLoadingOverlay === 'function') window.hideLoadingOverlay();
          if (window.showNotification) {
            window.showNotification('حدث خطأ في الاتصال بالخادم.', 'error');
          } else {
            alert('حدث خطأ في الاتصال بالخادم.');
          }
          btn.disabled = false;
          btn.textContent = originalText;
        }
      });
    }
  } catch (error) {
    console.error("Error loading project details:", error);
    container.innerHTML = `
            <div class="container" style="padding: 150px 0; text-align: center;">
                <h2 style="color: var(--primary-accent)">خطأ في تحميل البيانات</h2>
                <p>عذراً، حدث خطأ أثناء محاولة تحميل تفاصيل المشروع. يرجى إعادة المحاولة لاحقاً.</p>
            </div>
        `;
  }
});
