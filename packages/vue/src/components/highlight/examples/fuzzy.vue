<script setup lang="ts">
import { HighlightFuzzy } from '@ark-ui/vue/highlight'
import { ref } from 'vue'
import field from 'styles/field.module.css'
import styles from 'styles/highlight.module.css'

const branches = ['main', 'feat/billing-portal', 'fix/login-redirect', 'chore/upgrade-deps', 'feat/dark-mode-toggle']

const query = ref('fxlg')
</script>

<template>
  <div :class="styles.Root">
    <input
      :class="field.Input"
      type="text"
      aria-label="Filter branches"
      placeholder="Filter branches..."
      v-model="query"
    />
    <ul :class="styles.List">
      <li v-for="branch in branches" :key="branch">
        <HighlightFuzzy :text="branch" :query="query" />
      </li>
    </ul>
  </div>
</template>
