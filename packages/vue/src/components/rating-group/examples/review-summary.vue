<script setup lang="ts">
import { RatingGroup } from '@ark-ui/vue/rating-group'
import { StarIcon } from 'lucide-vue-next'
import styles from 'styles/rating-group.module.css'

const average = 4.5
const reviews = 128
</script>

<template>
  <RatingGroup.Root :class="styles.Summary" :model-value="average" :step="0.5" read-only>
    <RatingGroup.Label :class="styles.Label">Customer rating</RatingGroup.Label>
    <div :class="styles.Score">
      <strong>{{ average }}</strong>
      <RatingGroup.Control :class="styles.Control">
        <RatingGroup.Context v-slot="{ items }">
          <RatingGroup.Item v-for="item in items" :key="item" :class="styles.Item" :index="item">
            <RatingGroup.ItemContext v-slot="{ highlighted }">
              <span :class="styles.ItemIndicator" :data-highlighted="highlighted ? '' : undefined">
                <StarIcon data-bg="" />
                <StarIcon data-fg="" fill="currentColor" />
              </span>
            </RatingGroup.ItemContext>
          </RatingGroup.Item>
        </RatingGroup.Context>
      </RatingGroup.Control>
    </div>
    <small>Based on {{ reviews }} reviews</small>
  </RatingGroup.Root>
</template>
