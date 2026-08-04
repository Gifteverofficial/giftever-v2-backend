import {
  Controller,
  Get,
  Query,
  Param,
} from '@nestjs/common';

import { ProductsService } from './products.service';

import { QueryProductsDto } from './dto/query-products.dto';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
  ) {}

@Get()
async findAll(
  @Query() query: QueryProductsDto,
) {
  return this.productsService.findAll(
    query,
  );
}
@Get('featured')
findFeatured() {
  return this.productsService.findFeatured();
}
@Get(':slug')
findBySlug(
  @Param('slug') slug: string,
) {
  return this.productsService.findBySlug(slug);
}

}