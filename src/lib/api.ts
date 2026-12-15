import type { PostDTO } from "@/types/type";

export interface PostsPage {
  items: PostDTO[];
  meta: { page: number; pageSize: number; totalPages: number; totalPosts: number };
}

export async function getPosts(page: number, signal?: AbortSignal): Promise<PostsPage> {
  const res = await fetch(`/api/posts?page=${page}`, { signal });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}
