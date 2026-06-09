import { Controller, Get, Query } from "@nestjs/common";
import { ProductsService } from "./products.service";
import type { Product } from "./product.model";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(
    @Query("type") type?: string,
    @Query("search") search?: string,
  ): Product[] {
    return this.productsService.findAll({ type, search });
  }

  @Get("types")
  getTypes(): string[] {
    return this.productsService.getTypes();
  }
}
