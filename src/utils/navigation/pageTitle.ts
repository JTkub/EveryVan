import type { UserRole } from "../../types/domain";
import type { NavKey } from "../../types/navigation";

/** หัวข้อบนแถบบนของหน้าที่เปิดอยู่ */
export const pageTitle = (active: NavKey, role: UserRole) =>
  active === "book"
    ? "จองตั๋วรถตู้"
    : active === "tickets"
      ? "ตั๋วของฉัน"
      : active === "operations"
        ? role === "driver"
          ? "ผู้โดยสารขึ้นรถ"
          : "จัดการเที่ยวรถ"
        : active === "create-trip"
          ? "เพิ่มเที่ยวรถ"
          : active === "scanner"
            ? "สแกน QR ตั๋ว"
            : active === "reports"
              ? "รายงานการเงิน"
              : active === "accounts"
                ? "จัดการบัญชี"
              : active === "followers"
                ? "ผู้ติดตามการเดินทาง"
              : active === "profile"
                ? "ข้อมูลส่วนตัว"
                : role === "accountant"
                  ? "ภาพรวมการเงิน"
                  : role === "staff" || role === "dispatcher"
                    ? "ภาพรวมคิวรถ"
                    : "ภาพรวม";
