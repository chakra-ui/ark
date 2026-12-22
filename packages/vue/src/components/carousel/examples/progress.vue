<script setup lang="ts">
import { Carousel, useCarousel } from '@ark-ui/vue/carousel'
import { computed, nextTick, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/carousel.module.css'

const steps = [
  {
    title: 'Connect your bank',
    text: 'Link an account so spending shows up on its own. We never store your password.',
  },
  { title: 'Set a monthly budget', text: 'Pick a limit for groceries, rent and the rest. You can change it any time.' },
  { title: 'Get an alert before you overspend', text: 'We nudge you at 80% of a budget, not after the fact.' },
  { title: 'Invite your partner', text: 'Share budgets with one person and see each other’s spending.' },
]

const carousel = useCarousel({ count: steps.length, translations: { previousTrigger: 'Back', nextTrigger: 'Next' } })
const done = ref(false)
const progress = computed(() => ((carousel.value.page + 1) / steps.length) * 100)

const replay = async () => {
  done.value = false
  await nextTick()
  carousel.value.scrollToIndex(0, true)
}
</script>

<template>
  <div v-if="done" :class="styles.Root">
    <div :class="styles.Step">
      <h3>You’re all set</h3>
      <p>Your budget is ready. You can change any of these steps in Settings.</p>
    </div>
    <button :class="button.Root" @click="replay">Replay tour</button>
  </div>
  <Carousel.RootProvider v-else :class="styles.Root" :value="carousel">
    <div :class="styles.ProgressTrack">
      <div :class="styles.ProgressFill" :style="{ width: `${progress}%` }" />
    </div>
    <Carousel.Viewport :class="styles.Viewport">
      <Carousel.Item v-for="(step, index) in steps" :key="index" :class="styles.Item" :index="index">
        <div :class="styles.Step">
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </div>
      </Carousel.Item>
    </Carousel.Viewport>
    <div :class="styles.Footer">
      <Carousel.PrevTrigger :class="button.Root">Back</Carousel.PrevTrigger>
      <Carousel.ProgressText :class="styles.ProgressText">
        Step {{ carousel.page + 1 }} of {{ steps.length }}
      </Carousel.ProgressText>
      <Carousel.NextTrigger v-if="carousel.canScrollNext" :class="button.Root" data-variant="solid">
        Next
      </Carousel.NextTrigger>
      <button v-else :class="button.Root" data-variant="solid" @click="done = true">Get started</button>
    </div>
  </Carousel.RootProvider>
</template>
