"use client";
import { type FormEvent, ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./commentForm.module.css";
import { MessageCircle } from "lucide-react";
export default function CommentForm({
  postId,
  children,
}: {
  postId: number;
  children: ReactNode;
}) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = body.trim();
    if (!text || sending) return;
    setSending(true);
    setError("");

    const res = await fetch(`/api/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: text }),
    });
    setSending(false);
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Could not save it.");
      return;
    }

    setBody("");
    router.refresh();
  }

  return (
    <div className={styles.formContainer}>
      {open && (
        <div className={styles.formModel} role="dialog">
          {children}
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
            <button type="submit" className={styles.submit} disabled={sending}>
              <MessageCircle size={18}></MessageCircle>
            </button>
          </form>
          <button className={styles.closeBtn} onClick={() => setOpen(false)}>
            x
          </button>
        </div>
      )}
      <button onClick={() => setOpen(!open)}>
        <MessageCircle size={18}></MessageCircle>
      </button>
    </div>
  );
}
