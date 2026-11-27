/* =============================================================
   UltraSil — Trang Liên hệ & Đăng ký đại lý
   Biểu mẫu hoạt động theo 2 cách:
   • SITE.formEndpoint có giá trị → gửi thẳng về Google Sheet
     (Google Apps Script — xem hướng dẫn trong README.md).
   • Để trống → sao chép nội dung đăng ký, mở Zalo để khách dán gửi,
     kèm nút gửi qua email.
   Tự điền sẵn: lien-he.html?loai=dai-ly|nha-thau|mua-le&sp=a500
   Nạp sau: components.js → products.js → lien-he.js → main.js
   ============================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  const form = $('leadForm');
  if (!form) return;

  const zaloLink = 'https://zalo.me/' + SITE.zalo;
  const mapQuery = encodeURIComponent('Số 5 ngõ 449 Cổ Nhuế, Đông Ngạc, Hà Nội');

  // Liên kết bản đồ / chỉ đường / email
  document.querySelectorAll('[data-map-link]').forEach((a) => { a.href = SITE.mapLink; });
  document.querySelectorAll('[data-direction]').forEach((a) => { a.href = 'https://www.google.com/maps/dir/?api=1&destination=' + mapQuery; });
  document.querySelectorAll('[data-mail]').forEach((a) => { a.href = 'mailto:' + SITE.email; });

  /* ---------- Ô chọn sản phẩm quan tâm ---------- */
  const INTERESTS = [
    { id: 'silicone', label: 'Keo Silicone (A500, A300, A100)' },
    { id: 'bond', label: 'Keo đa năng BOND' },
    { id: 'foam', label: 'Keo bọt nở Foam' },
    { id: 'chit-mach', label: 'Keo chít mạch' },
    { id: 'dung-cu', label: 'Dụng cụ thi công' },
  ];
  $('productInterest').innerHTML = INTERESTS.map((it) => `
    <label class="chip-check">
      <input type="checkbox" name="sanPham" value="${it.label}" data-group="${it.id}" class="peer sr-only">
      <span class="chip-inner">${icon('check', 'chip-tick h-4 w-4')}${it.label}</span>
    </label>`).join('');

  /* ---------- Điền sẵn theo đường dẫn ---------- */
  const params = new URLSearchParams(location.search);
  const LOAI = { 'dai-ly': 'Đại lý', 'nha-thau': 'Nhà thầu', 'mua-le': 'Mua lẻ' };
  const loai = LOAI[params.get('loai')] || (location.hash === '#dang-ky-dai-ly' ? 'Đại lý' : null);
  if (loai) { const r = form.querySelector(`input[name="loaiKhach"][value="${loai}"]`); if (r) r.checked = true; }
  const sp = PRODUCTS.find((p) => p.id === params.get('sp'));
  if (sp) {
    const box = form.querySelector(`input[data-group="${sp.group}"]`); if (box) box.checked = true;
    const note = $('f-note');
    note.value = `Quan tâm sản phẩm: ${(sp.brands.length ? 'UltraSil ' : '') + sp.name}${sp.colors.length ? ' (' + sp.colors.join(', ') + ')' : ''}. `;
  }

  /* ---------- Kiểm tra dữ liệu ---------- */
  const cleanPhone = (v) => v.replace(/[\s.\-()]/g, '');
  const RULES = {
    hoTen: (v) => (v.trim().length >= 2 ? '' : 'Vui lòng nhập họ và tên.'),
    soDienThoai: (v) => {
      if (!v.trim()) return 'Vui lòng nhập số điện thoại.';
      return /^(?:\+?84|0)\d{9,10}$/.test(cleanPhone(v)) ? '' : 'Số điện thoại chưa đúng (ví dụ: 0912 345 678).';
    },
    tinhThanh: (v) => (v ? '' : 'Vui lòng chọn tỉnh / thành phố.'),
    loaiKhach: (v) => (v ? '' : 'Vui lòng chọn loại khách hàng.'),
  };

  function showError(name, msg) {
    const el = form.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = msg;
    const input = form.elements[name];
    const nodes = input && input.length !== undefined && !input.tagName ? [...input] : [input];
    nodes.forEach((n) => {
      if (!n) return;
      n.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (n.classList.contains('form-input')) n.classList.toggle('is-invalid', !!msg);
    });
  }
  function validate() {
    const data = new FormData(form);
    let first = null;
    Object.entries(RULES).forEach(([name, rule]) => {
      const msg = rule(data.get(name) || '');
      showError(name, msg);
      if (msg && !first) first = name;
    });
    return first;
  }
  // Kiểm tra lại khi người dùng sửa ô đang báo lỗi
  form.addEventListener('input', (e) => {
    const name = e.target.name;
    if (RULES[name] && form.querySelector(`[data-error-for="${name}"]`).textContent) {
      showError(name, RULES[name](new FormData(form).get(name) || ''));
    }
  });
  form.addEventListener('change', (e) => {
    const name = e.target.name;
    if (RULES[name]) showError(name, RULES[name](new FormData(form).get(name) || ''));
  });

  /* ---------- Gửi ---------- */
  function collect() {
    const d = new FormData(form);
    return {
      thoiGian: new Date().toLocaleString('vi-VN'),
      hoTen: (d.get('hoTen') || '').trim(),
      soDienThoai: cleanPhone(d.get('soDienThoai') || ''),
      tinhThanh: d.get('tinhThanh') || '',
      loaiKhach: d.get('loaiKhach') || '',
      sanPham: d.getAll('sanPham').join('; '),
      ghiChu: (d.get('ghiChu') || '').trim(),
      trang: location.href,
    };
  }
  function toText(o) {
    return [
      'ĐĂNG KÝ ĐẠI LÝ / NHẬN BÁO GIÁ — UltraSil',
      '- Họ tên: ' + o.hoTen,
      '- Số điện thoại: ' + o.soDienThoai,
      '- Tỉnh / Thành phố: ' + o.tinhThanh,
      '- Loại khách hàng: ' + o.loaiKhach,
      o.sanPham ? '- Sản phẩm quan tâm: ' + o.sanPham : null,
      o.ghiChu ? '- Ghi chú: ' + o.ghiChu : null,
    ].filter(Boolean).join('\n');
  }
  function showSuccess(title, text, summary) {
    $('successTitle').textContent = title;
    $('successText').textContent = text;
    const pre = $('successSummary');
    pre.textContent = summary || '';
    pre.classList.toggle('hidden', !summary);
    form.classList.add('hidden');
    const box = $('formSuccess');
    box.classList.remove('hidden');
    box.focus({ preventScroll: true });
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.website.value) return; // thư rác
    const firstError = validate();
    if (firstError) {
      const el = form.elements[firstError];
      (el.length !== undefined && !el.tagName ? el[0] : el).focus();
      return;
    }
    const data = collect();
    const text = toText(data);
    $('successMail').href = `mailto:${SITE.email}?subject=${encodeURIComponent('Đăng ký đại lý / Báo giá — ' + data.hoTen)}&body=${encodeURIComponent(text)}`;

    const btn = $('submitBtn');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Đang gửi…';

    if (SITE.formEndpoint) {
      try {
        // Google Apps Script không trả tiêu đề cho phép đọc kết quả → dùng no-cors
        await fetch(SITE.formEndpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
        showSuccess('Gửi đăng ký thành công!', `Cảm ơn ${data.hoTen}. UltraSil sẽ liên hệ lại qua số ${data.soDienThoai} trong thời gian sớm nhất.`, '');
        btn.disabled = false; btn.querySelector('span').textContent = 'Gửi đăng ký';
        return;
      } catch (err) { /* lỗi mạng → chuyển sang cách gửi qua Zalo */ }
    }

    // Cách gửi qua Zalo: mở Zalo trước (trình duyệt cho phép vì vừa bấm nút)
    window.open(zaloLink, '_blank', 'noopener');
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch (err) { copied = false; }
    showSuccess(
      'Còn một bước nữa: gửi qua Zalo',
      copied
        ? 'Nội dung đăng ký đã được sao chép. Hãy dán (giữ ngón tay hoặc nhấn Ctrl + V) vào khung chat Zalo vừa mở và bấm gửi. Bạn cũng có thể gửi qua email.'
        : 'Hãy sao chép nội dung dưới đây và gửi cho UltraSil qua Zalo, hoặc bấm "Gửi qua email".',
      text
    );
    btn.disabled = false; btn.querySelector('span').textContent = 'Gửi đăng ký';
  });

  $('formReset').addEventListener('click', () => {
    form.reset();
    form.classList.remove('hidden');
    $('formSuccess').classList.add('hidden');
    form.elements.hoTen.focus();
  });
})();
