"use client";

import { useEffect, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { Box, Button, Field, Flex, Heading, Input, Link, Stack, Text } from "@chakra-ui/react";
import { toaster } from "@/components/ui/toaster";
import { useAuth, AuthError } from "@/context/AuthContext";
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
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (created) {
      toaster.create({
        id: "account-created", // fixed id prevents a double toast in dev StrictMode
        type: "success",
        title: "Account created",
        description: "Sign in to continue.",
      });
    }
  }, [created]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.push("/");
    } catch (err) {
      toaster.create({
        type: "error",
        title: "Sign in failed",
        description: err instanceof AuthError ? err.message : "Unable to sign in. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box minH="100vh">
      <Flex as="main" align="center" justify="center" p="6" my="40">
        <Box
          w="full"
          maxW="md"
          bg="card.bg"
          borderWidth="1px"
          borderColor="border"
          boxShadow="0 4px 16px {colors.shadow}"
          rounded="xl"
          p={{ base: "6", md: "8" }}
        >
          <Heading size="xl">Sign in</Heading>
          <Text color="fg.muted" mt="2" mb="6">
            New here?{" "}
            <Link asChild color="btn" fontWeight="medium">
              <NextLink href="/signup">Create an account</NextLink>
            </Link>
          </Text>

          <form onSubmit={handleSubmit} noValidate>
            <Stack gap="5">
              <Field.Root required>
                <Field.Label>Email address</Field.Label>
                <Input
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="you@example.com"
                  bg="input.bg"
                  p="4"
                  fontSize="md"
                  borderColor="border"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field.Root>

              <Field.Root required>
                <Field.Label>Password</Field.Label>
                <Input
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  bg="input.bg"
                  borderColor="border"
                  p="4"
                  fontSize="md"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field.Root>

              <Button
                type="submit"
                bg="btn"
                color="btn.text"
                _hover={{ bg: "btn.hover" }}
                loading={submitting}
                loadingText="Signing in…"
                w="full"
              >
                Sign in
              </Button>
            </Stack>
          </form>
        </Box>
      </Flex>
    </Box>
  );
}
