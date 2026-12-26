// DANH SÁCH HÀNG (đang là hàng và giá mẫu).
// Thêm món: chép một dòng, dán xuống dưới rồi sửa. Mỗi món một "ma" riêng, không trùng.
//   gia:  viết liền, không dấu chấm (12000)
//   hinh: hình vẽ có sẵn: vo, so, but, chi, long, giay, bia, kep, thuoc, tay, keo, ho, mau, co, bangkeo
//   anh:  muốn dùng ảnh thật thì bỏ ảnh vào thư mục "anh" rồi thêm  anh: "anh/ten-anh.jpg"
//   giaCu: giá trước khi giảm, có thì món hiện ở mục khuyến mãi
//   moTa: các dòng mô tả ở trang riêng của món
//   hetHang: true  để báo hết hàng
const SAN_PHAM = [
  { ma: "V01", nhom: "Vở và sổ", ten: "Vở 4 ô ly 48 trang", donVi: "quyển", gia: 7000, hinh: "vo", moTa: ["Kẻ 4 ô ly", "48 trang"] },
  { ma: "V02", nhom: "Vở và sổ", ten: "Vở 4 ô ly 96 trang", donVi: "quyển", gia: 12000, hinh: "vo", giaCu: 14000, moTa: ["Kẻ 4 ô ly", "96 trang"] },
  { ma: "V03", nhom: "Vở và sổ", ten: "Vở kẻ ngang 200 trang", donVi: "quyển", gia: 20000, hinh: "vo", moTa: ["Kẻ ngang", "200 trang"] },
  { ma: "V04", nhom: "Vở và sổ", ten: "Sổ lò xo A5", donVi: "quyển", gia: 25000, hinh: "so", moTa: ["Khổ A5", "Gáy lò xo, lật phẳng"] },

  { ma: "B01", nhom: "Bút", ten: "Bút bi xanh 0.5", donVi: "cây", gia: 4000, hinh: "but", moTa: ["Mực xanh", "Ngòi 0.5mm"] },
  { ma: "B02", nhom: "Bút", ten: "Bút gel đen 0.5", donVi: "cây", gia: 8000, hinh: "but", giaCu: 10000, moTa: ["Mực gel đen", "Ngòi 0.5mm"] },
  { ma: "B03", nhom: "Bút", ten: "Bút chì gỗ 2B", donVi: "cây", gia: 4000, hinh: "chi", moTa: ["Ruột 2B", "Thân gỗ"] },
  { ma: "B04", nhom: "Bút", ten: "Bút lông bảng", donVi: "cây", gia: 9000, hinh: "long", moTa: ["Dùng cho bảng trắng"] },
  { ma: "B05", nhom: "Bút", ten: "Bút dạ quang vàng", donVi: "cây", gia: 10000, hinh: "long", moTa: ["Màu vàng", "Dùng để tô dòng cần nhớ"] },

  { ma: "G01", nhom: "Giấy", ten: "Giấy A4 70gsm, 500 tờ", donVi: "ram", gia: 72000, hinh: "giay", giaCu: 79000, moTa: ["Khổ A4, 70gsm", "500 tờ một ram"] },
  { ma: "G02", nhom: "Giấy", ten: "Giấy A4 80gsm, 500 tờ", donVi: "ram", gia: 85000, hinh: "giay", moTa: ["Khổ A4, 80gsm", "500 tờ một ram"] },
  { ma: "G03", nhom: "Giấy", ten: "Giấy ghi chú 3x3 inch", donVi: "xấp", gia: 9000, hinh: "giay", moTa: ["Khổ 3x3 inch", "Có keo dán sẵn"] },

  { ma: "F01", nhom: "Bìa và kẹp", ten: "Bìa nút A4", donVi: "cái", gia: 4000, hinh: "bia", moTa: ["Đựng vừa giấy A4", "Có nút bấm"] },
  { ma: "F02", nhom: "Bìa và kẹp", ten: "Bìa còng 7cm", donVi: "cái", gia: 45000, hinh: "bia", moTa: ["Gáy 7cm", "Lưu hồ sơ khổ A4"] },
  { ma: "F03", nhom: "Bìa và kẹp", ten: "Kẹp giấy", donVi: "hộp", gia: 5000, hinh: "kep", moTa: ["Bán theo hộp"] },

  { ma: "D01", nhom: "Đồ dùng học sinh", ten: "Thước kẻ 20cm", donVi: "cây", gia: 5000, hinh: "thuoc", moTa: ["Dài 20cm"] },
  { ma: "D02", nhom: "Đồ dùng học sinh", ten: "Gôm tẩy trắng", donVi: "cục", gia: 5000, hinh: "tay", moTa: ["Màu trắng"] },
  { ma: "D03", nhom: "Đồ dùng học sinh", ten: "Kéo học sinh", donVi: "cây", gia: 15000, hinh: "keo", giaCu: 18000, moTa: ["Cỡ dành cho học sinh"] },
  { ma: "D04", nhom: "Đồ dùng học sinh", ten: "Hồ khô", donVi: "thỏi", gia: 8000, hinh: "ho", moTa: ["Dạng thỏi, vặn để dùng"] },
  { ma: "D05", nhom: "Đồ dùng học sinh", ten: "Băng keo trong", donVi: "cuộn", gia: 12000, hinh: "bangkeo", moTa: ["Loại trong suốt"] },

  { ma: "H01", nhom: "Đồ vẽ", ten: "Bút sáp 12 màu", donVi: "hộp", gia: 25000, hinh: "mau", giaCu: 30000, moTa: ["12 màu một hộp"] },
  { ma: "H02", nhom: "Đồ vẽ", ten: "Màu nước 12 màu", donVi: "hộp", gia: 45000, hinh: "mau", moTa: ["12 màu một hộp"] },
  { ma: "H03", nhom: "Đồ vẽ", ten: "Bộ cọ vẽ 6 cây", donVi: "bộ", gia: 35000, hinh: "co", moTa: ["6 cây một bộ"] },
];
