import { editableAnatomy } from '@ark-ui/react/anatomy'
import { defineSlotRecipe } from '@pandacss/dev'

export const editable = defineSlotRecipe({
  className: 'editable',
  slots: editableAnatomy.keys(),
  base: {
    input: {
      width: '100%',
    },
    preview: {
      width: '100%',
    },
  },
})
