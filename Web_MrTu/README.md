# Website UltraSil — HTML/CSS/JS thuần + Tailwind CSS

Website doanh nghiệp 6 trang cho **Công ty CP Sản xuất và Thương mại UltraSil** (thương hiệu UltraSil & KLC).
Không cần máy chủ, không cần cài đặt — chạy được ngay trên **GitHub Pages**.

## Cấu trúc thư mục
```
├── index.html               Trang chủ
├── gioi-thieu.html          Giới thiệu
├── san-pham.html            Sản phẩm & Bảng giá (bộ lọc + bảng giá UltraSil/KLC)
├── chi-tiet-san-pham.html   Chi tiết sản phẩm (dùng chung cho 14 mã: ?ma=a500)
├── ung-dung.html            Ứng dụng & Tin tức (4 giải pháp + 7 bài viết)
├── lien-he.html             Liên hệ & Đăng ký đại lý (biểu mẫu + bản đồ)
├── 404.html                 Trang báo lỗi khi gõ sai đường dẫn
├── .nojekyll                Báo GitHub Pages phục vụ nguyên trạng các file
└── assets/
    ├── css/style.css            CSS bổ sung
    ├── js/tailwind-config.js    Màu thương hiệu, phông chữ
    ├── js/components.js     ★  Header, Footer, nút Zalo/Gọi + THÔNG TIN LIÊN HỆ (khối SITE)
    ├── js/products.js       ★  DỮ LIỆU 14 SẢN PHẨM & BẢNG GIÁ + thông số A500
    ├── js/san-pham.js           Bộ lọc, bảng giá
    ├── js/chi-tiet.js           Trang chi tiết sản phẩm
    ├── js/ung-dung.js       ★  Nội dung 7 bài viết (mảng ARTICLES)
    ├── js/lien-he.js            Biểu mẫu đăng ký
    ├── js/main.js               Menu điện thoại, hiệu ứng cuộn
    └── img/                     Ảnh minh họa SVG (thay bằng ảnh thật)
```

## Sửa nội dung thường gặp
| Muốn sửa | Mở file | Tìm |
|---|---|---|
| Số điện thoại, Zalo, email, giờ làm việc, mạng xã hội | `assets/js/components.js` | khối `SITE` ở đầu file |
| Giá, quy cách, mô tả sản phẩm | `assets/js/products.js` | mảng `PRODUCTS` |
| Thông số kỹ thuật, hướng dẫn thi công A500 | `assets/js/products.js` | `PRODUCT_DETAILS` |
| Bài viết | `assets/js/ung-dung.js` | mảng `ARTICLES` |
| Ảnh | các file `.html` / `products.js` | chú thích `THAY ẢNH THẬT` |

## ⚠ Việc cần làm trước khi công bố website
1. **Số điện thoại / Zalo thật** — hiện là số giả `0900 000 000` (`SITE.phone`, `phoneDisplay`, `zalo`).
2. **Thông số kỹ thuật A500** — các giá trị dung tích, thời gian khô, nhiệt độ, hạn dùng là *thông số tham khảo phổ biến*, cần thay bằng số liệu trong Phiếu dữ liệu kỹ thuật của nhà sản xuất.
3. **Nội dung trang Giới thiệu** — câu chuyện, mốc phát triển, tầm nhìn, sứ mệnh, định vị UltraSil/KLC là nội dung tạm.
4. **Quyền lợi đại lý, giờ làm việc, link mạng xã hội** (mạng xã hội để trống thì biểu tượng tự ẩn).
5. **Logo thật** — sửa hàm `logo()` trong `components.js`; **ảnh thật** thay cho ảnh picsum.photos.

→ Tìm nhanh tất cả bằng cách tìm chữ `TODO` và `THAY ẢNH THẬT` trong thư mục.

---

## Đăng website lên GitHub Pages
1. Đăng nhập <https://github.com>, bấm **New repository**. Đặt tên (ví dụ `ultrasil`), chọn **Public**, bấm **Create repository**.
2. Trong trang repository vừa tạo, bấm **uploading an existing file** (hoặc **Add file → Upload files**).
3. Giải nén file `.zip`, **kéo thả toàn bộ nội dung bên trong thư mục** (các file `.html`, thư mục `assets`, file `.nojekyll`) vào trang tải lên — *không kéo thả cả thư mục cha*, để `index.html` nằm ngay ở gốc repository.
   - File `.nojekyll` bị ẩn trên một số máy: trên Windows bật *View → Hidden items*, trên Mac nhấn `Cmd + Shift + .`. Nếu không thấy, có thể bỏ qua — website vẫn chạy.
