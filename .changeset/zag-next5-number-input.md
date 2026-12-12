---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **NumberInput**: Write `onValueInvalid` reasons in kebab-case: `range-underflow` and `range-overflow`.

  ```diff
  - if (details.reason === 'rangeOverflow') {}
  + if (details.reason === 'range-overflow') {}
  ```

- **NumberInput**: Inside `Field.Root`, the field's helper and error text now describe the control through
  `aria-describedby` (React, Solid, Svelte and Vue).
- **NumberInput**: Add `data-readonly` to the root, label, control and input, and the `input-paste` and `form-reset`
  change reasons.
