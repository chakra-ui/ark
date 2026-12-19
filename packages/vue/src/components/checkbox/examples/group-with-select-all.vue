<script setup lang="ts">
import { Checkbox } from '@ark-ui/vue/checkbox'
import { CheckIcon, MinusIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import styles from 'styles/checkbox.module.css'

const value = ref<string[]>([])

const items = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
  { label: 'Qwik', value: 'qwik', disabled: true },
]

const enabled = items.filter((item) => !item.disabled).map((item) => item.value)
const locked = computed(() => value.value.filter((v) => !enabled.includes(v)))

const handleSelectAll = (checked: boolean) => {
  value.value = checked ? [...locked.value, ...enabled] : locked.value
}

const selected = computed(() => enabled.filter((v) => value.value.includes(v)).length)
const allSelected = computed(() => selected.value === enabled.length)
const indeterminate = computed(() => selected.value > 0 && !allSelected.value)
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 10px">
    <output>Selected: {{ JSON.stringify(value) }}</output>

    <Checkbox.Root
      :class="styles.Root"
      :checked="indeterminate ? 'indeterminate' : allSelected"
      @checked-change="(e) => handleSelectAll(!!e.checked)"
    >
      <Checkbox.Control :class="styles.Control">
        <Checkbox.Indicator :class="styles.Indicator">
          <CheckIcon />
        </Checkbox.Indicator>
        <Checkbox.Indicator :class="styles.Indicator" indeterminate>
          <MinusIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label :class="styles.Label">JSX Frameworks</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>

    <Checkbox.Group :class="styles.Group" style="margin-inline-start: 1rem" v-model="value" name="framework">
      <Checkbox.Root
        :class="styles.Root"
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :disabled="item.disabled"
      >
        <Checkbox.Control :class="styles.Control">
          <Checkbox.Indicator :class="styles.Indicator">
            <CheckIcon />
          </Checkbox.Indicator>
          <Checkbox.Indicator :class="styles.Indicator" indeterminate>
            <MinusIcon />
          </Checkbox.Indicator>
        </Checkbox.Control>
        <Checkbox.Label :class="styles.Label">{{ item.label }}</Checkbox.Label>
        <Checkbox.HiddenInput />
      </Checkbox.Root>
    </Checkbox.Group>
  </div>
</template>
