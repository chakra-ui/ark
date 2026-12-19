import { useTimeout } from '@ark-ui/solid/timers'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'

export const Timeout = () => {
  const [copied, setCopied] = createSignal(false)
  const timeout = useTimeout()

  const copy = () => {
    setCopied(true)
    timeout.start(1500, () => setCopied(false))
  }

  return (
    <button type="button" class={button.Root} onClick={copy}>
      {copied() ? 'Copied' : 'Copy link'}
    </button>
  )
}
