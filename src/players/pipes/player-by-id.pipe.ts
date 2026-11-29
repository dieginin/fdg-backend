import {
  BadRequestException,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { isUUID } from 'class-validator';
import { Player } from '../entities/player.entity.js';

@Injectable()
export class PlayerByIdPipe implements PipeTransform<string, Promise<Player>> {
  constructor(
    @InjectRepository(Player)
    private readonly playersRepository: Repository<Player>,
  ) {}

  async transform(id: string): Promise<Player> {
    if (!isUUID(id)) throw new BadRequestException('Invalid UUID');

    const player = await this.playersRepository.findOneBy({ id });
    if (!player) throw new NotFoundException(`Player ${id} not found`);

    return player;
  }
}
