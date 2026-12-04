import { Entity, PrimaryGeneratedColumn, Column, Unique } from "typeorm";

@Entity()
@Unique(["userId", "postId"]) // one like per user per post, enforced by the DB
export class PostLike {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({type:"integer"})
  userId: number;

  @Column({type:"integer"})
  postId: number;
}
