# Changelog guide

Every change to a published package brings a changeset in `.changeset/`. Write it for someone reading the changelog
after upgrading, not for the reviewer reading the diff.

## Format

```md
---
'@ark-ui/react': patch
'@ark-ui/solid': patch
'@ark-ui/svelte': patch
'@ark-ui/vue': patch
---

- **ColorPicker**: Inside a `Field`, the hidden input now takes the field's control id, so the field label and native
  validation target it.
```

- List only the packages the change touches. Include `@ark-ui/web` when web changes.
- Start each bullet with the component in PascalCase and bold: `**FileUpload**`, `**NavigationMenu**`.
- Lead with an imperative verb (`Add`, `Fix`, `Remove`, `Rename`) and name the exact API in backticks.
- Wrap at 120 characters. One bullet per change.

## Breaking changes

Say what broke and how to migrate, with a short diff when the change isn't a one-word rename:

````md
- **Dialog**: Replace `closeOnEscape`, `closeOnInteractOutside` and the outside-event callbacks with `dismissable`.

  ```diff
  - <Dialog.Root closeOnInteractOutside={false}>
  + <Dialog.Root dismissable={(details) => details.reason !== 'interact-outside'}>
  ```
````

Add the same migration to the upgrade guide.

## What to skip

Internal refactors, test-only changes, docs-only changes and dependency bumps users won't notice. If you can't say what
a user would notice, check before writing one.

## Further reading

Segun's [changeset-writing](https://github.com/segunadebayo/design-eng-skills) skill covers bump decisions and wording
in depth, and Zag's `design-notes/changelog-guide.md` follows the same rules.
