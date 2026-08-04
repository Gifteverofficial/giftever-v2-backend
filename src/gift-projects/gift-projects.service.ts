import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGiftProjectDto } from './dto/create-gift-project.dto';
import { UpdateGiftProjectDto } from './dto/update-gift-project.dto';

@Injectable()
export class GiftProjectsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    createGiftProjectDto: CreateGiftProjectDto,
    userId: string,
  ) {
    const product =
      await this.prisma.product.findUnique({
        where: {
          id: createGiftProjectDto.productId,
        },
      });

    if (!product) {
      throw new NotFoundException(
        'Product not found.',
      );
    }

    const giftProject =
      await this.prisma.giftProject.create({
        data: {
          userId,
          productId:
            createGiftProjectDto.productId,
          senderName:
            createGiftProjectDto.senderName,
          receiverName:
            createGiftProjectDto.receiverName,
          shareSlug: randomUUID(),
        },
      });

    return {
      success: true,
      message:
        'Gift project draft created successfully.',
      data: giftProject,
    };
  }
  async update(
  id: string,
  userId: string,
  updateGiftProjectDto: UpdateGiftProjectDto,
) {
  const giftProject =
    await this.prisma.giftProject.findFirst({
      where: {
        id,
        userId,
        deletedAt: null,
      },
    });

  if (!giftProject) {
    throw new NotFoundException(
      'Gift project not found.',
    );
  }

  const updatedGiftProject =
    await this.prisma.giftProject.update({
      where: {
        id,
      },
      data: {
        ...updateGiftProjectDto,
      },
    });

  return {
    success: true,
    message:
      'Gift project updated successfully.',
    data: updatedGiftProject,
  };
}
}