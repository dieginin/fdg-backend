import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1796686813720 implements MigrationInterface {
    name = 'Migration1796686813720'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP CONSTRAINT "FK_c68ee0c3ad7c859a9ebe1588753"`);
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP CONSTRAINT "FK_914fb08c4b9bce85b26f9c8fa45"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_c68ee0c3ad7c859a9ebe158875"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_914fb08c4b9bce85b26f9c8fa4"`);
        await queryRunner.query(`ALTER TABLE "rounds" DROP COLUMN "holes"`);
        await queryRunner.query(`ALTER TABLE "rounds" ADD "holes" json NOT NULL`);
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP COLUMN "scores"`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD "scores" json NOT NULL`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ALTER COLUMN "playerId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ALTER COLUMN "roundId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD CONSTRAINT "FK_c68ee0c3ad7c859a9ebe1588753" FOREIGN KEY ("playerId") REFERENCES "players"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD CONSTRAINT "FK_914fb08c4b9bce85b26f9c8fa45" FOREIGN KEY ("roundId") REFERENCES "rounds"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP CONSTRAINT "FK_914fb08c4b9bce85b26f9c8fa45"`);
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP CONSTRAINT "FK_c68ee0c3ad7c859a9ebe1588753"`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ALTER COLUMN "roundId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ALTER COLUMN "playerId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "player_rounds" DROP COLUMN "scores"`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD "scores" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "rounds" DROP COLUMN "holes"`);
        await queryRunner.query(`ALTER TABLE "rounds" ADD "holes" jsonb NOT NULL`);
        await queryRunner.query(`CREATE INDEX "IDX_914fb08c4b9bce85b26f9c8fa4" ON "player_rounds" USING btree ("roundId") `);
        await queryRunner.query(`CREATE INDEX "IDX_c68ee0c3ad7c859a9ebe158875" ON "player_rounds" USING btree ("playerId") `);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD CONSTRAINT "FK_914fb08c4b9bce85b26f9c8fa45" FOREIGN KEY ("roundId") REFERENCES "rounds"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "player_rounds" ADD CONSTRAINT "FK_c68ee0c3ad7c859a9ebe1588753" FOREIGN KEY ("playerId") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
