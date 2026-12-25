import type { Van } from "../../../types/domain";

export const mapVan = (v: any): Van => ({
    id: String(v.id),
    plateNo: v.plateNo,
    vanType: v.vanType,
    capacity: Number(v.capacity),
    status: v.status,
    origin: v.origin || "กรุงเทพฯ",
    destination: v.destination,
    dropOffPoints: v.dropOffPoints || v.drop_off_points || [],
    departureTime: v.departureTime,
    arrivalTime: v.arrivalTime || undefined,
    price: Number(v.price || 220),
    driverId: String(v.driverId),
    occupiedSeats: (v.occupiedSeats || []).map(Number),
    pendingSeats: (v.pendingSeats || []).map(Number),
    date: v.date,
    currentStop: v.currentStop,
    currentStopUpdatedAt: v.currentStopUpdatedAt,
    recurringId: v.recurringId,
    scheduleOverride: v.scheduleOverride,
});
