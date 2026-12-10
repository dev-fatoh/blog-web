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
          Creative Thought Agency is a small studio of designers and engineers.
          For over a decade we have helped startups and brands launch websites,
          apps, and identities — from first sketch to shipped product — always
          with craft, clarity, and care.
        </p>
        <div className={styles.boxes}>
          <div className={styles.box}>
            <h1>250+</h1>
            <p>Projects delivered</p>
          </div>

          <div className={styles.box}>
            <h1>120+</h1>
            <p>Happy clients</p>
          </div>

          <div className={styles.box}>
            <h1>10+</h1>
            <p>Years of experience</p>
          </div>
        </div>
      </div>

      <div className={styles.imageContainer}>
        <Image src="/about.png" alt="about Image" fill className={styles.img} />
      </div>
    </div>
  );
}
