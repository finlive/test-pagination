describe("Pagination navigation", () => {
	beforeEach(() => {
		cy.visit("/");
		cy.wait("@getProducts");
	});

	it("navigates to page 2 with the Suivant button", () => {
		cy.get("[data-testid='product-card']")
			.first()
			.invoke("text")
			.then((firstOnPage1) => {
				cy.contains("button", "Suivant").click();
				cy.wait("@getProducts");
				cy.get("[data-testid='pagination-info']").should("contain", "Page 2 sur");
				cy.get("[data-testid='product-card']")
					.first()
					.invoke("text")
					.should("not.equal", firstOnPage1);
			});
	});

	it("re-enables Précédent on page 2 and returns to page 1 when clicked", () => {
		cy.contains("button", "Suivant").click();
		cy.wait("@getProducts");
		cy.get("[data-testid='pagination-info']").should("contain", "Page 2 sur");
		cy.contains("button", "Précédent").should("not.be.disabled");

		cy.contains("button", "Précédent").click();
		cy.wait("@getProducts");
		cy.get("[data-testid='pagination-info']").should("contain", "Page 1 sur");
		cy.contains("button", "Précédent").should("be.disabled");
	});

	it("jumps directly to a page when a number button is clicked", () => {
		cy.contains("button", "3").click();
		cy.wait("@getProducts");
		cy.contains("Page 3 sur").should("be.visible");
		cy.contains("button", "3").should("have.class", "bg-blue-600");
	});

	it("renders an ellipsis for large page counts", () => {
		cy.contains("…").should("be.visible");
	});

	it("navigates to the last page and disables Suivant there", () => {
		cy.contains("button", "500").click();
		cy.wait("@getProducts");
		cy.contains("Page 500 sur 500").should("be.visible");
		cy.contains("button", "Suivant").should("be.disabled");
		cy.contains("button", "Précédent").should("not.be.disabled");
	});

	it("stays on the same page when clicking the active page number", () => {
		cy.contains("button", "Suivant").click();
		cy.wait("@getProducts");
		cy.contains("Page 2 sur").should("be.visible");

		cy.contains("button", "2").click();
		cy.contains("Page 2 sur").should("be.visible");
		cy.contains("button", "2").should("have.class", "bg-blue-600");
	});
});
