<script setup lang="ts">
import { Marquee } from '@ark-ui/vue/marquee'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/marquee.module.css'

const items = [
  { name: 'Apple', logo: '🍎' },
  { name: 'Banana', logo: '🍌' },
  { name: 'Cherry', logo: '🍒' },
  { name: 'Grape', logo: '🍇' },
  { name: 'Watermelon', logo: '🍉' },
  { name: 'Strawberry', logo: '🍓' },
]

const playing = ref(true)
</script>

<template>
  <div class="stack">
    <Marquee.Root v-model:playing="playing" :class="styles.Root">
      <Marquee.Viewport :class="styles.Viewport">
        <Marquee.Content :class="styles.Content">
          <Marquee.Item v-for="item in items" :key="item.name" :class="styles.Item">
            <span :class="styles.ItemLogo">{{ item.logo }}</span>
            <span :class="styles.ItemName">{{ item.name }}</span>
          </Marquee.Item>
        </Marquee.Content>
      </Marquee.Viewport>
    </Marquee.Root>
    <button type="button" :class="button.Root" @click="playing = !playing">
      {{ playing ? 'Pause' : 'Play' }}
    </button>
  </div>
</template>
