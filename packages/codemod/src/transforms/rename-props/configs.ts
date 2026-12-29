import { makeRenameTransform, type PropRule } from './engine.ts'
import { makeSvelteRenameTransform } from './svelte.ts'
import { makeVueRenameTransform } from './vue.ts'
import type { Transform } from '../../types.ts'

export interface RenameTransformDef {
  slug: string
  description: string
  rules: PropRule[]
}

const dismiss = (...names: string[]) =>
  names.map((name) => ({
    name,
    message: `${name} is replaced by dismissable, a boolean or a function given the reason and target`,
  }))

const outsideProps = ['onInteractOutside', 'onPointerDownOutside', 'onFocusOutside']

const modal = [
  { name: 'trapFocus', message: 'trapFocus is replaced by modal ("trap-focus" traps focus without locking scroll)' },
  { name: 'preventScroll', message: 'preventScroll is replaced by modal' },
]

const mergedOutsideProps = ['onPointerDownOutside', 'onFocusOutside'].map((name) => ({
  name,
  message: `${name} is merged into onInteractOutside`,
}))

const editableManual = [
  ...['value', 'defaultValue', 'onValueChange', 'onValueCommit'].map((name) => ({
    name,
    message: `${name} is removed — keep the text in your own state, fill the input with getValueText and save it in onCommit`,
  })),
  { name: 'onValueRevert', message: 'onValueRevert is replaced by onCancel' },
  ...['edit', 'defaultEdit', 'onEditChange'].map((name) => ({
    name,
    message: `${name} is replaced by editingValue, defaultEditingValue and onEditingValueChange ("" while editing, null otherwise)`,
  })),
  { name: 'placeholder', message: 'placeholder moved to Editable.Input' },
  { name: 'maxLength', message: 'maxLength moved to Editable.Input' },
  { name: 'readOnly', message: 'readOnly is removed — use canEdit' },
  { name: 'required', message: 'required is removed — set aria-required on Editable.Input' },
  { name: 'invalid', message: 'invalid is removed — set aria-invalid on Editable.Input' },
  ...['submitMode', 'selectOnFocus', 'autoResize', 'name', 'form', 'translations'].map((name) => ({
    name,
    message: `${name} is removed from Editable.Root`,
  })),
  ...mergedOutsideProps,
]

const manualProps: Record<string, { name: string; message: string }[]> = {
  Dialog: [
    ...dismiss('closeOnEscape', 'closeOnInteractOutside', 'onEscapeKeyDown', ...outsideProps, 'onRequestDismiss'),
    ...modal,
  ],
  Drawer: [
    ...dismiss('closeOnEscape', 'closeOnInteractOutside', 'onEscapeKeyDown', ...outsideProps, 'onRequestDismiss'),
    ...modal,
  ],
  Popover: dismiss('closeOnEscape', 'closeOnInteractOutside', 'onEscapeKeyDown', ...outsideProps, 'onRequestDismiss'),
  Tour: [
    ...dismiss('closeOnEscape', 'closeOnInteractOutside', ...outsideProps),
    { name: 'stepId', message: 'stepId is removed — call api.start(stepId) to open at a step' },
  ],
  Menu: dismiss('onEscapeKeyDown', ...outsideProps, 'onRequestDismiss'),
  Select: dismiss(...outsideProps),
  Combobox: dismiss(...outsideProps),
  HoverCard: dismiss(...outsideProps),
  ColorPicker: [
    ...dismiss(...outsideProps),
    { name: 'openAutoFocus', message: 'openAutoFocus is removed — use initialFocusEl' },
  ],
  Tooltip: [
    {
      name: 'closeOnPointerDown',
      message: 'closeOnPointerDown is removed — closeOnClick closes on a pointer press and on keyboard activation',
    },
    { name: 'closeOnEscape', message: 'closeOnEscape is removed — Escape always closes the tooltip' },
    { name: 'closeOnScroll', message: 'closeOnScroll is removed — scrolling closes only a tooltip the pointer opened' },
    { name: 'aria-label', message: 'aria-label moved to Tooltip.Content' },
  ],
  Carousel: [
    {
      name: 'onAutoplayStatusChange',
      message: 'onAutoplayStatusChange is replaced by onPlayingChange({ playing, reason })',
    },
    {
      name: 'itemSpacing',
      message: 'itemSpacing is removed — set padding and scroll-padding on Carousel.Viewport in CSS',
    },
  ],
  TagsInput: mergedOutsideProps,
  Editable: editableManual,
}

