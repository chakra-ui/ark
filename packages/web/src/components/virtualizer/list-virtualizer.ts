import { createListVirtualizer, type CreateListVirtualizerOptions, type CreateListVirtualizerReturn } from './create.js'
import { ListLikeVirtualizerElement } from './list-like.js'

export class ListVirtualizerElement extends ListLikeVirtualizerElement<
  CreateListVirtualizerReturn,
  CreateListVirtualizerOptions
> {
  protected contentTag = 'ark-list-virtualizer-content'
  protected itemTag = 'ark-list-virtualizer-item'

  protected create(options: CreateListVirtualizerOptions) {
    return createListVirtualizer({ observeScrollElementSize: true, ...options })
  }
}
