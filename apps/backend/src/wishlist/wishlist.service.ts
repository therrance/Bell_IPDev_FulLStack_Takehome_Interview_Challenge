import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { ProductsService } from "../products/products.service";
import { Product } from "../products/product.model";

/**
 * In-memory wishlist store. Insertion order is preserved so the wishlist
 * reads back in the order items were added. State is process-local and
 * resets on restart, which is acceptable for this exercise.
 */
@Injectable()
export class WishlistService {
  private readonly productIds = new Set<number>();

  constructor(private readonly productsService: ProductsService) {}

  add(productId: number): Product {
    // Throws NotFoundException if the product does not exist.
    const product = this.productsService.findById(productId);

    if (this.productIds.has(productId)) {
      throw new ConflictException(
        `Product with id ${productId} is already in the wishlist`,
      );
    }

    this.productIds.add(productId);
    return product;
  }

  remove(productId: number): void {
    if (!this.productIds.delete(productId)) {
      throw new NotFoundException(
        `Product with id ${productId} is not in the wishlist`,
      );
    }
  }

  findAll(): Product[] {
    return [...this.productIds].map((id) => this.productsService.findById(id));
  }
}
