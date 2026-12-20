"use client";

import { useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { Box, Button, Field, Flex, Heading, Input, Link, Stack, Text } from "@chakra-ui/react";
import { useAuth, AuthError } from "@/context/AuthContext";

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
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: Field) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setServerError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await signup(values.name.trim(), values.email.trim(), values.password);
      // Account created and signed in on the server — go to login with a toast.
      router.push("/login?created=1");
      return;
    } catch (err) {
      // Account already exists → send the user to the login page.
      if (err instanceof AuthError && err.status === 409) {
        router.push(`/login?email=${encodeURIComponent(values.email.trim())}`);
        return;
      }
      setServerError(err instanceof AuthError ? err.message : "Something went wrong. Please try again.");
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
          rounded="xl"
          p={{ base: "6", md: "8" }}
        >
          <Heading size="xl">Create your account</Heading>
          <Text color="fg.muted" mt="2" mb="6">
            Already have an account?{" "}
            <Link asChild color="btn" fontWeight="medium">
              <NextLink href="/login">Sign in</NextLink>
            </Link>
          </Text>

          <form onSubmit={handleSubmit} noValidate>
            <Stack gap="5">
              <Field.Root required>
                <Field.Label>Full name</Field.Label>
                <Input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ada Lovelace…"
                  bg="input.bg"
                  borderColor="border"
                  p="4"
                  fontSize="md"
                  value={values.name}
                  onChange={handleChange("name")}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <Text color="red.500" fontSize="sm" mt="1">
                    {errors.name}
                  </Text>
                )}
              </Field.Root>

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
                  borderColor="border"
                  fontSize="md"
                  p="4"
                  value={values.email}
                  onChange={handleChange("email")}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <Text color="red.500" fontSize="sm" mt="1">
                    {errors.email}
                  </Text>
                )}
              </Field.Root>

              <Field.Root required>
                <Field.Label>Password</Field.Label>
                <Input
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters…"
                  bg="input.bg"
                  borderColor="border"
                  fontSize="md"
                  p="4"
                  value={values.password}
                  onChange={handleChange("password")}
                  aria-invalid={Boolean(errors.password)}
                />
                {errors.password ? (
                  <Text color="red.500" fontSize="sm" mt="1">
                    {errors.password}
                  </Text>
                ) : (
                  <Text color="fg.muted" fontSize="sm" mt="1">
                    Use 8 or more characters.
                  </Text>
                )}
              </Field.Root>

              <Field.Root required>
                <Field.Label>Confirm password</Field.Label>
                <Input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter your password…"
                  bg="input.bg"
                  fontSize="md"
                  p="4"
                  borderColor="border"
                  value={values.confirmPassword}
                  onChange={handleChange("confirmPassword")}
                  aria-invalid={Boolean(errors.confirmPassword)}
                />
                {errors.confirmPassword && (
                  <Text color="red.500" fontSize="sm" mt="1">
                    {errors.confirmPassword}
                  </Text>
                )}
              </Field.Root>

              {serverError && (
                <Text color="red.500" fontSize="sm" mt="2">
                  {serverError}
                </Text>
              )}

              <Button
                type="submit"
                bg="btn"
                color="btn.text"
                _hover={{ bg: "btn.hover" }}
                loading={submitting}
                loadingText="Creating account…"
                w="full"
              >
                Create account
              </Button>
            </Stack>
          </form>
        </Box>
      </Flex>
    </Box>
  );
}
