import { onSettled, untrack } from 'solid-js'
import type { JSX } from '@solidjs/web'

interface FrameContentProps {
  onMount?(): void
  onUnmount?(): void
  children?: JSX.Element
}

export const FrameContent = (props: FrameContentProps) => {
  onSettled(() => {
    untrack(() => props.onMount)?.()
    return () => untrack(() => props.onUnmount)?.()
  })

  return <>{props.children}</>
}
