import { MigrationInterface, QueryRunner } from 'typeorm';

export class TelescopeSpectrums1788900000000 implements MigrationInterface {
  name = 'TelescopeSpectrums1788900000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "telescope" ADD "telescopeSpectrums" character varying array`,
    );
    // Legacy 'Infrared' is split into near/mid/far; keep all three to stay lossless.
    await queryRunner.query(
      `UPDATE "telescope" SET "telescopeSpectrums" = CASE WHEN "telescopeSpectrum" = 'Infrared' THEN ARRAY['NearInfrared','MidInfrared','FarInfrared']::varchar[] ELSE ARRAY["telescopeSpectrum"]::varchar[] END`,
    );
    await queryRunner.query(
      `ALTER TABLE "telescope" ALTER COLUMN "telescopeSpectrums" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "telescope" DROP COLUMN "telescopeSpectrum"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "telescope" ADD "telescopeSpectrum" character varying`,
    );
    await queryRunner.query(
      `UPDATE "telescope" SET "telescopeSpectrum" = CASE WHEN "telescopeSpectrums"[1] IN ('NearInfrared','MidInfrared','FarInfrared') THEN 'Infrared' ELSE "telescopeSpectrums"[1] END`,
    );
    await queryRunner.query(
      `ALTER TABLE "telescope" ALTER COLUMN "telescopeSpectrum" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "telescope" DROP COLUMN "telescopeSpectrums"`,
    );
  }
}
