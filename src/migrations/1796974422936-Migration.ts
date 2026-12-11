import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1796974422936 implements MigrationInterface {
    name = 'Migration1796974422936'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "rounds" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "date" TIMESTAMP NOT NULL, "finishedDate" TIMESTAMP, "roundName" text NOT NULL, "holes" json NOT NULL, CONSTRAINT "PK_9d254884a20817016e2f877c7e7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "player_rounds" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "scores" json NOT NULL, "playerId" uuid, "roundId" uuid, CONSTRAINT "PK_45099229e5a1da6600283183d84" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "players" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "fullName" text NOT NULL, "isActive" boolean NOT NULL DEFAULT true, CONSTRAINT "UQ_0862615649657cd118a80b83534" UNIQUE ("fullName"), CONSTRAINT "PK_de22b8fdeee0c33ab55ae71da3b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD CONSTRAINT "FK_c68ee0c3ad7c859a9ebe1588753" FOREIGN KEY ("playerId") REFERENCES "players"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD CONSTRAINT "FK_914fb08c4b9bce85b26f9c8fa45" FOREIGN KEY ("roundId") REFERENCES "rounds"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP CONSTRAINT "FK_914fb08c4b9bce85b26f9c8fa45"`);
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP CONSTRAINT "FK_c68ee0c3ad7c859a9ebe1588753"`);
        await queryRunner.query(`DROP TABLE "players"`);
        await queryRunner.query(`DROP TABLE "player_rounds"`);
        await queryRunner.query(`DROP TABLE "rounds"`);
    }

}
