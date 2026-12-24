export const queryKeys = {
  posts: {
    all: ["posts"] as const,
    list: (page: number) => ["posts", "list", page] as const,
    detail: (id: number) => ["posts", "datail", id] as const,
  },
  comments: {
    byPost: (postId: number) => ["comments", postId] as const,
  },
  auth: {
    me: ["auth", "me"] as const,
  },
  users: {
    detail: (id: number) => ["users", id] as const,
  },
};
