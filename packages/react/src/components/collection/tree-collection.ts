'use client'

import {
  type FilePathTreeNode,
  type TreeCollection,
  createTreeCollection as createZagTreeCollection,
  type TreeCollectionOptions,
  type TreeNode,
  filePathToTree,
} from '@zag-js/collection'

export type {
  TreeCollection,
  TreeNode,
  TreeCollectionOptions,
  FilePathTreeNode,
  FlatTreeNode,
} from '@zag-js/collection'

export const createTreeCollection = <T extends TreeNode>(options: TreeCollectionOptions<T>): TreeCollection<T> =>
  createZagTreeCollection(options)

export const createFileTreeCollection = (paths: string[]): TreeCollection<FilePathTreeNode> => filePathToTree(paths)
