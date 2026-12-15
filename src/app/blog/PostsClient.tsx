"use client";
import styles from "./blog.module.css";
import { useEffect, useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { getPosts } from "@/lib/api";
import PostCard from "@/components/postCard/postCard";
import { PostDTO } from "@/types/type";
export default function PostsClient() {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();
  const { data, isPending, isError, isFetching, isPlaceholderData } = useQuery({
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
  if (isPending) return <p>Loading ....</p>;
  if (isError) return <p>Faild to load posts</p>;
  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Recent posts {data.meta.totalPosts} post</h1>
        <div className={styles.pageNav}>
          <button onClick={() => setPage((p) => p - 1)} disabled={page <= 1}>
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={isPlaceholderData || page >= data.meta.totalPages}
          >
            Next
          </button>
        </div>
        {isFetching && <small>Updating ....</small>}

        <p className={styles.subtitle}>Notes on frontend, Nextjs</p>
      </div>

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
