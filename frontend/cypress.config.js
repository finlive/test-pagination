import { defineConfig } from "cypress";
import vitePreprocessor from "cypress-vite";

export default defineConfig({
	e2e: {
		baseUrl: process.env.CYPRESS_baseUrl || "http://localhost:5173",
		supportFile: "cypress/support/e2e.ts",
		specPattern: "cypress/e2e/**/*.cy.ts",
		video: false,
		screenshotOnRunFailure: false,
		viewportWidth: 1280,
		viewportHeight: 800,
		defaultCommandTimeout: 8000,
		setupNodeEvents(on) {
			on("file:preprocessor", vitePreprocessor());
		},
	},
});
