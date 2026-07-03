import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUpdatedBy20260625000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "Protocols"
        ADD COLUMN "updated_by" INTEGER,
        ADD CONSTRAINT fk_protocol_updated_by
          FOREIGN KEY ("updated_by") REFERENCES "users" ("id") ON DELETE SET NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "ConitecMonitoring"
        ADD COLUMN "updated_by" INTEGER,
        ADD CONSTRAINT fk_conitec_monitoring_updated_by
          FOREIGN KEY ("updated_by") REFERENCES "users" ("id") ON DELETE SET NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "ConitecMonitoring" DROP CONSTRAINT IF EXISTS fk_conitec_monitoring_updated_by, DROP COLUMN IF EXISTS "updated_by"`);
    await queryRunner.query(`ALTER TABLE "Protocols" DROP CONSTRAINT IF EXISTS fk_protocol_updated_by, DROP COLUMN IF EXISTS "updated_by"`);
  }
}
