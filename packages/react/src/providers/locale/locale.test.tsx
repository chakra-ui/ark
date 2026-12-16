import { renderHook } from '@testing-library/react'
import { useCollator } from './use-collator.ts'
import { useDateFormatter } from './use-date-formatter.ts'
import { useFilter } from './use-filter.ts'

describe('locale hooks', () => {
  it('should return the same filter when the options are an equal inline object', () => {
    const { result, rerender } = renderHook(() => useFilter({ sensitivity: 'base' }))
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })

  it('should return a new filter when an option changes', () => {
    const { result, rerender } = renderHook(({ sensitivity }) => useFilter({ sensitivity }), {
      initialProps: { sensitivity: 'base' as Intl.CollatorOptions['sensitivity'] },
    })
    const first = result.current
    rerender({ sensitivity: 'case' })
    expect(result.current).not.toBe(first)
    expect(result.current.contains('Ark', 'ark')).toBe(false)
  })

  it('should return the same date formatter when the options are an equal inline object', () => {
    const { result, rerender } = renderHook(() => useDateFormatter({ dateStyle: 'short' }))
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })

  it('should return the same collator when the options are an equal inline object', () => {
    const { result, rerender } = renderHook(() => useCollator({ sensitivity: 'base' }))
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })
})
