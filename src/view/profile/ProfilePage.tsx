import { usePasswordController } from "../../controller/pages/usePasswordController";
import { useProfileController } from "../../controller/pages/useProfileController";
import { PasswordForm } from "./PasswordForm";
import { ProfileForm } from "./ProfileForm";

export function ProfilePage() {
  const profile = useProfileController();
  const passwordChange = usePasswordController();
  if (!profile.form) return null;
  return (
    <div className="page-stack narrow">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">ACCOUNT SETTINGS</p>
          <h2>ข้อมูลส่วนตัว</h2>
          <p className="muted">ข้อมูลนี้จะถูกใช้บนตั๋วและการติดต่อจากระบบ</p>
        </div>
      </div>
      <ProfileForm profile={profile} form={profile.form} />
      <PasswordForm passwordChange={passwordChange} />
    </div>
  );
}
