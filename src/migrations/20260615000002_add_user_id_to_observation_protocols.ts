import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserIdToObservationProtocols20260615000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "ObservationProtocols"
        ADD COLUMN "user_id" INTEGER,
        ADD CONSTRAINT fk_observation_user
          FOREIGN KEY ("user_id")
          REFERENCES "users" ("id")
          ON DELETE SET NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "ObservationProtocols"
        DROP CONSTRAINT fk_observation_user,
        DROP COLUMN "user_id"
    `);
  }
}
