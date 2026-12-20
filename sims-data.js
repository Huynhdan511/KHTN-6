/* =====================================================
   DANH MỤC MÔ PHỎNG – KHTN 6 (Kết nối tri thức)
   - Thứ tự chương và bài trên web = thứ tự các dòng bên dưới.
   - Thêm mô phỏng mới: tải file .html vào thư mục của bài trong sims/,
     rồi thêm một khối vào mảng "sims" ở cuối file.
   - "chuong" là id chương (c1, c2, ...), "baiId" là id bài (b1, b2, ...).
   - Muốn ẩn một chương chưa dùng đến: xoá cả dòng chương đó trong "chapters".
   ===================================================== */
window.KHTN = {
  siteTitle: "Phòng thí nghiệm ảo KHTN 6",

  chapters: [
    { id: "ontap", ten: "ONTAP", icon: "🔬", mau: "#e4572e",
      bai: [
        { id: "hk1", ten: "Ôn tập học kì 1" }
      ] },
     { id: "c1", ten: "Chương I. Mở đầu về Khoa học tự nhiên", icon: "🔬", mau: "#e4572e",
      bai: [
        { id: "b1", ten: "Bài 1. Giới thiệu về Khoa học tự nhiên" },
        { id: "b2", ten: "Bài 2. An toàn trong phòng thực hành" },
        { id: "b3", ten: "Bài 3. Sử dụng kính lúp" },
        { id: "b4", ten: "Bài 4. Sử dụng kính hiển vi quang học" },
        { id: "b5", ten: "Bài 5. Đo chiều dài" },
        { id: "b6", ten: "Bài 6. Đo khối lượng" },
        { id: "b7", ten: "Bài 7. Đo thời gian" },
        { id: "b8", ten: "Bài 8. Đo nhiệt độ" }
      ] },

    { id: "c2", ten: "Chương II. Chất quanh ta", icon: "⚗️", mau: "#f3a712",
      bai: [
        { id: "b9", ten: "Bài 9. Sự đa dạng của chất" },
        { id: "b10", ten: "Bài 10. Các thể của chất và sự chuyển thể" },
        { id: "b11", ten: "Bài 11. Oxygen. Không khí" }
      ] },

    { id: "c3", ten: "Chương III. Một số vật liệu, nguyên liệu, nhiên liệu, lương thực - thực phẩm thông dụng", icon: "🧱", mau: "#29a8ab",
      bai: [
        { id: "b12", ten: "Bài 12. Một số vật liệu" },
        { id: "b13", ten: "Bài 13. Một số nguyên liệu" },
        { id: "b14", ten: "Bài 14. Một số nhiên liệu" },
        { id: "b15", ten: "Bài 15. Một số lương thực, thực phẩm" }
      ] },

    { id: "c4", ten: "Chương IV. Hỗn hợp. Tách chất ra khỏi hỗn hợp", icon: "🧪", mau: "#4b7bec",
      bai: [
        { id: "b16", ten: "Bài 16. Hỗn hợp các chất" },
        { id: "b17", ten: "Bài 17. Tách các chất khỏi hỗn hợp" }
      ] },

    { id: "c5", ten: "Chương V. Tế bào", icon: "🦠", mau: "#8854d0",
      bai: [
        { id: "b18", ten: "Bài 18. Tế bào - Đơn vị cơ bản của sự sống" },
        { id: "b19", ten: "Bài 19. Cấu tạo và chức năng các thành phần của tế bào" },
        { id: "b20", ten: "Bài 20. Sự lớn lên và sinh sản của tế bào" },
        { id: "b21", ten: "Bài 21. Thực hành: Quan sát và phân biệt một số loại tế bào" }
      ] },

    { id: "c6", ten: "Chương VI. Từ tế bào tới cơ thể", icon: "🧬", mau: "#eb3b5a",
      bai: [
        { id: "b22", ten: "Bài 22. Cơ thể sinh vật" },
        { id: "b23", ten: "Bài 23. Tổ chức cơ thể đa bào" },
        { id: "b24", ten: "Bài 24. Thực hành: Quan sát và mô tả cơ thể đơn bào và cơ thể đa bào" }
      ] },

    { id: "c7", ten: "Chương VII. Đa dạng thế giới sống", icon: "🌿", mau: "#fa8231",
      bai: [
        { id: "b25", ten: "Bài 25. Hệ thống phân loại sinh vật" },
        { id: "b26", ten: "Bài 26. Khóa lưỡng phân" },
        { id: "b27", ten: "Bài 27. Vi khuẩn" },
        { id: "b28", ten: "Bài 28. Thực hành: Làm sữa chua và quan sát vi khuẩn" },
        { id: "b29", ten: "Bài 29. Virus" },
        { id: "b30", ten: "Bài 30. Nguyên sinh vật" },
        { id: "b31", ten: "Bài 31. Thực hành: Quan sát nguyên sinh vật" },
        { id: "b32", ten: "Bài 32. Nấm" },
        { id: "b33", ten: "Bài 33. Thực hành: Quan sát các loại nấm" },
        { id: "b34", ten: "Bài 34. Thực vật" },
        { id: "b35", ten: "Bài 35. Thực hành: Quan sát và phân biệt một số nhóm thực vật" },
        { id: "b36", ten: "Bài 36. Động vật" },
        { id: "b37", ten: "Bài 37. Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên" },
        { id: "b38", ten: "Bài 38. Đa dạng sinh học" },
        { id: "b39", ten: "Bài 39. Tìm hiểu sinh vật ngoài thiên nhiên" }
      ] },

    { id: "c8", ten: "Chương VIII. Lực trong đời sống", icon: "💪", mau: "#20bf6b",
      bai: [
        { id: "b40", ten: "Bài 40. Lực là gì?" },
        { id: "b41", ten: "Bài 41. Biểu diễn lực" },
        { id: "b42", ten: "Bài 42. Biến dạng của lò xo" },
        { id: "b43", ten: "Bài 43. Trọng lượng. Lực hấp dẫn" },
        { id: "b44", ten: "Bài 44. Lực ma sát" },
        { id: "b45", ten: "Bài 45. Lực cản của nước" }
      ] },

    { id: "c9", ten: "Chương IX. Năng lượng", icon: "⚡", mau: "#d6336c",
      bai: [
        { id: "b46", ten: "Bài 46. Năng lượng và sự truyền năng lượng" },
        { id: "b47", ten: "Bài 47. Một số dạng năng lượng" },
        { id: "b48", ten: "Bài 48. Sự chuyển hóa năng lượng" },
        { id: "b49", ten: "Bài 49. Năng lượng hao phí" },
        { id: "b50", ten: "Bài 50. Năng lượng tái tạo" },
        { id: "b51", ten: "Bài 51. Tiết kiệm năng lượng" }
      ] },

    { id: "c10", ten: "Chương X. Trái Đất và bầu trời", icon: "🌍", mau: "#2d9cdb",
      bai: [
        { id: "b52", ten: "Bài 52. Chuyển động nhìn thấy của Mặt Trời. Thiên thể" },
        { id: "b53", ten: "Bài 53. Mặt Trăng" },
        { id: "b54", ten: "Bài 54. Hệ Mặt Trời" },
        { id: "b55", ten: "Bài 55. Ngân Hà" }
      ] }
  ],

  /* type: "thi-nghiem" hoặc "tro-choi"
     Mẫu một khối (copy, dán vào trong mảng sims, sửa lại; mỗi khối kết thúc bằng dấu phẩy):
       {
         id: "ten-khong-dau",
         chuong: "c8",
         baiId: "b42",
         ten: "Tên mô phỏng",
         type: "thi-nghiem",
         file: "sims/duong-dan-thu-muc-bai/Tenfile.html",
         mota: "Mô tả ngắn một dòng."
       },
       {
         id: "racer-khtn6",
         chuong: "ONTAP",
         baiId: "ontap",
         ten: "Racer KHTN 6",
         type: "thi-nghiem",
         file: "sims/ONTAP/vat-li-racer-khtn6-game.html",
         mota: "Ôn tập HK1 thông qua trò chơi."
       },
  */
  sims: [
  ]
};
