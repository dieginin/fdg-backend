import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('players')
export class Player {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text', { unique: true })
  fullName: string;

  @Column('bool', { default: true })
  isActive: boolean;
}
