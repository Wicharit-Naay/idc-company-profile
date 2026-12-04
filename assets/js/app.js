{
const C = window.DECK_CONTENT || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- brand header ---------- */
function buildHd(h) {
  h.innerHTML = `<svg viewBox="0 0 1920 120" class="rv l" style="--du:1.1s">
    <polygon class="b1" points="0,0 395,0 315,120 0,120"/>
    <polygon class="b2" points="405,0 775,0 742,50 372,50"/>
    <polygon class="b3" points="788,0 826,0 793,50 755,50"/>
    <polygon class="b4" points="838,0 884,0 851,50 805,50"/>
    <polygon class="rule" points="930,84 1920,84 1920,104 917,104"/></svg>
    <h2 class="rv f" style="--d:150">${esc(h.dataset.t)}</h2>${h.dataset.tag ? `<p class="rv f" style="--d:300">${esc(h.dataset.tag)}</p>` : ''}`;
}
$$('.hd').forEach(buildHd);

/* ---------- milestone timeline ---------- */
const MS = [
  ['2002','นักบัญชีอิสระ','เริ่มต้นรับงานวิชาชีพบัญชี ด้วยการวางระบบบัญชีด้วยโปรแกรมสำเร็จรูปทางการบัญชี Express for Windows พ.ศ.2545'],
  ['2004','สำนักงานบัญชีอิสระ','ยกระดับการดำเนินธุรกิจให้อยู่ในรูปแบบของสำนักงานบัญชีอิสระในปี พ.ศ.2547'],
  ['2009','บริษัทสำนักงานบัญชี','แปรสภาพเป็นนิติบุคคลประเภท “บริษัทจำกัด” ในวันที่ 17 มีนาคม พ.ศ.2552'],
  ['2023','สำนักงานบัญชีคุณภาพ','ผ่านการรับรองการตรวจประเมิน จากกรมพัฒนาธุรกิจการค้า กระทรวงพาณิชย์ เลขที่ 196 เมื่อวันที่ 14 กันยายน พ.ศ.2566'],
  ['2024','สำนักงานบัญชีดิจิทัล','ชนะการประกวด “Best Digital Accounting Firm Award 2024” ประเภท Gold Award เมื่อวันที่ 27 กันยายน พ.ศ.2567'],
  ['2025','สำนักงานบัญชีอัตโนมัติ','ปรับปรุงกระบวนการทำงานภายในและการให้บริการมูลค่าสูงกับลูกค้าโดยเน้นใช้เทคโนโลยีดิจิทัล'],
  ['OUR FUTURE','สำนักงานบัญชีปัญญาประดิษฐ์','มุ่งมั่นสู่องค์กรดิจิทัลเต็มรูปแบบ เป็นสำนักงานบัญชีไร้กระดาษ พัฒนาความรู้ ทักษะความชำนาญให้กับบุคลากรทุกระดับให้ทำงานเชิงสร้างสรรค์ สร้างรูปแบบการให้บริการวิชาชีพเชิงนวัตกรรม']
];
{
  const Y = 640, x0 = 230, dx = 243;
  let h = `<svg viewBox="0 0 1920 1080"><defs><linearGradient id="tlg" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="1780" y2="0"><stop offset="0" stop-color="#2f3384"/><stop offset=".55" stop-color="#1f63d6"/><stop offset=".85" stop-color="#22a6e4"/><stop offset="1" stop-color="#6a5cf5"/></linearGradient></defs>
    <path class="draw" style="--d:300;--du:2.4s" pathLength="1" d="M40 ${Y} H1780" stroke="url(#tlg)" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path class="rv f" style="--d:2400" d="M1790 ${Y} H1880 M1858 ${Y-16} L1882 ${Y} L1858 ${Y+16}" stroke="#6a5cf5" stroke-width="6" stroke-dasharray="2 12" stroke-linecap="round" fill="none"/>`;
  MS.forEach((m, i) => {
    const x = x0 + i * dx, up = i % 2 === 0;
    h += `<path class="draw" style="--d:${500 + i * 280};--du:.6s" pathLength="1" d="M${x} ${up ? Y - 18 : Y + 18} V${up ? Y - 48 : Y + 48}" stroke="#b8c6e6" stroke-width="3" fill="none"/>`;
  });
  h += `</svg>`;
  MS.forEach((m, i) => {
    const x = x0 + i * dx, up = i % 2 === 0, d = 500 + i * 280, fut = i === MS.length - 1;
    h += `<span class="dot rv z${fut ? ' fut' : ''}" style="left:${x}px;top:${Y}px;--d:${d}"></span>
      <div class="ms rv ${up ? 'up dn' : ''}${fut ? ' fut' : ''}" style="left:${x - 210}px;${up ? `bottom:${1080 - Y + 52}px` : `top:${Y + 52}px`};--d:${d + 120};text-align:center">
        <span class="pill yr">${esc(m[0])}</span><h3>${esc(m[1])}</h3><p>${esc(m[2])}</p></div>`;
  });
  $('#timeline').innerHTML = h;
}

/* ---------- VMG isometric cubes ---------- */
{
  const cube = (x, y, s) => {
    const a = s * 0.866, b = s / 2;
    return `M${x} ${y} l${a} ${-b} l${a} ${b} l${-a} ${b} z M${x} ${y} v${s} l${a} ${b} v${-s} M${x + 2 * a} ${y} v${s} l${-a} ${b}`;
  };
  const list = [[60, 120, 150], [250, 60, 110], [-20, 420, 210], [260, 380, 95], [120, 700, 170], [330, 640, 70]];
  $('#cubes').innerHTML = list.map((c, i) => `<path class="draw" pathLength="1" style="--d:${150 + i * 180};--du:1.8s" d="${cube(...c)}"/>`).join('');
}

/* ---------- team org chart ---------- */
{
  // circle centre of each photo on the 1920x1080 stage (follows the supplied org chart)
  const POS = {
    ceo:[940,132], cfo:[940,338],
    orathai:[600,620], saharat:[940,620], 'orawan-m':[1242,620],
    phet:[262,420], sirawit:[262,632], wichaya:[262,844],
    jiraphinya:[800,890], kittiphat:[1080,890],
    namthip:[1676,288], nattakorn:[1676,488], wiphaporn:[1676,688], kham:[1676,888]
  };
  const LEVEL = {ceo:0,cfo:1,orathai:2,saharat:2,'orawan-m':2,phet:3,sirawit:3,wichaya:3,jiraphinya:3,kittiphat:3,namthip:3,nattakorn:3,wiphaporn:3,kham:3};
  const R = 52, LB = R + 62, POP = 16;     // circle radius, centre→label bottom, head pop-out
  const T = (C.TEAM || []).filter(m => POS[m.id]);
  const sil = `<svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="18"/><path d="M14 100c0-22 16-34 36-34s36 12 36 34z"/></svg>`;
  $('#org').innerHTML = T.map(m => {
    const [x, y] = POS[m.id];
    const pic = m.photo ? `<img class="${m.full ? 'full' : 'cut'}" src="${esc(m.photo)}" alt="${esc(m.name)}">` : sil;
    return `<div class="pp rv${m.photo ? '' : ' nophoto'}" style="left:${x}px;top:${y - R}px;--d:${200 + LEVEL[m.id] * 320}">
      <div class="ph">${pic}</div><b>${esc(m.name)}</b><span>${esc(m.role)}</span></div>`;
  }).join('');
  const P = id => POS[id];
  const top = id => P(id)[1] - R - POP - 6, bot = id => P(id)[1] + LB;
  const bus = 506, kidsY = 790, lx = 440, rx = 1440;
  const d = [
    `M${P('ceo')[0]} ${bot('ceo')} V${top('cfo')}`,
    `M${P('cfo')[0]} ${bot('cfo')} V${bus}`,
    `M${P('orathai')[0]} ${top('orathai')} V${bus} H${P('orawan-m')[0]} V${top('orawan-m')}`,
    `M${P('saharat')[0]} ${bus} V${top('saharat')}`,
    `M${P('orathai')[0] - R - 10} ${P('orathai')[1]} H${lx}`,
    `M${lx} ${P('phet')[1]} V${P('wichaya')[1]}`,
    ...['phet','sirawit','wichaya'].map(id => `M${lx} ${P(id)[1]} H${P(id)[0] + R + 10}`),
    `M${P('saharat')[0]} ${bot('saharat')} V${kidsY} M${P('jiraphinya')[0]} ${top('jiraphinya')} V${kidsY} H${P('kittiphat')[0]} V${top('kittiphat')}`,
    `M${P('orawan-m')[0] + R + 10} ${P('orawan-m')[1]} H${rx}`,
    `M${rx} ${P('namthip')[1]} V${P('kham')[1]}`,
    ...['namthip','nattakorn','wiphaporn','kham'].map(id => `M${rx} ${P(id)[1]} H${P(id)[0] - R - 10}`)
  ];
  $('#orgLines').innerHTML = d.map((p, i) => `<path class="draw" pathLength="1" style="--d:${400 + i * 60};--du:1s" d="${p}"/>`).join('');
}

/* ---------- pyramid ---------- */
{
  const tiers = [
    {n:'IDC PLATINUM', d:'บัญชีบริหาร + บัญชีการเงิน + รับบริหารงานทุกระบบ', c:'#138049', c2:'#0b5a33', t:[0,.27]},
    {n:'IDC GOLD',     d:'บัญชีบริหาร + บัญชีการเงิน + บริหารงานบางระบบ',    c:'#f08a12', c2:'#cc6c05', t:[.27,.5]},
    {n:'IDC SILVER',   d:'บัญชีบริหาร + บัญชีการเงิน',                      c:'#9aa2ac', c2:'#7d858f', t:[.5,.74]},
    {n:'IDC STANDARD', d:'บัญชีการเงิน',                                   c:'#3d72c6', c2:'#2a55a0', t:[.74,1]}
  ];
  const A = [450, 40], L = [60, 700], F = [450, 880], R = [840, 700], OX = 140, OY = 150;
  const P = (p, t) => [A[0] + (p[0] - A[0]) * t, A[1] + (p[1] - A[1]) * t];
  const pt = a => a.map(v => v.toFixed(1)).join(',');
  let svg = '', lines = '', labs = '';
  tiers.forEach((T, i) => {
    const [t0, t1] = T.t, d = 300 + (tiers.length - 1 - i) * 260;
    const lf = [P(L, t0), P(F, t0), P(F, t1), P(L, t1)].map(pt).join(' ');
    const rf = [P(F, t0), P(R, t0), P(R, t1), P(F, t1)].map(pt).join(' ');
    svg += `<g class="tier" data-i="${i}"><g class="tg" style="--d:${d}"><polygon points="${lf}" fill="${T.c}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><polygon points="${rf}" fill="${T.c2}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g></g>`;
    const tm = (t0 + t1) / 2, e = P(R, tm), ex = e[0] + OX + 18, ey = e[1] + OY;
    const top = ey - 86;
    lines += `<path class="draw" data-i="${i}" data-ex="${ex}" data-ey="${ey}" pathLength="1" style="--d:${d + 400};--du:.8s" d="M${ex} ${ey} H1010" stroke="${T.c}" stroke-width="3" stroke-dasharray="1" fill="none"/><circle class="rv z" style="--d:${d + 300}" cx="${ex}" cy="${ey}" r="7" fill="${T.c}"/>`;
    labs += `<div class="tlab rv r" data-i="${i}" style="--c:${i === 2 ? '#8a929c' : T.c};top:${top}px;--d:${d + 500}"><h4>${esc(T.n)}</h4><span class="pill">${esc(T.d)}</span></div>`;
  });
  $('#pyr').innerHTML = svg; $('#pyrLines').innerHTML = lines; $('#pyrLabels').innerHTML = labs;
  const fixLines = () => $$('#pyrLabels .tlab').forEach(l => {
    const pill = $('.pill', l), path = $(`#pyrLines path[data-i="${l.dataset.i}"]`);
    const ex = +path.dataset.ex, ey = +path.dataset.ey;
    const end = l.offsetLeft + pill.offsetLeft - 18, y = l.offsetTop + pill.offsetTop + pill.offsetHeight / 2;
    path.setAttribute('d', `M${ex} ${ey} L${ex + 50} ${y} H${end}`);
  });
  document.fonts.ready.then(fixLines); fixLines();
  const sec = $('.s-pyr');
  const hi = i => $$('.tier,.tlab', sec).forEach(el => el.classList.toggle('hi', el.dataset.i === String(i)));
  $$('.tier,.tlab', sec).forEach(el => { el.addEventListener('mouseenter', () => hi(el.dataset.i)); el.addEventListener('mouseleave', () => hi(-1)); });
}


const ICON = {
  db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3-1.5A4.5 4.5 0 0 0 7 18z"/><path d="M9 14h6M12 11v6"/>',
  web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  team:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 6 5"/>',
  inv:'<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h7M9 16h7"/>',
  pay:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  line:'<path d="M12 3C6.5 3 2 6.6 2 11c0 4 3.6 7.3 8.4 7.9L10 22l4.2-3.2C18.8 18 22 14.8 22 11c0-4.4-4.5-8-10-8z"/>',
  aidoc:'<path d="M13 22H6V2h9l4 4v7"/><path d="M14 2v5h5"/><path d="M18 15l1 2.5 2.5 1-2.5 1L18 22l-1-2.5-2.5-1 2.5-1z"/>',
  erp:'<path d="M12 2 2 7l10 5 10-5z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/>',
  chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z"/>',
  gen:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'
};
/* ---------- TALLY hub ---------- */
{
  const url = C.TALLY_URL || 'https://tally-ai-th.up.railway.app/';
  $('#erpLink').href = url;
  const M = [
    ['info','Info','ระบบวิเคราะห์และแสดงผลข้อมูล',960,200],
    ['bank','Bank','ระบบเชื่อมต่อข้อมูลธนาคาร',560,250],
    ['doc','Doc','ระบบจัดการเอกสารอัจฉริยะ',1360,250],
    ['payroll','PayRoll','ระบบเงินเดือนและค่าจ้าง',290,500],
    ['act','ACT','ระบบบัญชีอัตโนมัติ',1630,500],
    ['prompt','Prompt','ระบบช่วยสร้างและบริหาร Prompt',300,780],
    ['load','Load','ระบบนำเข้าข้อมูลอัจฉริยะ',1620,780],
    ['gov','GOV','ระบบงานภาครัฐอัจฉริยะ',600,925],
    ['tax','Tax','ระบบภาษีอัจฉริยะ',1320,925]
  ];
  const cx = 960, cy = 520, r = 204;
  const order = [0,2,4,6,8,7,5,3,1];
  let L = '';
  M.forEach((m, i) => {
    const dx = m[3] - cx, dy = m[4] - cy, len = Math.hypot(dx, dy), sx = cx + dx / len * r, sy = cy + dy / len * r;
    const d = 700 + order.indexOf(i) * 110;
    L += `<g data-i="${i}"><line class="base draw" pathLength="1" style="--d:${d};--du:.7s" x1="${sx}" y1="${sy}" x2="${m[3]}" y2="${m[4]}"/>
      <line class="flow" x1="${sx}" y1="${sy}" x2="${m[3]}" y2="${m[4]}"/><circle class="rv z" style="--d:${d}" cx="${sx}" cy="${sy}" r="8"/></g>`;
  });
  $('#links').innerHTML = L;
  $('#mods').innerHTML = M.map((m, i) => `<div class="mod rv z" data-i="${i}" style="left:${m[3] - 120}px;top:${m[4] - 80}px;--d:${800 + order.indexOf(i) * 110}" title="${esc(m[2])}">
      <div class="im"><img src="assets/img/tally-${m[0]}.webp" alt=""></div>
      <b>Intelligent <em>${esc(m[1])}</em></b></div>`).join('');
  const sec = $('.s-tally');
  $$('.mod', sec).forEach(el => {
    const g = $(`#links g[data-i="${el.dataset.i}"]`);
    el.addEventListener('mouseenter', () => g.classList.add('hi'));
    el.addEventListener('mouseleave', () => g.classList.remove('hi'));
  });
}

/* ---------- platforms: one slide each ---------- */
{
  const ART = {
    office:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10.5 21v-3h3v3"/>',
    line:'<path d="M12 3C6.5 3 2 6.6 2 11c0 4 3.6 7.3 8.4 7.9L10 22l4.2-3.2C18.8 18 22 14.8 22 11c0-4.4-4.5-8-10-8z"/><circle cx="8.5" cy="11" r="1"/><circle cx="15.5" cy="11" r="1"/><path d="M9.5 14c1.4 1 3.6 1 5 0"/>',
    bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13v1M15 13v1M9.5 17h5M2 13v2M22 13v2"/><circle cx="12" cy="3.5" r="1.2"/>',
    app:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.5h2"/><rect x="9" y="6" width="2.5" height="2.5" rx=".5"/><rect x="12.5" y="6" width="2.5" height="2.5" rx=".5"/><rect x="9" y="10" width="2.5" height="2.5" rx=".5"/><rect x="12.5" y="10" width="2.5" height="2.5" rx=".5"/>'
  };
  const G = [['#0b2752','#1f63d6'],['#06a35a','#22c37a'],['#2f3384','#6a5cf5'],['#1f63d6','#22a6e4']];
  const P = C.PLATFORMS || [];
  const slot = $('#platSlot');
  P.forEach((p, i) => {
    const live = /^https?:\/\//.test(p.url || ''), [g1, g2] = G[i % 4];
    const kind = /line\.me/.test(p.url || '') ? 'LINE Official Account' : 'Web Application';
    const host = live ? p.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'รอลิงก์';
    const s = document.createElement('section');
    s.className = 'slide s-plat1' + (p.shot ? ' has-shot' : '');
    s.dataset.title = 'About · ' + p.name;
    s.style.cssText = `--g1:${g1};--g2:${g2}`;
    s.innerHTML = `<header class="hd" data-t="ABOUT THE COMPANY" data-tag="“TECH-DRIVEN ORGANIZATION”"></header>
      <i class="pblob"></i>
      <div class="pl-l">
        <span class="pill pk rv l">แพลตฟอร์ม ${String(i + 1).padStart(2, '0')} / ${String(P.length).padStart(2, '0')}</span>
        <div class="pic rv z" style="--d:150"><svg viewBox="0 0 24 24">${ART[p.icon] || ART.app}</svg></div>
        <h3 class="rv l" style="--d:250">${esc(p.name)}</h3>
        <span class="pill kind rv l" style="--d:350">${kind}</span>
        <p class="host rv l" style="--d:450">${esc(host)}</p>
        ${live ? `<a class="open rv" style="--d:550" href="${esc(p.url)}" target="_blank" rel="noopener">เปิด ${esc(p.name)} <span aria-hidden="true">↗</span></a>` : `<span class="open wait rv" style="--d:550">รอลิงก์</span>`}
      </div>
      ${p.shot ? `<div class="shot ${p.shotType === 'phone' ? 'phone' : 'web'} rv z" style="--d:250">
        ${p.shotType === 'phone' ? '<i class="notch"></i>' : '<div class="bbar"><i></i><i></i><i></i><span>' + esc(host) + '</span></div>'}
        <img src="${esc(p.shot)}" alt="ตัวอย่างหน้าจอ ${esc(p.name)}"></div>` : ''}
      <div class="qrc rv r" style="--d:300">
        ${p.qr ? `<img src="${esc(p.qr)}" alt="QR Code ${esc(p.name)}">` : ''}
        <span>สแกนเพื่อเปิด ${esc(p.name)}</span>
      </div>
      <nav class="ptabs rv" style="--d:700">${P.map((q, k) => `<button type="button" data-k="${k}" class="${k === i ? 'on' : ''}"><b>${String(k + 1).padStart(2, '0')}</b>${esc(q.name)}</button>`).join('')}</nav>`;
    slot.before(s);
    buildHd(s.querySelector('.hd'));
  });
  slot.remove();
}

/* ---------- dotted particle canvases ---------- */
const canv = $$('canvas.dots').map(cv => ({ cv, ctx: cv.getContext('2d'), mode: cv.dataset.mode, sec: cv.closest('.slide') }));
function sizeCanvas(o) { o.cv.width = 1920; o.cv.height = 1080; }
canv.forEach(sizeCanvas);
let t0 = performance.now();
function paint(now) {
  const t = (now - t0) / 1000;
  canv.forEach(o => {
    if (!o.sec.classList.contains('on')) return;
    const c = o.ctx; c.clearRect(0, 0, 1920, 1080);
    if (o.mode === 'wave') {
      for (let row = 0; row < 16; row++) for (let col = 0; col < 70; col++) {
        const x = col * 28 + 1000, base = 760 + row * 22;
        const y = base + Math.sin(col * 0.22 + t * 1.1 + row * 0.35) * 26 * (row / 16 + 0.3);
        const a = 0.12 + 0.35 * (row / 16) * (0.5 + 0.5 * Math.sin(col * .15 + t));
        c.fillStyle = `rgba(34,140,228,${a.toFixed(3)})`;
        c.beginPath(); c.arc(x - (row * 8), y, 2.2, 0, 6.283); c.fill();
      }
    } else {
      for (let row = 0; row < 18; row++) for (let col = 0; col < 18 - row; col++) {
        const x = 20 + col * 22, y = 20 + row * 22, w = Math.sin(t * 1.6 - (col + row) * .35);
        c.fillStyle = `rgba(34,166,228,${(0.15 + 0.35 * (w * .5 + .5)).toFixed(3)})`;
        c.beginPath(); c.arc(x, y, 3, 0, 6.283); c.fill();
      }
    }
  });
  if (!reduce) requestAnimationFrame(paint);
}
requestAnimationFrame(paint);

/* ---------- count-up ---------- */
function countUp(sec) {
  $$('[data-count]', sec).forEach(el => {
    const end = +el.dataset.count, suf = el.textContent.replace(/[0-9]/g, ''), st = performance.now();
    if (reduce) { el.textContent = end + suf; return; }
    const step = now => { const k = Math.min(1, (now - st - 900) / 1200); el.textContent = Math.round(end * (k < 0 ? 0 : 1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------- deck navigation ---------- */
const stage = $('#stage'), slides = $$('.slide', stage), N = slides.length;
$('#tot').textContent = N;
let cur = -1;
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.setProperty('--s', s);
}
addEventListener('resize', fit); fit();

function go(n, fromHash) {
  n = Math.max(0, Math.min(N - 1, n));
  if (n === cur) return;
  const dir = n > cur ? 'fwd' : 'back';
  const old = slides[cur];
  if (old) {
    old.classList.remove('on'); old.classList.add('out', dir);
    setTimeout(() => old.classList.remove('out', 'fwd', 'back'), 950);
  }
  const s = slides[n];
  s.classList.remove('out', 'fwd', 'back');
  void s.offsetWidth;
  s.classList.add('on');
  cur = n;
  $('#cur').textContent = n + 1;
  $('#bar').style.width = ((n + 1) / N * 100) + '%';
  countUp(s);
  if (typeof afterGo === 'function') afterGo();
  if (!fromHash) { try { history.replaceState(null, '', '#slide-' + (n + 1)); } catch (e) { try { location.hash = 'slide-' + (n + 1); } catch (_) {} } }
  if (reduce) requestAnimationFrame(paint);
}
const next = () => go(cur + 1), prev = () => go(cur - 1);
$$('.ptabs button', stage).forEach(b => b.addEventListener('click', () => {
  const sec = b.closest('.slide'), first = slides.indexOf(sec) - [...sec.parentElement.querySelectorAll('.s-plat1')].indexOf(sec);
  go(first + +b.dataset.k);
}));
$('#next').addEventListener('click', next);
$('#prev').addEventListener('click', prev);

function fromHash() {
  const m = /^#slide-(\d+)$/.exec(location.hash);
  return m ? +m[1] - 1 : 0;
}
addEventListener('hashchange', () => go(fromHash(), true));

/* fullscreen */
async function toggleFS() {
  try {
    if (!document.fullscreenElement) await (document.documentElement.requestFullscreen?.() || document.documentElement.webkitRequestFullscreen?.());
    else await document.exitFullscreen();
  } catch (e) { flash('เบราว์เซอร์นี้ไม่อนุญาตโหมดเต็มจอในหน้านี้'); }
}
$('#fsBtn').addEventListener('click', toggleFS);
function flash(msg) { const h = $('#hint'); h.textContent = msg; h.style.display = 'block'; clearTimeout(flash.t); flash.t = setTimeout(() => { h.style.display = ''; h.textContent = 'หมุนจอเป็นแนวนอนเพื่อการแสดงผลที่ดีที่สุด'; }, 2600); }

/* overview */
const ovw = $('#ovw'), grid = $('#grid');
let built = false;
function buildOverview() {
  grid.innerHTML = '';
  slides.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'th'; b.type = 'button';
    b.innerHTML = `<div class="fr"></div><p><b>${String(i + 1).padStart(2, '0')}</b>${esc(s.dataset.title || '')}</p>`;
    const cl = s.cloneNode(true);
    cl.classList.remove('on', 'out', 'fwd', 'back'); cl.classList.add('still');
    cl.removeAttribute('id'); $$('[id]', cl).forEach(e => { if (!['tlg','lg','ah'].includes(e.id)) e.removeAttribute('id'); });
    $$('canvas', cl).forEach(c => c.remove());
    $$('a', cl).forEach(a => a.removeAttribute('href'));
    b.firstElementChild.appendChild(cl);
    b.addEventListener('click', () => { closeOv(); go(i); });
    grid.appendChild(b);
  });
  built = true;
  scaleThumbs();
}
function scaleThumbs() {
  $$('.th .fr', grid).forEach(fr => { const k = fr.clientWidth / 1920; fr.firstElementChild.style.transform = `scale(${k})`; });
}
function openOv() {
  if (!built) buildOverview();
  ovw.classList.add('open'); scaleThumbs();
  $$('.th', grid).forEach((t, i) => t.classList.toggle('cur', i === cur));
  ($$('.th', grid)[cur] || ovw).focus({ preventScroll: false });
  $$('.th', grid)[cur]?.scrollIntoView({ block: 'center' });
}
function closeOv() { ovw.classList.remove('open'); }
$('#ovBtn').addEventListener('click', () => ovw.classList.contains('open') ? closeOv() : openOv());
$('#ovClose').addEventListener('click', closeOv);
addEventListener('resize', () => { if (ovw.classList.contains('open')) scaleThumbs(); });

/* keyboard */
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z') && penOn) { e.preventDefault(); undoInk(); return; }
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (!ovw.classList.contains('open')) {
    if (e.key === 'p' || e.key === 'P') { setPen(!penOn); return; }
    if (e.key === 'z' || e.key === 'Z') { setZoomMode(!zoomOn); return; }
    if ((e.key === 'c' || e.key === 'C') && penOn) { clearInk(); return; }
    if (e.key === '+' || e.key === '=') { zoomAt(960, 540, zoom * 1.5); return; }
    if (e.key === '-' || e.key === '_') { zoomAt(960, 540, zoom / 1.5); return; }
    if (e.key === '0') { resetZoom(); return; }
    if (e.key === 'Escape' && (penOn || zoomOn || zoom > 1)) { setPen(false); setZoomMode(false); resetZoom(); return; }
  }
  const k = e.key, open = ovw.classList.contains('open');
  if (k === 'Escape' && open) { closeOv(); return; }
  if (k === 'o' || k === 'O' || k === 'g' || k === 'G') { open ? closeOv() : openOv(); return; }
  if (k === 'f' || k === 'F') { toggleFS(); return; }
  if (open) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
  else if (k === 'Home') go(0);
  else if (k === 'End') go(N - 1);
});

/* touch swipe */
let sx = null, sy = null;
$('#vp').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
$('#vp').addEventListener('touchend', e => {
  if (sx === null || penOn || zoom > 1) { sx = null; return; }
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
  sx = null;
});

/* idle chrome */
let idleT;
function wake() { document.body.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => { if (!ovw.classList.contains('open')) document.body.classList.add('idle'); }, 3000); }
['mousemove', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, wake, { passive: true }));
wake();

