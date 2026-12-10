import "reflect-metadata";
import { DataSource } from "typeorm";
import { config } from "dotenv";
import { User } from "@/entities/User";
import { Post } from "@/entities/Post";
import { PostLike } from "@/entities/PostLike";
import { Comments } from "@/entities/Comments";

config({ path: ".env.local" });

export default new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [User, Post,PostLike,Comments],
  migrations: ["src/migrations/*.ts"],
  synchronize: false, // migrations own the schema now, never true alongside them
});
