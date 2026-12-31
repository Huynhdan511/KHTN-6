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
    { id: "ontap", ten: "Ôn tập học kì 1", icon: "🔬", mau: "#e4572e"},
     
     { id: "c1", ten: "Chương I. Mở đầu về Khoa học tự nhiên", icon: "🔬", mau: "#e4572e",
      bai: [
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

  /* type: "thi-nghiem" hoặc "tro-choi" */
   sims: [
       {
         id: "racer-khtn6",
         chuong: "ontap",
         ten: "Racer KHTN 6",
         type: "tro-choi",
         file: "sims/ontap/vat-li-racer-khtn6-game.html",
         mota: "Trò chơi tương tác ôn tập kiến thức trọng tâm học kì 1."
       },
      {
         id: "TN bien dang cua lo xo",
         chuong: "c8",
         baiId: "b42",
         ten: "Thí nghiệm Biến dạng của lò xo",
         type: "thi-nghiem",
         file: "sims/c8-luc-trong-doi-song/b42-bien-dang-cua-lo-xo/TN_Biendangloxo_3D.html",
         mota: "Thí nghiệm H42.2/Tr 152 Đặc điểm biến dạng của lò xo ."
       },
      {
         id: "Mario-KHTN6",
         chuong: "ontap",
         ten: "Mario KHTN 6",
         type: "tro-choi",
         file: "sims/ontap/Mario-KHTN-6.html",
         mota: "Trò chơi tương tác ôn tập kiến thức trọng tâm học kì 1."
       }
  ]
};
