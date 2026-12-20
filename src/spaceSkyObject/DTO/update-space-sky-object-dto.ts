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

export class updateSpaceSkyObjectDTO {
  @ApiProperty({ required: false })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === '' ? undefined : value,
  )
  @IsString()
  name?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === '' ? undefined : value,
  )
  @IsString()
  constellationName?: string;

  @ApiProperty({ required: false, example: '1610-11-26' })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === '' ? undefined : value,
  )
  @IsPartialDate()
  discoveryDate?: string;

  @ApiProperty({ required: false, enum: ObjectType })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === '' ? undefined : value,
  )
  @IsEnum(ObjectType)
  objectType?: ObjectType;

  @ApiProperty({ required: false, example: 7.5 })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (value === '') return undefined;
    return typeof value === 'number' || typeof value === 'string'
      ? parseFloat(String(value))
      : NaN;
  })
  @IsNumber()
  magnitude?: number;

  @ApiProperty({ required: false, example: 1344 })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (value === '') return undefined;
    return typeof value === 'number' || typeof value === 'string'
      ? parseFloat(String(value))
      : NaN;
  })
  @IsNumber()
  distanceLightYears?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === '' ? undefined : value,
  )
  @IsString()
  @MaxLength(500)
  description?: string;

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
    description:
      'IDs des télescopes secondaires. Absent = inchangé, vide = tous retirés',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => toNumberArray(value))
  @IsInt({ each: true })
  secondaryTelescopeIds?: number[];
}
