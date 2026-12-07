import { Module } from '@nestjs/common';
import { PlayerRound } from './entities/playerRound.entity.js';
import { PlayersModule } from '../players/players.module.js';
import { Round } from './entities/round.entity.js';
import { RoundsController } from './rounds.controller.js';
import { RoundsService } from './rounds.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [RoundsController],
  providers: [RoundsService],
  imports: [TypeOrmModule.forFeature([Round, PlayerRound]), PlayersModule],
  exports: [RoundsService, TypeOrmModule],
})
export class RoundsModule {}
