import { HighlightFuzzy } from '@ark-ui/solid/highlight'
import { For, createSignal } from 'solid-js'
import field from 'styles/field.module.css'
import styles from 'styles/highlight.module.css'

const branches = ['main', 'feat/billing-portal', 'fix/login-redirect', 'chore/upgrade-deps', 'feat/dark-mode-toggle']

export const Fuzzy = () => {
  const [query, setQuery] = createSignal('fxlg')
  return (
    <div class={styles.Root}>
      <input
        class={field.Input}
        type="text"
        aria-label="Filter branches"
        placeholder="Filter branches..."
        value={query()}
        onInput={(e) => setQuery(e.currentTarget.value)}
      />
      <ul class={styles.List}>
        <For each={branches}>
          {(branch) => (
            <li>
              <HighlightFuzzy text={branch} query={query()} />
            </li>
          )}
        </For>
      </ul>
    </div>
  )
}
