<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'
  import { StarIcon } from 'lucide-svelte'
  import styles from 'styles/rating-group.module.css'

  const average = 4.5
  const reviews = 128
</script>

<RatingGroup.Root class={styles.Summary} value={average} step={0.5} readOnly>
  <RatingGroup.Label class={styles.Label}>Customer rating</RatingGroup.Label>
  <div class={styles.Score}>
    <strong>{average}</strong>
    <RatingGroup.Control class={styles.Control}>
      <RatingGroup.Context>
        {#snippet render(ratingGroup)}
          {#each ratingGroup().items as item}
            <RatingGroup.Item class={styles.Item} index={item}>
              <RatingGroup.ItemContext>
                {#snippet render(itemState)}
                  <span class={styles.ItemIndicator} data-highlighted={itemState().highlighted ? '' : undefined}>
                    <StarIcon data-bg="" />
                    <StarIcon data-fg="" fill="currentColor" />
                  </span>
                {/snippet}
              </RatingGroup.ItemContext>
            </RatingGroup.Item>
          {/each}
        {/snippet}
      </RatingGroup.Context>
    </RatingGroup.Control>
  </div>
  <small>Based on {reviews} reviews</small>
</RatingGroup.Root>
