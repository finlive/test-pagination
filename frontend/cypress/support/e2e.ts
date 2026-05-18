import "./commands";

beforeEach(() => {
	cy.intercept("GET", "/api/products*").as("getProducts");
});
