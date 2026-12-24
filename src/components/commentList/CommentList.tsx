"use client";

import { Box, List, ListItem, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import PageSpinner from "../ui/page-spinner";
import { formatRelativeTime } from "@/lib/format";
import { useComments } from "@/hooks/useComments";
export default function CommentList({
  postId,
  userId,
}: {
  postId: number;
  userId: number | null;
}) {
  const { data, isPending, isError } = useComments(postId);
  if (isPending) return <PageSpinner />;
  if (isError) return <p>Failed to load comments</p>;

  return (
    <div>
      <Box mt={{ base: "8", md: "10" }} py="5">
        {data?.length > 0 && (
          <List.Root width="full" mt="4" h="10rem" overflowY="scroll">
            {data?.map((comment) => (
              <ListItem
                key={comment.id}
                width="full"
                p="4"
                borderBottomWidth="1px"
                borderColor="border"
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Stack>
                  <Box display="flex" alignItems="center" gap="5">
                    <Box
                      position="relative"
                      width="3rem"
                      height="3rem"
                      borderRadius="full"
                      overflow="hidden"
                    >
                      <Image
                        src={comment.user.photoUrl || "/noavatar.png"}
                        alt={comment.user.name}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </Box>
                    <Text
                      as="span"
                      fontSize="lg"
                      fontWeight="600"
                      textTransform="capitalize"
                      minW="0"
                      overflowWrap="anywhere"
                    >
                      {comment.user.name}
                    </Text>
                  </Box>
                  <Text fontSize="sm" color="fg.muted" mt="1" display="block">
                    {formatRelativeTime(comment.createdAt)}
                  </Text>
                </Stack>
                <Text
                  fontSize="xl"
                  color="fg.muted"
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
          <Text fontSize="xs" color="fg.muted" mt="4">
            Log in to write a comment.
          </Text>
        )}
      </Box>
    </div>
  );
}
