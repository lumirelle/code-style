import { spawnSync } from 'node:child_process'
import process from 'node:process'
import type { NormalizedDiagnostic } from '../scripts/oxlint-report.ts'
import { normalizeOxlintReport, requireOxlintReport } from '../scripts/oxlint-report.ts'
import { OXLINT_BIN } from '../scripts/tooling.ts'
import type { StackCatalog, StackExample } from './stacks.ts'
import { createStackCatalog } from './stacks.ts'

export interface StackLintResult {
  status: number | null
  files: number
  diagnostics: NormalizedDiagnostic[]
  stdout: string
  stderr: string
}

export interface StackGateResult extends StackLintResult {
  name: string
}

/**
 * Lints one Stack example from its own directory with real Oxlint.
 *
 * Discovery uses the example's `oxlint.config.ts` (including nested configs where a Stack ships
 * them) and treats any warning as a failure through `--deny-warnings`.
 */
export function lintStackExample(example: StackExample, patterns: string[] = ['.']): StackLintResult {
  const result = spawnSync(process.execPath, [OXLINT_BIN, '--deny-warnings', '--format', 'json', ...patterns], {
    cwd: example.directory,
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  })
  if (result.error) {
    throw result.error
  }
  const { stdout, stderr } = result
  const { status, report } = requireOxlintReport(`Stack example "${example.name}"`, result)
  return {
    status,
    stdout,
    stderr,
    ...normalizeOxlintReport(report, example.directory),
  }
}

/** Runs the clean-example gate over every registered Stack example. */
export async function runCleanStackGate(catalog: StackCatalog = createStackCatalog()): Promise<StackGateResult[]> {
  const examples = await catalog.list()
  const results: StackGateResult[] = []
  for (const example of examples) {
    results.push({ name: example.name, ...lintStackExample(example) })
  }
  return results
}
