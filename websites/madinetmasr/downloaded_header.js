
export function renderHeader(basePath = '.') {
  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:';

  // We use the root level path / directly for production to avoid broken relative links.
  const getPath = (path) => {
    // path is passed in like '/index.html'
    if (isLocal) {
      return `${basePath}${path}`;
    } else {
      // If domain is madinetmasr-group.com, we just use the absolute path /index.html
      return path;
    }
  };

  const headerHtml = `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <a href="${getPath('/index.html')}">
              <img src="${getPath('/assets/images/logo.png.webp')}" alt="MNHD Logo" />
            </a>
          </div>
          <nav class="nav">
            <a href="${getPath('/index.html')}" class="nav-link">الصفحة الرئيسية</a>
            <a href="${getPath('/pages/projects.html')}" class="nav-link">مشاريعنا</a>
            <a href="${getPath('/pages/about.html')}" class="nav-link">من نحن</a>
            <a href="${getPath('/pages/contact.html')}" class="nav-link contact-link">تواصل معانا</a>
          </nav>
          <button class="mobile-toggle" id="mobileToggle">☰</button>
        </div>
      </div>
    </header>
  `;
  document.body.insertAdjacentHTML('afterbegin', headerHtml);
}
