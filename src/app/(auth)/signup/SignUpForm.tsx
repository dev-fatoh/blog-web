"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, AuthError } from "@/context/AuthContext";
import styles from "../auth.module.css";

type Field = "name" | "email" | "password" | "confirmPassword";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_REGEX.test(values.email.trim()))
    errors.email = "Enter a valid email address, e.g. you@example.com.";
  if (values.password.length < 8)
    errors.password = "Use at least 8 characters for your password.";
  if (values.confirmPassword !== values.password)
    errors.confirmPassword = "Passwords do not match.";
  return errors;
}

export default function SignUpForm() {
  const router = useRouter();
  const { signup } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: Field) => (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setServerError(null);
  };

  const focusFirstError = (nextErrors: Errors) => {
    const firstField = (Object.keys(nextErrors) as Field[])[0];
    if (firstField)
      formRef.current?.querySelector<HTMLElement>(`#${firstField}`)?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      await signup(
        values.name.trim(),
        values.email.trim(),
        values.password,
      );
      // Account created and signed in on the server — go to login with a toast.
      router.push("/login?created=1");
      return;
    } catch (err) {
      // Account already exists → send the user to the login page.
      if (err instanceof AuthError && err.status === 409) {
        router.push(`/login?email=${encodeURIComponent(values.email.trim())}`);
        return;
      }
      setServerError(
        err instanceof AuthError ? err.message : "Something went wrong. Please try again.",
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
          <h2 className={styles.brandTitle}>Join the community</h2>
          <p className={styles.brandText}>
            Create an account to publish posts, share ideas, and connect with
            other creators.
          </p>
        </div>
      </aside>

      <main className={styles.panel}>
        <div className={styles.card}>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>
            Already have an account? <Link href="/login">Sign in</Link>
          </p>

          <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Ada Lovelace…"
                value={values.name}
                onChange={handleChange("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p className={styles.error} id="name-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="you@example.com…"
                value={values.email}
                onChange={handleChange("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p className={styles.error} id="email-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters…"
                value={values.password}
                onChange={handleChange("password")}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "password-error" : "password-hint"
                }
              />
              {errors.password ? (
                <p className={styles.error} id="password-error">
                  {errors.password}
                </p>
              ) : (
                <p className={styles.hint} id="password-hint">
                  Use 8 or more characters.
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="confirmPassword">Confirm password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Re-enter your password…"
                value={values.confirmPassword}
                onChange={handleChange("confirmPassword")}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword ? "confirmPassword-error" : undefined
                }
              />
              {errors.confirmPassword && (
                <p className={styles.error} id="confirmPassword-error">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <div aria-live="polite" className={styles.liveRegion}>
              {serverError && <p className={styles.error}>{serverError}</p>}
            </div>

            <button type="submit" className={styles.submit} disabled={submitting}>
              {submitting ? "Creating account…" : "Create account"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}