import { ToggleGroup } from '@ark-ui/solid/toggle-group'
import { Toolbar } from '@ark-ui/solid/toolbar'
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, BoldIcon, ItalicIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Dynamic } from '@solidjs/web'
import styles from 'styles/toolbar.module.css'

const formats = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic', icon: ItalicIcon },
]

const alignments = [
  { value: 'left', label: 'Align left', icon: AlignLeftIcon },
  { value: 'center', label: 'Align center', icon: AlignCenterIcon },
  { value: 'right', label: 'Align right', icon: AlignRightIcon },
]

export const WithToggleGroup = () => {
  const [format, setFormat] = createSignal<string[]>([])
  const [align, setAlign] = createSignal(['left'])

  return (
    <div class={styles.Editor}>
      <Toolbar.Root class={styles.Root} aria-label="Formatting">
        <Toolbar.Context>
          {(toolbar) => (
            <>
              <ToggleGroup.Root
                class={styles.Group}
                aria-label="Text style"
                ids={{ item: toolbar().getItemId }}
                rovingFocus={false}
                multiple
                value={format()}
                onValueChange={(details) => setFormat(details.value)}
              >
                <For each={formats}>
                  {(item) => (
                    <Toolbar.Item
                      value={item.value}
                      render={(props) => (
                        <ToggleGroup.Item
                          {...props({ class: styles.Item, 'aria-label': item.label })}
                          value={item.value}
                        >
                          <Dynamic component={item.icon} />
                        </ToggleGroup.Item>
                      )}
                    />
                  )}
                </For>
              </ToggleGroup.Root>
              <Toolbar.Separator class={styles.Separator} />
              <ToggleGroup.Root
                class={styles.Group}
                aria-label="Text alignment"
                ids={{ item: toolbar().getItemId }}
                rovingFocus={false}
                deselectable={false}
                value={align()}
                onValueChange={(details) => setAlign(details.value)}
              >
                <For each={alignments}>
                  {(item) => (
                    <Toolbar.Item
                      value={item.value}
                      render={(props) => (
                        <ToggleGroup.Item
                          {...props({ class: styles.Item, 'aria-label': item.label })}
                          value={item.value}
                        >
                          <Dynamic component={item.icon} />
                        </ToggleGroup.Item>
                      )}
                    />
                  )}
                </For>
              </ToggleGroup.Root>
            </>
          )}
        </Toolbar.Context>
      </Toolbar.Root>
      <p class={styles.Preview} data-format={format().join(' ')} data-align={align()[0]}>
        Meeting notes, Thursday 10:00
      </p>
    </div>
  )
}
