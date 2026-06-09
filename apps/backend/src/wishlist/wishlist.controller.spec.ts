import { Test, TestingModule } from "@nestjs/testing";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { describe, it, expect, beforeEach } from "vitest";
import { WishlistController } from "./wishlist.controller";
import { WishlistService } from "./wishlist.service";
import { ProductsService } from "../products/products.service";

describe("WishlistController", () => {
  let controller: WishlistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WishlistController],
      providers: [WishlistService, ProductsService],
    }).compile();

    controller = module.get<WishlistController>(WishlistController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("adds a product to the wishlist and lists it", () => {
    const added = controller.add({ productId: 2 });
    expect(added.id).toBe(2);
    expect(controller.findAll().map((p) => p.id)).toEqual([2]);
  });

  it("rejects duplicates with a conflict", () => {
    controller.add({ productId: 2 });
    expect(() => controller.add({ productId: 2 })).toThrow(ConflictException);
  });

  it("removes a product from the wishlist", () => {
    controller.add({ productId: 2 });
    controller.remove(2);
    expect(controller.findAll()).toEqual([]);
  });

  it("throws NotFoundException when removing a product that is absent", () => {
    expect(() => controller.remove(2)).toThrow(NotFoundException);
  });
});
