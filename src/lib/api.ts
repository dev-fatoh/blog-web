import type { CommentDTO, PostDTO } from "@/types/type";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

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
  const res = await fetch(`${BASE_URL}/api/posts?page=${page}`, { signal });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export const getPost = async (id: string): Promise<PostDTO | null> => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  const res = await fetch(`${BASE_URL}/api/posts/${id}`);
  if (!res.ok) throw new Error("Faild to fetch post");

  return res.json();
};
export async function getPostComments(postId: number): Promise<CommentDTO[]> {
  const res = await fetch(`${BASE_URL}/api/posts/${postId}/comments`);
  if (!res.ok) throw new Error("Cant't get post comments");
  const data = await res.json();
  return data.comments;
}
