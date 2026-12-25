import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { newEmployeeForm } from "../../utils/form/newEmployeeForm";
import type { AccountFormState } from "../../types/accountForm";
import type { ManagedAccountUpdateInput, ManagedUser } from "../../types/domain";

/** รายการบัญชี ตัวกรอง และฟอร์มเพิ่ม/แก้ไขบัญชี */
export function useAccountsController() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [filter, setFilter] = useState<"all" | "employees" | "customers">("all");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<AccountFormState>(newEmployeeForm);
  const [editing, setEditing] = useState<ManagedUser | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [actionId, setActionId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadUsers = async () => {
    setLoading(true);
    try {
      setUsers(await api.admin.listUsers());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "โหลดข้อมูลบัญชีไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadUsers();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(newEmployeeForm());
    setError("");
    setMessage("");
    setFormOpen(true);
  };

  const openEdit = (user: ManagedUser) => {
    if (user.role === "admin") return;
    setEditing(user);
    setForm({
      username: user.username,
      password: "",
      name: user.name,
      dob: user.dob,
      phone: user.phone,
      email: user.email,
      role: user.role,
      department: user.department,
      employeeId: user.employeeId,
      licenseId: user.licenseId,
      photo: user.photo || "",
      thaiId: user.thaiId,
      isActive: user.isActive,
    });
    setError("");
    setMessage("");
    setFormOpen(true);
  };

  const saveAccount = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const payload: ManagedAccountUpdateInput = { ...form };
      if (!payload.password) delete payload.password;
      if (editing) {
        await api.admin.updateUser(editing.id, payload);
        setMessage(
          editing.role === "passenger"
            ? "บันทึกข้อมูลบัญชีลูกค้าแล้ว"
            : "บันทึกข้อมูลบัญชีพนักงานแล้ว",
        );
      } else {
        if (form.role === "passenger")
          throw new Error("เพิ่มบัญชีลูกค้าใหม่ผ่านหน้าสมัครสมาชิก");
        await api.admin.createEmployee({ ...form, role: form.role });
        setMessage("สร้างบัญชีพนักงานใหม่แล้ว");
      }
      setFormOpen(false);
      setEditing(null);
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "บันทึกบัญชีไม่สำเร็จ");
    } finally {
      setBusy(false);
    }
  };
  const selectDriverPhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 180 * 1024) {
      setError("กรุณาเลือกไฟล์รูปภาพขนาดไม่เกิน 180 KB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm((current) => ({ ...current, photo: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const toggleAccount = async (user: ManagedUser) => {
    setActionId(user.id);
    setError("");
    setMessage("");
    try {
      await api.admin.updateUser(user.id, { isActive: !user.isActive });
      setMessage(
        user.isActive
          ? `ปิดใช้งานบัญชี ${user.username} แล้ว`
          : `เปิดใช้งานบัญชี ${user.username} แล้ว`,
      );
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "เปลี่ยนสถานะบัญชีไม่สำเร็จ");
    } finally {
      setActionId(null);
    }
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    const matchesGroup =
      filter === "all" ||
      (filter === "customers" && user.role === "passenger") ||
      (filter === "employees" && user.role !== "passenger");
    const matchesSearch =
      !normalizedSearch ||
      [user.name, user.username, user.email, user.phone]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    return matchesGroup && matchesSearch;
  });
  const employeeCount = users.filter(
    (user) => user.role !== "passenger" && user.role !== "admin",
  ).length;
  const customerCount = users.filter((user) => user.role === "passenger").length;
  const inactiveCount = users.filter((user) => !user.isActive).length;

  return {
    filter,
    setFilter,
    search,
    setSearch,
    form,
    setForm,
    editing,
    formOpen,
    setFormOpen,
    loading,
    busy,
    actionId,
    error,
    message,
    openCreate,
    openEdit,
    saveAccount,
    selectDriverPhoto,
    toggleAccount,
    filteredUsers,
    employeeCount,
    customerCount,
    inactiveCount,
  };
}

export type AccountsController = ReturnType<typeof useAccountsController>;
