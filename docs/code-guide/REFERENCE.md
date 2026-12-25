# ดัชนีโค้ดและ API ของ EveryVan

ใช้เอกสารนี้ค้นจุดเริ่มอ่านอย่างรวดเร็ว แล้วอ่านคำอธิบาย flow ใน [คู่มือหลัก](README.md) ตรวจจาก source code วันที่ **25 ธันวาคม 2026** ทุกฟังก์ชันอยู่ในไฟล์ของตัวเอง ลิงก์จึงเปิดไปที่ไฟล์ได้เลย

## หน้าจอใน src/view

หนึ่ง component ต่อหนึ่งไฟล์ ชื่อไฟล์ตรงกับชื่อ component และแยกโฟลเดอร์ตามหน้า state กับ handler ของแต่ละหน้าอยู่ใน `src/controller/pages/use…Controller.ts`

| ฟังก์ชัน | หน้าที่ |
|---|---|
| [Brand](../../src/view/layout/Brand.tsx) | โลโก้และชื่อระบบ |
| [Sidebar](../../src/view/layout/Sidebar.tsx) | รายการเมนูตามบทบาทและเปลี่ยนหน้า |
| [Topbar](../../src/view/layout/Topbar.tsx) | หัวหน้าเว็บ ผู้ใช้และแจ้งเตือน |
| [Stat](../../src/view/shared/Stat.tsx) | กล่องตัวเลขสรุปที่ใช้ซ้ำ |
| [TripCard](../../src/view/shared/TripCard.tsx) | บัตรเที่ยวรถและปุ่มเลือกเที่ยว |
| [PassengerOverview](../../src/view/passenger/PassengerOverview.tsx) | ภาพรวมผู้โดยสารและเที่ยวรถ |
| [BookingPage](../../src/view/booking/BookingPage.tsx) | ค้นเที่ยว เลือกที่นั่ง ยืนยัน และชำระ Demo |
| [DriverOverview](../../src/view/driver/DriverOverview.tsx) | ภาพรวมเที่ยวของคนขับ |
| [FinanceOverview](../../src/view/finance/FinanceOverview.tsx) | ภาพรวมการเงิน |
| [AdminOverview](../../src/view/admin/AdminOverview.tsx) | ภาพรวมผู้ดูแล |
| [AdminAccountsPage](../../src/view/accounts/AdminAccountsPage.tsx) | จัดการบัญชี เรียก api.admin โดยตรง |
| [QueueOverview](../../src/view/queue/QueueOverview.tsx) | ภาพรวมคิวรถ |
| [ReportsPage](../../src/view/finance/ReportsPage.tsx) | สรุปธุรกรรมจาก Context |
| [FollowersPage](../../src/view/followers/FollowersPage.tsx) | คำขอติดตามและข้อมูลการเดินทาง |
| [ProfilePage](../../src/view/profile/ProfilePage.tsx) | แก้ข้อมูลส่วนตัวและเปลี่ยนรหัสผ่าน |
| [EmptyState](../../src/view/shared/EmptyState.tsx) | ข้อความเมื่อไม่มีข้อมูล |
| [Dashboard](../../src/view/layout/Dashboard.tsx) | เลือก AuthView หรือ DashboardContent ตาม currentUser |
| [DashboardContent](../../src/view/layout/DashboardContent.tsx) | เลือก content ด้วย active และ role ประกอบ Sidebar กับ Topbar |
| [App](../../src/App.tsx) | ครอบ Dashboard ด้วย VanProvider |
| [TicketsPageV2](../../src/view/tickets/TicketsPageV2.tsx) | ตั๋ว QR ยกเลิกและรีวิว |
| [CreateTripPage](../../src/view/trips/CreateTripPage.tsx) | เพิ่มเที่ยวรถ และแสดง RecurringSchedules |
| [ScannerPage](../../src/view/scanner/ScannerPage.tsx) | กล้อง อ่าน QR และส่งคำขอสแกน |
| [OperationsPage](../../src/view/operations/OperationsPage.tsx) | จัดการเวลา สถานะ จุดล่าสุด และผู้โดยสาร |

## Actions และจุดอ่านใน VanContext

