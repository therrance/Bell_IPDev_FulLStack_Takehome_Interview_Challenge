import { Injectable, NotFoundException } from "@nestjs/common";
import productsData from "../data/products.json";
import { Product, ProductQuery } from "./product.model";

@Injectable()
export class ProductsService {
  private readonly products: readonly Product[] = productsData;

  findAll(query: ProductQuery = {}): Product[] {
    const type = query.type?.trim().toLowerCase();
    const search = query.search?.trim().toLowerCase();

    return this.products.filter((product) => {
      const matchesType = !type || product.type.toLowerCase() === type;
      const matchesSearch =
        !search || product.name.toLowerCase().includes(search);
      return matchesType && matchesSearch;
    });
  }

  findById(id: number): Product {
    const product = this.products.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  /** Distinct product types, useful for populating filter controls. */
  getTypes(): string[] {
    return [...new Set(this.products.map((product) => product.type))].sort();
  }
}
