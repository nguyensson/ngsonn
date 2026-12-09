const CONFIG = {
  name: "Nguyễn Ngọc Sơn",
  nameColor: "linear-gradient(90deg, #ff2d55, #8b5cf6, #00c6ff)",
  verified: true,
  verifiedUrl: "",
  bio: "Creator · Designer · Developer. Chào mừng đến với không gian của mình.",
  status: "Đang Hoạt Động",
  timezone: "Asia/Ho_Chi_Minh",
  song: "Đang tải nhạc từ GitHub...",
  defaultVolume: 0.5,
  bg: { blur: 6, overlay: 0.45 },
  particles: 45,
  sakuraSpeed: 2.2,
  defaultTheme: "auto",

  githubMusic: {
    autoPlayOnLoad: false,
    autoRandomOnEnd: true,
    owner: "",
    repo: "",
    branch: "main",
    folder: "Assets/music",
    tracks: [
      {
        title: "Bài 1 - Người Dưng",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/Nguoidungg.mp3"
      },
      {
        title: "Thành Đô Drill ( Young Tachi ) GUrbane - Ngày Nào Mà Còn Thiếu Vắng Bóng Em Thì Ngày Còn Dài Như Đêm",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/thanhdo.mp3"
      },
      {
        title: "Đêm Trắng (Full Chuẩn Tiktok) - Haiyang Remix - Anh Muốn Có Em Ở Trong Phút Giây Này Remix",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/demtrang.mp3"
      },
      {
        title: "Em thua cô ta - Remix ( bản chuẩn tiktok ) ",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/emthuacota.mp3"
      },
      {
        title: "Ngày mình chia tay X Lo người ướt áo ( nhạc thập cẩm )",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/ngayminhchiatay.mp3"
      },
      {
        title: "Bài 6 - Remix Căng Cực",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/thanhdo.mp3"
      },
      {
        title: "Bài 7 - Ballad Buồn",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/Nguoidungg.mp3"
      },
      {
        title: "Tìm Em (ctri Remix) - Hngle, Bảo Anh | Anh Hãy Thôi Chờ Em Đi Anh Nhé Đôi Mình Đã Xa Remix TikTok",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/timem.mp3"
      },
      {
        title: "Hoa Phận Ái Lưu Drill (JEAK DRILL) - Thiên An | Người Ta Thiếu Nữ Lá Ngọc Cành Vàng",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/hoaphanailuu.mp3"
      },
      {
        title: "Bài 10 - Bonus Track",
        url: "https://raw.githubusercontent.com/nguyensson/Nguoidung/main/thanhdo.mp3"
      }
    ]
  },

  socials: [
    { icon: "facebook", label: "Facebook", url: "https://facebook.com/ngson2178", color: "#1877f2" },
    { icon: "tiktok",   label: "TikTok",   url: "https://tiktok.com/ngson666",   color: "#ff2d55" },
    { icon: "youtube",  label: "YouTube",  url: "https://youtube.com/@",  color: "#ff0033" },
    { icon: "discord",  label: "Discord",  url: "https://discord.gg/",    color: "#5865f2" },
    { icon: "zalo",     label: "Zalo",     url: "https://zalo.me/0396173650",       color: "#0068ff" }
  ],

  links: [
    { icon: "facebook", title: "Facebook",  desc: "Theo dõi trang cá nhân",  url: "https://facebook.com/ngson2178", color: "#1877f2", fx: "shine" },
    { icon: "tiktok",   title: "TikTok",    desc: "Video ngắn mỗi ngày",     url: "https://tiktok.com/@ngson666",   color: "#ff2d55", fx: "pulse" },
    { icon: "youtube",  title: "YouTube",   desc: "Kênh video chính",        url: "https://youtube.com/@",  color: "#ff0033", fx: "float" },
    { icon: "discord",  title: "Discord",   desc: "Tham gia cộng đồng",      url: "https://discord.gg/",    color: "#5865f2", fx: "wave"  },
    { icon: "zalo",     title: "Zalo",      desc: "Nhắn tin trực tiếp",      url: "https://zalo.me/0396173650",       color: "#0068ff", fx: "pulse" },
    { icon: "web",      title: "Website cá nhân", desc: "Portfolio & dự án", url: "https://nguyensson.github.io/ngsonn",   color: "#8b5cf6", fx: "shine" }
  ],

  payment: {
    enabled: true,
    sectionTitle: "THÔNG TIN NGÂN HÀNG",
    sectionDesc: "Chạm Để Sao Chép STK Hoặc Quét Mã CK",
    defaultNote: "CHUYEN KHOAN NNGUYEN NGOC SON",
    autoVietQR: true,
    accounts: [
      {
        bank: "Techcombank",
        bankCode: "Techcombank",
        accountNumber: "3699999950",
        accountName: "NGUYEN NGOC SON",
        note: "KAYS VN DONATE",
        qrUrl: "",
        color: "#0066ff"
      },
      {
        bank: "SmartBanking",
        bankCode: "BIDV",
        accountNumber: "8940148270",
        accountName: "NGUYEN NGOC SON",
        note: "KAYS VN",
        qrUrl: "",
        color: "#00a651"
      }
    ]
  }
};

const ICONS = {
  facebook: '<svg viewBox="0 0 24 24"><path d="M14 8V6.500c0-.800.300-1 1.100-1H17V2h-2.700C11.600 2 10.500 3.600 10.500 6V8H8v3.500h2.500V22H14V11.500h2.800L17.300 8z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="M16.500 3c.3 2.300 1.700 3.800 4 4v3.300c-1.500 0-2.900-.5-4-1.300v6.500a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.400a2.700 2.700 0 1 0 1.800 2.500V3z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg>',
  discord: '<svg viewBox="0 0 24 24"><path d="M19.500 5.500A16 16 0 0 0 15.500 4l-.5 1a15 15 0 0 0-6 0L8.500 4a16 16 0 0 0-4 1.500C2 9.300 1.300 13 1.600 16.600A16 16 0 0 0 6.500 19l1-1.600c-.6-.2-1.100-.5-1.600-.9l.4-.3a11.500 11.500 0 0 0 9.400 0l.4.300c-.5.400-1 .700-1.600.9l1 1.600a16 16 0 0 0 4.900-2.400c.4-4.200-.7-7.900-2.900-11.100zM9 14.500c-.9 0-1.600-.8-1.600-1.800S8.100 11 9 11s1.600.8 1.600 1.800-.7 1.700-1.600 1.700zm6 0c-.9 0-1.600-.8-1.600-1.800s.7-1.700 1.600-1.700 1.600.8 1.600 1.800-.7 1.700-1.600 1.700z"/></svg>',
  zalo: '<svg viewBox="0 0 24 24"><text x="12" y="16" text-anchor="middle" font-size="9.500" font-weight="800" font-family="Arial,sans-serif">Zalo</text></svg>',
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>'
};
const VERIFIED_BADGE = '<span class="verified-badge" title="Đã xác minh" aria-label="Đã xác minh"><svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="10" fill="#1d9bf0"/><path d="M8.5 12.3l2.3 2.3 4.8-5.1" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const ARROW = '<svg class="go" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const isLowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
const iconHTML = i => (i && /[\/.]/.test(i)) ? `<img src="${i}" alt="" loading="lazy" decoding="async">` : (ICONS[i] || ICONS.web);