ทุก action เป็นหนึ่งไฟล์ใน `src/controller/actions/` (ในไฟล์ใช้ชื่อลงท้าย `Action`) แล้ว [useVanStore](../../src/controller/store/useVanStore.ts) รวมเป็นค่าที่ `useVan()` ส่งออก รายการค่าทั้งหมดดูได้ใน [VanContextType](../../src/context/VanContext/VanContextType.ts)

| ชื่อ | หน้าที่ |
|---|---|
| [refreshDatabase](../../src/controller/store/refreshDatabase.ts) | โหลด API มาใส่ shared state ใหม่ ไม่ได้ล้างฐานข้อมูล |
| [login](../../src/controller/actions/session/login.ts) | ตรวจชื่อผู้ใช้/รหัสผ่านผ่าน API แล้วตั้ง pendingOtpUser เพื่อรอ OTP |
| [verifyOtp / cancelOtp](../../src/controller/actions/session/verifyOtp.ts) | รับตัวเลขครบ 6 หลักเพื่อเปิดหน้าทำงาน หรือออกจาก pending session เมื่อย้อนกลับ |
| [logout](../../src/controller/actions/session/logout.ts) | ออกจากระบบและเคลียร์ state |
| [registerUser](../../src/controller/actions/session/registerUser.ts) | สมัครบัญชีผู้โดยสารผ่าน API |
| [updateUserProfile](../../src/controller/actions/session/updateUserProfile.ts) | แก้โปรไฟล์และอัปเดต currentUser |
| [changeOwnPassword](../../src/controller/actions/session/changeOwnPassword.ts) | เปลี่ยนรหัสผ่านของผู้ใช้ปัจจุบัน |
| [bookTicket](../../src/controller/actions/booking/bookTicket.ts) | สร้าง booking และโหลดข้อมูลใหม่ |
| [confirmPayment](../../src/controller/actions/booking/confirmPayment.ts) | เรียก Demo payment แล้ว refresh |
| [cancelBooking](../../src/controller/actions/booking/cancelBooking.ts) | ยกเลิก booking และ refresh |
| [updateVanStatus](../../src/controller/actions/trip/updateVanStatus.ts) | เปลี่ยนสถานะหรือส่งรายงานเหตุขัดข้อง |
| [updateDepartureTime](../../src/controller/actions/trip/updateDepartureTime.ts) | ปรับเวลาออกของเที่ยว |
| [updateArrivalTime](../../src/controller/actions/trip/updateArrivalTime.ts) | ปรับเวลาถึงของเที่ยว |
| [updateCurrentStop](../../src/controller/actions/trip/updateCurrentStop.ts) | ปรับจุดล่าสุดของรถ |
| [createVanSchedule](../../src/controller/actions/trip/createVanSchedule.ts) | สร้างเที่ยวและแปลงวันที่เป็นเวลาไทย |
| [addReview](../../src/controller/actions/booking/addReview.ts) | ส่งรีวิวคนขับที่อ้างอิง booking |
| [boardPassenger](../../src/controller/actions/booking/boardPassenger.ts) | เช็กอินผ่านรายการผู้โดยสาร |
| [alightPassenger](../../src/controller/actions/booking/alightPassenger.ts) | ยืนยันลงรถรายคน |
| [alightPassengersAtStop](../../src/controller/actions/booking/alightPassengersAtStop.ts) | ยืนยันลงรถตามจุด |
| [completeTrip](../../src/controller/actions/trip/completeTrip.ts) | ปิดเที่ยวรถ |
| [addNotification](../../src/controller/actions/notification/addNotification.ts) | เพิ่มแจ้งเตือนใน React state |
| [markNotificationsAsRead](../../src/controller/actions/notification/markNotificationsAsRead.ts) | เปลี่ยนสถานะอ่านใน UI และแจ้ง API |

## กลุ่มใน services/api

อ่าน [request](../../src/services/api/http/request.ts) ก่อน แล้วตามเข้าแต่ละกลุ่ม `request` เติม BASE, JSON header และ Bearer token ให้คำขอ

