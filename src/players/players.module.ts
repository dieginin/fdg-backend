import { Module } from '@nestjs/common';
import { Player } from './entities/player.entity.js';
import { PlayersController } from './players.controller.js';
import { PlayersService } from './players.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [PlayersController],
  providers: [PlayersService],
  imports: [TypeOrmModule.forFeature([Player])],
  exports: [PlayersService, TypeOrmModule],
})
export class PlayersModule {}
