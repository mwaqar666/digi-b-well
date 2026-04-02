// @ts-check
const eslint = require("@eslint/js");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");
const simpleImportSort = require("eslint-plugin-simple-import-sort");

module.exports = tseslint.config(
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

			// Import sorting with your exact requirements:
			// 1. External packages (value imports) - alphabetical
			// 2. Local imports (value imports) - alphabetical
			// 3. Line break
			// 4. External packages (type imports) - alphabetical
			// 5. Local imports (type imports) - alphabetical
			"simple-import-sort/imports": [
				"error",
				{
					groups: [
						// Side effect imports (like polyfills)
						["^\\u0000"],

						// External packages (value imports) - alphabetical
						// Matches: @angular/core, @ngxs/store, rxjs, etc.
						// Does NOT match type-only imports (no \u0000)
						["^@?\\w(?!.*\\u0000)"],

						// Local/relative imports (value imports) - alphabetical
						// Matches: ./service, ../utils, components/Button
						// Does NOT match type-only imports (no \u0000)
						["^[^.](?!.*\\u0000)", "^\\.(?!.*\\u0000)"],

						// External packages (type imports) - alphabetical
						// Matches type-only imports from node_modules
						["^@?\\w.*\\u0000$"],

						// Local/relative imports (type imports) - alphabetical
						// Matches type-only imports from local files
						["^[^.].*\\u0000$", "^\\..*\\u0000$"],
					],
				},
			],

			// Sort exports alphabetically
			"simple-import-sort/exports": "error",
		},
	},
	{
		files: ["**/*.html"],
		extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
		rules: {},
	},
);
