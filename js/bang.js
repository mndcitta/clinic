// MÀN HÌNH THÔNG TIN (treo ở quầy / phòng chờ): đang phục vụ, đang chờ, sắp tới, đội ngũ,
// QR cài app, thời tiết, video giới thiệu dịch vụ. Chạm 1 vùng: phóng to; chạm lại: trở về.
// Dùng chung cho: bang.html (trình duyệt toàn màn hình trên máy chủ phụ) và app của quản trị (nút "Xem màn hình").
window.Bang = (function () {
  'use strict';
  const APP_URL = 'https://mndcitta.github.io/clinic/';
  const CSS = `
.bang{--bg:#f7f2e8;--card:#fffdf8;--card2:#fbf8f0;--ink:#2b2418;--muted:#7d7262;--gold:#8a6d24;--gold2:#b8973f;--line:#e6dcc6;--live:#2f7d5b;--wait:#b7791f;--rain:#2b6cb0;--on:#fff;
  position:fixed;inset:0;background:var(--bg);color:var(--ink);font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans",sans-serif;
  font-size:clamp(13px,2.25vh,34px);display:grid;grid-template-rows:auto 1fr;overflow:hidden;z-index:9000}
.bang *{box-sizing:border-box}
.bang .b-top{display:flex;align-items:center;gap:1.4em;padding:.7em 1.6em;border-bottom:2px solid var(--gold2);background:var(--card)}
.bang .b-logo{height:3.6em;width:auto}
.bang .b-name{font-size:2.2em;font-weight:600;color:var(--gold);letter-spacing:.02em;line-height:1.2;white-space:nowrap}
.bang .b-clock{margin-left:auto;text-align:right;line-height:1.1}
.bang .b-dt{display:flex;align-items:baseline;gap:.6em;justify-content:flex-end;white-space:nowrap}
.bang .b-date{color:var(--muted);font-size:2.2em}
.bang .b-time{font-size:2.6em;font-weight:400;font-variant-numeric:tabular-nums;color:var(--ink)}
.bang .b-off{color:#b3261e;font-size:.8em}
.bang .b-main{display:grid;grid-template-columns:2.1fr 1fr 1fr;gap:1.1em;padding:1.1em 1.4em;min-height:0;position:relative}
.bang .b-main .b-card{cursor:pointer;-webkit-tap-highlight-color:transparent}
.bang .b-main.zoom .b-card:not(.big){visibility:hidden}
.bang .b-card.big{position:absolute;inset:.55em .7em;z-index:5;font-size:2em}
.bang .b-card.big.b-wxc{font-size:1.45em}
.bang .b-card.pin::after{content:'';position:absolute;bottom:.35em;right:.45em;width:1.3em;height:1.3em;background:var(--gold);
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M16 9V4h1a1 1 0 0 0 0-2H7a1 1 0 0 0 0 2h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z'/%3E%3C/svg%3E") center/contain no-repeat;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M16 9V4h1a1 1 0 0 0 0-2H7a1 1 0 0 0 0 2h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z'/%3E%3C/svg%3E") center/contain no-repeat}
.bang .b-main{touch-action:manipulation;user-select:none;-webkit-user-select:none}
.bang .b-card.big .b-serve{grid-template-columns:repeat(auto-fill,minmax(12em,1fr))}
.bang .b-card.big.b-qr{justify-content:center}
.bang .b-card.big.b-qr img{width:auto;height:min(58vh,100%);max-width:100%}
.bang .b-col{display:flex;flex-direction:column;gap:1.1em;min-height:0;min-width:0}
.bang .b-card{background:var(--card);border:1px solid var(--line);border-radius:.8em;padding:.8em 1em;min-height:0;overflow:hidden;display:flex;flex-direction:column}
.bang .b-grow{flex:1 1 0}
.bang h3{margin:0 0 .5em;font-size:.85em;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);display:flex;align-items:center;gap:.5em}
.bang h3 .n{margin-left:auto;background:var(--gold);color:var(--on);border-radius:1em;padding:.05em .6em;font-size:.95em;letter-spacing:0}
.bang .dot{width:.6em;height:.6em;border-radius:50%;display:inline-block;background:var(--live);box-shadow:0 0 0 .25em rgba(47,125,91,.15)}
.bang .dot.w{background:var(--wait);box-shadow:0 0 0 .25em rgba(183,121,31,.15)}
.bang .b-serve{display:grid;grid-template-columns:repeat(auto-fill,minmax(14em,1fr));gap:.7em;align-content:start;overflow:hidden;flex:1 1 0;min-height:0}
.bang .b-s{border:1px solid var(--line);border-left:.3em solid var(--live);border-radius:.6em;padding:.55em .8em;background:var(--card2)}
.bang .b-s .c{font-size:1.25em;font-weight:600}
.bang .b-s .sv{color:var(--ink);margin:.1em 0 .25em}
.bang .b-s .who{color:var(--muted);font-size:.9em}
.bang .b-s .t{float:right;color:var(--live);font-weight:600;font-variant-numeric:tabular-nums}
.bang .b-two{display:grid;grid-template-columns:1fr 1fr;gap:1.1em;min-height:0;flex:1 1 0}
.bang ul{list-style:none;margin:0;padding:0;overflow:hidden;flex:1 1 0;min-height:0}
.bang li{display:flex;gap:.7em;align-items:baseline;padding:.42em 0;border-bottom:1px dashed var(--line)}
.bang li:last-child{border-bottom:0}
.bang li .tm{font-variant-numeric:tabular-nums;color:var(--gold);font-weight:600;min-width:3em}
.bang li .bd{min-width:0;flex:1}
.bang li .bd b{font-weight:600}
.bang li .bd div{color:var(--muted);font-size:.88em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bang .empty{color:var(--muted);font-style:italic;padding:.4em 0}
.bang .more{color:var(--muted);font-size:.85em;padding-top:.3em}
.bang .b-staff li .st{margin-left:auto;font-size:.8em;border-radius:1em;padding:.1em .6em;white-space:nowrap}
.bang .b-staff .st.busy{background:rgba(47,125,91,.12);color:var(--live)}
.bang .b-staff .st.prep{background:rgba(183,121,31,.14);color:var(--wait)}
.bang .b-qr{align-items:center;text-align:center}
.bang .b-qr img{width:min(100%,13em);height:auto;image-rendering:pixelated;margin:.2em auto .4em;display:block;border-radius:.4em}
.bang .b-qr p{margin:0;color:var(--muted);font-size:.9em;line-height:1.35}
.bang .b-qr p b{color:var(--ink)}
.bang .b-wnow{display:flex;align-items:center;gap:.6em}
.bang .b-wnow .ic{font-size:2.6em;line-height:1}
.bang .b-wnow .tp{font-size:2.2em;font-weight:300}
.bang .b-wnow .ds{color:var(--muted);font-size:.9em;line-height:1.3}
.bang .b-wdays{display:grid;grid-template-columns:repeat(3,1fr);gap:.4em;margin-top:.6em;text-align:center}
.bang .b-wdays>div{background:var(--card2);border-radius:.5em;padding:.35em .2em;font-size:.88em}
.bang .b-wdays .ic{font-size:1.6em;display:block;line-height:1.3}
.bang .rn{color:var(--rain);font-size:.85em}
.bang .b-wtop{display:flex;align-items:center;gap:1.2em;flex-wrap:wrap}
.bang .b-whours{display:grid;grid-template-columns:repeat(6,1fr);gap:.4em;flex:1;min-width:0;text-align:center}
.bang .b-whours>div{background:var(--card2);border-radius:.5em;padding:.3em .2em}
.bang .b-whours .ic{font-size:1.5em;display:block;line-height:1.3}
.bang .b-whours b{color:var(--gold)}
.bang .b-week{grid-template-columns:repeat(6,1fr);margin-top:.9em;flex:1}
.bang .b-week>div{display:flex;flex-direction:column;justify-content:center;gap:.15em}
.bang .b-week .ic{font-size:2.2em}
.bang .b-week .wd{color:var(--muted);font-size:.85em}
.bang .b-vid{padding:0;position:relative;background:#000}
.bang .b-vid h3{position:absolute;top:.55em;left:.8em;right:.8em;z-index:2;margin:0;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.7);pointer-events:none}
.bang .b-vid video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;pointer-events:none}
.bang .b-vid .vt{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:1.2em .9em .5em;color:#fff;font-size:.9em;
  background:linear-gradient(transparent,rgba(0,0,0,.65));white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.bang .b-vid .vt:empty{display:none}
.bang .b-vid .poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.bang .b-vid .play{position:absolute;left:50%;top:50%;width:4.4em;height:3.1em;transform:translate(-50%,-50%);z-index:3;border-radius:.85em;
  background:rgba(230,33,23,.92);box-shadow:0 .25em .9em rgba(0,0,0,.45);pointer-events:none}
.bang .b-vid .play::after{content:'';position:absolute;left:50%;top:50%;transform:translate(-38%,-50%);
  border-style:solid;border-width:.78em 0 .78em 1.35em;border-color:transparent transparent transparent #fff}
.bang .b-vid .empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:2.5em 1em 1em;color:#bbb}
.bang .b-card.big.b-vid{position:fixed;inset:0;border:0;border-radius:0;z-index:8}
.bang .b-card.big.b-vid h3{font-size:.55em}
.bang .b-card.big.b-vid .vt{font-size:.5em}
.bang .b-card.big.b-vid .empty{font-size:.6em}
.bang .b-vid h3,.bang .b-vid .vt,.bang .b-vid.pin::after{transition:opacity .8s}
.bang .b-vid.big.quiet h3,.bang .b-vid.big.quiet .vt,.bang .b-vid.big.quiet.pin::after{opacity:0}
.bang .b-x{position:absolute;bottom:.5em;right:.5em;border:0;background:var(--line);color:var(--ink);border-radius:50%;width:2.2em;height:2.2em;font-size:1em;cursor:pointer;z-index:9}
@media (max-aspect-ratio:1/1){.bang:not(.fit){font-size:clamp(11px,1.3vh,26px)}.bang:not(.fit) .b-main{grid-template-columns:1fr 1fr}.bang:not(.fit) .b-col.main{grid-column:1/-1}}
/* xem truoc trong app: dung khung 1280x720 nhu man hinh Pi, thu nho cho vua; dien thoai cam doc -> xoay ngang */
.bang-stage{position:fixed;inset:0;background:#000;z-index:9000;overflow:hidden;touch-action:none}
.bang.fit{position:absolute;inset:auto;left:0;top:0;width:1280px;height:720px;font-size:16.2px;transform-origin:0 0}
.bang-stage>.b-x{position:fixed;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));z-index:9002;border:0;background:rgba(255,255,255,.88);color:#111;border-radius:50%;width:40px;height:40px;font-size:18px;cursor:pointer}
.bang-stage>.b-who{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(8px,env(safe-area-inset-bottom));z-index:9001;color:#ccc;font:13px system-ui,sans-serif;background:rgba(0,0,0,.6);padding:4px 10px;border-radius:12px;pointer-events:none}
`;
  // Giao diện màn hình phụ (quản trị chọn trong app: Màn hình phụ → Giao diện). dark: dùng logo chữ MND nền trong suốt.
  // thứ tự biến: bg, card, card2, ink, muted, gold, gold2, line, live, wait, rain, on
  const VARS = ['bg', 'card', 'card2', 'ink', 'muted', 'gold', 'gold2', 'line', 'live', 'wait', 'rain', 'on'];
  const THEMES = {
    kem:  { name: 'Kem — vàng MND (sáng)', c: ['#f7f2e8', '#fffdf8', '#fbf8f0', '#2b2418', '#7d7262', '#8a6d24', '#b8973f', '#e6dcc6', '#2f7d5b', '#b7791f', '#2b6cb0', '#fff'] },
    toi:  { name: 'Tối — vàng MND', dark: 1, c: ['#14120f', '#1d1a16', '#24201b', '#f3ece0', '#a89d8b', '#d4b05a', '#b8973f', '#3a332a', '#4fb286', '#e0a33c', '#7fb3e8', '#14120f'] },
    ngoc: { name: 'Xanh ngọc', c: ['#eef6f3', '#ffffff', '#f5faf8', '#18302a', '#5d7a72', '#21806a', '#3aa58b', '#cfe4dd', '#21806a', '#b7791f', '#2b6cb0', '#fff'] },
    hong: { name: 'Hồng phấn', c: ['#fbf1f3', '#ffffff', '#fdf6f7', '#3a2128', '#8a6670', '#b4506a', '#d27a91', '#f0d5dc', '#2f7d5b', '#b7791f', '#2b6cb0', '#fff'] },
    bien: { name: 'Xanh biển', c: ['#eef3fb', '#ffffff', '#f5f8fd', '#17243a', '#5b6b85', '#2557a7', '#4f7fd0', '#d4def0', '#2f7d5b', '#b7791f', '#2557a7', '#fff'] },
    dem:  { name: 'Đêm xanh (tối)', dark: 1, c: ['#0d1117', '#161b22', '#1c232c', '#e6edf3', '#8b98a5', '#e3b341', '#c69026', '#30363d', '#3fb950', '#d29922', '#79c0ff', '#0d1117'] },
    tp:   { name: 'Tương phản cao (dễ đọc xa)', dark: 1, c: ['#000000', '#000000', '#111111', '#ffffff', '#dddddd', '#ffd400', '#ffd400', '#777777', '#3dff7a', '#ffb000', '#8fd0ff', '#000'] },
  };
  const applyTheme = (box, logo, key) => {
    const t = THEMES[key] || THEMES.kem;
    VARS.forEach((v, i) => box.style.setProperty('--' + v, t.c[i]));
    const src = t.dark ? 'logo-mnd.png' : 'logo.png';
    if (logo.getAttribute('src') !== src) logo.setAttribute('src', src);
  };

  // ---------- ngôn ngữ màn hình (quản trị chọn: Tiếng Việt / English) ----------
  const LANGS = { vi: 'Tiếng Việt', en: 'English' };
  const TX = {
    vi: { welcome: 'Chào mừng quý khách', serving: 'Đang phục vụ', waiting: 'Đang chờ', upcoming: 'Sắp tới', staff: 'Bác sĩ & nhân viên',
      video: 'Giới thiệu dịch vụ', noVid: 'Chưa có video (quản trị: Hệ thống → Màn hình phụ → Video)', vidHere: 'Video chỉ phát trên màn hình tại máy chủ', app: 'Ứng dụng khách hàng', scan: 'Quét bằng camera điện thoại', scan2: 'để cài app: xem lịch hẹn, đặt lịch, gói dịch vụ',
      weather: 'Thời tiết', noServe: 'Chưa có khách đang làm dịch vụ', noWait: 'Không có khách chờ', noUp: 'Chưa có lịch trong 2 giờ tới',
      noStaff: 'Chưa có ca đang làm', none: 'Chưa có', busy: 'Đang làm', prep: 'Chuẩn bị', times: n => `${n} lượt`, more: n => `+ ${n} nữa`,
      left: n => `còn ${n}′`, dr: 'BS', guest: 'Khách', service: 'Dịch vụ', off: 'Màn hình đang tắt trong cài đặt', lost: 'Mất kết nối máy chủ - đang thử lại…',
      noPlace: 'Chưa chọn nơi xem thời tiết (quản trị: Hệ thống → Màn hình phụ)', noWx: 'Chưa lấy được thời tiết (cần Internet)',
      hum: 'ẩm', today: 'Hôm nay', next: 'Các giờ tới', week: '6 ngày tới',
      dow: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], dow3: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] },
    en: { welcome: 'Welcome', serving: 'In service', waiting: 'Waiting', upcoming: 'Coming up', staff: 'Doctors & staff',
      video: 'Our services', noVid: 'No videos yet (admin: System → Secondary screens → Videos)', vidHere: 'Videos play on the screen at the server only', app: 'Client app', scan: 'Scan with your phone camera', scan2: 'to install the app: bookings, appointments, packages',
      weather: 'Weather', noServe: 'No clients in service', noWait: 'No one waiting', noUp: 'No bookings in the next 2 hours',
      noStaff: 'No one on duty yet', none: 'None yet', busy: 'Busy', prep: 'Getting ready', times: n => `${n} ${n === 1 ? 'time' : 'times'}`, more: n => `+ ${n} more`,
      left: n => `${n}′ left`, dr: 'Dr.', guest: 'Guest', service: 'Service', off: 'Screen is switched off in settings', lost: 'Server connection lost - retrying…',
      noPlace: 'No weather location set (admin: System → Secondary screens)', noWx: 'Weather not available (needs Internet)',
      hum: 'humidity', today: 'Today', next: 'Next hours', week: 'Next 6 days',
      dow: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], dow3: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] },
  };
  let lang = 'vi';
  const t = k => (TX[lang] || TX.vi)[k];

  const h = (tag, attrs, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k === 'class') el.className = v; else el.setAttribute(k, v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
    return el;
  };
  // Tên khách trên màn hình chung: chỉ hiện đủ tên gọi, họ + tên đệm viết tắt ("Nguyễn Thị Lan" -> "N. T. Lan")
  const mask = n => {
    const w = String(n || '').trim().split(/\s+/).filter(Boolean);
    if (!w.length) return t('guest');
    return w.length === 1 ? w[0] : w.slice(0, -1).map(x => x[0].toLocaleUpperCase('vi') + '.').join(' ') + ' ' + w[w.length - 1];
  };
  const pad = n => String(n).padStart(2, '0');
  const hm = ms => { const d = new Date(ms); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const who = (staff, title) => staff ? (title ? `${title} ${staff}` : staff) : '';

  // ---------- thời tiết (Open-Meteo, miễn phí, không cần khóa) ----------
  const WX = [[0, '☀️', 'Trời quang', 'Clear'], [1, '🌤️', 'Ít mây', 'Mostly clear'], [2, '⛅', 'Có mây', 'Partly cloudy'], [3, '☁️', 'Nhiều mây', 'Cloudy'],
    [48, '🌫️', 'Sương mù', 'Fog'], [57, '🌦️', 'Mưa phùn', 'Drizzle'], [61, '🌦️', 'Mưa nhỏ', 'Light rain'], [63, '🌧️', 'Mưa vừa', 'Rain'],
    [67, '🌧️', 'Mưa to', 'Heavy rain'], [77, '❄️', 'Tuyết', 'Snow'], [80, '🌦️', 'Mưa rào nhẹ', 'Light showers'], [82, '🌧️', 'Mưa rào', 'Showers'],
    [86, '❄️', 'Mưa tuyết', 'Snow showers'], [99, '⛈️', 'Dông', 'Thunderstorm']];
  const wx = c => { let r = WX[WX.length - 1]; for (const w of WX) if (c <= w[0]) { r = w; break; } return { ic: r[1], ds: lang === 'en' ? r[3] : r[2] }; };
  // place = "Tên|vĩ độ|kinh độ". Lấy hiện tại + theo giờ + 7 ngày; giữ 30 phút; mất mạng thì dùng bản cũ.
  async function weather(place) {
    const [name, lat, lon] = String(place || '').split('|');
    if (!lat || !lon) return null;
    const key = 'bang-thoi-tiet';
    let c = null;
    try { c = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
    if (c && c.place === place && c.hourly && Date.now() - c.at < 30 * 60000) return c;
    try {
      const u = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}` +
        '&current=temperature_2m,relative_humidity_2m,weather_code' +
        '&hourly=temperature_2m,weather_code,precipitation_probability' +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
        '&timezone=auto&forecast_days=7';
      const r = await fetch(u);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      c = { place, name, at: Date.now(), cur: j.current, hourly: j.hourly, daily: j.daily };
      try { localStorage.setItem(key, JSON.stringify(c)); } catch (e) {}
      return c;
    } catch (e) { return c && c.place === place ? c : null; }
  }

  function mount(root, opt) {
    if (!document.getElementById('bang-css')) document.head.append(h('style', { id: 'bang-css' }, CSS));
    const time = h('span', { class: 'b-time' }), date = h('span', { class: 'b-date' }), off = h('div', { class: 'b-off' });
    const name = h('div', { class: 'b-name' });
    const logo = h('img', { class: 'b-logo', src: 'logo.png', alt: '' });
    const serve = h('div', { class: 'b-serve' }), nServe = h('span', { class: 'n' });
    const waitL = h('ul'), nWait = h('span', { class: 'n' }), upL = h('ul'), nUp = h('span', { class: 'n' });
    const staffL = h('ul'), qr = h('div', { class: 'b-card b-qr', 'data-k': 'qr' }), wxBox = h('div', { style: 'display:flex;flex-direction:column;flex:1;min-height:0' });
    const T = {};   // tiêu đề các vùng (đổi theo ngôn ngữ)
    const head = (k, ...extra) => (T[k] = h('span', {}), h('h3', {}, ...extra.slice(0, 1), T[k], ...extra.slice(1)));
    // Video giới thiệu dịch vụ. Ô nhỏ: ảnh đại diện (1 khung hình của video) + nút ▶, đổi video mỗi 20 giây.
    // Chạm phóng to: phát lần lượt các video; hết 1 vòng thì tự trở về ô nhỏ (ghim = phát mãi).
    // Giữ 1 thẻ <video> suốt (vẽ lại màn hình không làm giật video).
    const vid = h('video', { muted: '', playsinline: '', preload: 'metadata' }), vTitle = h('div', { class: 'vt' }), vEmpty = h('div', { class: 'empty' });
    const vBtn = h('div', { class: 'play' }), vImg = h('img', { class: 'poster', alt: '' });
    vImg.hidden = true;
    vid.muted = true;
    const vHead = head('video'), vidCard = h('div', { class: 'b-card b-grow b-vid', 'data-k': 'video' }, vHead, vEmpty);
    let vids = [], vIdx = 0, vKey = null, vFail = 0, vBig = null, vStart = 0;
    // Phóng to video: chữ + dấu ghim hiện 4 giây rồi mờ đi (video chưa chạy thì giữ, 1 giây sau xem lại).
    // Hiện lại khi phóng to, khi ghim và khi sang video khác.
    let vQuiet = null;
    const vHide = () => {
      if (zoomed !== vidCard) return;
      if (!vids.length || vid.paused || vid.readyState < 3) { vQuiet = setTimeout(vHide, 1000); return; }
      vidCard.classList.add('quiet');
    };
    const vLabels = () => { clearTimeout(vQuiet); vidCard.classList.remove('quiet'); if (zoomed === vidCard) vQuiet = setTimeout(vHide, 4000); };
    const main = h('div', { class: 'b-main' },
      h('div', { class: 'b-col main' },
        h('div', { class: 'b-card b-grow', 'data-k': 'serving' }, head('serving', h('span', { class: 'dot' }), nServe), serve),
        h('div', { class: 'b-two' },
          h('div', { class: 'b-card', 'data-k': 'waiting' }, head('waiting', h('span', { class: 'dot w' }), nWait), waitL),
          h('div', { class: 'b-card', 'data-k': 'upcoming' }, head('upcoming', null, nUp), upL))),
      h('div', { class: 'b-col' },
        h('div', { class: 'b-card b-grow b-staff', 'data-k': 'staff', style: 'flex-grow:1.8' }, head('staff'), staffL),
        vidCard),
      h('div', { class: 'b-col' }, qr, h('div', { class: 'b-card b-grow b-wxc', 'data-k': 'weather' }, head('weather'), wxBox)));
    const box = h('div', { class: 'bang' },
      h('div', { class: 'b-top' }, logo, name, h('div', { class: 'b-clock' }, h('div', { class: 'b-dt' }, date, time), off)),
      main,
      opt.onClose && !opt.fit && h('button', { class: 'b-x', title: 'Đóng', onclick: () => opt.onClose() }, '✕'));
    // opt.fit: xem truoc dung kich thuoc man hinh Pi (1280x720), thu nho vua man hinh; cam doc thi xoay 90 do cho to nhat
    let stage = null, fitNow = null;
    if (opt.fit) {
      box.classList.add('fit');
      stage = h('div', { class: 'bang-stage' }, box, opt.who && h('div', { class: 'b-who' }, opt.who),
        opt.onClose && h('button', { class: 'b-x', title: 'Đóng', onclick: () => opt.onClose() }, '✕'));
      fitNow = () => {
        const W = innerWidth, H = innerHeight, rot = H > W * 1.1;
        const s = rot ? Math.min(H / 1280, W / 720) : Math.min(W / 1280, H / 720);
        box.style.transform = rot ? `translate(${(W + 720 * s) / 2}px,${(H - 1280 * s) / 2}px) rotate(90deg) scale(${s})`
          : `translate(${(W - 1280 * s) / 2}px,${(H - 720 * s) / 2}px) scale(${s})`;
      };
      fitNow();
      addEventListener('resize', fitNow);
      root.append(stage);
    } else root.append(box);

    // Chạm 1 vùng: phóng to vùng đó phủ hết phần dưới thanh tiêu đề (các vùng khác ẩn đi);
    // chạm lần nữa (hoặc sau 2 phút) trở về như cũ
    // Chạm nhanh 2 lần (như nhấp đúp): phóng to và GHIM (📌, không tự trở về); chạm 1 lần để trở về.
    let zoomed = null, zoomTimer = null, lastTap = 0, lastCard = null;
    // vùng đang ghim được nhớ trong trình duyệt của màn hình phụ -> tải lại / mất điện / khởi động lại vẫn ghim như cũ
    const PIN_KEY = 'bang-ghim', savePin = k => { if (!opt.reloadOnUpdate) return; try { if (k) localStorage.setItem(PIN_KEY, k); else localStorage.removeItem(PIN_KEY); } catch (e) {} };
    const unzoom = () => { if (zoomed) zoomed.classList.remove('big', 'pin'); zoomed = null; main.classList.remove('zoom'); clearTimeout(zoomTimer); savePin(''); vLabels(); };
    const redraw = () => { if (last) render(last); drawWx(); };
    const zoom = (card, pin) => {
      zoomed = card; card.classList.add('big'); card.classList.toggle('pin', !!pin); main.classList.add('zoom');
      clearTimeout(zoomTimer);
      savePin(pin ? card.dataset.k : '');
      vLabels();
      // vùng video: không hẹn 2 phút (video có thể dài hơn) - tự trở về khi phát hết 1 vòng
      if (!pin && card !== vidCard) zoomTimer = setTimeout(() => { unzoom(); redraw(); }, 120000);
    };
    main.addEventListener('click', e => {
      const card = e.target.closest('.b-card');
      if (!card) return;
      const now = Date.now(), dbl = card === lastCard && now - lastTap < 400;
      lastTap = dbl ? 0 : now; lastCard = card;
      if (dbl) { unzoom(); zoom(card, true); }          // lần chạm thứ 2 nhanh: giữ phóng to + ghim
      else if (card === zoomed) unzoom();               // chạm 1 lần vào vùng đang phóng to: trở về
      else { unzoom(); zoom(card, false); }             // chạm 1 lần: phóng to (tự trở về sau 2 phút)
      redraw();   // vẽ lại: danh sách hiện thêm dòng khi phóng to / bớt khi thu nhỏ; thời tiết thêm chi tiết
    });
    main.addEventListener('dblclick', e => e.preventDefault());
    const lim = n => (zoomed ? 60 : n);

    const tick = () => {
      const d = new Date();
      time.textContent = hm(d.getTime());
      date.textContent = `${t('dow')[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    };
    // vẽ danh sách rồi bỏ bớt dòng cuối cho tới khi vừa khung (không có dòng bị cắt ngang), thay bằng "+N nữa"
    const fit = (el, total, moreTag) => {
      let shown = el.children.length;
      const over = () => el.clientHeight && el.lastElementChild.getBoundingClientRect().bottom > el.getBoundingClientRect().bottom + 1;
      if (shown >= total && !over()) return;
      const more = h(moreTag, { class: 'more' }, t('more')(total - shown));
      el.append(more);
      while (shown > 0 && over()) { el.children[shown - 1].remove(); shown--; more.textContent = t('more')(total - shown); }
    };
    const list = (ul, rows, max, fn, emptyText) => {
      ul.replaceChildren(...(rows.length ? rows.slice(0, max).map(fn) : [h('li', { class: 'empty' }, emptyText)]));
      if (rows.length) fit(ul, rows.length, 'li');
    };
    let last = null, qrFor = null, place = null, verSeen = null, wxData = null;
    function render(d) {
      // màn hình trên máy chủ phụ: máy chủ lên bản mới -> tải lại trang để dùng giao diện / mã mới
      if (opt.reloadOnUpdate && d.ver) { if (verSeen && verSeen !== d.ver) { location.reload(); return; } verSeen = d.ver; }
      last = d;
      applyTheme(box, logo, opt.theme || d.theme);
      const nl = TX[opt.lang || d.lang] ? (opt.lang || d.lang) : 'vi';
      if (nl !== lang) { lang = nl; qrFor = null; tick(); drawWx(); }
      for (const k in T) T[k].textContent = t(k);
      name.textContent = t('welcome');
      const now = Date.now();
      nServe.textContent = d.serving.length; nWait.textContent = d.waiting.length; nUp.textContent = d.upcoming.length;
      serve.replaceChildren(...(d.serving.length ? d.serving.slice(0, lim(12)).map(a => {
        const left = a.end_at ? Math.round((a.end_at - now) / 60000) : null;
        const tm = left != null && left > 0 ? t('left')(left) : `${Math.max(0, Math.round((now - a.start_at) / 60000))}′`;
        return h('div', { class: 'b-s' }, h('span', { class: 't' }, tm), h('div', { class: 'c' }, mask(a.customer)),
          h('div', { class: 'sv' }, a.service || t('service')),
          h('div', { class: 'who' }, [who(a.staff, a.staff_title), a.doctor && `${t('dr')} ${a.doctor}`].filter(Boolean).join(' · ') || '—'));
      }) : [h('div', { class: 'empty' }, t('noServe'))]));
      if (d.serving.length) fit(serve, d.serving.length, 'div');
      const row = a => h('li', {}, h('span', { class: 'tm' }, hm(a.start_at)),
        h('div', { class: 'bd' }, h('b', {}, mask(a.customer)), h('div', {}, [a.service, a.staff].filter(Boolean).join(' · '))));
      list(waitL, d.waiting, lim(7), row, t('noWait'));
      list(upL, d.upcoming, lim(7), row, t('noUp'));
      // đội ngũ: đang làm (có khách đang phục vụ) / chuẩn bị (khách đã đến hoặc hẹn trong 30 phút)
      const ppl = new Map();
      const add = (n, title, st, what) => { if (n && (!ppl.has(n) || st === 'busy')) ppl.set(n, { title, st, what }); };
      for (const a of d.serving) { add(a.staff, a.staff_title, 'busy', a.service); add(a.doctor, t('dr'), 'busy', a.service); }
      for (const a of d.waiting.concat(d.upcoming.filter(a => a.start_at - now < 30 * 60000))) add(a.staff, a.staff_title, 'prep', a.service);
      const staff = [...ppl.entries()].sort((x, y) => (x[1].st > y[1].st ? 1 : -1));
      list(staffL, staff, lim(9), ([n, p]) => h('li', {}, h('div', { class: 'bd', title: p.what || '' }, h('b', {}, who(n, p.title))),
        h('span', { class: 'st ' + p.st }, t(p.st))), t('noStaff'));
      setVideos(d);
      off.textContent = opt.showOff && !d.on ? t('off') : '';
      if (qrFor !== d.spa_code && window.qrcode) {
        qrFor = d.spa_code;
        const q = qrcode(0, 'M'); q.addData(APP_URL + '?clinic=' + encodeURIComponent(d.spa_code)); q.make();
        qr.replaceChildren(h('h3', {}, t('app')), h('img', { src: q.createDataURL(8, 2), alt: 'QR' }),
          h('p', {}, h('b', {}, t('scan')), h('br'), t('scan2')));
      }
      if (place !== d.place) { place = d.place; loadWx(); }
    }
    const vSrc = v => { vTitle.textContent = v.t || ''; if (vid.getAttribute('src') !== v.u) { vid.setAttribute('src', v.u); return true; } return false; };
    // Ảnh đại diện: thử vài thời điểm trong video, chọn khung hình rõ nhất (không quá tối / quá sáng, nhiều chi tiết),
    // dùng 1 thẻ <video> riêng để không ảnh hưởng video đang phát. Làm lần lượt từng video, giữ trong bộ nhớ.
    const posters = {};
    let posterJob = Promise.resolve();
    const makePoster = u => (posterJob = posterJob.then(() => posters[u] ? null : new Promise(done => {
      const pv = document.createElement('video'), cv = document.createElement('canvas'), x = cv.getContext('2d', { willReadFrequently: true });
      let cands = [], best = null, bestScore = -1e9, over = false;
      const finish = () => {
        if (over) return; over = true; clearTimeout(tm);
        pv.removeAttribute('src'); pv.load();
        if (best) { posters[u] = best; vShowPoster(); }
        done();
      };
      const tm = setTimeout(finish, 60000);
      pv.muted = true; pv.preload = 'auto';
      pv.addEventListener('loadedmetadata', () => {
        const d = isFinite(pv.duration) ? pv.duration : 10;
        cands = [0.1, 0.2, 0.3, 0.42, 0.55, 0.7].map(f => Math.max(0.3, Math.min(d - 0.3, d * f)));
        pv.currentTime = cands.shift();
      });
      pv.addEventListener('seeked', () => {
        try {
          cv.width = 64; cv.height = 36; x.drawImage(pv, 0, 0, 64, 36);
          const px = x.getImageData(0, 0, 64, 36).data;
          let s = 0, s2 = 0, n = 0;
          for (let i = 0; i < px.length; i += 4) { const l = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; s += l; s2 += l * l; n++; }
          const m = s / n, sd = Math.sqrt(Math.max(0, s2 / n - m * m));
          const score = sd - (m < 60 ? (60 - m) * 1.5 : 0) - (m > 200 ? (m - 200) * 1.5 : 0);
          if (score > bestScore) {
            bestScore = score;
            cv.width = 640; cv.height = Math.round(640 * (pv.videoHeight || 360) / (pv.videoWidth || 640));
            x.drawImage(pv, 0, 0, cv.width, cv.height);
            best = cv.toDataURL('image/jpeg', 0.82);
          }
        } catch (e) {}
        if (cands.length) pv.currentTime = cands.shift(); else finish();
      });
      pv.addEventListener('error', finish);
      pv.src = u;
    })));
    function vShowPoster() {
      if (vBig !== false || !vids.length) return;
      const p = posters[vids[vIdx].u];
      if (p) vImg.src = p;
      vImg.hidden = !p;
    }
    function vPlay() {                     // phóng to: phát từ đầu (cả khung hình video, không cắt)
      vImg.hidden = true; vid.hidden = false;
      vLabels();
      if (!vSrc(vids[vIdx])) vid.currentTime = 0;
      vid.loop = vids.length === 1 && zoomed === vidCard && vidCard.classList.contains('pin');
      const p = vid.play(); if (p && p.catch) p.catch(() => {});
    }
    function vPoster() {                   // ô nhỏ: ảnh đại diện phủ kín ô (video dừng, ẩn)
      vid.pause(); vid.loop = false; vid.hidden = true;
      const v = vids[vIdx];
      vTitle.textContent = v.t || '';
      vShowPoster();
      makePoster(v.u);
    }
    // đổi chế độ khi phóng to / thu nhỏ (gọi mỗi lần vẽ lại)
    function vMode() {
      const big = zoomed === vidCard;
      vBtn.hidden = big;
      if (big) vid.loop = vids.length === 1 && vidCard.classList.contains('pin');   // chạm đúp sau khi đã phóng to
      if (!vids.length || big === vBig) return;
      vBig = big;
      if (big) { vStart = vIdx; vPlay(); } else vPoster();
    }
    vid.addEventListener('ended', () => {
      if (!vBig) return;
      vIdx = (vIdx + 1) % vids.length;
      // hết 1 vòng (về video bắt đầu) mà không ghim -> trở về ô nhỏ
      if (vIdx === vStart && !vidCard.classList.contains('pin')) { unzoom(); redraw(); return; }
      vPlay();
    });
    vid.addEventListener('playing', () => { vFail = 0; });
    // ô nhỏ: đổi ảnh đại diện sang video kế tiếp mỗi 20 giây
    const vRot = setInterval(() => { if (vBig === false && vids.length > 1) { vIdx = (vIdx + 1) % vids.length; vPoster(); } }, 20000);
    // video hỏng / chưa phát được: 3 giây sau thử video kế tiếp (thử hết 3 vòng thì thôi, chờ danh sách đổi)
    vid.addEventListener('error', () => {
      if (!vids.length || ++vFail > vids.length * 3) return;
      setTimeout(() => { if (vids.length) { vIdx = (vIdx + 1) % vids.length; if (vBig) vPlay(); else vPoster(); } }, 3000);
    });
    // opt.videos: chỉ màn hình trên chính máy chủ (bang.html) mới phát được; app quản trị chỉ hiện ghi chú
    function setVideos(d) {
      vid.muted = !(d.vsound && opt.videos);
      const list = opt.videos ? (d.videos || []) : [];
      const key = list.map(v => v.u + '|' + v.t).join(',') + '#' + (d.videos || []).length;
      if (key !== vKey) {
        vKey = key; vFail = 0;
        if (!list.length) {
          if (vids.length) { vid.pause(); vid.removeAttribute('src'); vid.load(); }
          vids = []; vBig = null;
          vEmpty.textContent = !opt.videos && (d.videos || []).length ? t('vidHere') : t('noVid');
          vidCard.replaceChildren(vHead, vEmpty);
          return;
        }
        const cur = vids[vIdx];
        vids = list;
        const keep = cur ? vids.findIndex(v => v.u === cur.u) : -1;   // video đang phát còn trong danh sách -> phát tiếp, không tua lại
        if (!vidCard.contains(vid)) vidCard.replaceChildren(vHead, vImg, vid, vBtn, vTitle);
        for (const v of vids) makePoster(v.u);   // chuẩn bị sẵn ảnh đại diện cho mọi video
        if (keep >= 0) { vIdx = keep; vTitle.textContent = vids[keep].t || ''; }
        else { vIdx = 0; vBig = null; }   // video đang hiện đã bị bỏ -> chọn lại
        if (vStart >= vids.length) vStart = 0;
      }
      vMode();
    }
    async function loadWx() {
      wxData = place ? await weather(place) : null;
      drawWx();
    }
    // Thời tiết: khung nhỏ = hiện tại + 3 ngày; phóng to = hiện tại + 6 khung giờ tới + 6 ngày tới
    function drawWx() {
      if (!place) { wxBox.replaceChildren(h('div', { class: 'empty' }, t('noPlace'))); return; }
      const w = wxData;
      if (!w) { wxBox.replaceChildren(h('div', { class: 'empty' }, t('noWx'))); return; }
      const big = zoomed && zoomed.contains(wxBox);
      const c = w.cur || {}, dl = w.daily || {}, hr = w.hourly || {}, now = wx(c.weather_code);
      const nowBox = h('div', { class: 'b-wnow' }, h('span', { class: 'ic' }, now.ic), h('span', { class: 'tp' }, `${Math.round(c.temperature_2m)}°`),
        h('div', { class: 'ds' }, h('b', {}, big ? `${t('today')} · ${w.name || ''}` : w.name || ''), h('br'), now.ds,
          dl.temperature_2m_min ? ` · ${Math.round(dl.temperature_2m_min[0])}–${Math.round(dl.temperature_2m_max[0])}°` : '',
          c.relative_humidity_2m != null ? ` · ${t('hum')} ${c.relative_humidity_2m}%` : ''));
      const day = (i, wide) => {
        const dd = new Date(dl.time[i] + 'T00:00:00'), x = wx(dl.weather_code[i]);
        const rain = dl.precipitation_probability_max && dl.precipitation_probability_max[i] != null ? h('div', { class: 'rn' }, `💧${dl.precipitation_probability_max[i]}%`) : null;
        return h('div', {}, h('b', {}, wide ? t('dow')[dd.getDay()] : t('dow3')[dd.getDay()]),
          wide ? h('div', { class: 'wd' }, `${dd.getDate()}/${dd.getMonth() + 1}`) : null,
          h('span', { class: 'ic', title: x.ds }, x.ic), wide ? h('div', { class: 'wd' }, x.ds) : null,
          `${Math.round(dl.temperature_2m_min[i])}–${Math.round(dl.temperature_2m_max[i])}°`, rain);
      };
      if (!big) {
        wxBox.replaceChildren(nowBox, h('div', { class: 'b-wdays' }, [1, 2, 3].filter(i => dl.time && dl.time[i]).map(i => day(i, false))));
        return;
      }
      // 6 khung giờ tới, cách nhau 3 giờ (bắt đầu từ giờ tròn kế tiếp)
      const tnow = Date.now(), hours = [];
      if (hr.time) {
        let i = hr.time.findIndex(s => new Date(s).getTime() > tnow);
        for (; i >= 0 && i < hr.time.length && hours.length < 6; i += 3) {
          const x = wx(hr.weather_code[i]);
          hours.push(h('div', {}, h('b', {}, hr.time[i].slice(11, 16)), h('span', { class: 'ic', title: x.ds }, x.ic),
            `${Math.round(hr.temperature_2m[i])}°`, hr.precipitation_probability ? h('div', { class: 'rn' }, `💧${hr.precipitation_probability[i] || 0}%`) : null));
        }
      }
      wxBox.replaceChildren(
        h('div', { class: 'b-wtop' }, nowBox, hours.length ? h('div', { class: 'b-whours', title: t('next') }, hours) : null),
        h('div', { class: 'b-wdays b-week' }, [1, 2, 3, 4, 5, 6].filter(i => dl.time && dl.time[i]).map(i => day(i, true))));
    }
    let failed = 0;
    let pinDone = false;
    function restorePin() {             // lần vẽ đầu: ghim lại vùng đã ghim trước khi tải lại
      if (pinDone || !opt.reloadOnUpdate) return;
      pinDone = true;
      let k = null; try { k = localStorage.getItem(PIN_KEY); } catch (e) {}
      const c = k && main.querySelector(`.b-card[data-k="${k}"]`);
      if (c) { zoom(c, true); redraw(); }
    }
    async function refresh() {
      try { render(await opt.load()); failed = 0; restorePin(); } catch (e) {
        failed++;
        if (failed > 1) off.textContent = t('lost');
      }
    }
    applyTheme(box, logo, opt.theme);
    tick(); refresh();
    const t1 = setInterval(tick, 1000), t2 = setInterval(refresh, opt.every || 15000), t3 = setInterval(() => { if (place) loadWx(); }, 30 * 60000);
    return { stop() { clearInterval(t1); clearInterval(t2); clearInterval(t3); clearInterval(vRot); clearTimeout(zoomTimer); clearTimeout(vQuiet); vid.pause(); if (fitNow) removeEventListener('resize', fitNow); (stage || box).remove(); }, get data() { return last; },
      setTheme(k) { opt.theme = k; applyTheme(box, logo, k); } };
  }
  return { mount, weather, mask, THEMES, LANGS };
})();
