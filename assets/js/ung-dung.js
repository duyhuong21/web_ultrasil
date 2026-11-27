/* =============================================================
   UltraSil — Trang Ứng dụng & Tin tức
   1) Sản phẩm khuyên dùng: <div data-recommend="a500,a300"> (lấy giá từ products.js)
   2) Bài viết: sửa / thêm bài trong mảng ARTICLES bên dưới.
      Mỗi bài mở trong cửa sổ đọc; có đường dẫn riêng ung-dung.html#bv-<slug>
   Nạp sau: components.js → products.js → ung-dung.js → main.js
   ============================================================= */

const ARTICLE_CATEGORIES = {
  'chon-keo': 'Chọn keo',
  'thi-cong': 'Kỹ thuật thi công',
  'meo-tho': 'Mẹo cho thợ',
};

// THAY ẢNH THẬT: trường "image" của từng bài
const ARTICLES = [
  {
    slug: 'keo-silicone-axit-hay-trung-tinh',
    category: 'chon-keo',
    featured: true,
    title: 'Keo silicone axit và trung tính: thợ nên chọn loại nào?',
    excerpt: 'Hai loại keo trông giống nhau nhưng khác hẳn về cơ chế khô, mùi và mức độ an toàn với nhôm, gương, đá. Chọn sai có thể làm ăn mòn khung hoặc ố bề mặt.',
    image: 'https://picsum.photos/seed/ultrasil-bv-axit-trung-tinh/1200/700',
    body: `
      <p>Keo silicone một thành phần khô lại nhờ hơi ẩm trong không khí. Trong quá trình khô, keo giải phóng một lượng chất nhỏ — chính chất này quyết định keo thuộc loại <strong>axit</strong> hay <strong>trung tính</strong>.</p>
      <h3>Keo silicone axit</h3>
      <ul>
        <li>Có mùi giấm rõ khi thi công, khô mặt nhanh, giá thường rẻ hơn.</li>
        <li>Dễ gây ăn mòn kim loại, làm hỏng lớp tráng bạc phía sau gương, có thể gây ố đá tự nhiên và bề mặt xi măng.</li>
        <li>Phù hợp: dán kính với kính, một số hạng mục trong nhà không tiếp xúc kim loại.</li>
      </ul>
      <h3>Keo silicone trung tính</h3>
      <ul>
        <li>Ít mùi, không gây ăn mòn — an toàn cho khung nhôm, sắt, gương, đá và bê tông.</li>
        <li>Bám dính tốt trên nhiều vật liệu, chịu thời tiết tốt khi dùng ngoài trời.</li>
        <li>Phù hợp: cửa nhôm kính, vách kính, khe tiếp giáp khung cửa với tường, hạng mục ngoại thất.</li>
      </ul>
      <h3>Bảng so sánh nhanh</h3>
      <table>
        <thead><tr><th>Tiêu chí</th><th>Axit</th><th>Trung tính</th></tr></thead>
        <tbody>
          <tr><td>Mùi khi thi công</td><td>Mùi giấm</td><td>Ít mùi</td></tr>
          <tr><td>Khung nhôm, sắt</td><td>Dễ ăn mòn</td><td>An toàn</td></tr>
          <tr><td>Gương, đá tự nhiên</td><td>Không nên dùng</td><td>Phù hợp</td></tr>
          <tr><td>Ngoại thất</td><td>Hạn chế</td><td>Phù hợp</td></tr>
        </tbody>
      </table>
      <p><strong>Kết luận cho thợ:</strong> với cửa nhôm kính và hạng mục ngoài trời, hãy chọn keo trung tính. Keo Silicone <a href="chi-tiet-san-pham.html?ma=a500">UltraSil A500</a> là dòng lưu hóa trung tính, có đủ màu trắng, đen, xám, nâu, vân gỗ và trong suốt.</p>`,
  },
  {
    slug: 'cach-tinh-so-chai-keo-silicone',
    category: 'thi-cong',
    title: 'Cách tính số chai keo silicone cần dùng cho công trình',
    excerpt: 'Công thức tính nhanh theo chiều rộng, chiều sâu và chiều dài khe — giúp báo giá chính xác, không thiếu hàng giữa chừng.',
    image: 'https://picsum.photos/seed/ultrasil-bv-tinh-keo/1200/700',
    body: `
      <p>Lượng keo cần dùng phụ thuộc vào <strong>kích thước khe</strong> (rộng × sâu) và <strong>tổng chiều dài</strong> đường keo. Một công thức đơn giản giúp bạn ước tính trước khi lấy hàng.</p>
      <h3>Công thức</h3>
      <p>Lượng keo cho 1 mét dài (ml) = <strong>Rộng khe (mm) × Sâu khe (mm)</strong></p>
      <p>Số mét thi công được của 1 chai = <strong>Dung tích chai (ml) ÷ lượng keo cho 1 mét</strong></p>
      <h3>Bảng tham khảo với chai 300 ml</h3>
      <table>
        <thead><tr><th>Kích thước khe (rộng × sâu)</th><th>Lượng keo / mét</th><th>Số mét / chai</th></tr></thead>
        <tbody>
          <tr><td>5 × 5 mm</td><td>25 ml</td><td>khoảng 12 m</td></tr>
          <tr><td>6 × 6 mm</td><td>36 ml</td><td>khoảng 8,3 m</td></tr>
          <tr><td>8 × 6 mm</td><td>48 ml</td><td>khoảng 6,2 m</td></tr>
          <tr><td>10 × 6 mm</td><td>60 ml</td><td>khoảng 5 m</td></tr>
          <tr><td>10 × 10 mm</td><td>100 ml</td><td>khoảng 3 m</td></tr>
        </tbody>
      </table>
      <h3>Ví dụ</h3>
      <p>Một bộ cửa có tổng chiều dài khe 24 m, khe rộng 6 mm, sâu 6 mm: 24 ÷ 8,3 ≈ 2,9 chai. Cộng thêm khoảng 10% hao hụt → lấy <strong>3–4 chai</strong>.</p>
      <h3>Mẹo tiết kiệm keo</h3>
      <ul>
        <li>Khe sâu hơn 10 mm nên chèn thanh xốp (que chèn khe) phía dưới, chỉ bơm keo lớp mặt.</li>
        <li>Cắt vòi phun đúng bằng độ rộng khe để keo không tràn.</li>
        <li>Mua theo thùng khi khối lượng lớn để được giá tốt hơn — xem <a href="san-pham.html#bang-gia">bảng giá theo thùng</a>.</li>
      </ul>`,
  },
  {
    slug: '5-loi-thuong-gap-khi-bom-keo-silicone',
    category: 'meo-tho',
    title: '5 lỗi thường gặp khi bơm keo silicone và cách khắc phục',
    excerpt: 'Keo bong, đường keo nhăn, lem ra kính, khung bị ố… phần lớn đến từ thao tác thi công chứ không phải do keo.',
    image: 'https://picsum.photos/seed/ultrasil-bv-5-loi/1200/700',
    body: `
      <h3>1. Bơm keo lên bề mặt ẩm, bụi hoặc dính dầu</h3>
      <p>Keo không bám được và dễ bong sau một thời gian. <strong>Khắc phục:</strong> lau sạch bằng cồn hoặc dung môi phù hợp, chờ bề mặt khô hẳn rồi mới thi công.</p>
      <h3>2. Không dán băng keo giấy</h3>
      <p>Đường keo lem, không thẳng, khó lau sạch. <strong>Khắc phục:</strong> dán băng keo giấy hai bên mép khe, gỡ ngay sau khi miết keo.</p>
      <h3>3. Khe quá sâu nhưng không chèn đáy</h3>
      <p>Tốn keo, keo khô chậm bên trong và dễ nứt khi khe co giãn. <strong>Khắc phục:</strong> chèn thanh xốp xuống đáy khe, giữ chiều sâu lớp keo phù hợp.</p>
      <h3>4. Miết keo khi keo đã khô mặt</h3>
      <p>Bề mặt keo bị nhăn, rách. <strong>Khắc phục:</strong> chia đoạn ngắn, bơm đến đâu miết ngay đến đó.</p>
      <h3>5. Dùng keo axit cho khung nhôm, gương</h3>
      <p>Khung bị ăn mòn, gương bị ố đen. <strong>Khắc phục:</strong> dùng keo lưu hóa trung tính cho nhôm, kim loại, gương và đá. Xem bài <a href="#bv-keo-silicone-axit-hay-trung-tinh">Keo silicone axit và trung tính</a>.</p>`,
  },
  {
    slug: 'thi-cong-keo-bot-no-foam-dung-cach',
    category: 'thi-cong',
    title: 'Thi công keo bọt nở Foam đúng cách: tránh cong khung, phồng cửa',
    excerpt: 'Keo Foam nở thể tích nhiều lần sau khi bơm. Bơm quá tay là nguyên nhân hàng đầu khiến khung cửa bị cong, cánh cửa khó đóng.',
    image: 'https://picsum.photos/seed/ultrasil-bv-foam/1200/700',
    body: `
      <p>Keo bọt nở Foam dùng để chèn khe giữa khung cửa và tường, trám lỗ ống xuyên tường, cách âm và cách nhiệt. Thi công đúng giúp khe kín, chắc mà không làm biến dạng khung.</p>
      <h3>Các bước thi công</h3>
      <ol>
        <li><strong>Lắc kỹ bình</strong> khoảng 20–30 lần trước khi dùng.</li>
        <li><strong>Làm ẩm nhẹ bề mặt</strong> bằng bình xịt nước để keo nở đều và bám tốt.</li>
        <li><strong>Chèn cố định khung</strong> bằng nêm trước khi bơm, đặc biệt với cửa lớn.</li>
        <li><strong>Chỉ bơm 1/3 – 1/2 khe</strong>, keo sẽ tự nở lấp đầy phần còn lại.</li>
        <li>Chờ keo khô hoàn toàn rồi <strong>cắt phần thừa</strong> sát mặt tường.</li>
        <li><strong>Phủ bảo vệ</strong> bằng keo Silicone, vữa hoặc sơn.</li>
      </ol>
      <h3>Lưu ý quan trọng</h3>
      <ul>
        <li>Keo Foam để lộ ngoài nắng sẽ bị lão hóa, giòn và vàng — luôn che phủ bề mặt.</li>
        <li>Foam là vật liệu chèn khe, không thay thế lớp chống thấm — mặt ngoài cần trám Silicone.</li>
        <li>Dùng <a href="chi-tiet-san-pham.html?ma=sung-foam">súng bắn keo Foam</a> để kiểm soát lượng bọt chính xác hơn so với vòi đi kèm.</li>
      </ul>`,
  },
  {
    slug: 'quy-trinh-chit-mach-gach-ben-dep',
    category: 'thi-cong',
    title: 'Quy trình chít mạch gạch bền đẹp, hạn chế đen mạch',
    excerpt: 'Đường mạch đẹp quyết định thẩm mỹ cả mảng tường. Năm bước chuẩn giúp mạch đều màu, kín nước và dễ vệ sinh.',
    image: 'https://picsum.photos/seed/ultrasil-bv-chit-mach/1200/700',
    body: `
      <h3>Chuẩn bị</h3>
      <ul>
        <li>Keo chít mạch, súng bắn keo chít mạch, bộ dụng cụ miết – gạt mạch.</li>
        <li>Khăn ẩm sạch để lau mặt gạch.</li>
      </ul>
      <h3>Năm bước thi công</h3>
      <ol>
        <li><strong>Làm sạch khe gạch:</strong> cạo vữa thừa, hút bụi, đảm bảo độ sâu khe đồng đều.</li>
        <li><strong>Để khe khô hoàn toàn:</strong> độ ẩm trong khe là nguyên nhân chính gây bong và đen mạch.</li>
        <li><strong>Bơm keo:</strong> đưa súng đều tay dọc theo khe, keo lấp đầy và hơi đầy hơn mặt khe.</li>
        <li><strong>Miết mạch:</strong> dùng dụng cụ miết tạo đường mạch đều, phẳng.</li>
        <li><strong>Lau sạch mặt gạch ngay</strong> khi keo chưa khô.</li>
      </ol>
      <h3>Mẹo cho thợ</h3>
      <ul>
        <li>Thi công từng mảng nhỏ khoảng 1–2 m² để kịp miết và lau.</li>
        <li>Tránh để khu vực vừa chít tiếp xúc nước cho đến khi keo khô theo hướng dẫn trên bao bì.</li>
      </ul>
      <p>Xem trọn bộ <a href="ung-dung.html#chit-mach">giải pháp chít mạch gạch</a> và giá tại kho.</p>`,
  },
  {
    slug: 'keo-da-nang-bond-dan-go-da-guong',
    category: 'chon-keo',
    title: 'Keo đa năng BOND: dán gỗ, đá, tấm ốp sao cho chắc?',
    excerpt: 'Chọn đúng dòng BOND cho nội thất hay ngoại thất, bôi keo đúng cách và cố định tạm đủ thời gian — ba yếu tố quyết định mối dán bền.',
    image: 'https://picsum.photos/seed/ultrasil-bv-bond/1200/700',
    body: `
      <h3>Chọn đúng dòng keo</h3>
      <ul>
        <li><a href="chi-tiet-san-pham.html?ma=bond-a2">BOND A2 Nội thất cao cấp</a> và <a href="chi-tiet-san-pham.html?ma=bond-b2">BOND B2 Nội thất</a>: dán tấm ốp, nẹp chỉ, phào, gỗ trong nhà.</li>
        <li><a href="chi-tiet-san-pham.html?ma=bond-ngoai-that">BOND Ngoại thất</a> (trong suốt): hạng mục ngoài trời hoặc cần mối dán không lộ màu.</li>
      </ul>
      <h3>Kỹ thuật bôi keo</h3>
      <ul>
        <li>Bề mặt sạch, khô, phẳng; với bề mặt quá nhẵn có thể chà nhám nhẹ để tăng độ bám.</li>
        <li>Bôi keo dạng <strong>chấm</strong> hoặc <strong>đường dọc</strong> cách nhau 15–20 cm, không bôi kín toàn bộ mặt dán.</li>
        <li>Ép chặt vật cần dán, có thể kéo ra rồi ép lại để keo dàn đều.</li>
      </ul>
      <h3>Cố định tạm</h3>
      <p>Dùng băng keo, nẹp hoặc chống đỡ để giữ vật dán đúng vị trí cho đến khi keo đóng rắn. Vật nặng như đá cần chống đỡ lâu hơn.</p>
      <h3>Với gương</h3>
      <p>Lớp tráng bạc phía sau gương rất dễ bị ảnh hưởng bởi hóa chất. Hãy hỏi kỹ thuật UltraSil để chọn loại keo phù hợp trước khi dán gương.</p>`,
  },
  {
    slug: 'chon-mau-keo-silicone-phu-hop',
    category: 'meo-tho',
    title: 'Chọn màu keo silicone phù hợp khung cửa và nội thất',
    excerpt: 'Đường keo đúng màu gần như “biến mất” vào công trình. Gợi ý chọn màu theo từng loại khung và vật liệu.',
    image: 'https://picsum.photos/seed/ultrasil-bv-mau-keo/1200/700',
    body: `
      <p>Màu keo đồng bộ giúp công trình trông gọn và cao cấp hơn. Dòng <a href="chi-tiet-san-pham.html?ma=a500">Silicone A500</a> có đủ 6 màu để thợ chọn theo vật liệu.</p>
      <table>
        <thead><tr><th>Màu keo</th><th>Nên dùng cho</th></tr></thead>
        <tbody>
          <tr><td>Trắng</td><td>Khung nhôm trắng, tường sơn trắng, thiết bị vệ sinh</td></tr>
          <tr><td>Đen</td><td>Khung nhôm đen, mặt dựng kính tối màu</td></tr>
          <tr><td>Xám</td><td>Khung nhôm ghi, bê tông, đá xám</td></tr>
          <tr><td>Nâu</td><td>Cửa gỗ, khung nhôm màu nâu cà phê</td></tr>
          <tr><td>Vân gỗ</td><td>Nhôm giả gỗ, nẹp và tấm ốp vân gỗ</td></tr>
          <tr><td>Trong suốt</td><td>Kính với kính, vách tắm, bề mặt nhiều màu</td></tr>
        </tbody>
      </table>
      <h3>Mẹo nhỏ</h3>
      <ul>
        <li>Khi phân vân giữa hai màu, chọn màu <strong>gần với màu khung</strong> hơn là màu tường.</li>
        <li>Keo trong suốt có thể hơi đục sau khi khô — với vị trí cần thẩm mỹ cao, nên thử trước một đoạn nhỏ.</li>
      </ul>
      <p><a href="chi-tiet-san-pham.html?ma=a500-trong-suot&mau=trong-suot">Xem A500 Trong suốt</a> · <a href="chi-tiet-san-pham.html?ma=a500&mau=van-go">Xem A500 Vân gỗ</a></p>`,
  },
];

