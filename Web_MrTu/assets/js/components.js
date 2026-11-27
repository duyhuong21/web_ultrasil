/* =============================================================
   UltraSil — Thành phần dùng chung: Header, Footer, nút nổi
   -------------------------------------------------------------
   ★ CHỈ CẦN SỬA THÔNG TIN LIÊN HỆ MỘT LẦN TRONG "SITE" BÊN DƯỚI,
     mọi trang sẽ tự cập nhật.
   Cách dùng trong trang:
     <body data-page="home">           ← khóa trang để tô sáng menu
     <div data-component="header"></div>
     <div data-component="footer"></div>
     <i data-icon="phone" class="w-5 h-5"></i>  ← chèn biểu tượng
   ============================================================= */

const SITE = {
  company: 'CÔNG TY CP SẢN XUẤT VÀ THƯƠNG MẠI ULTRASIL',
  companyShort: 'Công ty CP SX & TM UltraSil',
  // TODO: ĐIỀN SỐ ĐIỆN THOẠI THẬT — "phone" viết liền không dấu cách, "phoneDisplay" là cách hiển thị
  phone: '0900000000',
  phoneDisplay: '0900 000 000',
  zalo: '0900000000', // TODO: số Zalo (thường trùng hotline)
  email: 'lienhe@ultrasil.vn',
  address: 'Số 5 ngõ 449 Cổ Nhuế, phường Đông Ngạc, TP Hà Nội, Việt Nam',
  addressShort: 'Số 5 ngõ 449 Cổ Nhuế, Đông Ngạc, Hà Nội',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Số 5 ngõ 449 Cổ Nhuế, Đông Ngạc, Hà Nội'),
  workingHours: 'Thứ Hai – Thứ Bảy: 8:00 – 17:30', // TODO: chỉnh giờ làm việc thực tế
  priceNote: 'Đơn giá tại kho đã bao gồm thuế giá trị gia tăng, chưa bao gồm vận chuyển.',
  social: { facebook: '', youtube: '', tiktok: '' }, // TODO: điền link mạng xã hội (để trống thì biểu tượng tự ẩn)
  // Địa chỉ nhận dữ liệu biểu mẫu đăng ký (Google Apps Script → Google Sheet).
  // Để trống: biểu mẫu sẽ sao chép nội dung và mở Zalo. Xem hướng dẫn trong README.md
  formEndpoint: '',
};

const NAV = [
  { key: 'home', label: 'Trang chủ', href: 'index.html' },
  { key: 'about', label: 'Giới thiệu', href: 'gioi-thieu.html' },
  { key: 'products', label: 'Sản phẩm & Bảng giá', href: 'san-pham.html', dropdown: true },
  { key: 'news', label: 'Ứng dụng & Tin tức', href: 'ung-dung.html' },
  { key: 'contact', label: 'Liên hệ', href: 'lien-he.html' },
];

const CATEGORIES = [
  { id: 'keo-silicone', name: 'Keo Silicone', desc: 'Dòng A500 · A300 · A100' },
  { id: 'keo-da-nang-bond', name: 'Keo đa năng BOND', desc: 'Dán đa vật liệu, bám chắc' },
  { id: 'keo-bot-no-foam', name: 'Keo bọt nở Foam', desc: 'Trám khe, chèn chân cửa' },
  { id: 'keo-chit-mach', name: 'Keo chít mạch', desc: 'Mạch gạch ốp lát, khe hở' },
  { id: 'dung-cu-thi-cong', name: 'Dụng cụ thi công', desc: 'Súng bắn keo & phụ kiện' },
];

/* ---------- Bộ biểu tượng (nét, 24×24) ---------- */
const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  arrowUp: '<path d="m18 15-6-6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  tag: '<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/><path d="M3 9h18"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  hardhat: '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  tiktok: '<path d="M16 3a5 5 0 0 0 5 5v3a8 8 0 0 1-5-1.7V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V3z"/>',
};

function icon(name, cls = 'w-5 h-5') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* ---------- Logo tạm (SVG) ----------
   THAY LOGO THẬT: đặt file vào assets/img/logo-ultrasil.png rồi thay hàm này bằng:
   return `<img src="assets/img/logo-ultrasil.png" alt="UltraSil" class="h-11 w-auto">`;   */
