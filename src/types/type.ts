export interface LinksType {
  title: string;
  path: string;
}
export interface AuthorDTO {
  id: number;
  name: string;
  photoUrl: string; // whatever UserInfo actually uses
}

export interface PostDTO {
  id: number;
  title: string;
  content: string;
  photoUrl: string;
  createdAt: string;
  authorId: number;
  likes: number;
  author: AuthorDTO;
  commentCount: number;
}
export interface CommentDTO {
  id: number;
  body: string;
  user: AuthorDTO;
  postId: number;
  userId: number;
  createdAt: Date;
}
