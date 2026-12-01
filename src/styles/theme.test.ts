import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

// The site draws every gray from Tailwind's stone and every size from its type
// scale. A render check only sees the pages that exist, so these guard the source.
const SRC = join(import.meta.dirname, '..')
const files = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
  .filter(f => /\.(?:tsx?|css)$/.test(f) && !/\.test\.tsx?$/.test(f))
  .map(f => ({
    path: relative(SRC, join(SRC, f)),
    text: readFileSync(join(SRC, f), 'utf8'),
  }))

function offenders(pattern: RegExp) {
  return files.flatMap(({ path, text }) =>
    [
      ...text.matchAll(pattern),
    ].map(m => `${path}: ${m[0]}`))
}

describe('theme', () => {
  it('scans the source', () => {
    expect(files.length).toBeGreaterThan(20)
  })

  it('uses no gray but stone', () => {
    expect(offenders(/\b(?:slate|gray|zinc|neutral|taupe|mauve|olive|mist)-\d{2,3}\b/g)).toEqual([])
  })

  it('sizes text from the type scale only', () => {
    expect(offenders(/\btext-\[(?:[\d.]|length:)[^\]]*\]/g)).toEqual([])
  })
})
