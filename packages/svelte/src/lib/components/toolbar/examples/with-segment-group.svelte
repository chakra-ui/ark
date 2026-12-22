<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'
  import { Toolbar } from '@ark-ui/svelte/toolbar'
  import { ArrowUpDownIcon, FilterIcon, Share2Icon } from 'lucide-svelte'
  import segment from 'styles/segment-group.module.css'
  import styles from 'styles/toolbar.module.css'

  const views = ['List', 'Board', 'Calendar']
  let view = $state<string | null>('Board')
</script>

<div class={styles.Editor}>
  <Toolbar.Root class={styles.Root} aria-label="Project">
    <Toolbar.Item value="filter" class={styles.Item}><FilterIcon /> Filter</Toolbar.Item>
    <Toolbar.Item value="sort" class={styles.Item}><ArrowUpDownIcon /> Sort</Toolbar.Item>
    <Toolbar.Separator class={styles.Separator} />
    <SegmentGroup.Root class={segment.Root} aria-label="View" bind:value={view}>
      <SegmentGroup.Indicator class={segment.Indicator} />
      {#each views as item (item)}
        <SegmentGroup.Item value={item} class={segment.Item}>
          <SegmentGroup.ItemText class={segment.ItemText}>{item}</SegmentGroup.ItemText>
        </SegmentGroup.Item>
      {/each}
    </SegmentGroup.Root>
    <Toolbar.Separator class={styles.Separator} />
    <Toolbar.Item value="share" class={styles.Item}><Share2Icon /> Share</Toolbar.Item>
  </Toolbar.Root>
  <p class={styles.Status}>Showing tasks as a {view?.toLowerCase()}</p>
</div>
