"use client";
import styles from "./blog.module.css";
import { useEffect, useRef, useState } from "react";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { getPosts } from "@/lib/api";
import PostCard from "@/components/postCard/postCard";
import { PostDTO } from "@/types/type";
import PageSpinner from "@/components/ui/page-spinner";
import {
  Flex,
  HStack,
  Pagination,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_TRANSITION_DELAY_MS = 800;
export default function PostsClient() {
  const [page, setPage] = useState(1);
  const [pendingPage, setPendingPage] = useState<number | null>(null);
  const isTransitioning = useRef(false);
  const queryClient = useQueryClient();
  const { data, isPending, isError, isPlaceholderData } = useQuery({
    queryKey: ["posts", page],
    queryFn: () => getPosts(page),
    placeholderData: keepPreviousData,
  });
  const totalPages = data?.meta.totalPages;
  // prefetch the next page
  useEffect(() => {
    if (!isPlaceholderData && totalPages && page < totalPages) {
      queryClient.query({
        queryKey: ["posts", page + 1],
        queryFn: () => getPosts(page + 1),
      });
    }
  }, [page, totalPages, isPlaceholderData, queryClient]);
  const goToPage = async (nextPage: number) => {
    if (nextPage === page || isTransitioning.current || isPlaceholderData)
      return;
    isTransitioning.current = true;
    setPendingPage(nextPage);
    await new Promise((resolve) =>
      setTimeout(resolve, PAGE_TRANSITION_DELAY_MS),
    );
    try {
      await queryClient.fetchQuery({
        queryKey: ["posts", nextPage],
        queryFn: () => getPosts(nextPage),
      });
    } catch {
      // The active page query below surfaces the error once page switches.
    }
    setPage(nextPage);
    setPendingPage(null);
    isTransitioning.current = false;
  };
  if (isPending) return <PageSpinner />;
  if (isError) return <p>Faild to load posts</p>;
  const showUpdating = pendingPage !== null;
  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>
          Recent posts {data.meta.totalPosts} post
        </h1>
        <Pagination.Root
          count={data.meta.totalPosts}
          pageSize={data.meta.pageSize}
          page={page}
          onPageChange={(details) => goToPage(details.page)}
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
      </div>

      {showUpdating && (
        <Flex
          position="fixed"
          inset="0"
          align="center"
          justify="center"
          bg="bg/60"
          backdropFilter="blur(3px)"
          zIndex="1500"
          role="status"
          aria-label="Updating posts"
        >
          <VStack gap="3">
            <Spinner size="lg" color="brand.solid" />
            <Text fontSize="18px" fontWeight="600" color="fg">
              Updating posts…
            </Text>
            <Text fontSize="14px" color="fg.muted">
              Loading page {pendingPage} of {totalPages}
            </Text>
          </VStack>
        </Flex>
      )}

      <div className={styles.container}>
        {data.items.map((post: PostDTO) => (
          <div key={post.id} className={styles.post}>
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </>
  );
}
