import { makeRenameTransform, type PropRule } from './engine.ts'
import { makeSvelteRenameTransform } from './svelte.ts'
import { makeVueRenameTransform } from './vue.ts'
import type { Transform } from '../../types.ts'

export interface RenameTransformDef {
  slug: string
  description: string
  rules: PropRule[]
}

export const renameTransforms: RenameTransformDef[] = [
  {
    slug: 'carousel-props',
    description: 'Carousel.Root: slideCount → count, autoplay → autoPlay',
    rules: [
      {
        component: 'Carousel',
        part: 'Root',
        renames: [
          { from: 'slideCount', to: 'count' },
          { from: 'autoplay', to: 'autoPlay' },
        ],
      },
    ],
  },
  {
    slug: 'date-picker-unavailable',
    description: 'DatePicker.Root: isDateUnavailable → unavailable, outsideDaySelectable → allowOutsideDaySelection',
    rules: [
      {
        component: 'DatePicker',
        part: 'Root',
        renames: [
          { from: 'isDateUnavailable', to: 'unavailable' },
          { from: 'outsideDaySelectable', to: 'allowOutsideDaySelection' },
        ],
      },
    ],
  },
  {
    slug: 'floating-panel-default-position',
    description: 'FloatingPanel.Root: getAnchorPosition → defaultPosition',
    rules: [
      { component: 'FloatingPanel', part: 'Root', renames: [{ from: 'getAnchorPosition', to: 'defaultPosition' }] },
    ],
  },
  {
    slug: 'image-cropper-default-crop',
    description: 'ImageCropper.Root: initialCrop → defaultCrop',
    rules: [{ component: 'ImageCropper', part: 'Root', renames: [{ from: 'initialCrop', to: 'defaultCrop' }] }],
  },
  {
    slug: 'pin-input-validation-type',
    description: 'PinInput.Root: type → validationType',
    rules: [{ component: 'PinInput', part: 'Root', renames: [{ from: 'type', to: 'validationType' }] }],
  },
  {
    slug: 'tags-input-normalize-value',
    description: 'TagsInput.Root: sanitizeValue → normalizeValue',
    rules: [{ component: 'TagsInput', part: 'Root', renames: [{ from: 'sanitizeValue', to: 'normalizeValue' }] }],
  },
  {
    slug: 'item-remove-trigger',
    description: 'FileUpload and TagsInput: ItemDeleteTrigger → ItemRemoveTrigger',
    rules: [
      { component: 'FileUpload', part: 'ItemDeleteTrigger', renamePart: 'ItemRemoveTrigger' },
      { component: 'TagsInput', part: 'ItemDeleteTrigger', renamePart: 'ItemRemoveTrigger' },
    ],
  },
  {
    slug: 'carousel-viewport',
    description: 'Carousel: ItemGroup → Viewport',
    rules: [{ component: 'Carousel', part: 'ItemGroup', renamePart: 'Viewport' }],
  },
  {
    slug: 'floating-panel-placement',
    description: 'FloatingPanel: resizeTriggerAxes → resizeTriggerPlacements, ResizeTrigger axis → placement',
    rules: [
      {
        component: 'FloatingPanel',
        part: 'Root',
        renames: [{ from: 'resizeTriggerAxes', to: 'resizeTriggerPlacements' }],
      },
      { component: 'FloatingPanel', part: 'ResizeTrigger', renames: [{ from: 'axis', to: 'placement' }] },
    ],
  },
  {
    slug: 'image-cropper-placement',
    description: 'ImageCropper: Root handles → placements, Handle position → placement',
    rules: [
      { component: 'ImageCropper', part: 'Root', renames: [{ from: 'handles', to: 'placements' }] },
      { component: 'ImageCropper', part: 'Handle', renames: [{ from: 'position', to: 'placement' }] },
    ],
  },
  {
    slug: 'tabs-virtual-focus',
    description: 'Tabs.Root: composite → virtualFocus (value inverted)',
    rules: [{ component: 'Tabs', part: 'Root', flips: [{ from: 'composite', to: 'virtualFocus' }] }],
  },
  {
    slug: 'popover-portalled',
    description: 'Popover.Root: remove the portalled prop (portalling is now auto-detected)',
    rules: [{ component: 'Popover', part: 'Root', removes: ['portalled'] }],
  },
  {
    slug: 'tags-input-editable',
    description: 'TagsInput.Root: add editable to preserve the old default (now false)',
    rules: [{ component: 'TagsInput', part: 'Root', ensure: [{ name: 'editable', value: '{true}' }] }],
  },
  {
    slug: 'field-indicator',
    description: 'Field.RequiredIndicator → Field.Indicator type="required"',
    rules: [
      {
        component: 'Field',
        part: 'RequiredIndicator',
        ensure: [{ name: 'type', value: '"required"' }],
        renamePart: 'Indicator',
      },
    ],
  },
  {
    slug: 'pin-input-count',
    description: 'PinInput.Root: length → count (count is now required)',
    rules: [
      {
        component: 'PinInput',
        part: 'Root',
        require: [{ name: 'count', from: 'length', message: 'count is now required — add it to PinInput.Root' }],
      },
    ],
  },
]

export type RenameFramework = 'react' | 'solid' | 'svelte' | 'vue'

export const renameFrameworkExtensions: Record<RenameFramework, string[]> = {
  react: ['.tsx', '.jsx'],
  solid: ['.tsx', '.jsx'],
  svelte: ['.svelte'],
  vue: ['.vue'],
}

export function renameRun(slug: string, framework: RenameFramework = 'react'): Transform {
  const def = renameTransforms.find((t) => t.slug === slug)
  if (!def) throw new Error(`unknown rename transform: ${slug}`)
  const config = { rules: def.rules }
  if (framework === 'svelte') return makeSvelteRenameTransform(config)
  if (framework === 'vue') return makeVueRenameTransform(config)
  return makeRenameTransform(config)
}
