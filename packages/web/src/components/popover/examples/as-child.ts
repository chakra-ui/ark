import '@ark-ui/web/popover'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-popover>
    <ark-popover-trigger><button type="button">Open Popover</button></ark-popover-trigger>
    <ark-popover-positioner>
      <ark-popover-content as-child>
        <section>Content</section>
      </ark-popover-content>
    </ark-popover-positioner>
  </ark-popover>`
}
