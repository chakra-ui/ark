<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
</script>

<Editable.Root defaultValue="Hello">
  {#snippet asChild(props)}
    <section data-testid="editable-root" {...props()}>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
    </section>
  {/snippet}
</Editable.Root>
