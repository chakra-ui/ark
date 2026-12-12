---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Timer**: Rename `progressPercent` to `progress` in the API. It rises from 0 to 1 for a countdown too; use
  `1 - progress` for a draining bar. `reset()` while running returns to the start and stops; use `restart()` to keep
  running.
