import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <div>
          <h1>404 - Page Not Found</h1>
          <p className={styles.message}>Sorry, we could not find the requested page.</p>
        </div>
        <Link className={styles.homeLink} href="/">
          Return Home
        </Link>
      </div>
      <div className={styles.imageWrap}>
        <Image className={styles.image} src="/not-found.jpg" alt="not found image" width={500} height={300} />
      </div>
    </div>
  );
}
