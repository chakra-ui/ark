import { ToggleGroup } from '@ark-ui/react/toggle-group'
import { KanbanIcon, LayoutGridIcon, ListIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/toggle-group.module.css'

const tasks = [
  { title: 'Write release notes', status: 'doing' },
  { title: 'Review PR #482', status: 'todo' },
  { title: 'Update onboarding copy', status: 'done' },
  { title: 'Fix flaky upload test', status: 'todo' },
]

const statusLabel: Record<string, string> = { todo: 'To do', doing: 'In progress', done: 'Done' }

export const KeepSelection = () => {
  const [view, setView] = useState(['list'])

  return (
    <div className={styles.Views}>
      <ToggleGroup.Root
        className={styles.Root}
        aria-label="Task view"
        deselectable={false}
        value={view}
        onValueChange={(details) => setView(details.value)}
      >
        <ToggleGroup.Item value="list" aria-label="List" className={styles.Item}>
          <ListIcon />
        </ToggleGroup.Item>
        <ToggleGroup.Item value="grid" aria-label="Grid" className={styles.Item}>
          <LayoutGridIcon />
        </ToggleGroup.Item>
        <ToggleGroup.Item value="board" aria-label="Board" className={styles.Item}>
          <KanbanIcon />
        </ToggleGroup.Item>
      </ToggleGroup.Root>
      <ul className={styles.Tasks} data-view={view[0]}>
        {tasks.map((task) => (
          <li key={task.title} className={styles.Task} data-status={task.status}>
            {task.title}
            <span className={styles.TaskStatus}>{statusLabel[task.status]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
