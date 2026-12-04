"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, AuthError } from "@/context/AuthContext";
import styles from "../auth.module.css";

export default function LoginForm({
  initialEmail = "",
  created = false,
}: {
  initialEmail?: string;
  created?: boolean;
}) {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.push("/");
      return;
    } catch (err) {
      setError(
        err instanceof AuthError ? err.message : "Unable to sign in. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.brand}>
        <div className={styles.brandInner}>
          <span className={styles.brandLogo}>◆</span>
          <h2 className={styles.brandTitle}>Welcome back</h2>
          <p className={styles.brandText}>
            Sign in to continue creating, publishing, and connecting with the
            community.
          </p>
        </div>
      </aside>

      <main className={styles.panel}>
        <div className={styles.card}>
          <h1 className={styles.title}>Sign in</h1>
          <p className={styles.subtitle}>
            New here? <Link href="/signup">Create an account</Link>
          </p>

          {created && (
            <p className={styles.hint} role="status" style={{ marginBottom: "1.6rem" }}>
              Account created successfully. Sign in to continue.
            </p>
          )}

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="you@example.com…"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password…"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div aria-live="polite" className={styles.liveRegion}>
              {error && <p className={styles.error}>{error}</p>}
            </div>

            <button type="submit" className={styles.submit} disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}