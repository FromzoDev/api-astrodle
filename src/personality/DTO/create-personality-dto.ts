import { ApiProperty } from '@nestjs/swagger';
import { IsPartialDate } from '../../common/utils/partial-date';
import {
  IsString,
  IsEnum,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { Country } from '../../common/enum/country.enum';
import { Profession } from '../../common/enum/profession.enum';

export class createPersonalityDTO {
  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty({ example: '1564-02-15' })
  @IsPartialDate()
  dateOfBirth: string;

  @ApiProperty({ required: false, example: '1642-01-08' })
  @IsOptional()
  @IsPartialDate()
  dateOfDeath?: string;

  @ApiProperty({ enum: Country })
  @IsEnum(Country)
  nationality: Country;

  @ApiProperty({ enum: Profession })
  @IsEnum(Profession)
  profession: Profession;

  @ApiProperty()
  @IsString()
  @MaxLength(500)
  description: string;
}
