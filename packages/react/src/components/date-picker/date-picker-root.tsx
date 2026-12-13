'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef, useId } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.ts'
import { type UseDatePickerProps, useDatePicker } from './use-date-picker.ts'
import { DatePickerProvider } from './use-date-picker-context.ts'
import type { RootState } from '@zag-js/date-picker'

export interface DatePickerRootState extends RootState {}

export interface DatePickerRootBaseProps
  extends UseDatePickerProps, UsePresenceProps, PolymorphicProps<DatePickerRootState> {}
export interface DatePickerRootProps extends Assign<HTMLProps<'div'>, DatePickerRootBaseProps> {}

const splitRootProps = createSplitProps<UseDatePickerProps>()

export const DatePickerRoot = forwardRef<HTMLDivElement, DatePickerRootProps>((props, ref) => {
  const [presenceProps, datePickerProps] = splitPresenceProps(props)
  const [useDatePickerProps, localProps] = splitRootProps(datePickerProps, [
    'allowOutsideDaySelection',
    'allowUnavailableInRange',
    'closeOnSelect',
    'createCalendar',
    'defaultFocusedValue',
    'defaultOpen',
    'defaultValue',
    'defaultView',
    'disabled',
    'finalFocusEl',
    'fixedWeeks',
    'focusedValue',
    'format',
    'id',
    'ids',
    'initialFocusEl',
    'inline',
    'invalid',
    'locale',
    'max',
    'maxView',
    'min',
    'minView',
    'name',
    'numOfMonths',
    'onFocusChange',
    'onOpenChange',
    'onValueChange',
    'onViewChange',
    'onVisibleRangeChange',
    'open',
    'parse',
    'persistentElements',
    'placeholder',
    'positioning',
    'readOnly',
    'required',
    'selectionMode',
    'startOfWeek',
    'timeZone',
    'translations',
    'unavailable',
    'value',
    'view',
    'openOnClick',
    'showWeekNumbers',
    'maxSelectedDates',
  ])
  const id = useId()
  const datePicker = useDatePicker({ ...useDatePickerProps, id: useDatePickerProps.id ?? id })
  const presence = usePresence(mergeProps({ present: datePicker.open }, presenceProps))
  const mergedProps = mergeProps(datePicker.getRootProps(), localProps)

  return (
    <PopupParentProvider value={useDatePickerProps.id ?? id}>
      <DatePickerProvider value={datePicker}>
        <PresenceProvider value={presence}>
          <ark.div {...mergedProps} ref={ref} state={datePicker.getRootState()} />
        </PresenceProvider>
      </DatePickerProvider>
    </PopupParentProvider>
  )
})

DatePickerRoot.displayName = 'DatePickerRoot'
