# TypeScript Config

`@lumirelle/code-style` provides shared `tsconfig.json` fragments for TypeScript, Vue and React projects through subpath exports.

> [!NOTE]
> The TypeScript configs require `typescript >=7.1.0`.

## Configuration

### `@lumirelle/code-style/ts`

For TypeScript projects.

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext"],
    "moduleDetection": "force",
    "module": "preserve",
    "resolveJsonModule": true,
    "allowArbitraryExtensions": true,
    "allowImportingTsExtensions": true,
    "noImplicitOverride": true,
    "noUncheckedIndexedAccess": true,
    "noEmit": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true
  }
}
```

### `@lumirelle/code-style/vue`

For Vue projects. It extends `@lumirelle/code-style/ts` and configures `@vue/content-mapper` for `.vue` files and VitePress `.vue.md` files. Run TypeScript or `tsrs` with `--runExternalCode` to enable the content mapper.

```json
{
  "extends": "@lumirelle/code-style/ts",
  "contentMappers": [
    {
      "package": "@vue/content-mapper",
      "extensions": [".vue"]
    },
    {
      "package": "@vue/content-mapper",
      "extensions": [".vue.md"],
      "options": {
        "format": "vitepress"
      }
    }
  ],
  "compilerOptions": {
    "jsx": "preserve",
    "jsxImportSource": "vue",
    "lib": ["ES2022", "DOM"]
  }
}
```

### `@lumirelle/code-style/react`

For React projects. It extends `@lumirelle/code-style/ts`.

```json
{
  "extends": "@lumirelle/code-style/ts",
  "compilerOptions": {
    "jsx": "react-jsx",
    "lib": ["ES2022", "DOM"]
  }
}
```

> [!NOTE]
> The `vue` and `react` configs assume [Vite](https://vitejs.dev/) and limit the language level to **ES2022** to [align with Vite's default build target](https://vite.dev/config/build-options.html#build-target).

## Usage

1. Install `@lumirelle/code-style` and the referenced type packages you need:

   ```sh
   aube add -D @lumirelle/code-style
   # Or use pnpm
   pnpm add -D @lumirelle/code-style
   # Or use npm
   npm install -D @lumirelle/code-style
   # ...

   # Referenced types
   # For example, if you are building a Node.js package:
   aube add -D @types/node
   # ...Or else
   ```

2. Extend the config that fits your project in `tsconfig.json`:

   ```json
   {
     "extends": "@lumirelle/code-style/ts"
   }
   ```

   Use `@lumirelle/code-style/vue` for Vue applications and `@lumirelle/code-style/react` for React applications. You can also refer to the examples closest to your project:

   - [Library](https://github.com/lumirelle/code-style/tree/main/packages/config/examples/lib): TypeScript library.
     - [Basic](https://github.com/lumirelle/code-style/tree/main/packages/config/examples/lib/basic)
     - [Monorepo](https://github.com/lumirelle/code-style/tree/main/packages/config/examples/lib/monorepo)
   - [Application](https://github.com/lumirelle/code-style/tree/main/packages/config/examples/app): Application.
     - [Vue](https://github.com/lumirelle/code-style/tree/main/packages/config/examples/app/vue)
     - [React](https://github.com/lumirelle/code-style/tree/main/packages/config/examples/app/react)

## Declaration Checks

The shared configs enable `skipLibCheck: true`. We recommend keeping it enabled in your project. Checking every declaration file can slow down type checking, especially in large projects. Errors within a dependency's declarations or conflicts between dependencies can also cause your project's type check to fail. With `skipLibCheck` enabled, TypeScript still uses those declarations to check how your code calls each API.

## Migrating from `@lumirelle/tsconfig`

If you are upgrading from `@lumirelle/tsconfig`, see [Migrating from `@lumirelle/tsconfig`](./migrating-from-tsconfig.md).

## Real-World Examples

To see real-world examples:

- TypeScript library project: [lumirelle/starter-ts](https://github.com/lumirelle/starter-ts)
- TypeScript monorepo library project: [lumirelle/starter-ts-monorepo](https://github.com/lumirelle/starter-ts-monorepo)
- Vue application project: [lyrachanter/lumirelle.me](https://github.com/lyrachanter/lumirelle.me/commit/0568b2cd90bba89ca3ae0af1306f9705a298b4d4)
