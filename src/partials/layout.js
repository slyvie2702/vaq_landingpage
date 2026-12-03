// Shared layout & navigation data for build-time HTML injection (VI & EN)
const SITE_ORIGIN = 'https://vaq-landingpage.web.app';

export const CONTACTS = {
  brandVi: 'In Ấn Sơn Thủy',
  brandEn: 'Son Thuy Printing',
  address: '456/29G Cao Thắng, Phường 12, Quận 10, TP.HCM',
  addressEn: '456/29G Cao Thang, Ward 12, District 10, Ho Chi Minh City',
  mapsUrl: 'https://maps.google.com/?q=456/29G+Cao+Thang,+Phuong+12,+Quan+10,+TP.HCM',
  email: 'anhquan@sonthuyprinting.com',
  zaloUrl: 'https://zalo.me/0903705339',
  phones: [
    { display: '028 3 97 97 991', href: 'tel:+842839797991' },
    { display: '0903 705 339', href: 'tel:+84903705339' },
    { display: '0913 924 336', href: 'tel:+84913924336' },
  ],
};

const COPY = {
  vi: {
    skipToContent: 'Chuyển đến nội dung chính',
    officeLabel: 'Văn phòng giao dịch',
    hotlineLabel: 'Hotline tư vấn',
    menuBtn: 'Danh mục',
    homeBtn: 'Trang chủ',
    contactBtn: 'Liên hệ',
    callAction: 'Gọi ngay',
    quoteAction: 'Báo giá nhanh',
    nav: [
      { key: 'home', label: 'Trang chủ', href: '/' },
      { key: 'products', label: 'Sản phẩm', href: '/products.html', hasMega: true },
      { key: 'process', label: 'Quy trình', href: '/process.html' },
      { key: 'customers', label: 'Khách hàng', href: '/customers.html' },
      { key: 'contact', label: 'Liên hệ', href: '/contact.html' },
    ],
    megaColumns: [
      {
        title: 'Ấn phẩm Văn phòng',
        href: '/products.html#office',
        items: [
          { label: 'Danh thiếp (Namecard)', href: '/products.html#namecard' },
          { label: 'Bao thư công ty', href: '/products.html#envelope' },
          { label: 'Giấy tiêu đề (Letterhead)', href: '/products.html#letterhead' },
          { label: 'Bìa hồ sơ (Folder)', href: '/products.html#folder' },
          { label: 'Giấy khen & Chứng nhận', href: '/products.html#certificate' },
          { label: 'Sổ tay & Sổ ghi chú', href: '/products.html#notebook' },
        ],
      },
      {
        title: 'Ấn phẩm Tiếp thị',
        href: '/products.html#marketing',
        items: [
          { label: 'Catalogue & Hồ sơ năng lực', href: '/products.html#catalogue' },
          { label: 'Brochure & Tờ gấp', href: '/products.html#brochure' },
          { label: 'Tờ rơi quảng cáo (Flyer)', href: '/products.html#flyer' },
          { label: 'Áp phích (Poster)', href: '/products.html#poster' },
          { label: 'Standee sự kiện', href: '/products.html#standee' },
        ],
      },
      {
        title: 'Bao bì & Nhãn mác',
        href: '/products.html#packaging',
        items: [
          { label: 'Nhãn dán (Sticker / Decal)', href: '/products.html#sticker' },
          { label: 'Thẻ bài, Thẻ treo (Hangtag)', href: '/products.html#hangtag' },
          { label: 'Túi giấy thương hiệu', href: '/products.html#paper-bag' },
          { label: 'Hộp giấy & Bao bì', href: '/products.html#box' },
          { label: 'Tem bảo hành & Biểu mẫu', href: '/products.html#warranty-stamp' },
        ],
      },
      {
        title: 'Nhà hàng & Ấn phẩm Khác',
        href: '/products.html#hospitality',
        items: [
          { label: 'Menu nhà hàng chống nước', href: '/products.html#menu' },
          { label: 'Voucher & Thẻ tích điểm', href: '/products.html#voucher' },
          { label: 'Thiệp mời & Thiệp chúc mừng', href: '/products.html#invitation' },
          { label: 'Lịch độc quyền & Sách kỹ thuật', href: '/products.html#calendar' },
        ],
      },
    ],
    footer: {
      aboutTitle: 'In Ấn Sơn Thủy',
      aboutDesc: 'Xưởng thiết kế và in ấn offset & kỹ thuật số tại Quận 10, TP.HCM. Đồng hành cùng doanh nghiệp từ bản thiết kế đến thành phẩm sắc nét.',
      linksTitle: 'Điều hướng',
      productsTitle: 'Nhóm sản phẩm',
      contactTitle: 'Liên hệ & Đặt in',
      copyright: '© 2026 In Ấn Sơn Thủy. Bảo lưu mọi quyền.',
      addressText: CONTACTS.address,
      zaloLabel: 'Chat Zalo (0903 705 339)',
      quoteLabel: 'Gửi yêu cầu báo giá',
    },
    sticky: {
      call: 'Gọi ngay',
      zalo: 'Chat Zalo',
      quote: 'Báo giá',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    officeLabel: 'Transaction Office',
    hotlineLabel: 'Hotline',
    menuBtn: 'Menu',
    homeBtn: 'Home',
    contactBtn: 'Contact',
    callAction: 'Call Now',
    quoteAction: 'Get Quote',
    nav: [
      { key: 'home', label: 'Home', href: '/en/' },
      { key: 'products', label: 'Products', href: '/en/products.html', hasMega: true },
      { key: 'process', label: 'Process', href: '/en/process.html' },
      { key: 'customers', label: 'Clients', href: '/en/customers.html' },
      { key: 'contact', label: 'Contact', href: '/en/contact.html' },
    ],
    megaColumns: [
      {
        title: 'Office Stationery',
        href: '/en/products.html#office',
        items: [
          { label: 'Business Cards', href: '/en/products.html#namecard' },
          { label: 'Company Envelopes', href: '/en/products.html#envelope' },
          { label: 'Letterheads', href: '/en/products.html#letterhead' },
          { label: 'Presentation Folders', href: '/en/products.html#folder' },
          { label: 'Certificates', href: '/en/products.html#certificate' },
          { label: 'Custom Notebooks', href: '/en/products.html#notebook' },
        ],
      },
      {
        title: 'Marketing Collateral',
        href: '/en/products.html#marketing',
        items: [
          { label: 'Catalogues & Company Profiles', href: '/en/products.html#catalogue' },
          { label: 'Folded Brochures', href: '/en/products.html#brochure' },
          { label: 'Flyers & Leaflets', href: '/en/products.html#flyer' },
          { label: 'Large-Format Posters', href: '/en/products.html#poster' },
          { label: 'Event Standees', href: '/en/products.html#standee' },
        ],
      },
      {
        title: 'Packaging & Labels',
        href: '/en/products.html#packaging',
        items: [
          { label: 'Stickers & Product Labels', href: '/en/products.html#sticker' },
          { label: 'Hang Tags & Swing Tags', href: '/en/products.html#hangtag' },
          { label: 'Custom Paper Bags', href: '/en/products.html#paper-bag' },
          { label: 'Rigid & Folding Boxes', href: '/en/products.html#box' },
          { label: 'Warranty Stamps & NCR Forms', href: '/en/products.html#warranty-stamp' },
        ],
      },
      {
        title: 'Hospitality & Custom',
        href: '/en/products.html#hospitality',
        items: [
          { label: 'Waterproof Restaurant Menus', href: '/en/products.html#menu' },
          { label: 'Vouchers & Loyalty Cards', href: '/en/products.html#voucher' },
          { label: 'Invitations & Greeting Cards', href: '/en/products.html#invitation' },
          { label: 'Custom Calendars & Manuals', href: '/en/products.html#calendar' },
        ],
      },
    ],
    footer: {
      aboutTitle: 'Son Thuy Printing',
      aboutDesc: 'Commercial offset and digital printing studio in District 10, Ho Chi Minh City. End-to-end design, proofing, finishing, and timely delivery.',
      linksTitle: 'Navigation',
      productsTitle: 'Categories',
      contactTitle: 'Contact & Quotes',
      copyright: '© 2026 Son Thuy Printing. All rights reserved.',
      addressText: CONTACTS.addressEn,
      zaloLabel: 'Chat on Zalo (0903 705 339)',
      quoteLabel: 'Request a Quote',
    },
    sticky: {
      call: 'Call',
      zalo: 'Zalo',
      quote: 'Quote',
    },
  },
};

const SVG_FLAG_VN = `<svg viewBox="0 0 30 20" width="24" height="16" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#da251d"/><polygon points="15,4 16.76,9.41 22.45,9.41 17.85,12.75 19.61,18.16 15,14.82 10.39,18.16 12.15,12.75 7.55,9.41 13.24,9.41" fill="#ffff00"/></svg>`;
const SVG_FLAG_GB = `<svg viewBox="0 0 30 20" width="24" height="16" aria-hidden="true"><clipPath id="gb-clip"><rect width="30" height="20" rx="2"/></clipPath><g clip-path="url(#gb-clip)"><rect width="30" height="20" fill="#012169"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="4"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" stroke-width="2"/><path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="6"/><path d="M15,0 V20 M0,10 H30" stroke="#C8102E" stroke-width="3.6"/></g></svg>`;

export function getRoutePair(pageKey) {
  const routes = {
    home: { vi: '/', en: '/en/' },
    products: { vi: '/products.html', en: '/en/products.html' },
    process: { vi: '/process.html', en: '/en/process.html' },
    customers: { vi: '/customers.html', en: '/en/customers.html' },
    contact: { vi: '/contact.html', en: '/en/contact.html' },
  };
  return routes[pageKey] || routes.home;
}

export function renderSeoHead(lang, pageKey, meta = {}) {
  const pair = getRoutePair(pageKey);
  const currentPath = pair[lang];
  const ogLocale = lang === 'vi' ? 'vi_VN' : 'en_US';
  const title = meta.title || (lang === 'vi' ? 'In Ấn Sơn Thủy' : 'Son Thuy Printing');
  const desc = meta.description || '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: CONTACTS.brandVi,
    alternateName: CONTACTS.brandEn,
    url: SITE_ORIGIN,
    image: `${SITE_ORIGIN}/assets/opt/hero-studio-1440.webp`,
    email: CONTACTS.email,
    telephone: '+84-28-3979-7991',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '456/29G Cao Thắng, Phường 12, Quận 10',
      addressLocality: 'Hồ Chí Minh',
      addressCountry: 'VN',
    },
    openingHours: 'Mo-Sa 08:00-18:00',
  };

  return `
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="canonical" href="${SITE_ORIGIN}${currentPath}">
    <link rel="alternate" hreflang="vi" href="${SITE_ORIGIN}${pair.vi}">
    <link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${pair.en}">
    <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${pair.vi}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${ogLocale}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${desc}">
    <meta property="og:url" content="${SITE_ORIGIN}${currentPath}">
    <meta property="og:image" content="${SITE_ORIGIN}/assets/opt/hero-studio-1440.webp">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#0A2342">
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  `;
}

