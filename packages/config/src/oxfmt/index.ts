import type { OxfmtConfig } from 'oxfmt'
import type { IgnorePatterns } from '../ignores.ts'
import { resolveIgnores } from '../ignores.ts'
import { missingPeer } from '../peer.ts'

export type { OxfmtConfig } from 'oxfmt'

// Key remapping preserves known properties alongside Oxfmt's string index signature.
export type OxfmtOptions = {
  [K in keyof OxfmtConfig as K extends 'ignorePatterns' ? never : K]: OxfmtConfig[K]
} & {
  /** Append patterns or replace the shared list with the callback result. */
  ignorePatterns?: IgnorePatterns
}

/** Creates a native Oxfmt configuration with shared formatting and file exclusions. */
export function oxfmt({ ignorePatterns, ...options }: OxfmtOptions = {}): OxfmtConfig {
  const error = missingPeer('oxfmt')
  if (error) throw error
  const { sortImports, ...settings } = structuredClone(options)
  return {
    printWidth: 120,
    semi: false,
    singleQuote: true,
    experimentalOperatorPosition: 'start',
    sortTailwindcss: true,
    ...settings,
    sortImports:
      typeof sortImports === 'boolean'
        ? sortImports
        : { partitionByNewline: true, newlinesBetween: false, ...sortImports },
    ignorePatterns: resolveIgnores(ignorePatterns),
  }
}
