import type { Driver } from "../../../types/domain";

export const mapDriver = (d: any): Driver => ({
    id: String(d.driver_id ?? d.id),
    name: d.name,
    avatar: d.photo ?? d.avatar ?? "",
    licenseNo: d.license_id ?? d.licenseNo ?? "",
    phone: d.phone ?? "",
    rating: Number(d.rating ?? 5),
    reviews: d.reviews ?? [],
});
