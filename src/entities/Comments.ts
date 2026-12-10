import { CreateDateColumn, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm"
import { Post } from "./Post"
import { User } from "./User"


@Entity("comments")
export class Comments {
	@PrimaryGeneratedColumn()
	id!: number
	@Column({ type: "text" })
	body!: string
	@Column({type:"integer"})
	postId!: number
	@Column({type:"integer"})
	userId!: number
	@CreateDateColumn({type:"timestamp"})
	createdAt!: Date;
	@ManyToOne(() => Post, { onDelete: "CASCADE" })
	@JoinColumn({ name: "postId" })
	post!: Post;
	@ManyToOne(() => User, { onDelete: "CASCADE" })
	@JoinColumn({ name: "userId" })
	user!: User;
}
