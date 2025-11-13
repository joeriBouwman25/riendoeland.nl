# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Tooling Added (2025 style)

ESLint (flat config) + Prettier have been configured with:
- Spaced named imports: `import { Something } from 'pkg'` (Prettier `bracketSpacing: true`)
- No semicolons (`semi: false`)
- Single quotes
- Trailing commas where valid (`trailingComma: 'all'`)
- 100 character print width

### Scripts

```bash
pnpm lint        # run ESLint
pnpm lint:fix    # run ESLint with auto-fix
pnpm format      # run Prettier write across the repo
```

### Config Files
- `eslint.config.mjs` – flat config using `@eslint/js`, `typescript-eslint`, React & Prettier plugins.
- `prettier.config.mjs` – Prettier formatting rules.
- `.prettierignore` – ignores build & dependency artifacts.
- `.editorconfig` – editor hints (2 spaces, LF, UTF-8).

### VS Code / IDE Integration
Ensure you enable:
- Format on Save using Prettier.
- ESLint extension set to run on TypeScript/TSX.

### Type-Aware Linting (Optional Upgrade)
If you want stricter, type-aware rules, replace the current TypeScript ESLint portion with:

```js
// eslint.config.mjs (excerpt)
...tseslint.configs.recommendedTypeChecked,
// or
// ...tseslint.configs.strictTypeChecked,
```

And add parserOptions.project:

```js
parserOptions: {
  project: ['./tsconfig.app.json', './tsconfig.node.json'],
  tsconfigRootDir: import.meta.dirname,
}
```

### Formatting Philosophy
The 2025 style aims for:
- Minimal visual noise (no semicolons)
- Clear import readability with space after `{` and before `}`
- Consistent trailing commas aiding diff clarity

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
