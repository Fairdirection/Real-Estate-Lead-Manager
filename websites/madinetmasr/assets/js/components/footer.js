
export function renderFooter(basePath = '.') {
  const isIndex = basePath === '.';

  const getPath = (filename, isPage = false) => {
    if (isIndex && isPage) return `pages/${filename}`;
    if (!isIndex && isPage) return `${filename}`;
    if (isIndex && !isPage) return `${filename}`;
    if (!isIndex && !isPage) return `../${filename}`;
  };

  const footerHtml = `
    <footer class="footer-v2">
      <!-- Newsletter / CTA Floating Card -->
      <div class="footer-cta-card">
        <div class="cta-content">
          <h3>هل أنت مستعد لاكتشاف منزل أحلامك؟</h3>
          <p>تواصل مع فريق مبيعات مدينة مصر الآن واحصل على استشارة عقارية مجانية.</p>
        </div>
        <div class="cta-action">
          <a href="${getPath('contact.html', true)}" class="btn" style="background: white; color: var(--primary-accent); padding: 15px 40px; font-size: 1.1rem; border-radius: 50px; font-weight: bold;">تواصل معنا الآن</a>
        </div>
      </div>

      <div class="container">
        <div class="footer-v2-grid">
          <div class="footer-v2-brand">
            <a href="${getPath('index.html', false)}" class="footer-logo">
              <img src="${getPath('assets/images/logo.png.webp', false)}" alt="MNHD Logo" style="filter: brightness(0) invert(1);" />
            </a>
            <p>ستون عاماً من الثقة لبناء مجتمعات تنبض بالحياة، نقدم لك مفهوماً جديداً للسكن الفاخر في قلب مصر.</p>
            <div class="footer-v2-social">
              <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
              <a href="#" aria-label="Youtube"><i class="fab fa-youtube"></i></a>
            </div>
          </div>
          
          <div class="footer-v2-links-group">
            <div class="footer-v2-col">
              <h4>خريطة الموقع</h4>
              <ul>
                <li><a href="${getPath('index.html', false)}">الرئيسية</a></li>
                <li><a href="${getPath('projects.html', true)}">المشاريع</a></li>
                <li><a href="${getPath('about.html', true)}">عن الشركة</a></li>
                <li><a href="${getPath('contact.html', true)}">اتصل بنا</a></li>
              </ul>
            </div>
            
            <div class="footer-v2-col">
              <h4>أهم المشاريع</h4>
              <ul>
                <li><a href="${getPath('project-details.html?id=taj-city', true)}">تاج سيتي</a></li>
                <li><a href="${getPath('project-details.html?id=sarai', true)}">سراي</a></li>
                <li><a href="${getPath('project-details.html?id=petrofly', true)}">ذا بتروفلي</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="footer-v2-bottom">
          <div class="footer-v2-info">
            <a href="mailto:info@mnhd.com"><i class="fas fa-envelope"></i> info@mnhd.com</a>
            <a href="tel:+20224141111"><i class="fas fa-phone"></i> <span dir="ltr">+20 2 24141111</span></a>
          </div>
          <p class="copyright">&copy; ${new Date().getFullYear()} شركة مدينة مصر. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  `;

  // Try to insert before the script tag, otherwise append to body
  const scriptTag = document.querySelector('script[src*="main.js"]');
  if (scriptTag) {
    scriptTag.insertAdjacentHTML('beforebegin', footerHtml);
  } else {
    document.body.insertAdjacentHTML('beforeend', footerHtml);
  }
}
