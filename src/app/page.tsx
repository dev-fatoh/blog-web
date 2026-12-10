import Image from "next/image";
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
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
          delectus repellat temporibus
        </p>
        <div className={styles.buttons}>
          <button className={styles.button}>Learn more</button>
          <button className={styles.button}>Contact</button>
        </div>
        <div className={styles.brands}>
          <Image
            src="/brands.png"
            alt=""
            fill
            loading="eager"
            sizes="adipisicing"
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
