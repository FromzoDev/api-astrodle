import { MigrationInterface, QueryRunner } from 'typeorm';

export class DistancePrecision1789100000000 implements MigrationInterface {
  name = 'DistancePrecision1789100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "space_sky_object" ALTER COLUMN "distanceLightYears" TYPE numeric(20,10)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "space_sky_object" ALTER COLUMN "distanceLightYears" TYPE numeric(12,2)`,
    );
  }
}
