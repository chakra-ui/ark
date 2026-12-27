---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
---

- **Steps**: Remove `completedValues`, `defaultCompletedValues`, `onCompletedChange` and the `CompletedChangeDetails`
  type. Mark a step done from your own data with `completed: true` on its item.

  ```diff
  - <Steps.Root items={items} completedValues={['shipping']}>
  + <Steps.Root items={items.map((item) => ({ ...item, completed: item.value === 'shipping' }))}>
  ```

- **Steps**: Rename the item flags `disabled` to `hidden` and `editable` to `locked` (`locked: true` replaces
  `editable: false`). Remove `canSkip` and `canComplete` from the API; add `isLastStep` and `completedCount`.
- **Steps**: Rename the `prev-trigger` change reason to `previous-trigger`, and add `reason` to the `onValueChange`
  details: `trigger-click`, `next-trigger`, `previous-trigger`, `skip-trigger` or `script`.
