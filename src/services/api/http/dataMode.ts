export type DataMode = "checking" | "online" | "offline";
let dataMode: DataMode = "checking";
const modeListeners = new Set<(mode: DataMode) => void>();
export const setDataMode = (mode: DataMode) => {
    if (dataMode === mode)
        return;
    dataMode = mode;
    modeListeners.forEach((listener) => listener(mode));
};
export const apiStatus = {
    get: () => dataMode,
    subscribe: (listener: (mode: DataMode) => void) => {
        modeListeners.add(listener);
        return () => {
            modeListeners.delete(listener);
        };
    },
};
