<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseQrCodeProps } from './use-qr-code.svelte.ts'

  export interface QrCodeRootBaseProps extends Optional<UseQrCodeProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface QrCodeRootProps extends Assign<HTMLProps<'div'>, QrCodeRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps, reflect } from '@zag-js/svelte'
  import { createSplitProps } from '../../utils/create-split-props.ts'
  import { Ark } from '../factory/index.ts'
  import { QrCodeProvider } from './use-qr-code-context.ts'
  import { useQrCode } from './use-qr-code.svelte.ts'

  let { ref = $bindable(null), value = $bindable(), ...props }: QrCodeRootProps = $props()
  const providedId = $props.id()

  const [useQrCodeProps, localProps] = $derived(
    createSplitProps<Optional<UseQrCodeProps, 'id'>>()(props, [
      'defaultValue',
      'encoding',
      'excavate',
      'finderMode',
      'id',
      'ids',
      'onValueChange',
      'shape',
      'value',
      'pixelSize',
    ]),
  )

  const resolvedProps = $derived<UseQrCodeProps>({
    ...useQrCodeProps,
    id: useQrCodeProps.id ?? providedId,
    value,
    onValueChange(details) {
      useQrCodeProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const qrCode = useQrCode(() => resolvedProps)
  const mergedProps = $derived(mergeProps(qrCode().getRootProps(), localProps))

  QrCodeProvider(qrCode)
</script>

<Ark as="div" bind:ref {...mergedProps} />
