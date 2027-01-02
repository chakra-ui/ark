import { type JSX, createComponent } from '@solidjs/web'
import { untrack } from 'solid-js'
import { createContext } from './create-context.ts'

const [PopupParentContext, usePopupParentContext] = createContext<string | undefined>({
  hookName: 'usePopupParentContext',
  providerName: '<PopupParentProvider />',
  strict: false,
})

interface PopupParentProviderProps {
  value: string | undefined
  children?: JSX.Element
}

// a popup keeps its id, and nested popups read it once
const PopupParentProvider = (props: PopupParentProviderProps) =>
  createComponent(PopupParentContext, {
    value: untrack(() => props.value),
    get children() {
      return props.children
    },
  })

export { PopupParentProvider, usePopupParentContext }
