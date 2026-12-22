<script setup lang="ts">
import { type DateValue, DatePicker } from '@ark-ui/vue/date-picker'
import { getLocalTimeZone, isWeekend, today } from '@internationalized/date'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-vue-next'
import { computed, shallowRef } from 'vue'
import styles from 'styles/date-picker.module.css'

const start = today(getLocalTimeZone())
const soldOut = [start.add({ days: 2 }), start.add({ days: 3 }), start.add({ days: 10 })]

const nightlyRate = (date: DateValue) => (isWeekend(date, 'en-US') ? 165 : 120)
const isSoldOut = (date: DateValue) => soldOut.some((day) => day.compare(date) === 0)

const formatDate = (date: DateValue) =>
  date.toDate(getLocalTimeZone()).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

const value = shallowRef<DateValue[]>([])

const nights = computed(() => {
  const [checkIn, checkOut] = value.value
  return checkIn && checkOut ? checkOut.compare(checkIn) : 0
})
const total = computed(() =>
  Array.from({ length: nights.value }, (_, i) => nightlyRate(value.value[0].add({ days: i }))).reduce(
    (sum, rate) => sum + rate,
    0,
  ),
)
</script>

<template>
  <DatePicker.Root
    v-model="value"
    :class="styles.Root"
    inline
    selection-mode="range"
    :min="start"
    :unavailable="soldOut"
  >
    <div :class="styles.Content">
      <DatePicker.View view="day" :class="styles.View">
        <DatePicker.Context v-slot="api">
          <DatePicker.ViewControl :class="styles.ViewControl">
            <DatePicker.PrevTrigger :class="styles.PrevTrigger">
              <ChevronLeftIcon />
            </DatePicker.PrevTrigger>
            <DatePicker.RangeText :class="styles.RangeText" />
            <DatePicker.NextTrigger :class="styles.NextTrigger">
              <ChevronRightIcon />
            </DatePicker.NextTrigger>
          </DatePicker.ViewControl>
          <DatePicker.Table :class="styles.Table">
            <DatePicker.TableHead :class="styles.TableHead">
              <DatePicker.TableRow :class="styles.TableRow">
                <DatePicker.TableHeader v-for="(weekDay, id) in api.weekDays" :key="id" :class="styles.TableHeader">
                  {{ weekDay.short }}
                </DatePicker.TableHeader>
              </DatePicker.TableRow>
            </DatePicker.TableHead>
            <DatePicker.TableBody :class="styles.TableBody">
              <DatePicker.TableRow v-for="(week, id) in api.weeks" :key="id" :class="styles.TableRow">
                <DatePicker.TableCell v-for="(day, id) in week" :key="id" :value="day" :class="styles.TableCell">
                  <DatePicker.TableCellTrigger :class="[styles.TableCellTrigger, styles.PriceCellTrigger]">
                    {{ day.day }}
                    <span :class="styles.DayPrice">{{ isSoldOut(day) ? 'Full' : `$${nightlyRate(day)}` }}</span>
                  </DatePicker.TableCellTrigger>
                </DatePicker.TableCell>
              </DatePicker.TableRow>
            </DatePicker.TableBody>
          </DatePicker.Table>
        </DatePicker.Context>
      </DatePicker.View>
      <div :class="styles.StaySummary">
        <template v-if="nights > 0">
          <span>
            {{ formatDate(value[0]) }} → {{ formatDate(value[1]) }} · {{ nights }}
            {{ nights === 1 ? 'night' : 'nights' }}
          </span>
          <strong>${{ total }}</strong>
        </template>
        <span v-else>{{ value[0] ? 'Pick a check-out date' : 'Pick a check-in date' }}</span>
      </div>
    </div>
  </DatePicker.Root>
</template>
