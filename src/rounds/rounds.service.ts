import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateRoundDto } from './dto/create-round.dto.js';
import { UpdateRoundDto } from './dto/update-round.dto.js';
import { SetScoresDto } from './dto/set-scores.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Round } from './entities/round.entity.js';
import { Player } from '../players/entities/player.entity.js';
import { PlayerRound } from './entities/playerRound.entity.js';

@Injectable()
export class RoundsService {
  constructor(
    @InjectRepository(Round)
    private readonly roundRepository: Repository<Round>,
    @InjectRepository(Player)
    private readonly playerRepository: Repository<Player>,
  ) {}

  private async verifyPlayers(playerIds: string[]) {
    const players = await this.playerRepository.findBy({
      id: In(playerIds),
    });

    if (players.length !== playerIds.length) {
      throw new NotFoundException('Some players were not found');
    }

    return players;
  }

  async create(createRoundDto: CreateRoundDto) {
    const players = await this.verifyPlayers(createRoundDto.players);

    const round = this.roundRepository.create({
      roundName: createRoundDto.roundName,
      date: new Date(),
      holes: createRoundDto.holes,
    });

    return await this.roundRepository.manager.transaction(async (manager) => {
      const savedRound = await manager.save(round);

      const playerRounds = players.map((player) =>
        manager.create(PlayerRound, {
          player,
          round: savedRound,
          scores: [],
        }),
      );
      await manager.save(PlayerRound, playerRounds);

      return manager.findOneBy(Round, { id: savedRound.id });
    });
  }

  findAll() {
    return this.roundRepository.find();
  }

  findOne(round: Round) {
    return round;
  }

  async update(round: Round, updateRoundDto: UpdateRoundDto) {
    if (!updateRoundDto)
      throw new BadRequestException('At least one field must be provided');

    return this.roundRepository.manager.transaction(async (manager) => {
      const { players, ...roundData } = updateRoundDto;

      if (players) {
        await this.verifyPlayers(players);

        await manager.delete(PlayerRound, { round });

        const playerRounds = (
          await this.playerRepository.findBy({ id: In(players) })
        ).map((player) =>
          manager.create(PlayerRound, {
            player,
            round,
            scores: [],
          }),
        );
        await manager.save(PlayerRound, playerRounds);
      }

      if (Object.keys(roundData).length > 0) {
        manager.merge(Round, round, roundData);
        await this.roundRepository.save(round);
      }

      return manager.findOneBy(Round, { id: round.id });
    });
  }

  async finish(round: Round) {
    if (round.finishedDate) return round;

    const updatedRoundData = { ...round, finishedDate: new Date() };
    const updatedRound = await this.roundRepository.preload(updatedRoundData);
    if (!updatedRound)
      throw new NotFoundException(`Not round found with ID ${round.id}`);

    return await this.roundRepository.save(updatedRound);
  }

  async setScores(round: Round, setScoresDto: SetScoresDto) {
    return await this.roundRepository.manager.transaction(async (manager) => {
      const { playerScores } = setScoresDto;

      for (const playerScore of playerScores) {
        const playerRound = await manager.findOne(PlayerRound, {
          where: {
            round: { id: round.id },
            player: { id: playerScore.playerId },
          },
        });

        if (!playerRound)
          throw new NotFoundException(
            `Player ${playerScore.playerId} not found in this round`,
          );

        playerRound.scores = playerScore.scores;
        await manager.save(playerRound);
      }

      return manager.findOneBy(Round, { id: round.id });
    });
  }

  async remove(round: Round) {
    return await this.roundRepository.remove(round);
  }
}