/* ---------- zoom ---------- */
const zoomer = $('#zoomer'), zpill = $('#zpill');
let zoom = 1, tx = 0, ty = 0, zoomOn = false;
function applyZoom() {
  zoomer.style.transform = zoom === 1 ? '' : `translate(${tx}px,${ty}px) scale(${zoom})`;
  $('#zval').textContent = Math.round(zoom * 100) + '%';
  zpill.classList.toggle('show', zoomOn || zoom > 1);
  document.body.classList.toggle('zoomed', zoom > 1);
}
function clampPan() { tx = Math.min(0, Math.max(1920 * (1 - zoom), tx)); ty = Math.min(0, Math.max(1080 * (1 - zoom), ty)); }
function zoomAt(px, py, z) {
  z = Math.max(1, Math.min(4, z));
  tx = px - (px - tx) * (z / zoom); ty = py - (py - ty) * (z / zoom); zoom = z;
  if (zoom === 1) { tx = ty = 0; }
  clampPan(); applyZoom();
}
function resetZoom() { zoom = 1; tx = ty = 0; applyZoom(); }
function toStage(e) { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) * 1920 / r.width, (e.clientY - r.top) * 1080 / r.height]; }
function setZoomMode(on) { zoomOn = on; if (on) setPen(false); document.body.classList.toggle('zmode', on); $('#zoomBtn').classList.toggle('act', on); applyZoom(); }
$('#zoomBtn').addEventListener('click', () => setZoomMode(!zoomOn));
$('#zIn').addEventListener('click', () => zoomAt(960, 540, zoom * 1.5));
$('#zOut').addEventListener('click', () => zoomAt(960, 540, zoom / 1.5));
$('#zReset').addEventListener('click', resetZoom);
$('#vp').addEventListener('wheel', e => {
  if (!(zoomOn || zoom > 1 || e.ctrlKey)) return;
  e.preventDefault();
  const [x, y] = toStage(e);
  zoomAt(x, y, zoom * Math.exp(-e.deltaY * 0.0022));
}, { passive: false });
let drag = null;
$('#vp').addEventListener('pointerdown', e => {
  if (penOn || ovw.classList.contains('open') || e.target.closest('.ctrl,.pal,.zpill')) return;
  if (!(zoomOn || zoom > 1)) return;
  if (!e.target.closest('a,button,video,input')) e.preventDefault();
  drag = { x: e.clientX, y: e.clientY, tx, ty, moved: false };
});
addEventListener('pointermove', e => {
  if (!drag) return;
  const r = stage.getBoundingClientRect(), k = 1920 / r.width;
  const dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k;
  if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
  if (drag.moved && zoom > 1) { tx = drag.tx + dx; ty = drag.ty + dy; clampPan(); applyZoom(); }
});
addEventListener('pointerup', e => {
  if (!drag) return;
  const d = drag; drag = null;
  if (!d.moved && zoomOn && !e.target.closest('a,button,video')) { const [x, y] = toStage(e); zoomAt(x, y, e.shiftKey || e.altKey ? zoom / 2 : zoom * 2); }
});
$('#vp').addEventListener('dblclick', e => { if (zoomOn || zoom > 1) resetZoom(); });

