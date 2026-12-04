"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import styles from "./likeButton.module.css";

export default function LikeButton({
  postId,
  initialLikes = 0,
  initialLiked = false
}: {
  postId: number;
  initialLikes?: number;
  initialLiked?:boolean;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(initialLiked);
  const [pending, setPending] = useState(false);

  const handleLike = async () => {
    if (pending) return;
    setPending(true);
    // Optimistic update.
    setLikes((n) => n + 1);
    setLiked(true);
    try {
      const res = await fetch(`/api/posts/${postId}/like`, { method: "POST" });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setLikes(data.likes);
      setLiked(data.liked)
    } catch {
      // Revert on failure.
      setLikes((n) => Math.max(0, n - 1));
      setLiked(false);
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      type="button"
      className={styles.button}
      onClick={handleLike}
      disabled={pending}
      aria-label="Like this post"
      aria-pressed={liked}
    >
      <Heart
        size={20}
        aria-hidden="true"
        className={liked ? styles.liked : undefined}
        fill={liked ? "currentColor" : "none"}
      />
      <span className={styles.count}>{likes}</span>
    </button>
  );
}
