import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { FilterDto } from '../../shared/filter/filter-dto';
import { FeedbackStatus, FeedbackType } from '../../common/enum/feedback.enum';

export class FeedbackQueryDto extends FilterDto {
  @ApiProperty({ required: false, enum: FeedbackType })
  @IsOptional()
  @IsEnum(FeedbackType)
  type?: FeedbackType;

  @ApiProperty({ required: false, enum: FeedbackStatus })
  @IsOptional()
  @IsEnum(FeedbackStatus)
  status?: FeedbackStatus;
}