/* ---------- pen (annotations, kept per slide until reload) ---------- */
const ink = $('#ink'), ictx = ink.getContext('2d'), pal = $('#pal');
const inkData = {};
let penOn = false, penC = '#ff3b30', penW = 8, penHL = false, stroke = null;
function setPen(on) { penOn = on; if (on) setZoomMode(false); document.body.classList.toggle('pen', on); $('#penBtn').classList.toggle('act', on); pal.classList.toggle('show', on); }
function strokesOf() { return inkData[cur] || (inkData[cur] = []); }
function paintStroke(s) {
  const p = s.pts; if (!p.length) return;
  ictx.save();
  ictx.globalAlpha = s.hl ? 0.38 : 1; ictx.strokeStyle = s.c; ictx.fillStyle = s.c;
  ictx.lineWidth = s.hl ? s.w * 3.2 : s.w; ictx.lineCap = s.hl ? 'butt' : 'round'; ictx.lineJoin = 'round';
  if (p.length === 1) { ictx.beginPath(); ictx.arc(p[0][0], p[0][1], ictx.lineWidth / 2, 0, 6.283); ictx.fill(); ictx.restore(); return; }
  ictx.beginPath(); ictx.moveTo(p[0][0], p[0][1]);
  for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; ictx.quadraticCurveTo(p[i][0], p[i][1], mx, my); }
  const l = p[p.length - 1]; ictx.lineTo(l[0], l[1]); ictx.stroke(); ictx.restore();
}
function drawInk() { ictx.clearRect(0, 0, 1920, 1080); strokesOf().forEach(paintStroke); if (stroke) paintStroke(stroke); }
function undoInk() { strokesOf().pop(); drawInk(); }
function clearInk() { inkData[cur] = []; drawInk(); }
const inkPt = e => { const r = ink.getBoundingClientRect(); return [(e.clientX - r.left) * 1920 / r.width, (e.clientY - r.top) * 1080 / r.height]; };
ink.addEventListener('pointerdown', e => {
  if (!penOn) return;
  e.preventDefault(); ink.setPointerCapture(e.pointerId);
  stroke = { c: penC, w: penW, hl: penHL, pts: [inkPt(e)] }; drawInk();
});
ink.addEventListener('pointermove', e => {
  if (!stroke) return;
  (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(ev => stroke.pts.push(inkPt(ev)));
  drawInk();
});
const endStroke = () => { if (!stroke) return; strokesOf().push(stroke); stroke = null; drawInk(); };
ink.addEventListener('pointerup', endStroke); ink.addEventListener('pointercancel', endStroke);
$('#penBtn').addEventListener('click', () => setPen(!penOn));
$('#penOff').addEventListener('click', () => setPen(false));
$('#inkUndo').addEventListener('click', undoInk);
$('#inkClear').addEventListener('click', clearInk);
$$('.pal .sw').forEach(b => b.addEventListener('click', () => { $$('.pal .sw').forEach(x => x.classList.remove('on')); b.classList.add('on'); penC = b.dataset.c; penHL = !!b.dataset.hl; }));
$$('.pal .sz').forEach(b => b.addEventListener('click', () => { $$('.pal .sz').forEach(x => x.classList.remove('on')); b.classList.add('on'); penW = +b.dataset.w; }));
function afterGo() { resetZoom(); stroke = null; drawInk(); }

go(fromHash(), true);
}
