# Node-RED on Railway — SiSeLi → Google Sheet (30s, PV only)
ดึงข้อมูลจาก SiSeLi ทุก 30 วินาที และส่งเข้า Google Sheet เฉพาะช่วงที่ Solar_kW > 0

## ตั้งค่า Environment Variables บน Railway
- API_URL     = https://solar.siseli.com/apis/deviceState/simple/energy/flow/v1?deviceId=...&dataSource=1
- IOT_TOKEN   = <ค่า iot-token จาก Headers>
- WEB_APP_URL = ลิงก์ Web App ของ Google Apps Script (ลงท้ายด้วย /exec)

# Login for Node-RED editor
- USERNAME = porkung
- PASSWORD = 2u01541         (หรือระบุ PASSWORD_HASH ถ้ามี)
- CREDENTIAL_SECRET = siseli-node-red-secret (แก้ได้)

## Deploy บน Railway
1) สร้าง GitHub repo ใหม่ แล้วอัปโหลดไฟล์ชุดนี้ (Dockerfile, settings.js, flows.json, README_Railway.md, .env.example)
2) Railway → New Project → Deploy from GitHub → เลือก repo นี้
3) เพิ่ม Environment Variables ตามด้านบน → Deploy
4) เปิด URL ของ Service → ล็อกอินด้วย USERNAME/PASSWORD

## Flow ทำงานอัตโนมัติ
- Inject ทุก 30s
- GET SiSeLi (มี header iot-token)
- Parse + คำนวณ Solar/Load/Gap
- ถ้า Solar_kW > 0.01 → POST เข้า Google Sheet Web App
- ช่วงกลางคืน (PV=0) จะไม่บันทึกแถวเพิ่ม

## ทดสอบ
- เปิด Debug panel → ดู response จาก Web App
- ตรวจชีต RawData ใน Google Sheets ว่ามีข้อมูลเพิ่มช่วงกลางวัน
