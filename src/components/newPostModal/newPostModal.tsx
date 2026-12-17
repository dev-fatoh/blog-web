"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import {
  Box,
  Button,
  Dialog,
  Field,
  Heading,
  Input,
  Text,
  Textarea,
} from "@chakra-ui/react";

export default function NewPostModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const titleRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setTitle("");
    setContent("");
    setPhotoUrl("");
    setError(null);
  };

  const close = () => {
    setOpen(false);
    reset();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (title.trim().length < 2) {
      setError("Please enter a title.");
      titleRef.current?.focus();
      return;
    }
    if (!content.trim()) {
      setError("Please enter some content.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, photoUrl }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Unable to create post.");
      }
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create post.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        display="inline-flex"
        alignItems="center"
        gap="0.6rem"
        px="1.6rem"
        py="1rem"
        fontSize="1.4rem"
        fontWeight="700"
        color="white"
        bg="btn"
        border="none"
        borderRadius="0.8rem"
        cursor="pointer"
        _hover={{ bg: "btn.hover" }}
        _focusVisible={{ outline: "2px solid var(--btn)", outlineOffset: "2px" }}
        touchAction="manipulation"
        transition="background-color 0.2s ease"
      >
        <Plus size={18} aria-hidden="true" />
        New Post
      </Button>

      <Dialog.Root open={open} onOpenChange={(details) => setOpen(details.open)}>
        <Dialog.Backdrop
          position="fixed"
          inset="0"
          zIndex="2000"
          display="flex"
          alignItems="center"
          justifyContent="center"
          p="2rem"
          bg="rgba(0, 0, 0, 0.55)"
          overscrollBehavior="contain"
        />
        <Dialog.Content
          zIndex="2001"
          position="fixed"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          maxW="48rem"
          maxH="90dvh"
          overflowY="auto"
          p="2.4rem"
          bg="card.bg"
          border="1px"
          borderColor="border"
          shadow="2xl"
          rounded="xl"
          borderRadius="xl"
        >
          <Box
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
            gap="1rem"
            mb="1.6rem"
          >
            <Heading id="new-post-title" fontSize="2.2rem" textWrap="balance">
              Create a post
            </Heading>
            <Dialog.CloseTrigger
              aria-label="Close dialog"
              display="flex"
              alignItems="center"
              justifyContent="center"
              w="36px"
              h="36px"
              color="fg"
              bg="transparent"
              border="1px"
              borderColor="border"
              borderRadius="50%"
              cursor="pointer"
              _hover={{ borderColor: "btn" }}
              _focusVisible={{ outline: "2px solid var(--btn)", outlineOffset: "2px" }}
            >
              <X size={20} aria-hidden="true" />
            </Dialog.CloseTrigger>
          </Box>

          <form onSubmit={handleSubmit} noValidate>
            <Field.Root required>
              <Field.Label
                fontSize="1.3rem"
                fontWeight="600"
              >
                Title
              </Field.Label>
              <Input
                ref={titleRef}
                id="post-title"
                name="title"
                type="text"
                placeholder="A short, descriptive title…"
                w="full"
                px="1.2rem"
                py="1rem"
                fontSize="1.4rem"
                color="fg"
                bg="input.bg"
                border="1px"
                borderColor="border"
                borderRadius="0.6rem"
                resize="vertical"
                touchAction="manipulation"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-invalid={Boolean(error)}
                _focusVisible={{ outline: "2px solid var(--btn)", outlineOffset: "2px" }}
              />
            </Field.Root>

            <Field.Root required mt="4">
              <Field.Label
                fontSize="1.3rem"
                fontWeight="600"
              >
                Content
              </Field.Label>
              <Textarea
                id="post-content"
                name="content"
                rows={5}
                placeholder="Write your post…"
                w="full"
                px="1.2rem"
                py="1rem"
                fontSize="1.4rem"
                color="fg"
                bg="input.bg"
                border="1px"
                borderColor="border"
                borderRadius="0.6rem"
                resize="vertical"
                touchAction="manipulation"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                aria-invalid={Boolean(error)}
                _focusVisible={{ outline: "2px solid var(--btn)", outlineOffset: "2px" }}
              />
            </Field.Root>

            <Field.Root mt="4">
              <Field.Label
                fontSize="1.3rem"
                fontWeight="600"
              >
                Image URL (optional)
              </Field.Label>
              <Input
                id="post-photo"
                name="photoUrl"
                type="url"
                placeholder="https://…"
                w="full"
                px="1.2rem"
                py="1rem"
                fontSize="1.4rem"
                color="fg"
                bg="input.bg"
                border="1px"
                borderColor="border"
                borderRadius="0.6rem"
                touchAction="manipulation"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                _focusVisible={{ outline: "2px solid var(--btn)", outlineOffset: "2px" }}
              />
            </Field.Root>

            {error && (
              <Box mt="2">
                <Text fontSize="1.2rem" color="#ff8080">
                  {error}
                </Text>
              </Box>
            )}

            <Box
              mt="0.6rem"
              justifyContent="flex-end"
              flexDirection={{ base: "column-reverse", sm: "row" }}
              gap={{ base: "1rem", sm: "1rem" }}
            >
              <Button
                type="button"
                onClick={close}
                disabled={submitting}
                w={{ base: "full", sm: "auto" }}
                px="1.6rem"
                py="0.9rem"
                fontSize="1.4rem"
                fontWeight="700"
                color="fg"
                bg="transparent"
                border="1px"
                borderColor="border"
                borderRadius="0.6rem"
                cursor="pointer"
                touchAction="manipulation"
                _hover={{ borderColor: "btn" }}
                _focusVisible={{ outline: "2px solid var(--btn)", outlineOffset: "2px" }}
                _disabled={{ opacity: 0.7, cursor: "progress" }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                loading={submitting}
                loadingText="Publishing…"
                w={{ base: "full", sm: "auto" }}
                px="1.6rem"
                py="0.9rem"
                fontSize="1.4rem"
                fontWeight="700"
                color="white"
                bg="btn"
                border="none"
                borderRadius="0.6rem"
                cursor="pointer"
                touchAction="manipulation"
                _hover={{ bg: "btn.hover" }}
                _focusVisible={{ outline: "2px solid var(--btn)", outlineOffset: "2px" }}
                _disabled={{ opacity: 0.7, cursor: "progress" }}
              >
                {submitting ? "Publishing…" : "Publish"}
              </Button>
            </Box>
          </form>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
