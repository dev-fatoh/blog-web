import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PostImage from "@/components/postImage/postImage";
import LikeButton from "@/components/likeButton/likeButton";
import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import { getSessionUserId } from "@/lib/session";
import UserInfo from "@/components/userInfo/UserInfo";
import CommentForm from "@/components/commentForm/commentForm";
import Image from "next/image";
import EditPost from "@/components/editPostModel/EditPost";
import {
  Box,
  Flex,
  Heading,
  List,
  ListItem,
  Text,
  Link as ChakraLink,
} from "@chakra-ui/react";

// Memoized per request so generateMetadata and the page share one query.
const getPost = cache(async (id: string): Promise<Post | null> => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  const db = await getDb();
  const post = (await db.getRepository("Post").findOne({
    where: { id: numericId },
    relations: { author: true },
  })) as Post | null;

  return post;
});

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
  const db = await getDb();

  const comments = await db.getRepository("Comments").find({
    where: { postId },
    relations: { user: true },
    order: { createdAt: "desc" },
  });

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
        <Box
          mt={{ base: "8", md: "10" }}
          borderTopWidth="2px"
          py="5"
          borderColor="brand.600"
          width="full"
        >
          <Flex
            justifyContent="space-between"
            flexDirection={{ base: "column", sm: "row" }}
            gap="4"
            alignItems={{ base: "flex-start", sm: "center" }}
          >
            <Heading as="h2" mb={{ base: "2", sm: "0" }}>
              Comments ({comments.length})
            </Heading>
            <CommentForm postId={postId} />
          </Flex>
          {comments.length > 0 && (
            <List.Root width="full" mt="4">
              {comments.map((comment) => (
                <ListItem
                  key={comment.id}
                  width="full"
                  py="2"
                  borderBottomWidth="1px"
                  borderColor="border"
                >
                  <Box flex="1" minW="0">
                    <Box flex="1" alignItems="center" gap="2">
                      <Box
                        width={8}
                        height={8}
                        borderRadius="full"
                        overflow="hidden"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        bg="bg.subtle"
                      >
                        <Image
                          src={comment.user.photoUrl || "/noavatar.png"}
                          alt={comment.user.name}
                          width={8}
                          height={8}
                          objectFit="cover"
                        />
                      </Box>
                      <Text
                        as="span"
                        fontSize="sm"
                        fontWeight="600"
                        minW="0"
                        overflowWrap="anywhere"
                      >
                        {comment.user.name}
                      </Text>
                    </Box>
                    <Text fontSize="xs" color="fg.muted" mt="1" display="block">
                      {new Date(comment.createdAt).toLocaleDateString("en-GB")}
                    </Text>
                  </Box>
                  <Text
                    fontSize="sm"
                    mt="2"
                    whiteSpace="pre-wrap"
                    overflowWrap="anywhere"
                  >
                    {comment.body}
                  </Text>
                </ListItem>
              ))}
            </List.Root>
          )}
          {!userId && (
            <Text fontSize="sm" color="fg.muted" mt="4">
              Log in to write a comment.
            </Text>
          )}
        </Box>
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
