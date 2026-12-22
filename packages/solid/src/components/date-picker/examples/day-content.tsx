import { type DateValue, DatePicker } from '@ark-ui/solid/date-picker'
import { getLocalTimeZone, isWeekend, today } from '@internationalized/date'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-solid'
import { For, Show, createSignal } from 'solid-js'
import styles from 'styles/date-picker.module.css'

const start = today(getLocalTimeZone())
const soldOut = [start.add({ days: 2 }), start.add({ days: 3 }), start.add({ days: 10 })]

const nightlyRate = (date: DateValue) => (isWeekend(date, 'en-US') ? 165 : 120)

const formatDate = (date: DateValue) =>
  date.toDate(getLocalTimeZone()).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export const DayContent = () => {
  const [value, setValue] = createSignal<DateValue[]>([])

  const nights = () => {
    const [checkIn, checkOut] = value()
    return checkIn && checkOut ? checkOut.compare(checkIn) : 0
  }
  const total = () =>
    Array.from({ length: nights() }, (_, i) => nightlyRate(value()[0].add({ days: i }))).reduce(
      (sum, rate) => sum + rate,
      0,
    )

  return (
    <DatePicker.Root
      class={styles.Root}
      inline
      selectionMode="range"
      min={start}
      unavailable={soldOut}
      value={value()}
      onValueChange={(details) => setValue(details.value)}
    >
      <div class={styles.Content}>
        <DatePicker.View view="day" class={styles.View}>
          <DatePicker.Context>
            {(datePicker) => (
              <>
                <DatePicker.ViewControl class={styles.ViewControl}>
                  <DatePicker.PrevTrigger class={styles.PrevTrigger}>
                    <ChevronLeftIcon />
                  </DatePicker.PrevTrigger>
                  <DatePicker.RangeText class={styles.RangeText} />
                  <DatePicker.NextTrigger class={styles.NextTrigger}>
                    <ChevronRightIcon />
                  </DatePicker.NextTrigger>
                </DatePicker.ViewControl>
                <DatePicker.Table class={styles.Table}>
                  <DatePicker.TableHead class={styles.TableHead}>
                    <DatePicker.TableRow class={styles.TableRow}>
                      <For each={datePicker().weekDays} keyed={false}>
                        {(weekDay) => (
                          <DatePicker.TableHeader class={styles.TableHeader}>{weekDay().short}</DatePicker.TableHeader>
                        )}
                      </For>
                    </DatePicker.TableRow>
                  </DatePicker.TableHead>
                  <DatePicker.TableBody class={styles.TableBody}>
                    <For each={datePicker().weeks} keyed={false}>
                      {(week) => (
                        <DatePicker.TableRow class={styles.TableRow}>
                          <For each={week()} keyed={false}>
                            {(day) => (
                              <DatePicker.TableCell class={styles.TableCell} value={day()}>
                                <DatePicker.TableCellTrigger
                                  class={`${styles.TableCellTrigger} ${styles.PriceCellTrigger}`}
                                >
                                  {day().day}
                                  <span class={styles.DayPrice}>
                                    {soldOut.some((date) => date.compare(day()) === 0)
                                      ? 'Full'
                                      : `$${nightlyRate(day())}`}
                                  </span>
                                </DatePicker.TableCellTrigger>
                              </DatePicker.TableCell>
                            )}
                          </For>
                        </DatePicker.TableRow>
                      )}
                    </For>
                  </DatePicker.TableBody>
                </DatePicker.Table>
              </>
            )}
          </DatePicker.Context>
        </DatePicker.View>
        <div class={styles.StaySummary}>
          <Show
            when={nights() > 0}
            fallback={<span>{value()[0] ? 'Pick a check-out date' : 'Pick a check-in date'}</span>}
          >
            <span>
              {formatDate(value()[0])} → {formatDate(value()[1])} · {nights()} {nights() === 1 ? 'night' : 'nights'}
            </span>
            <strong>${total()}</strong>
          </Show>
        </div>
      </div>
    </DatePicker.Root>
  )
}
