import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateConitecMonitoring20260618000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "ConitecMonitoring" (
        "id"                        SERIAL PRIMARY KEY,
        "tecnologia"                VARCHAR(255) NOT NULL,
        "portaria_incorporacao"     VARCHAR(100) NOT NULL,
        "relatorio_recomendacao"    VARCHAR(100),
        "data_incorporacao"         TIMESTAMP,
        "limite_disponibilizacao"   TIMESTAMP,
        "data_disponibilizacao"     TIMESTAMP,
        "status"                    TEXT,
        "portaria_disponibilizacao" VARCHAR(100),
        "codigo_procedimento"       VARCHAR(50) NOT NULL,
        "area_responsavel"          responsible_area NOT NULL,
        "sei"                       VARCHAR(25) NOT NULL,
        "created_at"                TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updated_at"                TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_conitec_monitoring_updated_at
      BEFORE UPDATE ON "ConitecMonitoring"
      FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_conitec_monitoring_updated_at ON "ConitecMonitoring"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "ConitecMonitoring"`);
  }
}
