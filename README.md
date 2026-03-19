# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:
        lien :https://mon-portfolio-ebon-three.vercel.app/
****
****<img width="960" height="472" alt="Capture 1" src="https://github.com/user-attachments/assets/6141c36c-f275-465e-8d08-3eeded5a052a" />

<img width="960" height="480" alt="Capture d’écran 2026-03-19 161408" src="https://github.com/user-attachments/assets/ac108b2e-74e0-4c27-9ea9-e6389752592d" />


<img width="960" height="486" alt="Capture d’écran 2026-03-19 161457" src="https://github.com/user-attachments/assets/82059d8d-5ca0-424c-8127-da2f771ca7e7" />


   <img width="960" height="470" alt="Capture d’écran 2026-03-19 161528" src="https://github.com/user-attachments/assets/ade72c4b-8787-4203-b990-ad14991ac30b" />


   <img width="960" height="479" alt="Capture d’écran 2026-03-19 161558" src="https://github.com/user-attachments/assets/39125eb3-df6c-4c97-9c5a-dcdd036a8232" />


   <img width="960" height="477" alt="Capture d’écran 2026-03-19 161646" src="https://github.com/user-attachments/assets/07a56ed0-9bee-47b7-8eb9-5d586501961b" />






        
[
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

]## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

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
