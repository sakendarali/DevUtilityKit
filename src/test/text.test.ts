import { describe, it, expect } from 'vitest'
import {
  computeTextStats,
  removeExtraSpaces,
  removeDuplicateLines,
  toCamelCase,
  toPascalCase,
  toSnakeCase,
  toKebabCase,
} from '@/utils/text'

describe('Text Utilities', () => {
  it('computes correct statistics', () => {
    const text = 'Hello world!\nSecond line.'
    const stats = computeTextStats(text)
    expect(stats.characters).toBe(25)
    expect(stats.words).toBe(4)
    expect(stats.lines).toBe(2)
  })

  it('removes extra spaces and blank lines', () => {
    const text = '  Hello    world!   \n\n\n\n  Next line.  '
    const cleaned = removeExtraSpaces(text)
    expect(cleaned).toBe('Hello world!\n\nNext line.')
  })

  it('removes duplicate lines', () => {
    const text = 'apple\nbanana\napple\norange\nbanana'
    const unique = removeDuplicateLines(text)
    expect(unique).toBe('apple\nbanana\norange')
  })

  it('converts casing styles accurately', () => {
    const input = 'hello_world test'
    expect(toCamelCase(input)).toBe('helloWorldTest')
    expect(toPascalCase(input)).toBe('HelloWorldTest')
    expect(toSnakeCase(input)).toBe('hello_world_test')
    expect(toKebabCase(input)).toBe('hello-world-test')
  })
})
