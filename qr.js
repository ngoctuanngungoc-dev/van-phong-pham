// Tạo mã QR ngay trên máy khách, không gửi thông tin đơn cho dịch vụ nào khác.

// Chuỗi chữ -> bảng ô đen/trắng (QR chuẩn, mức sửa lỗi M, phiên bản 1 đến 10).
function taoQR(chu) {
  const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26]; // số byte sửa lỗi mỗi khối
  const KHOI = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5]; // số khối
  const TONG = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346]; // tổng số byte
  const CANH = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

  const data = new TextEncoder().encode(chu);
  let v = 1;
  while (v <= 10 && 4 + (v < 10 ? 8 : 16) + data.length * 8 > (TONG[v] - ECC[v] * KHOI[v]) * 8) v++;
  if (v > 10) throw new Error("Nội dung quá dài để tạo mã QR");
  const n = 17 + 4 * v, sucChua = TONG[v] - ECC[v] * KHOI[v];

  // Dữ liệu
  const bits = [];
  const them = (so, dai) => { for (let i = dai - 1; i >= 0; i--) bits.push((so >> i) & 1); };
  them(4, 4);
  them(data.length, v < 10 ? 8 : 16);
  data.forEach((b) => them(b, 8));
  them(0, Math.min(4, sucChua * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  for (let p = 0xec; bits.length < sucChua * 8; p ^= 0xec ^ 0x11) them(p, 8);
  const bytes = [];
  for (let i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8).join(""), 2));

  // Sửa lỗi Reed-Solomon
  const nhan = (x, y) => {
    let z = 0;
    for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; }
    return z;
  };
  const chia = new Array(ECC[v]).fill(0);
  chia[ECC[v] - 1] = 1;
  for (let i = 0, goc = 1; i < ECC[v]; i++, goc = nhan(goc, 2))
    for (let j = 0; j < ECC[v]; j++) {
      chia[j] = nhan(chia[j], goc);
      if (j + 1 < ECC[v]) chia[j] ^= chia[j + 1];
    }
  const du = (d) => {
    const r = new Array(ECC[v]).fill(0);
    d.forEach((b) => { const f = b ^ r.shift(); r.push(0); chia.forEach((c, i) => { r[i] ^= nhan(c, f); }); });
    return r;
  };
  const khoiDL = [], khoiSL = [];
  const ngan = Math.floor(sucChua / KHOI[v]), soNgan = KHOI[v] - (sucChua % KHOI[v]);
  for (let i = 0, k = 0; i < KHOI[v]; i++) {
    const d = bytes.slice(k, k += ngan + (i < soNgan ? 0 : 1));
    khoiDL.push(d); khoiSL.push(du(d));
  }
  const cuoi = [];
  for (let i = 0; i <= ngan; i++) khoiDL.forEach((d) => { if (i < d.length) cuoi.push(d[i]); });
  for (let i = 0; i < ECC[v]; i++) khoiSL.forEach((d) => cuoi.push(d[i]));

  // Các hoa văn cố định
  const o = Array.from({ length: n }, () => new Array(n).fill(false));
  const giu = Array.from({ length: n }, () => new Array(n).fill(false));
  const dat = (x, y, den) => { o[y][x] = !!den; giu[y][x] = true; };
  for (let i = 0; i < n; i++) { dat(6, i, i % 2 === 0); dat(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]])
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx, y = cy + dy, k = Math.max(Math.abs(dx), Math.abs(dy));
      if (x >= 0 && x < n && y >= 0 && y < n) dat(x, y, k !== 2 && k !== 4);
    }
  const c = CANH[v], het = c.length - 1;
  c.forEach((cx, i) => c.forEach((cy, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === het) || (i === het && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++)
      dat(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }));
  const dinhDang = (mat) => {
    let r = mat;
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((mat << 10) | r) ^ 0x5412, bit = (i) => (b >>> i) & 1;
    for (let i = 0; i <= 5; i++) dat(8, i, bit(i));
    dat(8, 7, bit(6)); dat(8, 8, bit(7)); dat(7, 8, bit(8));
    for (let i = 9; i < 15; i++) dat(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) dat(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) dat(8, n - 15 + i, bit(i));
    dat(8, n - 8, 1);
  };
  dinhDang(0);
  if (v >= 7) {
    let r = v;
    for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
    const b = (v << 12) | r;
    for (let i = 0; i < 18; i++) {
      const a = n - 11 + (i % 3), d = Math.floor(i / 3);
      dat(a, d, (b >>> i) & 1); dat(d, a, (b >>> i) & 1);
    }
  }

  // Rải dữ liệu theo đường zích zắc
  let i = 0;
  for (let phai = n - 1; phai >= 1; phai -= 2) {
    if (phai === 6) phai = 5;
    for (let dem = 0; dem < n; dem++) for (let j = 0; j < 2; j++) {
      const x = phai - j, y = ((phai + 1) & 2) === 0 ? n - 1 - dem : dem;
      if (!giu[y][x] && i < cuoi.length * 8) { o[y][x] = !!((cuoi[i >> 3] >>> (7 - (i & 7))) & 1); i++; }
    }
  }

  // Thử 8 kiểu phủ, lấy kiểu dễ quét nhất
  const PHU = [
    (x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3),
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2,
  ];
  const phu = (m) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!giu[y][x] && PHU[m](x, y) === 0) o[y][x] = !o[y][x]; };
  const diem = () => {
    let d = 0, den = 0;
    const cot = o.map((_, x) => o.map((h) => h[x]));
    for (const h of [...o, ...cot]) {
      const s = h.map(Number).join("");
      for (const m of s.match(/0{5,}|1{5,}/g) || []) d += m.length - 2;
      d += 40 * (s.match(/(?=00001011101|10111010000)/g) || []).length;
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      den += o[y][x];
      if (x && y && o[y][x] === o[y - 1][x] && o[y][x] === o[y][x - 1] && o[y][x] === o[y - 1][x - 1]) d += 3;
    }
    return d + 10 * Math.floor(Math.abs((den * 100) / (n * n) - 50) / 5);
  };
  let tot = 0, thap = Infinity;
  for (let m = 0; m < 8; m++) {
    phu(m); dinhDang(m);
    const d = diem();
    if (d < thap) { thap = d; tot = m; }
    phu(m);
  }
  phu(tot); dinhDang(tot);
  return o;
}

