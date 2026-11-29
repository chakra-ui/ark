import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as ImagePreviewExample } from './examples/image-preview.js'
import { mount as WithFieldExample } from './examples/with-field.js'

const meta: Meta = { title: 'Components / Signature Pad' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const ImagePreview: StoryObj = { name: 'Image Preview', render: renderExample(ImagePreviewExample) }

export const WithField: StoryObj = { name: 'With Field', render: renderExample(WithFieldExample) }
