# Trang đọc bài: "Lạc lối ở tuổi đôi mươi?"

Trang đọc bài dài (Next.js App Router, không cần Tailwind), có thanh tiến độ, chế độ sáng/tối, chỉnh cỡ chữ,
thời gian đọc, mục lục, nút chia sẻ/sao chép liên kết và thẻ OpenGraph cho Facebook/Zalo.

Nội dung là bài cảm nhận tự diễn đạt dựa trên bài của Dan Koe (@thedankoe), có dẫn nguồn và link bài gốc.
Đây KHÔNG phải bản dịch. Nếu muốn đăng bản dịch đầy đủ, hãy xin phép tác giả trước.

## Cấu trúc

```
app/layout.js        metadata, OpenGraph, script theme
app/page.js          trang chính
app/globals.css      giao diện
components/Reader.js tính năng đọc (client)
content/article.js   NỘI DUNG BÀI VIẾT, chỉnh sửa tại đây
public/cover.svg     ảnh bìa minh họa
public/og.png        ảnh khi chia sẻ lên mạng xã hội (1200x630)
```

## Chạy thử

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # kiểm tra build
```

## Đẩy lên GitHub và deploy Vercel

```bash
git init && git add . && git commit -m "init"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```

1. Vào vercel.com, chọn **Add New → Project**, import repo vừa đẩy.
2. Framework tự nhận là Next.js, giữ mặc định rồi bấm **Deploy**.
3. (Tùy chọn) Thêm biến môi trường `NEXT_PUBLIC_SITE_URL` = tên miền chính thức (ví dụ `https://ten-ban.vercel.app`)
   để thẻ OpenGraph dùng đúng URL tuyệt đối.

## Mẹo

- Facebook/Zalo cache ảnh chia sẻ: sau khi đổi ảnh, dùng Sharing Debugger của Facebook để làm mới.
- Muốn thay bài viết: chỉ sửa `content/article.js` (các block `h2`, `p`, `ul`, `quote`, `note`).
