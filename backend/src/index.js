const express  = require("express");
const cors     = require("cors");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app       = express();
const PORT      = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";

const ALLOWED_CATEGORIES = ["shoes", "clothing", "accessories", "bags"];
const ALLOWED_SORT_FIELDS = ["createdAt", "price", "name"];
const ALLOWED_ORDERS = ["asc", "desc"];
const MIN_LIMIT = 1;
const MAX_LIMIT = 100;
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const DEFAULT_SORT = "createdAt";
const DEFAULT_ORDER = "desc";

async function start() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  console.log("Connecté à MongoDB");

  const db = client.db("shop");
  app.locals.db = db;

  app.use(cors());
  app.use(express.json());

  app.listen(PORT, () => console.log("Serveur demarre sur http://localhost:" + PORT));
}

app.get("/api/products", async (req, res) => {
  try {
    const db = req.app.locals.db;
    const page = parseInt(req.query.page ?? DEFAULT_PAGE, 10);
    const limit = parseInt(req.query.limit ?? DEFAULT_LIMIT, 10);
    const category = (req.query.category || "").toString().trim().toLowerCase();
    const sort = (req.query.sort || DEFAULT_SORT).toString().trim();
    const order = (req.query.order || DEFAULT_ORDER).toString().trim().toLowerCase();

    if (isNaN(page) || page < 1) {
      return res.status(400).json({
        error: "Invalid page number. Must be >= 1"
      });
    }

    if (isNaN(limit) || limit < MIN_LIMIT || limit > MAX_LIMIT) {
      return res.status(400).json({
        error: `Invalid limit. Must be between ${MIN_LIMIT} and ${MAX_LIMIT}`
      });
    }

    if (category && !ALLOWED_CATEGORIES.includes(category)) {
      return res.status(400).json({
        error: "Invalid category. Must be: shoes, clothing, accessories, or bags"
      });
    }

    if (!ALLOWED_SORT_FIELDS.includes(sort)) {
      return res.status(400).json({
        error: "Invalid sort field. Must be: createdAt, price, or name"
      });
    }

    if (!ALLOWED_ORDERS.includes(order)) {
      return res.status(400).json({
        error: "Invalid order. Must be: asc or desc"
      });
    }

    const filter = {};
    const sortObj = {};
    const skip = (page - 1) * limit;

    sortObj[sort] = order === "asc" ? 1 : -1;

    if (category) {
      filter.category = category;
    }

    const total = await db.collection("products").countDocuments(filter);

    const products = await db
      .collection("products")
      .find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .toArray();

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      data: products,
      pagination: {
        page,
        limit,
        total,
        pages: totalPages
      }
    });
  } catch (error) {
    console.error("Error while fetching products:", error.message);
    res.status(500).json({ error: "Database error" });
  }
});

start().catch((err) => {
  console.error("Erreur de connexion MongoDB :", err.message);
  process.exit(1);
});
