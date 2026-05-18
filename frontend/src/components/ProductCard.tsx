import { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
	const categoryColors: Record<string, string> = {
		shoes: "text-blue-800 bg-blue-100",
		clothing: "text-emerald-800 bg-emerald-100",
		accessories: "text-purple-800 bg-purple-100",
		bags: "text-amber-800 bg-amber-100",
	};

	const badgeColor = categoryColors[product.category] || "text-gray-800 bg-gray-100";

	return (
		<div
			data-testid="product-card"
			className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md hover:border-gray-200 transition-all duration-300 flex flex-col gap-3 group animate-fade-in-up hover:-translate-y-1"
		>
			<span
				data-testid="product-category"
				className={`self-start text-xs font-medium px-2 py-0.5 rounded-full capitalize ${badgeColor}`}
			>
				{product.category}
			</span>
			<h3 className="text-sm font-medium text-gray-900 leading-snug line-clamp-2 flex-1">
				{product.name}
			</h3>
			<div className="flex items-end justify-between mt-1">
				<span
					data-testid="product-price"
					className="text-lg font-bold text-gray-900"
				>
					{product.price.toFixed(2)} €
				</span>
				<span className="text-xs text-gray-400">{product.stock} en stock</span>
			</div>
		</div>
	);
}