// Vẽ QR lên canvas, chừa viền trắng 4 ô để máy quét nhận ra.
function veQR(canvas, chu, oPx = 8) {
  const o = taoQR(chu), n = o.length + 8, g = canvas.getContext("2d");
  canvas.width = canvas.height = n * oPx;
  g.fillStyle = "#fff"; g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = "#000";
  o.forEach((h, y) => h.forEach((den, x) => { if (den) g.fillRect((x + 4) * oPx, (y + 4) * oPx, oPx, oPx); }));
}

const MA_NGAN_HANG = {
  vietcombank: "970436", vietinbank: "970415", bidv: "970418", agribank: "970405", techcombank: "970407",
  mb: "970422", acb: "970416", vpbank: "970432", tpbank: "970423", sacombank: "970403",
  vib: "970441", hdbank: "970437", shb: "970443", msb: "970426", ocb: "970448",
};

// Nội dung QR chuyển khoản theo chuẩn VietQR. noiDung chỉ dùng chữ không dấu và số.
function chuoiVietQR(maNganHang, soTaiKhoan, soTien, noiDung) {
  const o = (ma, gt) => ma + String(gt.length).padStart(2, "0") + gt;
  const s = o("00", "01") + o("01", "12") +
    o("38", o("00", "A000000727") + o("01", o("00", maNganHang) + o("01", soTaiKhoan)) + o("02", "QRIBFTTA")) +
    o("53", "704") + o("54", String(soTien)) + o("58", "VN") + o("62", o("08", noiDung)) + "6304";
  let crc = 0xffff;
  for (const k of s) {
    crc ^= k.charCodeAt(0) << 8;
    for (let i = 0; i < 8; i++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  return s + crc.toString(16).toUpperCase().padStart(4, "0");
}
