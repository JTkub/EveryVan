import {
  BusFront,
  CalendarDays,
  CircleDollarSign,
  LayoutDashboard,
  QrCode,
  Search,
  Ticket,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { UserRole } from "../../types/domain";
import type { NavKey } from "../../types/navigation";

/** รายการเมนูด้านข้างของแต่ละบทบาท */
export const menuItemsFor = (role?: UserRole) =>
  role === "passenger"
    ? [
        { key: "overview" as NavKey, icon: LayoutDashboard, label: "ภาพรวม" },
        { key: "book" as NavKey, icon: Search, label: "จองตั๋วรถตู้" },
        { key: "tickets" as NavKey, icon: Ticket, label: "ตั๋วของฉัน" },
        { key: "profile" as NavKey, icon: UserRound, label: "ข้อมูลส่วนตัว" },
      ]
    : role === "driver"
      ? [
          {
            key: "overview" as NavKey,
            icon: LayoutDashboard,
            label: "ภาพรวมวันนี้",
          },
          {
            key: "operations" as NavKey,
            icon: UsersRound,
            label: "ผู้โดยสารขึ้นรถ",
          },
          { key: "scanner" as NavKey, icon: QrCode, label: "สแกน QR ตั๋ว" },
          {
            key: "profile" as NavKey,
            icon: UserRound,
            label: "โปรไฟล์คนขับ",
          },
        ]
      : role === "staff" || role === "dispatcher"
        ? [
            {
              key: "overview" as NavKey,
              icon: LayoutDashboard,
              label: "ภาพรวมคิวรถ",
            },
            {
              key: "operations" as NavKey,
              icon: CalendarDays,
              label: "จัดการเวลาและสถานะ",
            },
            {
              key: "create-trip" as NavKey,
              icon: BusFront,
              label: "เพิ่มเที่ยวรถ",
            },
            {
              key: "profile" as NavKey,
              icon: UserRound,
              label: "ข้อมูลส่วนตัว",
            },
          ]
        : role === "accountant"
          ? [
              {
                key: "overview" as NavKey,
                icon: CircleDollarSign,
                label: "ภาพรวมการเงิน",
              },
              {
                key: "reports" as NavKey,
                icon: Ticket,
                label: "รายการชำระเงิน",
              },
              {
                key: "profile" as NavKey,
                icon: UserRound,
                label: "ข้อมูลส่วนตัว",
              },
            ]
          : [
              {
                key: "overview" as NavKey,
                icon: LayoutDashboard,
                label: "ภาพรวมระบบ",
              },
              {
                key: "operations" as NavKey,
                icon: CalendarDays,
                label: "จัดการเที่ยวรถ",
              },
              {
                key: "create-trip" as NavKey,
                icon: BusFront,
                label: "เพิ่มเที่ยวรถ",
              },
              {
                key: "reports" as NavKey,
                icon: CircleDollarSign,
                label: "รายงานการเงิน",
              },
              {
                key: "accounts" as NavKey,
                icon: UsersRound,
                label: "จัดการบัญชี",
              },
              {
                key: "profile" as NavKey,
                icon: UserRound,
                label: "ข้อมูลส่วนตัว",
              },
            ];
