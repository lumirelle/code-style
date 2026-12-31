// @ts-check
import { oxlint } from '@lumirelle/code-style/oxlint'

// The nearest manifest declares CommonJS, so ambiguous `.js` files use CommonJS module rules.
export default oxlint()
