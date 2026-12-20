"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Edit, X } from "lucide-react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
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
type PostProps = {
  postId: number;
  postTitle: string;
  postContent: string;
  postPhotoUrl?: string | null;
};
export default function EditPost({
  postId,
  postTitle,
  postContent,
  postPhotoUrl,
}: PostProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(postTitle);
  const [content, setContent] = useState(postContent);
  const [photoUrl, setPhotoUrl] = useState(postPhotoUrl);
  const [error, setError] = useState<string | null>(null);

  const titleRef = useRef<HTMLInputElement>(null);

  const queryClient = useQueryClient();

  const resetToProps = () => {
    setTitle(postTitle);
    setContent(postContent);
    setPhotoUrl(postPhotoUrl);
    setError(null);
  };

  const close = () => {
    setOpen(false);
    resetToProps();
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) resetToProps();
    setOpen(isOpen);
  };

  const mutation = useMutation({
    mutationFn: async (body: {
      title: string;
      content: string;
      photoUrl: string | null;
    }) => {
      const res = await fetch(`/api/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Unable to Edit post.");
      }
      return res.json();
    },
    onSuccess: () => {
      close();
      router.refresh();
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (err: Error) => {
      setError(err.message ?? "Unable to Edit post.");
    },
  });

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

    mutation.mutate({
      title: title.trim(),
      content,
      photoUrl: photoUrl?.trim() || null,
    });
  };

  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        display="inline-flex"
        width="10rem"
        alignItems="center"
        gap="0.6rem"
        p="7"
        fontSize="xl"
        fontWeight="300"
        color="white"
        bg="btn"
        border="none"
        cursor="pointer"
        _hover={{ bg: "btn.hover" }}
        _focusVisible={{
          outline: "2px solid var(--btn)",
          outlineOffset: "2px",
        }}
        touchAction="manipulation"
        transition="background-color 0.2s ease"
      >
        <Edit size={18} aria-hidden="true" />
        Edit Post
      </Button>

      <Dialog.Root
        open={open}
        onOpenChange={(details) => handleOpenChange(details.open)}
      >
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
              Edit a post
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
              _focusVisible={{
                outline: "2px solid var(--btn)",
                outlineOffset: "2px",
              }}
            >
              <X size={20} aria-hidden="true" />
            </Dialog.CloseTrigger>
          </Box>

          <form onSubmit={handleSubmit} noValidate>
            <Field.Root required>
              <Field.Label fontSize="1.3rem" fontWeight="600">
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
                _focusVisible={{
                  outline: "2px solid var(--btn)",
                  outlineOffset: "2px",
                }}
              />
            </Field.Root>

            <Field.Root required mt="4">
              <Field.Label fontSize="1.3rem" fontWeight="600">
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
                _focusVisible={{
                  outline: "2px solid var(--btn)",
                  outlineOffset: "2px",
                }}
              />
            </Field.Root>

            <Field.Root mt="4">
              <Field.Label fontSize="1.3rem" fontWeight="600">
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
                value={photoUrl || ""}
                onChange={(e) => setPhotoUrl(e.target.value)}
                _focusVisible={{
                  outline: "2px solid var(--btn)",
                  outlineOffset: "2px",
                }}
              />
            </Field.Root>

            {mutation.isError && (
              <Box mt="2">
                <Text fontSize="1.2rem" color="#ff8080">
                  {mutation.error.message}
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
                disabled={mutation.isPending}
                w={{ base: "full", sm: "auto" }}
                py="6"
                px="10"
                me="4"
                fontSize="1.4rem"
                fontWeight="300"
                color="brand.50"
                border="1px"
                borderColor="border"
                borderRadius="sm"
                cursor="pointer"
                touchAction="manipulation"
                _hover={{ borderColor: "btn" }}
                _focusVisible={{
                  outline: "2px solid var(--btn)",
                  outlineOffset: "2px",
                }}
                _disabled={{ opacity: 0.7, cursor: "progress" }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={mutation.isPending}
                loading={mutation.isPending}
                loadingText="Publishing…"
                w={{ base: "full", sm: "auto" }}
                py="6"
                px="10"
                fontSize="1.4rem"
                fontWeight="300"
                color="brand.50"
                bg="brand.700"
                border="none"
                borderRadius="sm"
                cursor="pointer"
                touchAction="manipulation"
                _hover={{ bg: "btn.hover" }}
                _focusVisible={{
                  outline: "2px solid var(--btn)",
                  outlineOffset: "2px",
                }}
                _disabled={{ opacity: 0.7, cursor: "progress" }}
              >
                {mutation.isPending ? "Editing…" : "Edit"}
              </Button>
            </Box>
          </form>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
