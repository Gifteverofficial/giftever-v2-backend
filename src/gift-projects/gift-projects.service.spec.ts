import { Test, TestingModule } from '@nestjs/testing';
import { GiftProjectsService } from './gift-projects.service';

describe('GiftProjectsService', () => {
  let service: GiftProjectsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GiftProjectsService],
    }).compile();

    service = module.get<GiftProjectsService>(GiftProjectsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
