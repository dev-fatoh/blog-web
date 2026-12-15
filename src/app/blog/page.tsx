import { Metadata } from "next";
import PostsClient from "./PostsClient";

export const metadata: Metadata = {
  title: "Blog | Creative Thought Agency",
  description: "Read the latest posts from Creative Thought Agency.",
};
export default function Blog() {
  return (
    <>
      <PostsClient />
    </>
  );
}
