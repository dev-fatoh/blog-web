"use client";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createComment, getPostComments } from "@/lib/api/comments.api";
import { queryKeys } from "./queryKeys";
export function useComments(postId: number) {
  return useQuery({
    queryKey: queryKeys.comments.byPost(postId),
    queryFn: ({ signal }) => getPostComments(postId, signal),
    placeholderData: keepPreviousData,
    staleTime: 50_000,
  });
}
export function useCreateComment(postId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: string) => createComment(postId, body),
    onSuccess: () => {
      // The fix for the invisible-comment bug:
      queryClient.invalidateQueries({
        queryKey: queryKeys.comments.byPost(postId),
      });
      // commentCount on list cards changed too:
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
    },
  });
}
