/* =========================================================
   ข้อมูลที่แก้ไขได้ง่าย (ไม่ต้องแตะโค้ดส่วนอื่น)
   - PLATFORMS : ชื่อแพลตฟอร์ม รูป QR (qr) รูปหน้าจอ (shot, shotType: "phone" หรือ "web") และลิงก์ (url)
   - TEAM      : ชื่อ ตำแหน่ง และไฟล์รูปของทีมงาน (หน้า OUR TEAM)
   - TALLY_URL : ลิงก์ระบบ TALLY AI ERP
   ========================================================= */
window.DECK_CONTENT = {
  TALLY_URL: "https://tally-ai-th.up.railway.app/",

  PLATFORMS: [
    { name: "Front-office",  icon: "office", qr: "assets/img/qr-front-office.png", shot: "assets/img/shot-front-office.webp", shotType: "web",   url: "https://front-office.up.railway.app/login" },
    { name: "TallyBotline",  icon: "line",   qr: "assets/img/qr-tallybotline.png", shot: "assets/img/shot-tallybotline.webp", shotType: "phone", url: "https://line.me/R/ti/p/@389pnbme" },
    { name: "NanoAiBot",     icon: "bot",    qr: "assets/img/qr-nanoaibot.png",    shot: "assets/img/shot-nanoaibot.webp",    shotType: "phone", url: "https://line.me/R/ti/p/@631oyhiy" },
    { name: "TallyApp",      icon: "app",    qr: "assets/img/qr-tallyapp.png",     shot: "assets/img/shot-tallyapp.webp",     shotType: "web",   url: "https://tally-ai-th.up.railway.app/" }
  ],

  /* OUR TEAM — ใส่รูปเพิ่ม: วางไฟล์ใน assets/img/team/ แล้วใส่ชื่อไฟล์ใน photo
     (แนะนำรูปพื้นหลังโปร่งใส .png/.webp ครึ่งตัว · ถ้าเป็นรูปปกติให้ใส่ full: true เพื่อให้เต็มวงกลม) */
  TEAM: [
    { id: "ceo",        name: "อุเทน เลานำทา",        role: "Co-Founder & CEO",           photo: "assets/img/team2/ceo.webp" },
    { id: "cfo",        name: "นันท์ธนัษฐ์ อาษาวงศ์",   role: "Co-Founder & CFO",           photo: "assets/img/team2/cfo.webp" },
    { id: "orathai",    name: "อรทัย ดุษฎีดำเกิง",      role: "Senior Accounting System",   photo: "assets/img/team2/orathai.webp", full: true },
    { id: "saharat",    name: "สหราช มหา",            role: "Senior Solution",            photo: "assets/img/team2/saharat.webp" },
    { id: "orawan-m",   name: "อรวรรณ บุญเป็ง",        role: "Accounting Manager",         photo: "assets/img/team2/orawan-m.webp" },
    { id: "phet",       name: "เพชร ช่วยกลาง",         role: "Senior Accounting System",   photo: "assets/img/team2/phet.webp" },
    { id: "sirawit",    name: "สิรวิชญ์ ยะมา",          role: "Senior Accounting System",   photo: "assets/img/team2/sirawit.webp" },
    { id: "wichaya",    name: "วิชาฤทธิ์ ร้อยคำลือ",      role: "Accounting System",          photo: "assets/img/team2/wichaya.webp" },
    { id: "jiraphinya", name: "จิรภิญญา จันผาย",        role: "Accounting System",          photo: "assets/img/team2/jiraphinya.webp" },
    { id: "kittiphat",  name: "กิตติพัทธ์ ชาแพน",       role: "Accounting System",          photo: "assets/img/team2/kittiphat.webp" },
    { id: "namthip",    name: "น้ำทิพย์ โพธิ์งาม",        role: "Accountant",                 photo: "assets/img/team2/namthip.webp" },
    { id: "nattakorn",  name: "ณัฏฐากร กาดู",          role: "Accountant",                 photo: "assets/img/team2/nattakorn.webp" },
    { id: "wiphaporn",  name: "วิภาพร ของเดิม",         role: "Accountant",                 photo: "assets/img/team2/wiphaporn.webp" },
    { id: "kham",       name: "คำ ลุงมา",              role: "Administrator",              photo: "assets/img/team2/kham.webp" }
  ]
};
