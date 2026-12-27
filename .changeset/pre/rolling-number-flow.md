---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
---

Add the `NumberFlow` component, which animates a number by rolling each digit to its new value.

```tsx
<NumberFlow.Root value={price} formatOptions={{ style: 'currency', currency: 'USD' }}>
  <NumberFlow.Segments />
  <NumberFlow.HiddenValueText />
</NumberFlow.Root>
```

Formatting goes through `Intl.NumberFormat`, including currency, percent, compact notation, and non-Latin numeral
systems. `spinMode` picks how digits roll: the way the value moved (`auto`), along their shortest path, always up or
down, or through every value in between (`continuous`), with configurable `spinTiming` (including `stagger`) and
`transformTiming`. The number snaps instead of rolling when the user prefers reduced motion, and `aria-live` announces
the settled value to screen readers.

Use `Segments` for the default rendering, or compose `Digit`, `DigitTrack`, `DigitCell`, and `Symbol` to style
individual digits and symbols.
