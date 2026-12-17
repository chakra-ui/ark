import { DatePicker } from '@ark-ui/solid/date-picker'
import { Field } from '@ark-ui/solid/field'
import { CalendarIcon } from 'lucide-solid'
import { For, createMemo } from 'solid-js'
import { Portal } from '@solidjs/web'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/date-picker.module.css'

export const WithField = () => {
  return (
    <Field.Root class={field.Root}>
      <Field.Label class={field.Label}>Trip dates</Field.Label>
      <DatePicker.Root class={styles.Root} selectionMode="range">
        <DatePicker.Control class={styles.Control}>
          <DatePicker.Input class={styles.Input} index={0} />
          <DatePicker.Input class={styles.Input} index={1} />
          <DatePicker.Trigger class={styles.Trigger}>
            <CalendarIcon />
          </DatePicker.Trigger>
          <DatePicker.ClearTrigger class={button.Root}>Clear</DatePicker.ClearTrigger>
        </DatePicker.Control>
        <Portal>
          <DatePicker.Positioner class={styles.Positioner}>
            <DatePicker.Content class={styles.Content}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <DatePicker.Context>
                  {(context) => (
                    <DatePicker.Table class={styles.Table}>
                      <DatePicker.TableHead class={styles.TableHead}>
                        <DatePicker.TableRow class={styles.TableRow}>
                          <For each={context().weekDays} keyed={false}>
                            {(weekDay) => (
                              <DatePicker.TableHeader class={styles.TableHeader}>
                                {weekDay().short}
                              </DatePicker.TableHeader>
                            )}
                          </For>
                        </DatePicker.TableRow>
                      </DatePicker.TableHead>
                      <DatePicker.TableBody class={styles.TableBody}>
                        <For each={context().weeks} keyed={false}>
                          {(week) => (
                            <DatePicker.TableRow class={styles.TableRow}>
                              <For each={week()} keyed={false}>
                                {(day) => (
                                  <DatePicker.TableCell class={styles.TableCell} value={day()}>
                                    <DatePicker.TableCellTrigger class={styles.TableCellTrigger}>
                                      {day().day}
                                    </DatePicker.TableCellTrigger>
                                  </DatePicker.TableCell>
                                )}
                              </For>
                            </DatePicker.TableRow>
                          )}
                        </For>
                      </DatePicker.TableBody>
                    </DatePicker.Table>
                  )}
                </DatePicker.Context>
                <DatePicker.Context>
                  {(context) => {
                    const offset = createMemo(() => context().getOffset({ months: 1 }))
                    return (
                      <DatePicker.Table class={styles.Table}>
                        <DatePicker.TableHead class={styles.TableHead}>
                          <DatePicker.TableRow class={styles.TableRow}>
                            <For each={context().weekDays} keyed={false}>
                              {(weekDay) => (
                                <DatePicker.TableHeader class={styles.TableHeader}>
                                  {weekDay().short}
                                </DatePicker.TableHeader>
                              )}
                            </For>
                          </DatePicker.TableRow>
                        </DatePicker.TableHead>
                        <DatePicker.TableBody class={styles.TableBody}>
                          <For each={offset().weeks} keyed={false}>
                            {(week) => (
                              <DatePicker.TableRow class={styles.TableRow}>
                                <For each={week()} keyed={false}>
                                  {(day) => (
                                    <DatePicker.TableCell
                                      class={styles.TableCell}
                                      value={day()}
                                      visibleRange={offset().visibleRange}
                                    >
                                      <DatePicker.TableCellTrigger class={styles.TableCellTrigger}>
                                        {day().day}
                                      </DatePicker.TableCellTrigger>
                                    </DatePicker.TableCell>
                                  )}
                                </For>
                              </DatePicker.TableRow>
                            )}
                          </For>
                        </DatePicker.TableBody>
                      </DatePicker.Table>
                    )
                  }}
                </DatePicker.Context>
              </div>
            </DatePicker.Content>
          </DatePicker.Positioner>
        </Portal>
      </DatePicker.Root>
      <Field.HelperText class={field.HelperText}>Pick the first and last day</Field.HelperText>
      <Field.ErrorText class={field.ErrorText}>Choose your trip dates</Field.ErrorText>
    </Field.Root>
  )
}
