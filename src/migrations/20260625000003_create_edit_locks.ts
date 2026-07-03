import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEditLocks20260625000003 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "edit_locks" (
        "id"          SERIAL PRIMARY KEY,
        "entity_name" VARCHAR(100) NOT NULL,
        "entity_id"   INTEGER NOT NULL,
        "user_id"     INTEGER NOT NULL,
        "locked_at"   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "expires_at"  TIMESTAMP NOT NULL,
        CONSTRAINT fk_edit_locks_user
          FOREIGN KEY ("user_id")
          REFERENCES "users" ("id")
          ON DELETE CASCADE,
        CONSTRAINT uq_edit_locks_entity
          UNIQUE ("entity_name", "entity_id")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "edit_locks"`);
  }
}
