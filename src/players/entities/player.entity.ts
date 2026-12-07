import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { PlayerRound } from '../../rounds/entities/playerRound.entity.js';

@Entity('players')
export class Player {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text', { unique: true })
  fullName: string;

  @Column('bool', { default: true })
  isActive: boolean;

  @OneToMany(() => PlayerRound, (pr) => pr.player)
  rounds: Relation<PlayerRound[]>;
}
