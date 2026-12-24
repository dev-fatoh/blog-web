"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleLike } from "@/lib/api/likes.api";
import { queryKeys } from "./queryKeys";
export interface LikeState {
  likes: number;
  liked: boolean;
}
export function useToggleLike(postId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => toggleLike(postId),
    onMutate: async (current: LikeState) => {
      // Optimistic flip, based on the real current state
      return {
        previous: current,
        optimistic: {
          liked: !current.liked,
          likes: current.likes + (current.liked ? -1 : 1),
        },
      };
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all }),
  });
}
// Component keeps LikeState in useState (seeded from the server
// page), applies context.optimistic on click, restores
// context.previous on error, and sets the server result on success.
