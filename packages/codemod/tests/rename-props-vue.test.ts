import { describe, expect, it } from 'vitest'
import { renameRun } from '../src/transforms/rename-props/configs.ts'

const carousel = renameRun('carousel-props', 'vue')
const tabs = renameRun('tabs-virtual-focus', 'vue')
const popover = renameRun('popover-portalled', 'vue')
const tagsInput = renameRun('tags-input-editable', 'vue')
const pinInput = renameRun('pin-input-count', 'vue')
const datePicker = renameRun('date-picker-unavailable', 'vue')
const itemRemoveTrigger = renameRun('item-remove-trigger', 'vue')
const carouselViewport = renameRun('carousel-viewport', 'vue')

const wrap = (component: string, markup: string) =>
  `<script setup>import { ${component} } from '@ark-ui/vue/${component.toLowerCase()}'</script>\n<template>\n  ${markup}\n</template>`

describe('vue carousel-props', () => {
  it('renames static and bound props (kebab)', () => {
    const result = carousel(
      wrap('Carousel', `<Carousel.Root slide-count="5" autoplay :padding="p">x</Carousel.Root>`),
      'a.vue',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain('count="5"')
    expect(result.code).toContain('auto-play')
    expect(result.code).toContain(':padding="p"')
    expect(result.code).not.toContain('slide-count')
  })

  it('does not touch padding inside an attribute value', () => {
    const result = carousel(wrap('Carousel', `<Carousel.Root title="my padding here" />`), 'a.vue')
    expect(result.code).toBeNull()
  })

  it('does nothing without an ark import', () => {
    expect(carousel(`<template><Carousel.Root slide-count="5" /></template>`, 'a.vue').code).toBeNull()
  })
})

describe('vue tabs-virtual-focus', () => {
  it('inverts a bound value', () => {
    expect(tabs(wrap('Tabs', `<Tabs.Root :composite="isNested" />`), 'a.vue').code).toContain(
      ':virtual-focus="!(isNested)"',
    )
  })
  it('bare composite becomes :virtual-focus="false"', () => {
    expect(tabs(wrap('Tabs', `<Tabs.Root composite />`), 'a.vue').code).toContain(':virtual-focus="false"')
  })
})

describe('vue popover-portalled', () => {
  it('removes portalled', () => {
    const result = popover(wrap('Popover', `<Popover.Root portalled>x</Popover.Root>`), 'a.vue')
    expect(result.count).toBe(1)
    expect(result.code).not.toContain('portalled')
  })
})

describe('vue tags-input-editable', () => {
  it('adds editable when missing', () => {
    const result = tagsInput(wrap('TagsInput', `<TagsInput.Root id="x" />`), 'a.vue')
    expect(result.code).toContain('editable')
  })
})

describe('vue pin-input-count', () => {
  it('renames length to count', () => {
    expect(pinInput(wrap('PinInput', `<PinInput.Root :length="4" />`), 'a.vue').code).toContain(':count="4"')
  })
  it('flags a missing count', () => {
    const result = pinInput(wrap('PinInput', `<PinInput.Root id="x" />`), 'a.vue')
    expect(result.code).toBeNull()
    expect(result.skipped[0]).toContain('count is now required')
  })
})

describe('vue aliased components', () => {
  it('renames on a component imported under an alias', () => {
    const result = carousel(
      `<script setup>import { Carousel as StyledCarousel } from '@ark-ui/vue/carousel'</script>\n<template>\n  <StyledCarousel.Root slide-count="5">x</StyledCarousel.Root>\n</template>`,
      'a.vue',
    )
    expect(result.count).toBe(1)
    expect(result.code).toContain('<StyledCarousel.Root count="5">')
  })

  it('leaves an aliased non-matching component alone', () => {
    const result = carousel(
      `<script setup>import { Tabs as Carousel } from '@ark-ui/vue/tabs'</script>\n<template>\n  <Carousel.Root slide-count="5">x</Carousel.Root>\n</template>`,
      'a.vue',
    )
    expect(result.code).toBeNull()
  })
})

describe('vue field-indicator', () => {
  const field = renameRun('field-indicator', 'vue')

  it('renames RequiredIndicator to Indicator with type="required"', () => {
    const result = field(wrap('Field', `<Field.RequiredIndicator class="mark">*</Field.RequiredIndicator>`), 'a.vue')
    expect(result.code).toContain('<Field.Indicator type="required" class="mark">*</Field.Indicator>')
  })

  it('renames a self-closing RequiredIndicator', () => {
    const result = field(wrap('Field', `<Field.RequiredIndicator />`), 'a.vue')
    expect(result.code).toContain('<Field.Indicator type="required" />')
  })
})

describe('vue field-indicator closing tags', () => {
  const field = renameRun('field-indicator', 'vue')

  it('renames a closing tag with whitespace before >', () => {
    const result = field(
      wrap('Field', `<Field.RequiredIndicator\n    class="a"\n  >*</Field.RequiredIndicator >`),
      'a.vue',
    )
    expect(result.code).toContain('</Field.Indicator >')
    expect(result.code).not.toContain('RequiredIndicator')
  })
})

describe('vue zag next.5 renames', () => {
  it('renames bound kebab-case DatePicker props', () => {
    const result = datePicker(
      wrap(
        'DatePicker',
        `<DatePicker.Root :is-date-unavailable="isWeekend" outside-day-selectable>x</DatePicker.Root>`,
      ),
      'a.vue',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain(':unavailable="isWeekend"')
    expect(result.code).toContain('allow-outside-day-selection')
    expect(result.code).not.toContain('is-date-unavailable')
  })

  it('renames ItemDeleteTrigger opening and closing tags', () => {
    const result = itemRemoveTrigger(
      wrap('TagsInput', `<TagsInput.ItemDeleteTrigger>\n    x\n  </TagsInput.ItemDeleteTrigger>`),
      'a.vue',
    )
    expect(result.code).toContain('<TagsInput.ItemRemoveTrigger>')
    expect(result.code).toContain('</TagsInput.ItemRemoveTrigger>')
    expect(result.code).not.toContain('ItemDeleteTrigger')
  })
})

describe('vue carousel-viewport', () => {
  it('renames ItemGroup opening and closing tags', () => {
    const result = carouselViewport(wrap('Carousel', `<Carousel.ItemGroup>\n    x\n  </Carousel.ItemGroup>`), 'a.vue')
    expect(result.code).toContain('<Carousel.Viewport>')
    expect(result.code).toContain('</Carousel.Viewport>')
    expect(result.code).not.toContain('ItemGroup')
  })
})

describe('vue replaces', () => {
  it('maps a bound restoreFocus to final-focus-el', () => {
    const result = renameRun('final-focus', 'vue')(wrap('Dialog', `<Dialog.Root :restore-focus="false" />`), 'a.vue')
    expect(result.code).toContain('<Dialog.Root :final-focus-el="false" />')
  })
  it('maps a static activation-mode', () => {
    const result = renameRun('editable-activation-mode', 'vue')(
      wrap('Editable', `<Editable.Root activation-mode="none" />`),
      'a.vue',
    )
    expect(result.code).toContain('activation-mode="manual"')
  })
  it('maps allow-half to a bound step', () => {
    const result = renameRun('rating-group-step', 'vue')(
      `<script setup>import { RatingGroup } from '@ark-ui/vue/rating-group'</script>\n<template><RatingGroup.Root allow-half /></template>`,
      'a.vue',
    )
    expect(result.code).toContain('<RatingGroup.Root :step="0.5" />')
  })
})

describe('vue manual-props', () => {
  it('reports removed props and event listeners', () => {
    const result = renameRun('manual-props', 'vue')(
      wrap('Dialog', `<Dialog.Root :trap-focus="false" @escape-key-down="onEscape" />`),
      'a.vue',
    )
    expect(result.code).toBeNull()
    expect(result.skipped).toEqual([
      expect.stringContaining('onEscapeKeyDown is replaced by dismissable'),
      expect.stringContaining('trapFocus is replaced by modal'),
    ])
  })
})

describe('vue edge cases', () => {
  it('renames and inverts shorthand props', () => {
    const renamed = carousel(wrap('Carousel', `<Carousel.Root :slide-count :loop />`), 'a.vue')
    expect(renamed.count).toBe(1)
    expect(renamed.code).toContain('<Carousel.Root :count="slideCount" :loop />')

    const inverted = tabs(wrap('Tabs', `<Tabs.Root :composite />`), 'a.vue')
    expect(inverted.code).toContain(':virtual-focus="!(composite)"')
  })

  it('reports a static restore-focus="false", which is a truthy string', () => {
    const result = renameRun('final-focus', 'vue')(wrap('Dialog', `<Dialog.Root restore-focus="false" />`), 'a.vue')
    expect(result.code).toBeNull()
    expect(result.skipped).toHaveLength(1)
  })
  it('removes a prop on its own line without leaving blank space', () => {
    const result = renameRun('final-focus', 'vue')(
      wrap('Dialog', `<Dialog.Root\n    restore-focus\n    open\n  />`),
      'a.vue',
    )
    expect(result.code).toContain('<Dialog.Root\n    open\n  />')
  })
  it('reports v-model bindings and camelCase listeners', () => {
    const result = renameRun('manual-props', 'vue')(
      `<script setup>import { Editable } from '@ark-ui/vue/editable'\nimport { Dialog } from '@ark-ui/vue/dialog'</script>\n<template><Editable.Root v-model:edit="editing" /><Dialog.Root @escapeKeyDown="x" /></template>`,
      'a.vue',
    )
    expect(result.skipped).toEqual([
      expect.stringContaining('edit is replaced by editingValue'),
      expect.stringContaining('onEscapeKeyDown is replaced by dismissable'),
    ])
  })
})

describe('vue format-style', () => {
  it('renames a static and a bound style', () => {
    const result = renameRun('format-style', 'vue')(
      wrap('Format', `<Format.Number :value="n" style="percent" /><Format.RelativeTime :value="d" :style="'short'" />`),
      'a.vue',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain('<Format.Number :value="n" format-style="percent" />')
    expect(result.code).toContain(`:format-style="'short'"`)
  })
})
