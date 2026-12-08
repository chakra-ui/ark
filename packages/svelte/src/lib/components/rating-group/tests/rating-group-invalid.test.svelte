<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'
</script>

<RatingGroup.Root count={3} invalid>
  <RatingGroup.Label>Label</RatingGroup.Label>
  <RatingGroup.Control>
    {#each [1, 2, 3] as index (index)}
      <RatingGroup.Item {index} />
    {/each}
  </RatingGroup.Control>
  <RatingGroup.HiddenInput />
</RatingGroup.Root>
