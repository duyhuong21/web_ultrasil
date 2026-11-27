/* =============================================================
   UltraSil — Tương tác chung: menu, cuộn trang, hiệu ứng
   (nạp SAU components.js)
   ============================================================= */
(function () {
  const header = document.getElementById('siteHeader');
  const toTop = document.getElementById('toTop');

  // Đổ bóng thanh điều hướng & hiện nút "lên đầu trang" khi cuộn
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Menu điện thoại
  const nav = document.getElementById('mobileNav');
  const toggle = document.getElementById('menuToggle');
  const setOpen = (open) => {
    if (!nav) return;
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
    if (open) { const btn = nav.querySelector('[data-close-btn]'); if (btn) btn.focus(); }
    else if (toggle) toggle.focus();
  };
  if (toggle) toggle.addEventListener('click', () => setOpen(true));
  if (nav) nav.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024 && nav && nav.classList.contains('is-open')) setOpen(false); });

  // Danh mục xổ xuống trong menu điện thoại
  document.querySelectorAll('[data-acc-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const wrap = btn.closest('[data-acc]');
      const open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // Hiện dần nội dung khi cuộn tới
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }
})();
