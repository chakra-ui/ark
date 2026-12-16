---
'@ark-ui/react': patch
---

- **Locale**: `useFilter`, `useDateFormatter` and `useCollator` return the same instance across renders while their
  options and locale stay the same, including when the options are an inline object. A filter or formatter used as a
  memo dependency no longer re-runs that memo on every render.
- **Highlight**: `useHighlight` returns the same chunks across renders while `text`, `query` and the options stay the
  same.
