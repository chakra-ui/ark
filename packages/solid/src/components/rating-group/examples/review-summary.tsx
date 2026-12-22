import { RatingGroup } from '@ark-ui/solid/rating-group'
import { StarIcon } from 'lucide-solid'
import { For } from 'solid-js'
import styles from 'styles/rating-group.module.css'

const average = 4.5
const reviews = 128

export const ReviewSummary = () => (
  <RatingGroup.Root class={styles.Summary} value={average} step={0.5} readOnly>
    <RatingGroup.Label class={styles.Label}>Customer rating</RatingGroup.Label>
    <div class={styles.Score}>
      <strong>{average}</strong>
      <RatingGroup.Control class={styles.Control}>
        <RatingGroup.Context>
          {(context) => (
            <For each={context().items} keyed={false}>
              {(item) => (
                <RatingGroup.Item class={styles.Item} index={item()}>
                  <RatingGroup.ItemContext>
                    {(itemContext) => (
                      <span class={styles.ItemIndicator} data-highlighted={itemContext().highlighted ? '' : undefined}>
                        <StarIcon data-bg="" />
                        <StarIcon data-fg="" fill="currentColor" />
                      </span>
                    )}
                  </RatingGroup.ItemContext>
                </RatingGroup.Item>
              )}
            </For>
          )}
        </RatingGroup.Context>
      </RatingGroup.Control>
    </div>
    <small>Based on {reviews} reviews</small>
  </RatingGroup.Root>
)
