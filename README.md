# EduDrive

Ứng dụng quản lý và lưu trữ tài liệu trực tuyến dành cho sinh viên.

![Phiên bản](https://img.shields.io/badge/version-0.1.0-blue)
![Trạng thái](https://img.shields.io/badge/status-in%20development-orange)
![Frontend](https://img.shields.io/badge/frontend-100%25-brightgreen)
![Kiểm thử](https://img.shields.io/badge/tests-258%2F258-brightgreen)
![CI](https://github.com/K50-LeHoangHuy/EduDrive/actions/workflows/ci.yml/badge.svg)

## 1. Giới thiệu

EduDrive là dự án cá nhân được xây dựng nhằm hỗ trợ sinh viên lưu trữ, sắp xếp và quản lý tài liệu học tập như bài giảng, giáo trình, bài tập và đề thi.

Dự án hướng đến một ứng dụng lưu trữ đám mây đơn giản, dễ sử dụng, giao diện tối giản và hỗ trợ nhiều thiết bị, giúp giảm sự phụ thuộc vào bộ nhớ máy tính cá nhân.

Bên cạnh mục đích sử dụng thực tế, dự án còn là cơ hội để tìm hiểu và thực hành quy trình phát triển một ứng dụng web từ thiết kế giao diện, xây dựng chức năng, kiểm thử, tích hợp backend đến triển khai sản phẩm.

## 2. Chức năng

### Đã hoàn thành

#### Quản lý thư viện và thư mục

- [x] Giao diện thư viện tài liệu cá nhân.
- [x] Giao diện thư viện dùng chung.
- [x] Tạo thư mục và thư mục con.
- [x] Kiểm tra tên thư mục hợp lệ.
- [x] Ngăn tạo thư mục trùng tên.
- [x] Điều hướng và hiển thị đường dẫn thư mục.
- [x] Hỗ trợ Back/Forward của trình duyệt.

#### Tải và quản lý tài liệu

- [x] Chọn và tải nhiều tài liệu lên giao diện.
- [x] Hỗ trợ kéo thả file.
- [x] Kiểm tra giới hạn dung lượng 100 MB/file.
- [x] Kiểm tra file trùng tên.
- [x] Menu thao tác bằng nút ba chấm và chuột phải.
- [x] Đổi tên file và thư mục.
- [x] Giữ nguyên phần mở rộng khi đổi tên file.
- [x] Di chuyển file và thư mục.
- [x] Đánh dấu và bỏ yêu thích.
- [x] Hiển thị tài liệu đã truy cập gần đây.
- [x] Tải tài liệu xuống thiết bị.
- [x] Xem thông tin chi tiết tài liệu.

#### Hiển thị, tìm kiếm và sắp xếp

- [x] Hiển thị tài liệu dạng danh sách và dạng lưới.
- [x] Tìm kiếm tiếng Việt có dấu và không dấu.
- [x] Tìm kiếm không phân biệt chữ hoa và chữ thường.
- [x] Tìm kiếm trong thư mục con.
- [x] Lọc tài liệu theo định dạng.
- [x] Sắp xếp theo tên, ngày cập nhật và dung lượng.
- [x] Ưu tiên hiển thị thư mục trước file.
- [x] Thống kê số lượng và dung lượng tài liệu.
- [x] Ghi nhớ tùy chọn hiển thị và sắp xếp.

#### Thùng rác và khôi phục

- [x] Chuyển file và thư mục vào thùng rác.
- [x] Hỗ trợ xóa mềm tài liệu.
- [x] Khôi phục tài liệu về vị trí ban đầu.
- [x] Khôi phục cấu trúc thư mục nhiều cấp.
- [x] Khôi phục về thư mục gốc khi thư mục cha không còn.
- [x] Kiểm tra trùng tên khi khôi phục.
- [x] Xóa tài liệu vĩnh viễn.
- [x] Làm trống thùng rác.
- [x] Hiển thị thời gian xóa và vị trí ban đầu.
- [x] Xác nhận trước khi thực hiện thao tác xóa.

#### Xem trước tài liệu

- [x] Xem trực tiếp tài liệu PDF bằng PDF.js.
- [x] Xem trước hình ảnh JPG, JPEG, PNG, WebP, GIF và BMP.
- [x] Chuyển trang trước và trang sau đối với PDF.
- [x] Hiển thị số trang hiện tại và tổng số trang.
- [x] Phóng to và thu nhỏ từ 50% đến 200%.
- [x] Đặt lại mức thu phóng về 100%.
- [x] Mở rộng trình xem toàn màn hình.
- [x] Tải xuống trực tiếp từ trình xem.
- [x] Mở tài liệu bằng menu thao tác hoặc nhấn đúp chuột.
- [x] Hỗ trợ mở tài liệu bằng bàn phím.
- [x] Hỗ trợ thao tác trên thiết bị cảm ứng.
- [x] Đóng trình xem bằng phím Escape.
- [x] Ghi nhận tài liệu đã xem thành công vào mục Gần đây.
- [x] Thông báo khi tài liệu bị lỗi hoặc chưa hỗ trợ xem trước.
- [x] Không cho xem trước tài liệu trong thùng rác.
- [x] Hỗ trợ xem lại tài liệu sau khi khôi phục.
- [x] Tối ưu hiển thị PDF khổ lớn.
- [x] Khắc phục hiện tượng giật chớp khi render PDF.
- [x] Giải phóng tài nguyên sau khi đóng trình xem.

#### Giao diện và trải nghiệm người dùng

- [x] Giao diện tối giản, dễ sử dụng.
- [x] Thu gọn và mở rộng thanh bên trên máy tính.
- [x] Thay đổi chiều rộng thanh bên giữa 256px và 76px.
- [x] Hiển thị biểu tượng và tooltip khi thanh bên thu gọn.
- [x] Ghi nhớ trạng thái thanh bên sau khi tải lại trang.
- [x] Hỗ trợ chế độ giao diện sáng (Light Mode).
- [x] Hỗ trợ chế độ giao diện tối (Dark Mode).
- [x] Hỗ trợ chế độ giao diện theo hệ thống (System Mode).
- [x] Tự động đồng bộ giao diện với hệ điều hành.
- [x] Ghi nhớ tùy chọn giao diện.
- [x] Xây dựng trang cài đặt giao diện riêng.
- [x] Đồng bộ tùy chọn giữa thanh công cụ và trang cài đặt.
- [x] Hỗ trợ menu điều hướng riêng trên điện thoại.
- [x] Đóng menu bằng nút đóng, phím Escape hoặc chạm bên ngoài.
- [x] Hỗ trợ nhiều kích thước màn hình.
- [x] Hỗ trợ thao tác bằng chuột, bàn phím và cảm ứng.
- [x] Kiểm tra giao diện trên máy tính và điện thoại thực tế.

### Chức năng tiếp theo

- [ ] Đăng nhập và xác thực người dùng.
- [ ] Quản lý tài khoản người dùng.
- [ ] Quản lý phiên đăng nhập và đăng xuất.
- [ ] Bảo vệ các trang yêu cầu xác thực.
- [ ] Kết nối backend và cơ sở dữ liệu.
- [ ] Lưu trữ tài liệu trên đám mây.
- [ ] Đồng bộ tài liệu giữa nhiều thiết bị.
- [ ] Quản lý hạn mức lưu trữ.
- [ ] Phân quyền truy cập tài liệu.
- [ ] Kiểm thử tích hợp và bảo mật hệ thống.
- [ ] Triển khai ứng dụng trực tuyến.

## 3. Công nghệ sử dụng

### Frontend

| Công nghệ    | Mục đích                                |
| ------------ | --------------------------------------- |
| React        | Xây dựng giao diện người dùng           |
| Vite         | Môi trường phát triển và build ứng dụng |
| Tailwind CSS | Thiết kế giao diện                      |
| React Router | Điều hướng giữa các trang               |
| Lucide React | Hệ thống biểu tượng                     |
| Inter        | Font chữ giao diện                      |
| PDF.js       | Hiển thị và xem trước tài liệu PDF      |

### Kiểm thử và đảm bảo chất lượng

| Công nghệ             | Mục đích                           |
| --------------------- | ---------------------------------- |
| ESLint                | Kiểm tra chất lượng mã nguồn       |
| Vitest                | Kiểm thử đơn vị                    |
| React Testing Library | Hỗ trợ kiểm thử React              |
| Playwright            | Kiểm thử đầu cuối (E2E)            |
| GitHub Actions        | Tự động kiểm thử và build ứng dụng |

### Backend và hạ tầng dự kiến

| Công nghệ           | Mục đích                     |
| ------------------- | ---------------------------- |
| Supabase PostgreSQL | Quản lý cơ sở dữ liệu        |
| Supabase Auth       | Xác thực người dùng          |
| Cloudflare Workers  | Xây dựng API xử lý nghiệp vụ |
| Cloudflare R2       | Lưu trữ tài liệu             |
| Cloudflare Pages    | Triển khai giao diện web     |

## 4. Cấu trúc dự án

    EduDrive/
    ├── .github/
    │   └── workflows/
    │       └── ci.yml
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   │   ├── common/
    │   │   │   ├── documents/
    │   │   │   ├── folders/
    │   │   │   ├── layout/
    │   │   │   └── preview/
    │   │   ├── config/
    │   │   ├── contexts/
    │   │   ├── hooks/
    │   │   │   ├── useDocuments.js
    │   │   │   ├── useObjectUrl.js
    │   │   │   ├── usePreviewWidth.js
    │   │   │   ├── useSidebarPreferences.js
    │   │   │   ├── useTheme.js
    │   │   │   └── useViewPreferences.js
    │   │   ├── pages/
    │   │   │   ├── DocumentsPage.jsx
    │   │   │   └── SettingsPage.jsx
    │   │   ├── services/
    │   │   ├── utils/
    │   │   ├── App.jsx
    │   │   ├── index.css
    │   │   └── main.jsx
    │   ├── tests/
    │   │   ├── unit/
    │   │   ├── e2e/
    │   │   └── setup.js
    │   ├── index.html
    │   ├── eslint.config.js
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── playwright.config.js
    │   ├── vitest.config.js
    │   └── vite.config.js
    ├── .gitignore
    ├── README.md
    └── CHANGELOG.md

## 5. Hướng dẫn cài đặt và chạy dự án

### Yêu cầu môi trường

- Node.js 24 trở lên (khuyến nghị).
- npm.
- Git.
- Trình duyệt web hiện đại.

### Tải mã nguồn

    git clone https://github.com/K50-LeHoangHuy/EduDrive.git
    cd EduDrive

### Cài đặt thư viện

    cd frontend
    npm install

### Chạy ứng dụng

    npm run dev

Truy cập địa chỉ:

http://localhost:5173

### Chạy ứng dụng trên điện thoại

Kết nối máy tính và điện thoại vào cùng một mạng Wi-Fi.

Khởi động máy chủ phát triển bằng lệnh:

    npm run dev -- --host 0.0.0.0

Mở trình duyệt trên điện thoại và truy cập địa chỉ Network được hiển thị trong terminal.

Chỉ nên sử dụng chế độ này trong mạng nội bộ đáng tin cậy để phục vụ quá trình phát triển và kiểm thử.

### Kiểm tra mã nguồn

    npm run lint

### Build ứng dụng

    npm run build

Sau khi build thành công, mã nguồn triển khai được tạo trong thư mục `frontend/dist`.

### Chạy thử bản build

    npm run preview

## 6. Tiến độ phát triển

| Giai đoạn | Nội dung                              | Trạng thái         |
| --------- | ------------------------------------- | ------------------ |
| 1         | Khởi tạo dự án và cấu hình môi trường | Hoàn thành         |
| 2         | Thiết kế giao diện tổng thể           | Hoàn thành         |
| 3         | Xây dựng chức năng frontend           | Hoàn thành         |
| 4         | Xác thực và quản lý người dùng        | Chuẩn bị thực hiện |
| 5         | Xây dựng backend và cơ sở dữ liệu     | Chưa thực hiện     |
| 6         | Tích hợp lưu trữ đám mây              | Chưa thực hiện     |
| 7         | Kiểm thử và bảo mật hệ thống          | Chưa thực hiện     |
| 8         | Triển khai và hoàn thiện sản phẩm     | Chưa thực hiện     |

### Chi tiết giai đoạn 3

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

Toàn bộ chức năng frontend theo phạm vi giai đoạn 3 đã được xây dựng và kiểm thử thành công.

Giai đoạn tiếp theo tập trung vào xác thực và quản lý người dùng bằng Supabase Auth.

## 7. Kiểm thử phần mềm

EduDrive sử dụng kiểm thử tự động để đảm bảo các chức năng hoạt động ổn định và hạn chế lỗi hồi quy trong quá trình phát triển.

### Kết quả kiểm thử mới nhất

Ngày kiểm thử: 27/12/2026.

| Công cụ        | Mục đích                | Kết quả                            |
| -------------- | ----------------------- | ---------------------------------- |
| Vitest         | Kiểm thử đơn vị         | 162/162 PASS                       |
| Playwright     | Kiểm thử đầu cuối (E2E) | 96/96 PASS                         |
| ESLint         | Kiểm tra mã nguồn       | PASS                               |
| Vite           | Đóng gói ứng dụng       | PASS                               |
| GitHub Actions | Tích hợp liên tục (CI)  | Chờ xác nhận bản cập nhật mới nhất |

**Tổng số ca kiểm thử tự động: 258/258 PASS (100%).**

### Phân loại Unit Test

| Nhóm kiểm thử                     |   Số ca | Kết quả  |
| --------------------------------- | ------: | -------- |
| Xử lý file và dung lượng          |      37 | PASS     |
| Tìm kiếm, lọc và sắp xếp tài liệu |      27 | PASS     |
| Quản lý tài liệu và thư mục       |      48 | PASS     |
| Xử lý xem trước tài liệu          |      29 | PASS     |
| Tùy chọn thanh bên                |       6 | PASS     |
| Tùy chọn giao diện                |      15 | PASS     |
| **Tổng cộng**                     | **162** | **PASS** |

### Phân loại E2E Test

| Nhóm kiểm thử                    |  Số ca | Kết quả  |
| -------------------------------- | -----: | -------- |
| Khởi động ứng dụng               |      6 | PASS     |
| Quản lý thư viện và tài liệu     |     34 | PASS     |
| Tùy chọn giao diện và responsive |      5 | PASS     |
| Thùng rác và khôi phục           |     14 | PASS     |
| Xem trước PDF và hình ảnh        |     17 | PASS     |
| Hồi quy lỗi giật chớp PDF        |      6 | PASS     |
| Thanh bên và chế độ giao diện    |     14 | PASS     |
| **Tổng cộng**                    | **96** | **PASS** |

### Kiểm thử hồi quy PDF

Bộ kiểm thử hồi quy được bổ sung sau khi phát hiện hiện tượng giật chớp khi hiển thị PDF khổ lớn.

| Nội dung kiểm thử                            | Kết quả |
| -------------------------------------------- | ------- |
| PDF khổ lớn ở mức zoom 100%                  | PASS    |
| PDF khổ lớn ở mức zoom 200%                  | PASS    |
| Chuyển đổi giữa trang lớn và trang nhỏ       | PASS    |
| Duy trì canvas khi chuyển trang và thu phóng | PASS    |
| Thay đổi kích thước cửa sổ                   | PASS    |
| Bật và tắt toàn màn hình ở mức zoom 200%     | PASS    |

Kết quả kiểm thử hồi quy PDF: 6/6 PASS.

### Kiểm thử thanh bên và chế độ giao diện

| Nhóm chức năng                         | Số ca E2E | Kết quả  |
| -------------------------------------- | --------: | -------- |
| Thanh bên trên máy tính                |         5 | PASS     |
| Menu điện thoại và thay đổi kích thước |         5 | PASS     |
| Cài đặt chế độ giao diện               |         4 | PASS     |
| **Tổng cộng**                          |    **14** | **PASS** |

Các ca kiểm thử trên đã được tính trong tổng số 96 E2E Test.

### Kiểm tra giao diện trên điện thoại thực tế

| STT | Nội dung kiểm tra                 | Kết quả |
| --: | --------------------------------- | ------- |
|   1 | Giao diện không bị tràn ngang     | PASS    |
|   2 | Mở và đóng thanh bên              | PASS    |
|   3 | Chạm bên ngoài để đóng thanh bên  | PASS    |
|   4 | Tạo thư mục mới                   | PASS    |
|   5 | Tải tài liệu từ điện thoại        | PASS    |
|   6 | Chuyển đổi List/Grid              | PASS    |
|   7 | Tìm kiếm tài liệu                 | PASS    |
|   8 | Mở menu ba chấm                   | PASS    |
|   9 | Xem trước PDF và hình ảnh         | PASS    |
|  10 | Phóng to và thu nhỏ PDF           | PASS    |
|  11 | Chuyển đổi Light/Dark/System Mode | PASS    |
|  12 | Xoay ngang và xoay dọc điện thoại | PASS    |

Kết quả kiểm tra trên điện thoại: 12/12 PASS.

Kết quả kiểm tra thủ công được ghi nhận riêng, không cộng vào tổng số 258 ca kiểm thử tự động.

### Quá trình phát triển bộ kiểm thử

| Giai đoạn                         | Unit Test | E2E Test | Tổng cộng |
| --------------------------------- | --------: | -------: | --------: |
| 3.6 - Thùng rác và khôi phục      |       112 |       59 |       171 |
| 3.7 - Xem trước tài liệu          |       141 |       76 |       217 |
| 3.7 - Khắc phục lỗi giật chớp PDF |       141 |       82 |       223 |
| 3.8 - Thanh bên và System Mode    |       162 |       96 |       258 |

### Cài đặt trình duyệt kiểm thử

    npx playwright install chromium

### Chạy toàn bộ kiểm thử

    npm run test:all

Lệnh trên thực hiện lần lượt ESLint, Unit Test, E2E Test và Production Build.

### Các lệnh kiểm thử

| Lệnh                | Công dụng                        |
| ------------------- | -------------------------------- |
| npm run lint        | Kiểm tra mã nguồn                |
| npm test            | Chạy Unit Test                   |
| npm run test:watch  | Chạy Unit Test ở chế độ theo dõi |
| npm run test:e2e    | Chạy E2E Test                    |
| npm run test:e2e:ui | Mở giao diện Playwright          |
| npm run test:report | Xem báo cáo kiểm thử             |
| npm run test:all    | Kiểm tra toàn bộ dự án           |
| npm run build       | Build ứng dụng                   |

Lưu ý: Cần dừng máy chủ Vite đang chạy trên cổng 5173 trước khi chạy E2E Test.

### Tích hợp liên tục (CI)

GitHub Actions tự động thực hiện các công việc sau khi push code hoặc tạo Pull Request vào nhánh main:

1. Cài đặt các thư viện cần thiết.
2. Kiểm tra mã nguồn bằng ESLint.
3. Chạy Unit Test bằng Vitest.
4. Cài đặt trình duyệt Chromium.
5. Chạy E2E Test bằng Playwright.
6. Build ứng dụng.
7. Lưu báo cáo kiểm thử.

Bộ kiểm thử frontend mới nhất đã được xác nhận thành công trên Windows và môi trường Linux với Chromium.

Xem lịch sử kiểm thử trên GitHub Actions tại:

https://github.com/K50-LeHoangHuy/EduDrive/actions

Phạm vi kiểm thử hiện tại là frontend, chưa bao gồm backend, xác thực người dùng và lưu trữ đám mây.

## 8. Hạn chế hiện tại

- Đã hoàn thành frontend theo phạm vi giai đoạn 3 nhưng chưa tích hợp backend.
- Chưa kết nối cơ sở dữ liệu.
- Chưa có chức năng đăng nhập và xác thực người dùng.
- Chưa lưu trữ tài liệu thực sự trên đám mây.
- File và thư mục được quản lý tạm thời trong bộ nhớ ứng dụng.
- Dữ liệu tài liệu sẽ mất khi tải lại trang.
- Chưa đồng bộ tài liệu giữa nhiều thiết bị.
- Chưa hỗ trợ tải toàn bộ thư mục dưới dạng ZIP.
- Chưa hỗ trợ xem trực tiếp Word, Excel và PowerPoint.
- Trình xem PDF chưa hỗ trợ tìm kiếm văn bản, chọn văn bản và cuộn liên tục nhiều trang.

Các chức năng xác thực, phân quyền và lưu trữ tài liệu trực tuyến sẽ được bổ sung trong những giai đoạn tiếp theo.

## 9. Lịch sử phát triển

- Phiên bản phát hành gần nhất: v0.1.0.
- Phiên bản chuẩn bị phát hành: v0.2.0.
- Ngày cập nhật: 27/12/2026.
- Trạng thái: Đang phát triển.
- Tiến độ hiện tại: Hoàn thành giai đoạn 3.
- Tiến độ xây dựng chức năng frontend: 100%.
- Kiểm thử tự động: 258/258 PASS.
- Giai đoạn tiếp theo: Xác thực và quản lý người dùng.

Xem chi tiết các thay đổi tại [CHANGELOG.md](CHANGELOG.md).

## 10. Tác giả

**Lê Hoàng Huy**

Dự án cá nhân phục vụ nhu cầu học tập, lưu trữ tài liệu và nâng cao kỹ năng phát triển ứng dụng web.

GitHub: https://github.com/K50-LeHoangHuy
