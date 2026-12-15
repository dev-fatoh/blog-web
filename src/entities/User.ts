import "reflect-metadata";
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  BaseEntity,
  type Relation,
} from "typeorm";
import { OneToMany } from "typeorm";
import { Post } from "./Post";
@Entity("user")
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "text" })
  name: string;

  @Column({ type: "text", unique: true })
  email: string;

  @Column({ type: "varchar", nullable: true })
  password: string;

  @Column({ type: "varchar", nullable: true })
  photoUrl: string;

  @CreateDateColumn({ type: "timestamp" })
  createdAt: Date;

  @OneToMany(() => Post, (post) => post.author)
  posts: Relation<Post[]>;
}
