# Lịch sử phát triển EduDrive

Tài liệu ghi nhận quá trình phát triển, các chức năng được bổ sung, cải tiến và kết quả kiểm thử của dự án EduDrive qua từng phiên bản.

## [0.2.0] - Chuẩn bị phát hành

Phiên bản tập trung hoàn thiện các chức năng quản lý tài liệu trên frontend, tích hợp kiểm thử tự động và cải thiện trải nghiệm người dùng trên máy tính và điện thoại.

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
- Xác nhận GitHub Actions thành công.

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

Hoàn thành ngày 27/12/2026.

##### Tính năng bổ sung

- Thu gọn và mở rộng thanh bên trên máy tính.
- Thay đổi chiều rộng thanh bên giữa 256px và 76px.
- Hiển thị biểu tượng khi thanh bên thu gọn.
- Hiển thị tooltip cho các chức năng trên thanh bên.
- Ghi nhớ trạng thái thanh bên sau khi tải lại trang.
- Hỗ trợ tải tài liệu từ thanh bên thu gọn.
- Bổ sung chế độ giao diện sáng (Light Mode).
- Bổ sung chế độ giao diện tối (Dark Mode).
- Bổ sung chế độ giao diện theo hệ thống (System Mode).
- Sử dụng chế độ theo hệ thống làm tùy chọn mặc định khi chưa có lựa chọn được lưu.
- Tự động cập nhật giao diện khi hệ điều hành thay đổi chế độ sáng hoặc tối.
- Xây dựng trang cài đặt giao diện riêng.
- Đồng bộ tùy chọn giao diện giữa thanh công cụ và trang cài đặt.
- Ghi nhớ tùy chọn giao diện sau khi tải lại trang.
- Giữ nguyên tùy chọn giao diện từ phiên bản trước.
- Hỗ trợ menu điều hướng riêng trên điện thoại.
- Đóng menu bằng nút đóng, phím Escape hoặc chạm bên ngoài.

##### Sửa lỗi và cải tiến

- Khắc phục lỗi hiển thị đồng thời nút mở và đóng thanh bên.
- Cải thiện không gian hiển thị tài liệu khi thanh bên thu gọn.
- Tách biệt trạng thái thanh bên trên máy tính và điện thoại.
- Giữ nguyên trạng thái thanh bên khi thay đổi kích thước cửa sổ.
- Cải thiện khả năng điều hướng bằng bàn phím.
- Khôi phục focus về nút mở menu khi đóng bằng phím Escape.
- Tối ưu giao diện trên màn hình nhỏ.
- Tối ưu không gian tìm kiếm trên điện thoại.
- Loại bỏ thông tin phiên bản chưa chính xác trên thanh bên.
- Không làm mất tài liệu khi thay đổi trạng thái thanh bên.
- Giữ nguyên trạng thái tìm kiếm và chế độ hiển thị tài liệu.
- Không yêu cầu cài đặt thêm thư viện.

##### Kiểm thử và chất lượng

- Bổ sung 6 Unit Test cho tùy chọn thanh bên.
- Bổ sung 15 Unit Test cho tùy chọn giao diện.
- Bổ sung 14 E2E Test cho thanh bên và chế độ giao diện.
- Kiểm thử khả năng ghi nhớ tùy chọn thanh bên.
- Kiểm thử khả năng ghi nhớ tùy chọn giao diện.
- Kiểm thử khả năng đồng bộ giao diện với hệ điều hành.
- Kiểm thử khả năng giữ nguyên tùy chọn từ phiên bản trước.
- Kiểm thử khả năng điều hướng trên thiết bị di động.
- Kiểm thử khả năng hiển thị trên màn hình 320px.
- Kiểm thử khả năng thay đổi kích thước cửa sổ.
- Kiểm thử khả năng điều hướng bằng bàn phím.
- Kiểm thử hồi quy toàn bộ chức năng frontend.
- Kiểm tra giao diện thực tế trên máy tính.
- Kiểm tra giao diện thực tế trên điện thoại.

Tổng số ca kiểm thử tự động được bổ sung: 35.

Kết quả kiểm thử tự động: 258/258 PASS.

##### Kết quả kiểm thử chức năng mới

