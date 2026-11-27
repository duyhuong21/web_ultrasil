/* =============================================================
   UltraSil — Trang Chi tiết sản phẩm
   Đọc mã sản phẩm từ đường dẫn: chi-tiet-san-pham.html?ma=a500
   (tùy chọn &mau=trong-suot &th=klc). Không có mã → mặc định A500.
   Nạp sau: components.js → products.js → chi-tiet.js → main.js
   ============================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const money = (n) => n.toLocaleString('vi-VN') + 'đ';
  const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().trim().replace(/\s+/g, '-');
  const zaloLink = 'https://zalo.me/' + SITE.zalo;

  /* ---------- Thông tin mặc định theo nhóm hàng ---------- */
  const GROUP_PREFIX = { silicone: 'Keo Silicone', bond: 'Keo đa năng', foam: 'Keo bọt nở', 'chit-mach': '', 'dung-cu': '' };
  const GROUP_IMAGE = {
    silicone: 'assets/img/san-pham-silicone.svg',
    bond: 'assets/img/san-pham-bond.svg',
    foam: 'assets/img/san-pham-foam.svg',
    'chit-mach': 'assets/img/san-pham-chit-mach-dung-cu.svg',
    'dung-cu': 'assets/img/san-pham-chit-mach-dung-cu.svg',
  };
  const GROUP_APPS = {
    silicone: ['Trám khe khung nhôm, cửa kính', 'Hoàn thiện nội thất và ngoại thất', 'Trám các mối nối cần chống thấm nước mưa'],
    bond: ['Dán gỗ, đá, gương, tấm ốp trang trí', 'Dán nẹp chỉ, phào, len chân tường', 'Thay thế đinh vít ở nhiều hạng mục nội thất'],
    foam: ['Chèn khe hở giữa khung cửa và tường', 'Trám lỗ xuyên tường của ống kỹ thuật', 'Cách âm, cách nhiệt các khe hở'],
    'chit-mach': ['Chít mạch gạch ốp lát nền, tường', 'Xử lý khe nhà vệ sinh, ban công', 'Làm đẹp đường mạch khu bếp, sảnh'],
    'dung-cu': ['Dùng cho đội thợ thi công chuyên nghiệp', 'Thao tác nhanh, đường keo đều', 'Dùng kèm các sản phẩm keo UltraSil'],
  };

  /* ---------- Xác định sản phẩm ---------- */
  const params = new URLSearchParams(location.search);
  const requested = PRODUCTS.find((p) => p.id === params.get('ma')) || PRODUCTS[0];
  // "Dòng sản phẩm": các mã cùng nhóm và cùng tên (ví dụ A500 màu + A500 Trong suốt)
  const family = PRODUCTS.filter((p) => p.group === requested.group && p.name === requested.name);
  const base = family[0];
  const details = PRODUCT_DETAILS[base.id] || null;
  const group = GROUPS.find((g) => g.id === base.group);
  const colorOptions = family.flatMap((v) => v.colors.map((c) => ({ color: c, variant: v })));
  const pricesDiffer = new Set(family.map((v) => v.price)).size > 1;

  const reqColor = colorOptions.find((o) => slug(o.color) === params.get('mau') && o.variant === requested)
    || colorOptions.find((o) => slug(o.color) === params.get('mau'))
    || colorOptions.find((o) => o.variant === requested);

  const state = {
    brand: base.brands.length ? (base.brands.includes(params.get('th')) ? params.get('th') : base.brands[0]) : null,
    color: reqColor ? reqColor.color : null,
    variant: reqColor ? reqColor.variant : requested,
    image: 0,
    qty: 1,
    unit: 'le', // 'le' = chai/chiếc/bộ, 'thung' = thùng
  };

  const shortName = () => (state.brand ? BRANDS[state.brand].name + ' ' : '') + base.name;
  const fullName = () => {
    const prefix = GROUP_PREFIX[base.group];
    return prefix && !/^(Keo|Súng|Bộ)/.test(base.name) ? prefix + ' ' + shortName() : shortName();
  };

  /* ---------- Danh sách ảnh ---------- */
  function images() {
    const main = (details && details.colorImages && state.color && details.colorImages[state.color]) || state.variant.image;
    const extra = details && details.gallery ? details.gallery : [
      { src: GROUP_IMAGE[base.group], alt: group.name },
      { src: `https://picsum.photos/seed/ultrasil-${base.id}-thi-cong/900/900`, alt: 'Ảnh thi công (ảnh minh họa)', cover: true },
    ];
    return [{ src: main, alt: fullName() + (state.color ? ' – màu ' + state.color.toLowerCase() : '') }, ...extra];
  }

  /* ---------- Đường dẫn & tiêu đề ---------- */
  function syncUrl() {
    const q = new URLSearchParams({ ma: state.variant.id });
    if (state.color && colorOptions.length > 1) q.set('mau', slug(state.color));
    if (state.brand && base.brands.length > 1 && state.brand !== base.brands[0]) q.set('th', state.brand);
    history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash);
    document.title = fullName() + ' | Giá tại kho — UltraSil';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', `${fullName()} — giá ${money(state.variant.price)}/${state.variant.unit}${state.variant.cartonPrice ? ', ' + money(state.variant.cartonPrice) + '/thùng' : ''}. ${state.variant.desc}`);
  }

  function renderBreadcrumb() {
    $('breadcrumb').innerHTML = `
      <a href="index.html" class="hover:text-brand-red">Trang chủ</a>${icon('chevronRight', 'h-4 w-4 shrink-0 text-slate-400')}
      <a href="san-pham.html" class="hover:text-brand-red">Sản phẩm</a>${icon('chevronRight', 'h-4 w-4 shrink-0 text-slate-400')}
      <a href="san-pham.html#${group.anchor}" class="hover:text-brand-red">${group.name}</a>${icon('chevronRight', 'h-4 w-4 shrink-0 text-slate-400')}
      <span class="truncate font-semibold text-navy" aria-current="page">${shortName()}</span>`;
  }

  /* ---------- Cột trái: ảnh ---------- */
  function renderGallery() {
    const list = images();
    if (state.image >= list.length) state.image = 0;
    const cur = list[state.image];
    const badges = base.brands.length
      ? `<span class="rounded-full ${state.brand === 'klc' ? 'bg-plum' : 'bg-brand-red'} px-3 py-1 text-xs font-bold text-white">${BRANDS[state.brand].name}</span>`
      : '<span class="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">Phân phối chung</span>';
    $('gallery').innerHTML = `
      <div class="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-surface via-white to-surface ring-1 ring-slate-200/70">
        <!-- THAY ẢNH THẬT: sửa đường dẫn ảnh trong assets/js/products.js -->
        <img id="mainImage" src="${cur.src}" alt="${cur.alt}" class="fade-swap h-full w-full ${cur.cover ? 'object-cover' : 'object-contain p-6 sm:p-10'}">
        <div class="absolute left-4 top-4 flex gap-2">${badges}</div>
        ${state.color ? `<span class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-sm ring-1 ring-slate-200">
          <span class="h-3.5 w-3.5 rounded-full ring-1 ring-black/15" style="background:${COLOR_SWATCH[state.color]}"></span>Màu ${state.color}</span>` : ''}
      </div>
      <div class="mt-4 grid grid-cols-4 gap-3" role="list" aria-label="Ảnh sản phẩm">
        ${list.map((im, i) => `
          <button type="button" data-thumb="${i}" aria-label="Xem ảnh ${i + 1}" aria-current="${i === state.image}"
            class="aspect-square overflow-hidden rounded-xl bg-surface ring-1 transition ${i === state.image ? 'ring-2 ring-brand-red' : 'ring-slate-200 hover:ring-navy/40'}">
            <img src="${im.src}" alt="" loading="lazy" class="h-full w-full ${im.cover ? 'object-cover' : 'object-contain p-2'}">
          </button>`).join('')}
      </div>`;
  }

  /* ---------- Cột phải: thông tin & đặt hàng ---------- */
  function renderInfo() {
    const v = state.variant;
    const hasCarton = !!v.cartonPrice;

    const brandPicker = base.brands.length > 1 ? `
      <div class="mt-6">
        <p class="text-sm font-semibold text-navy">Thương hiệu</p>
        <div class="mt-2.5 flex gap-2">
          ${base.brands.map((b) => {
            const on = state.brand === b;
            const color = b === 'klc' ? 'border-plum bg-plum text-white' : 'border-brand-red bg-brand-red text-white';
            return `<button type="button" data-brand-pick="${b}" aria-pressed="${on}" class="rounded-xl border px-4 py-2 text-sm font-bold transition ${on ? color : 'border-slate-200 bg-white text-navy hover:border-navy'}">${BRANDS[b].name}</button>`;
          }).join('')}
        </div>
      </div>` : (base.brands.length === 1 ? `<p class="mt-4 text-sm">Thương hiệu: <strong class="text-navy">${BRANDS[base.brands[0]].name}</strong></p>` : '');

    const colorPicker = colorOptions.length ? `
      <div class="mt-6">
        <p class="text-sm font-semibold text-navy">Màu sắc: <span class="font-bold text-brand-red">${state.color}</span></p>
        <div class="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Chọn màu sắc">
          ${colorOptions.map((o) => {
            const on = o.color === state.color;
            return `<button type="button" role="radio" aria-checked="${on}" data-color="${o.color}"
              class="group flex items-center gap-2.5 rounded-xl border bg-white px-3 py-2 text-left transition ${on ? 'border-brand-red ring-2 ring-brand-red/20' : 'border-slate-200 hover:border-navy/40'}">
              <span class="h-7 w-7 shrink-0 rounded-full ring-1 ring-black/15" style="background:${COLOR_SWATCH[o.color]}"></span>
              <span class="leading-tight"><span class="block text-sm font-semibold text-navy">${o.color}</span>
                ${pricesDiffer ? `<span class="block text-[11px] text-slate-500">${money(o.variant.price)}/${o.variant.unit}</span>` : ''}</span>
            </button>`;
          }).join('')}
        </div>
      </div>` : '';

    const unitCap = v.unit.charAt(0).toUpperCase() + v.unit.slice(1);
    const unitPrice = state.unit === 'thung' && hasCarton ? v.cartonPrice : v.price;
    const unitLabel = state.unit === 'thung' && hasCarton ? 'thùng' : v.unit;

    $('info').innerHTML = `
      <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
        <a href="san-pham.html#${group.anchor}" class="text-brand-red hover:underline">${group.name}</a>
      </div>
      <h1 class="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">${fullName()}</h1>
      <p class="mt-4 leading-relaxed">${details ? details.summary : v.desc}</p>

      ${brandPicker}
      ${colorPicker}

      <!-- Giá -->
      <div class="mt-7 overflow-hidden rounded-2xl ring-1 ring-slate-200">
        <div class="grid grid-cols-2 divide-x divide-slate-200 bg-surface">
          <div class="p-4 sm:p-5">
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Đơn giá ${v.unit}</p>
            <p class="mt-1 text-2xl font-extrabold text-brand-red sm:text-3xl" data-price-unit>${money(v.price)}</p>
          </div>
          <div class="p-4 sm:p-5">
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Đơn giá thùng</p>
            <p class="mt-1 text-2xl font-extrabold text-navy sm:text-3xl" data-price-carton>${hasCarton ? money(v.cartonPrice) : '<span class="text-base font-semibold text-slate-400">Bán theo ' + v.unit + '</span>'}</p>
          </div>
        </div>
        <div class="flex flex-col gap-2 border-t border-slate-200 bg-white px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span class="flex items-center gap-2">${icon('layers', 'h-4 w-4 text-navy')}Quy cách: <strong class="text-navy">${hasCarton ? v.pack : unitCap}</strong></span>
          <span class="inline-flex items-center gap-1.5 self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200 sm:self-auto">${icon('check', 'h-3.5 w-3.5')}Đã bao gồm VAT</span>
        </div>
      </div>
      <p class="mt-2 text-xs text-slate-500">Giá tại kho Hà Nội, chưa bao gồm vận chuyển.</p>

      <!-- Số lượng & tạm tính -->
      <div class="mt-6 flex flex-wrap items-end gap-4">
        <div>
          <p class="text-sm font-semibold text-navy">Số lượng</p>
          <div class="mt-2 flex items-center rounded-xl border border-slate-200 bg-white">
            <button type="button" data-qty="-1" aria-label="Giảm số lượng" class="grid h-11 w-11 place-items-center text-xl font-bold text-navy hover:text-brand-red">−</button>
            <input id="qtyInput" type="number" inputmode="numeric" min="1" value="${state.qty}" aria-label="Số lượng" class="h-11 w-14 border-x border-slate-200 text-center font-bold text-navy outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none">
            <button type="button" data-qty="1" aria-label="Tăng số lượng" class="grid h-11 w-11 place-items-center text-xl font-bold text-navy hover:text-brand-red">+</button>
          </div>
        </div>
        ${hasCarton ? `
        <div>
          <p class="text-sm font-semibold text-navy">Đơn vị</p>
          <div class="mt-2 flex rounded-xl bg-surface p-1 ring-1 ring-slate-200">
            <button type="button" data-unit="le" aria-pressed="${state.unit === 'le'}" class="rounded-lg px-4 py-2 text-sm font-semibold ${state.unit === 'le' ? 'bg-white text-navy shadow' : 'text-slate-500'}">${unitCap}</button>
            <button type="button" data-unit="thung" aria-pressed="${state.unit === 'thung'}" class="rounded-lg px-4 py-2 text-sm font-semibold ${state.unit === 'thung' ? 'bg-white text-navy shadow' : 'text-slate-500'}">Thùng</button>
          </div>
        </div>` : ''}
        <div class="ml-auto text-right">
          <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Tạm tính</p>
          <p class="text-2xl font-extrabold text-navy" data-total>${money(unitPrice * state.qty)}</p>
          <p class="text-xs text-slate-500" data-total-note>${state.qty} ${unitLabel} × ${money(unitPrice)}</p>
        </div>
      </div>

      <!-- Nút kêu gọi hành động -->
      <div class="mt-6 grid gap-3 sm:grid-cols-2">
        <button type="button" data-order-zalo class="inline-flex items-center justify-center gap-2 rounded-full bg-[#0068FF] px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-[#0054CC]">
          <span class="grid h-6 w-6 place-items-center rounded-full bg-white text-[9px] font-extrabold text-[#0068FF]">Zalo</span>Đặt hàng qua Zalo
        </button>
        <a href="tel:${SITE.phone}" class="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-4 font-bold text-white shadow-cta transition hover:-translate-y-0.5 hover:bg-brand-dark">
          ${icon('phone', 'h-5 w-5')}Gọi báo giá sỉ
        </a>
      </div>
      <p class="mt-3 text-center text-xs text-slate-500 sm:text-left">Bấm "Đặt hàng qua Zalo": nội dung đơn hàng được sao chép sẵn, bạn chỉ cần dán vào khung chat.</p>

      <ul class="mt-7 grid gap-3 border-t border-slate-200 pt-6 text-sm sm:grid-cols-3">
        <li class="flex items-center gap-2.5">${icon('building', 'h-5 w-5 shrink-0 text-brand-red')}Xuất hàng tại kho Hà Nội</li>
        <li class="flex items-center gap-2.5">${icon('truck', 'h-5 w-5 shrink-0 text-brand-red')}Giao hàng toàn quốc</li>
        <li class="flex items-center gap-2.5">${icon('wrench', 'h-5 w-5 shrink-0 text-brand-red')}Tư vấn kỹ thuật thi công</li>
      </ul>`;
  }

  // Chỉ cập nhật phần tạm tính (giữ nguyên ô nhập khi đang gõ)
  function updateTotal() {
    const v = state.variant;
    const carton = state.unit === 'thung' && v.cartonPrice;
    const price = carton ? v.cartonPrice : v.price;
    const label = carton ? 'thùng' : v.unit;
    document.querySelector('[data-total]').textContent = money(price * state.qty);
    document.querySelector('[data-total-note]').textContent = `${state.qty} ${label} × ${money(price)}`;
  }

  /* ---------- Tabs kỹ thuật ---------- */
  function renderTabs() {
    const d = details;
    const listItem = (t, ok = true) => `<li class="flex items-start gap-3"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${ok ? 'bg-brand-red/10 text-brand-red' : 'bg-slate-200 text-slate-500'}">${icon(ok ? 'check' : 'close', 'h-3 w-3')}</span><span>${t}</span></li>`;

    // Tab 1 — Đặc tính & Ứng dụng
    const features = d && d.features ? `
      <div class="grid gap-4 sm:grid-cols-2">
        ${d.features.map((f) => `
          <div class="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200/70">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-red/10 text-brand-red">${icon(f.icon, 'h-5 w-5')}</span>
            <div><p class="font-bold text-navy">${f.title}</p><p class="mt-1 text-sm leading-relaxed">${f.text}</p></div>
          </div>`).join('')}
      </div>` : `<div class="rounded-2xl bg-white p-6 ring-1 ring-slate-200/70"><p class="leading-relaxed">${state.variant.desc}</p></div>`;
    const apps = d && d.applications ? d.applications : GROUP_APPS[base.group];
    $('tab-dac-tinh').innerHTML = `
      <div class="grid gap-8 lg:grid-cols-5">
        <div class="lg:col-span-3">
          <h3 class="text-xl font-extrabold text-navy">Đặc tính nổi bật</h3>
          <div class="mt-5">${features}</div>
        </div>
        <div class="space-y-5 lg:col-span-2">
          <div class="rounded-2xl bg-white p-6 ring-1 ring-slate-200/70">
            <h3 class="text-lg font-extrabold text-navy">Ứng dụng</h3>
            <ul class="mt-4 space-y-3 text-sm">${apps.map((a) => listItem(a)).join('')}</ul>
          </div>
          ${d && d.notFor ? `
          <div class="rounded-2xl bg-white p-6 ring-1 ring-slate-200/70">
            <h3 class="text-lg font-extrabold text-navy">Không sử dụng cho</h3>
            <ul class="mt-4 space-y-3 text-sm">${d.notFor.map((a) => listItem(a, false)).join('')}</ul>
          </div>` : ''}
        </div>
      </div>`;

    // Tab 2 — Thông số kỹ thuật
    const allColors = [...new Set(family.flatMap((v) => v.colors))];
    const basic = [
      ['Thương hiệu', base.brands.length ? base.brands.map((b) => BRANDS[b].name).join(' / ') : 'Phân phối chung'],
      ['Tên sản phẩm', fullName()],
      ['Nhóm hàng', group.name],
    ];
    if (allColors.length) basic.push(['Màu sắc', allColors.join(', ')]);
    basic.push(['Quy cách đóng gói', state.variant.cartonPrice ? state.variant.pack : 'Bán theo ' + state.variant.unit]);
    const specs = basic.concat(d && d.specs ? d.specs : []);
    $('tab-thong-so').innerHTML = `
      <div class="grid gap-8 lg:grid-cols-3">
        <div class="lg:col-span-2">
          <div class="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
            <table class="w-full text-left text-sm">
              <caption class="sr-only">Thông số kỹ thuật ${fullName()}</caption>
              <thead class="bg-navy text-xs uppercase tracking-wider text-white">
                <tr><th scope="col" class="w-2/5 px-5 py-3.5">Chỉ tiêu</th><th scope="col" class="px-5 py-3.5">Giá trị</th></tr>
              </thead>
              <tbody>
                ${specs.map(([k, val], i) => `
                  <tr class="${i % 2 ? 'bg-surface/70' : 'bg-white'} border-t border-slate-100">
                    <th scope="row" class="px-5 py-3.5 font-semibold text-slate-600">${k}</th>
                    <td class="px-5 py-3.5 font-semibold text-navy">${val}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <p class="mt-3 text-xs leading-relaxed text-slate-500">${d && d.specNote ? d.specNote : 'Thông số kỹ thuật chi tiết đang được cập nhật. Vui lòng liên hệ để nhận tài liệu kỹ thuật của sản phẩm.'}</p>
        </div>
        <div class="self-start rounded-2xl bg-navy p-6 text-white">
          <span class="grid h-12 w-12 place-items-center rounded-xl bg-white/10">${icon('layers', 'h-6 w-6 text-brand-orange')}</span>
          <h3 class="mt-4 text-lg font-extrabold">Tài liệu kỹ thuật</h3>
          <p class="mt-2 text-sm leading-relaxed text-white/75">Nhận Phiếu dữ liệu kỹ thuật và Phiếu an toàn hóa chất của sản phẩm để phục vụ hồ sơ công trình, nghiệm thu.</p>
          <a href="${zaloLink}" target="_blank" rel="noopener" class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-bold hover:bg-brand-dark">Nhận tài liệu qua Zalo</a>
        </div>
      </div>`;

    // Tab 3 — Hướng dẫn thi công & Bảo quản
    const steps = d && d.steps ? `
      <ol class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        ${d.steps.map((s, i) => `
          <li class="relative rounded-2xl bg-white p-6 ring-1 ring-slate-200/70">
            <span class="grid h-10 w-10 place-items-center rounded-full ${i === d.steps.length - 1 ? 'bg-brand-red' : 'bg-navy'} text-sm font-extrabold text-white">${i + 1}</span>
            <p class="mt-4 font-bold text-navy">${s.title}</p>
            <p class="mt-1.5 text-sm leading-relaxed">${s.text}</p>
          </li>`).join('')}
      </ol>` : `
      <div class="rounded-2xl bg-white p-6 ring-1 ring-slate-200/70">
        <p class="leading-relaxed">Hướng dẫn thi công chi tiết cho sản phẩm này đang được cập nhật. Đội ngũ kỹ thuật UltraSil sẵn sàng hướng dẫn trực tiếp qua Zalo hoặc điện thoại.</p>
        <a href="${zaloLink}" target="_blank" rel="noopener" class="mt-4 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white">Hỏi kỹ thuật qua Zalo</a>
      </div>`;
    const storage = d && d.storage ? d.storage : ['Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp', 'Đậy kín sau khi sử dụng dở', 'Dùng hết trong hạn sử dụng in trên bao bì'];
    const safety = d && d.safety ? d.safety : ['Thi công nơi thông thoáng', 'Để xa tầm tay trẻ em'];
    $('tab-huong-dan').innerHTML = `
      <h3 class="text-xl font-extrabold text-navy">Các bước thi công</h3>
      <div class="mt-5">${steps}</div>
      <div class="mt-8 grid gap-5 md:grid-cols-2">
        <div class="rounded-2xl bg-white p-6 ring-1 ring-slate-200/70">
          <h3 class="flex items-center gap-2 text-lg font-extrabold text-navy">${icon('home', 'h-5 w-5 text-brand-red')}Bảo quản</h3>
          <ul class="mt-4 space-y-3 text-sm">${storage.map((a) => listItem(a)).join('')}</ul>
        </div>
        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h3 class="flex items-center gap-2 text-lg font-extrabold text-navy">${icon('shield', 'h-5 w-5 text-amber-600')}Lưu ý an toàn</h3>
          <ul class="mt-4 space-y-3 text-sm text-slate-700">${safety.map((a) => listItem(a)).join('')}</ul>
        </div>
      </div>`;
  }

  function setTab(id, focus) {
    document.querySelectorAll('[data-tech-tab]').forEach((b) => {
      const on = b.dataset.techTab === id;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      b.classList.toggle('is-active', on);
      if (on && focus) b.focus();
    });
    document.querySelectorAll('[data-tech-panel]').forEach((p) => { p.hidden = p.id !== id; });
  }

  /* ---------- Sản phẩm liên quan ---------- */
  function renderRelated() {
    let ids = details && details.related ? details.related.slice() : [];
    PRODUCTS.forEach((p) => { if (ids.length < 4 && p.group === base.group && !family.includes(p) && !ids.includes(p.id)) ids.push(p.id); });
    PRODUCTS.forEach((p) => { if (ids.length < 4 && !family.includes(p) && !ids.includes(p.id)) ids.push(p.id); });
    const items = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean).slice(0, 4);
    $('relatedGrid').innerHTML = items.map((p) => {
      const g = GROUPS.find((x) => x.id === p.group);
      const name = p.brands.length ? BRANDS[state.brand && p.brands.includes(state.brand) ? state.brand : p.brands[0]].name + ' ' + p.name : p.name;
      const th = p.brands.length && state.brand && state.brand !== p.brands[0] && p.brands.includes(state.brand) ? '&th=' + state.brand : '';
      const href = `chi-tiet-san-pham.html?ma=${p.id}${th}`;
      return `
      <article class="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 transition hover:-translate-y-1 hover:shadow-card">
        <a href="${href}" class="block aspect-[4/3] bg-gradient-to-b from-surface to-white">
          <img src="${p.image}" alt="${name}" loading="lazy" class="h-full w-full object-contain p-5 transition-transform duration-500 group-hover:scale-105">
        </a>
        <div class="flex flex-1 flex-col p-5">
          <p class="text-xs font-bold uppercase tracking-wider text-brand-red">${g.name}</p>
          <h3 class="mt-1 font-bold leading-snug text-navy"><a href="${href}" class="hover:text-brand-red">${name}</a></h3>
          ${p.colors.length ? `<p class="mt-1 text-xs text-slate-500">Màu: ${p.colors.join(', ')}</p>` : ''}
          <div class="mt-auto flex items-end justify-between gap-3 pt-4">
            <div>
              <p class="text-lg font-extrabold text-brand-red">${money(p.price)}<span class="text-xs font-medium text-slate-400">/${p.unit}</span></p>
              ${p.cartonPrice ? `<p class="text-xs text-slate-500">${money(p.cartonPrice)}/thùng</p>` : ''}
            </div>
            <a href="${href}" class="inline-flex shrink-0 items-center gap-1 rounded-full border border-navy/15 px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Xem chi tiết</a>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  /* ---------- Đặt hàng qua Zalo ---------- */
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('is-visible'), 3500);
  }
  async function orderViaZalo() {
    const v = state.variant;
    const carton = state.unit === 'thung' && v.cartonPrice;
    const price = carton ? v.cartonPrice : v.price;
    const text = [
      'Xin chào UltraSil, tôi muốn đặt hàng:',
      '- Sản phẩm: ' + fullName(),
      state.color ? '- Màu: ' + state.color : null,
      `- Số lượng: ${state.qty} ${carton ? 'thùng' : v.unit}`,
      '- Tạm tính: ' + money(price * state.qty) + ' (giá tại kho, đã bao gồm VAT)',
      'Vui lòng báo phí vận chuyển và xác nhận đơn giúp tôi.',
    ].filter(Boolean).join('\n');
    // Mở Zalo trước để trình duyệt không chặn cửa sổ mới
    window.open(zaloLink, '_blank', 'noopener');
    try {
      await navigator.clipboard.writeText(text);
      toast('Đã sao chép nội dung đơn hàng — hãy dán vào khung chat Zalo.');
    } catch (e) {
      toast('Đang mở Zalo — vui lòng ghi rõ sản phẩm, màu và số lượng cần đặt.');
    }
  }

  /* ---------- Sự kiện ---------- */
  function refresh() { renderBreadcrumb(); renderGallery(); renderInfo(); renderTabs(); syncUrl(); }

  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-color]');
    if (c) {
      const opt = colorOptions.find((o) => o.color === c.dataset.color);
      state.color = opt.color; state.variant = opt.variant; state.image = 0;
      refresh();
      const btn = document.querySelector(`[data-color="${opt.color}"]`); if (btn) btn.focus({ preventScroll: true });
      return;
    }
    const b = e.target.closest('[data-brand-pick]');
    if (b) { state.brand = b.dataset.brandPick; refresh(); renderRelated(); return; }
    const t = e.target.closest('[data-thumb]');
    if (t) { state.image = +t.dataset.thumb; renderGallery(); return; }
    const q = e.target.closest('[data-qty]');
    if (q) { state.qty = Math.max(1, state.qty + +q.dataset.qty); $('qtyInput').value = state.qty; updateTotal(); return; }
    const u = e.target.closest('[data-unit]');
    if (u) { state.unit = u.dataset.unit; renderInfo(); return; }
    const tab = e.target.closest('[data-tech-tab]');
    if (tab) { setTab(tab.dataset.techTab); return; }
    if (e.target.closest('[data-order-zalo]')) orderViaZalo();
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'qtyInput') {
      const n = parseInt(e.target.value, 10);
      state.qty = Number.isFinite(n) && n > 0 ? n : 1;
      updateTotal();
    }
  });
  document.addEventListener('change', (e) => { if (e.target.id === 'qtyInput') e.target.value = state.qty; });

  // Mũi tên trái/phải để chuyển tab
  $('techTabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = [...document.querySelectorAll('[data-tech-tab]')];
    const i = tabs.findIndex((x) => x.getAttribute('aria-selected') === 'true');
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    setTab(next.dataset.techTab, true);
  });

  refresh();
  renderRelated();
  setTab(['tab-thong-so', 'tab-huong-dan'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'tab-dac-tinh');
})();
