import { Test, TestingModule } from '@nestjs/testing';
import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { FeedbackRepository } from './feedback.repository';
import { Feedback } from './feedback.entity';
import { FeedbackStatus, FeedbackType } from '../common/enum/feedback.enum';

describe('FeedbackService', () => {
  let service: FeedbackService;
  let repository: jest.Mocked<
    Pick<
      FeedbackRepository,
      'findPaginated' | 'findOneById' | 'createFeedback' | 'saveFeedback'
    >
  >;

  const dto = {
    type: FeedbackType.Bug,
    message: "L'image ne se charge pas.",
  };

  beforeEach(async () => {
    repository = {
      findPaginated: jest.fn(),
      findOneById: jest.fn(),
      createFeedback: jest.fn(),
      saveFeedback: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeedbackService,
        { provide: FeedbackRepository, useValue: repository },
      ],
    }).compile();

    service = module.get(FeedbackService);
  });

  it('saves a feedback with a truncated user agent', async () => {
    await service.createFeedback(dto, 'a'.repeat(600));

    expect(repository.createFeedback).toHaveBeenCalledWith({
      ...dto,
      contact: null,
      pageUrl: null,
      userAgent: 'a'.repeat(500),
    });
  });

  it('ignores a submission that filled the honeypot', async () => {
    await service.createFeedback({ ...dto, website: 'http://spam.test' });

    expect(repository.createFeedback).not.toHaveBeenCalled();
  });

  it('wraps a database error on creation', async () => {
    repository.createFeedback.mockRejectedValue(new Error('db'));

    await expect(service.createFeedback(dto)).rejects.toThrow(
      InternalServerErrorException,
    );
  });

  it('updates the status', async () => {
    const feedback = { id: 'id', status: FeedbackStatus.New } as Feedback;
    repository.findOneById.mockResolvedValue(feedback);
    repository.saveFeedback.mockImplementation((value) =>
      Promise.resolve(value),
    );

    const result = await service.updateStatus('id', FeedbackStatus.Resolved);

    expect(result.status).toBe(FeedbackStatus.Resolved);
  });

  it('throws when the feedback does not exist', async () => {
    repository.findOneById.mockResolvedValue(null);

    await expect(
      service.updateStatus('id', FeedbackStatus.Read),
    ).rejects.toThrow(NotFoundException);
  });
});
