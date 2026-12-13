import type { RootState } from '@zag-js/date-picker'
import { mergeProps } from '@zag-js/solid'
import { createUniqueId } from 'solid-js'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseDatePickerProps, useDatePicker } from './use-date-picker.ts'
import { DatePickerProvider } from './use-date-picker-context.ts'

export interface DatePickerRootState extends RootState {}

export interface DatePickerRootBaseProps
  extends UseDatePickerProps, UsePresenceProps, PolymorphicProps<'div', DatePickerRootState> {}
export interface DatePickerRootProps extends HTMLProps<'div'>, DatePickerRootBaseProps {}

export const DatePickerRoot = (props: DatePickerRootProps) => {
  const [presenceProps, datePickerProps] = splitPresenceProps(props)
  const [useDatePickerProps, localProps] = createSplitProps<UseDatePickerProps>()(datePickerProps, [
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
    'maxSelectedDates',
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
    'openOnClick',
    'parse',
    'persistentElements',
    'placeholder',
    'positioning',
    'readOnly',
    'required',
    'selectionMode',
    'showWeekNumbers',
    'startOfWeek',
    'timeZone',
    'translations',
    'unavailable',
    'value',
    'view',
  ])
  const id = createUniqueId()
  const api = useDatePicker(() => ({ ...useDatePickerProps, id: useDatePickerProps.id ?? id }))
  const apiPresence = usePresence(mergeProps(presenceProps, () => ({ present: api().open })))
  const mergedProps = mergeProps(() => api().getRootProps(), localProps)

  return (
    <PopupParentProvider value={useDatePickerProps.id ?? id}>
      <DatePickerProvider value={api}>
        <PresenceProvider value={apiPresence}>
          <ark.div {...mergedProps} state={api().getRootState()} />
        </PresenceProvider>
      </DatePickerProvider>
    </PopupParentProvider>
  )
}
