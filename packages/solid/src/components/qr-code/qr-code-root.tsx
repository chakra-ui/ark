import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UseQrCodeProps, useQrCode } from './use-qr-code.ts'
import { QrCodeProvider } from './use-qr-code-context.ts'

export interface QrCodeRootBaseProps extends UseQrCodeProps, PolymorphicProps<'div'> {}
export interface QrCodeRootProps extends HTMLProps<'div'>, QrCodeRootBaseProps {}

export const QrCodeRoot = (props: QrCodeRootProps) => {
  const [useQrCodeProps, restProps] = createSplitProps<UseQrCodeProps>()(props, [
    'defaultValue',
    'encoding',
    'excavate',
    'finderMode',
    'id',
    'ids',
    'onValueChange',
    'pixelSize',
    'shape',
    'value',
  ])

  const api = useQrCode(useQrCodeProps)
  const mergedProps = mergeProps(() => api().getRootProps(), restProps)

  return (
    <QrCodeProvider value={api}>
      <ark.div {...mergedProps} />
    </QrCodeProvider>
  )
}
