import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import styles from "./singlePost.module.css";
import User from "@/components/postUser/User";
import PostImage from "@/components/postImage/postImage";
import LikeButton from "@/components/likeButton/likeButton";
import { Post } from "@/entities/Post";
import { getDb } from "@/lib/data-source";
import Link from "next/link";
import { getSessionUserId } from "@/lib/session";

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

  const { title, photoUrl, author, content, id: postId, likes } = post;
const userId= await getSessionUserId()
let initialLiked = false
if(userId){
  const db= await getDb()
  initialLiked = !! (await db.getRepository("PostLike").findOne({
    where:{userId,postId}
  }))
}


  return (
    <div className={styles.container}>
      <div className={styles.imgContainer}>
        <PostImage src={photoUrl} alt={title} fill className={styles.img} />
      </div>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.details}>
          <User author={author} />
          <LikeButton postId={postId} initialLikes={likes} initialLiked={initialLiked} />
        </div>
        <div className={styles.content}>{content}</div>
      <Link className={styles.link} href={`/userPosts/${author?.id}`}>
        see all my posts {">>"}
      </Link>

      </div>
    </div>
  );
}