function logo(onDark = false) {
  const word = onDark ? '#FFFFFF' : '#162A4C';
  const sub = onDark ? 'rgba(255,255,255,.6)' : '#64748B';
  return `
  <span class="flex items-center gap-2.5" aria-label="UltraSil">
    <svg viewBox="0 0 40 44" class="h-10 w-9 shrink-0" aria-hidden="true">
      <defs><linearGradient id="lgDrop${onDark ? 'D' : 'L'}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#F37021"/><stop offset="1" stop-color="#E03A26"/></linearGradient></defs>
      <path d="M20 1.5C20 1.5 5 18.5 5 28a15 15 0 0 0 30 0C35 18.5 20 1.5 20 1.5Z" fill="url(#lgDrop${onDark ? 'D' : 'L'})"/>
      <path d="M13 28.5a7 7 0 0 0 7 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    </svg>
    <span class="leading-none">
      <span class="block text-[22px] font-extrabold tracking-tight" style="color:${word}">Ultra<span style="color:#E03A26">Sil</span></span>
      <span class="mt-1 block text-[9.5px] font-semibold uppercase tracking-[.22em]" style="color:${sub}">Keo xây dựng</span>
    </span>
  </span>`;
}

/* ---------- Biểu tượng mạng xã hội: chỉ hiện khi đã điền link thật ---------- */
function socialLinks(cls, iconCls) {
  const list = [['facebook', 'Facebook'], ['youtube', 'YouTube'], ['tiktok', 'TikTok']];
  return list
    .filter(([k]) => SITE.social[k] && SITE.social[k] !== '#')
    .map(([k, label]) => `<a href="${SITE.social[k]}" target="_blank" rel="noopener" aria-label="${label}" class="${cls}">${icon(k, iconCls)}</a>`)
    .join('');
}

