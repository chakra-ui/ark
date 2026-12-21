import { Tooltip } from '@ark-ui/solid/tooltip'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/tooltip.module.css'

const files = [
  'invoice-0042.pdf',
  'Q3 board meeting – financial summary and forecast.xlsx',
  'logo.svg',
  'customer-interviews-transcripts-march-2026-final-v2.docx',
]

const FileName = (props: { name: string }) => {
  let ref: HTMLButtonElement | undefined
  const [open, setOpen] = createSignal(false)

  return (
    <Tooltip.Root
      open={open()}
      onOpenChange={(details) => setOpen(details.open && !!ref && ref.scrollWidth > ref.clientWidth)}
      positioning={{ placement: 'right' }}
    >
      <Tooltip.Trigger ref={ref} class={styles.FileName}>
        {props.name}
      </Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner class={styles.Positioner}>
          <Tooltip.Content class={styles.Content}>{props.name}</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  )
}

export const TruncatedText = () => (
  <ul class={styles.Files}>
    <For each={files}>
      {(name) => (
        <li>
          <FileName name={name} />
        </li>
      )}
    </For>
  </ul>
)
