---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **NumberFlow**: Remove `defaultValue`, `onValueChange`, `api.setValue` and the `ValueChangeDetails` type. Pass `value`
  from your own state. In Vue, `v-model` becomes `:value`; in Svelte, `bind:value` becomes `value`; in `@ark-ui/web`,
  `default-value` becomes `value`.
- **NumberFlow**: Replace `trend` and `continuous` with `spinMode`: `"auto"` (default) rolls every digit the way the
  value moved, `"shorter"` takes each digit's shortest path, `"increasing"` and `"decreasing"` always roll one way, and
  `"continuous"` spins through every value in between. The `Trend` type becomes `SpinMode`.

  ```diff
  - <NumberFlow.Root value={seconds} trend={-1}>
  + <NumberFlow.Root value={seconds} spinMode="decreasing">
  ```

- **NumberFlow**: Replace `live` with `aria-live` (`"off"`, `"polite"` or `"assertive"`). In `@ark-ui/web`, set
  `live="polite"`.
- **NumberFlow**: Move `stagger` to `spinTiming.stagger`, and remove `respectMotionPreference`. The roll always snaps
  when the user prefers reduced motion.
- **NumberFlow**: Rename `onAnimationStart` and `onAnimationComplete` to `onSpinStart` and `onSpinEnd`,
  `AnimationDetails` to `SpinDetails`, and `api.animating` to `api.spinning`. The root's `data-state` is `"spinning"`
  instead of `"rolling"`.
