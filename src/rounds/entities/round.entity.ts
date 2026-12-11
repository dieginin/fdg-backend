import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { Hole } from '../interfaces/hole.interface.js';
import { PlayerRound } from './playerRound.entity.js';

@Entity('rounds')
export class Round {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('timestamp')
  date: Date;

  @Column('timestamp', { nullable: true })
  finishedDate?: Date;

  @Column('text')
  roundName: string;

  @Column('json')
  holes: Hole[];

  @OneToMany(() => PlayerRound, (pr) => pr.round, {
    eager: true,
    cascade: true,
  })
  players: Relation<PlayerRound[]>;
}