| กลุ่ม | ใช้กับ |
|---|---|
| [api.recurring](../../src/services/api/endpoints/recurring/index.ts) | แม่แบบคิวประจำ |
| [api.auth](../../src/services/api/endpoints/auth/index.ts) | สมัคร เข้าสู่ระบบ session โปรไฟล์ รหัสผ่าน |
| [api.admin](../../src/services/api/endpoints/admin/index.ts) | บัญชีพนักงานและลูกค้า |
| [api.vans](../../src/services/api/endpoints/vans/index.ts) | เที่ยวรถ เวลา สถานะ จุดล่าสุดและเหตุขัดข้อง |
| [api.bookings](../../src/services/api/endpoints/bookings/index.ts) | สร้าง จ่าย ยกเลิก ขึ้นรถ ลงรถ |
| [api.drivers](../../src/services/api/endpoints/drivers/index.ts) | คนขับและรีวิว |
| [api.scanner](../../src/services/api/endpoints/scanner/index.ts) | สแกน QR และเช็กอิน |
| [api.notifications](../../src/services/api/endpoints/notifications/index.ts) | รายการแจ้งเตือนและอ่านแล้ว |
| [api.followers](../../src/services/api/endpoints/followers/index.ts) | ผู้ติดตามและการตอบรับคำขอ |
| [api.transactions](../../src/services/api/endpoints/transactions/index.ts) | อ่านธุรกรรมจาก reports/daily |

## Endpoint ใน Flask

ตารางนี้ดึง path, method, function และบทบาทจาก decorators ใน `api/controller/` (หนึ่ง endpoint ต่อหนึ่งไฟล์) ไม่ใช่ข้อสรุปว่าบทบาทนั้นเข้าถึงข้อมูลทุกรายการได้ ต้องอ่าน can_access_booking, can_access_ticket, can_manage_trip และเงื่อนไขภายในฟังก์ชันเพิ่ม

“ล็อกอินทุกบทบาท” หมายถึง @require() โดยไม่ระบุ role ส่วน “ไม่กำหนด @require” หมายถึงไม่มี decorator นี้บน endpoint นั้น ไม่ได้ยกเลิก before_request หรือการตรวจอื่นของระบบ

