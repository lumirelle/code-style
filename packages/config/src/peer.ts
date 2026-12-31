export function ensurePeer(tool: 'oxfmt' | 'oxlint'): void {
  try {
    import.meta.resolve(tool)
  } catch (error) {
    throw new Error(`Install "${tool}" as a dev dependency to use ${tool}() from @lumirelle/code-style.`, {
      cause: error,
    })
  }
}
