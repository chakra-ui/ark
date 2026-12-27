---
'@ark-ui/svelte': patch
---

- **Frame**: Content now renders inside the iframe document. It was mounted into the body that `srcdoc` replaced, so
  nothing showed.
- **FocusTrap**: An `autofocus` field inside the trap now gets focus when the trap starts, matching React, Solid and
  Vue.
