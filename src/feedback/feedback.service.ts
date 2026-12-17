import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Feedback } from './feedback.entity';
import { FeedbackRepository } from './feedback.repository';
import { CreateFeedbackDto } from './DTO/create-feedback-dto';
import { FeedbackQueryDto } from './DTO/feedback-query-dto';
import { PaginationResult } from '../shared/pagination/pagination.interface';
import { FeedbackStatus } from '../common/enum/feedback.enum';
import { ErrorMessage } from '../common/enum/error.enum';

@Injectable()
export class FeedbackService {
  constructor(private readonly feedbackRepository: FeedbackRepository) {}

  async createFeedback(
    dto: CreateFeedbackDto,
    userAgent?: string,
  ): Promise<void> {
    if (dto.website) return;

    try {
      await this.feedbackRepository.createFeedback({
        type: dto.type,
        message: dto.message,
        contact: dto.contact ?? null,
        pageUrl: dto.pageUrl ?? null,
        userAgent: userAgent?.slice(0, 500) ?? null,
      });
    } catch {
      throw new InternalServerErrorException(ErrorMessage.GLOBAL_ERROR_MESSAGE);
    }
  }

  async findPaginated(
    options: FeedbackQueryDto,
  ): Promise<PaginationResult<Feedback>> {
    try {
      return await this.feedbackRepository.findPaginated(options);
    } catch {
      throw new InternalServerErrorException(ErrorMessage.GLOBAL_ERROR_MESSAGE);
    }
  }

  async updateStatus(id: string, status: FeedbackStatus): Promise<Feedback> {
    try {
      const feedback = await this.feedbackRepository.findOneById(id);

      if (!feedback) {
        throw new NotFoundException(ErrorMessage.GLOBAL_NOT_FOUND_MESSAGE);
      }

      return await this.feedbackRepository.saveFeedback({
        ...feedback,
        status,
      });
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException(ErrorMessage.UPDATE_ERROR_MESSAGE);
    }
  }
}
