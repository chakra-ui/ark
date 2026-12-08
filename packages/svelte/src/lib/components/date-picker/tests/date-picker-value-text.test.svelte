<script lang="ts">
  import { DatePicker, parseDate } from '@ark-ui/svelte/date-picker'
</script>

<DatePicker.Root defaultValue={[parseDate('2024-01-15')]} selectionMode="multiple">
  <DatePicker.ValueText placeholder="Select date">
    {#snippet children(ctx)}
      <span data-testid={`value-${ctx.index}`}>
        {ctx.valueAsString}
        <button type="button" onclick={() => ctx.remove()}>Remove {ctx.valueAsString}</button>
      </span>
    {/snippet}
  </DatePicker.ValueText>
</DatePicker.Root>
