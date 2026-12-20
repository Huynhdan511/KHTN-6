# Phòng thí nghiệm ảo KHTN 6

Website tĩnh, không cần đăng nhập, không cần máy chủ. Mô phỏng và trò chơi được nhóm theo chương, bài.

## Cấu trúc thư mục

```
/
├── index.html        giao diện (không cần sửa)
├── config.js         mã GoatCounter và đường dẫn nhận đánh giá (điền một lần)
├── sims-data.js      DANH MỤC chương + bài  ← file bạn sửa khi thêm mô phỏng
├── manifest.json     cho phép cài về điện thoại như ứng dụng
├── sw.js             lưu cache, xem lại khi mạng yếu
├── icon.svg
└── sims/             ← các file .html mô phỏng, xếp theo chương, bài
    └── c1-ten-chuong/
        └── b1-ten-bai/
            └── Tenfile.html
```

## Quy ước đặt tên thư mục

- Chỉ dùng chữ thường không dấu, số và dấu gạch ngang, không có dấu cách.
- Thư mục chương: `c` + số chương + tên rút gọn. Thư mục bài: `b` + số bài + tên rút gọn.
- Đường dẫn trong dòng `file:` của `sims-data.js` phải giống từng ký tự với thư mục và tên file thật (phân biệt chữ hoa, chữ thường).

## Thêm một mô phỏng mới

1. Tải file `.html` vào đúng thư mục bài trên GitHub (Add file → Upload files).
2. Mở `sims-data.js`, thêm một khối vào mảng `sims`:

```js
{
  id: "ten-bai",
  chuong: "c1",             // id chương, xem phần chapters ở đầu file
  baiId: "b1",              // id bài, xem phần bai của chương
  ten: "Tên mô phỏng",
  type: "thi-nghiem",       // hoặc "tro-choi"
  file: "sims/c1-ten-chuong/b1-ten-bai/Tenfile.html",
  mota: "Mô tả ngắn một dòng."
},
```

3. Commit lên GitHub, vài phút sau web tự cập nhật. Nhấn Ctrl + F5 để xem.

## Đưa lên mạng bằng GitHub Pages

1. Tạo repository mới tên `KHTN6` (Public).
2. Tải các file trong thư mục gốc và thư mục `sims` lên (Add file → Upload files), rồi Commit.
3. Settings → Pages → Source: Deploy from a branch → nhánh `main`, thư mục `/ (root)` → Save.
4. Địa chỉ website: `https://<tên-tài-khoản>.github.io/KHTN6/`.

## Đánh giá và thống kê

Điền hai dòng trong `config.js`: `ratingUrl` (đường dẫn Apps Script nhận phiếu đánh giá, nên tạo một bảng tính Google riêng cho KHTN 6) và `gcCode` (tên đăng ký GoatCounter) nếu muốn thống kê truy cập.
