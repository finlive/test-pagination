import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Pagination from "../../components/Pagination";
import type { PaginationInfo } from "../../types";

function makePagination(overrides: Partial<PaginationInfo> = {}): PaginationInfo {
	const page = overrides.page ?? 1;
	const totalPages = overrides.totalPages ?? 10;
	return {
		page,
		limit: 10,
		total: totalPages * 10,
		totalPages,
		hasNext: page < totalPages,
		hasPrev: page > 1,
		...overrides,
	};
}

describe("Pagination", () => {
	it("disables the previous button on the first page", () => {
		render(
			<Pagination pagination={makePagination({ page: 1 })} onPageChange={vi.fn()} />
		);
		expect(screen.getByRole("button", { name: /Précédent/ })).toBeDisabled();
	});

	it("disables the next button on the last page", () => {
		render(
			<Pagination
				pagination={makePagination({ page: 10, totalPages: 10 })}
				onPageChange={vi.fn()}
			/>
		);
		expect(screen.getByRole("button", { name: /Suivant/ })).toBeDisabled();
	});

	it("marks the current page button as active", () => {
		render(
			<Pagination pagination={makePagination({ page: 5 })} onPageChange={vi.fn()} />
		);
		expect(screen.getByRole("button", { name: "5" })).toHaveClass("bg-blue-600");
	});

	it("calls onPageChange when a page number is clicked", async () => {
		const onPageChange = vi.fn();
		render(
			<Pagination pagination={makePagination({ page: 5 })} onPageChange={onPageChange} />
		);
		await userEvent.click(screen.getByRole("button", { name: "6" }));
		expect(onPageChange).toHaveBeenCalledWith(6);
	});

	it("calls onPageChange(page - 1) when Précédent is clicked", async () => {
		const onPageChange = vi.fn();
		render(
			<Pagination pagination={makePagination({ page: 5 })} onPageChange={onPageChange} />
		);
		await userEvent.click(screen.getByRole("button", { name: /Précédent/ }));
		expect(onPageChange).toHaveBeenCalledWith(4);
	});

	it("calls onPageChange(page + 1) when Suivant is clicked", async () => {
		const onPageChange = vi.fn();
		render(
			<Pagination pagination={makePagination({ page: 5 })} onPageChange={onPageChange} />
		);
		await userEvent.click(screen.getByRole("button", { name: /Suivant/ }));
		expect(onPageChange).toHaveBeenCalledWith(6);
	});

	it("shows ellipses for large page ranges", () => {
		render(
			<Pagination
				pagination={makePagination({ page: 10, totalPages: 20 })}
				onPageChange={vi.fn()}
			/>
		);
		expect(screen.getAllByText("…").length).toBeGreaterThanOrEqual(1);
	});

	it("renders all page numbers (no ellipsis) when totalPages <= 7", () => {
		render(
			<Pagination
				pagination={makePagination({ page: 3, totalPages: 5 })}
				onPageChange={vi.fn()}
			/>
		);
		for (let i = 1; i <= 5; i++) {
			expect(screen.getByRole("button", { name: String(i) })).toBeInTheDocument();
		}
		expect(screen.queryByText("…")).not.toBeInTheDocument();
	});

	it("always includes first and last page in the range for large totals", () => {
		render(
			<Pagination
				pagination={makePagination({ page: 10, totalPages: 20 })}
				onPageChange={vi.fn()}
			/>
		);
		expect(screen.getByRole("button", { name: "1" })).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "20" })).toBeInTheDocument();
	});

	it("displays page info text", () => {
		render(
			<Pagination
				pagination={makePagination({ page: 3, totalPages: 10, total: 100 })}
				onPageChange={vi.fn()}
			/>
		);
		expect(screen.getByText(/Page 3 sur 10/)).toBeInTheDocument();
		expect(screen.getByText(/100 résultats/)).toBeInTheDocument();
	});
});
