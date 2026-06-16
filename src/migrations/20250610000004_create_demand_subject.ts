import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateDemandSubject20250610000004 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "DemandSubject" (
        "id"         SERIAL PRIMARY KEY,
        "name"       TEXT NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX uq_demand_subject_name
        ON "DemandSubject" (LOWER("name"))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS uq_demand_subject_name`);
    await queryRunner.query(`DROP TABLE IF EXISTS "DemandSubject"`);
  }
}
