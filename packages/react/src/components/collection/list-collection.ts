'use client'

import {
  type CollectionItem,
  type CollectionOptions,
  type ListCollection,
  createListCollection as createZagListCollection,
} from '@zag-js/collection'

export const createListCollection = <T extends CollectionItem>(options: CollectionOptions<T>): ListCollection<T> =>
  createZagListCollection(options)

export type { ListCollection, CollectionOptions, CollectionItem }
