/* =============================================================
   UltraSil — Trang Sản phẩm & Bảng giá
   Lưới sản phẩm có bộ lọc + bảng giá niêm yết có tab nhãn hiệu.
   Nạp sau: components.js → products.js → san-pham.js → main.js
   ============================================================= */
(function () {
  const state = { brand: 'all', group: 'all', tab: 'ultrasil' };
  // Mở sẵn theo nhãn hiệu: san-pham.html?th=klc
  const thParam = new URLSearchParams(location.search).get('th');
  if (thParam === 'ultrasil' || thParam === 'klc') { state.brand = thParam; state.tab = thParam; }
  const groupById = Object.fromEntries(GROUPS.map((g) => [g.id, g]));
  const groupByAnchor = Object.fromEntries(GROUPS.map((g) => [g.anchor, g]));
  const zaloLink = 'https://zalo.me/' + SITE.zalo;

  const money = (n) => n.toLocaleString('vi-VN') + 'đ';
  const matchBrand = (p) => state.brand === 'all' || p.brands.length === 0 || p.brands.includes(state.brand);

  // Tên hiển thị theo nhãn hiệu đang chọn
  function displayName(p, brand) {
    if (!p.brands.length || brand === 'all') return p.name;
    return BRANDS[brand].name + ' ' + p.name;
  }

  function swatches(p, size = 'sm') {
    if (!p.colors.length) return '';
    const dot = size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5';
    return p.colors.map((c) => `
      <span class="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
        <span class="${dot} shrink-0 rounded-full ring-1 ring-black/15" style="background:${COLOR_SWATCH[c] || '#CBD5E1'}"></span>${c}
      </span>`).join('');
  }

  function brandBadges(p) {
    if (!p.brands.length) {
      return '<span class="rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold text-white">Phân phối chung</span>';
    }
    return p.brands
      .filter((b) => state.brand === 'all' || b === state.brand)
      .map((b) => b === 'klc'
        ? '<span class="rounded-full bg-plum px-2.5 py-1 text-[11px] font-bold text-white">KLC</span>'
        : '<span class="rounded-full bg-brand-red px-2.5 py-1 text-[11px] font-bold text-white">UltraSil</span>')
      .join('');
  }

  /* ---------- Thẻ sản phẩm ---------- */
  function card(p) {
    const detail = `chi-tiet-san-pham.html?ma=${p.id}`;
    const name = displayName(p, state.brand);
    const unitCap = p.unit.charAt(0).toUpperCase() + p.unit.slice(1);
    const carton = p.cartonPrice
      ? `<div><dt class="text-[11px] font-medium text-slate-500">Giá theo thùng</dt><dd class="mt-0.5 text-lg font-extrabold text-navy">${money(p.cartonPrice)}</dd></div>`
      : `<div><dt class="text-[11px] font-medium text-slate-500">Giá theo thùng</dt><dd class="mt-1.5 text-sm font-semibold text-slate-400">Bán theo ${p.unit}</dd></div>`;

    return `
    <article class="product-card group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <a href="${detail}" class="relative block aspect-[4/3] overflow-hidden bg-gradient-to-b from-surface to-white" aria-label="Xem chi tiết ${name}">
        <!-- THAY ẢNH THẬT: assets/img/products/${p.id}.jpg (sửa đường dẫn trong products.js) -->
        <img src="${p.image}" alt="${name}" loading="lazy" class="h-full w-full object-contain p-5 transition-transform duration-500 group-hover:scale-105">
        <div class="absolute left-3 top-3 flex flex-wrap gap-1.5">${brandBadges(p)}</div>
      </a>
      <div class="flex flex-1 flex-col p-5">
        <p class="text-xs font-bold uppercase tracking-wider text-brand-red">${groupById[p.group].name}</p>
        <h3 class="mt-1.5 text-lg font-bold leading-snug text-navy"><a href="${detail}" class="hover:text-brand-red">${name}</a></h3>
        <p class="mt-1.5 text-sm leading-relaxed text-slate-500">${p.desc}</p>
        ${p.colors.length ? `<div class="mt-3 flex flex-wrap gap-1.5">${swatches(p)}</div>` : ''}

        <dl class="mt-auto pt-4">
          <div class="grid grid-cols-2 gap-3 rounded-xl bg-surface p-3.5">
            <div><dt class="text-[11px] font-medium text-slate-500">Giá lẻ / ${p.unit}</dt><dd class="mt-0.5 text-lg font-extrabold text-brand-red">${money(p.price)}</dd></div>
            ${carton}
            <div class="col-span-2 flex items-center gap-2 border-t border-slate-200 pt-2.5 text-xs text-slate-600">
              ${icon('layers', 'h-4 w-4 text-navy')}<span>Quy cách: <strong class="font-semibold text-navy">${p.cartonPrice ? p.pack : unitCap}</strong></span>
            </div>
          </div>
        </dl>

        <div class="mt-4 grid grid-cols-2 gap-2">
          <a href="${detail}" class="inline-flex items-center justify-center rounded-full border border-navy/15 px-3 py-2.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white">Xem chi tiết</a>
          <a href="${zaloLink}" target="_blank" rel="noopener" class="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0068FF] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0054CC]">Nhận báo giá Zalo</a>
        </div>
      </div>
    </article>`;
  }

  /* ---------- Bộ lọc ---------- */
  function renderFilters() {
    const brandOpts = [['all', 'Tất cả'], ['ultrasil', 'UltraSil'], ['klc', 'KLC']];
    document.getElementById('brandFilter').innerHTML = brandOpts.map(([v, l]) => {
      const on = state.brand === v;
      const activeColor = v === 'klc' ? 'bg-plum text-white shadow' : 'bg-navy text-white shadow';
      return `<button type="button" data-brand="${v}" aria-pressed="${on}" class="flex-1 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition sm:flex-none ${on ? activeColor : 'text-slate-600 hover:text-navy'}">${l}</button>`;
    }).join('');

    const count = (gid) => PRODUCTS.filter((p) => (gid === 'all' || p.group === gid) && matchBrand(p)).length;
    const groupOpts = [{ id: 'all', short: 'Tất cả nhóm' }, ...GROUPS];
    document.getElementById('groupFilter').innerHTML = groupOpts.map((g) => {
      const on = state.group === g.id;
      return `<button type="button" data-group="${g.id}" aria-pressed="${on}" class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-semibold transition ${on ? 'border-brand-red bg-brand-red text-white shadow-cta' : 'border-slate-200 bg-white text-navy hover:border-brand-red hover:text-brand-red'}">
        ${g.short}<span class="rounded-full px-1.5 text-[11px] ${on ? 'bg-white/20' : 'bg-surface text-slate-500'}">${count(g.id)}</span></button>`;
    }).join('');
  }

  /* ---------- Lưới sản phẩm theo nhóm ---------- */
  function renderGrid() {
    const groups = state.group === 'all' ? GROUPS : GROUPS.filter((g) => g.id === state.group);
    let total = 0;
    const html = groups.map((g) => {
      const items = PRODUCTS.filter((p) => p.group === g.id && matchBrand(p));
      total += items.length;
      if (!items.length) return '';
      return `
      <section id="nhom-${g.anchor}" class="scroll-mt-48">
        <div class="mb-6 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 class="text-2xl font-extrabold tracking-tight text-navy">${g.name}</h2>
          <span class="shrink-0 text-sm text-slate-500">${items.length} sản phẩm</span>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${items.map(card).join('')}</div>
      </section>`;
    }).join('');

    document.getElementById('productGroups').innerHTML = html || `
      <div class="rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
        <p class="font-semibold text-navy">Không có sản phẩm phù hợp bộ lọc.</p>
        <button type="button" data-reset class="mt-4 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white">Xem tất cả sản phẩm</button>
      </div>`;
    document.getElementById('resultCount').textContent = total;
    const label = document.getElementById('resultLabel');
    const parts = [];
    if (state.brand !== 'all') parts.push('nhãn hiệu ' + BRANDS[state.brand].name);
    if (state.group !== 'all') parts.push(groupById[state.group].name.toLowerCase());
    label.textContent = parts.length ? ' · ' + parts.join(', ') : '';
  }

  /* ---------- Bảng giá niêm yết ---------- */
  function renderTable() {
    const brand = state.tab;
    document.querySelectorAll('[data-tab]').forEach((b) => {
      const on = b.dataset.tab === brand;
      b.setAttribute('aria-selected', on);
      b.classList.toggle('is-active', on);
    });
    const info = BRANDS[brand];
    document.getElementById('tabBrandName').textContent = 'Bảng giá ' + info.name;
    document.getElementById('tabBrandTagline').textContent = info.tagline;
    document.getElementById('priceTablePanel').dataset.brand = brand;

    let lastGroup = null;
    const rows = PRODUCTS.map((p, i) => {
      let head = '';
      if (p.group !== lastGroup) {
        lastGroup = p.group;
        head = `<tr class="block md:table-row"><td colspan="6" class="block bg-navy-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-navy md:table-cell">${groupById[p.group].name}</td></tr>`;
      }
      const name = p.brands.length ? displayName(p, brand) : p.name;
      const shared = p.brands.length ? '' : '<span class="ml-2 rounded bg-surface px-1.5 py-0.5 align-middle text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">Dùng chung</span>';
      const colors = p.colors.length ? `<span class="flex flex-wrap justify-end gap-1 md:justify-start">${swatches(p)}</span>` : '<span class="text-slate-400">—</span>';
      const pack = p.cartonPrice ? p.pack : p.pack;
      const carton = p.cartonPrice
        ? `<span class="font-bold text-navy">${money(p.cartonPrice)}</span><span class="text-xs text-slate-400">/thùng</span>`
        : '<span class="text-slate-400">—</span>';
      const cell = 'flex items-center justify-between gap-4 py-1.5 text-sm md:table-cell md:px-4 md:py-3.5 before:shrink-0 before:text-xs before:font-semibold before:text-slate-500 before:content-[attr(data-label)] md:before:content-none';
      return head + `
      <tr class="block border-b border-slate-100 px-4 py-4 transition-colors hover:bg-brand-red/[.03] md:table-row md:p-0">
        <td class="hidden px-4 py-3.5 text-center text-sm font-semibold text-slate-400 md:table-cell">${i + 1}</td>
        <td class="block pb-2 md:table-cell md:px-4 md:py-3.5">
          <div class="flex items-center gap-3">
            <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white md:hidden">${i + 1}</span>
            <a href="chi-tiet-san-pham.html?ma=${p.id}" class="font-bold text-navy hover:text-brand-red">${name}</a>${shared}
          </div>
        </td>
        <td data-label="Màu sắc" class="${cell}">${colors}</td>
        <td data-label="Quy cách" class="${cell} md:whitespace-nowrap"><span class="font-medium text-slate-700">${pack}</span></td>
        <td data-label="Đơn giá lẻ" class="${cell} md:whitespace-nowrap md:text-right"><span><span class="text-base font-extrabold text-brand-red">${money(p.price)}</span><span class="text-xs text-slate-400">/${p.unit}</span></span></td>
        <td data-label="Đơn giá thùng" class="${cell} md:whitespace-nowrap md:text-right"><span>${carton}</span></td>
      </tr>`;
    }).join('');
    document.getElementById('priceTableBody').innerHTML = rows;
  }

  /* ---------- Điều khiển ---------- */
  function syncHash() {
    const g = state.group === 'all' ? '' : '#' + groupById[state.group].anchor;
    history.replaceState(null, '', location.pathname + location.search + g);
  }
  function scrollToList() {
    document.getElementById('danh-sach').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function update(opts = {}) {
    renderFilters();
    renderGrid();
    if (opts.table) renderTable();
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-brand]');
    if (b) {
      state.brand = b.dataset.brand;
      if (state.brand !== 'all') state.tab = state.brand; // đồng bộ tab bảng giá
      update({ table: true });
      return;
    }
    const g = e.target.closest('[data-group]');
    if (g) {
      state.group = g.dataset.group;
      update();
      syncHash();
      // Nếu đang cuộn quá đầu danh sách thì đưa về đầu danh sách
      if (document.getElementById('danh-sach').getBoundingClientRect().top < 0) scrollToList();
      return;
    }
    const t = e.target.closest('[data-tab]');
    if (t) { state.tab = t.dataset.tab; renderTable(); return; }
    if (e.target.closest('[data-reset]')) { state.brand = 'all'; state.group = 'all'; update({ table: true }); syncHash(); }
    if (e.target.closest('[data-print]')) window.print();
  });

  // Điều hướng bàn phím cho tab (mũi tên trái/phải)
  document.getElementById('priceTabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    state.tab = state.tab === 'ultrasil' ? 'klc' : 'ultrasil';
    renderTable();
    document.querySelector(`[data-tab="${state.tab}"]`).focus();
  });

  // Mở trang từ liên kết: san-pham.html#keo-silicone | #bang-gia
  function applyHash(smooth) {
    const h = decodeURIComponent(location.hash.replace('#', ''));
    if (groupByAnchor[h]) {
      state.group = groupByAnchor[h].id;
      update();
      requestAnimationFrame(() => document.getElementById('danh-sach').scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' }));
    } else if (h === 'bang-gia' || h === 'danh-sach') {
      requestAnimationFrame(() => document.getElementById(h).scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' }));
    }
  }
  window.addEventListener('hashchange', () => applyHash(true));

  update({ table: true });
  applyHash(false);
})();
