---
'@ark-ui/react': minor
'@ark-ui/solid': minor
'@ark-ui/svelte': minor
'@ark-ui/vue': minor
'@ark-ui/web': minor
---

- **Storage**: Add `@ark-ui/<framework>/storage`. Create a value with `createLocalStorage`, `createSessionStorage` or
  `createCookieStorage`, then read and write it with `useStorage`, which updates when it changes on the page or in
  another tab. Web exports the three creators.
