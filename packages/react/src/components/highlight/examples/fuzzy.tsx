import { HighlightFuzzy } from '@ark-ui/react/highlight'
import { useState } from 'react'
import field from 'styles/field.module.css'
import styles from 'styles/highlight.module.css'

const branches = ['main', 'feat/billing-portal', 'fix/login-redirect', 'chore/upgrade-deps', 'feat/dark-mode-toggle']

export const Fuzzy = () => {
  const [query, setQuery] = useState('fxlg')
  return (
    <div className={styles.Root}>
      <input
        className={field.Input}
        type="text"
        aria-label="Filter branches"
        placeholder="Filter branches..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className={styles.List}>
        {branches.map((branch) => (
          <li key={branch}>
            <HighlightFuzzy text={branch} query={query} />
          </li>
        ))}
      </ul>
    </div>
  )
}
