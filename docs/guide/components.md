# Vue, Svelte, and Astro Files

Oxlint checks scripts in Vue and Svelte components, as well as frontmatter and supported `<script>` blocks in Astro pages. The factory selects TypeScript rules for the whole file when TypeScript is enabled, and JavaScript rules otherwise, even when a component contains scripts in both languages. This happens because Oxlint does not detect the language configured on each `<script>` block. For example, a `<script>` block and a `<script lang="ts">` block in the same file use the same project-level rule set.

## Vue

The factory enables Vue rules when the nearest `package.json` lists `vue` in `dependencies` or `devDependencies`. Set `vue: true` to enable them explicitly or `vue: false` to disable them.

Vue files use TypeScript rules when TypeScript is enabled, and JavaScript rules otherwise, regardless of the `lang` attribute on each `<script>` block.

By default, `lumirelle/vue` applies to all `.vue` files. For components that use `<script setup>`,
the block enables `vue/no-import-compiler-macros` and treats the following script-setup macros as read-only globals: `defineProps`, `defineEmits`, `defineExpose`, `defineOptions`, `defineSlots`,
`defineModel`, and `withDefaults`.

When TypeScript is enabled, the factory also enables `vue/define-emits-declaration`, `vue/define-props-declaration`, and `vue/require-typed-ref`.

Use `vue.files` to limit Vue rules, macro globals, and Vue overrides to specific components.
Files outside that scope still receive the project's JavaScript or TypeScript rules. The same applies to all `.vue` files if you set `vue: false`.

## Svelte

Oxlint extracts `<script>` blocks from Svelte components. You don't need to configure a separate parser.

Like Vue files, Svelte files use TypeScript rules when TypeScript is enabled, and JavaScript rules otherwise, regardless of the `lang` attribute on each `<script>` block.

The package has no `svelte` option and adds no Svelte-specific rules.

Don't rely on these checks to cover markup, template expressions, or styles.

## Astro

Oxlint extracts frontmatter and supported `<script>` blocks from Astro pages. You don't need to configure a separate parser.

Like Vue files, Astro files use TypeScript rules when TypeScript is enabled, and JavaScript rules otherwise, regardless of the `lang` attribute on each `<script>` block.

The package has no `astro` option and adds no Astro-specific rules.

Don't rely on these checks to cover markup, template expressions, or styles.

## Physical Path Limits

Oxlint matches file patterns against the physical `.vue`, `.svelte`, or `.astro` file path.
The `lang` attribute doesn't change which rules the factory selects:

- When TypeScript is enabled, even a JavaScript `<script>` uses TypeScript rules. For example, Oxlint skips `no-undef` because TypeScript normally checks for undeclared names.
- When TypeScript is disabled, even a `<script lang="ts">` uses JavaScript rules.

If you know which components contain only JavaScript, you can restore `no-undef` for those files without changing how Oxlint checks the rest of the project:

```ts
// oxlint.config.ts
import { oxlint } from '@lumirelle/code-style/oxlint'

export default oxlint(
  {},
  {
    files: ['components/Plain.vue'],
    rules: { 'no-undef': 'error' },
  },
)
```

The [Vue example](https://github.com/lumirelle/code-style/blob/main/playground/vue/README.md) uses this pattern for a directory of legacy components. See [Scopes and File Replacement](./configuration.md#scopes-and-file-replacement) for the default file patterns.
