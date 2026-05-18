import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import type { ProductsResponse } from "../types";

function mockFetchOnce(response: ProductsResponse | { ok: false; status: number }) {
	if ("ok" in response && response.ok === false) {
		return vi.fn(async () => ({ ok: false, status: response.status }) as unknown as Response);
	}
	return vi.fn(
		async () =>
			({
				ok: true,
				json: async () => response as ProductsResponse,
			}) as unknown as Response
	);
}

function buildResponse(overrides: Partial<ProductsResponse> = {}): ProductsResponse {
	return {
		data: [
			{
				_id: "1",
				name: "Sample Product",
				description: "desc",
				price: 49.99,
				category: "shoes",
				stock: 5,
				createdAt: "",
			},
		],
		pagination: {
			page: 1,
			limit: 10,
			total: 1,
			totalPages: 1,
			hasNext: false,
			hasPrev: false,
		},
		...overrides,
	};
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("App", () => {
	it("shows the loading state initially", async () => {
		vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
		render(<App />);
		expect(await screen.findByText("Chargement...", {}, { timeout: 1000 })).toBeInTheDocument();
	});

	it("renders products after a successful fetch", async () => {
		vi.stubGlobal("fetch", mockFetchOnce(buildResponse()));
		render(<App />);
		await waitFor(() =>
			expect(screen.getByText("Sample Product")).toBeInTheDocument()
		);
		expect(screen.getByText("49.99 €")).toBeInTheDocument();
	});

	it("renders the empty-state message when no products are returned", async () => {
		vi.stubGlobal(
			"fetch",
			mockFetchOnce(
				buildResponse({
					data: [],
					pagination: {
						page: 1,
						limit: 10,
						total: 0,
						totalPages: 1,
						hasNext: false,
						hasPrev: false,
					},
				})
			)
		);
		render(<App />);
		await waitFor(() =>
			expect(screen.getByText("Aucun produit trouvé.")).toBeInTheDocument()
		);
	});

	it("renders an error message when the request fails", async () => {
		vi.stubGlobal("fetch", mockFetchOnce({ ok: false, status: 500 }));
		render(<App />);
		await waitFor(() =>
			expect(screen.getByText(/Oups ! Une erreur est survenue/)).toBeInTheDocument()
		);
		expect(screen.getByText(/HTTP 500/)).toBeInTheDocument();
	});

	it("re-fetches with the new category and resets to page 1 when the category filter changes", async () => {
		const fetchMock = vi.fn(
			async () =>
				({
					ok: true,
					json: async () => buildResponse(),
				}) as unknown as Response
		);
		vi.stubGlobal("fetch", fetchMock);
		render(<App />);

		await waitFor(() => expect(fetchMock).toHaveBeenCalled());
		fetchMock.mockClear();

		const [categorySelect] = screen.getAllByRole("combobox");
		await userEvent.selectOptions(categorySelect, "shoes");

		await waitFor(() => expect(fetchMock).toHaveBeenCalled());
		const lastCall = fetchMock.mock.calls[fetchMock.mock.calls.length - 1] as unknown as [string | URL | Request, RequestInit?];
		const url = String(lastCall?.[0] ?? "");
		expect(url).toContain("category=shoes");
		expect(url).toContain("page=1");
	});

	it("re-fetches with the search query and resets to page 1 when the search input changes", async () => {
		const fetchMock = vi.fn(
			async () =>
				({
					ok: true,
					json: async () => buildResponse(),
				}) as unknown as Response
		);
		vi.stubGlobal("fetch", fetchMock);
		render(<App />);

		await waitFor(() => expect(fetchMock).toHaveBeenCalled());
		fetchMock.mockClear();

		const searchInput = screen.getByPlaceholderText("Rechercher...");
		await userEvent.type(searchInput, "Veltra");

		// Wait for debounce
		await waitFor(() => expect(fetchMock).toHaveBeenCalled(), { timeout: 1000 });
		const lastCall = fetchMock.mock.calls[fetchMock.mock.calls.length - 1] as unknown as [string | URL | Request, RequestInit?];
		const url = String(lastCall?.[0] ?? "");
		expect(url).toContain("search=Veltra");
		expect(url).toContain("page=1");
	});
});
