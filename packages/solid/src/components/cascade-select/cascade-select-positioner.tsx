import { mergeProps } from '@zag-js/solid'
import { Show } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePresenceContext } from '../presence/index.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectPositionerBaseProps extends PolymorphicProps<'div'> {}
export interface CascadeSelectPositionerProps extends HTMLProps<'div'>, CascadeSelectPositionerBaseProps {}

export const CascadeSelectPositioner = (props: CascadeSelectPositionerProps) => {
  const cascadeSelect = useCascadeSelectContext()
  const presenceApi = usePresenceContext()
  const mergedProps = mergeProps(() => cascadeSelect().getPositionerProps(), props)

  return (
    <Show when={!presenceApi().unmounted}>
      <ark.div {...mergedProps} />
    </Show>
  )
}
