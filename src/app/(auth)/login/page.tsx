import type { Metadata } from "next";

import LoginForm from "./SignInForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your account.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; created?: boolean }>;
}) {
  const { email, created } = await searchParams;

  return <LoginForm initialEmail={email} created={created} />;
}
