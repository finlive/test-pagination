import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import express, { Express } from "express";
import { MongoClient, Db } from "mongodb";
import { createProductsRouter } from "../routes/products";

describe("Products Router", () => {
	let con: MongoClient;
	let db: Db;
	let app: Express;

	const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
	const TEST_DB_NAME = "shop_test";

	beforeAll(async () => {
		con = await MongoClient.connect(MONGO_URI);
		db = con.db(TEST_DB_NAME);

		app = express();
		app.use(express.json());
		app.use("/api/products", createProductsRouter(db));
	});

	afterAll(async () => {
		if (db) await db.dropDatabase();
		if (con) await con.close();
	});

	beforeEach(async () => {
		await db.collection("products").deleteMany({});
		await db.collection("products").insertMany([
			{ name: "Alpha", price: 10, category: "shoes", createdAt: new Date("2024-01-01") },
			{ name: "Bravo", price: 20, category: "clothing", createdAt: new Date("2024-01-02") },
			{ name: "Charlie", price: 30, category: "shoes", createdAt: new Date("2024-01-03") },
			{ name: "Delta", price: 40, category: "bags", createdAt: new Date("2024-01-04") },
			{ name: "Echo", price: 50, category: "accessories", createdAt: new Date("2024-01-05") },
		]);
	});

	// Helper to mock the actual request since we don't want to start a real server if possible,
	// but for simplicity with native fetch in Node 18+, we'll use a local listener or just call the router.
	// Actually, let's use a simpler approach: supertest is better but I didn't install it.
	// I'll use a simple mock of req/res or just start a temporary listener.

	it("returns all products with default pagination", async () => {
		const server = app.listen(0);
		const addr = server.address();
		const port = typeof addr === "string" ? 0 : addr?.port;
		
		const res = await fetch(`http://localhost:${port}/api/products`);
		const json: any = await res.json();

		expect(res.status).toBe(200);
		expect(json.data).toHaveLength(5);
		expect(json.pagination.total).toBe(5);
		expect(json.pagination.page).toBe(1);
		
		server.close();
	});

	it("filters by category", async () => {
		const server = app.listen(0);
		const addr = server.address();
		const port = typeof addr === "string" ? 0 : addr?.port;

		const res = await fetch(`http://localhost:${port}/api/products?category=shoes`);
		const json: any = await res.json();

		expect(json.data).toHaveLength(2);
		expect(json.data.every((p: any) => p.category === "shoes")).toBe(true);

		server.close();
	});

	it("searches by name (case-insensitive)", async () => {
		const server = app.listen(0);
		const addr = server.address();
		const port = typeof addr === "string" ? 0 : addr?.port;

		const res = await fetch(`http://localhost:${port}/api/products?search=al`);
		const json: any = await res.json();

		expect(json.data).toHaveLength(1);
		expect(json.data[0].name).toBe("Alpha");

		server.close();
	});

	it("sorts by price ascending", async () => {
		const server = app.listen(0);
		const addr = server.address();
		const port = typeof addr === "string" ? 0 : addr?.port;

		const res = await fetch(`http://localhost:${port}/api/products?sort=price&order=asc`);
		const json: any = await res.json();

		expect(json.data[0].price).toBe(10);
		expect(json.data[4].price).toBe(50);

		server.close();
	});

	it("handles pagination (limit and page)", async () => {
		const server = app.listen(0);
		const addr = server.address();
		const port = typeof addr === "string" ? 0 : addr?.port;

		const res = await fetch(`http://localhost:${port}/api/products?limit=2&page=2`);
		const json: any = await res.json();

		expect(json.data).toHaveLength(2);
		expect(json.pagination.page).toBe(2);
		expect(json.pagination.hasNext).toBe(true);

		server.close();
	});

	it("returns empty data for non-matching search", async () => {
		const server = app.listen(0);
		const addr = server.address();
		const port = typeof addr === "string" ? 0 : addr?.port;

		const res = await fetch(`http://localhost:${port}/api/products?search=nonexistent`);
		const json: any = await res.json();

		expect(json.data).toHaveLength(0);
		expect(json.pagination.total).toBe(0);

		server.close();
	});
});
