<script lang="ts">
  import { Toast, Toaster, createToaster } from '@ark-ui/svelte/toast'

  const toaster = createToaster({ placement: 'bottom', duration: Infinity })
</script>

<button type="button" onclick={() => toaster.create({ title: 'Custom root' })}>Show toast</button>
<Toaster {toaster}>
  {#snippet children(toast)}
    <Toast.Root>
      {#snippet asChild(props)}
        <article {...props()} data-testid="toast-host">
          <Toast.GhostBefore />
          <Toast.Title>{toast().title}</Toast.Title>
          <Toast.GhostAfter />
        </article>
      {/snippet}
    </Toast.Root>
  {/snippet}
</Toaster>
