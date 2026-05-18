describe("Category filtering", () => {
	beforeEach(() => {
		cy.visit("/");
		cy.wait("@getProducts");
	});

	it("filters to only 'shoes' products when Chaussures is selected", () => {
		cy.selectCategory("shoes");
		cy.wait("@getProducts");
		cy.get("[data-testid='product-category']").should(($els) => {
			expect($els).to.have.length(10);
			$els.each((_, el) => {
				expect(el.textContent).to.equal("shoes");
			});
		});
	});

	it("filters to only 'bags' products when Sacs is selected", () => {
		cy.selectCategory("bags");
		cy.wait("@getProducts");
		cy.get("[data-testid='product-category']").should(($els) => {
			expect($els).to.have.length(10);
			$els.each((_, el) => {
				expect(el.textContent).to.equal("bags");
			});
		});
	});

	it("shows all categories again when 'Toutes catégories' is restored", () => {
		cy.selectCategory("shoes");
		cy.wait("@getProducts");
		cy.selectCategory("");
		cy.wait("@getProducts");
		cy.contains("5000 résultats").should("be.visible");
	});

	it("resets to page 1 when the category filter changes", () => {
		cy.contains("button", "3").click();
		cy.wait("@getProducts");
		cy.contains("Page 3 sur").should("be.visible");

		cy.selectCategory("shoes");
		cy.wait("@getProducts");
		cy.contains("Page 1 sur").should("be.visible");
	});

	it("reduces the total result count when a category is applied (1250 / category)", () => {
		cy.selectCategory("shoes");
		cy.wait("@getProducts");
		cy.contains("1250 résultats").should("be.visible");
		cy.contains("Page 1 sur 125").should("be.visible");
	});
});
