import {
  type CollectionItem,
  type PageListCollection,
  createPageListCollection as createZagPageListCollection,
  type PageListCollectionOptions,
} from '@zag-js/collection'

export const createPageListCollection = <T extends CollectionItem>(
  options: PageListCollectionOptions<T>,
): PageListCollection<T> => createZagPageListCollection(options)

export type { PageListCollection, PageListCollectionOptions }
