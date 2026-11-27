/* =============================================================
   UltraSil — DỮ LIỆU SẢN PHẨM & BẢNG GIÁ (nguồn dữ liệu duy nhất)
   -------------------------------------------------------------
   ★ Sửa giá / quy cách / mô tả TẠI ĐÂY → lưới sản phẩm và bảng giá
     trên trang san-pham.html tự cập nhật theo.
   • brands: ['ultrasil', 'klc'] = mã có ở cả 2 nhãn hiệu
             []                  = hàng phân phối chung (không gắn nhãn hiệu)
   • price       : giá bán lẻ (đồng / chai, chiếc, bộ)
   • cartonPrice : giá theo thùng (để null nếu bán lẻ theo chiếc/bộ)
   • desc        : mô tả ngắn — TODO: bổ sung đặc tính kỹ thuật thật
   ============================================================= */

const BRANDS = {
  ultrasil: { name: 'UltraSil', tagline: 'Thương hiệu chủ lực' },
  klc: { name: 'KLC', tagline: 'Chất lượng là sinh mệnh' },
};

const GROUPS = [
  { id: 'silicone', anchor: 'keo-silicone', name: 'Keo Silicone', short: 'Keo Silicone' },
  { id: 'bond', anchor: 'keo-da-nang-bond', name: 'Keo đa năng BOND', short: 'Keo BOND' },
  { id: 'foam', anchor: 'keo-bot-no-foam', name: 'Keo bọt nở Foam', short: 'Keo Foam' },
  { id: 'chit-mach', anchor: 'keo-chit-mach', name: 'Keo chít mạch', short: 'Keo chít mạch' },
  { id: 'dung-cu', anchor: 'dung-cu-thi-cong', name: 'Dụng cụ thi công', short: 'Dụng cụ thi công' },
];

// Màu hiển thị cho chấm màu sắc
const COLOR_SWATCH = {
  'Trắng': '#FFFFFF',
  'Đen': '#111827',
  'Xám': '#9CA3AF',
  'Nâu': '#7C4A2D',
  'Vân gỗ': 'linear-gradient(135deg,#8B5A2B 0%,#C9925A 40%,#8B5A2B 70%,#C9925A 100%)',
  'Trong suốt': 'linear-gradient(135deg,#FFFFFF 0%,#FFFFFF 45%,#DCEBFA 55%,#FFFFFF 100%)',
  'Vàng be': '#E8D3A2',
  'Xanh': '#1D6FD1',
  'Vàng': '#F2B705',
};