const formatOptions = (...names: string[]) =>
  names.map((name) => ({ from: name, to: `format${name.charAt(0).toUpperCase()}${name.slice(1)}` }))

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
  {
    slug: 'final-focus',
    description: 'Dialog, Drawer, FloatingPanel and Popover: restoreFocus={false} → finalFocusEl={false}',
    rules: ['Dialog', 'Drawer', 'FloatingPanel', 'Popover'].map((component) => ({
      component,
      part: 'Root',
      replaces: [
        ...(component === 'Popover'
          ? [
              {
                from: 'autoFocus',
                to: 'initialFocusEl',
                values: { true: null, false: '{false}' },
                message: 'autoFocus is removed — pass initialFocusEl={false} to keep focus on the trigger',
              },
            ]
          : []),
        {
          from: 'restoreFocus',
          to: 'finalFocusEl',
          values: { true: null, false: '{false}' },
          message: 'restoreFocus is removed — pass finalFocusEl={false} to leave focus where it is',
        },
      ],
    })),
  },
  {
    slug: 'rating-group-step',
    description: 'RatingGroup.Root: allowHalf → step={0.5}',
    rules: [
      {
        component: 'RatingGroup',
        part: 'Root',
        replaces: [
          {
            from: 'allowHalf',
            to: 'step',
            values: { true: '{0.5}', false: null },
            message: 'allowHalf is removed — pass step={0.5} for half stars',
          },
        ],
      },
    ],
  },
  {
    slug: 'editable-activation-mode',
    description: 'Editable.Root: activationMode="none" → "manual"',
    rules: [
      {
        component: 'Editable',
        part: 'Root',
        replaces: [
          {
            from: 'activationMode',
            to: 'activationMode',
            values: { '"none"': '"manual"', '"click"': '"click"', '"dblclick"': '"dblclick"' },
            message: 'activationMode "focus" is removed and "none" is now "manual"',
          },
        ],
      },
    ],
  },
  {
    slug: 'file-upload-page-drop',
    description: 'FileUpload.Root: preventDocumentDrop → pageDropBehavior',
    rules: [
      {
        component: 'FileUpload',
        part: 'Root',
        replaces: [
          {
            from: 'preventDocumentDrop',
            to: 'pageDropBehavior',
            values: { true: null, false: '"allow"' },
            message: 'preventDocumentDrop is replaced by pageDropBehavior ("prevent", "accept" or "allow")',
          },
        ],
      },
    ],
  },
  {
    slug: 'combobox-auto-highlight',
    description: 'Combobox.Root: inputBehavior="autohighlight" → autoHighlight',
    rules: [
      {
        component: 'Combobox',
        part: 'Root',
        replaces: [
          {
            from: 'inputBehavior',
            to: 'autoHighlight',
            values: { '"autohighlight"': '{true}', '"none"': null },
            message: 'inputBehavior is replaced by autoHighlight, and inline autocomplete is removed',
          },
        ],
        manual: [{ name: 'alwaysSubmitOnEnter', message: 'alwaysSubmitOnEnter is removed' }],
      },
    ],
  },
  {
    slug: 'virtualizer-measure',
    description:
      'Virtualizer: remove measure from ListVirtualizer.Item, WindowVirtualizer.Item and GridVirtualizer.Row',
    rules: [
      { component: 'ListVirtualizer', part: 'Item', removes: ['measure'] },
      { component: 'WindowVirtualizer', part: 'Item', removes: ['measure'] },
      { component: 'GridVirtualizer', part: 'Row', removes: ['measure'] },
    ],
  },
  {
    slug: 'listbox-highlight-on-hover',
    description: 'Listbox.Item: remove highlightOnHover, which moves to Listbox.Root and is on by default',
    rules: [
      {
        component: 'Listbox',
        part: 'Item',
        replaces: [
          {
            from: 'highlightOnHover',
            to: 'highlightOnHover',
            values: { true: null },
            message: 'highlightOnHover moves to Listbox.Root, where it is on by default',
          },
        ],
      },
    ],
  },
  {
    slug: 'format-option-props',
    description: 'Format.Number, Format.RelativeTime: prefix the Intl options (style → formatStyle)',
    rules: [
      {
        component: 'Format',
        part: 'Number',
        renames: formatOptions(
          'style',
          'currency',
          'currencyDisplay',
          'currencySign',
          'unit',
          'unitDisplay',
          'notation',
          'compactDisplay',
          'signDisplay',
          'useGrouping',
          'minimumIntegerDigits',
          'minimumFractionDigits',
          'maximumFractionDigits',
          'minimumSignificantDigits',
          'maximumSignificantDigits',
          'roundingIncrement',
          'roundingMode',
          'roundingPriority',
          'trailingZeroDisplay',
          'numberingSystem',
          'localeMatcher',
        ),
      },
      {
        component: 'Format',
        part: 'RelativeTime',
        renames: formatOptions('style', 'numeric', 'localeMatcher'),
      },
    ],
  },
  {
    slug: 'manual-props',
    description: 'Report the removed props that need a manual rewrite (dismissable, modal, Editable, …)',
    rules: [...Object.entries(manualProps).map(([component, manual]) => ({ component, part: 'Root', manual }))],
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
