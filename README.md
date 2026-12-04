# IDC Company Profile — Web Presentation

เว็บสไลด์นำเสนอ บริษัท อินเทลลิเจนท์ ดี.ซี จำกัด (HTML5 / CSS3 / JavaScript ไม่ใช้ไลบรารีภายนอก)

## โครงสร้าง
```
index.html            เนื้อหาสไลด์ทั้งหมด (1 <section> = 1 สไลด์)
assets/css/style.css  Design system + layout + animation
assets/js/content.js  ข้อมูลที่แก้ง่าย: ลิงก์ 4 แพลตฟอร์ม, ทีมงาน, ลิงก์ TALLY
assets/js/app.js      ระบบนำเสนอ (นำทาง, เต็มจอ, ภาพรวม, แอนิเมชัน)
assets/img/           รูปภาพ (สกัดจาก PDF ต้นฉบับ)
assets/fonts/         ฟอนต์ Prompt (ไทย/อังกฤษ) แบบ self-host
```

## การควบคุม
← → / Space เลื่อนสไลด์ · F เต็มจอ · O ภาพรวม · P ปากกา (C ลบ, Ctrl+Z ย้อน) · Z โหมดซูม (คลิกซูม, ลากเลื่อน, ลูกกลิ้ง, 0 รีเซ็ต) · Home/End · ปัดบนมือถือ
ลิงก์ตรงไปสไลด์: `index.html#slide-11`

## Deploy ด้วย GitHub Pages
1. Push โฟลเดอร์นี้ขึ้น repository
2. Settings → Pages → Deploy from branch → `main` / root
3. แก้ไขไฟล์แล้ว push ใหม่ URL เดิมจะอัปเดตอัตโนมัติ
