import { useState, useEffect } from "react";
import { Product, PaginationInfo, ProductsResponse } from "./types";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Pagination from "./components/Pagination";
import ProductSkeleton from "./components/ProductSkeleton";
import AlertMessage from "./components/AlertMessage";

export default function App() {
	const [products, setProducts] = useState<Product[]>([]);
	const [pagination, setPagination] = useState<PaginationInfo | null>(null);
	const [loading, setLoading] = useState(true);
	const [showSkeleton, setShowSkeleton] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [page, setPage] = useState(1);
	const limit = 10;
	const [search, setSearch] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [category, setCategory] = useState("");
	const [sort, setSort] = useState("createdAt");
	const [order, setOrder] = useState<"asc" | "desc">("desc");

	useEffect(() => {
		const handler = setTimeout(() => {
			const trimmedSearch = search.trim();
			setDebouncedSearch(trimmedSearch);
			setPage(1);
		}, 300);
		return () => clearTimeout(handler);
	}, [search]);

	useEffect(() => {
		if (!loading) {
			return;
		}
		const timeoutId = window.setTimeout(() => {
			setShowSkeleton(true);
		}, 300); // Only show skeleton if loading takes > 300ms
		return () => {
			window.clearTimeout(timeoutId);
			setShowSkeleton(false);
		};
	}, [loading]);

	useEffect(() => {
		const fetchProducts = async () => {
			setLoading(true);
			setError(null);
			try {
				const params = new URLSearchParams({
					page: String(page),
					limit: String(limit),
					sort,
					order,
					...(category && { category }),
					...(debouncedSearch && { search: debouncedSearch }),
				});
				const res = await fetch(`/api/products?${params}`);
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const json: ProductsResponse = await res.json();
				setProducts(json.data);
				setPagination(json.pagination);
			} catch (err) {
				setError(err instanceof Error ? err.message : "Erreur inconnue");
			} finally {
				setLoading(false);
			}
		};
		fetchProducts();
	}, [page, limit, category, sort, order, debouncedSearch]);

	function handleCategoryChange(val: string) {
		setCategory(val);
		setPage(1);
	}
	function handleSortChange(val: string) {
		setSort(val);
		setPage(1);
	}
	function handleOrderChange(val: string) {
		setOrder(val as "asc" | "desc");
		setPage(1);
	}

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-5xl mx-auto px-4 py-8">
				<header className="flex items-center justify-between mb-6 flex-wrap gap-4">
					<h1 className="text-2xl font-semibold text-gray-900">Catalogue produits</h1>
					<Filters
						search={search}
						category={category}
						sort={sort}
						order={order}
						onSearchChange={setSearch}
						onCategoryChange={handleCategoryChange}
						onSortChange={handleSortChange}
						onOrderChange={handleOrderChange}
					/>
				</header>

				<main className="animate-fade-in-up">
					{showSkeleton ? (
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Chargement des produits">
							<span className="sr-only">Chargement...</span>
							{Array.from({ length: limit }).map((_, i) => (
								<ProductSkeleton key={i} />
							))}
						</div>
					) : loading ? null : error ? (
						<div className="max-w-md mx-auto py-8">
							<AlertMessage type="error" title="Oups ! Une erreur est survenue">
								{error}. Veuillez vérifier votre connexion et réessayer.
							</AlertMessage>
						</div>
					) : (
						<>
							{products.length === 0 ? (
								<p className="text-center py-16 text-gray-400">Aucun produit trouvé.</p>
							) : (
								<ProductGrid products={products} />
							)}
							{pagination && (
								<Pagination pagination={pagination} onPageChange={setPage} />
							)}
						</>
					)}
				</main>
			</div>
		</div>
	);
}
