"use client";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createPost,
  deletePost,
  getPost,
  getPosts,
  updatePost,
  type PostInput,
} from "@/lib/api/posts.api";
import { queryKeys } from "./queryKeys";
const STALE_MS = 50_000; // same freshness window you use today
export function usePosts(page: number) {
  return useQuery({
    queryKey: queryKeys.posts.list(page),
    queryFn: ({ signal }) => getPosts(page, signal),
    placeholderData: keepPreviousData, // keep page on screen
    staleTime: STALE_MS,
  });
}
export function usePost(id: number) {
  return useQuery({
    queryKey: queryKeys.posts.detail(id),
    queryFn: ({ signal }) => getPost(id, signal),
    staleTime: STALE_MS,
  });
}
export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: PostInput) => createPost(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all }),
  });
}
export function useUpdatePost(postId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: PostInput) => updatePost(postId, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all }),
  });
}
export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: number) => deletePost(postId),
    onSuccess: (_data, postId) => {
      queryClient.removeQueries({ queryKey: queryKeys.posts.detail(postId) });
      return queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
    },
  });
}
