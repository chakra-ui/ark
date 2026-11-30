import { type MaybeRefOrGetter, type UnwrapRef, camelize, computed, getCurrentInstance, toRef } from 'vue'

interface PropOptions {
  type?: any
  required?: boolean

  default?: any
}

/**
 * Attribution: Radix Vue Team
 * Retrieved from: https://www.radix-vue.com/utilities/use-forward-props.html
 */
export function useForwardProps<T extends MaybeRefOrGetter<Record<string, any>>, U extends UnwrapRef<T>>(props: T) {
  const vm = getCurrentInstance()
  // Default value for declared props
  const declaredProps: Record<string, PropOptions> = vm?.type.props ?? {}
  const defaultProps = Object.keys(declaredProps).reduce(
    (prev, curr) => {
      const defaultValue = declaredProps[curr]?.default
      if (defaultValue !== undefined) prev[curr] = defaultValue
      return prev
    },
    {} as Record<string, unknown>,
  )

  const refProps = toRef(props)
  return computed(() => {
    const preservedProps: Record<string, unknown> = {}
    const assignedProps = vm?.vnode.props ?? {}

    Object.keys(assignedProps).forEach((key) => {
      preservedProps[camelize(key)] = assignedProps[key]
    })

    const result = {} as U
    for (const key of Object.keys({ ...defaultProps, ...preservedProps })) {
      const value = refProps.value[key]
      if (value !== undefined) result[key as keyof U] = value
    }
    return result
  })
}
