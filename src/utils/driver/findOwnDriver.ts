import type { Driver, SessionUser } from "../../types/domain";

/** หาข้อมูลคนขับของผู้ใช้ปัจจุบัน เบอร์ว่างไม่ถือว่าตรงกัน */
export const findOwnDriver = (drivers: Driver[], currentUser: SessionUser | null) =>
  drivers.find(
    (driver) =>
      (!!driver.phone && driver.phone === currentUser?.profile.phone) ||
      driver.name === currentUser?.profile.name,
  );
