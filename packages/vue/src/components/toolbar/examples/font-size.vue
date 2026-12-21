<script setup lang="ts">
import { NumberInput } from '@ark-ui/vue/number-input'
import { Toolbar } from '@ark-ui/vue/toolbar'
import { MinusIcon, PlusIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import styles from 'styles/toolbar.module.css'

const min = 8
const max = 72

const size = ref<number | null>(16)
const current = computed(() => size.value ?? 16)
</script>

<template>
  <div :class="styles.Editor">
    <Toolbar.Root :class="styles.Root" aria-label="Formatting">
      <Toolbar.Item
        value="smaller"
        :class="styles.Item"
        aria-label="Decrease font size"
        :disabled="current <= min"
        @click="size = Math.max(min, current - 1)"
      >
        <MinusIcon />
      </Toolbar.Item>
      <Toolbar.Context v-slot="toolbar">
        <NumberInput.Root v-model="size" :ids="{ input: toolbar.getItemId('font-size') }" :min="min" :max="max">
          <Toolbar.Input value="font-size">
            <template #render="ctx">
              <NumberInput.Input v-bind="ctx.props" :class="styles.Input" aria-label="Font size" />
            </template>
          </Toolbar.Input>
        </NumberInput.Root>
      </Toolbar.Context>
      <Toolbar.Item
        value="larger"
        :class="styles.Item"
        aria-label="Increase font size"
        :disabled="current >= max"
        @click="size = Math.min(max, current + 1)"
      >
        <PlusIcon />
      </Toolbar.Item>
    </Toolbar.Root>
    <p :class="styles.Preview" :style="{ fontSize: `${current}px` }">Release notes</p>
  </div>
</template>
