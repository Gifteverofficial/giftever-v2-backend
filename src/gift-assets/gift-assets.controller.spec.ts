import { Test, TestingModule } from '@nestjs/testing';
import { GiftAssetsController } from './gift-assets.controller';

describe('GiftAssetsController', () => {
  let controller: GiftAssetsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GiftAssetsController],
    }).compile();

    controller = module.get<GiftAssetsController>(GiftAssetsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
