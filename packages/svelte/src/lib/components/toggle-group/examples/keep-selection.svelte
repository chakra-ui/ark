<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'
  import KanbanIcon from 'lucide-svelte/icons/kanban'
  import LayoutGridIcon from 'lucide-svelte/icons/layout-grid'
  import ListIcon from 'lucide-svelte/icons/list'
  import styles from 'styles/toggle-group.module.css'

  const tasks = [
    { title: 'Write release notes', status: 'doing' },
    { title: 'Review PR #482', status: 'todo' },
    { title: 'Update onboarding copy', status: 'done' },
    { title: 'Fix flaky upload test', status: 'todo' },
  ]

  const statusLabel: Record<string, string> = { todo: 'To do', doing: 'In progress', done: 'Done' }

  let view = $state(['list'])
</script>

<div class={styles.Views}>
  <ToggleGroup.Root bind:value={view} deselectable={false} aria-label="Task view" class={styles.Root}>
    <ToggleGroup.Item value="list" aria-label="List" class={styles.Item}>
      <ListIcon />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="grid" aria-label="Grid" class={styles.Item}>
      <LayoutGridIcon />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="board" aria-label="Board" class={styles.Item}>
      <KanbanIcon />
    </ToggleGroup.Item>
  </ToggleGroup.Root>
  <ul class={styles.Tasks} data-view={view[0]}>
    {#each tasks as task (task.title)}
      <li class={styles.Task} data-status={task.status}>
        {task.title}
        <span class={styles.TaskStatus}>{statusLabel[task.status]}</span>
      </li>
    {/each}
  </ul>
</div>