| Nhóm kiểm thử                            |  Số ca | Kết quả  |
| ---------------------------------------- | -----: | -------- |
| Unit Test - Tùy chọn thanh bên           |      6 | PASS     |
| Unit Test - Tùy chọn giao diện           |     15 | PASS     |
| E2E Test - Thanh bên máy tính            |      5 | PASS     |
| E2E Test - Menu điện thoại và responsive |      5 | PASS     |
| E2E Test - Cài đặt giao diện             |      4 | PASS     |
| **Tổng cộng**                            | **35** | **PASS** |

##### Kết quả kiểm tra giao diện điện thoại

| Nội dung kiểm tra                 | Kết quả |
| --------------------------------- | ------- |
| Giao diện không bị tràn ngang     | PASS    |
| Mở và đóng thanh bên              | PASS    |
| Chạm bên ngoài để đóng thanh bên  | PASS    |
| Tạo thư mục mới                   | PASS    |
| Tải tài liệu từ điện thoại        | PASS    |
| Chuyển đổi List/Grid              | PASS    |
| Tìm kiếm tài liệu                 | PASS    |
| Mở menu ba chấm                   | PASS    |
| Xem trước PDF và hình ảnh         | PASS    |
| Phóng to và thu nhỏ PDF           | PASS    |
| Chuyển đổi Light/Dark/System Mode | PASS    |
| Xoay ngang và xoay dọc điện thoại | PASS    |

Kết quả kiểm tra giao diện điện thoại thực tế: 12/12 PASS.

### Tổng kết kiểm thử phiên bản

| Hạng mục                      | Kết quả                            |
| ----------------------------- | ---------------------------------- |
| Unit Test                     | 162/162 PASS                       |
| E2E Test                      | 96/96 PASS                         |
| Tổng số ca kiểm thử tự động   | 258/258 PASS                       |
| ESLint                        | PASS                               |
| Production Build              | PASS                               |
| Kiểm tra giao diện máy tính   | PASS                               |
| Kiểm tra giao diện điện thoại | 12/12 PASS                         |
| GitHub Actions CI             | Chờ xác nhận bản cập nhật mới nhất |

Tỷ lệ thành công của bộ kiểm thử tự động: 100%.

Bộ kiểm thử tự động đã được thực hiện thành công trên Windows và môi trường Linux với Chromium.

Các ca kiểm tra giao diện thủ công được ghi nhận riêng, không cộng vào tổng số ca kiểm thử tự động.

### Phân loại bộ kiểm thử tự động

| Nhóm kiểm thử                    | Unit Test | E2E Test | Tổng cộng |
| -------------------------------- | --------: | -------: | --------: |
| Khởi động ứng dụng               |         0 |        6 |         6 |
| Xử lý file và dung lượng         |        37 |        0 |        37 |
| Tìm kiếm, lọc và sắp xếp         |        27 |        0 |        27 |
| Quản lý thư viện và tài liệu     |        48 |       34 |        82 |
| Thùng rác và khôi phục           |         0 |       14 |        14 |
| Xem trước PDF và hình ảnh        |        29 |       17 |        46 |
| Hồi quy lỗi giật chớp PDF        |         0 |        6 |         6 |
| Tùy chọn giao diện và responsive |         0 |        5 |         5 |
| Thanh bên và System Mode         |        21 |       14 |        35 |
| **Tổng cộng**                    |   **162** |   **96** |   **258** |

### Quá trình phát triển bộ kiểm thử

| Giai đoạn                         | Unit Test | E2E Test | Tổng cộng |
| --------------------------------- | --------: | -------: | --------: |
| 3.6 - Thùng rác và khôi phục      |       112 |       59 |       171 |
| 3.7 - Xem trước tài liệu          |       141 |       76 |       217 |
| 3.7 - Khắc phục lỗi giật chớp PDF |       141 |       82 |       223 |
| 3.8 - Thanh bên và System Mode    |       162 |       96 |       258 |

Tổng số ca kiểm thử tự động tăng từ 171 lên 258, bổ sung 87 ca kể từ khi hoàn thành phần 3.6.

### Hạn chế hiện tại

- Chưa kết nối backend và cơ sở dữ liệu.
- Chưa có chức năng xác thực người dùng.
- Chưa lưu trữ tài liệu trên đám mây.
- Dữ liệu tài liệu sẽ mất khi tải lại trang.
- Chưa đồng bộ tài liệu giữa nhiều thiết bị.
- Chưa hỗ trợ tải toàn bộ thư mục dưới dạng ZIP.
- Chưa hỗ trợ xem trước Word, Excel và PowerPoint.
- Chưa hỗ trợ tìm kiếm văn bản, chọn văn bản và cuộn liên tục nhiều trang PDF.

