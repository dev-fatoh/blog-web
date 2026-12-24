import Link from "next/link";
import PostImage from "../postImage/postImage";
import UserInfo from "../userInfo/UserInfo";
import type { PostDTO } from "@/types/type";
import { Box, Button, Card, Heading } from "@chakra-ui/react";

export default function PostCard({ post }: { post: PostDTO }) {
  return (
    <Card.Root
      variant="outline"
      cursor="pointer"
      overflow="hidden"
      transition="all 0.2s ease"
      css={{
        "& > div:first-of-type img": { transition: "all 0.2s ease" },
      }}
      _hover={{
        "& > div:first-of-type img": {
          transform: "scale(1.08)",
        },
      }}
    >
      <Box
        position="relative"
        overflow="hidden"
        height={{ base: "180px", md: "220px" }}
      >
        <PostImage src={post.photoUrl} alt={post.title} fill />
      </Box>
      <Card.Body p="5">
        <Heading
          as="h2"
          lineHeight={1.3}
          my="4"
          fontSize="2xl"
          textWrap="balance"
        >
          {post.title}
        </Heading>
        <UserInfo author={post.author} publishedAt={post.createdAt} />
      </Card.Body>
      <Card.Footer px="5" py="4" borderTopWidth="1px" borderTopColor="border">
        <Button
          asChild
          size="sm"
          variant="outline"
          bg="transparent"
          color="fg.muted"
          borderWidth="2px"
          borderColor="border"
          alignSelf="flex-start"
          maxW="fit-content"
          px="6"
          fontSize="sm"
          _hover={{ bg: "fg.muted", color: "bg" }}
        >
          <Link href={`/blog/${post.id}`}>READ MORE</Link>
        </Button>
      </Card.Footer>
    </Card.Root>
  );
}
