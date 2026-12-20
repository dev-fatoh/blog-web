"use client";

import { Box, Flex, Heading, List, ListItem, Text } from "@chakra-ui/react";
import CommentForm from "../commentForm/commentForm";
import Image from "next/image";
import { getPostComments } from "@/lib/api";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import PageSpinner from "../ui/page-spinner";
const POSTS_STALE_TIME_MS = 50_000;
export default function CommentList({
  postId,
  userId,
}: {
  postId: number;
  userId: number | null;
}) {
  const { data, isPending, isError } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => getPostComments(postId),
    // Keep the current page on screen while the next one loads.

    placeholderData: keepPreviousData,

    staleTime: POSTS_STALE_TIME_MS,
  });
  if (isPending) return <PageSpinner />;
  if (isError) return <p>Failed to load comments</p>;

  return (
    <div>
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
            Comments ({data.length ?? 0})
          </Heading>
          <CommentForm postId={postId} />
        </Flex>
        {data?.length > 0 && (
          <List.Root width="full" mt="4">
            {data?.map((comment) => (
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
                    {comment.createdAt.toString()}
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
    </div>
  );
}
