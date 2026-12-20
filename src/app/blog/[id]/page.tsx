import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PostImage from "@/components/postImage/postImage";
import LikeButton from "@/components/likeButton/likeButton";
import { getSessionUserId } from "@/lib/session";
import UserInfo from "@/components/userInfo/UserInfo";
import EditPost from "@/components/editPostModel/EditPost";
import { Box, Flex, Heading, Text, Link as ChakraLink } from "@chakra-ui/react";
import { getPost } from "@/lib/api";
import { getDb } from "@/lib/data-source";
import CommentList from "@/components/commentList/CommentList";

// Memoized per request so generateMetadata and the page share one query.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.content.slice(0, 160),
  };
}
export default async function SinglePost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const {
    title,
    photoUrl,
    author,
    content,
    id: postId,
    likes,
    createdAt,
  } = post;

  const userId = await getSessionUserId();
  let initialLiked = false;
  if (userId) {
    const db = await getDb();
    initialLiked = !!(await db.getRepository("PostLike").findOne({
      where: { userId, postId },
    }));
  }

  return (
    <Flex
      minH="100vh"
      alignItems="center"
      direction={{ base: "column", smDown: "column", md: "row" }}
      mt={{ base: "10", smDown: "40", md: "20", mdToLg: "40" }}
      gap={{ base: "10", md: "20" }}
      p={{ base: "4", md: "6" }}
      maxW="container.xl"
      mx="auto"
      width="full"
    >
      <Box
        flex="1"
        width={{ base: "full", smDown: "md", smToLg: "xl", lg: "2xl" }}
        position="relative"
        borderRadius="md"
        overflow="hidden"
        transition="all 0.2s ease"
        aspectRatio="1"
        css={{ "& img:first-of-type": { transition: "all 0.2s ease" } }}
        mx={{ base: "3", smToLg: "auto" }}
        cursor="pointer"
        _hover={{ "& img:first-of-type": { transform: "scale(1.2)" } }}
      >
        <PostImage src={photoUrl} alt={title} fill />
      </Box>
      <Box
        flex={{ base: "1", lg: "1.5" }}
        width={{ base: "full", smDown: "sm", smToLg: "xl" }}
        mx={{ base: "3", smToLg: "auto" }}
      >
        <Heading
          as="h1"
          mb={{ base: "6", md: "10" }}
          fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
          overflowWrap="anywhere"
          lineHeight="1.2"
        >
          {title}
        </Heading>
        <Flex
          align="center"
          justify="space-between"
          wrap="wrap"
          gap="4"
          flexDirection={{ base: "column", md: "row" }}
          mb={{ base: "6", md: "10" }}
          alignItems={{ base: "flex-start", md: "center" }}
        >
          <UserInfo author={author} publishedAt={createdAt} />
          <LikeButton
            postId={postId}
            initialLikes={likes}
            initialLiked={initialLiked}
          />
        </Flex>
        <Text
          color="fg.muted"
          whiteSpace="pre-wrap"
          lineHeight="1.7"
          overflowWrap="anywhere"
          fontSize={{ base: "md", md: "lg", lg: "xl" }}
          mb={{ base: "6", md: "10" }}
        >
          {content}
        </Text>
        {userId === author.id && (
          <EditPost
            postId={postId}
            postTitle={title}
            postContent={content}
            postPhotoUrl={photoUrl ?? null}
          />
        )}
        <CommentList userId={userId} postId={postId} />
        <Box mt={{ base: "6", md: "8" }} width="full">
          <ChakraLink
            href={`/userPosts/${author?.id}`}
            color="brand.solid"
            fontWeight="600"
          >
            see all my posts {">>"}
          </ChakraLink>
        </Box>
      </Box>
    </Flex>
  );
}
