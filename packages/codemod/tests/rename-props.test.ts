import { describe, expect, it } from 'vitest'
import { renameRun } from '../src/transforms/rename-props/configs.ts'

const carousel = renameRun('carousel-props')
const floatingPanel = renameRun('floating-panel-placement')
const imageCropper = renameRun('image-cropper-placement')
const tabs = renameRun('tabs-virtual-focus')
const popover = renameRun('popover-portalled')
const tagsInput = renameRun('tags-input-editable')
const pinInput = renameRun('pin-input-count')
const datePicker = renameRun('date-picker-unavailable')
const floatingPanelPosition = renameRun('floating-panel-default-position')
const imageCropperCrop = renameRun('image-cropper-default-crop')
const pinInputType = renameRun('pin-input-validation-type')
const tagsInputNormalize = renameRun('tags-input-normalize-value')
const itemRemoveTrigger = renameRun('item-remove-trigger')
const carouselViewport = renameRun('carousel-viewport')

describe('carousel-props', () => {
  it('renames slideCount and autoplay on Carousel.Root, and leaves padding for the user', () => {
    const result = carousel(
      `import { Carousel } from '@ark-ui/react/carousel'
const A = () => <Carousel.Root slideCount={5} autoplay padding="16px" />`,
      'a.tsx',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain('count={5}')
    expect(result.code).toContain('autoPlay')
    expect(result.code).toContain('padding="16px"')
    expect(result.code).not.toContain('slideCount')
    expect(result.code).not.toContain('itemSpacing')
  })

  it('leaves padding on a different component alone', () => {
    const result = carousel(
      `import { Tabs } from '@ark-ui/react/tabs'
const A = () => <Tabs.Root padding="16px" />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
  })

  it('does nothing without an ark import', () => {
    expect(carousel(`const A = () => <Carousel.Root slideCount={5} />`, 'a.tsx').code).toBeNull()
  })
})

describe('floating-panel-placement', () => {
  it('renames axis on ResizeTrigger and resizeTriggerAxes on Root', () => {
    const result = floatingPanel(
      `import { FloatingPanel } from '@ark-ui/react/floating-panel'
const A = () => (
  <FloatingPanel.Root resizeTriggerAxes={['n']}>
    <FloatingPanel.ResizeTrigger axis="n" />
  </FloatingPanel.Root>
)`,
      'a.tsx',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain('resizeTriggerPlacements={')
    expect(result.code).toContain('<FloatingPanel.ResizeTrigger placement="n" />')
  })
})

describe('image-cropper-placement', () => {
  it('renames handles on Root and position on Handle', () => {
    const result = imageCropper(
      `import { ImageCropper } from '@ark-ui/react/image-cropper'
const A = () => (
  <ImageCropper.Root handles={['nw']}>
    <ImageCropper.Handle position="nw" />
  </ImageCropper.Root>
)`,
      'a.tsx',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain('placements={')
    expect(result.code).toContain('<ImageCropper.Handle placement="nw" />')
  })
})

describe('tabs-virtual-focus', () => {
  const wrap = (attr: string) => `import { Tabs } from '@ark-ui/react/tabs'\nconst A = () => <Tabs.Root ${attr} />`

  it('bare composite becomes virtualFocus={false}', () => {
    expect(tabs(wrap('composite'), 'a.tsx').code).toContain('virtualFocus={false}')
  })
  it('composite={true} becomes virtualFocus={false}', () => {
    expect(tabs(wrap('composite={true}'), 'a.tsx').code).toContain('virtualFocus={false}')
  })
  it('composite={false} becomes virtualFocus={true}', () => {
    expect(tabs(wrap('composite={false}'), 'a.tsx').code).toContain('virtualFocus={true}')
  })
  it('dynamic composite is negated', () => {
    expect(tabs(wrap('composite={isNested}'), 'a.tsx').code).toContain('virtualFocus={!(isNested)}')
  })
})

describe('popover-portalled', () => {
  it('removes the portalled prop', () => {
    const result = popover(
      `import { Popover } from '@ark-ui/react/popover'
const A = () => <Popover.Root portalled>x</Popover.Root>`,
      'a.tsx',
    )
    expect(result.count).toBe(1)
    expect(result.code).not.toContain('portalled')
  })
})

describe('tags-input-editable', () => {
  it('adds editable={true} when missing', () => {
    const result = tagsInput(
      `import { TagsInput } from '@ark-ui/react/tags-input'
const A = () => <TagsInput.Root id="x" />`,
      'a.tsx',
    )
    expect(result.count).toBe(1)
    expect(result.code).toContain('editable={true}')
  })
  it('leaves an explicit editable alone', () => {
    const result = tagsInput(
      `import { TagsInput } from '@ark-ui/react/tags-input'
const A = () => <TagsInput.Root editable={false} />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
  })
})

describe('pin-input-count', () => {
  it('renames length to count', () => {
    const result = pinInput(
      `import { PinInput } from '@ark-ui/react/pin-input'
const A = () => <PinInput.Root length={4} />`,
      'a.tsx',
    )
    expect(result.count).toBe(1)
    expect(result.code).toContain('count={4}')
  })
  it('flags when count is missing and there is no length', () => {
    const result = pinInput(
      `import { PinInput } from '@ark-ui/react/pin-input'
const A = () => <PinInput.Root id="x" />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
    expect(result.skipped[0]).toContain('count is now required')
  })
  it('leaves an explicit count alone', () => {
    expect(
      pinInput(
        `import { PinInput } from '@ark-ui/react/pin-input'
const A = () => <PinInput.Root count={4} />`,
        'a.tsx',
      ).code,
    ).toBeNull()
  })
})

describe('aliased components', () => {
  it('renames on a component imported under an alias', () => {
    const result = carousel(
      `import { Carousel as StyledCarousel } from '@ark-ui/react/carousel'
const A = () => <StyledCarousel.Root slideCount={5} />`,
      'a.tsx',
    )
    expect(result.count).toBe(1)
    expect(result.code).toContain('<StyledCarousel.Root count={5} />')
  })

  it('flags a missing count on an aliased PinInput', () => {
    const result = pinInput(
      `import { PinInput as StyledPinInput } from '@ark-ui/react/pin-input'
const A = () => <StyledPinInput.Root />`,
      'a.tsx',
    )
    expect(result.skipped).toHaveLength(1)
  })

  it('leaves an aliased non-matching component alone', () => {
    const result = carousel(
      `import { Tabs as Carousel } from '@ark-ui/react/tabs'
const A = () => <Carousel.Root slideCount={5} />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
  })
})

describe('flat part exports', () => {
  it('renames on a flat part import', () => {
    const result = carousel(
      `import { CarouselRoot } from '@ark-ui/react/carousel'
const A = () => <CarouselRoot slideCount={5} />`,
      'a.tsx',
    )
    expect(result.count).toBe(1)
    expect(result.code).toContain('<CarouselRoot count={5} />')
  })

  it('leaves a flat part of another component alone', () => {
    const result = carousel(
      `import { TabsRoot } from '@ark-ui/react/tabs'
const A = () => <TabsRoot slideCount={5} />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
  })
})

describe('field-indicator', () => {
  const field = renameRun('field-indicator')

  it('renames RequiredIndicator to Indicator with type="required"', () => {
    const result = field(
      `import { Field } from '@ark-ui/react/field'
const A = () => (
  <Field.Label>
    Email <Field.RequiredIndicator className="mark">*</Field.RequiredIndicator>
  </Field.Label>
)`,
      'a.tsx',
    )
    expect(result.code).toContain('<Field.Indicator className="mark" type="required">*</Field.Indicator>')
    expect(result.code).not.toContain('RequiredIndicator')
  })

  it('renames a self-closing RequiredIndicator', () => {
    const result = field(
      `import { Field } from '@ark-ui/react/field'
const A = () => <Field.RequiredIndicator />`,
      'a.tsx',
    )
    expect(result.code).toContain('<Field.Indicator type="required" />')
  })

  it('reports a RequiredIndicator imported on its own', () => {
    const result = field(
      `import { FieldRequiredIndicator } from '@ark-ui/react/field'
const A = () => <FieldRequiredIndicator>*</FieldRequiredIndicator>`,
      'a.tsx',
    )
    expect(result.skipped[0]).toContain('rename to Field.Indicator')
  })
})

describe('zag next.5 renames', () => {
  it('renames isDateUnavailable and outsideDaySelectable on a multi-line DatePicker.Root', () => {
    const result = datePicker(
      `import { DatePicker } from '@ark-ui/react/date-picker'
const A = () => (
  <DatePicker.Root
    isDateUnavailable={(date) => date.day > 3}
    outsideDaySelectable
  >
    <DatePicker.Control />
  </DatePicker.Root>
)`,
      'a.tsx',
    )
    expect(result.count).toBe(2)
    expect(result.code).toContain('unavailable={(date) => date.day > 3}')
    expect(result.code).toContain('allowOutsideDaySelection')
    expect(result.code).not.toContain('isDateUnavailable')
    expect(result.code).not.toContain('outsideDaySelectable')
  })

  it('renames getAnchorPosition, initialCrop, type and sanitizeValue on their roots', () => {
    const fp = floatingPanelPosition(
      `import { FloatingPanel } from '@ark-ui/react/floating-panel'
const A = () => <FloatingPanel.Root getAnchorPosition={() => ({ x: 0, y: 0 })} />`,
      'a.tsx',
    )
    expect(fp.code).toContain('defaultPosition={() => ({ x: 0, y: 0 })}')
    const ic = imageCropperCrop(
      `import { ImageCropper } from '@ark-ui/react/image-cropper'
const A = () => <ImageCropper.Root initialCrop={{ x: 0, y: 0, width: 10, height: 10 }} />`,
      'a.tsx',
    )
    expect(ic.code).toContain('defaultCrop={{ x: 0, y: 0, width: 10, height: 10 }}')
    const pi = pinInputType(
      `import { PinInput } from '@ark-ui/react/pin-input'
const A = () => <PinInput.Root type="alphanumeric"><PinInput.Input index={0} type="text" /></PinInput.Root>`,
      'a.tsx',
    )
    expect(pi.count).toBe(1)
    expect(pi.code).toContain('<PinInput.Root validationType="alphanumeric">')
    expect(pi.code).toContain('<PinInput.Input index={0} type="text" />')
    const ti = tagsInputNormalize(
      `import { TagsInput } from '@ark-ui/react/tags-input'
const A = () => <TagsInput.Root sanitizeValue={(v) => v.trim()} />`,
      'a.tsx',
    )
    expect(ti.code).toContain('normalizeValue={(v) => v.trim()}')
  })

  it('leaves the same prop names on other components alone', () => {
    const result = pinInputType(
      `import { Field } from '@ark-ui/react/field'
const A = () => <Field.Input type="email" />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
  })

  it('renames ItemDeleteTrigger in FileUpload and TagsInput, opening and closing tags', () => {
    const result = itemRemoveTrigger(
      `import { FileUpload } from '@ark-ui/react/file-upload'
import { TagsInput } from '@ark-ui/react/tags-input'
const A = () => (
  <>
    <FileUpload.ItemDeleteTrigger aria-label="a > b">
      <XIcon />
    </FileUpload.ItemDeleteTrigger >
    <TagsInput.ItemDeleteTrigger />
  </>
)`,
      'a.tsx',
    )
    expect(result.code).toContain('<FileUpload.ItemRemoveTrigger aria-label="a > b">')
    expect(result.code).toContain('</FileUpload.ItemRemoveTrigger')
    expect(result.code).toContain('<TagsInput.ItemRemoveTrigger />')
    expect(result.code).not.toContain('ItemDeleteTrigger')
  })

  it('reports a standalone ItemDeleteTrigger import instead of guessing', () => {
    const result = itemRemoveTrigger(
      `import { FileUploadItemDeleteTrigger } from '@ark-ui/react/file-upload'
const A = () => <FileUploadItemDeleteTrigger />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
    expect(result.skipped).toEqual(['line 2 (FileUpload.ItemDeleteTrigger): rename to FileUpload.ItemRemoveTrigger'])
  })
})

describe('carousel-viewport', () => {
  it('renames Carousel.ItemGroup opening and closing tags', () => {
    const result = carouselViewport(
      `import { Carousel } from '@ark-ui/react/carousel'
const A = () => (
  <Carousel.ItemGroup className="track">
    <Carousel.Item index={0} />
  </Carousel.ItemGroup>
)`,
      'a.tsx',
    )
    expect(result.code).toContain('<Carousel.Viewport className="track">')
    expect(result.code).toContain('</Carousel.Viewport>')
    expect(result.code).not.toContain('ItemGroup')
  })

  it('reports a standalone CarouselItemGroup import instead of guessing', () => {
    const result = carouselViewport(
      `import { CarouselItemGroup } from '@ark-ui/react/carousel'
const A = () => <CarouselItemGroup />`,
      'a.tsx',
    )
    expect(result.code).toBeNull()
    expect(result.skipped).toEqual(['line 2 (Carousel.ItemGroup): rename to Carousel.Viewport'])
  })
})
