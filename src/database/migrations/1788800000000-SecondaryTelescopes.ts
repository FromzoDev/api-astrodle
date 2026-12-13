import { MigrationInterface, QueryRunner } from 'typeorm';

export class SecondaryTelescopes1788800000000 implements MigrationInterface {
  name = 'SecondaryTelescopes1788800000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "space_sky_object_secondary_telescope" ("spaceSkyObjectId" integer NOT NULL, "telescopeId" integer NOT NULL, CONSTRAINT "PK_space_sky_object_secondary_telescope" PRIMARY KEY ("spaceSkyObjectId", "telescopeId"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_ssost_spaceSkyObjectId" ON "space_sky_object_secondary_telescope" ("spaceSkyObjectId")`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_ssost_telescopeId" ON "space_sky_object_secondary_telescope" ("telescopeId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "space_sky_object_secondary_telescope" ADD CONSTRAINT "FK_ssost_spaceSkyObjectId" FOREIGN KEY ("spaceSkyObjectId") REFERENCES "space_sky_object"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "space_sky_object_secondary_telescope" ADD CONSTRAINT "FK_ssost_telescopeId" FOREIGN KEY ("telescopeId") REFERENCES "telescope"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "space_sky_object_secondary_telescope" DROP CONSTRAINT "FK_ssost_telescopeId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "space_sky_object_secondary_telescope" DROP CONSTRAINT "FK_ssost_spaceSkyObjectId"`,
    );
    await queryRunner.query(`DROP INDEX "IDX_ssost_telescopeId"`);
    await queryRunner.query(`DROP INDEX "IDX_ssost_spaceSkyObjectId"`);
    await queryRunner.query(
      `DROP TABLE "space_sky_object_secondary_telescope"`,
    );
  }
}