function injectStyles() {
  if ($("#kaysInjectedStyle")) return;
  const st = document.createElement("style");
  st.id = "kaysInjectedStyle";
  st.textContent = `
    html, body {
      scroll-behavior: auto;
      overscroll-behavior-y: none;
    }
    * {
      -webkit-tap-highlight-color: transparent;
    }
    body, .kays-pay-card, .link, .dock {
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeSpeed;
    }
    #bg, #sakuraCanvas, .tilt, .mag, .link, .dock {
      transform: translate3d(0, 0, 0);
      backface-visibility: hidden;
    }
    .tilt {
      transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(0, 0, 0);
      will-change: transform;
    }

    .verified-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      flex-shrink: 0;
      animation: verifiedPulse 2.6s ease-in-out infinite;
    }
    .verified-badge svg { display: block; width: 20px; height: 20px; }
    @keyframes verifiedPulse {
      0%, 100% { transform: scale(1) translate3d(0, 0, 0); }
      50% { transform: scale(1.06) translate3d(0, 0, 0); }
    }

    .kays-marquee {
      overflow: hidden !important;
      white-space: nowrap !important;
      text-overflow: clip !important;
      position: relative;
      display: block;
      contain: strict;
      height: 1.35em;
    }
    .kays-marquee-inner {
      display: inline-block;
      transform: translate3d(0, 0, 0);
      will-change: transform;
      backface-visibility: hidden;
    }
    .kays-marquee-inner.pingpong {
      animation: kaysPingPong var(--mq-dur, 8s) linear infinite alternate;
    }
    @keyframes kaysPingPong {
      0%, 12% { transform: translate3d(0, 0, 0); }
      88%, 100% { transform: translate3d(calc(-1 * var(--mq-shift, 0px)), 0, 0); }
    }

    .kays-nav-btn {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.28);
      background: rgba(255, 255, 255, 0.16);
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      flex: 0 0 auto;
      vertical-align: middle;
      transition: transform 0.1s cubic-bezier(0.22, 1, 0.36, 1), background 0.1s ease;
    }
    .kays-nav-btn:active {
      transform: scale(0.9) translate3d(0, 0, 0);
      background: rgba(255, 255, 255, 0.3);
    }
    .kays-nav-btn svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .kays-media-subrow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: 6px;
      width: 100%;
    }
    .kays-seek-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex: 1;
      min-width: 0;
    }
    .kays-t-txt {
      font-size: 10px;
      line-height: 1;
      opacity: 0.92;
      font-variant-numeric: tabular-nums;
      flex: 0 0 auto;
    }
    .kays-seek-inp {
      -webkit-appearance: none;
      appearance: none;
      flex: 1;
      min-width: 48px;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.26);
      outline: none;
      margin: 0;
      padding: 0;
      cursor: pointer;
    }
    .kays-seek-inp::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #fff;
      cursor: pointer;
    }
    .kays-seek-inp::-moz-range-thumb {
      width: 11px;
      height: 11px;
      border: none;
      border-radius: 50%;
      background: #fff;
      cursor: pointer;
    }

    .kays-vol-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(24, 24, 34, 0.68);
      border: 1px solid rgba(255, 255, 255, 0.22);
      flex: 0 0 auto;
    }
    .kays-mute-btn {
      width: 18px;
      height: 18px;
      border: 0;
      background: transparent;
      color: #fff;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex: 0 0 auto;
    }
    .kays-mute-btn svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    .kays-vol-pill input[type="range"]#vol {
      position: static !important;
      -webkit-appearance: none !important;
      appearance: none !important;
      width: 58px !important;
      height: 4px !important;
      border-radius: 999px !important;
      margin: 0 !important;
      padding: 0 !important;
      outline: none !important;
      cursor: pointer !important;
      background: rgba(255, 255, 255, 0.25);
    }
    .kays-vol-pill input[type="range"]#vol::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #fff;
      cursor: pointer;
    }
    .kays-vol-pill input[type="range"]#vol::-moz-range-thumb {
      width: 11px;
      height: 11px;
      border: none;
      border-radius: 50%;
      background: #fff;
      cursor: pointer;
    }
    .kays-vol-pct {
      font-size: 10px;
      line-height: 1;
      min-width: 24px;
      text-align: right;
      opacity: 0.92;
      font-variant-numeric: tabular-nums;
      flex: 0 0 auto;
    }

    .kays-pay-wrap {
      width: 100%;
      margin-top: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      contain: layout style;
    }
    .kays-pay-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 2px;
    }
    .kays-pay-title {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.2px;
      opacity: 0.95;
    }
    .kays-pay-sub {
      font-size: 11px;
      opacity: 0.72;
    }
    .kays-pay-list {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }
    .kays-pay-card {
      position: relative;
      border-radius: 16px;
      padding: 13px 14px;
      background: rgba(20, 20, 30, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.16);
      display: flex;
      flex-direction: column;
      gap: 9px;
      transition: transform 0.1s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.1s ease, background 0.1s ease;
    }
    .kays-pay-card:hover {
      transform: translateY(-2px) translate3d(0, 0, 0);
      border-color: rgba(255, 255, 255, 0.34);
      background: rgba(28, 28, 42, 0.82);
    }
    .kays-pay-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .kays-pay-bank-group {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .kays-pay-badge {
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.4px;
      color: #fff;
      background: linear-gradient(135deg, var(--pc, #8b5cf6), #ff2d55);
      flex-shrink: 0;
    }
    .kays-pay-bank {
      font-size: 13px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .kays-pay-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .kays-pay-btn {
      height: 28px;
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      transition: transform 0.1s ease, background 0.1s ease, border-color 0.1s ease;
    }
    .kays-pay-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    .kays-pay-btn:active {
      transform: scale(0.94);
    }
    .kays-pay-btn.copied {
      background: rgba(34, 197, 94, 0.25);
      border-color: rgba(74, 222, 128, 0.7);
      color: #dcfce7;
    }
    .kays-pay-grid {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 12px;
    }
    .kays-pay-meta {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .kays-pay-row {
      display: flex;
      align-items: baseline;
      gap: 6px;
      font-size: 12px;
      line-height: 1.35;
    }
    .kays-pay-lbl {
      font-size: 11px;
      opacity: 0.72;
      flex-shrink: 0;
    }
    .kays-pay-stk {
      font-size: 14px;
      font-weight: 800;
      letter-spacing: 0.6px;
      font-variant-numeric: tabular-nums;
      background: linear-gradient(90deg, #ff2d55, #8b5cf6, #00c6ff);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      -webkit-text-fill-color: transparent;
      word-break: break-all;
    }
    .kays-pay-holder {
      font-weight: 700;
      letter-spacing: 0.3px;
      text-transform: uppercase;
      word-break: break-word;
    }
    .kays-pay-note {
      font-size: 11px;
      opacity: 0.85;
      word-break: break-word;
    }
    .kays-pay-qr-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
      cursor: pointer;
    }
    .kays-pay-qr-thumb {
      width: 68px;
      height: 68px;
      border-radius: 13px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.28);
      background: #ffffff;
      padding: 4px;
      transition: transform 0.1s ease;
    }
    .kays-pay-qr-box:hover .kays-pay-qr-thumb {
      transform: scale(1.05);
    }
    .kays-pay-qr-thumb img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 8px;
      display: block;
    }
    .kays-pay-qr-cap {
      font-size: 10px;
      font-weight: 700;
      opacity: 0.88;
      letter-spacing: 0.2px;
    }

    .kays-qr-modal {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(0, 0, 0, 0.78);
    }
    .kays-qr-modal.open {
      display: flex;
    }
    .kays-qr-box {
      width: 100%;
      max-width: 320px;
      border-radius: 20px;
      padding: 18px;
      background: rgba(24, 24, 34, 0.98);
      border: 1px solid rgba(255, 255, 255, 0.18);
      color: #fff;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .kays-qr-box img {
      width: 215px;
      height: 215px;
      margin: 0 auto;
      border-radius: 14px;
      background: #fff;
      padding: 8px;
      object-fit: contain;
    }
    .kays-qr-close {
      margin-top: 4px;
      height: 36px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      font-weight: 600;
      cursor: pointer;
    }
  `;
  document.head.appendChild(st);
}

