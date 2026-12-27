# EduDrive

Ứng dụng quản lý và lưu trữ tài liệu trực tuyến dành cho sinh viên.

![Phiên bản](https://img.shields.io/badge/version-0.1.0-blue)
![Trạng thái](https://img.shields.io/badge/status-in%20development-orange)
![Kiểm thử](https://img.shields.io/badge/tests-110%2F110-brightgreen)

## 1. Giới thiệu

EduDrive là dự án cá nhân được xây dựng nhằm hỗ trợ
sinh viên lưu trữ, sắp xếp và quản lý tài liệu học tập
như bài giảng, giáo trình, bài tập và đề thi.

Dự án hướng đến một ứng dụng lưu trữ đám mây đơn giản,
dễ sử dụng, giao diện tối giản và hỗ trợ nhiều thiết bị,
giúp giảm sự phụ thuộc vào bộ nhớ máy tính cá nhân.

Bên cạnh mục đích sử dụng thực tế, dự án còn là cơ hội
để tìm hiểu và thực hành quy trình phát triển một ứng dụng
web từ thiết kế giao diện, xây dựng chức năng, kiểm thử,
tích hợp backend đến triển khai sản phẩm.

## 2. Chức năng

### Đã hoàn thành

- [x] Giao diện thư viện tài liệu cá nhân.
- [x] Giao diện thư viện dùng chung.
- [x] Tạo thư mục và thư mục con.
- [x] Chọn và tải nhiều tài liệu lên giao diện.
- [x] Hỗ trợ kéo thả file.
- [x] Kiểm tra giới hạn dung lượng file.
- [x] Hiển thị tài liệu dạng danh sách và dạng lưới.
- [x] Tìm kiếm tiếng Việt có dấu và không dấu.
- [x] Lọc tài liệu theo định dạng.
- [x] Sắp xếp theo tên, ngày cập nhật và dung lượng.
- [x] Thống kê số lượng và dung lượng tài liệu.
- [x] Menu thao tác bằng nút ba chấm và chuột phải.
- [x] Đổi tên file và thư mục.
- [x] Di chuyển file và thư mục.
- [x] Đánh dấu và bỏ yêu thích.
- [x] Hiển thị tài liệu đã truy cập gần đây.
- [x] Tải tài liệu xuống máy tính.
- [x] Xem thông tin chi tiết tài liệu.
- [x] Chế độ giao diện sáng và tối.
- [x] Ghi nhớ tùy chọn hiển thị.
- [x] Hỗ trợ giao diện trên nhiều kích thước màn hình.

### Chức năng tiếp theo

- [ ] Xóa tài liệu vào thùng rác.
- [ ] Khôi phục tài liệu.
- [ ] Xóa tài liệu vĩnh viễn.
- [ ] Làm trống thùng rác.
- [ ] Xem trước tài liệu PDF.
- [ ] Xem trước hình ảnh.
- [ ] Thu gọn và mở rộng thanh bên.
- [ ] Giao diện theo chế độ hệ thống.
- [ ] Đăng nhập và xác thực người dùng.
- [ ] Kết nối cơ sở dữ liệu.
- [ ] Lưu trữ tài liệu trên đám mây.
- [ ] Quản lý hạn mức lưu trữ.
- [ ] Phân quyền truy cập tài liệu.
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
| ESLint       | Kiểm tra chất lượng mã nguồn            |
| Inter        | Font chữ giao diện                      |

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
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   │   ├── common/
    │   │   │   ├── documents/
    │   │   │   ├── folders/
    │   │   │   └── layout/
    │   │   ├── config/
    │   │   ├── contexts/
    │   │   ├── hooks/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   ├── utils/
    │   │   ├── App.jsx
    │   │   ├── index.css
    │   │   └── main.jsx
    │   ├── package.json
    │   ├── package-lock.json
    │   └── vite.config.js
    ├── .gitignore
    ├── README.md
    └── CHANGELOG.md

## 5. Hướng dẫn cài đặt và chạy dự án

### Yêu cầu môi trường

- Node.js
- npm
- Git

### Cài đặt thư viện

    cd frontend
    npm install

### Chạy ứng dụng

    npm run dev

Truy cập địa chỉ:

http://localhost:5173

### Kiểm tra mã nguồn

    npm run lint

### Build ứng dụng

    npm run build

## 6. Tiến độ phát triển

| Giai đoạn | Nội dung                              | Trạng thái     |
| --------- | ------------------------------------- | -------------- |
| 1         | Khởi tạo dự án và cấu hình môi trường | Hoàn thành     |
| 2         | Thiết kế giao diện tổng thể           | Hoàn thành     |
| 3         | Xây dựng chức năng frontend           | Đang thực hiện |
| 4         | Xác thực và quản lý người dùng        | Chưa thực hiện |
| 5         | Xây dựng backend và cơ sở dữ liệu     | Chưa thực hiện |
| 6         | Tích hợp lưu trữ đám mây              | Chưa thực hiện |
| 7         | Kiểm thử và bảo mật hệ thống          | Chưa thực hiện |
| 8         | Triển khai và hoàn thiện sản phẩm     | Chưa thực hiện |

## 7. Kiểm thử phần mềm

EduDrive sử dụng kiểm thử tự động để đảm bảo các chức năng hoạt động ổn định và hạn chế lỗi hồi quy trong quá trình phát triển.

| Công cụ        | Mục đích                | Kết quả      |
| -------------- | ----------------------- | ------------ |
| Vitest         | Kiểm thử đơn vị         | 112/112 PASS |
| Playwright     | Kiểm thử đầu cuối (E2E) | 59/59 PASS   |
| ESLint         | Kiểm tra mã nguồn       | PASS         |
| Vite           | Đóng gói ứng dụng       | PASS         |
| GitHub Actions | Tích hợp liên tục (CI)  | PASS         |

**Tổng số ca kiểm thử tự động: 171/171 PASS (100%).**

### Chạy kiểm thử

```bash
cd frontend
npm run test:all
```

### Các lệnh kiểm thử

| Lệnh                | Công dụng               |
| ------------------- | ----------------------- |
| npm test            | Chạy Unit Test          |
| npm run test:e2e    | Chạy E2E Test           |
| npm run test:e2e:ui | Mở giao diện Playwright |
| npm run test:report | Xem báo cáo kiểm thử    |
| npm run test:all    | Kiểm tra toàn bộ dự án  |

GitHub Actions tự động kiểm thử và build ứng dụng khi push code hoặc tạo Pull Request vào nhánh main.

Kết quả kiểm thử đã được xác nhận trên Windows và môi trường Ubuntu của GitHub Actions.

Phạm vi kiểm thử hiện tại là frontend, chưa bao gồm backend và lưu trữ đám mây.

## 8. Hạn chế hiện tại

Phiên bản hiện tại đang trong giai đoạn xây dựng frontend,
chưa kết nối với backend và cơ sở dữ liệu.

Tài liệu và thư mục được quản lý tạm thời trong bộ nhớ
của ứng dụng. Khi tải lại trang, dữ liệu tài liệu sẽ mất.

Chức năng xác thực, phân quyền và lưu trữ tài liệu
trực tuyến sẽ được bổ sung trong các giai đoạn tiếp theo.

## 9. Lịch sử phát triển

- Phiên bản hiện tại: v0.1.0.
- Ngày cập nhật: 26/12/2026.
- Trạng thái: Đang phát triển.

Xem chi tiết các thay đổi tại [CHANGELOG.md](CHANGELOG.md).

## 10. Tác giả

**Lê Hoàng Huy**

Dự án cá nhân phục vụ nhu cầu học tập, lưu trữ tài liệu
và nâng cao kỹ năng phát triển ứng dụng web.
