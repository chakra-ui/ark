<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  const props: Omit<Steps.RootProps, 'items'> = $props()

  const items = [
    { value: 'first', title: 'First', description: 'Contact Info' },
    { value: 'second', title: 'Second', description: 'Date & Time' },
    { value: 'third', title: 'Third', description: 'Select Rooms' },
  ]
</script>

<Steps.Root {items} {...props}>
  <Steps.List>
    {#each items as item, index}
      <Steps.Item value={item.value}>
        <Steps.Trigger>
          <Steps.Indicator>{index + 1}</Steps.Indicator>
          <span>{item.title}</span>
        </Steps.Trigger>
        <Steps.Separator />
      </Steps.Item>
    {/each}
  </Steps.List>
  {#each items as item (item.value)}
    <Steps.Content value={item.value}>{item.title} - {item.description}</Steps.Content>
  {/each}
  <Steps.CompletedContent>Steps Complete</Steps.CompletedContent>
  <Steps.PrevTrigger>Back</Steps.PrevTrigger>
  <Steps.NextTrigger>Next</Steps.NextTrigger>
</Steps.Root>
