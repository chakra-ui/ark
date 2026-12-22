import { type DateValue, DatePicker } from '@ark-ui/react/date-picker'
import { getLocalTimeZone, isWeekend, today } from '@internationalized/date'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/date-picker.module.css'

const start = today(getLocalTimeZone())
const soldOut = [start.add({ days: 2 }), start.add({ days: 3 }), start.add({ days: 10 })]

const nightlyRate = (date: DateValue) => (isWeekend(date, 'en-US') ? 165 : 120)

const formatDate = (date: DateValue) =>
  date.toDate(getLocalTimeZone()).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export const DayContent = () => {
  const [value, setValue] = useState<DateValue[]>([])
  const [checkIn, checkOut] = value

  const nights = checkIn && checkOut ? checkOut.compare(checkIn) : 0
  const total = Array.from({ length: nights }, (_, i) => nightlyRate(checkIn.add({ days: i }))).reduce(
    (sum, rate) => sum + rate,
    0,
  )

  return (
    <DatePicker.Root
      className={styles.Root}
      inline
      selectionMode="range"
      min={start}
      unavailable={soldOut}
      value={value}
      onValueChange={(details) => setValue(details.value)}
    >
      <div className={styles.Content}>
        <DatePicker.View view="day" className={styles.View}>
          <DatePicker.Context>
            {(datePicker) => (
              <>
                <DatePicker.ViewControl className={styles.ViewControl}>
                  <DatePicker.PrevTrigger className={styles.PrevTrigger}>
                    <ChevronLeftIcon />
                  </DatePicker.PrevTrigger>
                  <DatePicker.RangeText className={styles.RangeText} />
                  <DatePicker.NextTrigger className={styles.NextTrigger}>
                    <ChevronRightIcon />
                  </DatePicker.NextTrigger>
                </DatePicker.ViewControl>
                <DatePicker.Table className={styles.Table}>
                  <DatePicker.TableHead className={styles.TableHead}>
                    <DatePicker.TableRow className={styles.TableRow}>
                      {datePicker.weekDays.map((weekDay, id) => (
                        <DatePicker.TableHeader className={styles.TableHeader} key={id}>
                          {weekDay.short}
                        </DatePicker.TableHeader>
                      ))}
                    </DatePicker.TableRow>
                  </DatePicker.TableHead>
                  <DatePicker.TableBody className={styles.TableBody}>
                    {datePicker.weeks.map((week, id) => (
                      <DatePicker.TableRow className={styles.TableRow} key={id}>
                        {week.map((day, id) => (
                          <DatePicker.TableCell className={styles.TableCell} key={id} value={day}>
                            <DatePicker.TableCellTrigger
                              className={`${styles.TableCellTrigger} ${styles.PriceCellTrigger}`}
                            >
                              {day.day}
                              <span className={styles.DayPrice}>
                                {soldOut.some((date) => date.compare(day) === 0) ? 'Full' : `$${nightlyRate(day)}`}
                              </span>
                            </DatePicker.TableCellTrigger>
                          </DatePicker.TableCell>
                        ))}
                      </DatePicker.TableRow>
                    ))}
                  </DatePicker.TableBody>
                </DatePicker.Table>
              </>
            )}
          </DatePicker.Context>
        </DatePicker.View>
        <div className={styles.StaySummary}>
          {nights > 0 ? (
            <>
              <span>
                {formatDate(checkIn)} → {formatDate(checkOut)} · {nights} {nights === 1 ? 'night' : 'nights'}
              </span>
              <strong>${total}</strong>
            </>
          ) : (
            <span>{checkIn ? 'Pick a check-out date' : 'Pick a check-in date'}</span>
          )}
        </div>
      </div>
    </DatePicker.Root>
  )
}
