import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { GiftAssetsController } from './gift-assets.controller';
import { GiftAssetsService } from './gift-assets.service';

@Module({
  imports: [PrismaModule],
  controllers: [GiftAssetsController],
  providers: [GiftAssetsService],
  exports: [GiftAssetsService],
})
export class GiftAssetsModule {}