const PRODUCTS = [
  // ---------- KEO SILICONE ----------
  { id: 'a500', group: 'silicone', brands: ['ultrasil', 'klc'], name: 'A500',
    colors: ['Trắng', 'Đen', 'Xám', 'Nâu', 'Vân gỗ'],
    unit: 'chai', pack: '24 chai/thùng', price: 26000, cartonPrice: 624000,
    image: 'assets/img/products/a500.svg',
    desc: 'Keo Silicone nhiều màu, dễ phối với khung nhôm, gỗ và đồ nội thất.' },
  { id: 'a500-trong-suot', group: 'silicone', brands: ['ultrasil', 'klc'], name: 'A500',
    colors: ['Trong suốt'],
    unit: 'chai', pack: '24 chai/thùng', price: 30000, cartonPrice: 720000,
    image: 'assets/img/products/a500-trong-suot.svg',
    desc: 'Phiên bản trong suốt của dòng A500, giữ thẩm mỹ cho vách kính và cửa.' },
  { id: 'a300', group: 'silicone', brands: ['ultrasil', 'klc'], name: 'A300',
    colors: ['Trong suốt'],
    unit: 'chai', pack: '24 chai/thùng', price: 30000, cartonPrice: 720000,
    image: 'assets/img/products/a300.svg',
    desc: 'Keo Silicone trong suốt cho các hạng mục kính, cửa và hoàn thiện.' },
  { id: 'a100', group: 'silicone', brands: ['ultrasil', 'klc'], name: 'A100',
    colors: ['Trắng'],
    unit: 'chai', pack: '24 chai/thùng', price: 15500, cartonPrice: 372000,
    image: 'assets/img/products/a100.svg',
    desc: 'Keo Silicone màu trắng, giá tiết kiệm cho thi công dân dụng hằng ngày.' },

  // ---------- KEO ĐA NĂNG BOND ----------
  { id: 'bond-ngoai-that', group: 'bond', brands: ['ultrasil', 'klc'], name: 'BOND Ngoại thất',
    colors: ['Trong suốt'],
    unit: 'chai', pack: '24 chai/thùng', price: 26000, cartonPrice: 624000,
    image: 'assets/img/products/bond-ngoai-that.svg',
    desc: 'Keo dán đa năng cho hạng mục ngoại thất, màu trong suốt.' },
  { id: 'bond-a2', group: 'bond', brands: ['ultrasil', 'klc'], name: 'BOND A2 Nội thất cao cấp',
    colors: ['Vàng be'],
    unit: 'chai', pack: '24 chai/thùng', price: 16000, cartonPrice: 384000,
    image: 'assets/img/products/bond-a2.svg',
    desc: 'Keo dán đa năng nội thất dòng cao cấp, màu vàng be.' },
  { id: 'bond-b2', group: 'bond', brands: ['ultrasil', 'klc'], name: 'BOND B2 Nội thất',
    colors: ['Vàng be'],
    unit: 'chai', pack: '24 chai/thùng', price: 15000, cartonPrice: 360000,
    image: 'assets/img/products/bond-b2.svg',
    desc: 'Keo dán đa năng nội thất, màu vàng be, giá kinh tế.' },

  // ---------- KEO BỌT NỞ FOAM ----------
  { id: 'foam-xanh', group: 'foam', brands: [], name: 'Foam xanh',
    colors: ['Xanh'],
    unit: 'chai', pack: '15 chai/thùng', price: 42000, cartonPrice: 630000,
    image: 'assets/img/products/foam-xanh.svg',
    desc: 'Keo bọt nở trám khe hở, chèn khung cửa, cố định ống kỹ thuật.' },
  { id: 'foam-vang', group: 'foam', brands: [], name: 'Foam vàng',
    colors: ['Vàng'],
    unit: 'chai', pack: '15 chai/thùng', price: 60000, cartonPrice: 900000,
    image: 'assets/img/products/foam-vang.svg',
    desc: 'Keo bọt nở bình vàng cho trám khe, chèn khung cửa và lỗ xuyên tường.' },

  // ---------- KEO CHÍT MẠCH ----------
  { id: 'keo-chit-mach', group: 'chit-mach', brands: [], name: 'Keo chít mạch',
    colors: [],
    unit: 'chai', pack: '30 chai/thùng', price: 58000, cartonPrice: 1740000,
    image: 'assets/img/products/keo-chit-mach.svg',
    desc: 'Chít mạch gạch ốp lát, xử lý khe nhà vệ sinh, ban công, bếp.' },

  // ---------- DỤNG CỤ THI CÔNG ----------
  { id: 'sung-chit-mach', group: 'dung-cu', brands: [], name: 'Súng bắn keo chít mạch',
    colors: [],
    unit: 'chiếc', pack: 'Chiếc', price: 50000, cartonPrice: null,
    image: 'assets/img/products/sung-chit-mach.svg',
    desc: 'Súng chuyên dụng cho chai keo chít mạch, thao tác nhẹ tay.' },
  { id: 'bo-dung-cu-chit-mach', group: 'dung-cu', brands: [], name: 'Bộ dụng cụ chít mạch',
    colors: [],
    unit: 'bộ', pack: 'Bộ', price: 55000, cartonPrice: null,
    image: 'assets/img/products/bo-dung-cu-chit-mach.svg',
    desc: 'Bộ dụng cụ hỗ trợ miết, gạt mạch gọn, đều và đẹp.' },
  { id: 'sung-foam', group: 'dung-cu', brands: [], name: 'Súng bắn keo Foam',
    colors: [],
    unit: 'chiếc', pack: 'Chiếc', price: 80000, cartonPrice: null,
    image: 'assets/img/products/sung-foam.svg',
    desc: 'Súng chuyên dụng cho bình keo bọt nở, kiểm soát lượng bọt chính xác.' },
  { id: 'sung-silicone', group: 'dung-cu', brands: [], name: 'Súng bắn keo silicone',
    colors: [],
    unit: 'chiếc', pack: 'Chiếc', price: 45000, cartonPrice: null,
    image: 'assets/img/products/sung-silicone.svg',
    desc: 'Súng bắn keo dùng cho chai keo Silicone và keo BOND.' },
];

