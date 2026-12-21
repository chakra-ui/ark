import { Portal } from '@ark-ui/react/portal'
import { Tooltip } from '@ark-ui/react/tooltip'
import { useRef, useState } from 'react'
import styles from 'styles/tooltip.module.css'

const files = [
  'invoice-0042.pdf',
  'Q3 board meeting – financial summary and forecast.xlsx',
  'logo.svg',
  'customer-interviews-transcripts-march-2026-final-v2.docx',
]

const FileName = (props: { name: string }) => {
  const ref = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  return (
    <Tooltip.Root
      open={open}
      onOpenChange={(details) => {
        const el = ref.current
        setOpen(details.open && !!el && el.scrollWidth > el.clientWidth)
      }}
      positioning={{ placement: 'right' }}
    >
      <Tooltip.Trigger ref={ref} className={styles.FileName}>
        {props.name}
      </Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner className={styles.Positioner}>
          <Tooltip.Content className={styles.Content}>{props.name}</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  )
}

export const TruncatedText = () => (
  <ul className={styles.Files}>
    {files.map((name) => (
      <li key={name}>
        <FileName name={name} />
      </li>
    ))}
  </ul>
)
