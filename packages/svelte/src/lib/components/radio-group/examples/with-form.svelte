<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'
  import { RadioGroup } from '@ark-ui/svelte/radio-group'
  import button from 'styles/button.module.css'
  import fieldset from 'styles/fieldset.module.css'
  import styles from 'styles/radio-group.module.css'

  const lengths = [
    { value: '15', label: '15 min · quick question' },
    { value: '30', label: '30 min · product demo' },
    { value: '60', label: '60 min · onboarding session' },
  ]

  let invalid = $state(false)
  let booked = $state<string | null>(null)

  const handleSubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    const length = new FormData(event.currentTarget).get('length')
    invalid = !length
    booked = length ? `Booked a ${length} min call` : null
  }

  const handleReset = () => {
    invalid = false
    booked = null
  }
</script>

<form class="stack" novalidate onsubmit={handleSubmit} onreset={handleReset}>
  <Fieldset.Root class={fieldset.Root} {invalid}>
    <Fieldset.Legend class={fieldset.Legend}>Meeting length</Fieldset.Legend>
    <RadioGroup.Root class={styles.Root} name="length" required onValueChange={() => (invalid = false)}>
      {#each lengths as length (length.value)}
        <RadioGroup.Item class={styles.Item} value={length.value}>
          <RadioGroup.ItemControl class={styles.ItemControl} />
          <RadioGroup.ItemText class={styles.ItemText}>{length.label}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      {/each}
    </RadioGroup.Root>
    <Fieldset.ErrorText class={fieldset.ErrorText}>Choose how long you need.</Fieldset.ErrorText>
  </Fieldset.Root>
  <div class="hstack">
    <button class={button.Root} type="submit">Book call</button>
    <button class={button.Root} type="reset">Reset</button>
  </div>
  {#if booked}
    <output>{booked}</output>
  {/if}
</form>
