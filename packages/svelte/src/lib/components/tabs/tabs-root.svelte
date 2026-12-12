<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseTabsProps } from './use-tabs.svelte.ts'

  export interface TabsRootBaseProps
    extends Optional<UseTabsProps, 'id'>, RenderStrategyProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface TabsRootProps extends Assign<HTMLProps<'div'>, TabsRootBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from '$lib/utils/create-split-props'
  import {
    RenderStrategyPropsProvider,
    splitRenderStrategyProps,
    type RenderStrategyProps,
  } from '$lib/utils/render-strategy'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { TabsProvider } from './use-tabs-context.ts'
  import { useTabs } from './use-tabs.svelte.ts'

  let { ref = $bindable(null), value = $bindable(), ...props }: TabsRootProps = $props()

  const [renderStrategyProps, tabsProps] = $derived(splitRenderStrategyProps(props))

  const id = $props.id()

  const [useTabsProps, localProps] = $derived.by(() => {
    const props = { ...tabsProps, value }
    return createSplitProps<Optional<UseTabsProps, 'id'>>()(props, [
      'previewOnHover',
      'value',
      'onValueChange',
      'onFocusChange',
      'orientation',
      'activationMode',
      'id',
      'ids',
      'loopFocus',
      'translations',
      'defaultValue',
      'deselectable',
      'navigate',
      'virtualFocus',
    ])
  })

  const machineProps = $derived.by<UseTabsProps>(() => ({
    ...useTabsProps,
    id: useTabsProps.id ?? id,
    value,
    onValueChange(details) {
      useTabsProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  }))

  const tabs = useTabs(() => machineProps)
  const mergedProps = $derived(mergeProps(tabs().getRootProps(), localProps))

  TabsProvider(tabs)
  RenderStrategyPropsProvider(() => renderStrategyProps)
</script>

<Ark as="div" bind:ref {...mergedProps} />
