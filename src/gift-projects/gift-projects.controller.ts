import {
  Body,
  Controller,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { GiftProjectsService } from './gift-projects.service';
import { CreateGiftProjectDto } from './dto/create-gift-project.dto';
import { UpdateGiftProjectDto } from './dto/update-gift-project.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('gift-projects')
export class GiftProjectsController {
  constructor(
    private readonly giftProjectsService: GiftProjectsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @CurrentUser() user: any,
    @Body() createGiftProjectDto: CreateGiftProjectDto,
  ) {
    return this.giftProjectsService.create(
      createGiftProjectDto,
      user.sub,
    );
  }
  @UseGuards(JwtAuthGuard)
@Patch(':id')
update(
  @CurrentUser() user: any,
  @Param('id') id: string,
  @Body() updateGiftProjectDto: UpdateGiftProjectDto,
) {
  return this.giftProjectsService.update(
    id,
    user.sub,
    updateGiftProjectDto,
  );
}
}