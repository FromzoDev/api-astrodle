import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';
import { FeedbackStatus, FeedbackType } from '../common/enum/feedback.enum';

@Entity()
export class Feedback {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: FeedbackType })
  type: FeedbackType;

  @Column({ type: 'text' })
  message: string;

  @Column({ type: 'character varying', nullable: true })
  contact: string | null;

  @Column({ type: 'character varying', nullable: true })
  pageUrl: string | null;

  @Column({ type: 'character varying', nullable: true })
  userAgent: string | null;

  @Column({ type: 'enum', enum: FeedbackStatus, default: FeedbackStatus.New })
  status: FeedbackStatus;

  @CreateDateColumn()
  createdAt: Date;
}
