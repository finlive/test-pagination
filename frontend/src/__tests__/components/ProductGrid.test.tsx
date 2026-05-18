import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductGrid from "../../components/ProductGrid";
import type { Product } from "../../types";

function product(id: string, name: string, overrides: Partial<Product> = {}): Product {
	return {
		_id: id,
		name,
		description: "",
		price: 10,
		category: "shoes",
		stock: 1,
		createdAt: "",
		...overrides,
	};
}

describe("ProductGrid", () => {
	it("renders one card per product", () => {
		const products = [
			product("1", "Alpha"),
			product("2", "Bravo"),
			product("3", "Charlie"),
		];
		render(<ProductGrid products={products} />);
		expect(screen.getByText("Alpha")).toBeInTheDocument();
		expect(screen.getByText("Bravo")).toBeInTheDocument();
		expect(screen.getByText("Charlie")).toBeInTheDocument();
	});

	it("renders an empty grid when given no products", () => {
		const { container } = render(<ProductGrid products={[]} />);
		const grid = container.firstElementChild;
		expect(grid).not.toBeNull();
		expect(grid?.children.length).toBe(0);
	});

	it("renders distinct cards for products with the same name (keyed by _id)", () => {
		const products = [product("1", "Same"), product("2", "Same")];
		render(<ProductGrid products={products} />);
		expect(screen.getAllByText("Same")).toHaveLength(2);
	});
});
