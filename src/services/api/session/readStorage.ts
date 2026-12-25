export const readStorage = <T>(key: string, fallback: T): T => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
};
