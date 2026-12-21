<script setup lang="ts">
import { ToggleGroup } from '@ark-ui/vue/toggle-group'
import { KanbanIcon, LayoutGridIcon, ListIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/toggle-group.module.css'

const tasks = [
  { title: 'Write release notes', status: 'doing' },
  { title: 'Review PR #482', status: 'todo' },
  { title: 'Update onboarding copy', status: 'done' },
  { title: 'Fix flaky upload test', status: 'todo' },
]

const statusLabel: Record<string, string> = { todo: 'To do', doing: 'In progress', done: 'Done' }

const view = ref(['list'])
</script>

<template>
  <div :class="styles.Views">
    <ToggleGroup.Root v-model="view" :deselectable="false" aria-label="Task view" :class="styles.Root">
      <ToggleGroup.Item value="list" aria-label="List" :class="styles.Item">
        <ListIcon />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="grid" aria-label="Grid" :class="styles.Item">
        <LayoutGridIcon />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="board" aria-label="Board" :class="styles.Item">
        <KanbanIcon />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
    <ul :class="styles.Tasks" :data-view="view[0]">
      <li v-for="task in tasks" :key="task.title" :class="styles.Task" :data-status="task.status">
        {{ task.title }}
        <span :class="styles.TaskStatus">{{ statusLabel[task.status] }}</span>
      </li>
    </ul>
  </div>
</template>
