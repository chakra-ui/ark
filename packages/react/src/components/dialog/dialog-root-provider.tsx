'use client'

import { mergeProps } from '@zag-js/react'
import type { ReactNode } from 'react'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { RenderStrategyPropsProvider, splitRenderStrategyProps } from '../../utils/render-strategy.ts'
import type { PolymorphicProps } from '../factory.ts'
import type { UsePresenceProps } from '../presence/index.ts'
import { PresenceProvider, usePresence } from '../presence/index.ts'
import { splitPresenceProps } from '../presence/split-presence-props.ts'
import type { UseDialogReturn } from './use-dialog.ts'
import { DialogProvider } from './use-dialog-context.ts'

interface RootProviderProps {
  value: UseDialogReturn
}

export interface DialogRootProviderBaseProps extends RootProviderProps, UsePresenceProps, PolymorphicProps {}
export interface DialogRootProviderProps extends DialogRootProviderBaseProps {
  children?: ReactNode | undefined
}

export const DialogRootProvider = (props: DialogRootProviderProps) => {
  const [presenceProps, { value: dialog, children }] = splitPresenceProps(props)
  const [renderStrategyProps] = splitRenderStrategyProps(presenceProps)
  const presence = usePresence(mergeProps({ present: dialog.open }, presenceProps))

  return (
    <PopupParentProvider value={dialog.id}>
      <DialogProvider value={dialog}>
        <RenderStrategyPropsProvider value={renderStrategyProps}>
          <PresenceProvider value={presence}>{children}</PresenceProvider>
        </RenderStrategyPropsProvider>
      </DialogProvider>
    </PopupParentProvider>
  )
}
