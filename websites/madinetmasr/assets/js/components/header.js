
export function renderHeader(basePath = '.') {
  const assetsPath = basePath === '.' ? 'assets' : '../assets';
  const pagesPath = basePath === '.' ? 'pages' : '.';
  const indexPath = basePath === '.' ? 'index.html' : '../index.html';

  const headerHtml = `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <img src="${assetsPath}/images/logo.png.webp" alt="MNHD Logo" />
          </div>
          <nav class="nav">
            <a href="${indexPath}" class="nav-link">الصفحة الرئيسية</a>
            <a href="${pagesPath}/projects.html" class="nav-link">مشاريعنا</a>
            <a href="${pagesPath}/about.html" class="nav-link">من نحن</a>
            <a href="${pagesPath}/contact.html" class="nav-link contact-link">تواصل معانا</a>
          </nav>
          <button class="mobile-toggle" id="mobileToggle">☰</button>
        </div>
      </div>
    </header>
  `;
  document.body.insertAdjacentHTML('afterbegin', headerHtml);
}
