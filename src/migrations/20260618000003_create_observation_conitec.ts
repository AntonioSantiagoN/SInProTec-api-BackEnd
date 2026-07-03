import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateObservationConitec20260618000003 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "ObservationConitec" (
        "id"                    SERIAL PRIMARY KEY,
        "id_conitec_monitoring" INTEGER NOT NULL,
        "user_id"               INTEGER,
        "date_observation"      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "text_observation"      TEXT,
        CONSTRAINT fk_observation_conitec_monitoring
          FOREIGN KEY ("id_conitec_monitoring")
          REFERENCES "ConitecMonitoring" ("id")
          ON DELETE CASCADE,
        CONSTRAINT fk_observation_conitec_user
          FOREIGN KEY ("user_id")
          REFERENCES "users" ("id")
          ON DELETE SET NULL
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "ObservationConitec"`);
  }
}
