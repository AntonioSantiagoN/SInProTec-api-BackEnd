import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateResponsibleAreaEnum20260618000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE responsible_area AS ENUM (
        'CGAE',
        'CGAE/CGRAR',
        'CGCAN',
        'CGRAR',
        'CGRAR/DAHU',
        'CGSH',
        'CGSNT',
        'CGSPD',
        'DAHUD'
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TYPE IF EXISTS responsible_area`);
  }
}
