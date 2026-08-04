import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { PasswordUtil } from '../common/utils/password.util';
import { InvalidCredentialsException } from '../common/exceptions/auth.exceptions';
@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        addresses: true,
      },
    });

    return {
      success: true,
      data: user,
    };
  }

  async updateProfile(
  userId: string,
  updateProfileDto: UpdateProfileDto,
) {
  const user = await this.prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      ...updateProfileDto,
    },
  });

  return {
    success: true,
    message: 'Profile updated successfully.',
    data: user,
  };
}
async changePassword(
  userId: string,
  changePasswordDto: ChangePasswordDto,
) {
  const user = await this.prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new InvalidCredentialsException();
  }

  const passwordMatched =
    await PasswordUtil.compare(
      changePasswordDto.currentPassword,
      user.password,
    );

  if (!passwordMatched) {
    throw new InvalidCredentialsException();
  }

  const hashedPassword =
    await PasswordUtil.hash(
      changePasswordDto.newPassword,
    );

  await this.prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      password: hashedPassword,
    },
  });

  return {
    success: true,
    message: 'Password changed successfully.',
  };
}
}