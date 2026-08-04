import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { ProductsService } from '../../products.service';
import { CreateProductDto } from '../../dto/create-product.dto';
import { UpdateProductDto } from '../../dto/update-product.dto';

import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { QueryAdminProductsDto } from '../../dto/query-admin-products.dto';


@Controller('admin/products')
export class AdminProductsController { 
    constructor(
  private readonly productsService: ProductsService,
) {}
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Post()
create(
  @Body() createProductDto: CreateProductDto,
) {
  return this.productsService.create(
    createProductDto,
  );
}
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Patch(':id')
update(
  @Param('id') id: string,
  @Body() updateProductDto: UpdateProductDto,
) {
  return this.productsService.update(
    id,
    updateProductDto,
  );
}
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Delete(':id')
remove(
  @Param('id') id: string,
) {
  return this.productsService.remove(id);
}
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Patch(':id/restore')
restore(
  @Param('id') id: string,
) {
  return this.productsService.restore(id);
}
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Get()
findAllAdmin(
  @Query() query: QueryAdminProductsDto,
) {
  return this.productsService.findAllAdmin(query);
}
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Get(':id')
findOneAdmin(
  @Param('id') id: string,
) {
  return this.productsService.findOneAdmin(id);
}
}
 