import {
  createWindowVirtualizer,
  type CreateWindowVirtualizerOptions,
  type CreateWindowVirtualizerReturn,
} from './create.js'
import { ListLikeVirtualizerElement } from './list-like.js'

export class WindowVirtualizerElement extends ListLikeVirtualizerElement<
  CreateWindowVirtualizerReturn,
  CreateWindowVirtualizerOptions
> {
  protected contentTag = 'ark-window-virtualizer-content'
  protected itemTag = 'ark-window-virtualizer-item'

  protected create(options: CreateWindowVirtualizerOptions) {
    return createWindowVirtualizer(options)
  }
}
