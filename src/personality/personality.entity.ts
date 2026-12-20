import type { DatePrecision } from '../common/utils/partial-date';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Country } from '../common/enum/country.enum';
import { Profession } from '../common/enum/profession.enum';
import { SpaceSkyObject } from '../spaceSkyObject/space-sky-object.entity';

@Entity()
export class Personality {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  dateOfBirth: Date;

  @Column({ type: 'varchar', default: 'day' })
  dateOfBirthPrecision: DatePrecision;

  @Column({ nullable: true })
  dateOfDeath?: Date;

  @Column({ type: 'varchar', default: 'day' })
  dateOfDeathPrecision: DatePrecision;

  @Column()
  nationality: Country;

  @Column()
  profession: Profession;

  @Column()
  description: string;

  @Column({ nullable: true })
  personalityImage?: string;

  @OneToMany(
    () => SpaceSkyObject,
    (spaceSkyObject) => spaceSkyObject.discoverer,
  )
  discoveredObjects?: SpaceSkyObject[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
