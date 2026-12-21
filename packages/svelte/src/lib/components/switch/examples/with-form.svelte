<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'
  import { Switch } from '@ark-ui/svelte/switch'
  import button from 'styles/button.module.css'
  import fieldset from 'styles/fieldset.module.css'
  import styles from 'styles/switch.module.css'

  const channels = [
    { value: 'email', label: 'Email', defaultChecked: true },
    { value: 'push', label: 'Push notifications', defaultChecked: true },
    { value: 'sms', label: 'Text messages', defaultChecked: false },
  ]

  let saved = $state<string | null>(null)

  const handleSubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    const selected = new FormData(event.currentTarget).getAll('channel')
    saved = selected.length ? selected.join(', ') : 'nothing'
  }
</script>

<form class="stack" onsubmit={handleSubmit} onreset={() => (saved = null)}>
  <Fieldset.Root class={fieldset.Root}>
    <Fieldset.Legend class={fieldset.Legend}>Notify me by</Fieldset.Legend>
    {#each channels as channel (channel.value)}
      <Switch.Root class={styles.Root} name="channel" value={channel.value} defaultChecked={channel.defaultChecked}>
        <Switch.Control class={styles.Control}>
          <Switch.Thumb class={styles.Thumb} />
        </Switch.Control>
        <Switch.Label class={styles.Label}>{channel.label}</Switch.Label>
        <Switch.HiddenInput />
      </Switch.Root>
    {/each}
  </Fieldset.Root>
  <div class="hstack">
    <button class={button.Root} type="submit">Save</button>
    <button class={button.Root} type="reset">Reset</button>
  </div>
  {#if saved}
    <output>Saved: {saved}</output>
  {/if}
</form>
