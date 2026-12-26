const $ = (id) => document.getElementById(id);
const tien = (n) => n.toLocaleString("vi-VN") + "đ";
const esc = (s) => String(s).replace(/[&<>"']/g, (k) => `&#${k.charCodeAt(0)};`);
const khongDau = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const duongDan = (s) => khongDau(s).replace(/[^a-z0-9]+/g, "-");
const doc = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const luu = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const GOC = new URL("../", document.currentScript.src).href; // thư mục gốc của web, nơi có thư mục "anh"
const S = CUA_HANG, ZALO = (S.zalo || "").replace(/\D/g, ""), DT = (S.dienThoai || "").replace(/[^\d+]/g, "");
const NHOM = [...new Set(SAN_PHAM.map((p) => p.nhom))];
const tim = (ma) => SAN_PHAM.find((p) => p.ma === ma && !p.hetHang);

let gio = {}; // { mã món: số lượng }
for (const [ma, sl] of Object.entries(doc("moi-gio") || doc("gio") || {})) if (tim(ma) && Number.isInteger(sl) && sl > 0 && sl <= 999) gio[ma] = sl;
let cacDon = doc("moi-don") || [doc("don")].filter(Boolean); // gồm cả đơn đặt ở bản cũ; đơn đã đặt trên máy này, mới nhất trước
let don = null;
let sap = "";

// ---------- Mảnh ghép ----------
const hinh = (p) => p.anh ? `<img src="${esc(GOC + p.anh)}" alt="" loading="lazy">` : `<svg viewBox="0 0 64 64" aria-hidden="true">${HINH[p.hinh] || HINH.vo}</svg>`;
const gia = (p) => `<p class="tien"><b>${tien(p.gia)}</b>/${esc(p.donVi)}${p.giaCu > p.gia ? ` <s>${tien(p.giaCu)}</s>` : ""}</p>`;
const giam = (p) => p.giaCu > p.gia ? `<span class="giam">Giảm ${Math.round((1 - p.gia / p.giaCu) * 100)}%</span>` : "";

function nutSL(p) {
  const sl = gio[p.ma], ma = esc(p.ma), ten = esc(p.ten);
  if (!sl) return `<button type="button" class="them" data-ma="${ma}" data-buoc="1" aria-label="Thêm ${ten}">Thêm</button>`;
  return `<div class="sl"><button type="button" data-ma="${ma}" data-buoc="-1" aria-label="Bớt ${ten}">−</button>
    <input data-ma="${ma}" inputmode="numeric" value="${sl}" aria-label="Số lượng ${ten}">
    <button type="button" data-ma="${ma}" data-buoc="1" aria-label="Thêm ${ten}">+</button></div>`;
}

const the = (p) => `<li>${giam(p)}<a href="#mon-${esc(p.ma)}"><span class="hinh">${hinh(p)}</span><h3>${esc(p.ten)}</h3></a>
  <p class="ma">Mã: ${esc(p.ma)}</p>${gia(p)}${p.hetHang ? `<span class="het">Hết hàng</span>` : `<div data-o="${esc(p.ma)}">${nutSL(p)}</div>`}</li>`;
const ke = (ds, lop = "") => `<ul class="ke ${lop}">${ds.map(the).join("")}</ul>`;
const duong = (...muc) => `<nav class="duong" aria-label="Bạn đang ở"><a href="#">Trang chủ</a>${muc.map((m) => ` / ${m}`).join("")}</nav>`;

// ---------- Các trang ----------
function trangChu() {
  const km = SAN_PHAM.filter((p) => p.giaCu > p.gia);
  return `<section class="banner"><div class="khung">
      <div class="banner-chu"><h1>Đủ đồ cho lớp học và văn phòng</h1><p>${esc(S.loiChao)}</p>
        <a class="nut chinh" href="#tat-ca">Xem tất cả hàng</a></div>
      <div class="do" aria-hidden="true">${["vo", "but", "mau", "thuoc", "so", "keo"].map((h) => `<svg viewBox="0 0 64 64">${HINH[h]}</svg>`).join("")}</div>
    </div></section>` +
    (km.length ? `<section class="muc"><div class="muc-dau"><h2>Đang khuyến mãi</h2><div class="lat">
      <button type="button" data-lat="-1" aria-label="Xem món trước">‹</button><button type="button" data-lat="1" aria-label="Xem món sau">›</button></div></div>${ke(km, "ngang")}</section>` : "") +
    NHOM.map((n) => `<section class="muc"><div class="muc-dau"><h2>${esc(n)}</h2><a href="#nhom-${duongDan(n)}">Xem cả nhóm</a></div>
      ${ke(SAN_PHAM.filter((p) => p.nhom === n).slice(0, 5))}</section>`).join("");
}

function trangDS(ten, ds, nhom) {
  const kieu = { re: (a, b) => a.gia - b.gia, dat: (a, b) => b.gia - a.gia, ten: (a, b) => a.ten.localeCompare(b.ten, "vi") }[sap];
  const xep = kieu ? [...ds].sort(kieu) : ds;
  const o = (gt, chu) => `<option value="${gt}"${sap === gt ? " selected" : ""}>${chu}</option>`;
  return duong(esc(ten)) + `<div class="hai-cot"><nav class="ben" aria-label="Danh mục"><h2>Danh mục</h2>
      <a href="#tat-ca"${nhom === "" ? ' aria-current="page"' : ""}>Tất cả <span>${SAN_PHAM.length}</span></a>
      ${NHOM.map((n) => `<a href="#nhom-${duongDan(n)}"${n === nhom ? ' aria-current="page"' : ""}>${esc(n)} <span>${SAN_PHAM.filter((p) => p.nhom === n).length}</span></a>`).join("")}</nav>
    <section><div class="muc-dau"><h1 class="nho-h1">${esc(ten)}</h1><label class="sap">Xếp theo <select id="sap">
      ${o("", "Mặc định")}${o("re", "Giá thấp trước")}${o("dat", "Giá cao trước")}${o("ten", "Tên A đến Z")}</select></label></div>
      ${xep.length ? ke(xep) : `<p class="trong">Không có món nào khớp. Thử từ ngắn hơn, ví dụ “bút” hoặc “giấy”.</p>`}</section></div>`;
}

function trangMon(p) {
  const cung = SAN_PHAM.filter((x) => x.nhom === p.nhom && x !== p).slice(0, 5);
  return duong(`<a href="#nhom-${duongDan(p.nhom)}">${esc(p.nhom)}</a>`, esc(p.ten)) + `<div class="mon-lon">
    <div class="mon-hinh">${giam(p)}${hinh(p)}</div>
    <div><h1>${esc(p.ten)}</h1><p class="ma">Mã: ${esc(p.ma)}</p>
      <p>Tình trạng: ${p.hetHang ? `<span class="het">Hết hàng</span>` : `<span class="con">Còn hàng</span>`}</p>${gia(p)}
      ${p.moTa ? `<ul>${p.moTa.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      ${p.hetHang ? "" : `<div class="mua"><div class="sl"><button type="button" data-chon="-1" aria-label="Bớt">−</button>
        <input id="chonSL" inputmode="numeric" value="1" aria-label="Số lượng"><button type="button" data-chon="1" aria-label="Tăng">+</button></div>
        <button type="button" class="nut phu" data-mua="${esc(p.ma)}">Thêm vào giỏ</button>
        <button type="button" class="nut chinh" data-mua="${esc(p.ma)}" data-ngay="1">Mua ngay</button></div>`}</div></div>
    ${cung.length ? `<section class="muc"><div class="muc-dau"><h2>Cùng nhóm</h2></div>${ke(cung)}</section>` : ""}`;
}

function veTrang() {
  const h = decodeURIComponent(location.hash.slice(1));
  const nhom = NHOM.find((n) => h === "nhom-" + duongDan(n)), mon = SAN_PHAM.find((p) => h === "mon-" + p.ma);
  let html, ten = "";
  if (mon) { html = trangMon(mon); ten = mon.ten; }
  else if (nhom) { html = trangDS(nhom, SAN_PHAM.filter((p) => p.nhom === nhom), nhom); ten = nhom; }
  else if (h === "tat-ca") { html = trangDS("Tất cả hàng", SAN_PHAM, ""); ten = "Tất cả hàng"; }
  else if (h === "tim") {
    const chu = $("tim").value.trim(), q = khongDau(chu), n = $("timNhom").value;
    ten = chu ? `Kết quả cho “${chu}”` : "Tìm hàng";
    html = trangDS(ten, SAN_PHAM.filter((p) => (!n || p.nhom === n) && khongDau(`${p.ten} ${p.nhom} ${p.ma}`).includes(q)), null);
  } else html = trangChu();
  $("trang").innerHTML = html;
  document.title = ten ? `${ten} | ${S.ten}` : S.ten;
  $("menu").querySelectorAll("a").forEach((a) => {
    if (a.dataset.n === (mon ? mon.nhom : nhom || (html && !h ? "" : null))) { a.setAttribute("aria-current", "page"); a.parentNode.scrollLeft = a.offsetLeft - a.parentNode.offsetLeft - 16; }
    else a.removeAttribute("aria-current");
  });
}
addEventListener("hashchange", () => { if ($("hop").open) $("hop").close(); veTrang(); scrollTo(0, 0); });

// ---------- Tìm kiếm ----------
function timHang() { if (location.hash !== "#tim") location.hash = "tim"; else veTrang(); }
$("tim").addEventListener("input", timHang);
$("timNhom").addEventListener("change", timHang);
$("timForm").addEventListener("submit", (e) => { e.preventDefault(); timHang(); $("tim").blur(); });

// ---------- Giỏ hàng ----------
const tongTien = () => Object.entries(gio).reduce((t, [ma, sl]) => t + tim(ma).gia * sl, 0);

function veGio() {
  const mon = Object.keys(gio), tong = tongTien(), so = Object.values(gio).reduce((a, b) => a + b, 0);
  $("moGio").textContent = `Giỏ hàng (${so})`;
  $("gioDuoi").hidden = !so;
  $("gioDuoi").innerHTML = `<span>Xem giỏ (${so} món)</span><span>${tien(tong)}</span>`;
  document.body.classList.toggle("co-gio", so > 0);
  $("gioHang").innerHTML = mon.map((ma) => { const p = tim(ma);
    return `<li><div><strong>${esc(p.ten)}</strong><span class="gia">${tien(p.gia * gio[ma])}</span></div><div>${nutSL(p)}</div></li>`; }).join("");
  $("tao").textContent = `Tạo đơn ${tien(tong)}`;
}

function datSL(ma, sl) {
  if (sl > 0) gio[ma] = Math.min(sl, 999); else delete gio[ma];
  luu("moi-gio", gio);
  veGio();
  document.querySelectorAll("#trang [data-o]").forEach((o) => { if (o.dataset.o === ma) o.innerHTML = nutSL(tim(ma)); });
  if ($("hop").open && !$("gio").hidden && !Object.keys(gio).length) moHop("gio");
}

const soChon = () => Math.min(999, Math.max(1, parseInt($("chonSL").value, 10) || 1));
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.buoc) {
    const vung = b.closest("[data-o]") || $("gioHang");
    datSL(d.ma, (gio[d.ma] || 0) + Number(d.buoc));
    // Vẽ lại làm mất vị trí bàn phím, nên đặt lại vào đúng nút vừa bấm.
    const nut = [...vung.querySelectorAll("[data-buoc]")].filter((x) => x.dataset.ma === d.ma);
    (nut.find((x) => x.dataset.buoc === d.buoc) || nut[0])?.focus({ preventScroll: true });
  } else if (d.chon) {
    $("chonSL").value = Math.min(999, Math.max(1, soChon() + Number(d.chon)));
  } else if (d.mua) {
    datSL(d.mua, (gio[d.mua] || 0) + soChon());
    if (d.ngay) return moHop("gio");
    b.textContent = "Đã thêm vào giỏ";
    setTimeout(() => { b.textContent = "Thêm vào giỏ"; }, 1500);
  } else if (d.lat) {
    const k = b.closest(".muc").querySelector(".ke");
    k.scrollBy({ left: d.lat * k.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  } else if (d.don) {
    don = cacDon.find((x) => x.ma === d.don);
    moHop("don");
  }
});
document.addEventListener("change", (e) => {
  if (e.target.matches(".sl input[data-ma]")) datSL(e.target.dataset.ma, parseInt(e.target.value, 10) || 0);
  else if (e.target.id === "chonSL") e.target.value = soChon();
  else if (e.target.id === "sap") { sap = e.target.value; veTrang(); $("sap").focus(); }
});

function moHop(loai) {
  const trong = !Object.keys(gio).length;
  $("hopTen").textContent = { gio: "Giỏ hàng", don: don && `Đơn ${don.ma}`, lichSu: "Đơn đã đặt" }[loai];
  $("gio").hidden = loai !== "gio" || trong;
  $("gioTrong").hidden = loai !== "gio" || !trong;
  $("don").hidden = loai !== "don";
  $("lichSu").hidden = loai !== "lichSu";
  if (loai === "don") veDon();
  if (loai === "lichSu") $("lichSu").innerHTML = cacDon.length ? `<p class="nho">Các đơn tạo trên máy này. Đổi máy hoặc xoá dữ liệu trình duyệt thì không còn.</p><br>
    <ul class="cu">${cacDon.map((d) => `<li><button type="button" data-don="${esc(d.ma)}"><span><b>${esc(d.ma)}</b><small>${esc(d.luc)}</small></span><b>${tien(d.tong)}</b></button></li>`).join("")}</ul>`
    : `<p class="trong">Máy này chưa đặt đơn nào.</p>`;
  if (!$("hop").open) $("hop").showModal();
  $("hop").scrollTop = 0;
}
$("moGio").onclick = $("gioDuoi").onclick = () => moHop("gio");
$("moLichSu").onclick = () => moHop("lichSu");
$("dong").onclick = () => $("hop").close();
$("hop").addEventListener("click", (e) => { if (e.target === $("hop") && e.offsetX < 0) $("hop").close(); });
$("gio").addEventListener("change", () => { $("giao").hidden = $("gio").nhan.value !== "giao"; });
$("gio").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches(".sl input")) { e.preventDefault(); e.target.blur(); }
});

// ---------- Đơn hàng ----------
$("gio").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, gt = (k) => f[k].value.trim(), giao = f.nhan.value === "giao";
  const loi = (chu, o) => { $("loi").textContent = chu; f[o].focus(); };
  if (giao && !gt("ten")) return loi("Nhập tên người nhận để shop giao hàng.", "ten");
  if (giao && !/^(\+84|0)\d{9,10}$/.test(gt("sdt").replace(/[\s.-]/g, ""))) return loi("Số điện thoại chưa đúng, ví dụ 0901234567.", "sdt");
  if (giao && !gt("diachi")) return loi("Nhập địa chỉ giao hàng.", "diachi");
  $("loi").textContent = "";
  const CHU = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  don = {
    ma: "VPP" + [...crypto.getRandomValues(new Uint8Array(5))].map((b) => CHU[b % 32]).join(""),
    luc: new Date().toLocaleString("vi-VN"),
    mon: Object.entries(gio).map(([ma, sl]) => { const p = tim(ma); return { ten: p.ten, donVi: p.donVi, gia: p.gia, sl }; }),
    tong: tongTien(), giao, ck: f.tra.value === "ck",
    ten: gt("ten"), sdt: giao ? gt("sdt") : "", diachi: giao ? gt("diachi") : "", ghichu: gt("ghichu"),
  };
  cacDon = [don, ...cacDon].slice(0, 20);
  luu("moi-don", cacDon);
  gio = {};
  luu("moi-gio", gio);
  f.ghichu.value = "";
  veGio(); veTrang();
  moHop("don");
});

function chuDon() {
  return [`ĐƠN ${don.ma} (${don.luc})`,
    ...don.mon.map((m) => `- ${m.ten}: ${m.sl} ${m.donVi} x ${tien(m.gia)} = ${tien(m.sl * m.gia)}`),
    `Tổng: ${tien(don.tong)}`, `Trả tiền: ${don.ck ? "chuyển khoản" : "tiền mặt"}`,
    don.giao ? `Giao tới: ${don.diachi}` : "Lấy tại quầy",
    don.ten && `Người mua: ${don.ten}`, don.sdt && `Điện thoại: ${don.sdt}`, don.ghichu && `Ghi chú: ${don.ghichu}`,
  ].filter(Boolean).join("\n");
}

function veDon() {
  const maNH = MA_NGAN_HANG[khongDau(S.nganHang).replace(/\s/g, "")], stk = S.soTaiKhoan.replace(/\s/g, ""), du = Boolean(maNH && stk);
  const dong = (t, gt, chep) => `<div><dt>${t}</dt><dd>${esc(gt)}${chep ? `<button type="button" data-chep="${esc(chep)}">Chép</button>` : ""}</dd></div>`;
  $("don").innerHTML = (don.ck ? `
    ${du ? "" : `<p class="mau">QR mẫu, chưa chuyển tiền được. Chủ shop điền ngân hàng và số tài khoản trong file cau-hinh.js.</p>`}
    <div class="qr"><img id="qr" alt="Mã QR chuyển khoản"></div>
    <dl class="ct">
      ${du ? dong("Ngân hàng", S.nganHang) + dong("Số tài khoản", stk, stk) + (S.chuTaiKhoan ? dong("Chủ tài khoản", S.chuTaiKhoan) : "") : ""}
      ${dong("Số tiền", tien(don.tong), String(don.tong))}${dong("Nội dung", don.ma, don.ma)}
    </dl>
    ${du ? `<p class="nho">Trả bằng chính điện thoại này: nhấn giữ mã QR để lưu ảnh (hoặc chụp màn hình), mở app ngân hàng, chọn quét QR rồi lấy ảnh đó.</p>` : ""}`
    : `<p class="tong">Trả tiền mặt: <b>${tien(don.tong)}</b></p>
    <div class="hang-nut"><button type="button" class="nut phu" id="doiCK">Hiện QR chuyển khoản</button></div>`) + `
    <dl class="ct">${don.mon.map((m) => dong(`${esc(m.ten)} x ${m.sl}`, tien(m.gia * m.sl))).join("")}
      ${dong("Tổng", tien(don.tong))}${dong("Nhận hàng", don.giao ? don.diachi : "Lấy tại quầy")}
      ${don.ten ? dong("Người mua", don.ten) : ""}${don.sdt ? dong("Điện thoại", don.sdt) : ""}${don.ghichu ? dong("Ghi chú", don.ghichu) : ""}</dl>
    <p><b>Shop chưa tự nhận được đơn này.</b> ${ZALO ? (don.giao ? "Bấm nút dưới, rồi dán đơn vào khung chat Zalo của shop." : "Đưa màn hình này cho nhân viên, hoặc gửi đơn qua Zalo.") : (don.giao ? "Chép đơn rồi gửi cho shop." : "Đưa màn hình này cho nhân viên.")}</p>
    <div class="hang-nut">
      ${ZALO ? `<a class="nut chinh" href="https://zalo.me/${ZALO}" target="_blank" rel="noopener" id="guiZalo">Chép đơn và mở Zalo</a>` : `<button type="button" class="nut chinh" id="chepDon">Chép đơn</button>`}
      <button type="button" class="nut phu" id="muaTiep">Mua thêm đơn khác</button></div>`;
  if (!don.ck) return;
  const c = document.createElement("canvas");
  veQR(c, du ? chuoiVietQR(maNH, stk, don.tong, don.ma) : "QR mau, chua cai tai khoan ngan hang");
  $("qr").src = c.toDataURL();
}

async function chep(chu) {
  try { await navigator.clipboard.writeText(chu); return true; } catch {}
  const o = document.createElement("textarea"); // cách cũ, cho trình duyệt không hỗ trợ
  o.value = chu; $("hop").append(o); o.select();
  const ok = document.execCommand("copy"); o.remove();
  return ok;
}

$("don").addEventListener("click", async (e) => {
  const b = e.target.closest("button, a");
  if (!b) return;
  if (b.dataset.chep || b.id === "chepDon" || b.id === "guiZalo") {
    const cu = b.textContent;
    const ok = await chep(b.dataset.chep || chuDon());
    b.textContent = ok ? "Đã chép" : "Không chép được";
    setTimeout(() => { b.textContent = cu; }, 1500);
  } else if (b.id === "doiCK") {
    don.ck = true; luu("moi-don", cacDon); moHop("don");
  } else if (b.id === "muaTiep") $("hop").close();
});

// ---------- Phần khung cố định ----------
$("ten").textContent = S.ten;
$("chaoTren").textContent = S.gioMoCua ? `Mở cửa ${S.gioMoCua}` : `Chào mừng bạn đến ${S.ten}`;
$("timNhom").innerHTML = `<option value="">Tất cả</option>` + NHOM.map((n) => `<option>${esc(n)}</option>`).join("");
$("menu").innerHTML = `<a href="#" data-n="">Trang chủ</a>` + NHOM.map((n) => `<a href="#nhom-${duongDan(n)}" data-n="${esc(n)}">
  <svg viewBox="0 0 64 64" aria-hidden="true">${HINH[SAN_PHAM.find((p) => p.nhom === n).hinh] || HINH.vo}</svg>${esc(n)}</a>`).join("");
if (DT) { $("goi").hidden = false; $("goi").href = `tel:${DT}`; $("goi").innerHTML = `Gọi đặt hàng<b>${esc(S.dienThoai)}</b>`; }
$("lienHe").innerHTML = (ZALO ? `<a href="https://zalo.me/${ZALO}" target="_blank" rel="noopener">Zalo</a>` : "") + (DT ? `<a class="dt" href="tel:${DT}">Gọi</a>` : "");
$("chan").innerHTML = `<div><h2>${esc(S.ten)}</h2>${[S.diaChi, S.gioMoCua && `Mở cửa ${S.gioMoCua}`, S.dienThoai && `Điện thoại ${S.dienThoai}`, S.zalo && `Zalo ${S.zalo}`].filter(Boolean).map((d) => `<p>${esc(d)}</p>`).join("") || "<p>Đồ dùng học tập và văn phòng.</p>"}</div>
  <div><h2>Nhóm hàng</h2><ul>${NHOM.map((n) => `<li><a href="#nhom-${duongDan(n)}">${esc(n)}</a></li>`).join("")}</ul></div>
  <div><h2>Cách đặt hàng</h2><ol><li>Chọn món và số lượng</li><li>Mở giỏ, chọn lấy tại quầy hoặc giao tận nơi</li><li>Trả tiền mặt hoặc quét QR chuyển khoản</li><li>Đưa đơn cho nhân viên hoặc gửi cho shop</li></ol></div>`;
veTrang(); veGio();
