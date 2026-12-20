import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsIn, IsInt, IsBoolean } from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { FilterDto } from '../../shared/filter/filter-dto';
import {
  TelescopeLocation,
  TelescopeSpectrum,
} from '../../common/enum/telecope.enum';

export class TelescopeQueryDto extends FilterDto {
  @ApiProperty({
    required: false,
    enum: TelescopeLocation,
    description: 'Filtrer par localisation',
  })
  @IsOptional()
  @IsEnum(TelescopeLocation)
  telescopeLocation?: TelescopeLocation;

  @ApiProperty({
    required: false,
    enum: TelescopeSpectrum,
    isArray: true,
    description: 'Filtrer par spectre (au moins un des spectres fournis)',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === undefined || value === ''
      ? undefined
      : Array.isArray(value)
        ? value
        : [value],
  )
  @IsEnum(TelescopeSpectrum, { each: true })
  telescopeSpectrums?: TelescopeSpectrum[];

  @ApiProperty({
    required: false,
    description:
      'Filtrer les télescopes amateurs (true) ou professionnels (false)',
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined) return undefined;
    return value === 'true';
  })
  @IsBoolean()
  isAmateur?: boolean;

  @ApiProperty({
    required: false,
    description: "Filtrer par ID d'organisation associée",
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  spaceOrganisationId?: number;

  @ApiProperty({
    required: false,
    enum: ['name', 'createdAt', 'telescopeLocation'],
    description: 'Champ sur lequel trier les résultats',
  })
  @IsOptional()
  @IsIn(['name', 'createdAt', 'telescopeLocation'])
  orderBy?: string;
}
