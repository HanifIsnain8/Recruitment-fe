export function getUser() {
  if (typeof window === "undefined") return null;
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function getAccessToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("accessToken");
}

export function getRole() {
  const user = getUser();
  return user?.role ?? null;
}

export function logout() {
  localStorage.clear();

  document.cookie = "token=; Max-Age=0; path=/";
  document.cookie = "role=; Max-Age=0; path=/";
}
