import Link from "next/link";
import { CodeXml, Mail, ArrowUpRight } from "lucide-react";
import styles from "./footer.module.css";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const accountLinks = [
  { label: "Sign in", href: "/login" },
  { label: "Sign up", href: "/signup" },
  { label: "Profile", href: "/profile" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            Creative Thought Agency
          </Link>
          <p className={styles.tagline}>
            We create digital ideas that are bigger, bolder, braver — and
            better. Read the blog, share your work, and join the community.
          </p>
          <div className={styles.socials}>
            <a
              href="https://github.com/dev-fatoh/blog-web"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Creative Thought Agency on GitHub"
              className={styles.iconLink}
            >
              <CodeXml size={18} aria-hidden="true" />
            </a>
            <a
              href="mailto:hello@creativethought.agency"
              aria-label="Email Creative Thought Agency"
              className={styles.iconLink}
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className={styles.column} aria-label="Explore">
          <h3 className={styles.heading}>Explore</h3>
          <ul className={styles.list}>
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                  <ArrowUpRight size={12} aria-hidden="true" className={styles.arrow} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.column} aria-label="Account">
          <h3 className={styles.heading}>Account</h3>
          <ul className={styles.list}>
            {accountLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                  <ArrowUpRight size={12} aria-hidden="true" className={styles.arrow} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <h3 className={styles.heading}>Get in touch</h3>
          <ul className={styles.list}>
            <li>
              <a href="mailto:hello@creativethought.agency" className={styles.link}>
                hello@creativethought.agency
              </a>
            </li>
            <li>
              <a
                href="https://github.com/dev-fatoh/blog-web"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Open source on GitHub
              </a>
            </li>
            <li>
              <Link href="/contact" className={styles.link}>
                Send us a message
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {year} Creative Thought Agency. All rights reserved.</p>
        <p className={styles.credit}>
          Built with Next.js, React, TypeScript &amp; PostgreSQL.
        </p>
      </div>
    </footer>
  );
}