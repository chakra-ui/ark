import {
  type CollectionItem,
  type CollectionOptions,
  createGridCollection as createZagGridCollection,
  createListCollection as createZagListCollection,
  createPageListCollection as createZagPageListCollection,
  createTreeCollection as createZagTreeCollection,
  type FilePathTreeNode,
  filePathToTree,
  type GridCollection,
  type GridCollectionOptions,
  type ListCollection,
  type PageListCollection,
  type PageListCollectionOptions,
  type TreeCollection,
  type TreeCollectionOptions,
  type TreeNode,
} from '@zag-js/collection'

export type {
  CollectionItem,
  CollectionOptions,
  FilePathTreeNode,
  FlatTreeNode,
  GridCollection,
  GridCollectionOptions,
  ListCollection,
  PageListCollection,
  PageListCollectionOptions,
  TreeCollection,
  TreeCollectionOptions,
  TreeNode,
} from '@zag-js/collection'

export const createListCollection = <T extends CollectionItem>(options: CollectionOptions<T>): ListCollection<T> =>
  createZagListCollection(options)

export const createGridCollection = <T extends CollectionItem>(options: GridCollectionOptions<T>): GridCollection<T> =>
  createZagGridCollection(options)

export const createPageListCollection = <T extends CollectionItem>(
  options: PageListCollectionOptions<T>,
): PageListCollection<T> => createZagPageListCollection(options)

export const createTreeCollection = <T extends TreeNode>(options: TreeCollectionOptions<T>): TreeCollection<T> =>
  createZagTreeCollection(options)

export const createFileTreeCollection = (paths: string[]): TreeCollection<FilePathTreeNode> => filePathToTree(paths)

export { createListSelection, type ListSelection, type ListSelectionProps } from './list-selection.js'
