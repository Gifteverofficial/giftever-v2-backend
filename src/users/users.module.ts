import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';

import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AddressesController } from './addresses.controller';
import { AddressesService } from './addresses.service';

@Module({
  imports: [
    PrismaModule,
  ],

  controllers: [
  UsersController,
  AddressesController,
],
  providers: [
  UsersService,
  AddressesService,
],
  exports: [
    UsersService,
  ],
})
export class UsersModule {}