export function renderHeader(lang, pageKey) {
  const c = COPY[lang];
  const pair = getRoutePair(pageKey);
  const homeHref = lang === 'vi' ? '/' : '/en/';
  const contactHref = lang === 'vi' ? '/contact.html#quote-form' : '/en/contact.html#quote-form';
  const brandAlt = lang === 'vi' ? 'In Ấn Sơn Thủy' : 'Son Thuy Printing';

  const navItemsHTML = c.nav
    .map((item) => {
      const isCurrent = item.key === pageKey;
      const activeClass = isCurrent ? ' active' : '';
      const ariaCurrent = isCurrent ? ' aria-current="page"' : '';
      if (!item.hasMega) {
        return `<li><a href="${item.href}" class="nav-item${activeClass}"${ariaCurrent}>${item.label}</a></li>`;
      }
      const columnsHTML = c.megaColumns
        .map(
          (col) => `
          <div class="mega-menu-column">
            <h4><a href="${col.href}">${col.title}</a></h4>
            <ul>
              ${col.items.map((sub) => `<li><a href="${sub.href}">${sub.label}</a></li>`).join('')}
            </ul>
          </div>`
        )
        .join('');

      return `
        <li class="nav-item-dropdown">
          <div class="nav-item-row">
            <a href="${item.href}" class="nav-item${activeClass}"${ariaCurrent}>${item.label}</a>
            <button type="button" class="mobile-submenu-toggle" aria-expanded="false" aria-controls="mobile-mega-menu" aria-label="${item.label}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
          </div>
          <div class="mega-menu" id="mobile-mega-menu">
            <div class="mega-menu-grid">${columnsHTML}</div>
          </div>
        </li>`;
    })
    .join('');

  return `
    <a class="skip-link" href="#main-content">${c.skipToContent}</a>
    <header class="site-header">
      <div class="header-top">
        <div class="logo-wrapper">
          <a href="${homeHref}" class="logo" aria-label="${brandAlt}">
            <img src="/logo_ngang.webp" alt="${brandAlt}" width="440" height="143" decoding="async">
          </a>
        </div>

        <div class="header-info-container">
          <div class="info-block">
            <strong>${c.officeLabel}</strong>
            <p><a href="${CONTACTS.mapsUrl}" target="_blank" rel="noopener noreferrer">${lang === 'vi' ? CONTACTS.address : CONTACTS.addressEn}</a></p>
            <p>
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <a href="mailto:${CONTACTS.email}">${CONTACTS.email}</a>
            </p>
          </div>
          <div class="info-divider" aria-hidden="true"></div>
          <div class="info-block">
            <strong>${c.hotlineLabel}</strong>
            ${CONTACTS.phones.map((p) => `<p class="hotline-number"><a href="${p.href}">${p.display}</a></p>`).join('')}
          </div>
        </div>
      </div>

      <div class="mobile-action-bar" id="mobile-action-bar">
        <button type="button" class="action-btn" id="mobile-btn-menu" aria-expanded="false" aria-controls="header-bottom">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          <span>${c.menuBtn}</span>
        </button>
        <a href="${homeHref}" class="action-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span>${c.homeBtn}</span>
        </a>
        <button type="button" class="action-btn" id="mobile-btn-contact" aria-expanded="false" aria-controls="mobile-contact-dropdown">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          <span>${c.contactBtn}</span>
        </button>
      </div>

      <div class="mobile-contact-dropdown" id="mobile-contact-dropdown" hidden>
        <div class="contact-card">
          <h4>${c.officeLabel}</h4>
          <p><a href="${CONTACTS.mapsUrl}" target="_blank" rel="noopener noreferrer">${lang === 'vi' ? CONTACTS.address : CONTACTS.addressEn}</a></p>
          <p><a href="mailto:${CONTACTS.email}">${CONTACTS.email}</a></p>
          <h4>${c.hotlineLabel}</h4>
          <div class="mobile-phone-list">
            ${CONTACTS.phones.map((p) => `<a href="${p.href}" class="mobile-phone-link">${p.display}</a>`).join('')}
          </div>
          <div class="mobile-contact-actions">
            <a href="${CONTACTS.zaloUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline-navy">${c.footer.zaloLabel}</a>
            <a href="${contactHref}" class="btn-primary btn-sm">${c.quoteAction}</a>
          </div>
        </div>
      </div>

      <div class="header-bottom" id="header-bottom">
        <nav class="nav-bar" aria-label="${lang === 'vi' ? 'Điều hướng chính' : 'Primary Navigation'}">
          <ul class="nav-list">
            ${navItemsHTML}
            <li class="nav-item-lang">
              <a href="${pair.vi}" class="lang-icon${lang === 'vi' ? ' active' : ''}" title="Tiếng Việt" hreflang="vi" lang="vi" aria-label="Tiếng Việt"${lang === 'vi' ? ' aria-current="true"' : ''}>
                ${SVG_FLAG_VN}
                <span class="lang-code">VI</span>
              </a>
              <span class="lang-divider" aria-hidden="true">|</span>
              <a href="${pair.en}" class="lang-icon${lang === 'en' ? ' active' : ''}" title="English" hreflang="en" lang="en" aria-label="English"${lang === 'en' ? ' aria-current="true"' : ''}>
                ${SVG_FLAG_GB}
                <span class="lang-code">EN</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `;
}

