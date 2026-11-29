import * as asyncList from '@zag-js/async-list'
import { VanillaMachine } from '@zag-js/vanilla'

export type AsyncListProps<T, C = string> = asyncList.Props<T, C>

export interface AsyncList<T, C = string> extends asyncList.Api<T, C> {
  /**
   * Calls the listener after each change, and returns a function that unsubscribes it
   */
  subscribe: (listener: (list: AsyncList<T, C>) => void) => VoidFunction
  /**
   * Updates the list's props after creation. Changing `dependencies` reloads the list
   */
  setProps: (props: Partial<AsyncListProps<T, C>>) => void
  /**
   * Stops the list, aborting any pending load
   */
  destroy: VoidFunction
}

export function createAsyncList<T, C = string>(props: AsyncListProps<T, C>): AsyncList<T, C> {
  const machine = new VanillaMachine(asyncList.machine as asyncList.Machine<T, C>, props)
  const api = () => asyncList.connect(machine.service)
  const list = {
    subscribe: (listener) => machine.subscribe(() => listener(list)),
    // updateProps merges partial props at runtime; its type asks for the full set
    setProps: (props) => machine.updateProps(props as AsyncListProps<T, C>),
    destroy: () => machine.stop(),
  } as AsyncList<T, C>
  for (const key of Object.keys(api()) as (keyof asyncList.Api<T, C>)[]) {
    Object.defineProperty(list, key, { enumerable: true, get: () => api()[key] })
  }
  machine.start()
  return list
}
