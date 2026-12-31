import { describe, expect, it } from 'vitest'

describe('the public package entry', () => {
  it('loads both factories', async () => {
    const { oxfmt } = await import('@lumirelle/code-style/oxfmt')
    const { oxlint } = await import('@lumirelle/code-style/oxlint')
    expect(oxfmt()).toBeTypeOf('object')
    await expect(oxlint()).resolves.toBeTypeOf('object')
  })
})