function copyTextSafe(text) {
  if (!text) return Promise.resolve(false);
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildQrUrl(acc, defaultNote = "") {
  const manual = String((acc && acc.qrUrl) || "").trim();
  if (manual) return manual;

  const pay = CONFIG.payment || {};
  if (pay.autoVietQR === false) return "";

  const bankCode = String((acc && (acc.bankCode || acc.bank)) || "").trim();
  const stk = String((acc && acc.accountNumber) || "").trim();
  if (!bankCode || !stk) return "";

  const holder = String((acc && acc.accountName) || "").trim();
  const note = String((acc && acc.note) || defaultNote || "").trim();
  const params = new URLSearchParams();
  if (holder) params.set("accountName", holder);
  if (note) params.set("addInfo", note);
  const q = params.toString();
  return `https://img.vietqr.io/image/${encodeURIComponent(bankCode)}-${encodeURIComponent(stk)}-compact2.png${q ? `?${q}` : ""}`;
}

function ensureQrModal() {
  let modal = $("#kaysQrModal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "kaysQrModal";
  modal.className = "kays-qr-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.innerHTML = `
    <div class="kays-qr-box">
      <div id="kaysQrBank" style="font-weight:800;font-size:15px"></div>
      <img id="kaysQrImg" src="" alt="Mã QR chuyển khoản">
      <div id="kaysQrStk" style="font-weight:700;font-size:14px"></div>
      <div id="kaysQrName" style="font-size:12px;opacity:0.85"></div>
      <button type="button" class="kays-qr-close" id="kaysQrClose">Đóng</button>
    </div>
  `;
  document.body.appendChild(modal);

  const closeModal = () => modal.classList.remove("open");
  $("#kaysQrClose", modal).onclick = closeModal;
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  return modal;
}

function renderPayment() {
  const pay = CONFIG.payment;
  if (!pay || pay.enabled === false || !Array.isArray(pay.accounts) || !pay.accounts.length) return;

  const modal = ensureQrModal();
  let wrap = $("#kaysPaymentSection");
  if (!wrap) {
    wrap = document.createElement("section");
    wrap.id = "kaysPaymentSection";
    wrap.className = "kays-pay-wrap reveal";

    const linksEl = $("#links");
    const dockEl = $(".dock");
    if (linksEl && linksEl.parentNode) {
      linksEl.insertAdjacentElement("afterend", wrap);
    } else if (dockEl && dockEl.parentNode) {
      dockEl.insertAdjacentElement("beforebegin", wrap);
    } else {
      document.body.appendChild(wrap);
    }
  }

  wrap.innerHTML = `
    <div class="kays-pay-head">
      <span class="kays-pay-title">${pay.sectionTitle || "Thông tin chuyển khoản"}</span>
      <span class="kays-pay-sub">${pay.sectionDesc || ""}</span>
    </div>
    <div class="kays-pay-list" id="kaysPayList"></div>
  `;

  const listEl = $("#kaysPayList", wrap);
  const frag = document.createDocumentFragment();

  pay.accounts.forEach(acc => {
    const bank = acc.bank || "Ngân hàng";
    const badge = acc.bankCode || bank.slice(0, 4).toUpperCase();
    const stk = String(acc.accountNumber || "").trim();
    const holder = String(acc.accountName || "").trim();
    const note = String(acc.note || pay.defaultNote || "").trim();
    const qrUrl = buildQrUrl(acc, pay.defaultNote);
    const color = acc.color || "#8b5cf6";

    const card = document.createElement("div");
    card.className = "kays-pay-card tilt";
    card.style.setProperty("--pc", color);

    card.innerHTML = `
      <div class="kays-pay-top">
        <div class="kays-pay-bank-group">
          <span class="kays-pay-badge">${badge}</span>
          <span class="kays-pay-bank">${bank}</span>
        </div>
        <div class="kays-pay-actions">
          ${qrUrl ? `<button type="button" class="kays-pay-btn kays-qr-btn">QR</button>` : ""}
          <button type="button" class="kays-pay-btn kays-copy-stk" data-stk="${stk}">Copy STK</button>
          <button type="button" class="kays-pay-btn kays-copy-all">Copy info</button>
        </div>
      </div>
      <div class="kays-pay-grid">
        <div class="kays-pay-meta">
          <div class="kays-pay-row">
            <span class="kays-pay-lbl">STK:</span>
            <span class="kays-pay-stk">${stk || "Chưa cập nhật"}</span>
          </div>
          <div class="kays-pay-row">
            <span class="kays-pay-lbl">Tên TK:</span>
            <span class="kays-pay-holder">${holder || "Chưa cập nhật"}</span>
          </div>
          ${note ? `
          <div class="kays-pay-row">
            <span class="kays-pay-lbl">Nội dung:</span>
            <span class="kays-pay-note">${note}</span>
          </div>` : ""}
        </div>
        ${qrUrl ? `
        <div class="kays-pay-qr-box" title="Chạm để phóng to mã QR">
          <div class="kays-pay-qr-thumb">
            <img src="${qrUrl}" alt="Mã QR ${bank}" loading="lazy" decoding="async">
          </div>
          <span class="kays-pay-qr-cap">Mã QR</span>
        </div>` : ""}
      </div>
    `;

    frag.appendChild(card);

    const flashBtn = (btn, labelDone = "Đã chép") => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = labelDone;
      btn.classList.add("copied");
      clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        btn.textContent = old;
        btn.classList.remove("copied");
      }, 1500);
    };

    const copyStkBtn = $(".kays-copy-stk", card);
    if (copyStkBtn) {
      copyStkBtn.onclick = async () => {
        if (!stk) return;
        const ok = await copyTextSafe(stk);
        if (ok) flashBtn(copyStkBtn, "Đã chép STK");
      };
    }

    const copyAllBtn = $(".kays-copy-all", card);
    if (copyAllBtn) {
      copyAllBtn.onclick = async () => {
        const lines = [
          `Ngân hàng: ${bank}`,
          stk ? `STK: ${stk}` : "",
          holder ? `Tên TK: ${holder}` : "",
          note ? `Nội dung CK: ${note}` : ""
        ].filter(Boolean).join("\n");
        const ok = await copyTextSafe(lines);
        if (ok) flashBtn(copyAllBtn, "Đã chép");
      };
    }

    const openQr = () => {
      if (!qrUrl) return;
      $("#kaysQrBank", modal).textContent = `${bank} (${badge})`;
      $("#kaysQrImg", modal).src = qrUrl;
      $("#kaysQrStk", modal).textContent = `STK: ${stk}`;
      $("#kaysQrName", modal).textContent = `Chủ TK: ${holder}`;
      modal.classList.add("open");
    };

    const qrBtn = $(".kays-qr-btn", card);
    const qrBox = $(".kays-pay-qr-box", card);
    if (qrBtn) qrBtn.onclick = openQr;
    if (qrBox) qrBox.onclick = openQr;
  });

  listEl.appendChild(frag);
}

function render() {
  injectStyles();
  document.title = `${CONFIG.name} | Nguyễn Ngọc Sơn`;

  const badge = CONFIG.verified === false
    ? ""
    : (CONFIG.verifiedUrl
      ? `<a href="${CONFIG.verifiedUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;text-decoration:none">${VERIFIED_BADGE}</a>`
      : VERIFIED_BADGE);

  const c = (CONFIG.nameColor || "").trim();
  const isGrad = /gradient\(/i.test(c);
  const nameStyle = isGrad
    ? `background:${c};-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;font-weight:800`
    : (c ? `color:${c};font-weight:800` : "font-weight:800");

  $("#name").innerHTML = `<span style="display:inline-flex;align-items:center;justify-content:center;gap:6px;vertical-align:middle"><span style="${nameStyle}">${CONFIG.name}</span>${badge}</span>`;
  $("#bio").textContent = CONFIG.bio;
  $("#statusText").textContent = CONFIG.status;

  const songEl = $("#song");
  if (songEl) {
    songEl.classList.add("kays-marquee");
    songEl.innerHTML = `<span class="kays-marquee-inner" id="songMarqueeInner">${CONFIG.song}</span>`;
  }

  const root = document.documentElement.style;
  root.setProperty("--blur", (isLowEnd ? Math.min(CONFIG.bg.blur, 2) : CONFIG.bg.blur) + "px");
  root.setProperty("--ov", CONFIG.bg.overlay);

  $("#socials").innerHTML = CONFIG.socials.map(s =>
    `<a class="mag" href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" style="--c:${s.color || "var(--accent)"}">${iconHTML(s.icon)}</a>`).join("");

  $("#links").innerHTML = CONFIG.links.map(l =>
    `<a class="link glass tilt reveal fx-${l.fx || "shine"}" href="${l.url}" target="_blank" rel="noopener noreferrer" style="--c:${l.color || "var(--accent)"}">
      <span class="ic">${iconHTML(l.icon)}</span>
      <span class="tx"><b></b><small></small></span>${ARROW}</a>`).join("");
  $$("#links .link").forEach((a, i) => {
    $("b", a).textContent = CONFIG.links[i].title;
    $("small", a).textContent = CONFIG.links[i].desc || "";
  });

  renderPayment();
}

function updateMarquee(text) {
  let inner = $("#songMarqueeInner");
  const songEl = $("#song");
  if (!inner && songEl) {
    songEl.classList.add("kays-marquee");
    songEl.innerHTML = `<span class="kays-marquee-inner" id="songMarqueeInner"></span>`;
    inner = $("#songMarqueeInner");
  }
  if (!inner || !songEl) return;

  inner.classList.remove("pingpong");
  inner.style.removeProperty("--mq-shift");
  inner.style.removeProperty("--mq-dur");
  inner.textContent = text;

  requestAnimationFrame(() => {
    const boxW = songEl.clientWidth || 0;
    const textW = inner.scrollWidth || 0;
    const overflow = textW - boxW;
    if (overflow > 6) {
      const dur = Math.max(4.5, Math.min(14, overflow / 28));
      inner.style.setProperty("--mq-shift", `${overflow + 10}px`);
      inner.style.setProperty("--mq-dur", `${dur.toFixed(1)}s`);
      inner.classList.add("pingpong");
    }
  });
}

function theme() {
  const saved = store.get("plb-theme", null);
  const pref = CONFIG.defaultTheme === "auto" ? (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark") : CONFIG.defaultTheme;
  const set = t => { document.documentElement.dataset.theme = t; store.set("plb-theme", t); };
  set(saved || pref);
  $("#themeBtn").onclick = () => set(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

function clock() {
  const tf = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: CONFIG.timezone });
  const df = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric", timeZone: CONFIG.timezone });
  const clockEl = $("#clock");
  const dateEl = $("#date");
  let lastSec = -1;
  const tick = () => {
    const d = new Date();
    const s = d.getSeconds();
    if (s === lastSec) return;
    lastSec = s;
    if (clockEl) clockEl.textContent = tf.format(d);
    if (dateEl) dateEl.textContent = df.format(d);
  };
  tick();
  setInterval(tick, 250);
}

function accent() {
  const img = new Image();
  img.onload = () => {
    try {
      const c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
      c.width = c.height = 12; x.drawImage(img, 0, 0, 12, 12);
      const d = x.getImageData(0, 0, 12, 12).data;
      let r = 0, g = 0, b = 0, w = 0;
      for (let i = 0; i < d.length; i += 4) {
        const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
        const wt = (mx - mn) / 255 + .05;
        r += d[i] * wt; g += d[i + 1] * wt; b += d[i + 2] * wt; w += wt;
      }
      r /= w; g /= w; b /= w;
      const m = Math.max(r, g, b) || 1, k = 215 / m;
      const col = `rgb(${Math.min(255, r * k) | 0},${Math.min(255, g * k) | 0},${Math.min(255, b * k) | 0})`;
      document.documentElement.style.setProperty("--accent", col);
    } catch {}
  };
  img.src = "Assets/background.gif";
}

function toRawGithubUrl(u = "") {
  const s = String(u).trim();
  const m = s.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/i);
  if (m) return `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}/${m[4]}`;
  return s;
}

function titleFromUrl(u = "") {
  try {
    const clean = decodeURIComponent(u.split("?")[0].split("/").pop() || "Bài hát ngẫu nhiên");
    return clean.replace(/\.(mp3|ogg|wav|m4a|aac|flac)$/i, "").replace(/[-_]+/g, " ");
  } catch {
    return "Bài hát ngẫu nhiên";
  }
}

async function fetchGithubTracks(gh) {
  if (!gh || !gh.owner || !gh.repo) return [];
  const branch = encodeURIComponent(gh.branch || "main");
  const folder = String(gh.folder || "").replace(/^\/+|\/+$/g, "");
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(gh.owner)}/${encodeURIComponent(gh.repo)}/contents/${folder ? folder.split("/").map(encodeURIComponent).join("/") : ""}?ref=${branch}`;
  const res = await fetch(apiUrl);
  if (!res.ok) throw new Error("GitHub API error");
  const items = await res.json();
  if (!Array.isArray(items)) return [];
  return items
    .filter(it => it && it.type === "file" && it.download_url && /\.(mp3|ogg|wav|m4a|aac|flac)$/i.test(it.name))
    .map(it => ({
      title: it.name.replace(/\.(mp3|ogg|wav|m4a|aac|flac)$/i, "").replace(/[-_]+/g, " "),
      url: it.download_url
    }));
}

function fmtTime(sec) {
  if (!isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function syncMediaSession(a, trackTitle, handlers) {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: trackTitle || CONFIG.song || "Đang phát nhạc",
      artist: CONFIG.name || "Nguyễn Ngọc Sơn",
      album: CONFIG.bio || "Playlist",
      artwork: [
        { src: "Assets/background.gif", sizes: "512x512", type: "image/gif" }
      ]
    });
    navigator.mediaSession.playbackState = a.paused ? "paused" : "playing";

    navigator.mediaSession.setActionHandler("play", () => {
      handlers.onPlay && handlers.onPlay();
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      handlers.onPause && handlers.onPause();
    });
    navigator.mediaSession.setActionHandler("previoustrack", () => {
      handlers.onPrev && handlers.onPrev();
    });
    navigator.mediaSession.setActionHandler("nexttrack", () => {
      handlers.onNext && handlers.onNext();
    });
    navigator.mediaSession.setActionHandler("seekto", details => {
      if (typeof details.seekTime === "number" && isFinite(a.duration)) {
        a.currentTime = Math.max(0, Math.min(a.duration, details.seekTime));
      }
    });
  } catch {}
}

function music() {
  const a = new Audio();
  a.preload = "auto";
  a.playsInline = true;
  a.crossOrigin = "anonymous";
  const dock = $(".dock");
  const vol = $("#vol");
  const playBtn = $("#play");
  const songEl = $("#song");

  const v0 = parseFloat(store.get("plb-vol", CONFIG.defaultVolume));
  let lastNonZeroVol = isNaN(v0) || v0 <= 0 ? CONFIG.defaultVolume : Math.min(1, v0);
  let userPaused = false;
  let resumeOnShow = false;
  let currentTrackTitle = CONFIG.song || "";

  let prevBtn = $("#kaysPrevBtn");
  let nextBtn = $("#kaysNextBtn");
  if (playBtn && playBtn.parentNode && !prevBtn) {
    prevBtn = document.createElement("button");
    prevBtn.id = "kaysPrevBtn";
    prevBtn.type = "button";
    prevBtn.className = "kays-nav-btn";
    prevBtn.title = "Lùi bài";
    prevBtn.setAttribute("aria-label", "Lùi bài");
    prevBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6l-8.5 6z"/></svg>';

    nextBtn = document.createElement("button");
    nextBtn.id = "kaysNextBtn";
    nextBtn.type = "button";
    nextBtn.className = "kays-nav-btn";
    nextBtn.title = "Qua bài ngẫu nhiên";
    nextBtn.setAttribute("aria-label", "Qua bài");
    nextBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l8.5 6L6 18V6zm10 0h2v12h-2V6z"/></svg>';

    playBtn.insertAdjacentElement("beforebegin", prevBtn);
    playBtn.insertAdjacentElement("afterend", nextBtn);
  }

  let seekInp = $("#kaysSeekInp");
  let curTxt = $("#kaysCurTxt");
  let durTxt = $("#kaysDurTxt");
  let volPct = $("#kaysVolPct");
  let muteBtn = $("#kaysMuteBtn");

  if (songEl && songEl.parentNode && !seekInp) {
    const subRow = document.createElement("div");
    subRow.className = "kays-media-subrow";

    const seekRow = document.createElement("div");
    seekRow.className = "kays-seek-row";
    seekRow.innerHTML = `
      <span class="kays-t-txt" id="kaysCurTxt">00:00</span>
      <input type="range" class="kays-seek-inp" id="kaysSeekInp" min="0" max="100" value="0" step="0.1" aria-label="Tua nhạc">
      <span class="kays-t-txt" id="kaysDurTxt">00:00</span>
    `;

    const volPill = document.createElement("div");
    volPill.className = "kays-vol-pill";

    muteBtn = document.createElement("button");
    muteBtn.id = "kaysMuteBtn";
    muteBtn.type = "button";
    muteBtn.className = "kays-mute-btn";
    muteBtn.title = "Tắt/Bật tiếng";
    muteBtn.setAttribute("aria-label", "Tắt/Bật tiếng");
    muteBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>';

    volPill.appendChild(muteBtn);
    if (vol) {
      vol.min = 0;
      vol.max = 1;
      vol.step = 0.01;
      volPill.appendChild(vol);
    }

    volPct = document.createElement("span");
    volPct.id = "kaysVolPct";
    volPct.className = "kays-vol-pct";
    volPct.textContent = "50%";
    volPill.appendChild(volPct);

    subRow.appendChild(seekRow);
    subRow.appendChild(volPill);

    songEl.insertAdjacentElement("afterend", subRow);
    seekInp = $("#kaysSeekInp");
    curTxt = $("#kaysCurTxt");
    durTxt = $("#kaysDurTxt");
  }

  const updateMuteIcon = v => {
    if (!muteBtn) return;
    if (v <= 0.01) {
      muteBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
    } else if (v < 0.55) {
      muteBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7 9v6h4l5 5V4l-5 5H7z"/></svg>';
    } else {
      muteBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    }
  };

  let lastPct = -1;
  const setVol = v => {
    const c = Math.max(0, Math.min(1, v));
    a.volume = c;
    if (c > 0.01) lastNonZeroVol = c;
    const pct = Math.round(c * 100);
    if (pct === lastPct) return;
    lastPct = pct;
    if (vol) {
      vol.value = c;
      vol.style.background = `linear-gradient(90deg, #ff2d55 0%, #8b5cf6 ${pct * 0.6}%, #00c6ff ${pct}%, rgba(255,255,255,0.24) ${pct}%)`;
    }
    if (volPct) volPct.textContent = pct + "%";
    updateMuteIcon(c);
    store.set("plb-vol", c);
  };

  setVol(isNaN(v0) ? CONFIG.defaultVolume : v0);

  if (vol) {
    vol.addEventListener("input", () => setVol(+vol.value), { passive: true });
    vol.addEventListener("change", () => setVol(+vol.value), { passive: true });
  }
  if (muteBtn) {
    muteBtn.onclick = () => {
      if (a.volume > 0.01) setVol(0);
      else setVol(lastNonZeroVol || CONFIG.defaultVolume || 0.5);
    };
  }

  const gh = CONFIG.githubMusic || {};
  let tracks = (Array.isArray(gh.tracks) ? gh.tracks : [])
    .map(t => typeof t === "string"
      ? { title: titleFromUrl(t), url: toRawGithubUrl(t) }
      : { title: t.title || titleFromUrl(t.url), url: toRawGithubUrl(t.url) })
    .filter(t => t.url && !/\/USER\/REPO\//i.test(t.url));

  let history = [];
  let histPos = -1;
  let seeking = false;
  let lastSeekPct = -1;

  const paintSeek = pct => {
    if (!seekInp) return;
    const c = Math.max(0, Math.min(100, pct || 0));
    const rounded = Math.round(c * 2) / 2;
    if (rounded === lastSeekPct) return;
    lastSeekPct = rounded;
    seekInp.style.background = `linear-gradient(90deg, #ff2d55 0%, #8b5cf6 ${rounded * 0.6}%, #00c6ff ${rounded}%, rgba(255,255,255,0.26) ${rounded}%)`;
  };

  const resetSeek = () => {
    lastSeekPct = -1;
    if (seekInp) {
      seekInp.value = 0;
      paintSeek(0);
    }
    if (curTxt) curTxt.textContent = "00:00";
    if (durTxt) durTxt.textContent = "00:00";
  };

  const pickRandomTrack = () => {
    if (!tracks.length) return null;
    if (tracks.length === 1) return tracks[0];
    const curTrack = histPos >= 0 ? history[histPos] : null;
    const pool = curTrack ? tracks.filter(t => t.url !== curTrack.url) : tracks;
    const list = pool.length ? pool : tracks;
    return list[Math.floor(Math.random() * list.length)];
  };

  const startPlay = () => {
    userPaused = false;
    return a.play().catch(() => {
      updateMarquee("Không phát được – kiểm tra link nhạc GitHub");
    });
  };

  const pausePlay = () => {
    userPaused = true;
    resumeOnShow = false;
    a.pause();
  };

  const applyTrack = (tr, autoPlay = false) => {
    if (!tr) {
      currentTrackTitle = "Chưa có link nhạc GitHub hợp lệ";
      updateMarquee(currentTrackTitle);
      return;
    }
    resetSeek();
    a.src = tr.url;
    a.load();
    currentTrackTitle = tr.title;
    updateMarquee(currentTrackTitle);
    syncMediaSession(a, currentTrackTitle, {
      onPlay: startPlay,
      onPause: pausePlay,
      onPrev: () => playPrevSong(!a.paused || !userPaused),
      onNext: () => playNextRandom(!a.paused || !userPaused)
    });
    if (autoPlay) startPlay();
  };

  const playNextRandom = (autoPlay = false) => {
    if (histPos < history.length - 1) {
      histPos += 1;
      applyTrack(history[histPos], autoPlay);
      return;
    }
    const tr = pickRandomTrack();
    if (!tr) {
      applyTrack(null, false);
      return;
    }
    history.push(tr);
    histPos = history.length - 1;
    applyTrack(tr, autoPlay);
  };

  const playPrevSong = (autoPlay = false) => {
    if (a.currentTime > 3) {
      a.currentTime = 0;
      resetSeek();
      return;
    }
    if (histPos > 0) {
      histPos -= 1;
      applyTrack(history[histPos], autoPlay);
      return;
    }
    const tr = pickRandomTrack();
    if (tr) {
      history.unshift(tr);
      histPos = 0;
      applyTrack(tr, autoPlay);
    }
  };

  if (prevBtn) prevBtn.onclick = () => playPrevSong(!a.paused);
  if (nextBtn) nextBtn.onclick = () => playNextRandom(!a.paused);

  if (playBtn) {
    playBtn.onclick = () => {
      if (!a.src) playNextRandom(false);
      if (!a.src) return;
      a.paused ? startPlay() : pausePlay();
    };
  }

  if (seekInp) {
    seekInp.addEventListener("input", () => {
      seeking = true;
      const pct = +seekInp.value;
      paintSeek(pct);
      if (isFinite(a.duration) && a.duration > 0 && curTxt) {
        curTxt.textContent = fmtTime((pct / 100) * a.duration);
      }
    }, { passive: true });
    seekInp.addEventListener("change", () => {
      if (isFinite(a.duration) && a.duration > 0) {
        a.currentTime = (+seekInp.value / 100) * a.duration;
      }
      seeking = false;
    }, { passive: true });
  }

  a.onloadedmetadata = () => {
    if (durTxt && isFinite(a.duration) && a.duration > 0) {
      durTxt.textContent = fmtTime(a.duration);
    }
  };

  a.ontimeupdate = () => {
    if (seeking || document.hidden) return;
    if (curTxt) curTxt.textContent = fmtTime(a.currentTime);
    if (durTxt && isFinite(a.duration) && a.duration > 0) {
      durTxt.textContent = fmtTime(a.duration);
      const pct = (a.currentTime / a.duration) * 100;
      if (seekInp) {
        seekInp.value = pct;
        paintSeek(pct);
      }
    }
  };

  a.onplay = () => {
    userPaused = false;
    if (dock) dock.classList.add("on");
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing";
  };
  a.onpause = () => {
    if (dock) dock.classList.remove("on");
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused";
    if (document.hidden && !userPaused) {
      resumeOnShow = true;
    }
  };
  a.onended = () => {
    if (gh.autoRandomOnEnd !== false) playNextRandom(true);
    else if (dock) dock.classList.remove("on");
  };
  a.onerror = () => {
    updateMarquee("Lỗi tải nhạc GitHub – bấm qua bài");
    if (dock) dock.classList.remove("on");
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && resumeOnShow && !userPaused && a.paused && a.src) {
      resumeOnShow = false;
      a.play().catch(() => {});
    }
  });

  addEventListener("resize", () => {
    const curTitle = $("#songMarqueeInner") ? $("#songMarqueeInner").textContent : "";
    if (curTitle) updateMarquee(curTitle);
  }, { passive: true });

  (async () => {
    if (gh.owner && gh.repo) {
      try {
        const fetched = await fetchGithubTracks(gh);
        if (fetched.length) tracks = fetched;
      } catch {}
    }
    playNextRandom(!!gh.autoPlayOnLoad);
  })();
}

