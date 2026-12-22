import { SegmentGroup } from '@ark-ui/solid/segment-group'
import { Toolbar } from '@ark-ui/solid/toolbar'
import { ArrowUpDownIcon, FilterIcon, Share2Icon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import segment from 'styles/segment-group.module.css'
import styles from 'styles/toolbar.module.css'

const views = ['List', 'Board', 'Calendar']

export const WithSegmentGroup = () => {
  const [view, setView] = createSignal('Board')

  return (
    <div class={styles.Editor}>
      <Toolbar.Root class={styles.Root} aria-label="Project">
        <Toolbar.Item value="filter" class={styles.Item}>
          <FilterIcon /> Filter
        </Toolbar.Item>
        <Toolbar.Item value="sort" class={styles.Item}>
          <ArrowUpDownIcon /> Sort
        </Toolbar.Item>
        <Toolbar.Separator class={styles.Separator} />
        <SegmentGroup.Root
          class={segment.Root}
          aria-label="View"
          value={view()}
          onValueChange={(details) => details.value && setView(details.value)}
        >
          <SegmentGroup.Indicator class={segment.Indicator} />
          <For each={views}>
            {(item) => (
              <SegmentGroup.Item value={item} class={segment.Item}>
                <SegmentGroup.ItemText class={segment.ItemText}>{item}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            )}
          </For>
        </SegmentGroup.Root>
        <Toolbar.Separator class={styles.Separator} />
        <Toolbar.Item value="share" class={styles.Item}>
          <Share2Icon /> Share
        </Toolbar.Item>
      </Toolbar.Root>
      <p class={styles.Status}>Showing tasks as a {view().toLowerCase()}</p>
    </div>
  )
}
