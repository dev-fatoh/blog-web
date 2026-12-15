import "reflect-metadata";
import {
  BaseEntity,
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  type Relation,
} from "typeorm";
import { User } from "./User";
@Entity("post")
export class Post extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "text" })
  title: string;

  @Column("text")
  content: string;

  @Column({ type: "varchar", nullable: true })
  photoUrl: string | null;

  @Column({ type: "integer" })
  authorId: number;

  @Column({ type: "integer", default: 0 })
  likes: number;

  @CreateDateColumn({ type: "timestamp" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.posts, { onDelete: "CASCADE" })
  @JoinColumn({ name: "authorId" })
  author: Relation<User>;
}
