import { SegmentGroup } from '@ark-ui/react/segment-group'
import { Toolbar } from '@ark-ui/react/toolbar'
import { ArrowUpDownIcon, FilterIcon, Share2Icon } from 'lucide-react'
import { useState } from 'react'
import segment from 'styles/segment-group.module.css'
import styles from 'styles/toolbar.module.css'

const views = ['List', 'Board', 'Calendar']

export const WithSegmentGroup = () => {
  const [view, setView] = useState('Board')

  return (
    <div className={styles.Editor}>
      <Toolbar.Root className={styles.Root} aria-label="Project">
        <Toolbar.Item value="filter" className={styles.Item}>
          <FilterIcon /> Filter
        </Toolbar.Item>
        <Toolbar.Item value="sort" className={styles.Item}>
          <ArrowUpDownIcon /> Sort
        </Toolbar.Item>
        <Toolbar.Separator className={styles.Separator} />
        <SegmentGroup.Root
          className={segment.Root}
          aria-label="View"
          value={view}
          onValueChange={(details) => details.value && setView(details.value)}
        >
          <SegmentGroup.Indicator className={segment.Indicator} />
          {views.map((item) => (
            <SegmentGroup.Item key={item} value={item} className={segment.Item}>
              <SegmentGroup.ItemText className={segment.ItemText}>{item}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          ))}
        </SegmentGroup.Root>
        <Toolbar.Separator className={styles.Separator} />
        <Toolbar.Item value="share" className={styles.Item}>
          <Share2Icon /> Share
        </Toolbar.Item>
      </Toolbar.Root>
      <p className={styles.Status}>Showing tasks as a {view.toLowerCase()}</p>
    </div>
  )
}
