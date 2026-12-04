import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <h1>404 - Page Not Found</h1>
          <p style={{ margin: "2rem" }}>Sorry, we could not find the requested page.</p>
        </div>
        <div>
          <Link style={{ textDecoration: "underline", fontSize: "1.3rem" }} href="/">
            Return Home
          </Link>
        </div>
      </div>
      <div style={{ position: "relative", marginBottom: "2rem" }}>
        <Image src="/not-found.jpg" alt="not found image" width={500} height={300} />
      </div>
    </div>
  );
}
