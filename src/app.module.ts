import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { validationSchema } from './config/config.validation';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { GiftProjectsModule } from './gift-projects/gift-projects.module';
import { GiftAssetsModule } from './gift-assets/gift-assets.module';
@Module({
  imports: [
   ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: '.env',
  validationSchema,
}),

    PrismaModule,
    AuthModule,
    UsersModule,
     ProductsModule,
     GiftProjectsModule,
     GiftAssetsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}