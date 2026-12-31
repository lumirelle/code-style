export function missingPeer(tool: 'oxfmt' | 'oxlint'): Error | undefined {
  try {
    import.meta.resolve(tool)
  } catch (error) {
    return new Error(`Install "${tool}" as a dev dependency to use ${tool}() from @lumirelle/code-style.`, {
      cause: error,
    })
  }
}
