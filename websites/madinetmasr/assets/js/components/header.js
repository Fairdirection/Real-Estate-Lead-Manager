export function renderHeader(basePath = '.') {
  const isIndex = basePath === '.';

  const getPath = (filename, isPage = false) => {
    if (isIndex && isPage) return `pages/${filename}`;
    if (!isIndex && isPage) return `${filename}`;
    if (isIndex && !isPage) return `${filename}`;
    if (!isIndex && !isPage) return `../${filename}`;
  };

  const headerHtml = `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <a href="${getPath('index.html', false)}">
              <img src="${getPath('assets/images/logo.png.webp', false)}" alt="MNHD Logo" />
            </a>
          </div>
          <nav class="nav">
            <a href="${getPath('index.html', false)}" class="nav-link">الصفحة الرئيسية</a>
            <a href="${getPath('projects.html', true)}" class="nav-link">مشاريعنا</a>
            <a href="${getPath('about.html', true)}" class="nav-link">من نحن</a>
            <a href="${getPath('contact.html', true)}" class="nav-link contact-link">تواصل معانا</a>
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
