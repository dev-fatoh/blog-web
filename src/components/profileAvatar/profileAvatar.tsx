"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, SquarePen } from "lucide-react";
import styles from "./profileAvatar.module.css";

const DEFAULT_AVATAR = "/noavatar.png";

export default function ProfileAvatar({
  initialUrl,
  name,
}: {
  initialUrl: string;
  name: string;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(initialUrl);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasImage = url !== DEFAULT_AVATAR;
  const openPicker = () => inputRef.current?.click();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setPending(true);
    setError(null);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/profile/avatar", { method: "POST", body });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Upload failed.");
      }
      const data = await res.json();
      setUrl(data.photoUrl);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setPending(false);
      event.target.value = "";
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.avatar}>
        <Image
          src={url}
          alt={name}
          width={120}
          height={120}
          className={styles.img}
        />
        <button
          type="button"
          className={styles.addBtn}
          onClick={openPicker}
          disabled={pending}
          aria-label={hasImage ? "Change profile image" : "Upload profile image"}
        >
          {hasImage ? (
            <SquarePen size={18} aria-hidden="true" />
          ) : (
            <Plus size={18} aria-hidden="true" />
          )}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className={styles.input}
        onChange={handleChange}
      />
      {pending && <span className={styles.status}>Uploading…</span>}
      {error && (
        <span className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}