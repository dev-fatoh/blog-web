import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creative Thought Agency",
  description:
    "Read the blog, share your work, and join the community — Creative Thought Agency.",
};

export default function HomePage() {
  return (
    <div className={styles.container}>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>Creative Thought Agency.</h1>
        <p className={styles.desc}>
          We design and build digital products people love. Explore the blog
          for notes on frontend and Next.js, publish your own work, and join a
          community of creators.
        </p>
        <div className={styles.buttons}>
          <Link href="/about" className={styles.button}>
            Learn more
          </Link>
          <Link href="/contact" className={styles.button}>
            Contact
          </Link>
        </div>
        <div className={styles.brands}>
          <Image
            src="/brands.png"
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 768px) 80vw, 400px"
            className={styles.brandImg}
          />
        </div>
      </div>
      <div className={styles.imageContainer}>
        <Image src="/hero.gif" alt="" fill className={styles.heroImg} />
      </div>
    </div>
  );
}
