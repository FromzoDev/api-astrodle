import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Unique,
} from 'typeorm';
import { GuessSkyObjectGame } from './guess-sky-object-game.entity';

@Entity()
@Unique(['date'])
export class DailyGameSchedule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  @ManyToOne(() => GuessSkyObjectGame)
  @JoinColumn({ name: 'guessSkyObjectGameId' })
  guessSkyObjectGame: GuessSkyObjectGame;

  @CreateDateColumn()
  createdAt: Date;
}
