import { ToggleGroup } from '@ark-ui/solid/toggle-group'
import { KanbanIcon, LayoutGridIcon, ListIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import styles from 'styles/toggle-group.module.css'

const tasks = [
  { title: 'Write release notes', status: 'doing' },
  { title: 'Review PR #482', status: 'todo' },
  { title: 'Update onboarding copy', status: 'done' },
  { title: 'Fix flaky upload test', status: 'todo' },
]

const statusLabel: Record<string, string> = { todo: 'To do', doing: 'In progress', done: 'Done' }

export const KeepSelection = () => {
  const [view, setView] = createSignal(['list'])

  return (
    <div class={styles.Views}>
      <ToggleGroup.Root
        class={styles.Root}
        aria-label="Task view"
        deselectable={false}
        value={view()}
        onValueChange={(details) => setView(details.value)}
      >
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
      <ul class={styles.Tasks} data-view={view()[0]}>
        <For each={tasks}>
          {(task) => (
            <li class={styles.Task} data-status={task.status}>
              {task.title}
              <span class={styles.TaskStatus}>{statusLabel[task.status]}</span>
            </li>
          )}
        </For>
      </ul>
    </div>
  )
}
