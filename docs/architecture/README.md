# EveryVan — แผนผังโค้ดและความเชื่อมโยง

ตรวจจาก source code วันที่ **25 ธันวาคม 2026** แผนผังอธิบาย implementation ในโฟลเดอร์ EveryVan ไม่ใช่ผลตรวจบริการที่กำลังรัน

- [ภาพรวมระบบ PNG](everyvan-system-map.png) — หน้าจอ → Context / API client → Flask → PostgreSQL รวม scheduler
- [จับคู่หน้าจอ–ไฟล์–API PNG](everyvan-feature-map.png) — เปิดไฟล์ไหนเมื่อจะแก้แต่ละฟีเจอร์
- [ภาพรวม SVG](everyvan-system-map.svg) และ [รายละเอียด SVG](everyvan-feature-map.svg) — ซูมได้โดยตัวหนังสือไม่แตก
- [Mermaid source](everyvan-system-map.mmd) — สำหรับแก้แผนผังและนำไปใช้ต่อ

ลูกศรแสดงทิศทางเรียกใช้ ส่วนข้อมูลตอบกลับย้อนทางเดิม เส้นประสีม่วงในภาพหมายถึงหน้าที่ controller เรียก `services/api` โดยตรง แต่หน้าเหล่านี้ยังอาจอ่านผู้ใช้และเรียก refreshDatabase ผ่าน Context ด้วย

## จุดอ้างอิงในโค้ด

| ส่วน | Source ที่ตรวจ |
|---|---|
| เริ่ม React | `src/main.tsx`, `src/App.tsx`, `src/view/layout/` → `Dashboard`, `DashboardContent` |
| หน้าจอและเมนูตามบทบาท | `src/view/layout/` → `Sidebar`, `CurrentPage`, `src/utils/navigation/` และหน้าใน `src/view/` |
| ล็อกอิน/สมัคร | `src/view/auth/AuthView.tsx` → `useAuthController` → `login` / `registerUser` |
| Shared state และ polling | `src/controller/store/` → `useVanStore`, `refreshDatabase`, `useDatabasePolling` (5000 ms) ส่งผ่าน `src/context/VanContext/` |
| HTTP และ endpoint mapping | `src/services/api/` → `http/request.ts`, `endpoints/` |
| API ตรง | `useAccountsController`, `useFollowersController`, `useScannerController`, `useRecurringController` ใน `src/controller/pages/` |
| Backend และสิทธิ์ | `api/controller/` (endpoint), `api/middleware/` → `require`, `before`, `api/model/access/` |
| รหัสผ่านและ token | `api/security/` |
| ฐานข้อมูล | `api/ticket_schema.sql` และ SQL ใน `api/controller/` / `api/model/` |
| งานเบื้องหลัง | `api/maintenance.py` → `run_once`, interval 30 วินาที |
| คิวสายประจำ | `api/model/recurring/generate_daily_trips.py` |
| Proxy / deployment | `vite.config.ts`, `nginx.conf`, `docker-compose.yml` |
| Types / utility / style | `src/types/`, `src/utils/`, `src/App.css`, `src/styles/`, `src/index.css` |

## รายละเอียดที่มีผลต่อการอ่านภาพ

- หนึ่ง component หรือหนึ่ง endpoint ต่อหนึ่งไฟล์ ชื่อไฟล์ตรงกับชื่อฟังก์ชัน เช่น `src/view/booking/BookingPage.tsx`
- หน้าเปลี่ยนด้วย React state (`active`) ไม่ได้ใช้ React Router
- `TicketsPageV2` อ่านตั๋วผ่านข้อมูลจาก `GET /api/bookings` และวาด QR ด้วย `qrcode.react`
- `ScannerPage` เปิดกล้องและ decode ด้วย `jsqr`; `POST /api/scan` ตรวจตั๋วและเช็กอิน `paid → boarded` พร้อมบันทึก `scanned_at` ใน transaction เดียว
- `ReportsPage` คำนวณยอดรวมใน browser จาก `VanContext.transactions` ซึ่งมาจาก `GET /api/reports/daily`
- `VanContext` poll ทุก 5 วินาทีหลังล็อกอิน แต่หน้าที่โหลดข้อมูลตรงบางหน้ามี state / load ของตัวเอง
- Scheduler รันแยกทุก 30 วินาที ใช้ PostgreSQL เดียวกับ API; API มี maintenance ก่อนรับคำขอเป็นทางสำรองด้วย
- งานคิวประจำอ่าน `recurring_schedule` แล้วสร้างหรือปรับ `trip` / `schedule` ในช่วง 7 วันตามเวลาไทย โดยคงเที่ยวที่มีผู้จองหรือถูกปรับเวลาเฉพาะวัน
- การจ่ายเงินยังเป็น Demo ไม่มี external Payment Gateway; การจอง การชำระสถานะ ตั๋ว และเช็กอินบันทึกใน PostgreSQL
- localStorage ใช้เก็บ session และแจ้งเตือนบางส่วน ไม่ใช่ฐานสำรองจำลองสำหรับเที่ยวรถหรือการจอง
- ภาพเป็นระดับ module / feature จึงไม่ได้วาดทุก import, endpoint หรือ foreign key

## สร้างรูปใหม่

`render_maps.py` ใช้ Python standard library เพื่อสร้าง SVG จากข้อความและตำแหน่งที่กำหนดไว้; `export_maps.cjs` ใช้ Playwright + Chrome แปลงเป็น PNG พร้อมจัดรูปอักษรไทยและตรวจขอบเขตข้อความ

รันจากโฟลเดอร์ EveryVan:

```powershell
python docs/architecture/render_maps.py
$env:PLAYWRIGHT_MODULE = 'C:/Users/admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'
node docs/architecture/export_maps.cjs
```

หากติดตั้ง Playwright ใน Node environment อยู่แล้ว ไม่ต้องกำหนด `PLAYWRIGHT_MODULE` แผนผังเป็นเอกสารที่เรียบเรียงจากโค้ด ไม่ได้อัปเดตอัตโนมัติเมื่อ application เปลี่ยน