export function renderFooter(lang) {
  const c = COPY[lang];
  const f = c.footer;
  const quoteHref = lang === 'vi' ? '/contact.html#quote-form' : '/en/contact.html#quote-form';

  return `
    <footer class="footer">
      <div class="footer-grid">
        <div class="footer-column footer-brand">
          <h4>${f.aboutTitle}</h4>
          <p class="footer-about">${f.aboutDesc}</p>
          <p class="footer-address">
            <a href="${CONTACTS.mapsUrl}" target="_blank" rel="noopener noreferrer">${f.addressText}</a>
          </p>
        </div>

        <div class="footer-column">
          <h4>${f.linksTitle}</h4>
          <ul class="footer-links">
            ${c.nav.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join('')}
          </ul>
        </div>

        <div class="footer-column">
          <h4>${f.productsTitle}</h4>
          <ul class="footer-links">
            ${c.megaColumns.map((col) => `<li><a href="${col.href}">${col.title}</a></li>`).join('')}
          </ul>
        </div>

        <div class="footer-column">
          <h4>${f.contactTitle}</h4>
          <ul class="footer-links">
            <li><a href="mailto:${CONTACTS.email}">${CONTACTS.email}</a></li>
            ${CONTACTS.phones.map((p) => `<li><a href="${p.href}">${p.display}</a></li>`).join('')}
            <li><a href="${CONTACTS.zaloUrl}" target="_blank" rel="noopener noreferrer">${f.zaloLabel}</a></li>
            <li><a href="${quoteHref}" class="footer-cta-link">${f.quoteLabel} &rarr;</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        ${f.copyright}
      </div>
    </footer>

    <div class="sticky-mobile-cta" role="region" aria-label="${c.contactBtn}">
      <a href="${CONTACTS.phones[1].href}" class="sticky-cta-item">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>${c.sticky.call}</span>
      </a>
      <a href="${CONTACTS.zaloUrl}" target="_blank" rel="noopener noreferrer" class="sticky-cta-item sticky-cta-zalo">
        <span class="zalo-badge" aria-hidden="true">Zalo</span>
        <span>${c.sticky.zalo}</span>
      </a>
      <a href="${quoteHref}" class="sticky-cta-item sticky-cta-quote">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        <span>${c.sticky.quote}</span>
      </a>
    </div>

    <a href="${CONTACTS.zaloUrl}" target="_blank" rel="noopener noreferrer" class="floating-zalo-btn" aria-label="${f.zaloLabel}">
      <span class="zalo-pill-icon" aria-hidden="true">Zalo</span>
      <span class="floating-zalo-label">${c.sticky.zalo}</span>
    </a>
  `;
}
