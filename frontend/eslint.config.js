import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import reactPlugin from "eslint-plugin-react";
import hooksPlugin from "eslint-plugin-react-hooks";
import refreshPlugin from "eslint-plugin-react-refresh";
import globals from "globals";

export default tseslint.config(
	{
		ignores: ["dist", "node_modules", "cypress/downloads"],
	},
	eslint.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ["**/*.{ts,tsx}"],
		plugins: {
			react: reactPlugin,
			"react-hooks": hooksPlugin,
			"react-refresh": refreshPlugin,
		},
		languageOptions: {
			globals: {
				...globals.browser,
			},
			parserOptions: {
				ecmaFeatures: {
					jsx: true,
				},
			},
		},
		settings: {
			react: {
				version: "detect",
			},
		},
		rules: {
			...reactPlugin.configs.recommended.rules,
			...hooksPlugin.configs.recommended.rules,
			"indent": ["error", "tab"],
			"linebreak-style": ["error", "unix"],
			"quotes": ["error", "double"],
			"semi": ["error", "always"],
			"react/react-in-jsx-scope": "off",
			"react-refresh/only-export-components": [
				"warn",
				{ "allowConstantExport": true }
			],
			"no-unused-vars": "off",
			"@typescript-eslint/no-unused-vars": ["warn"],
			"@typescript-eslint/no-explicit-any": "warn"
		}
	},
	{
		files: ["cypress.config.js", "cypress/**/*.ts"],
		languageOptions: {
			globals: {
				...globals.node,
				...globals.browser,
				"cy": "readonly",
				"Cypress": "readonly",
			},
		},
	}
);
