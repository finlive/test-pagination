import { Router, Request, Response } from "express";
import { Db, Sort } from "mongodb";

const VALID_SORT_FIELDS = ["createdAt", "price", "name"] as const;
const VALID_ORDERS = ["asc", "desc"] as const;
const VALID_CATEGORIES = ["shoes", "clothing", "accessories", "bags"] as const;

type SortField = (typeof VALID_SORT_FIELDS)[number];
type SortOrder = (typeof VALID_ORDERS)[number];
type Category = (typeof VALID_CATEGORIES)[number];

export function createProductsRouter(db: Db): Router {
	const router = Router();

	router.get("/", async (req: Request, res: Response) => {
		try {
			const page = Math.max(1, parseInt(String(req.query.page)) || 1);
			const limit = Math.min(100, Math.max(1, parseInt(String(req.query.limit)) || 10));

			const rawCategory = String(req.query.category ?? "");
			const category: Category | null = VALID_CATEGORIES.includes(rawCategory as Category)
				? (rawCategory as Category)
				: null;

			const rawSort = String(req.query.sort ?? "");
			const sortField: SortField = VALID_SORT_FIELDS.includes(rawSort as SortField)
				? (rawSort as SortField)
				: "createdAt";

			const rawOrder = String(req.query.order ?? "");
			const order: SortOrder = VALID_ORDERS.includes(rawOrder as SortOrder)
				? (rawOrder as SortOrder)
				: "desc";

			const filter: Record<string, unknown> = {};
			if (category) filter.category = category;

			const search = String(req.query.search ?? "").trim();
			if (search) {
				filter.name = { $regex: search, $options: "i" };
			}

			const sort: Sort = { [sortField]: order === "asc" ? 1 : -1 };
			const skip = (page - 1) * limit;

			const collection = db.collection("products");
			const [data, total] = await Promise.all([
				collection.find(filter).sort(sort).skip(skip).limit(limit).toArray(),
				collection.countDocuments(filter),
			]);

			const totalPages = Math.max(1, Math.ceil(total / limit));

			res.json({
				data,
				pagination: {
					page,
					limit,
					total,
					totalPages,
					hasNext: page < totalPages,
					hasPrev: page > 1,
				},
			});
		} catch {
			res.status(500).json({ error: "Erreur serveur" });
		}
	});

	return router;
}
