
export function renderFooter(basePath = '.') {
  const isIndex = basePath === '.';

  const footerHtml = `
    <footer class="footer-v2">
      <!-- Newsletter / CTA Floating Card -->
      <div class="footer-cta-card">
        <div class="cta-content">
          <h3>هل أنت مستعد لاكتشاف منزل أحلامك؟</h3>
          <p>تواصل مع فريق مبيعات مدينة مصر الآن واحصل على استشارة عقارية مجانية.</p>
        </div>
        <div class="cta-action">
          <a href="contact.html" class="btn" style="background: white; color: var(--primary-accent); padding: 15px 40px; font-size: 1.1rem; border-radius: 50px; font-weight: bold;">تواصل معنا الآن</a>
        </div>
      </div>

      <div class="container">
        <div class="footer-v2-grid">
          <div class="footer-v2-brand">
            <a href="${basePath}/" class="footer-logo">
              <img src="${basePath}/assets/images/logo.png.webp" alt="MNHD Logo" width="200" height="200" loading="lazy" style="filter: brightness(0) invert(1);" />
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
                <li><a href="./">الرئيسية</a></li>
                <li><a href="projects.html">المشاريع</a></li>
                <li><a href="about.html">عن الشركة</a></li>
                <li><a href="contact.html">اتصل بنا</a></li>
              </ul>
            </div>
            
            <div class="footer-v2-col">
              <h4>أهم المشاريع</h4>
              <ul>
                <li><a href="/taj-city">تاج سيتي</a></li>
                <li><a href="/sarai">سراي</a></li>
                <li><a href="/petrofly">ذا بتروفلي</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="footer-v2-bottom">
          <div class="footer-v2-info">
            <a href="mailto:info@fairdirection.com"><i class="fa-solid fa-envelope"></i> info@fairdirection.com</a>
            <a href="mailto:operation@fairdirection.com"><i class="fa-solid fa-headset"></i> operation@fairdirection.com</a>
            <a href="tel:+201515124909"><i class="fa-solid fa-phone"></i> <span dir="ltr">+20 151 512 4909</span></a>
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
