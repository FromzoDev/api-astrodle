import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { Feedback } from './feedback.entity';
import { PaginationService } from '../shared/pagination/pagination.service';
import { PaginationResult } from '../shared/pagination/pagination.interface';
import { FilterService } from '../shared/filter/filter.service';
import { FeedbackQueryDto } from './DTO/feedback-query-dto';

@Injectable()
export class FeedbackRepository {
  constructor(
    @InjectRepository(Feedback)
    private readonly feedbackRepository: Repository<Feedback>,
    private readonly paginationService: PaginationService,
    private readonly filterService: FilterService,
  ) {}

  async findPaginated(
    options: FeedbackQueryDto,
  ): Promise<PaginationResult<Feedback>> {
    let queryBuilder = this.feedbackRepository.createQueryBuilder('feedback');

    queryBuilder = this.filterService.applySearch(
      queryBuilder,
      options.search,
      ['feedback.message', 'feedback.contact'],
    );
    queryBuilder = this.filterService.applyExactFilter(
      queryBuilder,
      options.type,
      'feedback.type',
    );
    queryBuilder = this.filterService.applyExactFilter(
      queryBuilder,
      options.status,
      'feedback.status',
    );
    queryBuilder = this.filterService.applyOrderFilter(
      queryBuilder,
      'feedback.createdAt',
      options.orderDirection ?? 'DESC',
    );

    return this.paginationService.paginate(queryBuilder, options);
  }

  async findOneById(id: string): Promise<Feedback | null> {
    return this.feedbackRepository.findOneBy({ id });
  }

  async createFeedback(data: Partial<Feedback>): Promise<Feedback> {
    return this.feedbackRepository.save(this.feedbackRepository.create(data));
  }

  async deleteCreatedBefore(date: Date): Promise<number> {
    const result = await this.feedbackRepository.delete({
      createdAt: LessThan(date),
    });
    return result.affected ?? 0;
  }

  async saveFeedback(feedback: Feedback): Promise<Feedback> {
    return this.feedbackRepository.save(feedback);
  }
}
