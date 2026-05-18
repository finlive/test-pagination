import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Filters from "../../components/Filters";

function makeProps(overrides: Partial<Parameters<typeof Filters>[0]> = {}) {
	return {
		search: "",
		category: "",
		sort: "createdAt",
		order: "desc",
		onSearchChange: vi.fn(),
		onCategoryChange: vi.fn(),
		onSortChange: vi.fn(),
		onOrderChange: vi.fn(),
		...overrides,
	};
}

describe("Filters", () => {
	it("renders a search input and three select dropdowns", () => {
		render(<Filters {...makeProps()} />);
		expect(screen.getByPlaceholderText("Rechercher...")).toBeInTheDocument();
		expect(screen.getAllByRole("combobox")).toHaveLength(3);
	});

	it("reflects the controlled search value", () => {
		render(<Filters {...makeProps({ search: "Veltra" })} />);
		expect(screen.getByPlaceholderText("Rechercher...")).toHaveValue("Veltra");
	});

	it("calls onSearchChange when typing", async () => {
		const onSearchChange = vi.fn();
		render(<Filters {...makeProps({ onSearchChange })} />);
		const input = screen.getByPlaceholderText("Rechercher...");
		await userEvent.type(input, "shoes");
		expect(onSearchChange).toHaveBeenCalled();
	});

	it("renders all category options", () => {
		render(<Filters {...makeProps()} />);
		expect(screen.getByRole("option", { name: "Toutes catégories" })).toBeInTheDocument();
		expect(screen.getByRole("option", { name: "Chaussures" })).toBeInTheDocument();
		expect(screen.getByRole("option", { name: "Vêtements" })).toBeInTheDocument();
		expect(screen.getByRole("option", { name: "Accessoires" })).toBeInTheDocument();
		expect(screen.getByRole("option", { name: "Sacs" })).toBeInTheDocument();
	});

	it("reflects the controlled category value", () => {
		render(<Filters {...makeProps({ category: "shoes" })} />);
		const [categorySelect] = screen.getAllByRole("combobox");
		expect(categorySelect).toHaveValue("shoes");
	});

	it("reflects the controlled sort and order values", () => {
		render(<Filters {...makeProps({ sort: "price", order: "asc" })} />);
		const [, sortSelect, orderSelect] = screen.getAllByRole("combobox");
		expect(sortSelect).toHaveValue("price");
		expect(orderSelect).toHaveValue("asc");
	});

	it("calls onCategoryChange with the new value", async () => {
		const onCategoryChange = vi.fn();
		render(<Filters {...makeProps({ onCategoryChange })} />);
		const [categorySelect] = screen.getAllByRole("combobox");
		await userEvent.selectOptions(categorySelect, "shoes");
		expect(onCategoryChange).toHaveBeenCalledWith("shoes");
	});

	it("calls onSortChange with the new value", async () => {
		const onSortChange = vi.fn();
		render(<Filters {...makeProps({ onSortChange })} />);
		const [, sortSelect] = screen.getAllByRole("combobox");
		await userEvent.selectOptions(sortSelect, "price");
		expect(onSortChange).toHaveBeenCalledWith("price");
	});

	it("calls onOrderChange with the new value", async () => {
		const onOrderChange = vi.fn();
		render(<Filters {...makeProps({ onOrderChange })} />);
		const [, , orderSelect] = screen.getAllByRole("combobox");
		await userEvent.selectOptions(orderSelect, "asc");
		expect(onOrderChange).toHaveBeenCalledWith("asc");
	});
});
