import type { DatePrecision } from '../common/utils/partial-date';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  ManyToOne,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { ObjectType } from '../common/enum/object-type.enum';
import { Personality } from '../personality/personality.entity';
import { Telescope } from '../telescopes/telescopes.entity';

@Entity()
export class SpaceSkyObject {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  constellationName: string;

  @Column()
  discoveryDate: Date;

  @Column({ type: 'varchar', default: 'day' })
  discoveryDatePrecision: DatePrecision;

  @Column()
  objectType: ObjectType;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  magnitude: number;

  @Column({ type: 'decimal', precision: 20, scale: 10 })
  distanceLightYears: number;

  @Column({ nullable: true })
  objectImage?: string;

  @Column()
  description: string;

  @ManyToOne(() => Personality, (personality) => personality.discoveredObjects)
  @JoinColumn({ name: 'discovererId' })
  discoverer: Personality;

  @ManyToOne(() => Telescope, (telescope) => telescope.observations)
  @JoinColumn({ name: 'telescopeId' })
  telescope: Telescope;

  @ManyToMany(() => Telescope, (telescope) => telescope.secondaryObservations)
  @JoinTable({
    name: 'space_sky_object_secondary_telescope',
    joinColumn: { name: 'spaceSkyObjectId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'telescopeId', referencedColumnName: 'id' },
  })
  secondaryTelescopes?: Telescope[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
