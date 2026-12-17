"use client";
import styles from "./blog.module.css";
import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPosts } from "@/lib/api";
import PostCard from "@/components/postCard/postCard";
import { PostDTO } from "@/types/type";
import PageSpinner from "@/components/ui/page-spinner";
import {
  Box,
  Container,
  Flex,
  Heading,
  HStack,
  Pagination,
  SimpleGrid,
  Spinner,
} from "@chakra-ui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// A page stays fresh for 30s: going back to a page you just viewed is served
// from the cache instead of firing another request.
const POSTS_STALE_TIME_MS = 30_000;

export default function PostsClient() {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, isFetching } = useQuery({
    queryKey: ["posts", page],
    queryFn: ({ signal }) => getPosts(page, signal),
    // Keep the current page on screen while the next one loads.
    placeholderData: keepPreviousData,
    staleTime: POSTS_STALE_TIME_MS,
  });

  if (isPending) return <PageSpinner />;
  if (isError) return <p>Failed to load posts</p>;

  const { totalPosts, totalPages, pageSize } = data.meta;
  const isUpdating = isFetching && !isPending;

  return (
    <Box minH="100vh" maxW="full">
      <Flex
        className={styles.header}
        mt="40"
        flexWrap="wrap"
        alignItems="center"
        justifyContent="space-between"
        gap="5"
      >
        <Heading as="h1" className={styles.title}>
          Recent posts {totalPosts} {totalPosts === 1 ? "post" : "posts"}
        </Heading>
        <Pagination.Root
          count={totalPosts}
          pageSize={pageSize}
          page={page}
          onPageChange={(details) => setPage(details.page)}
        >
          <HStack gap="2" flexWrap="wrap" justifyContent="center">
            <Pagination.PrevTrigger
              aria-label="Previous page"
              h="30px"
              paddingInline="16px"
              borderRadius="full"
              borderWidth="1px"
              borderColor="border"
              bg="bg.panel"
              color="fg"
              fontSize="14px"
              fontWeight="600"
              _hover={{ bg: "bg.subtle", borderColor: "brand.solid" }}
              _disabled={{ opacity: 0.4, pointerEvents: "none" }}
            >
              <HStack gap="1">
                <ChevronLeft size={10} aria-hidden="true" />
                Prev
              </HStack>
            </Pagination.PrevTrigger>
            <Pagination.Items
              render={(p) => {
                const isActive = p.value === page;
                return (
                  <Pagination.Item
                    {...p}
                    h="30px"
                    minW="30px"
                    paddingInline="12px"
                    borderRadius="full"
                    borderWidth="1px"
                    borderColor={isActive ? "brand.solid" : "border"}
                    bg={isActive ? "brand.solid" : "bg.panel"}
                    color={isActive ? "brand.contrast" : "fg"}
                    fontSize="14px"
                    fontWeight={isActive ? "700" : "600"}
                    boxShadow={isActive ? "md" : undefined}
                    _hover={
                      isActive
                        ? { bg: "brand.solid" }
                        : { bg: "bg.subtle", borderColor: "brand.solid" }
                    }
                  >
                    {p.value}
                  </Pagination.Item>
                );
              }}
            />
            <Pagination.NextTrigger
              aria-label="Next page"
              h="30px"
              paddingInline="16px"
              borderRadius="full"
              borderWidth="1px"
              borderColor="border"
              bg="bg.panel"
              color="fg"
              fontSize="14px"
              fontWeight="600"
              _hover={{ bg: "bg.subtle", borderColor: "brand.solid" }}
              _disabled={{ opacity: 0.4, pointerEvents: "none" }}
            >
              <HStack gap="1">
                Next
                <ChevronRight size={22} aria-hidden="true" />
              </HStack>
            </Pagination.NextTrigger>
          </HStack>
        </Pagination.Root>
        <p className={styles.subtitle}>Notes on frontend, Nextjs</p>
        {isUpdating && (
          <HStack
            gap="2"
            color="fg.muted"
            fontSize="14px"
            role="status"
            aria-live="polite"
          >
            <Spinner size="sm" color="brand.solid" />
            <span>
              Updating to page {page} of {totalPages}…
            </span>
          </HStack>
        )}
      </Flex>

      <SimpleGrid
        columns={{ base: 1, sm: 1, md: 2, lg: 3 }}
        mx={{ smToMd: "calc(5rem + 10vw)" }}
        gap={{ base: "20", mdToLg: "30", smDown: "40" }}
        my="20"
        className={styles.container}
        aria-busy={isUpdating}
        style={{
          opacity: isUpdating ? 0.6 : 1,
          transition: "opacity 150ms ease",
        }}
      >
        {data.items.map((post: PostDTO) => (
          <div key={post.id} className={styles.post}>
            <PostCard post={post} />
          </div>
        ))}
      </SimpleGrid>
    </Box>
  );
}