| Method | Path | ฟังก์ชัน | บทบาทจาก @require |
|---|---|---|---|
| GET | `/api/health` | [health](../../api/controller/health/health.py) | ไม่กำหนด @require |
| GET | `/api/followers` | [followers](../../api/controller/followers/followers.py) | ล็อกอินทุกบทบาท |
| POST | `/api/followers` | [add_follower](../../api/controller/followers/add_follower.py) | passenger |
| PATCH | `/api/followers/<int:follower_id>` | [respond_follower](../../api/controller/followers/respond_follower.py) | ล็อกอินทุกบทบาท |
| DELETE | `/api/followers/<int:follower_id>` | [remove_follower](../../api/controller/followers/remove_follower.py) | passenger |
| POST | `/api/auth/register` | [register](../../api/controller/auth/register.py) | ไม่กำหนด @require |
| POST | `/api/auth/login` | [login](../../api/controller/auth/login.py) | ไม่กำหนด @require |
| GET | `/api/auth/session` | [session](../../api/controller/auth/session.py) | ล็อกอินทุกบทบาท |
| POST | `/api/auth/logout` | [logout](../../api/controller/auth/logout.py) | ล็อกอินทุกบทบาท |
| PUT | `/api/auth/profile` | [profile](../../api/controller/auth/profile.py) | ล็อกอินทุกบทบาท |
| PUT | `/api/auth/password` | [change_password](../../api/controller/auth/change_password.py) | ล็อกอินทุกบทบาท |
| GET | `/api/admin/users` | [admin_users](../../api/controller/admin/admin_users.py) | admin |
| POST | `/api/admin/employees` | [create_employee](../../api/controller/admin/create_employee.py) | admin |
| PATCH | `/api/admin/users/<int:user_id>` | [update_managed_user](../../api/controller/admin/update_managed_user.py) | admin |
| GET | `/api/notifications` | [notifications](../../api/controller/notifications/notifications.py) | ล็อกอินทุกบทบาท |
| POST | `/api/notifications/read` | [read_notifications](../../api/controller/notifications/read_notifications.py) | ล็อกอินทุกบทบาท |
| GET | `/api/routes` | [routes](../../api/controller/routes/routes.py) | ไม่กำหนด @require |
| GET | `/api/drivers` | [drivers](../../api/controller/drivers/drivers.py) | ไม่กำหนด @require |
| POST | `/api/drivers/<int:driver_id>/reviews` | [create_driver_review](../../api/controller/drivers/create_driver_review.py) | passenger |
| GET | `/api/trips` | [trips](../../api/controller/trips/trips.py) | ไม่กำหนด @require |
| GET | `/api/trips/<int:trip_id>/seats` | [seats](../../api/controller/trips/seats.py) | ไม่กำหนด @require |
| POST | `/api/trips` | [create_trip](../../api/controller/trips/create_trip.py) | staff, dispatcher, admin |
| GET | `/api/recurring-schedules` | [recurring_schedules](../../api/controller/recurring/recurring_schedules.py) | staff, dispatcher, admin |
| POST | `/api/recurring-schedules` | [save_recurring_schedule](../../api/controller/recurring/save_recurring_schedule.py) | staff, dispatcher, admin |
| PUT | `/api/recurring-schedules/<int:recurring_id>` | [save_recurring_schedule](../../api/controller/recurring/save_recurring_schedule.py) | staff, dispatcher, admin |
| GET | `/api/bookings` | [bookings](../../api/controller/bookings/bookings.py) | ล็อกอินทุกบทบาท |
| POST | `/api/bookings` | [create_booking](../../api/controller/bookings/create_booking.py) | passenger |
| POST | `/api/bookings/<int:booking_id>/pay` | [pay](../../api/controller/bookings/pay.py) | passenger |
| POST | `/api/bookings/<int:booking_id>/cancel` | [cancel](../../api/controller/bookings/cancel.py) | passenger, staff, dispatcher, admin |
| POST | `/api/bookings/<int:booking_id>/board` | [board](../../api/controller/bookings/board.py) | driver, staff, dispatcher, admin |
| POST | `/api/bookings/<int:booking_id>/alight` | [alight](../../api/controller/bookings/alight.py) | driver, staff, dispatcher, admin |
| POST | `/api/trips/<int:trip_id>/alight-stop` | [alight_stop](../../api/controller/trips/alight_stop.py) | driver, staff, dispatcher, admin |
| GET | `/api/tickets` | [tickets](../../api/controller/tickets/tickets.py) | ล็อกอินทุกบทบาท |
| GET | `/api/tickets/<int:ticket_id>/qr` | [ticket_qr](../../api/controller/tickets/ticket_qr.py) | ล็อกอินทุกบทบาท |
| POST | `/api/scan` | [scan](../../api/controller/tickets/scan.py) | driver |
| PATCH | `/api/trips/<int:trip_id>/location` | [trip_location](../../api/controller/trips/trip_location.py) | driver, staff, dispatcher, admin |
| PATCH | `/api/trips/<int:trip_id>/status` | [trip_status](../../api/controller/trips/trip_status.py) | driver, staff, dispatcher, admin |
| PATCH | `/api/trips/<int:trip_id>/time` | [trip_time](../../api/controller/trips/trip_time.py) | staff, dispatcher, admin |
| POST | `/api/trips/<int:trip_id>/incident` | [trip_incident](../../api/controller/trips/trip_incident.py) | driver, staff, dispatcher, admin |
| POST | `/api/trips/<int:trip_id>/complete` | [complete_trip](../../api/controller/trips/complete_trip.py) | driver, staff, dispatcher, admin |
| GET | `/api/reports/daily` | [report](../../api/controller/reports/report.py) | accountant, staff, dispatcher, admin |
| GET | `/` | [index](../../api/controller/health/index.py) | ไม่กำหนด @require |

รวม 42 คู่ method และ path ที่ประกาศด้วย get/post/put/patch/delete ของ blueprint ใน source ปัจจุบัน `<int:...>` คือ path parameter แบบจำนวนเต็มใน Flask; ในคู่มือย่อเป็น `:id` เพื่อให้อ่านง่าย

## Helper หลังบ้านที่ควรอ่าน

