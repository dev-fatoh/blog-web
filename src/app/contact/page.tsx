import Image from "next/image";
import styles from "./contact.module.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Creative Thought Agency",
  description: "Get in touch with Creative Thought Agency.",
};

export default function Contact() {
  return (
    <div className={styles.container}>
      <div className={styles.imgContainer}>
        <Image src="/contact.png" alt="" fill className={styles.img} />
      </div>

      <div className={styles.formContainer}>
        <div className={styles.form}>
          <input type="text" placeholder="Name and SurName" />
          <input type="email" placeholder="Email Address" />
          <input type="phone" placeholder="phone number {optional}" />
          <textarea cols={20} rows={5} placeholder="Message"></textarea>
          <button>send</button>
        </div>
      </div>
    </div>
  );
}
