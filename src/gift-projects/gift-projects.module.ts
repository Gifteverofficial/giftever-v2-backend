import { Module } from '@nestjs/common';
import { GiftProjectsService } from './gift-projects.service';
import { GiftProjectsController } from './gift-projects.controller';

@Module({
  providers: [GiftProjectsService],
  controllers: [GiftProjectsController]
})
export class GiftProjectsModule {}
