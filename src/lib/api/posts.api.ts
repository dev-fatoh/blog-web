import { http } from "./http";
import type { PostDTO } from "@/types/type";

export interface PostsPage {
  items: PostDTO[];
  meta: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalPosts: number;
  };
}
export interface PostInput {
  title: string;
  content: string;
  photoUrl: string | null;
}
// READE list -> GET /api/posts?page=N
export function getPosts(page: number, signal?: AbortSignal) {
  return http<PostsPage>(`/api/posts?page=${page}`, { signal });
}
// READE one -> GET /api/posts/:id
export function getPost(id: number, signal?: AbortSignal) {
  return http<PostDTO>(`/api/posts/${id}`, { signal });
}

// CREATE    -> POST /api/posts/
export function createPost(input: PostInput) {
  return http<{
    id: number;
    title: string;
    content: string;
    photoUrl: string | null;
  }>(`/api/posts/`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

// UPDATE  -> PUT /api/posts/:id
export function updatePost(id: number, input: PostInput) {
  return http<{
    id: number;
    title: string;
    content: string;
    photoUrl: string | null;
  }>(`/api/posts/${id}`, {
    method: "Put",
    body: JSON.stringify(input),
  });
}
// DELETE   -> DELETE  /api/posts/:id
export function deletePost(id: number) {
  return http<{ ok: true }>(`/api/posts/${id}`, {
    method: "DELETE",
  });
}
