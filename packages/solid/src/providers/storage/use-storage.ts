import type { ValueStorage } from '@zag-js/dom-query/storage'
import { useSyncExternalStore } from '@zag-js/solid'
import type { Accessor } from 'solid-js'

export interface UseStorageProps<T> {
  /**
   * Where the value is saved: from `createLocalStorage`, `createSessionStorage` or `createCookieStorage`.
   * Create it once, outside the component.
   */
  storage: ValueStorage<T>
  /**
   * The value to render on the server and while hydrating, like one read from the request's cookies.
   * Defaults to the storage's `defaultValue`.
   */
  serverValue?: T | undefined
}

export interface UseStorageReturn<T> {
  /**
   * The saved value, or the storage's `defaultValue`
   */
  value: Accessor<T>
  /**
   * Saves a value. Returns `false` when the write fails, like when storage is blocked.
   */
  set: (value: T) => boolean
  /**
   * Removes the saved value, so `value` goes back to `defaultValue`
   */
  remove: () => boolean
}

/**
 * Reads and writes a value in local storage, session storage or a cookie, and updates when it changes,
 * from this page or another tab
 */
export function useStorage<T>(props: UseStorageProps<T>): UseStorageReturn<T> {
  const { storage, serverValue } = props
  const value = useSyncExternalStore(storage.subscribe, storage.get, () =>
    serverValue === undefined ? storage.getServerValue() : serverValue,
  )
  return { value, set: storage.set, remove: storage.remove }
}
