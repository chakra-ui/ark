<script lang="ts">
  import { Editable, type EditableInteractOutsideDetails } from '@ark-ui/svelte/editable'
  import CheckIcon from 'lucide-svelte/icons/check'
  import PencilIcon from 'lucide-svelte/icons/pencil'
  import XIcon from 'lucide-svelte/icons/x'
  import styles from 'styles/editable.module.css'

  let value = $state('Click edit to start')
  let controlRef = $state<HTMLDivElement | null>(null)

  const keepEditing = (details: EditableInteractOutsideDetails) => {
    if (details.target instanceof Node && controlRef?.contains(details.target)) {
      details.preventDefault()
    }
  }
</script>

<Editable.Root
  getValueText={() => value}
  onCommit={(details) => (value = details.text)}
  onInteractOutside={keepEditing}
>
  <div class={styles.Root}>
    <span class={styles.Label}>Title</span>
    <div class={styles.Area}>
      <Editable.Input class={styles.Input} aria-label="Title" />
      <Editable.Preview class={styles.Preview}>{value}</Editable.Preview>
    </div>
    <Editable.Context>
      {#snippet render(editable)}
        <div class={styles.Control} bind:this={controlRef}>
          {#if editable().editing}
            <button type="button" class={styles.SubmitTrigger} aria-label="Save" onclick={() => editable().commit()}>
              <CheckIcon />
            </button>
            <button type="button" class={styles.CancelTrigger} aria-label="Cancel" onclick={() => editable().cancel()}>
              <XIcon />
            </button>
          {:else}
            <button type="button" class={styles.EditTrigger} aria-label="Edit" onclick={() => editable().edit()}>
              <PencilIcon />
            </button>
          {/if}
        </div>
      {/snippet}
    </Editable.Context>
  </div>
</Editable.Root>
