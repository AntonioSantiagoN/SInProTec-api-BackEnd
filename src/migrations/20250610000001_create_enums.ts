import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEnums20250610000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE protocol_status AS ENUM (
        'Aguardando área técnica',
        'Área técnica retornou',
        'Finalizado',
        'Sobrestado'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE yes_no AS ENUM (
        'sim',
        'nao'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE user_role AS ENUM (
        'admin',
        'colaborador',
        'leitor'
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TYPE IF EXISTS protocol_status`);
    await queryRunner.query(`DROP TYPE IF EXISTS yes_no`);
    await queryRunner.query(`DROP TYPE IF EXISTS user_role`);
  }
}
