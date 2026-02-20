
export function renderFooter(basePath = '.') {
  const pagesPath = basePath === '.' ? 'pages' : '.';
  const indexPath = basePath === '.' ? 'index.html' : '../index.html';

  const footerHtml = `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h4>شركة مدينة مصر</h4>
            <p>الشركة الرائدة في التطوير العقاري</p>
          </div>
          <div class="footer-section">
            <h4>الروابط السريعة</h4>
            <ul>
              <li><a href="${indexPath}">الرئيسية</a></li>
              <li><a href="${pagesPath}/project-details.html?id=taj-city">تاج سيتي</a></li>
              <li><a href="${pagesPath}/project-details.html?id=sarai">سراي</a></li>
              <li><a href="${pagesPath}/project-details.html?id=petrofly">ذا بتروفلي</a></li>
              <li><a href="${pagesPath}/about.html">من نحن</a></li>
              <li><a href="${pagesPath}/contact.html">تواصل معنا</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>التواصل</h4>
            <p>البريد الإلكتروني: info@mnhd.com</p>
            <p>الهاتف: +20 2 24141111</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>
            &copy; 2024 شركة مدينة مصر للإسكان والتعمير. جميع الحقوق محفوظة.
          </p>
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
