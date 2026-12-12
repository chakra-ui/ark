---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Progress**: Remove `defaultValue`, `onValueChange` and the `ValueChangeDetails` type, and remove `setValue`,
  `setToMin` and `setToMax` from the API. Pass `value` from your own state. `value` starts at `min` when omitted.

  ```diff
  - <Progress.Root defaultValue={42} onValueChange={(details) => setValue(details.value)}>
  + <Progress.Root value={value}>
  ```

  In Vue, `v-model` and the `valueChange` event are gone; bind `:value`. In Svelte, `bind:value` is gone; pass `value`.
  In `@ark-ui/web`, `default-value` and the `valuechange` event are gone; set the `value` attribute.

- **Progress**: Fix a `NaN` percent when `min` equals `max`.
