import { useEffect, useState } from "react";
import { useVan } from "../../context/VanContext";
import { api } from "../../services/api";

/** คำขอติดตามและสถานะรถของคนที่ติดตาม */
export function useFollowersController() {
  const { currentUser } = useVan();
  const [data, setData] = useState<{ outgoing: any[]; incoming: any[]; tracking: any[] }>({ outgoing: [], incoming: [], tracking: [] });
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("");
  const [error, setError] = useState("");
  const load = async () => {
    try { setData(await api.followers.list()); } catch (e) { setError(e instanceof Error ? e.message : "โหลดข้อมูลไม่สำเร็จ"); }
  };
  useEffect(() => {
    void load();
    const timer = window.setInterval(() => void load(), 5000);
    return () => window.clearInterval(timer);
  }, []);
  const add = async (event: React.FormEvent) => {
    event.preventDefault(); setError("");
    try { await api.followers.add(phone, relationship); setPhone(""); setRelationship(""); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "ส่งคำขอไม่สำเร็จ"); }
  };
  const respond = (id: string, status: "accepted" | "denied") => api.followers.respond(id, status).then(load);
  const remove = (id: string) => api.followers.remove(id).then(load);

  return {
    currentUser,
    data,
    phone,
    setPhone,
    relationship,
    setRelationship,
    error,
    add,
    respond,
    remove,
  };
}

export type FollowersController = ReturnType<typeof useFollowersController>;
