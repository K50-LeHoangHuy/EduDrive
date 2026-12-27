# Lịch sử phát triển EduDrive

Tài liệu ghi nhận quá trình phát triển, các chức năng
được bổ sung, cải tiến và kết quả kiểm thử của dự án
EduDrive qua từng phiên bản.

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
- Xây dựng giao diện các trang Gần đây, Yêu thích,
  Thùng rác và Cài đặt.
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

### Tổng kết kiểm thử

| Hạng mục                           | Kết quả          |
| ---------------------------------- | ---------------- |
| Quản lý thư mục                    | 14/14 PASS       |
| Tải tài liệu                       | 22/22 PASS       |
| Hiển thị, tìm kiếm, lọc và sắp xếp | 32/32 PASS       |
| Menu thao tác và quản lý tài liệu  | 42/42 PASS       |
| **Tổng cộng**                      | **110/110 PASS** |

Tỷ lệ thành công: 100%.

### Hạn chế

- Chưa kết nối backend và cơ sở dữ liệu.
- Chưa có chức năng xác thực người dùng.
- Chưa lưu trữ tài liệu trên đám mây.
- Dữ liệu tài liệu sẽ mất khi tải lại trang.
- Chưa hỗ trợ tải toàn bộ thư mục dưới dạng ZIP.
- Chưa hoàn thiện chức năng thùng rác.
- Chưa hỗ trợ xem trước tài liệu.

## Kế hoạch phiên bản tiếp theo

### [0.2.0] - Dự kiến

- [ ] Phần 3.6 - Thùng rác và khôi phục tài liệu.
- [ ] Phần 3.7 - Xem trước PDF và hình ảnh.
- [ ] Phần 3.8 - Hoàn thiện thanh bên và giao diện hệ thống.
- [ ] Kiểm thử hồi quy các chức năng frontend.
- [ ] Hoàn thiện giai đoạn phát triển frontend.

---

Lịch sử phát triển sẽ được cập nhật sau mỗi phiên bản
để theo dõi tiến độ và những thay đổi của dự án.

### Tính năng bổ sung

- Chuyển tài liệu và thư mục vào thùng rác.
- Khôi phục tài liệu về vị trí ban đầu.
- Khôi phục cấu trúc thư mục nhiều cấp.
- Xóa vĩnh viễn và làm trống thùng rác.
- Kiểm tra trùng tên khi khôi phục.
- Hiển thị thời gian xóa và vị trí ban đầu của tài liệu.

### Kiểm thử và chất lượng

- Tích hợp Vitest và React Testing Library.
- Tích hợp Playwright để kiểm thử đầu cuối.
- Hoàn thành 112 ca Unit Test và 59 ca E2E Test.
- Đạt kết quả 171/171 ca kiểm thử tự động.
- Tích hợp GitHub Actions để tự động kiểm thử và build ứng dụng.
- Xác nhận quy trình CI hoạt động thành công trên GitHub.
