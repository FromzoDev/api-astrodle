import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateFeedback1789000000000 implements MigrationInterface {
  name = 'CreateFeedback1789000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."feedback_type_enum" AS ENUM('bug', 'suggestion', 'other')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."feedback_status_enum" AS ENUM('new', 'read', 'resolved')`,
    );
    await queryRunner.query(
      `CREATE TABLE "feedback" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "type" "public"."feedback_type_enum" NOT NULL, "message" text NOT NULL, "contact" character varying, "pageUrl" character varying, "userAgent" character varying, "status" "public"."feedback_status_enum" NOT NULL DEFAULT 'new', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_8389f9e087a57689cd5be8b2b13" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "feedback"`);
    await queryRunner.query(`DROP TYPE "public"."feedback_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."feedback_type_enum"`);
  }
}
