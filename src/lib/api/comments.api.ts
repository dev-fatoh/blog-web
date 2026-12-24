import { http } from "./http";
import type { CommentDTO } from "@/types/type";

// READ   -> GET    /api/posts/:id/comments
export async function getPostComments(postId: number, signal?: AbortSignal) {
  const data = await http<{ comments: CommentDTO[] }>(
    `/api/posts/${postId}/comments`,
    { signal },
  );
  return data.comments;
}
// CREATE   ->  POST  /api/posts/:id/comments
export function createComment(postId: number, body: string) {
  return http<{ ok: true }>(`/api/posts/${postId}/comments`, {
    method: "POST",
    body: JSON.stringify({ body }),
  });
}
