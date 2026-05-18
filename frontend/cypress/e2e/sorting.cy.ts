function readPrices(): Cypress.Chainable<number[]> {
	return cy
		.get("[data-testid='product-price']")
		.then(($els) =>
			[...$els].map((el) => parseFloat((el.textContent || "").replace(/[^\d.]/g, "")))
		);
}

describe("Sorting", () => {
	beforeEach(() => {
		cy.visit("/");
		cy.wait("@getProducts");
	});

	it("sorts by price ascending (lowest first)", () => {
		cy.selectSort("price");
		cy.selectOrder("asc");
		cy.wait("@getProducts");

		readPrices().then((prices) => {
			const sorted = [...prices].sort((a, b) => a - b);
			expect(prices).to.deep.equal(sorted);
		});
	});

	it("sorts by price descending (highest first)", () => {
		cy.selectSort("price");
		cy.selectOrder("desc");
		cy.wait("@getProducts");

		readPrices().then((prices) => {
			const sorted = [...prices].sort((a, b) => b - a);
			expect(prices).to.deep.equal(sorted);
		});
	});

	it("combines a category filter with a price sort", () => {
		cy.selectCategory("shoes");
		cy.wait("@getProducts");
		cy.selectSort("price");
		cy.wait("@getProducts");
		cy.selectOrder("asc");
		cy.wait("@getProducts");

		// Retry until the DOM reflects the asc sort: the cheapest products
		// (shoes start at 9.99) must appear at the top of the list.
		cy.get("[data-testid='product-price']")
			.first()
			.should(($el) => {
				const price = parseFloat($el.text().replace(/[^\d.]/g, ""));
				expect(price).to.be.lessThan(30);
			});

		cy.get("[data-testid='product-category']").should(($els) => {
			expect($els).to.have.length(10);
			$els.each((_, el) => {
				expect(el.textContent).to.equal("shoes");
			});
		});

		readPrices().then((prices) => {
			const sorted = [...prices].sort((a, b) => a - b);
			expect(prices).to.deep.equal(sorted);
		});
	});

	it("resets to page 1 when the sort order changes", () => {
		cy.contains("button", "3").click();
		cy.wait("@getProducts");
		cy.contains("Page 3 sur").should("be.visible");

		cy.selectSort("price");
		cy.wait("@getProducts");
		cy.contains("Page 1 sur").should("be.visible");
	});
});