4. Bấm **Commit changes**.
5. Vào **Settings → Pages**. Ở mục *Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, thư mục **/ (root)** → **Save**.
6. Đợi 1–2 phút, tải lại trang Settings → Pages để thấy đường dẫn dạng `https://<tên-tài-khoản>.github.io/ultrasil/`.

**Gắn tên miền riêng (ví dụ ultrasil.vn):** Settings → Pages → *Custom domain* nhập tên miền, sau đó tại nhà cung cấp tên miền tạo bản ghi `CNAME` trỏ `www` về `<tên-tài-khoản>.github.io` (hoặc 4 bản ghi `A` cho tên miền gốc theo hướng dẫn của GitHub). Bật **Enforce HTTPS** khi tùy chọn này xuất hiện.

**Cập nhật sau này:** vào repository → mở file cần sửa → biểu tượng bút chì → sửa → **Commit changes**. Website tự cập nhật sau 1–2 phút.

---

## Nhận đăng ký đại lý vào Google Sheet (tùy chọn)
Mặc định, khi khách bấm **Gửi đăng ký**, website sao chép sẵn nội dung và mở Zalo để khách gửi cho bạn (kèm nút gửi qua email). Nếu muốn **dữ liệu tự chảy về Google Sheet**:

1. Tạo một Google Sheet mới, đặt tên trang tính là `DangKy`. Dòng 1 điền tiêu đề cột:
   `Thời gian | Họ tên | Số điện thoại | Tỉnh/Thành | Loại khách | Sản phẩm quan tâm | Ghi chú | Trang gửi`
2. Trong Sheet: **Tiện ích mở rộng → Apps Script**, xóa mã có sẵn, dán đoạn sau:
   ```javascript
   function doPost(e) {
     var p = e.parameter;
     var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('DangKy');
     sheet.appendRow([new Date(), p.hoTen, "'" + p.soDienThoai, p.tinhThanh, p.loaiKhach, p.sanPham, p.ghiChu, p.trang]);
     return ContentService.createTextOutput('OK');
   }
   ```
3. Bấm **Triển khai → Tùy chọn triển khai mới** → loại **Ứng dụng web** → *Thực thi dưới dạng*: **Tôi** → *Người có quyền truy cập*: **Bất kỳ ai** → **Triển khai**, cấp quyền khi được hỏi.
4. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/.../exec`) và dán vào `formEndpoint` trong khối `SITE` của `assets/js/components.js`:
   ```javascript
   formEndpoint: 'https://script.google.com/macros/s/XXXXXXXX/exec',
   ```
5. Đẩy file `components.js` mới lên GitHub. Từ đó mỗi đăng ký sẽ thành một dòng mới trong Sheet.

---

## Đường dẫn hữu ích để gửi khách
| Mục đích | Đường dẫn |
|---|---|
| Bảng giá KLC | `san-pham.html?th=klc#bang-gia` |
| Nhóm hàng Foam | `san-pham.html#keo-bot-no-foam` |
| A500 trong suốt, nhãn KLC | `chi-tiet-san-pham.html?ma=a500-trong-suot&mau=trong-suot&th=klc` |
| Biểu mẫu đăng ký nhà thầu, quan tâm A500 | `lien-he.html?loai=nha-thau&sp=a500` |
| Một bài viết cụ thể | `ung-dung.html#bv-cach-tinh-so-chai-keo-silicone` |

## Ghi chú kỹ thuật
- Website dùng Tailwind CSS qua CDN để dễ chỉnh sửa. Khi muốn trang tải nhanh hơn, có thể biên dịch Tailwind thành 1 file CSS:
  `npx tailwindcss@3 -o assets/css/tailwind.min.css --minify` rồi thay 2 dòng `cdn.tailwindcss.com` + `tailwind-config.js` trong mỗi trang bằng `<link rel="stylesheet" href="assets/css/tailwind.min.css">`.
- Tên file đều viết thường, không dấu — đúng yêu cầu của GitHub Pages (phân biệt chữ hoa/thường).
