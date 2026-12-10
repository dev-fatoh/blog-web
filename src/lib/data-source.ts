import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "@/entities/User";
import { Post } from "@/entities/Post";
import { config } from "dotenv";
import { PostLike } from "@/entities/PostLike";
import { Comments } from "@/entities/Comments";

config({ path: ".env.local" });
const globalForDb = globalThis as unknown as { dataSource?: DataSource };
export const AppDataSource =
  globalForDb.dataSource ??
  new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [User, Post,PostLike,Comments], // import classes directly, not glob paths
    synchronize: false, // use migrations; true only for quick local prototyping
    logging: process.env.NODE_ENV === "development",
    extra: { connectionLimit: 10 },
  });

if (process.env.NODE_ENV !== "production")
  globalForDb.dataSource = AppDataSource;

export async function getDb() {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  return AppDataSource;
}
