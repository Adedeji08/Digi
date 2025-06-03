export function signOut() {
  localStorage.removeItem("token");
  // localStorage.removeItem("profilePhoto");
  localStorage.removeItem("user");
  localStorage.removeItem("role");
  // localStorage.removeItem("showAccountSetupWarning");
}