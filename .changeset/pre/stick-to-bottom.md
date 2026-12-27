---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
---

- **ScrollArea**: Add the `useStickToBottom` hook for chat and log views. It keeps the newest rows in view, stops
  following when the user scrolls up, and reports `unseen` when rows arrive below. Call `scrollToBottom` to follow
  again.
