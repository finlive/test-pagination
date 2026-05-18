import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
	eslint.configs.recommended,
	...tseslint.configs.recommended,
	{
		rules: {
			"indent": ["error", "tab"],
			"linebreak-style": ["error", "unix"],
			"quotes": ["error", "double"],
			"semi": ["error", "always"],
			"no-unused-vars": "off",
			"@typescript-eslint/no-unused-vars": ["warn"],
			"@typescript-eslint/no-explicit-any": "warn"
		}
	}
);
