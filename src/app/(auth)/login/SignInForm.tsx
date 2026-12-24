"use client";

import { useEffect, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Field,
  Flex,
  Heading,
  Input,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";
import { toaster } from "@/components/ui/toaster";
import { useLogin } from "@/hooks/useAuth";
import { ApiError } from "@/lib/api/http";
import { useAuth } from "@/context/AuthContext";
import { signInWithGitHub } from "./githubAction";
export default function LoginForm({
  initialEmail = "",
  created = false,
}: {
  initialEmail?: string;
  created?: boolean;
}) {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const loginMutation = useLogin();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    loginMutation.mutate(
      { email: email.trim(), password },
      {
        onSuccess: async () => {
          await refreshUser();
          router.push("/");
        },
        onError: (err) => {
          toaster.create({
            type: "error",
            title: "Sign in failed",
            description:
              err instanceof ApiError
                ? err.message
                : "Unable to sign in. Please try again.",
          });
        },
      },
    );
  };

  const handleGitHub = async () => {
    await signInWithGitHub();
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
                loading={loginMutation.isPending}
                loadingText="Signing in…"
                w="full"
              >
                Sign in
              </Button>
            </Stack>
          </form>

          <Button
            type="button"
            onClick={handleGitHub}
            variant="outline"
            borderColor="border"
            mt="4"
            w="full"
          >
            Sign in with github
          </Button>
        </Box>
      </Flex>
    </Box>
  );
}
