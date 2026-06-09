import { Test, TestingModule } from "@nestjs/testing";
import { ProductsService } from "./products.service";
import { NotFoundException } from "@nestjs/common";
import { describe, it, expect, beforeEach } from "vitest";

describe("ProductsService", () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("findAll", () => {
    it("returns every product when no filters are supplied", () => {
      expect(service.findAll()).toHaveLength(10);
    });

    it("filters by type case-insensitively", () => {
      const result = service.findAll({ type: "books" });
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((p) => p.type === "Books")).toBe(true);
    });

    it("filters by a partial, case-insensitive search term", () => {
      const result = service.findAll({ search: "KEY" });
      expect(result.map((p) => p.name)).toContain("Mechanical Keyboard");
      expect(result.every((p) => p.name.toLowerCase().includes("key"))).toBe(
        true,
      );
    });

    it("combines type and search filters", () => {
      const result = service.findAll({ type: "Books", search: "clean" });
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe("Clean Code");
    });

    it("returns an empty array when nothing matches", () => {
      expect(service.findAll({ search: "nonexistent-xyz" })).toEqual([]);
    });
  });

  describe("findById", () => {
    it("returns the matching product", () => {
      expect(service.findById(1).name).toBe("Wireless Headphones");
    });

    it("throws NotFoundException for an unknown id", () => {
      expect(() => service.findById(999)).toThrow(NotFoundException);
    });
  });

  describe("getTypes", () => {
    it("returns distinct, sorted product types", () => {
      expect(service.getTypes()).toEqual(["Books", "Clothing", "Electronics"]);
    });
  });
});
