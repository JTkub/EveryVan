import { readStorage } from "./readStorage";
import { SESSION_KEY } from "./sessionKey";
import type { Session } from "./Session";

export const getSession = (): Session | null => readStorage<Session | null>(SESSION_KEY, null);
