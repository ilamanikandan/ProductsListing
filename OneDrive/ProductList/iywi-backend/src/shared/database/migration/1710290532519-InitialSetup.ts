import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSetup1710290532519 implements MigrationInterface {
  name = 'InitialSetup1710290532519';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "Role" ("id" uuid NOT NULL, "role" character varying NOT NULL, "permissionList" text, "status" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "UQ_7e5fbe13db7686818270d8e46fa" UNIQUE ("role"), CONSTRAINT "UQ_9309532197a7397548e341e5536" UNIQUE ("id"), CONSTRAINT "PK_9309532197a7397548e341e5536" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "User" ("id" uuid NOT NULL, "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "email" character varying NOT NULL, "phone" character varying NOT NULL, "status" character varying NOT NULL, "statusChangedAt" TIMESTAMP, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "deactivatedAt" TIMESTAMP, CONSTRAINT "UQ_a8b558ab91872f5f27809ce6161" UNIQUE ("id", "email"), CONSTRAINT "PK_9862f679340fb2388436a5ab3e4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "Auth" ("id" uuid NOT NULL, "password" character varying, "passwordChangedAt" TIMESTAMP, "oldPasswords" text, "deactivatedAt" TIMESTAMP, "passwordToken" character varying, "passwordTokenIssuedAt" TIMESTAMP, "userId" uuid NOT NULL, CONSTRAINT "UQ_fee4a2ee6693dbef79c39ff336d" UNIQUE ("id"), CONSTRAINT "REL_10b96a5538c04c5c9a93f33b96" UNIQUE ("userId"), CONSTRAINT "PK_fee4a2ee6693dbef79c39ff336d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "CronJobLock" ("id" uuid NOT NULL, "key" character varying NOT NULL, "locked" boolean NOT NULL, CONSTRAINT "UQ_709ab001a0794c5a5c0dbe545fe" UNIQUE ("key"), CONSTRAINT "PK_a068fb6e15df4580ddf56fc5e92" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "CronJob" ("id" uuid NOT NULL, "key" character varying NOT NULL, "executor" character varying NOT NULL, "startedAt" TIMESTAMP NOT NULL, "completedAt" TIMESTAMP NOT NULL, CONSTRAINT "PK_41cf4e6fbe3a149b574c995e8e6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "User_Role" ("userId" uuid NOT NULL, "roleId" uuid NOT NULL, CONSTRAINT "PK_9248990d50fd5e6bf051ce138e7" PRIMARY KEY ("userId", "roleId"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_8fcae55e9c290f56e71c4a84d5" ON "User_Role" ("userId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_1c450394390a45cf33d8c7fdb7" ON "User_Role" ("roleId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "Auth" ADD CONSTRAINT "FK_10b96a5538c04c5c9a93f33b960" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "User_Role" ADD CONSTRAINT "FK_8fcae55e9c290f56e71c4a84d54" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "User_Role" ADD CONSTRAINT "FK_1c450394390a45cf33d8c7fdb7b" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "User_Role" DROP CONSTRAINT "FK_1c450394390a45cf33d8c7fdb7b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "User_Role" DROP CONSTRAINT "FK_8fcae55e9c290f56e71c4a84d54"`,
    );
    await queryRunner.query(
      `ALTER TABLE "Auth" DROP CONSTRAINT "FK_10b96a5538c04c5c9a93f33b960"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_1c450394390a45cf33d8c7fdb7"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_8fcae55e9c290f56e71c4a84d5"`,
    );
    await queryRunner.query(`DROP TABLE "User_Role"`);
    await queryRunner.query(`DROP TABLE "CronJob"`);
    await queryRunner.query(`DROP TABLE "CronJobLock"`);
    await queryRunner.query(`DROP TABLE "Auth"`);
    await queryRunner.query(`DROP TABLE "User"`);
    await queryRunner.query(`DROP TABLE "Role"`);
  }
}
