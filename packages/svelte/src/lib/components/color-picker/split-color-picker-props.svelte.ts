import type { Optional } from '$lib/types'
import { createSplitProps } from '$lib/utils/create-split-props'
import type { UseColorPickerProps } from './use-color-picker.svelte.ts'

const splitFn = createSplitProps<Optional<UseColorPickerProps, 'id'>>()

export const splitColorPickerProps = <T extends Optional<UseColorPickerProps, 'id'>>(props: T) =>
  splitFn(props, [
    'closeOnSelect',
    'defaultOpen',
    'defaultValue',
    'defaultFormat',
    'disabled',
    'dismissable',
    'finalFocusEl',
    'format',
    'gamut',
    'id',
    'ids',
    'initialFocusEl',
    'invalid',
    'locale',
    'name',
    'onFormatChange',
    'onOpenChange',
    'onValueChange',
    'onValueChangeEnd',
    'open',
    'parentId',
    'persistentElements',
    'positioning',
    'readOnly',
    'required',
    'translations',
    'value',
    'inline',
  ])
