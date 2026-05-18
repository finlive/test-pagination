describe("Initial page load", () => {
	beforeEach(() => {
		cy.visit("/");
		cy.wait("@getProducts");
	});

	it("displays the page title", () => {
		cy.contains("h1", "Catalogue produits").should("be.visible");
	});

	it("renders the three filter dropdowns", () => {
		cy.get("select").should("have.length", 3);
	});

	it("displays 10 products on the first page by default", () => {
		cy.get("[data-testid='product-card']").should("have.length", 10);
	});

	it("displays pagination metadata: page number, total pages, and result count", () => {
		cy.contains(/Page 1 sur \d+/).should("be.visible");
		cy.contains(/\d+ résultats/).should("be.visible");
	});

	it("indicates 500 pages and 5000 total results (full seed)", () => {
		cy.contains("Page 1 sur 500").should("be.visible");
		cy.contains("5000 résultats").should("be.visible");
	});

	it("disables Précédent on page 1 and enables Suivant", () => {
		cy.contains("button", "Précédent").should("be.disabled");
		cy.contains("button", "Suivant").should("not.be.disabled");
	});

	it("marks page 1 as the active page", () => {
		cy.contains("button", "1").should("have.class", "bg-blue-600");
	});
});
