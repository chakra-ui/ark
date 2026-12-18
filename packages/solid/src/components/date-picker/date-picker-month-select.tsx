import { mergeProps } from '@zag-js/solid'
import { For } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useDatePickerContext } from './use-date-picker-context.ts'

export interface DatePickerMonthSelectBaseProps extends PolymorphicProps<'select'> {}
export interface DatePickerMonthSelectProps extends HTMLProps<'select'>, DatePickerMonthSelectBaseProps {}

export const DatePickerMonthSelect = (props: DatePickerMonthSelectProps) => {
  const datePicker = useDatePickerContext()
  const mergedProps = mergeProps(() => datePicker().getMonthSelectProps(), props)

  return (
    <ark.select {...mergedProps}>
      <For each={datePicker().getMonths()} keyed={false}>
        {(month) => (
          <ark.option value={month().value} disabled={month().disabled}>
            {month().label}
          </ark.option>
        )}
      </For>
    </ark.select>
  )
}
