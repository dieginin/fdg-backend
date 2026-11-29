import { Controller, Post, Body, Get, Param, Patch } from '@nestjs/common';
import { PlayersService } from './players.service.js';
import { CreatePlayerDto } from './dto/create-player.dto.js';
import { UpdatePlayerDto } from './dto/update-player.dto.js';
import { PlayerByIdPipe } from './pipes/player-by-id.pipe.js';
import { Player } from './entities/player.entity.js';

@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Post()
  create(@Body() createPlayerDto: CreatePlayerDto) {
    return this.playersService.create(createPlayerDto);
  }

  @Get()
  findAll() {
    return this.playersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', PlayerByIdPipe) player: Player) {
    return this.playersService.findOne(player);
  }

  @Patch(':id')
  update(
    @Param('id', PlayerByIdPipe) player: Player,
    @Body() updatePlayerDto: UpdatePlayerDto,
  ) {
    return this.playersService.update(player, updatePlayerDto);
  }
}
