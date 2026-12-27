<script setup lang="ts">
import { DatePicker } from '@ark-ui/vue/date-picker'
import { Field } from '@ark-ui/vue/field'
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-vue-next'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/date-picker.module.css'
</script>

<template>
  <Field.Root :class="field.Root">
    <Field.Label :class="field.Label">Trip dates</Field.Label>
    <DatePicker.Root selectionMode="range" :class="styles.Root">
      <DatePicker.Control :class="styles.Control">
        <DatePicker.Input :index="0" :class="styles.Input" />
        <DatePicker.Input :index="1" :class="styles.Input" />
        <DatePicker.Trigger :class="styles.Trigger">
          <CalendarIcon />
        </DatePicker.Trigger>
        <DatePicker.ClearTrigger :class="button.Root">Clear</DatePicker.ClearTrigger>
      </DatePicker.Control>
      <DatePicker.Positioner :class="styles.Positioner">
        <DatePicker.Content :class="styles.Content">
          <DatePicker.View view="day" :class="styles.View">
            <DatePicker.Context v-slot="api">
              <DatePicker.ViewControl :class="styles.ViewControl">
                <DatePicker.PrevTrigger :class="styles.PrevTrigger">
                  <ChevronLeftIcon />
                </DatePicker.PrevTrigger>
                <DatePicker.ViewTrigger :class="styles.ViewTrigger">
                  <DatePicker.RangeText />
                </DatePicker.ViewTrigger>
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
                      <DatePicker.TableCellTrigger :class="styles.TableCellTrigger">
                        {{ day.day }}
                      </DatePicker.TableCellTrigger>
                    </DatePicker.TableCell>
                  </DatePicker.TableRow>
                </DatePicker.TableBody>
              </DatePicker.Table>
            </DatePicker.Context>
          </DatePicker.View>
          <DatePicker.View view="month" :class="styles.View">
            <DatePicker.Context v-slot="api">
              <DatePicker.ViewControl :class="styles.ViewControl">
                <DatePicker.PrevTrigger :class="styles.PrevTrigger">
                  <ChevronLeftIcon />
                </DatePicker.PrevTrigger>
                <DatePicker.ViewTrigger :class="styles.ViewTrigger">
                  <DatePicker.RangeText />
                </DatePicker.ViewTrigger>
                <DatePicker.NextTrigger :class="styles.NextTrigger">
                  <ChevronRightIcon />
                </DatePicker.NextTrigger>
              </DatePicker.ViewControl>
              <DatePicker.Table :class="styles.Table">
                <DatePicker.TableBody :class="styles.TableBody">
                  <DatePicker.TableRow
                    v-for="(months, id) in api.getMonthsGrid({ columns: 4, format: 'short' })"
                    :key="id"
                    :class="styles.TableRow"
                  >
                    <DatePicker.TableCell
                      v-for="(month, id) in months"
                      :key="id"
                      :value="month.value"
                      :class="styles.TableCell"
                    >
                      <DatePicker.TableCellTrigger :class="styles.MonthTableCellTrigger">
                        {{ month.label }}
                      </DatePicker.TableCellTrigger>
                    </DatePicker.TableCell>
                  </DatePicker.TableRow>
                </DatePicker.TableBody>
              </DatePicker.Table>
            </DatePicker.Context>
          </DatePicker.View>
          <DatePicker.View view="year" :class="styles.View">
            <DatePicker.Context v-slot="api">
              <DatePicker.ViewControl :class="styles.ViewControl">
                <DatePicker.PrevTrigger :class="styles.PrevTrigger">
                  <ChevronLeftIcon />
                </DatePicker.PrevTrigger>
                <DatePicker.ViewTrigger :class="styles.ViewTrigger">
                  <DatePicker.RangeText />
                </DatePicker.ViewTrigger>
                <DatePicker.NextTrigger :class="styles.NextTrigger">
                  <ChevronRightIcon />
                </DatePicker.NextTrigger>
              </DatePicker.ViewControl>
              <DatePicker.Table :class="styles.Table">
                <DatePicker.TableBody :class="styles.TableBody">
                  <DatePicker.TableRow
                    v-for="(years, id) in api.getYearsGrid({ columns: 4 })"
                    :key="id"
                    :class="styles.TableRow"
                  >
                    <DatePicker.TableCell
                      v-for="(year, id) in years"
                      :key="id"
                      :value="year.value"
                      :class="styles.TableCell"
                    >
                      <DatePicker.TableCellTrigger :class="styles.YearTableCellTrigger">
                        {{ year.label }}
                      </DatePicker.TableCellTrigger>
                    </DatePicker.TableCell>
                  </DatePicker.TableRow>
                </DatePicker.TableBody>
              </DatePicker.Table>
            </DatePicker.Context>
          </DatePicker.View>
        </DatePicker.Content>
      </DatePicker.Positioner>
    </DatePicker.Root>
    <Field.HelperText :class="field.HelperText">Pick the first and last day</Field.HelperText>
    <Field.ErrorText :class="field.ErrorText">Choose your trip dates</Field.ErrorText>
  </Field.Root>
</template>
