<script lang="ts">
  import { getDocument, isShadowRoot } from '@zag-js/dom-query'
  import { type Snippet, getAllContexts, mount, onMount, tick, unmount } from 'svelte'
  import { useEnvironmentContext } from '$lib/providers/environment'

  export interface PortalProps {
    /**
     * If true, the portal will not be rendered.
     */
    disabled?: boolean
    /**
     * The container to render the portal into.
     * Defaults to the environment's shadow root, or `document.body`.
     */
    container?: HTMLElement
    /**
     * The children to render in the portal.
     */
    children: Snippet
  }

  let { children, container, disabled = false }: PortalProps = $props()

  const env = useEnvironmentContext()

  const getPortalNode = () => {
    const rootNode = env().getRootNode()
    return isShadowRoot(rootNode) ? rootNode : getDocument(rootNode).body
  }

  const context = getAllContexts()

  let ready = $state(false)

  onMount(() => {
    tick().then(() => {
      ready = true
    })
  })

  $effect(() => {
    if (disabled || !ready) return

    const instance = mount(children, { target: container ?? getPortalNode(), context })

    return () => {
      void unmount(instance)
    }
  })
</script>

{#if disabled}
  {@render children?.()}
{/if}
