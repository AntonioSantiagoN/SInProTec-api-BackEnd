import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProtocols20250610000005 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "Protocols" (
        "id"                     SERIAL PRIMARY KEY,
        "nup"                    VARCHAR(17) NOT NULL UNIQUE,
        "new"                   yes_no NOT NULL,
        "recommendation_report" VARCHAR(50),
        "id_demand_subject"     INTEGER NOT NULL,
        "technology"            VARCHAR(255),
        "technical_area_return"  yes_no NOT NULL,
        "cgitec_review"        yes_no NOT NULL,
        "status"                 protocol_status NOT NULL,
        "created_at"             TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updated_at"             TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_protocol_demand_subject
          FOREIGN KEY ("id_demand_subject")
          REFERENCES "DemandSubject" ("id")
          ON DELETE RESTRICT
      )
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_protocols_updated_at
      BEFORE UPDATE ON "Protocols"
      FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_protocols_updated_at ON "Protocols"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "Protocols"`);
  }
}
