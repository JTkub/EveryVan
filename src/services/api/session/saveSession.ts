import { SESSION_KEY } from "./sessionKey";
import { writeStorage } from "./writeStorage";
import type { Session } from "./Session";

/** เก็บเฉพาะ token ข้อมูลส่วนตัว เช่น เลขบัตรประชาชน ให้โหลดจาก API ทุกครั้ง */
export const saveSession = (session: Session | null) => session ? writeStorage(SESSION_KEY, { token: session.token }) : localStorage.removeItem(SESSION_KEY);
