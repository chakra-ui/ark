<script setup lang="ts">
import { Fieldset } from '@ark-ui/vue/fieldset'
import { RadioGroup } from '@ark-ui/vue/radio-group'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/radio-group.module.css'

const lengths = [
  { value: '15', label: '15 min · quick question' },
  { value: '30', label: '30 min · product demo' },
  { value: '60', label: '60 min · onboarding session' },
]

const invalid = ref(false)
const booked = ref<string | null>(null)

const handleSubmit = (event: Event) => {
  const length = new FormData(event.currentTarget as HTMLFormElement).get('length')
  invalid.value = !length
  booked.value = length ? `Booked a ${length} min call` : null
}

const handleReset = () => {
  invalid.value = false
  booked.value = null
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="handleSubmit" @reset="handleReset">
    <Fieldset.Root :class="fieldset.Root" :invalid="invalid">
      <Fieldset.Legend :class="fieldset.Legend">Meeting length</Fieldset.Legend>
      <RadioGroup.Root :class="styles.Root" name="length" required @value-change="invalid = false">
        <RadioGroup.Item v-for="length in lengths" :key="length.value" :class="styles.Item" :value="length.value">
          <RadioGroup.ItemControl :class="styles.ItemControl" />
          <RadioGroup.ItemText :class="styles.ItemText">{{ length.label }}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      </RadioGroup.Root>
      <Fieldset.ErrorText :class="fieldset.ErrorText">Choose how long you need.</Fieldset.ErrorText>
    </Fieldset.Root>
    <div class="hstack">
      <button :class="button.Root" type="submit">Book call</button>
      <button :class="button.Root" type="reset">Reset</button>
    </div>
    <output v-if="booked">{{ booked }}</output>
  </form>
</template>
