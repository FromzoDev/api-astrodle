import { MigrationInterface, QueryRunner } from 'typeorm';

export class GuessSkyObjectGameSoftDelete1788600000000
  implements MigrationInterface
{
  name = 'GuessSkyObjectGameSoftDelete1788600000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "guess_sky_object_game" ADD "deletedAt" TIMESTAMP`,
    );
    // Un objet doit pouvoir être tiré plusieurs fois au quotidien.
    await queryRunner.query(
      `ALTER TABLE "daily_game_schedule" DROP CONSTRAINT "REL_b356bc55a6357c0787f51ab018"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Peut échouer si un même objet a déjà été tiré plusieurs fois.
    await queryRunner.query(
      `ALTER TABLE "daily_game_schedule" ADD CONSTRAINT "REL_b356bc55a6357c0787f51ab018" UNIQUE ("guessSkyObjectGameId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "guess_sky_object_game" DROP COLUMN "deletedAt"`,
    );
  }
}
