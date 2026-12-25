import { changePassword } from "./changePassword";
import { fetchSession } from "./fetchSession";
import { login } from "./login";
import { logout } from "./logout";
import { register } from "./register";
import { updateProfile } from "./updateProfile";

export const authApi = {
  login,
  register,
  getSession: fetchSession,
  logout,
  updateProfile,
  changePassword,
};
