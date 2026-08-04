import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';

import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { AdminProductsController } from './controllers/admin-products/admin-products.controller';

@Module({
  imports: [
    PrismaModule,
  ],

  controllers: [
    ProductsController,
    AdminProductsController,
  ],

  providers: [
    ProductsService,
  ],

  exports: [
    ProductsService,
  ],
})
export class ProductsModule {}