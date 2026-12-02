'use client'
import { Toc } from '@ark-ui/react/toc'
import { css } from 'styled-system/css'

interface TocEntry {
  title: string
  url: string
  items: TocEntry[]
}

interface Props {
  entries?: TocEntry[]
}

interface Item {
  value: string
  depth: number
  title: string
}

const flatten = (entries: TocEntry[] = [], depth = 2): Item[] =>
  entries.flatMap((entry) => [
    { value: entry.url.replace(/^#/, ''), depth, title: entry.title },
    ...flatten(entry.items, depth + 1),
  ])

const styles = {
  title: css({ textStyle: 'sm', fontWeight: 'semibold', py: '1.5', ps: '4' }),
  list: css({ position: 'relative', display: 'flex', flexDirection: 'column' }),
  indicator: css({
    top: 'var(--top)',
    left: '0',
    height: 'var(--height)',
    borderLeftWidth: '2px',
    borderColor: 'colorPalette.default',
    transitionProperty: 'top, height',
    transitionDuration: 'normal',
    transitionTimingFunction: 'default',
    _motionReduce: { transition: 'none' },
  }),
  link: css({
    display: 'flex',
    width: 'fit-content',
    py: '1.5',
    ps: '4',
    pe: '4',
    color: 'fg.muted',
    textStyle: { base: 'md', md: 'sm' },
    transitionDuration: 'normal',
    transitionProperty: 'color',
    transitionTimingFunction: 'default',
    _hover: { color: 'fg.default' },
    '&[data-active]': { color: 'fg.default' },
    '[data-depth]:not([data-depth="2"]) > &': { ps: '8' },
  }),
}

export const TableOfContent = (props: Props) => {
  const items = flatten(props.entries)

  return (
    <Toc.Root items={items}>
      <Toc.Nav>
        <Toc.Title className={styles.title}>On this page</Toc.Title>
        <Toc.List className={styles.list}>
          <Toc.Indicator className={styles.indicator} />
          {items.map((item) => (
            <Toc.Item key={item.value} item={item}>
              <Toc.Link href={`#${item.value}`} className={styles.link}>
                {item.title}
              </Toc.Link>
            </Toc.Item>
          ))}
        </Toc.List>
      </Toc.Nav>
    </Toc.Root>
  )
}
