<script module lang="ts">
  import type { RootState } from '@zag-js/date-picker'
  import type { Optional } from '$lib/types'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types.js'
  import type { UseDatePickerProps } from './use-date-picker.svelte.js'
  import type { UsePresenceProps } from '../presence/index.js'

  export interface DatePickerRootState extends RootState {}
  export interface DatePickerRootBaseProps
    extends
      Optional<UseDatePickerProps, 'id'>,
      UsePresenceProps,
      PolymorphicProps<'div', DatePickerRootState>,
      RefAttribute {}
  export interface DatePickerRootProps extends Assign<HTMLProps<'div'>, DatePickerRootBaseProps> {}
</script>

<script lang="ts">
  import { PopupParentProvider } from '$lib/utils/popup-parent'
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '../../utils/create-split-props.js'
  import { Ark } from '../factory/index.js'
  import { PresenceProvider, splitPresenceProps, usePresence } from '../presence/index.js'
  import { useDatePicker } from './use-date-picker.svelte.js'
  import { DatePickerProvider } from './use-date-picker-context.js'

  let {
    ref = $bindable(null),
    value = $bindable(),
    focusedValue = $bindable(),
    open = $bindable(),
    view = $bindable(),
    ...props
  }: DatePickerRootProps = $props()
  const providedId = $props.id()

  const [presenceProps, datePickerProps] = $derived(splitPresenceProps(props))
  const [useDatePickerProps, localProps] = $derived(
    createSplitProps<Optional<UseDatePickerProps, 'id'>>()(datePickerProps, [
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
    ]),
  )

  const resolvedProps = $derived<UseDatePickerProps>({
    ...useDatePickerProps,
    id: useDatePickerProps.id ?? providedId,
    value,
    onValueChange(details) {
      useDatePickerProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
    focusedValue,
    onFocusChange(details) {
      useDatePickerProps.onFocusChange?.(details)
      if (focusedValue !== undefined) focusedValue = details.focusedValue
    },
    open,
    onOpenChange(details) {
      useDatePickerProps.onOpenChange?.(details)
      if (open !== undefined) open = details.open
    },
    view,
    onViewChange(details) {
      useDatePickerProps.onViewChange?.(details)
      if (view !== undefined) view = details.view
    },
  })

  const datePicker = useDatePicker(() => resolvedProps)
  const presence = usePresence(() => ({ present: datePicker().open, ...presenceProps }))
  const mergedProps = $derived(mergeProps(datePicker().getRootProps(), localProps))

  PopupParentProvider(() => useDatePickerProps.id ?? providedId)

  DatePickerProvider(datePicker)
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps} state={datePicker().getRootState()} />
