import {
  BadRequestException,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { isUUID } from 'class-validator';
import { Round } from '../entities/round.entity.js';

@Injectable()
export class RoundByIdPipe implements PipeTransform<string, Promise<Round>> {
  constructor(
    @InjectRepository(Round)
    private readonly roundsRepository: Repository<Round>,
  ) {}

  async transform(id: string): Promise<Round> {
    if (!isUUID(id)) throw new BadRequestException('Invalid UUID');

    const round = await this.roundsRepository.findOneBy({ id });
    if (!round) throw new NotFoundException(`Round ${id} not found`);

    return round;
  }
}
