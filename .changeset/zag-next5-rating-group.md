---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **RatingGroup**: Replace `allowHalf` with `step` (`allow-half` with `step` in `@ark-ui/web`). Use `step={0.5}` for
  half stars.
- **RatingGroup**: Replace the item state's `half` with `fill`, how much of the item is highlighted from `0` to `1`.
  Each item sets `--rating-group-item-fill`, so CSS can clip a star at any step. `ark-rating-group-item-indicator` no
  longer sets `data-half`.

  ```diff
  - [data-half] .star { clip-path: inset(0 50% 0 0); }
  + .star { clip-path: inset(0 calc(100% - var(--rating-group-item-fill)) 0 0); }
  ```

- **RatingGroup**: Submit an empty value while unrated, instead of `-1`, so `required` catches it.
- **RatingGroup**: Add `invalid`, and `reason` to the `onValueChange` details.
