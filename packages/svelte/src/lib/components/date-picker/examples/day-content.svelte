<script lang="ts">
  import { type DateValue, DatePicker } from '@ark-ui/svelte/date-picker'
  import { getLocalTimeZone, isWeekend, today } from '@internationalized/date'
  import ChevronLeftIcon from 'lucide-svelte/icons/chevron-left'
  import ChevronRightIcon from 'lucide-svelte/icons/chevron-right'
  import styles from 'styles/date-picker.module.css'

  const start = today(getLocalTimeZone())
  const soldOut = [start.add({ days: 2 }), start.add({ days: 3 }), start.add({ days: 10 })]

  const nightlyRate = (date: DateValue) => (isWeekend(date, 'en-US') ? 165 : 120)
  const isSoldOut = (date: DateValue) => soldOut.some((day) => day.compare(date) === 0)

  const formatDate = (date: DateValue) =>
    date.toDate(getLocalTimeZone()).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

  let value = $state<DateValue[]>([])

  const nights = $derived(value[0] && value[1] ? value[1].compare(value[0]) : 0)
  const total = $derived(
    Array.from({ length: nights }, (_, i) => nightlyRate(value[0].add({ days: i }))).reduce(
      (sum, rate) => sum + rate,
      0,
    ),
  )
</script>

<DatePicker.Root bind:value class={styles.Root} inline selectionMode="range" min={start} unavailable={soldOut}>
  <div class={styles.Content}>
    <DatePicker.View view="day" class={styles.View}>
      <DatePicker.Context>
        {#snippet render(datePicker)}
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
                {#each datePicker().weekDays as weekDay}
                  <DatePicker.TableHeader class={styles.TableHeader}>{weekDay.short}</DatePicker.TableHeader>
                {/each}
              </DatePicker.TableRow>
            </DatePicker.TableHead>
            <DatePicker.TableBody class={styles.TableBody}>
              {#each datePicker().weeks as week}
                <DatePicker.TableRow class={styles.TableRow}>
                  {#each week as day}
                    <DatePicker.TableCell class={styles.TableCell} value={day}>
                      <DatePicker.TableCellTrigger class="{styles.TableCellTrigger} {styles.PriceCellTrigger}">
                        {day.day}
                        <span class={styles.DayPrice}>{isSoldOut(day) ? 'Full' : `$${nightlyRate(day)}`}</span>
                      </DatePicker.TableCellTrigger>
                    </DatePicker.TableCell>
                  {/each}
                </DatePicker.TableRow>
              {/each}
            </DatePicker.TableBody>
          </DatePicker.Table>
        {/snippet}
      </DatePicker.Context>
    </DatePicker.View>
    <div class={styles.StaySummary}>
      {#if nights > 0}
        <span>
          {formatDate(value[0])} → {formatDate(value[1])} · {nights}
          {nights === 1 ? 'night' : 'nights'}
        </span>
        <strong>${total}</strong>
      {:else}
        <span>{value[0] ? 'Pick a check-out date' : 'Pick a check-in date'}</span>
      {/if}
    </div>
  </div>
</DatePicker.Root>
