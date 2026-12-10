"use client";
import styles from "./postSearch.module.css";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function PostSearch({
  defaultValue = "",
}: {
  defaultValue?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = setTimeout(() => {
      const q = value.trim();
      router.replace(q ? `/blog?q=${encodeURIComponent(q)}` : "/blog");
    }, 300);
    return () => clearTimeout(timer);
  }, [value, router]);
  return (
    <div className={styles.container}>
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="search Posts ..."
        className={styles.searchInput}
        onChange={(e) => setValue(e.target.value)}
      />
      <Search className={styles.searchIcon}></Search>
    </div>
  );
}
