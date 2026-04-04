export function renderHeader(basePath = '.') {
  const isIndex = basePath === '.';

  const headerHtml = `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <a href="${basePath}/">
              <img src="${basePath}/assets/images/logo.png.webp" alt="MNHD Logo" width="80" height="80" />
            </a>
          </div>
          <nav class="nav">
            <a href="${basePath}/" class="nav-link">الصفحة الرئيسية</a>
            <a href="${basePath}/projects.html" class="nav-link">مشاريعنا</a>
            <a href="${basePath}/about.html" class="nav-link">من نحن</a>
            <a href="${basePath}/contact.html" class="nav-link contact-link">تواصل معانا</a>
          </nav>
          <button class="mobile-toggle" id="mobileToggle">☰</button>
        </div>
      </div>
    </header>
  `;
  document.body.insertAdjacentHTML('afterbegin', headerHtml);

  // Mobile Menu Toggle Logic
  const mobileToggle = document.getElementById('mobileToggle');
  const nav = document.querySelector('.nav');

  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      mobileToggle.textContent = nav.classList.contains('active') ? '✕' : '☰';

      // Prevent body scroll when menu is open
      document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        mobileToggle.textContent = '☰';
        document.body.style.overflow = '';
      });
    });
  }
}
