import { http } from "./http";

// profile.api.ts — FormData, so no JSON header (http.ts handles it)
export function uploadAvatar(file: File) {
  const body = new FormData();
  body.append("file", file);
  return http<{ photoUrl: string }>("/api/profile/avatar", {
    method: "POST",
    body,
  });
}
