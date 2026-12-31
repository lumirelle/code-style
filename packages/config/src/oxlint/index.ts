import type { Composer } from '@oxlint-flat-config/composer'
import type { ConfigInput } from 'oxlint-flat-config'
import { missingPeer } from '../peer.ts'
import { createBlocks } from './blocks.ts'
import { resolveProject } from './project.ts'
import { findCallerConfigLocation, selectTypeAware } from './semantic.ts'
import type { OxlintOptions } from './types.ts'

export type * from './types.ts'
export type { Composer } from '@oxlint-flat-config/composer'
export type { ConfigInput } from 'oxlint-flat-config'

type Awaitable<T> = T | Promise<T>

// Both helpers probe the Oxlint CLI during module initialization.
const runtime =
  missingPeer('oxlint') ?? (await Promise.all([import('@oxlint-flat-config/composer'), import('oxlint-flat-config')]))

/**
 * Creates the native Oxlint configuration for the calling project.
 *
 * The factory locates its calling config from the current stack, records an explicit root
 * `typeAware` value in a versioned shared-symbol registry on `globalThis`, and resolves
 * conditional rule selection from that record or an exact `--type-aware` CLI token before `--`.
 * Nested configs select the same rules without emitting inherited options. The root config must
 * evaluate first in a shared JavaScript context with a compatible registry protocol; see the
 * package README and configuration guide for the limits of native roots, wrappers, editors,
 * isolated contexts, protocol mismatches and later Composer edits.
 *
 * @param options - Flat native options; see {@link OxlintOptions}.
 * @param userConfigs - Native flat configs, nested arrays, falsy values or awaitables appended after built-ins.
 * @returns A thenable Composer of named blocks resolving to a native Oxlint config.
 */
export function oxlint(options: OxlintOptions = {}, ...userConfigs: Awaitable<ConfigInput>[]): Composer {
  if (runtime instanceof Error) throw runtime
  const [{ composer }, { globalIgnores }] = runtime
  const location = findCallerConfigLocation()
  const typeAwareMode = selectTypeAware(location, options.typeAware)
  return composer(...createBlocks(options, resolveProject(location), typeAwareMode, globalIgnores), ...userConfigs)
}
