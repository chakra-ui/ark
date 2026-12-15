import { render } from '@testing-library/vue'
import { AccordionModel } from '@zag-js/testing/vitest'
import ComponentUnderTest from './boolean-defaults.test.vue'

describe('Accordion / boolean prop defaults', () => {
  it('should inherit disabled from the root when the item omits it', async () => {
    const { container } = render(ComponentUnderTest, { props: { disabled: true } })
    await new AccordionModel({ element: container }).seeTriggerIsDisabled('React Trigger')
  })
})
