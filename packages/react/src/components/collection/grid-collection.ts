'use client'

import {
  type CollectionItem,
  type CollectionOptions,
  type GridCollection,
  createGridCollection as createZagGridCollection,
  type GridCollectionOptions,
} from '@zag-js/collection'

export const createGridCollection = <T extends CollectionItem>(options: GridCollectionOptions<T>): GridCollection<T> =>
  createZagGridCollection(options)

export type { GridCollection, CollectionOptions, CollectionItem, GridCollectionOptions }
