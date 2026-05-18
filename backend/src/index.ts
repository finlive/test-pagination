import express from "express";
import cors from "cors";
import compression from "compression";
import { MongoClient } from "mongodb";
import "dotenv/config";
import { createProductsRouter } from "./routes/products";

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";

async function start() {
	const client = new MongoClient(MONGO_URI);
	await client.connect();
	console.log("Connecté à MongoDB");

	const db = client.db("shop");

	app.use(compression());
	app.use(cors());
	app.use(express.json());

	app.use("/api/products", createProductsRouter(db));

	app.listen(PORT, () =>
		console.log(`Serveur démarré sur http://localhost:${PORT}`)
	);
}

start().catch((err) => {
	console.error("Erreur de connexion MongoDB :", err.message);
	process.exit(1);
});
