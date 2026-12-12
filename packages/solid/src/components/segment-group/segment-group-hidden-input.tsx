import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useSegmentGroupContext } from './use-segment-group-context.ts'

export interface SegmentGroupHiddenInputBaseProps extends PolymorphicProps<'input'> {}
export interface SegmentGroupHiddenInputProps extends HTMLProps<'input'>, SegmentGroupHiddenInputBaseProps {}

export const SegmentGroupHiddenInput = (props: SegmentGroupHiddenInputProps) => {
  const segmentGroup = useSegmentGroupContext()
  const mergedProps = mergeProps(() => segmentGroup().getHiddenInputProps(), props)

  return <ark.input {...mergedProps} />
}
