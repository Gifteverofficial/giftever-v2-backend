import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import {
  AddressNotFoundException,
} from '../common/exceptions/address.exceptions';
@Injectable()
export class AddressesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    userId: string,
    dto: CreateAddressDto,
  ) {
    if (dto.isDefault) {
      await this.prisma.address.updateMany({
        where: {
          userId,
        },
        data: {
          isDefault: false,
        },
      });
    }

    const address = await this.prisma.address.create({
      data: {
        userId,
        ...dto,
      },
    });

    return {
      success: true,
      message: 'Address created successfully.',
      data: address,
    };
  }

  async findAll(userId: string) {
    const addresses =
      await this.prisma.address.findMany({
        where: {
          userId,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

    return {
      success: true,
      data: addresses,
    };
  }

 async update(
  id: string,
  userId: string,
  dto: UpdateAddressDto,
) {
  const existingAddress =
    await this.prisma.address.findFirst({
      where: {
        id,
        userId,
      },
    });

  if (!existingAddress) {
  throw new AddressNotFoundException();
}
  if (dto.isDefault) {
    await this.prisma.address.updateMany({
      where: {
        userId,
      },
      data: {
        isDefault: false,
      },
    });
  }

  const address =
    await this.prisma.address.update({
      where: {
        id,
      },
      data: {
        ...dto,
      },
    });

  return {
    success: true,
    message: 'Address updated successfully.',
    data: address,
  };
}
async remove(
  id: string,
  userId: string,
) {
  const existingAddress =
    await this.prisma.address.findFirst({
      where: {
        id,
        userId,
      },
    });

  if (!existingAddress) {
    throw new AddressNotFoundException();
  }

  await this.prisma.address.delete({
    where: {
      id,
    },
  });

  return {
    success: true,
    message: 'Address deleted successfully.',
  };
}
}