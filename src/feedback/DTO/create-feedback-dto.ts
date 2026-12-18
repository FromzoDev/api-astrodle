import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { FeedbackType } from '../../common/enum/feedback.enum';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateFeedbackDto {
  @ApiProperty({ enum: FeedbackType })
  @IsEnum(FeedbackType)
  type: FeedbackType;

  @ApiProperty({ minLength: 10, maxLength: 2000 })
  @Transform(trim)
  @IsString()
  @MinLength(10, {
    message: 'Le message doit contenir au moins 10 caractères.',
  })
  @MaxLength(2000, {
    message: 'Le message ne peut pas dépasser 2000 caractères.',
  })
  message: string;

  @ApiProperty({ required: false, description: 'Email de contact' })
  @IsOptional()
  @IsEmail({}, { message: "L'adresse email est invalide." })
  @MaxLength(254)
  contact?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  pageUrl?: string;

  @ApiProperty({
    required: false,
    description: 'Champ piège anti-spam, doit rester vide',
  })
  @IsOptional()
  @IsString()
  website?: string;
}
