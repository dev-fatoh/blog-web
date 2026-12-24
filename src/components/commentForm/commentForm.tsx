"use client";
import { type FormEvent, ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./commentForm.module.css";
import { MessageCircle, X } from "lucide-react";
import { Box } from "@chakra-ui/react";
import CommentList from "../commentList/CommentList";
import { useCreateComment } from "@/hooks/useComments";
export default function CommentForm({
  postId,
  userId,
}: {
  postId: number;
  userId: number;
}) {
  const [body, setBody] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const createComment = useCreateComment(postId);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = body.trim();
    if (!text || createComment.isPending) return;
    try {
      await createComment.mutateAsync(text);
      setBody("");
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save it.");
    }
  }

  return (
    <Box borderTopWidth="2px" borderColor="brand.700" py="4" my="5">
      {open && (
        <div className={styles.formModel} role="dialog">
          <CommentList userId={userId} postId={postId} />
          <form onSubmit={handleSubmit} className={styles.form}>
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Write a comment..."
              className={styles.field}
              rows={1}
              maxLength={1000}
            />
            {error && <p className={styles.error}>{error}</p>}
            <button
              type="submit"
              className={styles.submit}
              disabled={createComment.isPending}
            >
              <MessageCircle size={18}></MessageCircle>
            </button>
          </form>
          <button className={styles.closeBtn} onClick={() => setOpen(false)}>
            <X size={10}></X>
          </button>
        </div>
      )}
      <button className={styles.commentOpen} onClick={() => setOpen(!open)}>
        <MessageCircle size={18}></MessageCircle> add comment
      </button>
    </Box>
  );
}
