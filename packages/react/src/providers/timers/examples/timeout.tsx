import { useTimeout } from '@ark-ui/react/timers'
import { useState } from 'react'
import button from 'styles/button.module.css'

export const Timeout = () => {
  const [copied, setCopied] = useState(false)
  const timeout = useTimeout()

  const copy = () => {
    setCopied(true)
    timeout.start(1500, () => setCopied(false))
  }

  return (
    <button type="button" className={button.Root} onClick={copy}>
      {copied ? 'Copied' : 'Copy link'}
    </button>
  )
}
