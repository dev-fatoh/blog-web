"use client";

import { useDeletePost } from "@/hooks/usePosts";
import { Button } from "@chakra-ui/react";
import { useRouter } from "next/navigation";

export default function DeletePostBtn({ postId }: { postId: number }) {
  const deletePost = useDeletePost();
  const router = useRouter();
  async function handleDelete() {
    if (!window.confirm("Delete this post?")) return;
    await deletePost.mutateAsync(postId);
    router.push("/blog");
    router.refresh();
  }
  return (
    <Button
      p="4"
      fontSize="lg"
      bg="brand.800"
      disabled={deletePost.isPending}
      onClick={handleDelete}
    >
      Delete Post
    </Button>
  );
}
