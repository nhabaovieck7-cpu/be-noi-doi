# Bé Nói Đôi — bản đầu (MVP)

Ứng dụng PWA dạy nói song ngữ **tiếng Nhật và tiếng Việt** cho bé 2 tuổi. Dùng trong gia đình, chạy trên điện thoại và máy tính (trình duyệt).

- Trang chạy: https://nhabaovieck7-cpu.github.io/be-noi-doi/
- Mã nguồn: https://github.com/nhabaovieck7-cpu/be-noi-doi

## Mở trên máy tính

Trong thư mục này, chạy một máy chủ tĩnh rồi mở trình duyệt:

```bash
python3 -m http.server 8760
```

Vào [http://127.0.0.1:8760/](http://127.0.0.1:8760/). Không mở bằng `file://` — thu âm và Service Worker sẽ không chạy đúng.

- Chế độ bé: chọn chủ đề, chạm tranh, nghe tiếng Việt (to hơn, nghe trước) rồi tiếng Nhật.
- Cửa bố mẹ: mã ban đầu **1234** (đổi được trong trang bố mẹ).
- Tên bé mặc định: **Bé An** (đổi được).
- Giới hạn 10 phút/ngày (JST), hết giờ hiện gợi ý nói ngoài đời. Bố mẹ có thể cho thêm 5 phút.

## Giọng

Thứ tự phát: **giọng bố mẹ** (nếu đã ghi) → **file neural đã đóng gói** → Web Speech API (dự phòng).

- Tiếng Việt: `vi-VN-HoaiMyNeural` (Hoài Mỹ), tốc độ −20%
- Tiếng Nhật: `ja-JP-NanamiNeural` (Nanami), tốc độ −20%
- 64 từ × 2 ngôn ngữ trong `audio/`. Tạo lại: `tools/gen-tts.py`

Giọng máy dùng dịch vụ Microsoft Edge Read Aloud qua `edge-tts`, **chỉ cho dùng trong gia đình / cá nhân**. Nếu sau này đăng công khai hoặc thương mại, tạo lại file bằng Azure AI Speech trả phí (cùng tên giọng).

## Ghi giọng bố mẹ

Tùy chọn. Lưu trong IndexedDB trên máy, không gửi đi đâu. Trên iPhone Safari cần **HTTPS** (hoặc localhost) thì mới bật được micro. App chọn kiểu âm phù hợp (`audio/mp4` trên iPhone nếu máy hỗ trợ).

## Cài ra màn hình chính (iPhone)

Mở https://nhabaovieck7-cpu.github.io/be-noi-doi/ trên Safari → nút Chia sẻ → Thêm vào màn hình chính. Trang đã là HTTPS nên iPhone có thể bật micro để ghi giọng (xin quyền khi bấm Ghi âm).
