const $ = (id) => document.getElementById(id);
const tien = (n) => n.toLocaleString("vi-VN") + "đ";
const esc = (s) => String(s).replace(/[&<>"']/g, (k) => `&#${k.charCodeAt(0)};`);
const khongDau = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

// Trình duyệt ẩn danh có thể chặn lưu, khi đó web vẫn chạy bình thường.
const doc = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const luu = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const T = "#4a2c91", N = "#c9cdf0", D = "#d6304a", V = "#f2b632", X = "#2f8f83";
const HINH = {
  vo: `<rect x="14" y="8" width="38" height="48" rx="3" fill="${T}"/><rect x="14" y="8" width="7" height="48" fill="#2a1a57"/><rect x="27" y="17" width="19" height="13" fill="#fff"/><path d="M30 22h13M30 26h9" stroke="${T}"/>`,
  so: `<rect x="15" y="8" width="36" height="48" rx="3" fill="${X}"/><path d="M10 15h10M10 23h10M10 31h10M10 39h10M10 47h10" stroke="#2a1a57" stroke-width="3"/><rect x="28" y="18" width="16" height="4" fill="#fff"/>`,
  but: `<g transform="rotate(45 32 32)"><rect x="28" y="4" width="8" height="42" rx="3" fill="${T}"/><rect x="34" y="6" width="4" height="18" fill="${N}"/><path d="M28 46h8l-3 11h-2z" fill="#2a1a57"/></g>`,
  chi: `<g transform="rotate(45 32 32)"><rect x="28" y="10" width="8" height="35" fill="${V}"/><rect x="28" y="4" width="8" height="6" fill="${D}"/><path d="M28 45h8l-4 13z" fill="#f3d9b5"/><path d="M30.500 53h3L32 58z" fill="#2a1a57"/></g>`,
  long: `<g transform="rotate(45 32 32)"><rect x="26" y="5" width="12" height="20" rx="2" fill="${D}"/><rect x="26" y="26" width="12" height="22" fill="${N}"/><path d="M29 48h6v6l-6 4z" fill="${D}"/></g>`,
  giay: `<path d="M12 18l8-8h34l-8 8z" fill="${N}"/><path d="M46 18l8-8v38l-8 8z" fill="${T}"/><rect x="12" y="18" width="34" height="38" fill="#fff" stroke="${T}" stroke-width="2"/><path d="M18 28h22M18 35h22M18 42h14" stroke="${N}" stroke-width="3"/>`,
  bia: `<path d="M8 16h18l5 6h25v32H8z" fill="${X}"/><path d="M8 28h48v26H8z" fill="#46aa9d"/><circle cx="32" cy="29" r="3" fill="#fff"/>`,
  kep: `<path d="M22 22v22a10 10 0 0 0 20 0V17a7 7 0 0 0-14 0v25a4 4 0 0 0 8 0V22" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`,
  thuoc: `<g transform="rotate(-30 32 32)"><rect x="4" y="24" width="56" height="16" rx="2" fill="${V}"/><path d="M10 24v8M16 24v5M22 24v8M28 24v5M34 24v8M40 24v5M46 24v8M52 24v5" stroke="#2a1a57" stroke-width="2"/></g>`,
  tay: `<g transform="rotate(-20 32 32)"><rect x="8" y="22" width="48" height="22" rx="4" fill="#fff" stroke="${N}" stroke-width="2"/><rect x="24" y="21" width="33" height="24" rx="2" fill="${T}"/><path d="M30 33h20" stroke="#fff" stroke-width="3"/></g>`,
  keo: `<path d="M20 8l18 34M44 8L26 42" stroke="#8f89ad" stroke-width="5" stroke-linecap="round"/><circle cx="21" cy="48" r="7" fill="none" stroke="${D}" stroke-width="5"/><circle cx="43" cy="48" r="7" fill="none" stroke="${D}" stroke-width="5"/>`,
  ho: `<rect x="22" y="22" width="20" height="35" rx="2" fill="${V}"/><rect x="24" y="8" width="16" height="14" rx="2" fill="${N}"/><rect x="22" y="32" width="20" height="13" fill="#fff"/><path d="M26 38h12" stroke="${T}" stroke-width="3"/>`,
  mau: `<path d="M14 30V16l4-6 4 6v14z" fill="${D}"/><path d="M23 30V16l4-6 4 6v14z" fill="${V}"/><path d="M32 30V16l4-6 4 6v14z" fill="${X}"/><path d="M41 30V16l4-6 4 6v14z" fill="${T}"/><rect x="9" y="28" width="46" height="28" rx="2" fill="${N}"/><path d="M17 42h30" stroke="${T}" stroke-width="3"/>`,
  co: `<g transform="rotate(35 32 32)"><rect x="29.500" y="4" width="5" height="32" rx="2" fill="${T}"/><rect x="28" y="34" width="8" height="8" fill="#8f89ad"/><path d="M27 42h10c1 8-3 11-5 17-2-6-6-9-5-17z" fill="${D}"/></g>`,
  bangkeo: `<circle cx="32" cy="32" r="18" fill="none" stroke="${N}" stroke-width="12"/><circle cx="32" cy="32" r="12" fill="none" stroke="${V}" stroke-width="4"/><path d="M32 50h24v6H32z" fill="${N}"/>`,
};

const con = SAN_PHAM.filter((p) => !p.hetHang);
const tim = (ma) => con.find((p) => p.ma === ma);
let nhomChon = "";
let gio = {}; // { mã món: số lượng }
for (const [ma, sl] of Object.entries(doc("gio") || {})) if (tim(ma) && Number.isInteger(sl) && sl > 0 && sl <= 999) gio[ma] = sl;
let don = doc("don");

const tongTien = () => Object.entries(gio).reduce((t, [ma, sl]) => t + tim(ma).gia * sl, 0);

function nutSL(p) {
  const sl = gio[p.ma];
  if (!sl) return `<button type="button" class="them" data-ma="${esc(p.ma)}" data-buoc="1" aria-label="Thêm ${esc(p.ten)}">Thêm</button>`;
  return `<div class="sl"><button type="button" data-ma="${esc(p.ma)}" data-buoc="-1" aria-label="Bớt ${esc(p.ten)}">−</button>
    <input data-ma="${esc(p.ma)}" inputmode="numeric" value="${sl}" aria-label="Số lượng ${esc(p.ten)}">
    <button type="button" data-ma="${esc(p.ma)}" data-buoc="1" aria-label="Thêm ${esc(p.ten)}">+</button></div>`;
}

function veHang() {
  const q = khongDau($("tim").value.trim());
  const hop = SAN_PHAM.filter((p) => (!nhomChon || p.nhom === nhomChon) && khongDau(p.ten + " " + p.nhom).includes(q));
  $("hang").innerHTML = [...new Set(hop.map((p) => p.nhom))].map((n) => `<h2>${esc(n)}</h2><ul class="trang">` +
    hop.filter((p) => p.nhom === n).map((p) => `<li class="mon${p.hetHang ? " nghi" : ""}">
      <div class="hinh">${p.anh ? `<img src="${esc(p.anh)}" alt="" loading="lazy">` : `<svg viewBox="0 0 64 64" aria-hidden="true">${HINH[p.hinh] || HINH.vo}</svg>`}</div>
      <div><h3>${esc(p.ten)}</h3><p class="gia"><b>${tien(p.gia)}</b>/${esc(p.donVi)}</p></div>
      ${p.hetHang ? `<span class="het">Hết hàng</span>` : `<div data-o="${esc(p.ma)}">${nutSL(p)}</div>`}</li>`).join("") + "</ul>").join("") ||
    `<p class="trong">Không có món nào khớp. Thử từ ngắn hơn, ví dụ “bút” hoặc “giấy”.</p>`;
}

function veNhom() {
  $("nhom").innerHTML = ["", ...new Set(SAN_PHAM.map((p) => p.nhom))].map((n) =>
    `<button type="button" data-nhom="${esc(n)}" aria-pressed="${n === nhomChon}">${esc(n || "Tất cả")}</button>`).join("");
}

function veGio() {
  const mon = Object.keys(gio), tong = tongTien(), soMon = Object.values(gio).reduce((a, b) => a + b, 0);
  $("moGio").hidden = !mon.length;
  $("moGio").innerHTML = `<span>Xem giỏ (${soMon} món)</span><span>${tien(tong)}</span>`;
  $("xemDon").hidden = !don;
  if (don) $("xemDon").textContent = mon.length ? "Đơn vừa đặt" : `Xem lại đơn ${don.ma}`;
  $("day").hidden = !mon.length && !don;
  $("gioHang").innerHTML = mon.map((ma) => { const p = tim(ma);
    return `<li><div><strong>${esc(p.ten)}</strong><span class="gia">${tien(p.gia * gio[ma])}</span></div><div data-o="${esc(ma)}">${nutSL(p)}</div></li>`; }).join("");
  $("tao").textContent = `Tạo đơn ${tien(tong)}`;
}

function datSL(ma, sl) {
  if (sl > 0) gio[ma] = Math.min(sl, 999); else delete gio[ma];
  luu("gio", gio);
  veGio();
  document.querySelectorAll("#hang [data-o]").forEach((o) => { if (o.dataset.o === ma) o.innerHTML = nutSL(tim(ma)); });
  if (!Object.keys(gio).length && $("hop").open && !$("gio").hidden) $("hop").close();
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-buoc]");
  if (!b) return;
  const { ma, buoc } = b.dataset, vung = b.closest("#gioHang") ? "gioHang" : "hang";
  datSL(ma, (gio[ma] || 0) + Number(buoc));
  // Vẽ lại làm mất vị trí bàn phím, nên đặt lại vào đúng nút vừa bấm.
  const nut = [...$(vung).querySelectorAll("[data-buoc]")].filter((x) => x.dataset.ma === ma);
  (nut.find((x) => x.dataset.buoc === buoc) || nut[0])?.focus({ preventScroll: true });
});
document.addEventListener("change", (e) => {
  if (e.target.matches(".sl input")) datSL(e.target.dataset.ma, parseInt(e.target.value, 10) || 0);
});
$("tim").addEventListener("input", veHang);
$("nhom").addEventListener("click", (e) => {
  const b = e.target.closest("[data-nhom]");
  if (!b) return;
  nhomChon = b.dataset.nhom;
  $("nhom").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  veHang();
  const dau = document.querySelector(".bia").offsetHeight;
  if (scrollY > dau) scrollTo(0, dau);
});