/* ---------- HEADER ---------- */
function renderHeader(page) {
  const navItems = NAV.map((item) => {
    const active = item.key === page ? 'is-active text-brand-red' : 'text-navy hover:text-brand-red';
    if (!item.dropdown) {
      return `<a href="${item.href}" class="nav-link ${active} px-3.5 py-3 text-[15px] font-semibold transition-colors">${item.label}</a>`;
    }
    const sub = CATEGORIES.map((c) => `
      <a href="san-pham.html#${c.id}" class="group/item flex items-start gap-3 rounded-xl p-3 hover:bg-surface">
        <span class="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy group-hover/item:bg-brand-red group-hover/item:text-white transition-colors">${icon('layers', 'w-4 h-4')}</span>
        <span><span class="block text-sm font-semibold text-navy">${c.name}</span><span class="block text-xs text-slate-500">${c.desc}</span></span>
      </a>`).join('');
    return `
    <div class="has-dropdown relative">
      <a href="${item.href}" class="nav-link ${active} flex items-center gap-1 px-3.5 py-3 text-[15px] font-semibold transition-colors">${item.label}${icon('chevron', 'w-4 h-4')}</a>
      <div class="dropdown-panel absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3">
        <div class="rounded-2xl border border-slate-100 bg-white p-3 shadow-card">
          <div class="grid grid-cols-2 gap-1">${sub}</div>
          <a href="san-pham.html#bang-gia" class="mt-2 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white hover:bg-navy-700">
            Xem bảng giá đầy đủ ${icon('arrow', 'w-4 h-4')}
          </a>
        </div>
      </div>
    </div>`;
  }).join('');

  const mobileItems = NAV.map((item) => {
    const active = item.key === page ? 'text-brand-red' : 'text-navy';
    if (!item.dropdown) {
      return `<a href="${item.href}" class="flex items-center justify-between border-b border-slate-100 py-4 text-base font-semibold ${active}">${item.label}${icon('chevronRight', 'w-4 h-4 text-slate-400')}</a>`;
    }
    return `
    <div data-acc class="border-b border-slate-100">
      <div class="flex items-center justify-between">
        <a href="${item.href}" class="flex-1 py-4 text-base font-semibold ${active}">${item.label}</a>
        <button type="button" data-acc-toggle aria-expanded="false" aria-label="Mở danh mục sản phẩm" class="grid h-10 w-10 place-items-center rounded-lg text-navy hover:bg-surface">${icon('chevron', 'acc-chevron w-5 h-5')}</button>
      </div>
      <div class="acc-panel"><div>
        <div class="mb-3 space-y-1 rounded-xl bg-surface p-2">
          ${CATEGORIES.map((c) => `<a href="san-pham.html#${c.id}" class="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-white hover:text-brand-red">${c.name}</a>`).join('')}
        </div>
      </div></div>
    </div>`;
  }).join('');

  return `
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-card">Bỏ qua đến nội dung chính</a>

  <!-- Thanh thông tin trên cùng -->
  <div class="hidden bg-navy-900 text-[13px] text-white/75 lg:block">
    <div class="container flex h-10 items-center justify-between">
      <div class="flex items-center gap-6">
        <a href="${SITE.mapLink}" target="_blank" rel="noopener" class="flex items-center gap-2 hover:text-white">${icon('pin', 'w-4 h-4 text-brand-orange')}${SITE.addressShort}</a>
        <a href="mailto:${SITE.email}" class="flex items-center gap-2 hover:text-white">${icon('mail', 'w-4 h-4 text-brand-orange')}${SITE.email}</a>
      </div>
      <div class="flex items-center gap-5">
        <span class="flex items-center gap-2">${icon('tag', 'w-4 h-4 text-brand-orange')}Giá tại kho đã gồm thuế giá trị gia tăng</span>
        ${socialLinks('', '') ? `<span class="h-4 w-px bg-white/20"></span>
        <div class="flex items-center gap-3">${socialLinks('hover:text-white', 'w-4 h-4')}</div>` : ''}
      </div>
    </div>
  </div>

  <!-- Thanh điều hướng chính -->
  <header id="siteHeader" class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
    <div class="container flex h-[68px] items-center justify-between gap-4 lg:h-20">
      <a href="index.html" class="shrink-0">${logo(false)}</a>
      <nav class="hidden items-center lg:flex" aria-label="Điều hướng chính">${navItems}</nav>
      <div class="flex items-center gap-3">
        <a href="tel:${SITE.phone}" class="hidden items-center gap-3 xl:flex">
          <span class="grid h-11 w-11 place-items-center rounded-full bg-brand-red/10 text-brand-red">${icon('phone', 'w-5 h-5')}</span>
          <span class="leading-tight"><span class="block text-xs text-slate-500">Hotline / Zalo</span><span class="block text-base font-bold text-navy">${SITE.phoneDisplay}</span></span>
        </a>
        <a href="lien-he.html#dang-ky-dai-ly" class="hidden items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-cta transition hover:bg-brand-dark sm:inline-flex">
          ${icon('handshake', 'w-4 h-4')}Đăng ký đại lý
        </a>
        <button id="menuToggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="mobileNav" class="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-navy lg:hidden">${icon('menu', 'w-6 h-6')}</button>
      </div>
    </div>
  </header>

  <!-- Menu điện thoại -->
  <div id="mobileNav" class="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer-overlay absolute inset-0 bg-navy-950/60" data-close></div>
    <aside class="drawer-panel absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl">
      <div class="flex h-[68px] items-center justify-between border-b border-slate-100 px-5">
        ${logo(false)}
        <button type="button" data-close data-close-btn aria-label="Đóng menu" class="grid h-10 w-10 place-items-center rounded-xl bg-surface text-navy">${icon('close', 'w-5 h-5')}</button>
      </div>
      <nav class="flex-1 overflow-y-auto px-5" aria-label="Điều hướng điện thoại">${mobileItems}</nav>
      <div class="space-y-3 border-t border-slate-100 p-5">
        <a href="lien-he.html#dang-ky-dai-ly" class="flex items-center justify-center gap-2 rounded-xl bg-brand-red py-3.5 font-semibold text-white shadow-cta">${icon('handshake', 'w-5 h-5')}Đăng ký làm đại lý</a>
        <a href="tel:${SITE.phone}" class="flex items-center justify-center gap-2 rounded-xl border border-navy/15 py-3.5 font-semibold text-navy">${icon('phone', 'w-5 h-5')}${SITE.phoneDisplay}</a>
        <p class="text-center text-xs text-slate-500">${SITE.priceNote}</p>
      </div>
    </aside>
  </div>`;
}

