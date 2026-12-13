import { ApiProperty } from '@nestjs/swagger';
import { IsPartialDate } from '../../common/utils/partial-date';
import {
  IsString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsInt,
  MaxLength,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ObjectType } from '../../common/enum/object-type.enum';
import { toNumberArray } from './to-number-array';

export class createSpaceSkyObjectDTO {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  constellationName: string;

  @ApiProperty({ example: '1610-11-26' })
  @IsPartialDate()
  discoveryDate: string;

  @ApiProperty({ enum: ObjectType })
  @IsEnum(ObjectType)
  objectType: ObjectType;

  @ApiProperty({ example: 7.5 })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'number' || typeof value === 'string'
      ? parseFloat(String(value))
      : NaN,
  )
  @IsNumber()
  magnitude: number;

  @ApiProperty({ example: 1344, description: 'Distance en années-lumière' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'number' || typeof value === 'string'
      ? parseFloat(String(value))
      : NaN,
  )
  @IsNumber()
  distanceLightYears: number;

  @ApiProperty()
  @IsString()
  @MaxLength(500)
  description: string;

  @ApiProperty({ required: false, description: 'ID du découvreur' })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === '' ? undefined : value,
  )
  @Type(() => Number)
  @IsInt()
  discovererId?: number;

  @ApiProperty({ required: false, description: 'ID du télescope observateur' })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === '' ? undefined : value,
  )
  @Type(() => Number)
  @IsInt()
  telescopeId?: number;

  @ApiProperty({
    required: false,
    type: [Number],
    description: 'IDs des télescopes secondaires (composition)',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => toNumberArray(value))
  @IsInt({ each: true })
  secondaryTelescopeIds?: number[];
}
