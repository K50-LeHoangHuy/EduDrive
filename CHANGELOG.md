# Lịch sử phát triển EduDrive

Tài liệu ghi nhận quá trình phát triển, các chức năng được bổ sung, cải tiến và kết quả kiểm thử của dự án EduDrive qua từng phiên bản.

## [0.2.0] - Đang phát triển

Phiên bản tập trung hoàn thiện các chức năng quản lý tài liệu trên frontend, tích hợp kiểm thử tự động và cải thiện trải nghiệm người dùng.

Cập nhật gần nhất: 27/12/2026.

### Giai đoạn 3 - Xây dựng chức năng frontend (tiếp theo)

#### 3.6. Thùng rác và khôi phục tài liệu

Hoàn thành ngày 27/12/2026.

##### Tính năng bổ sung

- Chuyển tài liệu và thư mục vào thùng rác.
- Hỗ trợ xóa mềm tài liệu.
- Khôi phục tài liệu về vị trí ban đầu.
- Khôi phục cấu trúc thư mục nhiều cấp.
- Khôi phục về thư mục gốc khi thư mục cha không còn.
- Kiểm tra trùng tên khi khôi phục.
- Xóa tài liệu vĩnh viễn.
- Làm trống thùng rác.
- Hiển thị thời gian xóa và vị trí ban đầu của tài liệu.
- Hiển thị hộp thoại xác nhận trước khi xóa.
- Đồng bộ trạng thái tài liệu giữa thư viện, yêu thích, gần đây và thùng rác.

##### Kiểm thử và chất lượng

- Tích hợp Vitest và React Testing Library.
- Tích hợp Playwright để kiểm thử đầu cuối.
- Xây dựng 112 ca Unit Test.
- Xây dựng 59 ca E2E Test.
- Tích hợp GitHub Actions để tự động kiểm thử và build ứng dụng.
- Xác nhận quy trình CI hoạt động thành công trên GitHub.

Kết quả kiểm thử: 171/171 PASS.

#### 3.7. Xem trước PDF và hình ảnh

Hoàn thành ngày 27/12/2026.

##### Tính năng bổ sung

- Tích hợp PDF.js để xem trước tài liệu PDF.
- Hiển thị nội dung PDF bằng canvas.
- Hỗ trợ chuyển trang trước và trang sau.
- Hiển thị số trang hiện tại và tổng số trang.
- Hỗ trợ xem trước hình ảnh JPG, JPEG, PNG, WebP, GIF và BMP.
- Phóng to và thu nhỏ từ 50% đến 200%.
- Đặt lại mức thu phóng về 100%.
- Mở rộng trình xem toàn màn hình.
- Tải xuống tài liệu trực tiếp từ trình xem.
- Mở tài liệu bằng menu thao tác hoặc nhấn đúp chuột.
- Hỗ trợ mở tài liệu bằng bàn phím.
- Hỗ trợ thao tác trên thiết bị cảm ứng.
- Đóng trình xem bằng phím Escape.
- Ghi nhận tài liệu đã xem thành công vào mục Gần đây.
- Thông báo khi PDF hoặc hình ảnh bị lỗi.
- Thông báo đối với định dạng chưa hỗ trợ xem trước.
- Không cho xem trước tài liệu trong thùng rác.
- Hỗ trợ xem lại tài liệu sau khi khôi phục.
- Giải phóng Blob URL và tài nguyên khi đóng trình xem.
- Tích hợp tài nguyên PDF.js trực tiếp vào bản build.

##### Sửa lỗi và cải tiến

- Khắc phục hiện tượng giật chớp khi hiển thị PDF khổ lớn.
- Khắc phục vòng lặp render liên quan đến sự thay đổi kích thước vùng hiển thị.
- Ổn định không gian dành cho thanh cuộn.
- Tái sử dụng component hiển thị trang PDF khi chuyển trang và thu phóng.
- Sử dụng canvas tạm để giữ nội dung đang hiển thị trong quá trình render.
- Tối ưu ResizeObserver nhằm hạn chế cập nhật kích thước không cần thiết.
- Cải thiện độ ổn định khi thay đổi kích thước cửa sổ.
- Cải thiện trải nghiệm khi chuyển đổi giữa chế độ cửa sổ và toàn màn hình.

##### Kiểm thử và chất lượng

- Bổ sung 29 ca Unit Test cho chức năng xem trước.
- Bổ sung 17 ca E2E Test cho PDF, hình ảnh và thao tác chung.
- Bổ sung 6 ca E2E Test hồi quy lỗi giật chớp PDF.
- Kiểm tra nội dung PDF thông qua dữ liệu pixel trên canvas.
- Kiểm tra khả năng giải phóng tài nguyên.
- Kiểm tra tính toàn vẹn của file tải xuống.
- Kiểm tra khả năng hiển thị trên thiết bị cảm ứng.
- Kiểm tra lại lỗi giật chớp bằng tài liệu PDF thực tế.

