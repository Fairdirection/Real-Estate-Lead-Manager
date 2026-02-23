
document.addEventListener("DOMContentLoaded", async function () {
  const container = document.getElementById("projectDetailContent");
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id');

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
    document.title = `${project.name} - مدينة مصر`;

    container.innerHTML = `
        <!-- Hero Section -->
        <section class="project-hero" style="background-image: url('../${project.mainImage}')">
          <div class="project-hero-content container">
            <div class="breadcrumb">
                <a href="../index.html">الرئيسية</a> / <a href="projects.html">مشاريعنا</a> / <span>${project.name}</span>
            </div>
            <h1>${project.name}</h1>
            <p style="font-size: 1.2rem; opacity: 0.9;"><i class="fas fa-map-marker-alt" style="color: var(--primary-accent)"></i> ${project.location}</p>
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
                    <input type="hidden" id="det_project" value="${project.name}">
                    <button type="submit" class="book-now-btn" style="margin-top: 10px;">إرسال طلب الحجز</button>
                  </form>
                  
                  <div style="margin-top: 30px; padding-top: 25px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; gap: 15px;">
                    <div style="width: 45px; height: 45px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-headset" style="color: var(--primary-accent)"></i>
                    </div>
                    <div>
                        <p style="margin: 0; font-size: 0.85rem; opacity: 0.7;">للمساعدة السريعة</p>
                        <p style="margin: 0; font-weight: 700; font-size: 1.1rem;">اتصل بنا: +202 16761</p>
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
                    <i class="fas fa-chart-area"></i>
                    <h4>المساحة الكلية</h4>
                    <p>${project.specs.area}</p>
                  </div>
                  <div class="spec-card">
                    <i class="fas fa-building"></i>
                    <h4>أنواع الوحدات</h4>
                    <p>${project.specs.units}</p>
                  </div>
                  <div class="spec-card">
                    <i class="fas fa-credit-card"></i>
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
                        <i class="fas fa-check-circle"></i>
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
                    <img src="../${img}" alt="${project.name}">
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

        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'جاري الإرسال...';

        try {
          const response = await fetch("https://seashell-koala-848874.hostingersite.com/api/v1/forms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              phone: `${code}${phone}`,
              provider: `Website - ${projectTitle}`
            }),
          });

          if (response.ok) {
            if (window.showNotification) {
              window.showNotification('بمجرد رؤية طلبك سيتم التواصل معك قريبا', 'success');
            } else {
              alert('بمجرد رؤية طلبك سيتم التواصل معك قريبا');
            }
            form.reset();
          } else {
            alert('فشل الإرسال، حاول مرة أخرى.');
          }
        } catch (error) {
          alert('حدث خطأ في الاتصال بالخادم.');
        } finally {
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
