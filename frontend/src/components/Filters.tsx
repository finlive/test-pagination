import { Select } from "../elements";

interface FiltersProps {
  search: string;
  category: string;
  sort: string;
  order: string;
  onSearchChange: (val: string) => void;
  onCategoryChange: (val: string) => void;
  onSortChange: (val: string) => void;
  onOrderChange: (val: string) => void;
}

export default function Filters({
	search,
	category,
	sort,
	order,
	onSearchChange,
	onCategoryChange,
	onSortChange,
	onOrderChange,
}: FiltersProps) {
	return (
		<div className="flex gap-3 flex-wrap">
			<div className="relative">
				<input
					type="text"
					placeholder="Rechercher..."
					aria-label="Rechercher un produit"
					className="h-10 pl-3 pr-10 text-sm bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-50"
					value={search}
					onChange={(e) => onSearchChange(e.target.value)}
				/>
				{search && (
					<button
						onClick={() => onSearchChange("")}
						className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
						aria-label="Effacer la recherche"
					>
						✕
					</button>
				)}
			</div>
			<Select
				aria-label="Filtrer par catégorie"
				value={category}
				onChange={(e) => onCategoryChange(e.target.value)}
			>
				<option value="">Toutes catégories</option>
				<option value="shoes">Chaussures</option>
				<option value="clothing">Vêtements</option>
				<option value="accessories">Accessoires</option>
				<option value="bags">Sacs</option>
			</Select>
			<Select
				aria-label="Trier par"
				value={sort}
				onChange={(e) => onSortChange(e.target.value)}
			>
				<option value="createdAt">Date</option>
				<option value="price">Prix</option>
				<option value="name">Nom</option>
			</Select>
			<Select
				aria-label="Ordre de tri"
				value={order}
				onChange={(e) => onOrderChange(e.target.value)}
			>
				<option value="desc">Décroissant</option>
				<option value="asc">Croissant</option>
			</Select>
		</div>
	);
}
