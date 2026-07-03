import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAuditLogs20260625000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE audit_action AS ENUM ('create', 'update', 'delete')
    `);

    await queryRunner.query(`
      CREATE TABLE "audit_logs" (
        "id"          SERIAL PRIMARY KEY,
        "entity_name" VARCHAR(100) NOT NULL,
        "entity_id"   INTEGER NOT NULL,
        "action"      audit_action NOT NULL,
        "user_id"     INTEGER,
        "old_values"  JSONB,
        "new_values"  JSONB,
        "created_at"  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_audit_logs_user
          FOREIGN KEY ("user_id")
          REFERENCES "users" ("id")
          ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE INDEX idx_audit_logs_entity ON "audit_logs" ("entity_name", "entity_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "audit_logs"`);
    await queryRunner.query(`DROP TYPE IF EXISTS audit_action`);
  }
}
