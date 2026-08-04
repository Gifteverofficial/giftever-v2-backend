import {
  IsBoolean,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

import {
  ProductCategory,
  ProductStatus,
  ProductType,
  ProductVisibility,
} from '@prisma/client';
export class QueryAdminProductsDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
@IsEnum(ProductCategory)
category?: ProductCategory;
  
  @IsOptional()
  @IsEnum(ProductType)
  type?: ProductType;

  @IsOptional()
  @IsEnum(ProductStatus)
  status?: ProductStatus;

  @IsOptional()
  @IsEnum(ProductVisibility)
  visibility?: ProductVisibility;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  deleted?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit = 10;
@IsOptional()
@IsIn([
  'displayOrder',
  'createdAt',
  'updatedAt',
  'name',
  'price',
])
sortBy:
  | 'displayOrder'
  | 'createdAt'
  | 'updatedAt'
  | 'name'
  | 'price' = 'displayOrder';

@IsOptional()
@IsIn(['asc', 'desc'])
sortOrder: 'asc' | 'desc' = 'asc';
}