(function () {
  const money = (n) => n.toLocaleString('vi-VN') + 'đ';
  const readTime = (html) => Math.max(2, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));

  /* ---------- 1. Sản phẩm khuyên dùng ---------- */
  document.querySelectorAll('[data-recommend]').forEach((box) => {
    const items = box.dataset.recommend.split(',').map((id) => PRODUCTS.find((p) => p.id === id.trim())).filter(Boolean);
    box.innerHTML = items.map((p) => {
      const color = p.colors.length === 1 ? (p.name.toLowerCase().includes(p.colors[0].toLowerCase()) ? '' : ' ' + p.colors[0]) : (p.colors.length > 1 ? ' (nhiều màu)' : '');
      const name = (p.brands.length ? 'UltraSil ' : '') + p.name + color;
      return `
      <a href="chi-tiet-san-pham.html?ma=${p.id}" class="group flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 transition hover:ring-brand-red/50 hover:shadow-card">
        <span class="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-surface"><img src="${p.image}" alt="" loading="lazy" class="h-14 w-14 object-contain"></span>
        <span class="min-w-0 flex-1">
          <span class="block text-sm font-bold leading-snug text-navy group-hover:text-brand-red">${name}</span>
          <span class="mt-0.5 block text-sm"><strong class="text-brand-red">${money(p.price)}</strong><span class="text-xs text-slate-400">/${p.unit}</span>${p.cartonPrice ? `<span class="text-xs text-slate-500"> · ${money(p.cartonPrice)}/thùng</span>` : ''}</span>
        </span>
        ${icon('chevronRight', 'h-4 w-4 shrink-0 text-slate-400 group-hover:text-brand-red')}
      </a>`;
    }).join('');
  });

  /* ---------- Thanh chuyển nhanh: tô sáng mục đang xem ---------- */
  const jumps = [...document.querySelectorAll('[data-jump]')];
  const targets = jumps.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        jumps.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
        const act = jumps.find((a) => a.classList.contains('is-active'));
        if (act && act.parentElement.scrollWidth > act.parentElement.clientWidth) act.scrollIntoView({ block: 'nearest', inline: 'center' });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((t) => io.observe(t));
  }

  /* ---------- 2. Bài viết ---------- */
  let filter = 'all';
  const coverClass = 'absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105';

  function renderFilter() {
    const opts = [['all', 'Tất cả bài viết'], ...Object.entries(ARTICLE_CATEGORIES)];
    document.getElementById('articleFilter').innerHTML = opts.map(([k, label]) => {
      const n = k === 'all' ? ARTICLES.length : ARTICLES.filter((a) => a.category === k).length;
      const on = filter === k;
      return `<button type="button" data-article-filter="${k}" aria-pressed="${on}" class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${on ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy hover:border-navy'}">${label}<span class="rounded-full px-1.5 text-[11px] ${on ? 'bg-white/20' : 'bg-surface text-slate-500'}">${n}</span></button>`;
    }).join('');
  }

  function renderArticles() {
    const list = ARTICLES.filter((a) => filter === 'all' || a.category === filter);
    const featured = filter === 'all' ? list.find((a) => a.featured) : null;
    const rest = list.filter((a) => a !== featured);

    document.getElementById('featuredArticle').innerHTML = featured ? `
      <a href="#bv-${featured.slug}" data-open-article="${featured.slug}" class="group grid overflow-hidden rounded-3xl bg-navy text-white lg:grid-cols-2">
        <div class="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[340px]">
          <img src="${featured.image}" alt="" loading="lazy" class="${coverClass}">
          <span class="absolute left-5 top-5 rounded-full bg-brand-red px-3 py-1 text-xs font-bold uppercase tracking-wide">Nổi bật</span>
        </div>
        <div class="flex flex-col justify-center p-7 sm:p-10">
          <p class="text-xs font-bold uppercase tracking-wider text-brand-orange">${ARTICLE_CATEGORIES[featured.category]} · ${readTime(featured.body)} phút đọc</p>
          <h3 class="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl">${featured.title}</h3>
          <p class="mt-3 leading-relaxed text-white/75">${featured.excerpt}</p>
          <span class="mt-6 inline-flex items-center gap-2 font-semibold text-brand-orange">Đọc bài viết ${icon('arrow', 'h-4 w-4 transition-transform group-hover:translate-x-1')}</span>
        </div>
      </a>` : '';

    document.getElementById('articleGrid').innerHTML = rest.map((a) => `
      <a href="#bv-${a.slug}" data-open-article="${a.slug}" class="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 transition hover:-translate-y-1 hover:shadow-card">
        <div class="relative aspect-[16/10] overflow-hidden bg-surface">
          <img src="${a.image}" alt="" loading="lazy" class="${coverClass}">
          <span class="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy">${ARTICLE_CATEGORIES[a.category]}</span>
        </div>
        <div class="flex flex-1 flex-col p-6">
          <h3 class="text-lg font-bold leading-snug text-navy group-hover:text-brand-red">${a.title}</h3>
          <p class="mt-2 flex-1 text-sm leading-relaxed">${a.excerpt}</p>
          <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
            <span class="flex items-center gap-1.5 text-slate-500">${icon('clock', 'h-4 w-4')}${readTime(a.body)} phút đọc</span>
            <span class="inline-flex items-center gap-1 font-semibold text-brand-red">Đọc tiếp ${icon('arrow', 'h-4 w-4 transition-transform group-hover:translate-x-1')}</span>
          </div>
        </div>
      </a>`).join('');
  }

  /* ---------- Cửa sổ đọc bài ---------- */
  const dialog = document.getElementById('articleDialog');
  let lastFocus = null;

  function openArticle(slug, push = true) {
    const a = ARTICLES.find((x) => x.slug === slug);
    if (!a || !dialog) return;
    lastFocus = document.activeElement;
    document.getElementById('articleCategory').textContent = ARTICLE_CATEGORIES[a.category];
    document.getElementById('articleTitle').textContent = a.title;
    document.getElementById('articleMeta').textContent = `${readTime(a.body)} phút đọc · Góc kỹ thuật UltraSil`;
    document.getElementById('articleBody').innerHTML = `<p class="lead">${a.excerpt}</p>` + a.body;
    document.getElementById('articleScroll').scrollTop = 0;
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    }
    if (push) history.replaceState(null, '', '#bv-' + slug);
  }
  function closeArticle() {
    if (!dialog.open) return;
    dialog.close();
  }
  if (dialog) {
    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (location.hash.startsWith('#bv-')) history.replaceState(null, '', location.pathname + location.search + '#bai-viet');
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    });
    // Bấm ra ngoài khung bài viết để đóng
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeArticle(); });
  }

  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-article-filter]');
    if (f) { filter = f.dataset.articleFilter; renderFilter(); renderArticles(); return; }
    const o = e.target.closest('[data-open-article]');
    if (o) { e.preventDefault(); openArticle(o.dataset.openArticle); return; }
    if (e.target.closest('[data-close-article]')) { closeArticle(); return; }
    // Liên kết giữa các bài viết trong cửa sổ đọc
    const inner = e.target.closest('#articleBody a[href^="#bv-"]');
    if (inner) { e.preventDefault(); openArticle(inner.getAttribute('href').slice(4)); }
  });

  function fromHash() {
    const h = location.hash;
    if (h.startsWith('#bv-')) openArticle(h.slice(4), false);
  }
  window.addEventListener('hashchange', fromHash);

  renderFilter();
  renderArticles();
  fromHash();
})();
