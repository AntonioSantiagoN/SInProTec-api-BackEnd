import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateObservationProtocols20250610000006 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "ObservationProtocols" (
        "id"               SERIAL PRIMARY KEY,
        "id_protocol"      INTEGER NOT NULL,
        "date_observation" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "text_observation" TEXT,
        CONSTRAINT fk_observation_protocols
          FOREIGN KEY ("id_protocol")
          REFERENCES "Protocols" ("id")
          ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "ObservationProtocols"`);
  }
}
