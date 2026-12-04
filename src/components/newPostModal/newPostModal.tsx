"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import styles from "./newPostModal.module.css";

export default function NewPostModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  // Close on Escape + lock scroll while open; restore focus on close.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    titleRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const reset = () => {
    setTitle("");
    setContent("");
    setPhotoUrl("");
    setError(null);
  };

  const close = () => {
    setOpen(false);
    reset();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (title.trim().length < 2) {
      setError("Please enter a title.");
      titleRef.current?.focus();
      return;
    }
    if (!content.trim()) {
      setError("Please enter some content.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, photoUrl }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Unable to create post.");
      }
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create post.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
      >
        <Plus size={18} aria-hidden="true" />
        New Post
      </button>

      {open && (
        <div className={styles.overlay} onMouseDown={close}>
          <div
            ref={dialogRef}
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-post-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className={styles.header}>
              <h2 id="new-post-title" className={styles.heading}>
                Create a post
              </h2>
              <button
                type="button"
                className={styles.close}
                onClick={close}
                aria-label="Close dialog"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.field}>
                <label htmlFor="post-title">Title</label>
                <input
                  ref={titleRef}
                  id="post-title"
                  name="title"
                  type="text"
                  placeholder="A short, descriptive title…"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="post-content">Content</label>
                <textarea
                  id="post-content"
                  name="content"
                  rows={5}
                  placeholder="Write your post…"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="post-photo">Image URL (optional)</label>
                <input
                  id="post-photo"
                  name="photoUrl"
                  type="url"
                  inputMode="url"
                  placeholder="https://…"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </div>

              <div aria-live="polite" className={styles.liveRegion}>
                {error && <p className={styles.error}>{error}</p>}
              </div>

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.cancel}
                  onClick={close}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.submit} disabled={submitting}>
                  {submitting ? "Publishing…" : "Publish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}