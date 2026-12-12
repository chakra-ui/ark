import type * as scrollArea from '@zag-js/scroll-area'

export interface RootProps {
  /**
   * How far, in pixels, the viewport must scroll from an edge before it stops
   * counting as at that edge. Pass an object to set each edge separately.
   * @default 1
   */
  edgeThreshold?: number | Partial<scrollArea.ScrollRecord<number>>
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the scroll area elements
   */
  ids?: scrollArea.ElementIds
  /**
   * The axes the area scrolls on. With `"vertical"`, content keeps the viewport's
   * width, so long text can wrap or truncate.
   * @default "both"
   */
  orientation?: scrollArea.Orientation
}

export type RootEmits = {}
