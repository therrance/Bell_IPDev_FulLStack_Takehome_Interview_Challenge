import { Test, TestingModule } from "@nestjs/testing";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { describe, it, expect, beforeEach } from "vitest";
import { WishlistService } from "./wishlist.service";
import { ProductsService } from "../products/products.service";

describe("WishlistService", () => {
  let service: WishlistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WishlistService, ProductsService],
    }).compile();

    service = module.get<WishlistService>(WishlistService);
  });

  describe("add", () => {
    it("adds a product and returns it", () => {
      const product = service.add(1);
      expect(product.id).toBe(1);
      expect(service.findAll()).toHaveLength(1);
    });

    it("throws NotFoundException for an unknown product", () => {
      expect(() => service.add(999)).toThrow(NotFoundException);
    });

    it("throws ConflictException when adding a duplicate", () => {
      service.add(1);
      expect(() => service.add(1)).toThrow(ConflictException);
      expect(service.findAll()).toHaveLength(1);
    });
  });

  describe("findAll", () => {
    it("returns hydrated products in insertion order", () => {
      service.add(3);
      service.add(1);
      expect(service.findAll().map((p) => p.id)).toEqual([3, 1]);
    });
  });

  describe("remove", () => {
    it("removes a wishlisted product", () => {
      service.add(1);
      service.remove(1);
      expect(service.findAll()).toEqual([]);
    });

    it("throws NotFoundException when the product is not wishlisted", () => {
      expect(() => service.remove(1)).toThrow(NotFoundException);
    });
  });
});
