import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1796416573106 implements MigrationInterface {
    name = 'Init1796416573106'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."idx_post_title_author"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE UNIQUE INDEX "idx_post_title_author" ON "post" ("authorId", "title") `);
    }

}
