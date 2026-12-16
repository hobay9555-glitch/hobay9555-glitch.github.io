# ĐẠI BI LÀNG HO – Website HTX Kim Ngân

Website được triển khai tại thư mục `/lang-ho/` trên GitHub Pages. Giữ nguyên các thư mục và trang khác của repository; không thay thế trang truy xuất sản phẩm hiện hữu.

## Cấu trúc

- `index.html`: nội dung và cấu trúc các chuyên mục.
- `style.css`: giao diện, màu sắc, bố cục desktop/mobile.
- `script.js`: menu di động và tải bộ ảnh từ gói ZIP.
- `Dai_Bi_Lang_Ho_Website_CAP_NHAT_LOGO.zip`: bộ ảnh gốc được đóng gói, gồm ảnh nhận diện HTX, Làng Ho, vùng trồng, thu hoạch, đồng bào, nhà xưởng, thiết bị, chưng cất, kiểm tra và sản phẩm.
- `../assets/dai-bi-lang-ho.webp`: ảnh dự phòng khi trình duyệt không giải nén được gói ảnh.

## Quy tắc nội dung và dữ liệu

1. Chỉ dùng ảnh thật do HTX cung cấp hoặc ảnh có nguồn gốc được xác minh; không tạo ảnh giả để mô tả nhà xưởng, thiết bị, người lao động hay thành phẩm.
2. Mọi số liệu diện tích, khối lượng, số mẻ, sản lượng, tỷ lệ phối trộn và số chai phải đối chiếu hồ sơ gốc đã ký trước khi công bố là kết quả thực tế.
3. Phân biệt rõ kế hoạch, số liệu sơ bộ, kiểm tra nội bộ và phiếu kiểm nghiệm của đơn vị thử nghiệm.
4. Không ghi “đã kiểm nghiệm đạt”, không công bố công dụng điều trị, chứng nhận hoặc trạng thái đủ điều kiện lưu thông nếu chưa có căn cứ hợp lệ.
5. Khi cập nhật mã lô, đối chiếu tuần tự KN-01 đến KN-06; ngày công đoạn chưa diễn ra phải ghi là kế hoạch, không ghi như sự kiện đã hoàn thành.
6. Giữ mã lô nhất quán giữa website, QR, nhãn và hồ sơ lưu tại HTX.

## Cập nhật website

- Chỉnh nội dung trong `index.html`.
- Chỉnh giao diện trong `style.css`.
- Chỉ sửa `script.js` khi thay đổi cách tải ảnh hoặc hành vi tương tác.
- Giữ nguyên tên file ảnh đang được tham chiếu trong thuộc tính `data-asset` nếu chưa đồng thời cập nhật mã nguồn.
- Sau khi commit, kiểm tra trang trên điện thoại và máy tính; thử menu, liên kết nội bộ, ảnh, trang truy xuất và QR.

## Địa chỉ website

- Bản hiện tại: https://hobay9555-glitch.github.io/lang-ho/
- Tên miền dự kiến: daibilangho.vn (kết nối sau khi hoàn tất đăng ký và cấu hình DNS).

## Ghi chú rà soát ngày 16/12/2026

Nội dung số liệu lô tháng 12/2026 đã được chỉnh theo hướng thận trọng: các mốc phối trộn 19/12 và chiết rót 20/12/2026 được ghi là kế hoạch tương lai tại ngày rà soát; khối lượng và số mẻ phải xác nhận bằng chứng từ thực tế. Không thay đổi các thư mục website khác trong repository.
