# ChợUni — Chợ đồ cũ sinh viên

Mã nguồn dùng React, Vinext, Vite và Cloudflare Workers. D1 lưu dữ liệu, R2 lưu ảnh người dùng tải lên. Bản xuất gồm ảnh mẫu, font Be Vietnam Pro, giao diện sáng/tối, trang quản trị, ví mô phỏng, chat và các tệp khởi tạo cơ sở dữ liệu.

## Chạy trên máy

Dùng Node.js 24 và npm. Mở terminal trong thư mục chứa package.json.

```sh
npm ci
npm run setup
npm run dev
```

Mở http://127.0.0.1:5173/ hoặc địa chỉ Vite hiển thị. Lệnh setup tạo cơ sở dữ liệu cục bộ và sinh khóa quản trị ngẫu nhiên trong tệp ẩn .dev.vars. Chạy lại setup sẽ giữ khóa cũ. Nếu tệp đã tồn tại nhưng thiếu ADMIN_INVITE_KEY, hãy tự thêm biến đó với giá trị ngẫu nhiên dài ít nhất 24 ký tự.

1. Mở .dev.vars trên máy của bạn và sao chép giá trị ADMIN_INVITE_KEY bên trong dấu nháy.
2. Ở trang chủ chọn **Đăng ký → Có mã quản trị?** và nhập khóa cùng thông tin tài khoản mới. Mỗi cơ sở dữ liệu chỉ có một admin.
3. Mở **/admin** để cấu hình website, tài khoản, CTV, sản phẩm, thông báo, ví ACB demo và hoa hồng.
4. Tạo người bán và người mua riêng để thử giao dịch. Người bán tự đăng ảnh sản phẩm. Tin mẫu chưa gán người bán có nút chat bị khóa. Admin có thể gán người bán khi sửa tin. Tin mẫu chỉ dùng minh họa.

## Đưa mã nguồn lên GitHub

Giải nén trước khi tải lên. Tạo repository trống. Nếu dùng trình duyệt, chọn **Add file → Upload files** và đưa các tệp cùng thư mục con vào sao cho package.json nằm ở thư mục gốc. Nhớ đưa cả .gitignore lên. Đừng tải thư mục sau khi chạy setup bằng cách kéo thả toàn bộ lên web vì có thể kèm tệp bí mật.

Nếu có Git trên máy, chạy các lệnh sau trong thư mục chứa package.json, thay TEN_GITHUB và TEN_REPO bằng tên của bạn.

```sh
git init
git add .
git status --short
git commit -m "Khoi tao ChoUni"
git branch -M main
git remote add origin https://github.com/TEN_GITHUB/TEN_REPO.git
git push -u origin main
```

Kiểm tra danh sách trước khi commit. Luôn giữ riêng .dev.vars, .env, token và thư mục .wrangler. Gói ZIP không kèm tài khoản, mật khẩu, hội thoại, đơn hàng hay ảnh tải lên của website hiện tại.

## Kiểm tra và triển khai

```sh
npm test
npm run build
```

Bộ kiểm tra dùng SQLite trong bộ nhớ và dữ liệu giả lập. Lệnh build tạo Worker ở dist/server và tài nguyên tĩnh ở dist/client. GitHub Pages chỉ phục vụ trang tĩnh nên không chạy được phần đăng nhập, ví và chat của ứng dụng này.

Nếu muốn chạy trên Cloudflare riêng, đăng nhập Wrangler, tạo D1 và R2 trong tài khoản của bạn hoặc dùng tài nguyên sẵn có.

```sh
npx wrangler login
npx wrangler d1 create chouni-db
npx wrangler r2 bucket create chouni-images
```

Sửa database_id trong wrangler.jsonc thành ID D1 vừa tạo. Nếu dùng tên khác, cập nhật database_name và bucket_name, giữ nguyên tên binding DB và BUCKET. Kiểm tra đúng tài khoản, tên Worker và cơ sở dữ liệu đích trước khi chạy lệnh từ xa.

```sh
npx wrangler d1 migrations apply DB --remote --config wrangler.jsonc
npm run deploy
npx wrangler secret put ADMIN_INVITE_KEY --name chouni
```

Nhập khóa ngẫu nhiên riêng cho máy chủ khi Wrangler hỏi. Đăng ký admin trên địa chỉ Worker đã triển khai. Nếu đổi tên Worker trong wrangler.jsonc thì thay chouni tương ứng. Khóa cục bộ không tự chuyển lên máy chủ. Sau khi đăng ký admin, có thể gỡ secret này để đóng đăng ký quản trị.

## Phạm vi bản demo

- Ví, QR ACB, giữ tiền, phí và rút tiền là mô phỏng. QR chỉ chứa thông tin yêu cầu nạp. Không chuyển tiền thật.
- Chat tải phần mới khi cửa sổ đang hiển thị. Trang chủ tải ảnh theo vùng nhìn và hiển thị 16 sản phẩm mỗi lượt.
- Tài nguyên minh họa nằm trong public. Giấy phép phông chữ nằm trong public/fonts. Mã tạo QR trong vendor/uni-qr.mjs giữ thông tin tác giả và giấy phép MIT.