function particles() {
  let cv = $("#sakuraCanvas");
  if (!cv) {
    cv = document.createElement("canvas");
    cv.id = "sakuraCanvas";
    cv.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20;transform:translate3d(0,0,0);will-change:transform";
    document.body.appendChild(cv);
  }
  const oldFx = $("#fx");
  if (oldFx) oldFx.style.display = "none";

  const ctx = cv.getContext("2d", { alpha: true, desynchronized: true });
  let W = 0, H = 0, petals = [], dpr = 1, run = true, rafId = 0, prevTs = 0;
  let wind = 0;
  const speedMul = Math.min(3.5, Math.max(0.5, CONFIG.sakuraSpeed || 2.2));
  const colors = ["#ffc2d9", "#ffb3cf", "#ffa1c4", "#ffd6e5"];

  const sprites = colors.map(col => {
    const sc = document.createElement("canvas");
    sc.width = sc.height = 40;
    const sctx = sc.getContext("2d");
    const r = 12;
    sctx.translate(20, 20);
    sctx.beginPath();
    sctx.moveTo(0, -r * 0.9);
    sctx.bezierCurveTo(r * 0.85, -r * 0.85, r * 1.05, r * 0.15, 0, r * 0.95);
    sctx.bezierCurveTo(-r * 1.05, r * 0.15, -r * 0.85, -r * 0.85, 0, -r * 0.9);
    sctx.closePath();
    sctx.fillStyle = col;
    sctx.fill();
    sctx.beginPath();
    sctx.moveTo(0, -r * 0.88);
    sctx.lineTo(0, -r * 0.52);
    sctx.strokeStyle = "rgba(255,255,255,0.65)";
    sctx.lineWidth = 1;
    sctx.stroke();
    return sc;
  });

  const makePetal = (randomY = true) => ({
    x: Math.random() * (W + 80) - 40,
    y: randomY ? Math.random() * H : -24 - Math.random() * 50,
    scale: (Math.random() * 0.42 + 0.6) * (0.72 + Math.random() * 0.36),
    z: Math.random() * 0.7 + 0.4,
    vy: (Math.random() * 1.1 + 1.2) * speedMul * 60,
    swayAmp: Math.random() * 0.9 + 0.5,
    swaySpd: (Math.random() * 0.022 + 0.015) * Math.min(speedMul, 2.2) * 60,
    phase: Math.random() * 6.2832,
    angle: Math.random() * 6.2832,
    spin: (Math.random() - 0.5) * 0.036 * Math.min(speedMul, 2.2) * 60,
    flipPhase: Math.random() * 6.2832,
    flipSpd: (Math.random() * 0.035 + 0.02) * Math.min(speedMul, 2.2) * 60,
    spr: sprites[(Math.random() * sprites.length) | 0],
    alpha: 0.55 + Math.random() * 0.35
  });

  const sizeCanvas = () => {
    dpr = Math.min(devicePixelRatio || 1, isLowEnd ? 1.2 : 1.5);
    W = window.innerWidth || document.documentElement.clientWidth || 390;
    H = window.innerHeight || document.documentElement.clientHeight || 844;
    cv.width = Math.max(1, Math.floor(W * dpr));
    cv.height = Math.max(1, Math.floor(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const maxCount = W < 700 ? (isLowEnd ? 18 : 26) : (isLowEnd ? 24 : 38);
    const count = Math.min(CONFIG.particles || 45, maxCount);
    petals = Array.from({ length: count }, () => makePetal(true));
  };

  const drawPetal = p => {
    const scaleX = Math.max(0.3, Math.abs(Math.cos(p.flipPhase))) * p.scale;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.scale(scaleX, p.scale);
    ctx.globalAlpha = p.alpha;
    ctx.drawImage(p.spr, -20, -20);
    ctx.restore();
  };

  const onMove = e => {
    wind = ((e.clientX / (W || 1)) - 0.5) * 44;
  };
  const onResize = () => sizeCanvas();
  const onVis = () => {
    run = !document.hidden;
    cancelAnimationFrame(rafId);
    prevTs = 0;
    if (run && !reduce) rafId = requestAnimationFrame(loop);
  };

  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("resize", onResize, { passive: true });
  document.addEventListener("visibilitychange", onVis);

  const loop = ts => {
    if (!run) return;
    if (!prevTs) prevTs = ts;
    const dt = Math.min((ts - prevTs) / 1000, 0.04);
    prevTs = ts;

    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.phase += p.swaySpd * dt;
      p.flipPhase += p.flipSpd * dt;
      p.angle += p.spin * dt;
      p.y += p.vy * (0.72 + p.z * 0.45) * dt;
      p.x += (Math.sin(p.phase) * p.swayAmp * p.z * 60 + wind * p.z) * dt;

      if (p.y > H + 28 || p.x < -70 || p.x > W + 70) {
        petals[i] = makePetal(false);
        continue;
      }
      drawPetal(p);
    }
    rafId = requestAnimationFrame(loop);
  };

  sizeCanvas();
  if (reduce) {
    petals.slice(0, 10).forEach(drawPetal);
  } else {
    rafId = requestAnimationFrame(loop);
  }
}

function interactions() {
  const lightEl = $("#light"), bg = $("#bg");
  let sy = 0, ox = 0, oy = 0, lx = 0, ly = 0, dirty = false;

  const flush = () => {
    dirty = false;
    if (bg) bg.style.transform = `translate3d(${ox.toFixed(1)}px,${(oy - sy * 0.03).toFixed(1)}px,0) scale(1.015)`;
    if (lightEl) {
      lightEl.style.setProperty("--lx", lx + "px");
      lightEl.style.setProperty("--ly", ly + "px");
    }
  };
  const schedule = () => {
    if (!dirty) { dirty = true; requestAnimationFrame(flush); }
  };

  addEventListener("pointermove", e => {
    lx = e.clientX; ly = e.clientY;
    ox = (0.5 - e.clientX / (innerWidth || 1)) * 14;
    oy = (0.5 - e.clientY / (innerHeight || 1)) * 14;
    schedule();
  }, { passive: true });

  addEventListener("scroll", () => { sy = scrollY; schedule(); }, { passive: true });

  addEventListener("deviceorientation", e => {
    if (e.gamma == null) return;
    ox = Math.max(-1, Math.min(1, e.gamma / 30)) * -12;
    oy = Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * -12;
    schedule();
  }, { passive: true });

  if (fine) {
    $$(".tilt").forEach(el => {
      let tRaf = 0, rect = null;
      el.addEventListener("pointerenter", () => { rect = el.getBoundingClientRect(); }, { passive: true });
      el.addEventListener("pointermove", e => {
        if (tRaf) return;
        const cx = e.clientX, cy = e.clientY;
        tRaf = requestAnimationFrame(() => {
          tRaf = 0;
          const r = rect || el.getBoundingClientRect();
          const x = (cx - r.left) / (r.width || 1);
          const y = (cy - r.top) / (r.height || 1);
          el.style.setProperty("--px", (x * 100).toFixed(1) + "%");
          el.style.setProperty("--py", (y * 100).toFixed(1) + "%");
          const k = el.classList.contains("card") ? 4 : 5.5;
          el.style.setProperty("--rx", ((0.5 - y) * k).toFixed(2) + "deg");
          el.style.setProperty("--ry", ((x - 0.5) * k * 1.25).toFixed(2) + "deg");
        });
      }, { passive: true });
      el.addEventListener("pointerleave", () => {
        rect = null;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      }, { passive: true });
    });

    $$(".mag").forEach(el => {
      let mRaf = 0, rect = null;
      el.addEventListener("pointerenter", () => { rect = el.getBoundingClientRect(); }, { passive: true });
      el.addEventListener("pointermove", e => {
        if (mRaf) return;
        const cx = e.clientX, cy = e.clientY;
        mRaf = requestAnimationFrame(() => {
          mRaf = 0;
          const r = rect || el.getBoundingClientRect();
          el.style.transform = `translate3d(${((cx - r.left - r.width / 2) * 0.28).toFixed(1)}px,${((cy - r.top - r.height / 2) * 0.28).toFixed(1)}px,0) scale(1.05)`;
        });
      }, { passive: true });
      el.addEventListener("pointerleave", () => { rect = null; el.style.transform = ""; }, { passive: true });
    });

    const c = $("#cur"), d = $("#curDot");
    let x = 0, y = 0, tx = 0, ty = 0, cRaf = 0;
    if (c && d) {
      const stepCursor = () => {
        x += (tx - x) * 0.34;
        y += (ty - y) * 0.34;
        c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
        if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) {
          cRaf = requestAnimationFrame(stepCursor);
        } else {
          cRaf = 0;
        }
      };
      addEventListener("pointermove", e => {
        tx = e.clientX; ty = e.clientY;
        d.style.transform = `translate3d(${tx}px,${ty}px,0)`;
        if (!cRaf) cRaf = requestAnimationFrame(stepCursor);
      }, { passive: true });
      document.addEventListener("pointerover", e => c.classList.toggle("hv", !!e.target.closest("a,button,input")), { passive: true });
    }
  }

  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) {
      const t = en.target; t.classList.add("in"); io.unobserve(t);
      setTimeout(() => { t.style.transitionDelay = ""; }, 700);
    }
  }), { threshold: 0.06 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = Math.min(i, 5) * 45 + "ms"; io.observe(el); });
}

render(); theme(); clock(); accent(); music(); particles(); interactions();
const hide = () => { const ld = $("#loader"); if (ld) setTimeout(() => ld.classList.add("off"), 300); };
const bgi = $("#bgImg");
if (bgi) {
  (bgi.complete ? hide : () => { bgi.onload = bgi.onerror = hide; setTimeout(hide, 2000); })();
} else {
  hide();
}
