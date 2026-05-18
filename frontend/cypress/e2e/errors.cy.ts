describe("Error and empty states", () => {
	it("renders an error message when the API returns 500", () => {
		cy.intercept("GET", "/api/products*", { statusCode: 500, body: { error: "Erreur serveur" } }).as(
			"getProductsError"
		);
		cy.visit("/");
		cy.wait("@getProductsError");
		cy.contains("Oups ! Une erreur est survenue").should("be.visible");
		cy.contains("Veuillez vérifier votre connexion").should("be.visible");
		cy.get("[data-testid='product-card']").should("not.exist");
	});

	it("renders the empty-state message when the API returns no products", () => {
		cy.intercept("GET", "/api/products*", {
			statusCode: 200,
			body: {
				data: [],
				pagination: {
					page: 1,
					limit: 10,
					total: 0,
					totalPages: 1,
					hasNext: false,
					hasPrev: false,
				},
			},
		}).as("getEmpty");
		cy.visit("/");
		cy.wait("@getEmpty");
		cy.contains("Aucun produit trouvé").should("be.visible");
		cy.get("[data-testid='product-card']").should("not.exist");
	});

	it("shows the loading state before the first fetch resolves", () => {
		cy.intercept("GET", "/api/products*", (req) => {
			return new Promise((resolve) => {
				setTimeout(() => {
					req.reply({
						statusCode: 200,
						body: {
							data: [],
							pagination: {
								page: 1,
								limit: 10,
								total: 0,
								totalPages: 1,
								hasNext: false,
								hasPrev: false,
							},
						},
					});
					resolve();
				}, 1000);
			});
		}).as("getSlow");
		cy.visit("/");
		cy.contains("Chargement...").should("be.visible");
		cy.wait("@getSlow");
		cy.contains("Chargement...").should("not.exist");
	});
});
