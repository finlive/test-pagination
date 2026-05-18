import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductCard from "../../components/ProductCard";
import type { Product } from "../../types";

const baseProduct: Product = {
	_id: "abc123",
	name: "Veltra — Classic Sneakers",
	description: "Confort toute la journee.",
	price: 99.99,
	category: "shoes",
	stock: 42,
	createdAt: "2024-01-15T00:00:00.000Z",
};

describe("ProductCard", () => {
	it("displays the product name", () => {
		render(<ProductCard product={baseProduct} />);
		expect(screen.getByText("Veltra — Classic Sneakers")).toBeInTheDocument();
	});

	it("displays the category", () => {
		render(<ProductCard product={baseProduct} />);
		expect(screen.getByText("shoes")).toBeInTheDocument();
	});

	it("displays the price with euro symbol and two decimals", () => {
		render(<ProductCard product={baseProduct} />);
		expect(screen.getByText("99.99 €")).toBeInTheDocument();
	});

	it("pads integer prices to two decimals", () => {
		render(<ProductCard product={{ ...baseProduct, price: 10 }} />);
		expect(screen.getByText("10.00 €")).toBeInTheDocument();
	});

	it("displays the stock count", () => {
		render(<ProductCard product={baseProduct} />);
		expect(screen.getByText("42 en stock")).toBeInTheDocument();
	});

	it("handles zero stock", () => {
		render(<ProductCard product={{ ...baseProduct, stock: 0 }} />);
		expect(screen.getByText("0 en stock")).toBeInTheDocument();
	});
});
