import Image from "next/image";
import styles from "./about.module.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Creative Thought Agency",
  description:
    "We create digital ideas that are bigger, bolder, braver and better.",
};

export default function About() {
  return (
    <div className={styles.container}>
      <div className={styles.textContainer}>
        <h2 className={styles.subtitle}>About Agency</h2>
        <h1 className={styles.title}>We create digital ideas that are bigger, bolder,braver and better</h1>
        <p className={styles.desc}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse fugiat eaque neque minima inventore
          repellendus rerum voluptatum fugit architecto. Eum.
        </p>
        <div className={styles.boxes}>
          <div className={styles.box}>
            <h1>10K+</h1>
            <p>Year of experience</p>
          </div>

          <div className={styles.box}>
            <h1>10K+</h1>
            <p>Year of experience</p>
          </div>

          <div className={styles.box}>
            <h1>10K+</h1>
            <p>Year of experience</p>
          </div>
        </div>
      </div>

      <div className={styles.imageContainer}>
        <Image src="/about.png" alt="about Image" fill className={styles.img} />
      </div>
    </div>
  );
}
