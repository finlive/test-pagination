/// <reference types="cypress" />

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      selectCategory(value: string): Chainable<void>;
      selectSort(value: string): Chainable<void>;
      selectOrder(value: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add("selectCategory", (value: string) => {
	cy.get("select").eq(0).select(value);
});

Cypress.Commands.add("selectSort", (value: string) => {
	cy.get("select").eq(1).select(value);
});

Cypress.Commands.add("selectOrder", (value: string) => {
	cy.get("select").eq(2).select(value);
});

export {};
