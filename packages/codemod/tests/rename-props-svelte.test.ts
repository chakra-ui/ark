import { describe, expect, it } from 'vitest'
import { renameRun } from '../src/transforms/rename-props/configs.ts'

const carousel = renameRun('carousel-props', 'svelte')
const tabs = renameRun('tabs-virtual-focus', 'svelte')
const popover = renameRun('popover-portalled', 'svelte')
const tagsInput = renameRun('tags-input-editable', 'svelte')
const pinInput = renameRun('pin-input-count', 'svelte')
const pinInputType = renameRun('pin-input-validation-type', 'svelte')
const itemRemoveTrigger = renameRun('item-remove-trigger', 'svelte')
const carouselViewport = renameRun('carousel-viewport', 'svelte')

const wrap = (component: string, markup: string) =>
  `<script>import { ${component} } from '@ark-ui/svelte/${component.toLowerCase()}'</script>\n${markup}`

describe('svelte carousel-props', () => {
  it('renames slideCount and autoplay, and leaves padding', () => {
    const result = carousel(
      wrap('Carousel', `<Carousel.Root slideCount={5} autoplay padding="16px">x</Carousel.Root>`),
      'a.svelte',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain('count={5}')
    expect(result.code).toContain('autoPlay')
    expect(result.code).toContain('padding="16px"')
    expect(result.code).not.toContain('slideCount')
  })

  it('does not touch padding inside a string value', () => {
    const result = carousel(wrap('Carousel', `<Carousel.Root title="my padding here" />`), 'a.svelte')
    expect(result.code).toBeNull()
  })

  it('does nothing without an ark import', () => {
    expect(carousel(`<Carousel.Root slideCount={5} />`, 'a.svelte').code).toBeNull()
  })
})

describe('svelte tabs-virtual-focus', () => {
  it('inverts a dynamic value', () => {
    expect(tabs(wrap('Tabs', `<Tabs.Root composite={isNested} />`), 'a.svelte').code).toContain(
      'virtualFocus={!(isNested)}',
    )
  })
  it('bare composite becomes virtualFocus={false}', () => {
    expect(tabs(wrap('Tabs', `<Tabs.Root composite />`), 'a.svelte').code).toContain('virtualFocus={false}')
  })
})

describe('svelte popover-portalled', () => {
  it('removes portalled', () => {
    const result = popover(wrap('Popover', `<Popover.Root portalled>x</Popover.Root>`), 'a.svelte')
    expect(result.count).toBe(1)
    expect(result.code).not.toContain('portalled')
  })
})

describe('svelte tags-input-editable', () => {
  it('adds editable when missing', () => {
    const result = tagsInput(wrap('TagsInput', `<TagsInput.Root id="x" />`), 'a.svelte')
    expect(result.code).toContain('editable={true}')
  })
})

describe('svelte pin-input-count', () => {
  it('renames length to count', () => {
    expect(pinInput(wrap('PinInput', `<PinInput.Root length={4} />`), 'a.svelte').code).toContain('count={4}')
  })
  it('flags a missing count', () => {
    const result = pinInput(wrap('PinInput', `<PinInput.Root id="x" />`), 'a.svelte')
    expect(result.code).toBeNull()
    expect(result.skipped[0]).toContain('count is now required')
  })
})

describe('svelte aliased components', () => {
  it('renames on a component imported under an alias', () => {
    const result = carousel(
      `<script>import { Carousel as StyledCarousel } from '@ark-ui/svelte/carousel'</script>\n<StyledCarousel.Root slideCount={5}>x</StyledCarousel.Root>`,
      'a.svelte',
    )
    expect(result.count).toBe(1)
    expect(result.code).toContain('<StyledCarousel.Root count={5}>')
  })

  it('leaves an aliased non-matching component alone', () => {
    const result = carousel(
      `<script>import { Tabs as Carousel } from '@ark-ui/svelte/tabs'</script>\n<Carousel.Root slideCount={5}>x</Carousel.Root>`,
      'a.svelte',
    )
    expect(result.code).toBeNull()
  })
})

describe('svelte field-indicator', () => {
  const field = renameRun('field-indicator', 'svelte')

  it('renames RequiredIndicator to Indicator with type="required"', () => {
    const result = field(wrap('Field', `<Field.RequiredIndicator class="mark">*</Field.RequiredIndicator>`), 'a.svelte')
    expect(result.code).toContain('<Field.Indicator class="mark" type="required">*</Field.Indicator>')
  })

  it('renames a RequiredIndicator without attributes', () => {
    const result = field(wrap('Field', `<Field.RequiredIndicator>*</Field.RequiredIndicator>`), 'a.svelte')
    expect(result.code).toContain('<Field.Indicator type="required">*</Field.Indicator>')
  })
})

describe('svelte field-indicator self-closing', () => {
  it('keeps the space before />', () => {
    const result = renameRun('field-indicator', 'svelte')(wrap('Field', `<Field.RequiredIndicator />`), 'a.svelte')
    expect(result.code).toContain('<Field.Indicator type="required" />')
  })
})

describe('svelte attributes containing >', () => {
  it('reads the whole tag when an attribute value contains >', () => {
    const result = renameRun('field-indicator', 'svelte')(
      wrap('Field', `<Field.RequiredIndicator title="a>b" class={x > 1 ? 'a' : 'b'}>y</Field.RequiredIndicator>`),
      'a.svelte',
    )
    expect(result.code).toContain(
      `<Field.Indicator title="a>b" class={x > 1 ? 'a' : 'b'} type="required">y</Field.Indicator>`,
    )
  })
})

describe('svelte zag next.5 renames', () => {
  it('renames type on PinInput.Root only', () => {
    const result = pinInputType(
      wrap('PinInput', `<PinInput.Root type="numeric"><PinInput.Input index={0} type="text" /></PinInput.Root>`),
      'a.svelte',
    )
    expect(result.count).toBe(1)
    expect(result.code).toContain('<PinInput.Root validationType="numeric">')
    expect(result.code).toContain('<PinInput.Input index={0} type="text" />')
  })

  it('renames a self-closing ItemDeleteTrigger', () => {
    const result = itemRemoveTrigger(wrap('FileUpload', `<FileUpload.ItemDeleteTrigger />`), 'a.svelte')
    expect(result.code).toContain('<FileUpload.ItemRemoveTrigger />')
  })
})

describe('svelte carousel-viewport', () => {
  it('renames ItemGroup opening and closing tags', () => {
    const result = carouselViewport(wrap('Carousel', `<Carousel.ItemGroup>x</Carousel.ItemGroup>`), 'a.svelte')
    expect(result.code).toContain('<Carousel.Viewport>x</Carousel.Viewport>')
  })
})

describe('svelte replaces', () => {
  it('maps restoreFocus={false} to finalFocusEl={false}', () => {
    const result = renameRun('final-focus', 'svelte')(
      wrap('Dialog', `<Dialog.Root restoreFocus={false} />`),
      'a.svelte',
    )
    expect(result.code).toContain('<Dialog.Root finalFocusEl={false} />')
  })
  it('flags a dynamic preventDocumentDrop', () => {
    const result = renameRun('file-upload-page-drop', 'svelte')(
      `<script>import { FileUpload } from '@ark-ui/svelte/file-upload'</script>\n<FileUpload.Root preventDocumentDrop={block} />`,
      'a.svelte',
    )
    expect(result.code).toBeNull()
    expect(result.skipped[0]).toContain('pageDropBehavior')
  })
})

describe('svelte manual-props', () => {
  it('reports removed props', () => {
    const result = renameRun('manual-props', 'svelte')(
      wrap('Popover', `<Popover.Root closeOnEscape={false} />`),
      'a.svelte',
    )
    expect(result.code).toBeNull()
    expect(result.skipped[0]).toContain('closeOnEscape is replaced by dismissable')
  })
})

describe('svelte edge cases', () => {
  it('renames and inverts shorthand props', () => {
    const renamed = carousel(wrap('Carousel', `<Carousel.Root {slideCount} {loop} {...rest} />`), 'a.svelte')
    expect(renamed.count).toBe(1)
    expect(renamed.code).toContain('<Carousel.Root count={slideCount} {loop} {...rest} />')

    const inverted = tabs(wrap('Tabs', `<Tabs.Root {composite} />`), 'a.svelte')
    expect(inverted.code).toContain('<Tabs.Root virtualFocus={!(composite)} />')
  })

  it.each([
    ['a line comment', `// don't show > 3\n  {slideCount}`, `// don't show > 3\n  count={slideCount}`],
    ['a block comment', `/* it's > 3 */ {slideCount}`, `/* it's > 3 */ count={slideCount}`],
    ['a block comment before the end', `{slideCount} /* note */`, `count={slideCount} /* note */`],
    ['a comment after a value', `slideCount="3"// note\n`, `count="3" // note\n`],
    ['a comment after a name', `autoplay/* note */ {loop}`, `autoPlay /* note */ {loop}`],
    ['a renamed prop inside a comment', `/* {slideCount} */ autoplay`, `/* {slideCount} */ autoPlay`],
    ['an unquoted URL', `data-src=https://ark-ui.com slideCount={3}`, `data-src=https://ark-ui.com count={3}`],
    ['a stray slash', `{slideCount} / `, `count={slideCount} / `],
  ])('handles %s in a tag', (_, before, after) => {
    const result = carousel(wrap('Carousel', `<Carousel.Root ${before}>x</Carousel.Root>`), 'a.svelte')
    expect(result.count).toBe(1)
    expect(result.code).toContain(`<Carousel.Root ${after}>x</Carousel.Root>`)
  })

  it('reports bind: and shorthand props it cannot rewrite', () => {
    const result = renameRun('manual-props', 'svelte')(
      `<script>import { Editable } from '@ark-ui/svelte/editable'</script>\n<Editable.Root bind:edit />`,
      'a.svelte',
    )
    expect(result.skipped[0]).toContain('edit is replaced by editingValue')
    const shorthand = renameRun('final-focus', 'svelte')(wrap('Dialog', `<Dialog.Root {restoreFocus} />`), 'a.svelte')
    expect(shorthand.code).toBeNull()
    expect(shorthand.skipped).toHaveLength(1)
  })
})
