import { Autocomplete, useListCollection } from '@ark-ui/solid/autocomplete'
import { useFilter } from '@ark-ui/solid/locale'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

export const SearchForm = () => {
  const [submitted, setSubmitted] = createSignal<string | null>(null)
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['accessibility', 'animation', 'composition', 'forms', 'styling', 'testing', 'theming'],
    filter: contains,
  })

  return (
    <div class="stack">
      <form
        class={styles.Form}
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(String(new FormData(event.currentTarget).get('q') ?? ''))
        }}
      >
        <Autocomplete.Root
          class={styles.Root}
          collection={collection()}
          name="q"
          submitOnSelect
          onValueChange={(details) => filter(details.value)}
        >
          <Autocomplete.Label class={styles.Label}>Search guides</Autocomplete.Label>
          <Autocomplete.Control class={styles.Control}>
            <Autocomplete.Input class={styles.Input} type="search" placeholder="e.g. forms" />
          </Autocomplete.Control>
          <Portal>
            <Autocomplete.Positioner class={styles.Positioner}>
              <Autocomplete.Content class={styles.Content}>
                <Autocomplete.List class={styles.List}>
                  <For each={collection().items}>
                    {(item) => (
                      <Autocomplete.Item class={styles.Item} item={item}>
                        <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
                      </Autocomplete.Item>
                    )}
                  </For>
                </Autocomplete.List>
              </Autocomplete.Content>
            </Autocomplete.Positioner>
          </Portal>
        </Autocomplete.Root>
        <button type="submit" class={button.Root}>
          Search
        </button>
      </form>
      <output class={styles.Output}>Searched for: {submitted() ?? 'nothing yet'}</output>
    </div>
  )
}
