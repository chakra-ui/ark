---
'@ark-ui/solid': patch
---

- **Dialog**, **Drawer**, **Menu** and **Popover**: With `lazyMount` and `unmountOnExit`, the trigger dropped
  `aria-controls` while the content was open, so assistive technology lost the link between them. It now keeps it.