Tổng số ca kiểm thử được bổ sung: 52.

Kết quả kiểm thử: 223/223 PASS.

##### Kết quả kiểm thử hồi quy PDF

| Nội dung kiểm thử                            | Kết quả |
| -------------------------------------------- | ------- |
| PDF khổ lớn ở mức zoom 100%                  | PASS    |
| PDF khổ lớn ở mức zoom 200%                  | PASS    |
| Chuyển đổi giữa trang lớn và trang nhỏ       | PASS    |
| Duy trì canvas khi chuyển trang và thu phóng | PASS    |
| Thay đổi kích thước cửa sổ khi đọc PDF       | PASS    |
| Bật và tắt toàn màn hình ở mức zoom 200%     | PASS    |

Kết quả kiểm thử hồi quy: 6/6 PASS.

#### 3.8. Hoàn thiện thanh bên và giao diện hệ thống

Trạng thái: Chưa thực hiện.

- [ ] Thu gọn và mở rộng thanh bên trên máy tính.
- [ ] Bổ sung chế độ giao diện theo hệ thống.
- [ ] Ghi nhớ tùy chọn thanh bên.
- [ ] Hoàn thiện trải nghiệm giao diện trên nhiều thiết bị.
- [ ] Bổ sung kiểm thử tự động cho các chức năng mới.
- [ ] Kiểm thử hồi quy toàn bộ frontend.

### Tổng kết kiểm thử hiện tại

| Hạng mục          | Kết quả      |
| ----------------- | ------------ |
| Unit Test         | 141/141 PASS |
| E2E Test          | 82/82 PASS   |
| Tổng cộng         | 223/223 PASS |
| ESLint            | PASS         |
| Production Build  | PASS         |
| GitHub Actions CI | PASS         |

Tỷ lệ thành công: 100%.

### Quá trình phát triển bộ kiểm thử

| Giai đoạn                         | Unit Test | E2E Test | Tổng cộng |
| --------------------------------- | --------: | -------: | --------: |
| 3.6 - Thùng rác và khôi phục      |       112 |       59 |       171 |
| 3.7 - Xem trước tài liệu          |       141 |       76 |       217 |
| 3.7 - Khắc phục lỗi giật chớp PDF |       141 |       82 |       223 |

### Hạn chế hiện tại

- Chưa kết nối backend và cơ sở dữ liệu.
- Chưa có chức năng xác thực người dùng.
- Chưa lưu trữ tài liệu trên đám mây.
- Dữ liệu tài liệu sẽ mất khi tải lại trang.
- Chưa hỗ trợ tải toàn bộ thư mục dưới dạng ZIP.
- Chưa hỗ trợ xem trước Word, Excel và PowerPoint.
- Chưa hỗ trợ tìm kiếm văn bản và cuộn liên tục nhiều trang PDF.

### Tiến độ phiên bản

- [x] Phần 3.6 - Thùng rác và khôi phục tài liệu.
- [x] Phần 3.7 - Xem trước PDF và hình ảnh.
- [ ] Phần 3.8 - Hoàn thiện thanh bên và giao diện hệ thống.
- [ ] Kiểm thử hồi quy toàn bộ frontend.
- [ ] Hoàn thiện giai đoạn phát triển frontend.
- [ ] Phát hành phiên bản v0.2.0.

---

## [0.1.0] - 26/12/2026

Phiên bản frontend đầu tiên của EduDrive.

### Giai đoạn 1 - Khởi tạo dự án

- Khởi tạo dự án React bằng Vite.
- Cài đặt và cấu hình Tailwind CSS.
- Cài đặt React Router và Lucide React.
- Cấu hình font chữ Inter.
- Xây dựng cấu trúc thư mục mã nguồn.
- Thiết lập môi trường phát triển và ESLint.
- Kiểm tra khả năng build ứng dụng.

### Giai đoạn 2 - Thiết kế giao diện

- Xây dựng bố cục giao diện tổng thể.
- Thiết kế thanh điều hướng bên trái.
- Thiết kế thanh công cụ phía trên.
- Xây dựng giao diện thư viện tài liệu cá nhân.
- Xây dựng giao diện thư viện dùng chung.
- Xây dựng giao diện các trang Gần đây, Yêu thích, Thùng rác và Cài đặt.
- Bổ sung chế độ giao diện sáng và tối.
- Ghi nhớ tùy chọn giao diện.
- Tối ưu giao diện trên nhiều kích thước màn hình.