/* =============================================================
   DỮ LIỆU TRANG CHI TIẾT SẢN PHẨM (chi-tiet-san-pham.html)
   -------------------------------------------------------------
   • Khóa là mã sản phẩm đầu tiên của dòng (ví dụ 'a500' dùng chung
     cho A500 màu và A500 Trong suốt).
   • Mã chưa có mục ở đây sẽ tự hiển thị nội dung chung theo nhóm hàng.
   ⚠ TODO QUAN TRỌNG: các giá trị trong "specs" (trừ cơ chế lưu hóa,
     màu sắc, quy cách) là THÔNG SỐ THAM KHẢO PHỔ BIẾN của keo Silicone
     trung tính, CẦN THAY bằng số liệu trong Phiếu dữ liệu kỹ thuật
     của nhà sản xuất trước khi đưa website lên mạng.
   ============================================================= */
const PRODUCT_DETAILS = {
  a500: {
    summary: 'Keo Silicone một thành phần, lưu hóa trung tính, bám dính tốt trên kính, nhôm và nhiều vật liệu xây dựng. Đa dạng màu sắc, phù hợp thi công nhôm kính, cửa và hoàn thiện nội ngoại thất.',
    // Ảnh theo màu — THAY ẢNH THẬT: ảnh chai A500 từng màu
    colorImages: {
      'Trắng': 'assets/img/products/a500-mau-trang.svg',
      'Đen': 'assets/img/products/a500-mau-den.svg',
      'Xám': 'assets/img/products/a500-mau-xam.svg',
      'Nâu': 'assets/img/products/a500-mau-nau.svg',
      'Vân gỗ': 'assets/img/products/a500-mau-van-go.svg',
      'Trong suốt': 'assets/img/products/a500-mau-trong-suot.svg',
    },
    // Ảnh phụ — THAY ẢNH THẬT
    gallery: [
      { src: 'assets/img/products/thung-a500.svg', alt: 'Thùng 24 chai keo Silicone A500' },
      { src: 'assets/img/san-pham-silicone.svg', alt: 'Dòng keo Silicone A500, A300, A100' },
      { src: 'https://picsum.photos/seed/ultrasil-a500-thi-cong/900/900', alt: 'Thi công keo A500 cho khung nhôm kính (ảnh minh họa)', cover: true },
    ],
    features: [
      { icon: 'shield', title: 'Lưu hóa trung tính', text: 'Không gây ăn mòn khung nhôm, kính, kim loại; ít mùi khi thi công.' },
      { icon: 'layers', title: 'Bám dính đa vật liệu', text: 'Bám tốt trên kính, nhôm, gạch men, bê tông, gỗ đã xử lý bề mặt.' },
      { icon: 'award', title: 'Chịu thời tiết', text: 'Chống chịu nắng, mưa và tia cực tím, hạn chế nứt và ố vàng.' },
      { icon: 'check', title: 'Đàn hồi bền lâu', text: 'Giữ độ đàn hồi sau lưu hóa, phù hợp khe có giãn nở nhẹ.' },
      { icon: 'tag', title: 'Đủ màu hoàn thiện', text: 'Trắng, đen, xám, nâu, vân gỗ và trong suốt — dễ phối màu khung.' },
      { icon: 'wrench', title: 'Dễ thi công', text: 'Bơm êm bằng súng tiêu chuẩn, dễ miết phẳng, đường keo gọn.' },
    ],
    applications: [
      'Dán và trám khe kính với khung nhôm, khung sắt',
      'Trám khe tiếp giáp giữa khung cửa và tường',
      'Hoàn thiện vách kính, cửa kính, cabin tắm',
      'Trám khe ống kỹ thuật, máng, mái tôn',
      'Hoàn thiện nội thất: tủ bếp, mặt đá, tấm ốp',
      'Trám các mối nối cần chống thấm nước mưa',
    ],
    notFor: [
      'Kính kết cấu chịu lực (cần keo kết cấu chuyên dụng)',
      'Vị trí ngâm nước liên tục, bể chứa',
      'Bề mặt tiếp xúc trực tiếp thực phẩm',
      'Bề mặt dính dầu mỡ, bụi bẩn, ẩm ướt',
    ],
    // ⚠ TODO: thay bằng số liệu trong Phiếu dữ liệu kỹ thuật thật
    specs: [
      ['Gốc keo', 'Silicone một thành phần'],
      ['Cơ chế lưu hóa', 'Trung tính'],
      ['Dung tích', '300 ml / chai'],
      ['Thời gian khô bề mặt', '10 – 30 phút'],
      ['Tốc độ lưu hóa', '2 – 3 mm / 24 giờ'],
      ['Nhiệt độ thi công', '+5°C đến +40°C'],
      ['Nhiệt độ làm việc sau lưu hóa', '-40°C đến +120°C'],
      ['Hạn sử dụng', '12 tháng kể từ ngày sản xuất'],
      ['Điều kiện bảo quản', 'Nơi khô ráo, thoáng mát, dưới 27°C'],
    ],
    specNote: 'Thông số đo ở điều kiện tiêu chuẩn 23°C, độ ẩm 50%. Thời gian khô và lưu hóa thay đổi theo nhiệt độ, độ ẩm và độ dày đường keo.',
    steps: [
      { title: 'Làm sạch bề mặt', text: 'Bề mặt thi công phải khô, sạch bụi, dầu mỡ và keo cũ. Lau kính, nhôm bằng cồn hoặc dung môi phù hợp.' },
      { title: 'Dán băng keo giấy', text: 'Dán băng keo giấy hai bên mép khe để đường keo thẳng, gọn và không lem ra bề mặt.' },
      { title: 'Cắt vòi & lắp súng', text: 'Cắt đầu chai, vặn vòi phun và cắt vát vòi theo độ rộng khe. Lắp chai vào súng bắn keo.' },
      { title: 'Bơm keo', text: 'Bơm keo đều tay, liên tục, giữ vòi nghiêng khoảng 45° để keo lấp đầy khe, không tạo bọt khí.' },
      { title: 'Miết phẳng', text: 'Dùng dao gạt hoặc dụng cụ miết để làm phẳng bề mặt keo trước khi keo khô mặt.' },
      { title: 'Gỡ băng keo & chờ khô', text: 'Gỡ băng keo giấy ngay sau khi miết. Tránh tác động lên đường keo cho đến khi lưu hóa hoàn toàn.' },
    ],
    storage: [
      'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp',
      'Đậy kín vòi chai sau khi sử dụng dở',
      'Không xếp chồng thùng quá cao, tránh va đập',
      'Dùng hết trong hạn sử dụng in trên bao bì',
    ],
    safety: [
      'Thi công nơi thông thoáng',
      'Tránh để keo dính vào mắt; nếu dính, rửa ngay bằng nước sạch',
      'Để xa tầm tay trẻ em',
    ],
    related: ['a300', 'a100', 'bond-ngoai-that', 'sung-silicone'],
  },
};
