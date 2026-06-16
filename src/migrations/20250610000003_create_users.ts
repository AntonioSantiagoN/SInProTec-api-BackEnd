import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUsers20250610000003 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id"            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        "name"          VARCHAR(255) NOT NULL,
        "surname"       VARCHAR(255) NOT NULL,
        "email"         VARCHAR(255) NOT NULL UNIQUE,
        "password_hash" VARCHAR(255) NOT NULL,
        "role"          user_role NOT NULL DEFAULT 'leitor',
        "created_at"    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updated_at"    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_users_updated_at
      BEFORE UPDATE ON "users"
      FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TABLE "user_logins" (
        "id"         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        "user_id"    INTEGER NOT NULL,
        "login_at"   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "expires_at" TIMESTAMP NOT NULL,
        CONSTRAINT fk_user_logins_user
          FOREIGN KEY ("user_id")
          REFERENCES "users" ("id")
          ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "user_logins"`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_users_updated_at ON "users"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
  }
}
