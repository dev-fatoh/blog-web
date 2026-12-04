import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1796417026670 implements MigrationInterface {
    name = 'Init1796417026670'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "post_like" ("id" SERIAL NOT NULL, "userId" integer NOT NULL, "postId" integer NOT NULL, CONSTRAINT "UQ_754a5e1d4e513c739e9c39a8d79" UNIQUE ("userId", "postId"), CONSTRAINT "PK_0e95caa8a8b56d7797569cf5dc6" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "post_like"`);
    }

}
