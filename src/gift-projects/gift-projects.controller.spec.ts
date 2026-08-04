import { Test, TestingModule } from '@nestjs/testing';
import { GiftProjectsController } from './gift-projects.controller';

describe('GiftProjectsController', () => {
  let controller: GiftProjectsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GiftProjectsController],
    }).compile();

    controller = module.get<GiftProjectsController>(GiftProjectsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
