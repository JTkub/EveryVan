import { readStorage } from "./readStorage";
import { SESSION_KEY } from "./sessionKey";
import type { Session } from "./Session";

export const getSession = (): Pick<Session, "token"> | null => readStorage<Pick<Session, "token"> | null>(SESSION_KEY, null);
