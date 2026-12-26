// DANH SÁCH HÀNG (đang là hàng và giá mẫu).
// Thêm món: chép một dòng, dán xuống dưới rồi sửa. Mỗi món một "ma" riêng, không trùng.
//   gia:  viết liền, không dấu chấm (12000)
//   hinh: hình vẽ có sẵn: vo, so, but, chi, long, giay, bia, kep, thuoc, tay, keo, ho, mau, co, bangkeo
//   anh:  muốn dùng ảnh thật thì bỏ ảnh vào thư mục "anh" rồi thêm  anh: "anh/ten-anh.jpg"
//   hetHang: true  để báo hết hàng
const SAN_PHAM = [
  { ma: "V01", nhom: "Vở và sổ", ten: "Vở 4 ô ly 48 trang", donVi: "quyển", gia: 7000, hinh: "vo" },
  { ma: "V02", nhom: "Vở và sổ", ten: "Vở 4 ô ly 96 trang", donVi: "quyển", gia: 12000, hinh: "vo" },
  { ma: "V03", nhom: "Vở và sổ", ten: "Vở kẻ ngang 200 trang", donVi: "quyển", gia: 20000, hinh: "vo" },
  { ma: "V04", nhom: "Vở và sổ", ten: "Sổ lò xo A5", donVi: "quyển", gia: 25000, hinh: "so" },

  { ma: "B01", nhom: "Bút", ten: "Bút bi xanh 0.5", donVi: "cây", gia: 4000, hinh: "but" },
  { ma: "B02", nhom: "Bút", ten: "Bút gel đen 0.5", donVi: "cây", gia: 8000, hinh: "but" },
  { ma: "B03", nhom: "Bút", ten: "Bút chì gỗ 2B", donVi: "cây", gia: 4000, hinh: "chi" },
  { ma: "B04", nhom: "Bút", ten: "Bút lông bảng", donVi: "cây", gia: 9000, hinh: "long" },
  { ma: "B05", nhom: "Bút", ten: "Bút dạ quang vàng", donVi: "cây", gia: 10000, hinh: "long" },

  { ma: "G01", nhom: "Giấy", ten: "Giấy A4 70gsm, 500 tờ", donVi: "ram", gia: 72000, hinh: "giay" },
  { ma: "G02", nhom: "Giấy", ten: "Giấy A4 80gsm, 500 tờ", donVi: "ram", gia: 85000, hinh: "giay" },
  { ma: "G03", nhom: "Giấy", ten: "Giấy ghi chú 3x3 inch", donVi: "xấp", gia: 9000, hinh: "giay" },

  { ma: "F01", nhom: "Bìa và kẹp", ten: "Bìa nút A4", donVi: "cái", gia: 4000, hinh: "bia" },
  { ma: "F02", nhom: "Bìa và kẹp", ten: "Bìa còng 7cm", donVi: "cái", gia: 45000, hinh: "bia" },
  { ma: "F03", nhom: "Bìa và kẹp", ten: "Kẹp giấy", donVi: "hộp", gia: 5000, hinh: "kep" },

  { ma: "D01", nhom: "Đồ dùng học sinh", ten: "Thước kẻ 20cm", donVi: "cây", gia: 5000, hinh: "thuoc" },
  { ma: "D02", nhom: "Đồ dùng học sinh", ten: "Gôm tẩy trắng", donVi: "cục", gia: 5000, hinh: "tay" },
  { ma: "D03", nhom: "Đồ dùng học sinh", ten: "Kéo học sinh", donVi: "cây", gia: 15000, hinh: "keo" },
  { ma: "D04", nhom: "Đồ dùng học sinh", ten: "Hồ khô", donVi: "thỏi", gia: 8000, hinh: "ho" },
  { ma: "D05", nhom: "Đồ dùng học sinh", ten: "Băng keo trong", donVi: "cuộn", gia: 12000, hinh: "bangkeo" },

  { ma: "H01", nhom: "Đồ vẽ", ten: "Bút sáp 12 màu", donVi: "hộp", gia: 25000, hinh: "mau" },
  { ma: "H02", nhom: "Đồ vẽ", ten: "Màu nước 12 màu", donVi: "hộp", gia: 45000, hinh: "mau" },
  { ma: "H03", nhom: "Đồ vẽ", ten: "Bộ cọ vẽ 6 cây", donVi: "bộ", gia: 35000, hinh: "co" },
];
