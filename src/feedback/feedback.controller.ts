import {
  Body,
  Controller,
  Get,
  Headers,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { FeedbackService } from './feedback.service';
import { Feedback } from './feedback.entity';
import { CreateFeedbackDto } from './DTO/create-feedback-dto';
import { FeedbackQueryDto } from './DTO/feedback-query-dto';
import { UpdateFeedbackDto } from './DTO/update-feedback-dto';
import {
  ApiResponse,
  PaginatedApiResponse,
} from '../common/interfaces/response.interface';
import { SuccessMessage } from '../common/enum/success.enum';
import { Auth } from '../common/decorators/auth.decorator';
import { Public } from '../common/decorators/public.decorator';
import { Role } from '../common/enum/roles.enum';
import { CustomThrottlerGuard } from '../common/guards/throttler.guard';

@ApiBearerAuth('JWT-auth')
@Controller('feedback')
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Throttle({ default: { limit: 5, ttl: 3600000 } })
  @UseGuards(CustomThrottlerGuard)
  @Public()
  @Post()
  async createFeedback(
    @Body() dto: CreateFeedbackDto,
    @Headers('user-agent') userAgent?: string,
  ): Promise<ApiResponse<null>> {
    await this.feedbackService.createFeedback(dto, userAgent);

    return {
      code: HttpStatus.CREATED,
      message: SuccessMessage.FEEDBACK_CREATED,
      data: null,
    };
  }

  @Auth(Role.Moderator)
  @Get()
  async getFeedbacksPaginated(
    @Query() queryDto: FeedbackQueryDto,
  ): Promise<PaginatedApiResponse<Feedback>> {
    const result = await this.feedbackService.findPaginated(queryDto);

    return {
      code: HttpStatus.OK,
      message: SuccessMessage.FEEDBACK_FETCHED_ALL,
      data: result.items,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        lastPage: result.lastPage,
      },
    };
  }

  @Auth(Role.Moderator)
  @Patch('/:id')
  async updateFeedbackStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateFeedbackDto,
  ): Promise<ApiResponse<Feedback>> {
    const data = await this.feedbackService.updateStatus(id, dto.status);

    return {
      code: HttpStatus.OK,
      message: SuccessMessage.FEEDBACK_UPDATED,
      data,
    };
  }
}
