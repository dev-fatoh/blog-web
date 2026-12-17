import { redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import { formatDate } from "@/lib/format";
import { User } from "@/entities/User";
import ProfileAvatar from "@/components/profileAvatar/profileAvatar";
import NewPostModal from "@/components/newPostModal/newPostModal";
import {
  Box,
  Flex,
  Heading,
  Stack,
  Text,
  Link as ChakraLink,
} from "@chakra-ui/react";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your account profile and recent posts.",
};

export default async function ProfilePage() {
  const userId = await getSessionUserId();
  if (!userId) redirect("/login");

  const db = await getDb();
  const user = (await db.getRepository("User").findOne({
    where: { id: userId },
    relations: { posts: true },
  })) as User | null;
  if (!user) redirect("/login");

  const posts = user.posts ?? [];

  return (
    <Box
      display="flex"
      flexDirection="column"
      gap={{ base: "4rem", smDown: "2.4rem" }}
      padding={{ base: "4rem 0", smDown: "2.4rem 0" }}
    >
      <Flex
        flexWrap="wrap"
        justifyContent="space-around"
        gap={{ base: "3rem", mdDown: "3rem" }}
        padding={{ base: "3rem", mdDown: "1.6rem" }}
        bg="card.bg"
        mt="20"
        border="1px"
        borderColor="border"
        shadow="2xl"
        flexDirection={{ base: "row", mdDown: "column" }}
        alignItems={{ base: "center", mdDown: "center" }}
      >
        <ProfileAvatar
          initialUrl={user.photoUrl ?? "/noavatar.png"}
          name={user.name}
        />
        <Stack
          flexDirection="column"
          gap="0.6rem"
          minW="0"
          alignItems={{ base: "flex-start", mdDown: "center" }}
          textAlign={{ base: "left", mdDown: "center" }}
        >
          <Heading
            fontSize={{ base: "clamp(2.2rem, 6vw, 3rem)" }}
            textTransform="capitalize"
            textWrap="balance"
          >
            {user.name}
          </Heading>
          <Text color="fg.muted" overflowWrap="anywhere">
            {user.email}
          </Text>
          <Text fontSize="1.4rem" color="fg.muted">
            Member since {formatDate(user.createdAt, { dateStyle: "long" })}
          </Text>
          <Text fontSize="1.4rem" color="fg.muted">
            {posts.length} posts
          </Text>
          <ChakraLink
            asChild
            alignSelf="flex-start"
            marginTop="0.6rem"
            color="brand.solid"
            fontWeight="600"
            _hover={{ textDecoration: "underline" }}
            _focusVisible={{
              outline: "2px solid var(--btn)",
              outlineOffset: "2px",
            }}
          >
            <Link href={`/userPosts/${user.id}`}>View all posts</Link>
          </ChakraLink>
          <Box marginTop="0.8rem">
            <NewPostModal />
          </Box>
        </Stack>
        <Box
          maxW="400px"
          fontSize="1.6rem"
          lineHeight="1.7"
          textAlign={{ base: "left", mdDown: "center" }}
          display={{ base: "block", mdDown: "none" }}
          ml="auto"
        >
          <Heading fontSize="inherit" mb="1rem">
            Web Design , Art Direction, UI/UX
          </Heading>
          <Text>
            Designer and front-end developer focused on clean, accessible
            interfaces. I write about React, Next.js, and visual design, and I
            am always glad to collaborate on new ideas.
          </Text>
        </Box>
      </Flex>
    </Box>
  );
}
