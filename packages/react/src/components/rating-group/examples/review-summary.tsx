import { RatingGroup } from '@ark-ui/react/rating-group'
import { StarIcon } from 'lucide-react'
import styles from 'styles/rating-group.module.css'

const average = 4.5
const reviews = 128

export const ReviewSummary = () => (
  <RatingGroup.Root className={styles.Summary} value={average} step={0.5} readOnly>
    <RatingGroup.Label className={styles.Label}>Customer rating</RatingGroup.Label>
    <div className={styles.Score}>
      <strong>{average}</strong>
      <RatingGroup.Control className={styles.Control}>
        <RatingGroup.Context>
          {({ items }) =>
            items.map((item) => (
              <RatingGroup.Item className={styles.Item} key={item} index={item}>
                <RatingGroup.ItemContext>
                  {({ highlighted }) => (
                    <span className={styles.ItemIndicator} data-highlighted={highlighted ? '' : undefined}>
                      <StarIcon data-bg="" />
                      <StarIcon data-fg="" fill="currentColor" />
                    </span>
                  )}
                </RatingGroup.ItemContext>
              </RatingGroup.Item>
            ))
          }
        </RatingGroup.Context>
      </RatingGroup.Control>
    </div>
    <small>Based on {reviews} reviews</small>
  </RatingGroup.Root>
)