### Tiến độ phiên bản

- [x] Phần 3.6 - Thùng rác và khôi phục tài liệu.
- [x] Phần 3.7 - Xem trước PDF và hình ảnh.
- [x] Phần 3.8 - Hoàn thiện thanh bên và giao diện hệ thống.
- [x] Kiểm thử hồi quy toàn bộ frontend.
- [x] Kiểm tra giao diện máy tính.
- [x] Kiểm tra giao diện điện thoại.
- [x] Hoàn thiện giai đoạn phát triển frontend.
- [ ] Xác nhận GitHub Actions cho bản cập nhật mới nhất.
- [ ] Merge mã nguồn vào nhánh main.
- [ ] Tạo tag v0.2.0.
- [ ] Phát hành GitHub Release v0.2.0.

### Tổng kết giai đoạn 3

| Phần | Nội dung                                   | Trạng thái |
| ---- | ------------------------------------------ | ---------- |
| 3.1  | Quản lý thư mục                            | Hoàn thành |
| 3.2  | Tải tài liệu và kéo thả                    | Hoàn thành |
| 3.3  | Hiển thị danh sách và dạng lưới            | Hoàn thành |
| 3.4  | Tìm kiếm, lọc và sắp xếp                   | Hoàn thành |
| 3.5  | Menu thao tác và quản lý tài liệu          | Hoàn thành |
| 3.6  | Thùng rác và khôi phục                     | Hoàn thành |
| 3.7  | Xem trước PDF và hình ảnh                  | Hoàn thành |
| 3.8  | Hoàn thiện thanh bên và giao diện hệ thống | Hoàn thành |

**Tiến độ giai đoạn 3: 8/8 phần (100%).**

Toàn bộ chức năng frontend theo phạm vi giai đoạn 3 đã được xây dựng và kiểm thử thành công. Dự án sẵn sàng chuyển sang giai đoạn xác thực và quản lý người dùng sau khi phát hành phiên bản v0.2.0.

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

Sau khi hoàn thành và phát hành phiên bản v0.2.0, dự án sẽ tiếp tục triển khai các giai đoạn sau.

### Giai đoạn 4 - Xác thực và quản lý người dùng

- Tích hợp Supabase Auth.
- Xây dựng giao diện đăng nhập.
- Quản lý tài khoản người dùng.
- Quản lý phiên đăng nhập.
- Hỗ trợ đăng xuất.
- Bảo vệ các trang yêu cầu xác thực.
- Kiểm thử chức năng xác thực người dùng.

### Giai đoạn 5 - Backend và cơ sở dữ liệu

- Thiết kế cơ sở dữ liệu PostgreSQL.
- Kết nối Supabase.
- Xây dựng API bằng Cloudflare Workers.
- Xử lý nghiệp vụ quản lý thư mục và tài liệu.
- Quản lý thông tin tài liệu và quyền truy cập.

### Giai đoạn 6 - Lưu trữ đám mây

- Tích hợp Cloudflare R2.
- Tải tài liệu lên bộ nhớ đám mây.
- Tải xuống và xem trước tài liệu trực tuyến.
- Đồng bộ tài liệu giữa nhiều thiết bị.
- Quản lý hạn mức lưu trữ.
- Kết nối các chức năng frontend với backend.

### Giai đoạn 7 - Kiểm thử và bảo mật

- Kiểm thử tích hợp frontend và backend.
- Kiểm thử xác thực và phân quyền.
- Kiểm thử bảo mật tài liệu.
- Kiểm thử giới hạn dung lượng.
- Kiểm thử hồi quy toàn bộ hệ thống.
- Tối ưu hiệu năng và độ ổn định.

### Giai đoạn 8 - Triển khai và hoàn thiện sản phẩm

- Triển khai frontend bằng Cloudflare Pages.
- Triển khai backend bằng Cloudflare Workers.
- Cấu hình môi trường production.
- Kiểm tra hệ thống sau khi triển khai.
- Hoàn thiện tài liệu hướng dẫn sử dụng.
- Phát hành phiên bản ổn định của EduDrive.

---

Lịch sử phát triển sẽ được cập nhật sau mỗi phiên bản để theo dõi tiến độ và những thay đổi của dự án.
