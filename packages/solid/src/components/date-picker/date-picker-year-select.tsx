import { mergeProps } from '@zag-js/solid'
import { For } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useDatePickerContext } from './use-date-picker-context.ts'

export interface DatePickerYearSelectBaseProps extends PolymorphicProps<'select'> {}
export interface DatePickerYearSelectProps extends HTMLProps<'select'>, DatePickerYearSelectBaseProps {}

export const DatePickerYearSelect = (props: DatePickerYearSelectProps) => {
  const datePicker = useDatePickerContext()
  const mergedProps = mergeProps(() => datePicker().getYearSelectProps(), props)

  return (
    <ark.select {...mergedProps}>
      <For each={datePicker().getYears()} keyed={false}>
        {(year) => (
          <ark.option value={year().value} disabled={year().disabled}>
            {year().label}
          </ark.option>
        )}
      </For>
    </ark.select>
  )
}
