"use client";

import { useDeletePost } from "@/hooks/usePosts";
import { Button } from "@chakra-ui/react";
import { Trash } from "lucide-react";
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
      display="inline-flex"
      width="10rem"
      alignItems="center"
      gap="0.6rem"
      p="7"
      fontSize="xl"
      fontWeight="500"
      color="fg.error"
      border="none"
      cursor="pointer"
      bg="transparent"
      _hover={{ bg: "color-mix(in srgb, var(--error) 12%, transparent)" }}
      _focusVisible={{
        outline: "2px solid var(--error)",
        outlineOffset: "2px",
      }}
      touchAction="manipulation"
      transition="background-color 0.2s ease"
      disabled={deletePost.isPending}
      onClick={handleDelete}
    >
      <Trash size={18} aria-hidden="true"></Trash>
      Delete Post
    </Button>
  );
}
