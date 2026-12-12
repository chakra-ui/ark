import type * as datePicker from '@zag-js/date-picker'

export interface RootProps {
  /**
   * Whether days from the months around the visible one can be selected.
   * @default false
   */
  allowOutsideDaySelection?: boolean
  /**
   * Whether a range can span unavailable dates. They can never be its start or end.
   * @default false
   */
  allowUnavailableInRange?: boolean
  /**
   * Whether the calendar should close after the date selection is complete.
   * This is ignored when the selection mode is `multiple`.
   * @default true
   */
  closeOnSelect?: boolean
  /**
   * A function that creates a Calendar object for a given calendar identifier.
   * Enables non-Gregorian calendar support (Persian, Buddhist, Islamic, etc.)
   * without bundling all calendars by default.
   *
   * @example
   * import { createCalendar } from "@internationalized/date"
   * { locale: "fa-IR", createCalendar }
   */
  createCalendar?: (identifier: datePicker.CalendarIdentifier) => datePicker.Calendar
  /**
   * The initial focused date when rendered.
   * Use when you don't need to control the focused date of the date picker.
   */
  defaultFocusedValue?: datePicker.DateValue
  /**
   * The initial open state of the date picker when rendered.
   * Use when you don't need to control the open state of the date picker.
   */
  defaultOpen?: boolean
  /**
   * The initial selected date(s) when rendered.
   * Use when you don't need to control the selected date(s) of the date picker.
   */
  defaultValue?: datePicker.DateValue[]
  /**
   * The default view of the calendar
   * @default "day"
   */
  defaultView?: datePicker.DateView
  /**
   * Whether the calendar is disabled.
   */
  disabled?: boolean
  /**
   * The element to focus when the date picker closes. Set `false` to leave focus where it is, or return `null` to
   * focus the trigger or input.
   */
  finalFocusEl?: false | (() => HTMLElement | null)
  /**
   * Whether the calendar should have a fixed number of weeks.
   * This renders the calendar with 6 weeks instead of 5 or 6.
   */
  fixedWeeks?: boolean
  /**
   * The controlled focused date.
   */
  focusedValue?: datePicker.DateValue
  /**
   * The format of the date to display in the input.
   */
  format?: (date: datePicker.DateValue, details: datePicker.LocaleDetails) => string
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the date picker. Useful for composition.
   */
  ids?: datePicker.ElementIds
  /**
   * The element to focus when the date picker opens. Set or return `false` to leave focus where it is, or return
   * `null` to focus the focused date's cell.
   */
  initialFocusEl?: false | (() => HTMLElement | null | false) | null
  /**
   * Whether to render the date picker inline
   */
  inline?: boolean
  /**
   * Whether the date picker is invalid. Defaults to whether the value holds a date
   * that `unavailable` refuses.
   */
  invalid?: boolean
  /**
   * The locale (BCP 47 language tag) to use when formatting the date.
   * @default "en-US"
   */
  locale?: string
  /**
   * The maximum date that can be selected.
   */
  max?: datePicker.DateValue
  /**
   * The maximum number of dates that can be selected.
   * This is only applicable when `selectionMode` is `multiple`.
   */
  maxSelectedDates?: number
  /**
   * The maximum view of the calendar
   * @default "year"
   */
  maxView?: datePicker.DateView
  /**
   * The minimum date that can be selected.
   */
  min?: datePicker.DateValue
  /**
   * The minimum view of the calendar
   * @default "day"
   */
  minView?: datePicker.DateView
  /**
   * The v-model value of the date picker
   */
  modelValue?: datePicker.DateValue[]
  /**
   * The `name` attribute of the input element.
   */
  name?: string
  /**
   * The number of months to display.
   */
  numOfMonths?: number
  /**
   * The controlled open state of the date picker
   */
  open?: boolean
  /**
   * Whether to open the calendar when the input is clicked.
   * @default false
   */
  openOnClick?: boolean
  /**
   * The id of the popup this one belongs to, or `null` to keep it top-level. Omitted, it's inferred from the trigger
   * that opened it. Set it when a portal hides the owner, like a framework passing the enclosing popup's id.
   */
  parentId?: string | null
  /**
   * Function to parse the date from the input back to a DateValue.
   */
  parse?: (value: string, details: datePicker.LocaleDetails) => datePicker.DateValue | undefined
  /** Elements that keep pointer events and don't trigger a dismiss. */
  persistentElements?: (() => Element | null)[]
  /**
   * The placeholder text to display in the input.
   */
  placeholder?: string
  /**
   * The user provided options used to position the date picker content
   */
  positioning?: datePicker.PositioningOptions
  /**
   * Whether the calendar is read-only.
   */
  readOnly?: boolean
  /**
   * Whether the date picker is required
   */
  required?: boolean
  /**
   * The selection mode of the calendar.
   * - `single` - only one date can be selected
   * - `multiple` - multiple dates can be selected
   * - `range` - a range of dates can be selected
   *
   * @default "single"
   */
  selectionMode?: datePicker.SelectionMode
  /**
   * Whether to show the week number column in the day view.
   */
  showWeekNumbers?: boolean
  /**
   * The first day of the week.
   *  `0` - Sunday
   *  `1` - Monday
   *  `2` - Tuesday
   *  `3` - Wednesday
   *  `4` - Thursday
   *  `5` - Friday
   *  `6` - Saturday
   */
  startOfWeek?: number
  /**
   * The time zone that says what day today is, and the one `valueAsDate` uses.
   * Defaults to the browser's. Pass the reader's when rendering on the server, so
   * today is marked in the server HTML; otherwise it's marked once mounted.
   */
  timeZone?: string
  /**
   * The localized messages to use.
   */
  translations?: datePicker.IntlTranslations
  /**
   * The dates that can't be picked: a date, a `{ start, end }` span, `{ weekday: [0, 6] }`
   * (0 is Sunday), a function, or a list of these.
   */
  unavailable?: import('@zag-js/utils/date').DateMatchers
  /**
   * The view of the calendar
   */
  view?: datePicker.DateView
}

export type RootEmits = {
  /**
   * Function called when the focused date changes.
   */
  focusChange: [details: datePicker.FocusChangeDetails]
  /**
   * Function called when the calendar opens or closes.
   */
  openChange: [details: datePicker.OpenChangeDetails]
  /**
   * Function called when the value changes.
   */
  valueChange: [details: datePicker.ValueChangeDetails]
  /**
   * Function called when the view changes.
   */
  viewChange: [details: datePicker.ViewChangeDetails]
  /**
   * Function called when the visible range changes.
   */
  visibleRangeChange: [details: datePicker.VisibleRangeChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: datePicker.DateValue[]]
  /**
   * Function called when the animation ends in the open state
   */
  enterComplete: []
  /**
   * Function called when the animation ends in the closed state
   */
  exitComplete: []
  /**
   * The callback fired when the open state changes.
   */
  'update:open': [open: boolean]
  /**
   * The callback fired when the view changes.
   */
  'update:view': [view: datePicker.DateView]
  /**
   * The callback fired when the focused date changes.
   */
  'update:focusedValue': [focusedValue: datePicker.DateValue]
}