function moHop(laDon) {
  $("hopTen").textContent = laDon ? `Đơn ${don.ma}` : "Giỏ hàng";
  $("gio").hidden = laDon;
  $("don").hidden = !laDon;
  if (laDon) veDon();
  if (!$("hop").open) $("hop").showModal();
  $("hop").scrollTop = 0;
}
$("moGio").onclick = () => moHop(false);
$("xemDon").onclick = () => moHop(true);
$("dong").onclick = () => $("hop").close();
$("hop").addEventListener("click", (e) => { if (e.target === $("hop") && e.offsetX < 0) $("hop").close(); });
$("gio").addEventListener("change", () => { $("giao").hidden = $("gio").nhan.value !== "giao"; });
$("gio").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches(".sl input")) { e.preventDefault(); e.target.blur(); }
});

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
  luu("don", don);
  gio = {};
  luu("gio", gio);
  f.ghichu.value = "";
  veGio(); veHang();
  moHop(true);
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
  const S = CUA_HANG, maNH = MA_NGAN_HANG[khongDau(S.nganHang).replace(/\s/g, "")], stk = S.soTaiKhoan.replace(/\s/g, "");
  const du = Boolean(maNH && stk), zalo = S.zalo.replace(/\D/g, "");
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
    <p><b>Shop chưa tự nhận được đơn này.</b> ${zalo ? (don.giao ? "Bấm nút dưới, rồi dán đơn vào khung chat Zalo của shop." : "Đưa màn hình này cho nhân viên, hoặc gửi đơn qua Zalo.") : (don.giao ? "Chép đơn rồi gửi cho shop." : "Đưa màn hình này cho nhân viên.")}</p>
    <div class="hang-nut">
      ${zalo ? `<a class="nut chinh" href="https://zalo.me/${zalo}" target="_blank" rel="noopener" id="guiZalo">Chép đơn và mở Zalo</a>` : `<button type="button" class="nut chinh" id="chepDon">Chép đơn</button>`}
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
    don.ck = true; luu("don", don); veDon(); $("hop").scrollTop = 0;
  } else if (b.id === "muaTiep") {
    $("hop").close();
  }
});

document.title = $("ten").textContent = CUA_HANG.ten;
$("chao").textContent = CUA_HANG.loiChao;
veNhom(); veHang(); veGio();
