import { MigrationInterface, QueryRunner } from 'typeorm';

export class PartialDatePrecision1788700000000 implements MigrationInterface {
  name = 'PartialDatePrecision1788700000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "personality" ADD "dateOfBirthPrecision" character varying NOT NULL DEFAULT 'day'`,
    );
    await queryRunner.query(
      `ALTER TABLE "personality" ADD "dateOfDeathPrecision" character varying NOT NULL DEFAULT 'day'`,
    );
    await queryRunner.query(
      `ALTER TABLE "space_sky_object" ADD "discoveryDatePrecision" character varying NOT NULL DEFAULT 'day'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "space_sky_object" DROP COLUMN "discoveryDatePrecision"`,
    );
    await queryRunner.query(
      `ALTER TABLE "personality" DROP COLUMN "dateOfDeathPrecision"`,
    );
    await queryRunner.query(
      `ALTER TABLE "personality" DROP COLUMN "dateOfBirthPrecision"`,
    );
  }
}
