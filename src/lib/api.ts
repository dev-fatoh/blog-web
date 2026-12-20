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

export async function getPosts(
  page: number,
  signal?: AbortSignal,
): Promise<PostsPage> {
  const res = await fetch(`/api/posts?page=${page}`, { signal });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export const getPost = async (id: string): Promise<PostDTO | null> => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  const res = await fetch(`/api/posts/${id}`);
  if (!res.ok) throw new Error("Faild to fetch post");

  return res.json();
};
