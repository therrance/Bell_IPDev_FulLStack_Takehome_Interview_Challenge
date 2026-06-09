import { Test, TestingModule } from "@nestjs/testing";
import { ProductsController } from "./products.controller";
import { ProductsService } from "./products.service";
import { describe, it, expect, beforeEach } from "vitest";

describe("ProductsController", () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [ProductsService],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  it("returns all products by default", () => {
    expect(controller.findAll()).toHaveLength(10);
  });

  it("passes type and search filters through to the service", () => {
    const result = controller.findAll("Books", "clean");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Clean Code");
  });

  it("exposes the distinct product types", () => {
    expect(controller.getTypes()).toEqual(["Books", "Clothing", "Electronics"]);
  });
});
