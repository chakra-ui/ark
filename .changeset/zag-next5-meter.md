---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Meter**: Remove `defaultValue`, `onValueChange`, `api.setValue`, `api.setToMin` and `api.setToMax`, and the
  `ValueChangeDetails` type. Pass `value` from your own state. In Vue, `v-model` and the `valueChange` event are
  removed; in Svelte, `bind:value`; in `@ark-ui/web`, the `default-value` attribute and `valuechange` event.

  ```diff
  - <Meter.Root defaultValue={24}>
  + <Meter.Root value={24}>
  ```
