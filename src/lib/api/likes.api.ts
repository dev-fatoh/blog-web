import { http } from "./http";

// TOGGLE  ->  POST   /api/posts/:id/like
export function toggleLike(postId: number) {
  return http<{ likes: number; liked: boolean }>(`/api/posts/${postId}/like`, {
    method: "POST",
  });
}
