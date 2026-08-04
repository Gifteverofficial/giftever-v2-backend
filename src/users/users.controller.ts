import {
  Controller,
  Get,
  Patch,
  Body,
  UseGuards,
} from '@nestjs/common';

import { UsersService } from './users.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Get('me')
  async getProfile(
    @CurrentUser() user: JwtPayload
  ) {
    return this.usersService.getProfile(user.sub);
  }

 @Patch('me')
async updateProfile(
  @CurrentUser() user: JwtPayload,
  @Body() updateProfileDto: UpdateProfileDto,
) {
  return this.usersService.updateProfile(
    user.sub,
    updateProfileDto,
  );
}

@Patch('change-password')
async changePassword(
  @CurrentUser() user: JwtPayload,
  @Body() changePasswordDto: ChangePasswordDto,
) {
  return this.usersService.changePassword(
    user.sub,
    changePasswordDto,
  );
}
}