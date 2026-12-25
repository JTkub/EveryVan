import { SESSION_KEY } from "./sessionKey";
import { writeStorage } from "./writeStorage";
import type { Session } from "./Session";

export const saveSession = (session: Session | null) => session ? writeStorage(SESSION_KEY, session) : localStorage.removeItem(SESSION_KEY);
