<script module lang="ts">
  import type { RootState } from '@zag-js/field'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface FieldTextareaState extends RootState {}
  export interface FieldTextareaBaseProps extends PolymorphicProps<'textarea', FieldTextareaState>, RefAttribute {
    /**
     * Whether the textarea should autoresize
     * @default false
     */
    autoresize?: boolean
  }
  export interface FieldTextareaProps extends Assign<HTMLProps<'textarea'>, FieldTextareaBaseProps> {}
</script>

<script lang="ts">
  import { autoresizeTextarea } from '@zag-js/dom-query/auto-resize'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useFieldContext } from './use-field-context.ts'

  let { ref = $bindable(null), value = $bindable(), autoresize, ...props }: FieldTextareaProps = $props()

  let textareaRef = $state<HTMLTextAreaElement | null>(null)
  $effect(() => {
    if (!autoresize) return
    return autoresizeTextarea(textareaRef)
  })

  const field = useFieldContext()

  const nativeTextareaProps: HTMLProps<'textarea'> = $derived({
    value,
    oninput(e) {
      value = e.currentTarget.value
    },
    style: autoresize ? 'resize: none' : undefined,
  })

  const mergedProps = $derived(mergeProps(field?.()?.getTextareaProps() ?? {}, nativeTextareaProps, props))

  function setNode(node: HTMLTextAreaElement | null) {
    textareaRef = node
  }
</script>

<Ark as="textarea" bind:ref {...mergedProps} state={field?.()?.getRootState()} {@attach setNode} />
