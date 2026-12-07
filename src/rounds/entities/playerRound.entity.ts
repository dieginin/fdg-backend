import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { HoleScore } from '../interfaces/holeScore.interface.js';
import { Player } from '../../players/entities/player.entity.js';
import { Round } from './round.entity.js';

@Entity('player_rounds')
export class PlayerRound {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('json')
  scores: HoleScore[];

  @ManyToOne(() => Player, (player) => player.rounds, { eager: true })
  player: Relation<Player>;

  @ManyToOne(() => Round, (round) => round.players)
  round: Relation<Round>;
}
