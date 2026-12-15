import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Unique,
  BaseEntity,
} from "typeorm";

@Entity("post_like")
@Unique(["userId", "postId"]) // one like per user per post, enforced by the DB
export class PostLike extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "integer" })
  userId: number;

  @Column({ type: "integer" })
  postId: number;
}
