import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import angular from "angular-eslint";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

export default defineConfig([
	{
		files: ["**/*.ts"],
		extends: [eslint.configs.recommended, ...tseslint.configs.recommended, ...tseslint.configs.stylistic, ...angular.configs.tsRecommended],
		processor: angular.processInlineTemplates,
		plugins: {
			"simple-import-sort": simpleImportSort,
		},
		rules: {
			"@angular-eslint/directive-selector": [
				"error",
				{
					type: "attribute",
					prefix: "app",
					style: "camelCase",
				},
			],
			"@angular-eslint/component-selector": [
				"error",
				{
					type: "element",
					prefix: "app",
					style: "kebab-case",
				},
			],
			"@typescript-eslint/explicit-member-accessibility": [
				"error",
				{
					accessibility: "explicit",
				},
			],
			"@typescript-eslint/consistent-type-imports": [
				"error",
				{
					prefer: "type-imports",
					disallowTypeAnnotations: true,
					fixStyle: "separate-type-imports",
				},
			],
			"@typescript-eslint/no-unused-expressions": [
				"error",
				{
					allowTernary: true,
				},
			],
			"simple-import-sort/imports": [
				"error",
				{
					groups: [
						// 1. Side effect imports
						["^\\u0000"],
						// 2. External packages (value imports) - alphabetical
						["^@?\\w(?!.*\\u0000)"],
						// 3. Local/relative imports (value imports) - alphabetical
						["^[^.](?!.*\\u0000)", "^\\.(?!.*\\u0000)"],
						// 4. External packages (type imports) - alphabetical
						["^@?\\w.*\\u0000$"],
						// 5. Local/relative imports (type imports) - alphabetical
						["^[^.].*\\u0000$", "^\\..*\\u0000$"],
					],
				},
			],
			"simple-import-sort/exports": "error",
		},
	},
	{
		files: ["**/*.html"],
		extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
		rules: {},
	},
	// Must be last to override conflicting formatting rules in both TS and HTML
	eslintPluginPrettierRecommended,
]);
