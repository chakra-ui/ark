import type * as qrcode from '@zag-js/qr-code'

export interface RootProps {
  /**
   * The initial value to encode when rendered.
   * Use when you don't need to control the value of the qr code.
   */
  defaultValue?: string
  /**
   * The qr code encoding options.
   */
  encoding?: qrcode.QrCodeGenerateOptions
  /**
   * Whether to clear the modules under the overlay, so a logo doesn't sit on top of data.
   * Raise `encoding.ecc` to keep the code scannable.
   */
  excavate?: boolean
  /**
   * Where to draw the corner markers. `merged` draws them in the pattern; `separate` draws them in the
   * finder and finder dot parts, so they can be styled on their own.
   * @default "merged"
   */
  finderMode?: qrcode.Props['finderMode']
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The element ids.
   */
  ids?: qrcode.ElementIds
  /**
   * The v-model value of the qr code
   */
  modelValue?: string
  /**
   * The pixel size of the qr code.
   */
  pixelSize?: number
  /**
   * The shapes of the data modules and the corner markers.
   */
  shape?: qrcode.Props['shape']
}

export type RootEmits = {
  /**
   * Callback fired when the value changes.
   */
  valueChange: [details: qrcode.ValueChangeDetails]
  /**
   * The callback fired when the model value changes.
   */
  'update:modelValue': [value: string]
}