/* ---------- FOOTER ---------- */
function renderFooter() {
  const year = new Date().getFullYear();
  const quick = NAV.map((n) => `<li><a href="${n.href}" class="inline-flex items-center gap-2 hover:text-white">${icon('chevronRight', 'w-3.5 h-3.5 text-brand-orange')}${n.label}</a></li>`).join('')
    + `<li><a href="lien-he.html#dang-ky-dai-ly" class="inline-flex items-center gap-2 hover:text-white">${icon('chevronRight', 'w-3.5 h-3.5 text-brand-orange')}Đăng ký đại lý</a></li>`;
  const cats = CATEGORIES.map((c) => `<li><a href="san-pham.html#${c.id}" class="inline-flex items-center gap-2 hover:text-white">${icon('chevronRight', 'w-3.5 h-3.5 text-brand-orange')}${c.name}</a></li>`).join('');

  return `
  <footer class="relative overflow-hidden bg-navy-950 text-[15px] text-white/70">
    <div class="h-1 w-full bg-brand-gradient"></div>
    <div class="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <div class="lg:col-span-4">
        <a href="index.html" class="inline-block">${logo(true)}</a>
        <p class="mt-5 text-sm font-bold uppercase leading-relaxed tracking-wide text-white">${SITE.company}</p>
        <p class="mt-3 text-sm leading-relaxed">Sản xuất và phân phối keo Silicone xây dựng, keo đa năng BOND, keo bọt nở Foam, keo chít mạch và dụng cụ thi công chuyên dụng.</p>
        <div class="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
          <span class="rounded-full bg-brand-red/15 px-3 py-1.5 text-brand-orange">UltraSil</span>
          <span class="rounded-full bg-plum/30 px-3 py-1.5 text-pink-200">KLC — Chất lượng là sinh mệnh</span>
        </div>
        <div class="mt-6 flex gap-3">
          ${socialLinks('grid h-10 w-10 place-items-center rounded-full bg-white/5 hover:bg-brand-red hover:text-white', 'w-4 h-4')}
          <a href="https://zalo.me/${SITE.zalo}" target="_blank" rel="noopener" aria-label="Zalo" class="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-[11px] font-extrabold hover:bg-[#0068FF] hover:text-white">Zalo</a>
        </div>
      </div>

      <div class="lg:col-span-2">
        <h3 class="text-sm font-bold uppercase tracking-wider text-white">Liên kết nhanh</h3>
        <ul class="mt-5 space-y-3 text-sm">${quick}</ul>
      </div>

      <div class="lg:col-span-3">
        <h3 class="text-sm font-bold uppercase tracking-wider text-white">Danh mục sản phẩm</h3>
        <ul class="mt-5 space-y-3 text-sm">${cats}</ul>
      </div>

      <div class="lg:col-span-3">
        <h3 class="text-sm font-bold uppercase tracking-wider text-white">Liên hệ</h3>
        <ul class="mt-5 space-y-4 text-sm">
          <li class="flex gap-3">${icon('pin', 'mt-0.5 w-5 h-5 shrink-0 text-brand-orange')}<a href="${SITE.mapLink}" target="_blank" rel="noopener" class="hover:text-white">${SITE.address}</a></li>
          <li class="flex gap-3">${icon('phone', 'mt-0.5 w-5 h-5 shrink-0 text-brand-orange')}<span>Hotline / Zalo:<br><a href="tel:${SITE.phone}" class="text-base font-bold text-white hover:text-brand-orange">${SITE.phoneDisplay}</a></span></li>
          <li class="flex gap-3">${icon('mail', 'mt-0.5 w-5 h-5 shrink-0 text-brand-orange')}<a href="mailto:${SITE.email}" class="hover:text-white">${SITE.email}</a></li>
          <li class="flex gap-3">${icon('clock', 'mt-0.5 w-5 h-5 shrink-0 text-brand-orange')}<span>${SITE.workingHours}</span></li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container flex flex-col gap-2 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
        <p>© ${year} ${SITE.company}. Bảo lưu mọi quyền.</p>
        <p>${SITE.priceNote}</p>
      </div>
    </div>
  </footer>

  <!-- Nút nổi: Zalo / Gọi điện / Lên đầu trang -->
  <div class="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:right-6">
    <button id="toTop" type="button" aria-label="Lên đầu trang" class="grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow-card ring-1 ring-slate-200 hover:text-brand-red">${icon('arrowUp', 'w-5 h-5')}</button>
    <a href="https://zalo.me/${SITE.zalo}" target="_blank" rel="noopener" aria-label="Nhắn Zalo" class="pulse-ring grid h-14 w-14 place-items-center rounded-full bg-[#0068FF] text-[13px] font-extrabold text-white shadow-lg">Zalo</a>
    <a href="tel:${SITE.phone}" aria-label="Gọi hotline" class="pulse-ring grid h-14 w-14 place-items-center rounded-full bg-brand-red text-white shadow-cta">${icon('phone', 'w-6 h-6')}</a>
  </div>`;
}

/* ---------- Gắn thành phần vào trang ---------- */
(function mountComponents() {
  const page = document.body.dataset.page || '';
  document.querySelectorAll('[data-component="header"]').forEach((el) => { el.outerHTML = renderHeader(page); });
  document.querySelectorAll('[data-component="footer"]').forEach((el) => { el.outerHTML = renderFooter(); });
  // Chèn biểu tượng: <i data-icon="truck" class="w-6 h-6"></i>
  document.querySelectorAll('[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon, el.getAttribute('class') || 'w-5 h-5'); });
  // Điền thông tin liên hệ vào các phần tử có data-site="phoneDisplay" | "email" | "address"...
  document.querySelectorAll('[data-site]').forEach((el) => { const v = SITE[el.dataset.site]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-tel]').forEach((el) => { el.setAttribute('href', 'tel:' + SITE.phone); });
  document.querySelectorAll('[data-zalo]').forEach((el) => { el.setAttribute('href', 'https://zalo.me/' + SITE.zalo); });
})();
