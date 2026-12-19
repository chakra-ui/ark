<script setup lang="ts">
import { Steps } from '@ark-ui/vue/steps'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

const password = ref('')
const code = ref('')
const verified = ref(false)

const isValidCode = (value: string) => /^\d{6}$/.test(value)

const items = computed(() => [
  { value: 'password', title: 'Confirm password', invalid: !password.value, locked: verified.value },
  { value: 'scan', title: 'Scan QR code', locked: verified.value },
  { value: 'verify', title: 'Enter code', invalid: !isValidCode(code.value), locked: verified.value },
])

const onNext = () => {
  if (isValidCode(code.value)) verified.value = true
}
</script>

<template>
  <Steps.Root :class="styles.Root" :items="items" linear>
    <Steps.List :class="styles.List">
      <Steps.Item v-for="(item, index) in items" :key="item.value" :class="styles.Item" :value="item.value">
        <Steps.Trigger :class="styles.Trigger">
          <Steps.Indicator :class="styles.Indicator">{{ index + 1 }}</Steps.Indicator>
          <span>{{ item.title }}</span>
        </Steps.Trigger>
        <Steps.Separator :class="styles.Separator" />
      </Steps.Item>
    </Steps.List>

    <Steps.Content :class="styles.Content" value="password">
      <div :class="field.Root">
        <label :class="field.Label" for="2fa-password">Password</label>
        <input id="2fa-password" v-model="password" type="password" :class="field.Input" />
      </div>
    </Steps.Content>

    <Steps.Content :class="styles.Content" value="scan">Scan the QR code with your authenticator app.</Steps.Content>

    <Steps.Content :class="styles.Content" value="verify">
      <div :class="field.Root">
        <label :class="field.Label" for="2fa-code">6-digit code</label>
        <input id="2fa-code" v-model="code" inputmode="numeric" :class="field.Input" />
      </div>
    </Steps.Content>

    <Steps.CompletedContent :class="styles.CompletedContent">
      Two-factor authentication is on. The earlier steps are locked.
    </Steps.CompletedContent>

    <div :class="styles.Actions">
      <Steps.PrevTrigger :class="button.Root">Back</Steps.PrevTrigger>
      <Steps.NextTrigger :class="button.Root" data-variant="solid" @click="onNext">Next</Steps.NextTrigger>
    </div>
  </Steps.Root>
</template>
