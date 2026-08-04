import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { QueryAdminProductsDto } from './dto/query-admin-products.dto';

import {
  ProductStatus,
  ProductVisibility,
} from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

private buildAdminProductWhereClause(
  query: QueryAdminProductsDto,
) {
  const {
    search,
    category,
    type,
    status,
    visibility,
    featured,
    deleted,
  } = query;

  return {
    ...(search?.trim() && {
      OR: [
        {
          name: {
            contains: search.trim(),
            mode: 'insensitive' as const,
          },
        },
        {
          shortDescription: {
            contains: search.trim(),
            mode: 'insensitive' as const,
          },
        },
      ],
    }),

    ...(category && { category }),
    ...(type && { type }),
    ...(status && { status }),
    ...(visibility && { visibility }),

    ...(featured !== undefined && {
      featured,
    }),

    ...(deleted !== undefined && {
      deletedAt: deleted ? { not: null } : null,
    }),
  };
}
private buildPublicProductWhereClause(
  query: QueryProductsDto,
) {
  const {
    search,
    category,
    type,
  } = query;

  return {
    status: ProductStatus.ACTIVE,
    visibility: ProductVisibility.PUBLIC,
    deletedAt: null,

    ...(search?.trim() && {
      OR: [
        {
          name: {
            contains: search.trim(),
            mode: 'insensitive' as const,
          },
        },
        {
          shortDescription: {
            contains: search.trim(),
            mode: 'insensitive' as const,
          },
        },
      ],
    }),

    ...(category && { category }),
    ...(type && { type }),
  };
}
async create(
  createProductDto: CreateProductDto,
) {
  const product = await this.prisma.product.create({
    data: {
      ...createProductDto,
    },
  });

  return {
    success: true,
    message: 'Product created successfully.',
    data: product,
  };
}
async findAll(
  query: QueryProductsDto,
) {
  const {
    page = 1,
    limit = 10,
    sortBy = 'displayOrder',
    sortOrder = 'asc',
  } = query;
  const where = this.buildPublicProductWhereClause(query);
const total = await this.prisma.product.count({
  where,
});

  const products = await this.prisma.product.findMany({
    where,
          
    orderBy: {
      [sortBy]: sortOrder,
    },

    skip: (page - 1) * limit,

    take: limit,
  });

 return {
  success: true,
  data: products,
  pagination: {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    hasNextPage: page * limit < total,
    hasPreviousPage: page > 1,
  },
};
}

async findBySlug(slug: string) {
  const product = await this.prisma.product.findFirst({
    where: {
      slug,
      deletedAt: null,
    },
  });

  if (!product) {
    throw new NotFoundException('Product not found.');
  }

  return {
  success: true,
  data: product,
};
}
async update(
  id: string,
  updateProductDto: UpdateProductDto,
) {
  const existingProduct =
    await this.prisma.product.findUnique({
      where: { id },
    });

  if (!existingProduct) {
    throw new NotFoundException(
      'Product not found.',
    );
  }

  const updatedProduct =
    await this.prisma.product.update({
      where: { id },
      data: {
        ...updateProductDto,
      },
    });

  return {
    success: true,
    message: 'Product updated successfully.',
    data: updatedProduct,
  };
}
async remove(id: string) {
  const product = await this.prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException('Product not found.');
  }

  await this.prisma.product.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });

  return {
    success: true,
    message: 'Product deleted successfully.',
  };
}
async findFeatured() {
  const products = await this.prisma.product.findMany({
    where: {
      featured: true,
      status: ProductStatus.ACTIVE,
      visibility: ProductVisibility.PUBLIC,
      deletedAt: null,
    },
    orderBy: {
      displayOrder: 'asc',
    },
  });

  return {
    success: true,
    data: products,
  };
}
async restore(id: string) {
  const product = await this.prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException('Product not found.');
  }

  const restoredProduct =
    await this.prisma.product.update({
      where: { id },
      data: {
        deletedAt: null,
      },
    });

  return {
    success: true,
    message: 'Product restored successfully.',
    data: restoredProduct,
  };
}

async findAllAdmin(
  query: QueryAdminProductsDto,
) {
  const {
    search,
    category,
    type,
    status,
    visibility,
    featured,
    deleted,
    page = 1,
limit = 10,
sortBy = 'displayOrder',
sortOrder = 'asc',
  } = query;

  const where = this.buildAdminProductWhereClause(query);

  const [total, products] = await Promise.all([
  this.prisma.product.count({
    where,
  }),

  this.prisma.product.findMany({
    where,
    skip: (page - 1) * limit,
    take: limit,
    orderBy: {
  [sortBy]: sortOrder,
},
  }),
]);

  return {
    success: true,
    data: products,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}
async findOneAdmin(id: string) {
  const product = await this.prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    throw new NotFoundException('Product not found.');
  }

  return {
    success: true,
    data: product,
  };
}
}