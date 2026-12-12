import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RoundsService } from './rounds.service.js';
import { CreateRoundDto } from './dto/create-round.dto.js';
import { UpdateRoundDto } from './dto/update-round.dto.js';
import { SetScoresDto } from './dto/set-scores.dto.js';
import { RoundByIdPipe } from './pipes/round-by-id.pipe.js';
import { Round } from './entities/round.entity.js';

@Controller('rounds')
export class RoundsController {
  constructor(private readonly roundsService: RoundsService) {}

  @Post()
  create(@Body() createRoundDto: CreateRoundDto) {
    return this.roundsService.create(createRoundDto);
  }

  @Get()
  findAll() {
    return this.roundsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', RoundByIdPipe) round: Round) {
    return this.roundsService.findOne(round);
  }

  @Patch(':id')
  update(
    @Param('id', RoundByIdPipe) round: Round,
    @Body() updateRoundDto: UpdateRoundDto,
  ) {
    return this.roundsService.update(round, updateRoundDto);
  }

  @Patch(':id/finish')
  finish(@Param('id', RoundByIdPipe) round: Round) {
    return this.roundsService.finish(round);
  }

  @Patch(':id/scores')
  setScores(
    @Param('id', RoundByIdPipe) round: Round,
    @Body() setScoresDto: SetScoresDto,
  ) {
    return this.roundsService.setScores(round, setScoresDto);
  }

  @Delete(':id')
  remove(@Param('id', RoundByIdPipe) round: Round) {
    return this.roundsService.remove(round);
  }
}
