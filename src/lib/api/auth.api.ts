import { http } from "./http";
export interface AuthUser {
  id: number;
  name: string;
  email: string;
  img: string | null;
}
// GET /api/auth/me -> { user: AuthUser | null }
export async function getMe(signal?: AbortSignal) {
  const data = await http<{ user: AuthUser | null }>("/api/auth/me", {
    signal,
  });
  return data.user;
}
export function login(email: string, password: string) {
  return http<{ id: number; name: string; email: string }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}
export function signup(name: string, email: string, password: string) {
  return http<{ id: number; name: string; email: string }>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}
export function logout() {
  return http<{ ok: true }>("/api/auth/logout", { method: "POST" });
}
