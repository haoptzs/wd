# Rèm thêu trắng — wedding invitation clone

Bản dựng local dựa trên website mẫu và screen recording được cung cấp.

## Chạy local

Từ thư mục project:

```bash
python3 -m http.server 4173
```

Chạy lệnh từ thư mục này. Mở `http://localhost:4173/kd/` cho lễ nhà trai hoặc `http://localhost:4173/dh/` cho lễ nhà gái. Có thể thêm `?open=1` để bỏ qua màn hình mở thiệp.

Trang tạo link khách mời: `http://localhost:4173/new/`. Trên domain thật dùng `https://duyhanwedding.com/new/`; tên khách được thêm vào query `name` và hiển thị ở bìa thiệp.

## Nội dung

- Màn mở thiệp và nhạc nền
- Hero satin đen, ren trắng và ảnh cưới
- Thông tin hai gia đình và ngày cưới
- Album carousel 3D
- Đếm ngược, lịch và bản đồ
- Dress code, timeline, sổ lưu bút
- Hộp quà mừng dạng modal
- Hai route riêng `/kd/` và `/dh/`, mỗi route có thông tin lễ, lịch, bản đồ và vị trí album riêng

Album nhà trai nằm trong `kd/images/`, album nhà gái trong `dh/images/`. Mỗi thư mục dùng `cover.webp` và `1.webp` đến `8.webp`; nếu chưa tải được ảnh route, trang tự dùng ảnh chung làm dự phòng.

Toàn bộ ảnh, họa tiết và âm thanh cần thiết nằm trong `assets/` để trang có thể chạy độc lập.
