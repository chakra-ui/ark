<script lang="ts">
  import { type Snippet, getAllContexts, mount, onMount, tick, unmount } from 'svelte'

  export interface PortalProps {
    /**
     * If true, the portal will not be rendered.
     */
    disabled?: boolean
    /**
     * The container to render the portal into.
     */
    container?: HTMLElement
    /**
     * The children to render in the portal.
     */
    children: Snippet
  }

  let { children, container = globalThis.document?.body, disabled = false }: PortalProps = $props()

  const context = getAllContexts()

  let ready = $state(false)

  onMount(() => {
    tick().then(() => {
      ready = true
    })
  })

  $effect(() => {
    if (disabled || !ready) return

    const instance = mount(children, { target: container, context })

    return () => {
      void unmount(instance)
    }
  })
</script>

{#if disabled}
  {@render children?.()}
{/if}
