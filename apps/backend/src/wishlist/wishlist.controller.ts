import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from "@nestjs/common";
import { WishlistService } from "./wishlist.service";
import { AddToWishlistDto } from "./dto/add-to-wishlist.dto";
import type { Product } from "../products/product.model";

@Controller("wishlist")
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  findAll(): Product[] {
    return this.wishlistService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  add(@Body() dto: AddToWishlistDto): Product {
    return this.wishlistService.add(dto.productId);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param("id", ParseIntPipe) id: number): void {
    this.wishlistService.remove(id);
  }
}
