import Link from "next/link";
import PostImage from "../postImage/postImage";
import { excerpt } from "@/lib/format";
import UserInfo from "../userInfo/UserInfo";
import { MessageCircle } from "lucide-react";
import type { PostDTO } from "@/types/type";
import { Box, Button, Container, Flex, Heading, Text } from "@chakra-ui/react";

export default function PostCard({ post }: { post: PostDTO }) {
  return (
    <Box
      spaceY="4"
      transition="all 0.2s ease"
      cursor="pointer"
      css={{
        "& div:first-of-type img": { transition: "all 0.4s ease" },
      }}
      _hover={{ transform: "translateY(-2px)", "& div:first-of-type img": { transform: "scale(1.2)" } }}
    >
      <Flex alignItems="center">
        <Container width="full" sm={{ height: "200px" }} height="250px" position="relative" overflow="hidden">
          <PostImage src={post.photoUrl} alt={post.title} fill />
        </Container>
      </Flex>
      <Box>
        <Heading as="h1" lineHeight={1.3} my="5" fontSize="4xl" textWrap="balance">
          {post.title}
        </Heading>
        <Flex>
          <Text my="5" fontWeight="light" fontSize="2xl" lineHeight="inherit" color="fg.muted">
            {excerpt(post.content)}
          </Text>
          <Flex as="span" gap="3" alignSelf="flex-end" fontSize="2xl" me="8">
            {post.commentCount}
            <MessageCircle size={15}></MessageCircle>
          </Flex>
        </Flex>

        <UserInfo author={post.author} publishedAt={post.createdAt} />
        <Button
          asChild
          size={["xs", "sm", "md", "lg"]}
          variant="outline"
          bg="transparent"
          color="fg.muted"
          borderWidth="2px"
          borderColor="border"
          display="flex"
          maxW="fit-content"
          p="6"
          my="8"
          fontSize={["sm", "md", "lg"]}
          _hover={{ bg: "fg.muted", color: "bg" }}
        >
          <Link href={`/blog/${post.id}`}>READ MORE</Link>
        </Button>
      </Box>
    </Box>
  );
}
