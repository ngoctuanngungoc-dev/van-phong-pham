// Hình vẽ sẵn cho các món chưa có ảnh thật.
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
