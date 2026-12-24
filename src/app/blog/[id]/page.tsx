"use client";

import { useParams } from "next/navigation";
import PostImage from "@/components/postImage/postImage";
import LikeButton from "@/components/likeButton/likeButton";
import UserInfo from "@/components/userInfo/UserInfo";
import EditPost from "@/components/editPostModel/EditPost";
import { Box, Flex, Heading, Text, Link as ChakraLink } from "@chakra-ui/react";
import CommentList from "@/components/commentList/CommentList";
import { usePost } from "@/hooks/usePosts";
import { useMe } from "@/hooks/useAuth";
import PageSpinner from "@/components/ui/page-spinner";
import DeletePostBtn from "@/components/deletePostButton/DeletePostBtn";

export default function SinglePost() {
  const params = useParams();
  const id = Number(params.id);

  const {
    data: post,
    isPending: postPending,
    isError: postError,
  } = usePost(id);
  const { data: user } = useMe();

  if (postPending) return <PageSpinner />;
  if (postError || !post) return <p>Post Not Found</p>;

  const {
    title,
    photoUrl,
    author,
    content,
    id: postId,
    likes,
    createdAt,
  } = post;

  const userId = user?.id ?? null;

  return (
    <Flex
      minH="100vh"
      alignItems="center"
      direction={{
        base: "column",
        smDown: "column",
        md: "column",
        lgTo2xl: "row",
      }}
      mt={{ base: "10", smDown: "40", md: "20", mdToLg: "40" }}
      gap={{ base: "10", md: "20" }}
      p={{ base: "3", md: "6" }}
      maxW="container.2xl"
      mx="auto"
      width="full"
    >
      <Box
        flex="1"
        width={{ base: "full", smDown: "full", smToMd: "xl", mdToLg: "2xl" }}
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
        width={{ base: "full", smDown: "full", smToMd: "2xl" }}
        mx={{ base: "3", smToLg: "auto" }}
      >
        <Heading
          as="h1"
          mb={{ base: "6", md: "10" }}
          fontSize="3xl"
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
            initialLiked={false}
          />
        </Flex>
        <Text
          color="fg.muted"
          whiteSpace="pre-wrap"
          lineHeight="1.7"
          overflowWrap="anywhere"
          fontSize={{ base: "2xl", mdToLg: "3xl", lg: "lg" }}
          mb={{ base: "6", md: "10" }}
        >
          {content}
        </Text>
        <Flex align="center" gap="4">
          {userId === author.id && (
            <EditPost
              postId={postId}
              postTitle={title}
              postContent={content}
              postPhotoUrl={photoUrl ?? null}
            />
          )}
          {userId === author.id && <DeletePostBtn postId={postId} />}
        </Flex>
        <CommentList postId={postId} userId={userId} />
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
