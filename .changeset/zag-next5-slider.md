---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Slider**: Submit a range's values under `name`, instead of `name[]`.
- **Slider**: Add `scale` for log and custom scales.

  ```tsx
  <Slider.Root scale="log" min={20} max={20000} />
  ```
