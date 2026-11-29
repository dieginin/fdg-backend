import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePlayerDto } from './dto/create-player.dto.js';
import { UpdatePlayerDto } from './dto/update-player.dto.js';
import { Player } from './entities/player.entity.js';
import { capitalizeWords } from '../utils/utils.js';

@Injectable()
export class PlayersService {
  constructor(
    @InjectRepository(Player)
    private readonly playerRepository: Repository<Player>,
  ) {}

  private async checkNameExistence(fullName: string) {
    if (await this.playerRepository.findOneBy({ fullName }))
      throw new ConflictException(`${fullName} already exist`);
  }

  async create(createPlayerDto: CreatePlayerDto) {
    const fullName = capitalizeWords(createPlayerDto.fullName);
    await this.checkNameExistence(fullName);

    const player = this.playerRepository.create({ fullName });
    await this.playerRepository.save(player);

    return player;
  }

  async findAll() {
    return await this.playerRepository.find();
  }

  findOne(player: Player) {
    return player;
  }

  async update(player: Player, updatePlayerDto: UpdatePlayerDto) {
    if (!updatePlayerDto)
      throw new BadRequestException('At least one field must be provided');

    if (updatePlayerDto.fullName) {
      const tempFullName = updatePlayerDto.fullName ?? '';
      updatePlayerDto.fullName = capitalizeWords(tempFullName);
      await this.checkNameExistence(updatePlayerDto.fullName);
    }

    const updatedData = { ...player, ...updatePlayerDto };
    const updatedPlayer = await this.playerRepository.preload(updatedData);
    await this.playerRepository.save(updatedPlayer!);

    return updatedPlayer;
  }
}