### Giai đoạn 3 - Xây dựng chức năng frontend

#### 3.1. Quản lý thư mục

- Tạo thư mục mới.
- Tạo thư mục con.
- Kiểm tra tên thư mục hợp lệ.
- Ngăn tạo thư mục trùng tên.
- Điều hướng giữa các thư mục.
- Hiển thị đường dẫn thư mục.

Kết quả kiểm thử: 14/14 PASS.

#### 3.2. Tải tài liệu

- Hỗ trợ chọn một hoặc nhiều file.
- Hỗ trợ kéo thả file.
- Kiểm tra giới hạn dung lượng 100 MB/file.
- Kiểm tra file trùng tên.
- Hiển thị tên và dung lượng file.
- Phân loại biểu tượng theo định dạng.
- Tải tài liệu vào thư mục được chọn.
- Hỗ trợ thư viện cá nhân và thư viện chung.

Kết quả kiểm thử: 22/22 PASS.

#### 3.3. Hiển thị danh sách tài liệu

- Hiển thị tài liệu dạng danh sách.
- Hiển thị tài liệu dạng lưới.
- Bổ sung tiêu đề các cột thông tin.
- Đồng bộ bố cục file và thư mục.
- Hiển thị số lượng và dung lượng tài liệu.
- Ghi nhớ chế độ hiển thị.

#### 3.4. Tìm kiếm, lọc và sắp xếp

- Tìm kiếm tài liệu theo tên.
- Hỗ trợ tìm kiếm tiếng Việt không dấu.
- Không phân biệt chữ hoa và chữ thường.
- Tìm kiếm trong các thư mục con.
- Lọc tài liệu theo định dạng.
- Sắp xếp theo tên.
- Sắp xếp theo ngày cập nhật.
- Sắp xếp theo dung lượng.
- Ưu tiên hiển thị thư mục trước file.
- Ghi nhớ tùy chọn sắp xếp.

Kết quả kiểm thử phần 3.3 và 3.4: 32/32 PASS.

#### 3.5. Menu thao tác và quản lý tài liệu

- Bổ sung menu thao tác bằng nút ba chấm.
- Hỗ trợ menu chuột phải.
- Đổi tên file và thư mục.
- Giữ nguyên phần mở rộng khi đổi tên file.
- Di chuyển file và thư mục.
- Kiểm tra vị trí di chuyển hợp lệ.
- Ngăn di chuyển thư mục vào chính nó hoặc thư mục con.
- Đánh dấu và bỏ yêu thích.
- Hiển thị danh sách tài liệu yêu thích.
- Ghi nhận tài liệu đã truy cập gần đây.
- Tải tài liệu xuống máy tính.
- Xem thông tin chi tiết file và thư mục.
- Cải tiến điều hướng thư mục bằng URL.
- Hỗ trợ Back/Forward của trình duyệt.

Kết quả kiểm thử: 42/42 PASS.

### Tổng kết kiểm thử thủ công

| Hạng mục                           | Kết quả          |
| ---------------------------------- | ---------------- |
| Quản lý thư mục                    | 14/14 PASS       |
| Tải tài liệu                       | 22/22 PASS       |
| Hiển thị, tìm kiếm, lọc và sắp xếp | 32/32 PASS       |
| Menu thao tác và quản lý tài liệu  | 42/42 PASS       |
| **Tổng cộng**                      | **110/110 PASS** |

Tỷ lệ thành công: 100%.

### Hạn chế tại thời điểm phát hành

- Chưa kết nối backend và cơ sở dữ liệu.
- Chưa có chức năng xác thực người dùng.
- Chưa lưu trữ tài liệu trên đám mây.
- Dữ liệu tài liệu sẽ mất khi tải lại trang.
- Chưa hỗ trợ tải toàn bộ thư mục dưới dạng ZIP.
- Chưa hoàn thiện chức năng thùng rác.
- Chưa hỗ trợ xem trước tài liệu.

---

## Định hướng phát triển tiếp theo

Sau khi hoàn thành phiên bản v0.2.0, dự án sẽ tiếp tục triển khai:

- Xác thực và quản lý người dùng.
- Xây dựng backend và API.
- Thiết kế và kết nối cơ sở dữ liệu.
- Tích hợp lưu trữ tài liệu trên đám mây.
- Quản lý hạn mức lưu trữ.
- Phân quyền và bảo mật tài liệu.
- Kiểm thử tích hợp toàn hệ thống.
- Triển khai ứng dụng trực tuyến.

---

Lịch sử phát triển sẽ được cập nhật sau mỗi phiên bản để theo dõi tiến độ và những thay đổi của dự án.
