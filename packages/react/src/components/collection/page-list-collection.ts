'use client'

import {
  type CollectionItem,
  createPageListCollection as createZagPageListCollection,
  type PageListCollection,
  type PageListCollectionOptions,
} from '@zag-js/collection'

export const createPageListCollection = <T extends CollectionItem>(
  options: PageListCollectionOptions<T>,
): PageListCollection<T> => createZagPageListCollection(options)

export type { PageListCollection, PageListCollectionOptions }
