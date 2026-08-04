import { Test, TestingModule } from '@nestjs/testing';
import { GiftAssetsService } from './gift-assets.service';

describe('GiftAssetsService', () => {
  let service: GiftAssetsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GiftAssetsService],
    }).compile();

    service = module.get<GiftAssetsService>(GiftAssetsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