| ฟังก์ชัน | ใช้ทำอะไร |
|---|---|
| [db](../../api/model/database/db.py) | เปิดการเชื่อมต่อ PostgreSQL ใน Flask context และตั้ง timezone |
| [uid](../../api/model/session/uid.py) | ตรวจ session hash วันหมดอายุ และบัญชียัง active |
| [current_user](../../api/model/session/current_user.py) | โหลดบัญชีของ session ที่ตรวจแล้ว |
| [require](../../api/middleware/require.py) | decorator ตรวจล็อกอินและบทบาท |
| [take_attempt](../../api/model/rate_limit/take_attempt.py) | จำกัดจำนวนครั้ง เช่น การเดารหัสผ่าน |
| [invalid_data](../../api/middleware/invalid_data.py) | ตอบ 400 เมื่อฐานข้อมูลไม่รับค่าที่ส่งมา |
| [can_access_ticket](../../api/model/access/can_access_ticket.py) | สิทธิ์เข้าถึงตั๋ว |
| [can_access_booking](../../api/model/access/can_access_booking.py) | สิทธิ์เข้าถึง booking |
| [can_manage_trip](../../api/model/access/can_manage_trip.py) | สิทธิ์จัดการเที่ยวรถ |
| [public_user](../../api/view/public_user.py) | จัดรูปข้อมูลผู้ใช้ก่อนตอบหน้าบ้าน |
| [audit](../../api/model/audit/audit.py) | บันทึกประวัติการทำรายการ |
| [notify_trip](../../api/model/notification/notify_trip.py) | แจ้งเตือนผู้โดยสารของเที่ยว |
| [notify_followers](../../api/model/notification/notify_followers.py) | แจ้งเตือนผู้ติดตามการเดินทาง |
| [initialize_schema](../../api/model/database/initialize_schema.py) | เริ่มต้นหรือปรับ schema จาก ticket_schema.sql |
| [cleanup_expired](../../api/model/booking/cleanup_expired.py) | ยกเลิกการจองค้างและปล่อยที่นั่งตามเวลา |
| [create_departure_notifications](../../api/model/notification/create_departure_notifications.py) | สร้างแจ้งเตือนใกล้ออกเดินทาง |
| [before](../../api/middleware/before.py) | maintenance ก่อนรับคำขอ /api พร้อมกำหนดช่วงเว้นภายใน process |

## โค้ดคิวประจำ รหัสผ่าน และชนิดข้อมูล

| จุดอ่าน | หน้าที่ |
|---|---|
| [normalize_template](../../api/model/recurring/normalize_template.py) | ตรวจและแปลงค่าข้อมูลแม่แบบ |
| [lock_generation](../../api/model/recurring/lock_generation.py) | ใช้ PostgreSQL advisory lock ร่วมกัน |
| [generate_daily_trips](../../api/model/recurring/generate_daily_trips.py) | สร้างหรือปรับเที่ยวตามแม่แบบในช่วงวัน |
| [hash_password](../../api/security/hash_password.py) | PBKDF2 พร้อม salt |
| [check_password](../../api/security/check_password.py) | ตรวจรหัสผ่านและรองรับ hash เดิม |
| [new_session_token](../../api/security/new_session_token.py) | สุ่ม token |
| [hash_token](../../api/security/hash_token.py) | hash token ก่อนเก็บหรือเทียบ |
| [run_once](../../api/maintenance.py) | งาน scheduler หนึ่งรอบ |
| [types/domain](../../src/types/domain/index.ts) | Van, Booking, Driver, Transaction, UserRole, SessionUser และชนิดข้อมูลบัญชี/คิวประจำ |
| [utils/date](../../src/utils/date/index.ts) | วันที่และเวลาสำหรับ input กับการแสดงผลไทย |
| [utils/vehicle](../../src/utils/vehicle/index.ts) | ประเภทรถและจำนวนที่นั่ง |
| [ticket_schema.sql](../../api/ticket_schema.sql) | ตาราง ความสัมพันธ์ defaults และ indexes |

## ข้อควรจำเมื่อใช้ดัชนี

- GET /api/bookings รวมข้อมูล booking, ticket และ payment สำหรับหน้าตั๋ว; การมี /api/tickets ไม่ได้แปลว่าหน้าตั๋วเรียก endpoint นั้น
- GET /api/reports/daily ส่งรายการธุรกรรมด้วย แม้ชื่อ endpoint จะมีคำว่า daily
- POST /api/scan อัปเดตการเช็กอินจริง ไม่ใช่ endpoint อ่านสถานะอย่างเดียว
- การจ่ายเงินยังเป็น Demo และไม่มี external Payment Gateway
- ชื่อไฟล์ตรงกับชื่อฟังก์ชัน จึงค้นด้วยชื่อไฟล์ได้ทันที
