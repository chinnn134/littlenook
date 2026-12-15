# Little Nook Hội An — Website Đặt Món & Gửi Đơn WhatsApp

Website tĩnh (Static HTML/CSS/JS) dành cho **Little Nook Hội An (Brunch & Coffee)**, cho phép khách xem thực đơn, chọn món và gửi đơn trực tiếp về WhatsApp của quán.

## Cấu trúc thư mục
- `index.html`: Trang chủ, thực đơn, giỏ hàng & form đặt món.
- `styles.css`: Giao diện lấy cảm hứng từ không gian sân vườn ấm áp tại Hội An (kem sữa, gỗ ấm, xanh lá sân vườn, nâu cà phê).
- `data/menu.js`: **File cấu hình chính** — chứa số WhatsApp, địa chỉ, giờ mở cửa, danh mục và danh sách món ăn/giá tiền/hình ảnh.
- `app.js`: Logic lọc món, tìm kiếm, giỏ hàng, chuyển ngữ VI/EN và tạo tin nhắn WhatsApp (`wa.me`).
- `images/`: Thư mục chứa hình ảnh quán và món ăn.

## Cách cập nhật Menu, Giá tiền & Hình ảnh
1. Chép hình ảnh món ăn mới vào thư mục `images/` (ví dụ `images/pho-bo.jpg`).
2. Mở file `data/menu.js`, chỉnh sửa hoặc thêm món trong mảng `window.LITTLENOOK_MENU` (tên, mô tả, `price`, `image`).
3. Kiểm tra lại số WhatsApp nhận đơn ở dòng `whatsappNumber` (định dạng `84...`, bỏ dấu `+` và số `0` đầu).

## Đẩy lên Hosting miễn phí
Vì là website tĩnh thuần túy (không cần build), bạn có thể đẩy lên bất kỳ hosting miễn phí nào:
- **Netlify Drop**: Kéo thả toàn bộ thư mục dự án vào https://app.netlify.com/drop (có link ngay trong 10 giây).
- **Cloudflare Pages / Vercel / GitHub Pages**: Kết nối repo hoặc chạy `npx vercel --prod`.
