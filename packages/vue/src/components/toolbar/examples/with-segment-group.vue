<script setup lang="ts">
import { SegmentGroup } from '@ark-ui/vue/segment-group'
import { Toolbar } from '@ark-ui/vue/toolbar'
import { ArrowUpDownIcon, FilterIcon, Share2Icon } from 'lucide-vue-next'
import { ref } from 'vue'
import segment from 'styles/segment-group.module.css'
import styles from 'styles/toolbar.module.css'

const views = ['List', 'Board', 'Calendar']
const view = ref('Board')
</script>

<template>
  <div :class="styles.Editor">
    <Toolbar.Root :class="styles.Root" aria-label="Project">
      <Toolbar.Item value="filter" :class="styles.Item">
        <FilterIcon />
        Filter
      </Toolbar.Item>
      <Toolbar.Item value="sort" :class="styles.Item">
        <ArrowUpDownIcon />
        Sort
      </Toolbar.Item>
      <Toolbar.Separator :class="styles.Separator" />
      <SegmentGroup.Root v-model="view" :class="segment.Root" aria-label="View">
        <SegmentGroup.Indicator :class="segment.Indicator" />
        <SegmentGroup.Item v-for="item in views" :key="item" :value="item" :class="segment.Item">
          <SegmentGroup.ItemText :class="segment.ItemText">{{ item }}</SegmentGroup.ItemText>
        </SegmentGroup.Item>
      </SegmentGroup.Root>
      <Toolbar.Separator :class="styles.Separator" />
      <Toolbar.Item value="share" :class="styles.Item">
        <Share2Icon />
        Share
      </Toolbar.Item>
    </Toolbar.Root>
    <p :class="styles.Status">Showing tasks as a {{ view.toLowerCase() }}</p>
  </div>
</template>
