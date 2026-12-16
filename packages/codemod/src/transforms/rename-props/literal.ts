/** A prop value as a lookup key: `true`/`false` for booleans, `"text"` for strings, else the expression */
export function literalOf(value: string | undefined): string {
  if (value === undefined) return 'true'
  const braced = value.startsWith('{') && value.endsWith('}')
  const inner = braced ? value.slice(1, -1).trim() : value
  return /^(["'`]).*\1$/.test(inner) ? `"${inner.slice(1, -1)}"` : inner
}
