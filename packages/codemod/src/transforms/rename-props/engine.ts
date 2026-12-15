import { Node, SyntaxKind } from 'ts-morph'
import type { JsxOpeningElement, JsxSelfClosingElement } from 'ts-morph'
import type { TransformOptions, TransformResult } from '../../types.ts'
import { arkLocalNames, getJsxBaseName, jsxTagArkOrigins } from '../../utils/ark-imports.ts'
import { createTransformSourceFile } from '../../utils/ts-project.ts'
import { literalOf } from './literal.ts'

type JsxOpening = JsxOpeningElement | JsxSelfClosingElement

export interface PropRule {
  component: string
  part: string
  renames?: { from: string; to: string }[]
  flips?: { from: string; to: string }[]
  removes?: string[]
  ensure?: { name: string; value: string }[]
  require?: { name: string; from?: string; message: string }[]
  replaces?: { from: string; to: string; values: Record<string, string | null>; message: string }[]
  manual?: { name: string; message: string }[]
  renamePart?: string
}

export interface RenameConfig {
  rules: PropRule[]
}

export function makeRenameTransform(config: RenameConfig) {
  return (source: string, filePath: string, options: TransformOptions = {}): TransformResult => {
    const sf = createTransformSourceFile(filePath, source, options.crossFile ?? false)

    let count = 0
    const skipped: string[] = []

    const arkNames = arkLocalNames(sf, { crossFile: options.crossFile })
    if (arkNames.size === 0) return { code: null, count: 0, skipped: [] }

    const openings: JsxOpening[] = [
      ...sf.getDescendantsOfKind(SyntaxKind.JsxOpeningElement),
      ...sf.getDescendantsOfKind(SyntaxKind.JsxSelfClosingElement),
    ]

    const originsByTag = new Map<string, Set<string>>()
    const originsOf = (tag: string) => {
      let origins = originsByTag.get(tag)
      if (!origins) {
        origins = new Set([...jsxTagArkOrigins(sf, tag, options)].map((n) => n.toLowerCase()))
        originsByTag.set(tag, origins)
      }
      return origins
    }

    for (const opening of openings) {
      const tagNode = opening.getTagNameNode()
      if (!arkNames.has(getJsxBaseName(tagNode))) continue
      const tag = tagNode.getText()

      for (const rule of config.rules) {
        if (!matchesPart(tag, rule.component, rule.part, originsOf(tag))) continue
        count += applyRule(opening, rule, skipped)
      }
    }

    return { code: count > 0 ? sf.getFullText() : null, count, skipped }
  }
}

function matchesPart(tag: string, component: string, part: string, origins: Set<string>): boolean {
  const segs = tag.split('.')
  if (segs.length === 1) return origins.has(`${component}${part}`.toLowerCase())
  if (segs.length !== 2) return false
  return segs[1] === part && origins.has(component.toLowerCase())
}

function applyRule(opening: JsxOpening, rule: PropRule, skipped: string[]): number {
  let changed = 0
  const where = `line ${opening.getStartLineNumber()} (${rule.component}.${rule.part})`

  for (const { from, to } of rule.renames ?? []) {
    const attr = getAttr(opening, from)
    if (!attr) continue
    attr.getNameNode().replaceWithText(to)
    changed++
  }

  for (const { from, to } of rule.flips ?? []) {
    const attr = getAttr(opening, from)
    if (!attr) continue
    attr.replaceWithText(`${to}=${invertBoolean(attr.getInitializer()?.getText())}`)
    changed++
  }

  for (const name of rule.removes ?? []) {
    const attr = getAttr(opening, name)
    if (!attr) continue
    attr.remove()
    changed++
  }

  for (const { name, value } of rule.ensure ?? []) {
    if (opening.getAttribute(name)) continue
    opening.addAttribute({ name, initializer: value })
    changed++
  }

  for (const { name, from, message } of rule.require ?? []) {
    if (opening.getAttribute(name)) continue
    const legacy = from ? getAttr(opening, from) : undefined
    if (legacy) {
      legacy.getNameNode().replaceWithText(name)
      changed++
      continue
    }
    skipped.push(`${where}: ${message}`)
  }

  for (const { from, to, values, message } of rule.replaces ?? []) {
    const attr = getAttr(opening, from)
    if (!attr) continue
    const key = literalOf(attr.getInitializer()?.getText())
    const next = values[key]
    if (to === from && next != null && literalOf(next) === key) continue
    if (next === undefined) {
      skipped.push(`${where}: ${message}`)
      continue
    }
    if (next === null) attr.remove()
    else attr.replaceWithText(`${to}=${next}`)
    changed++
  }

  for (const { name, message } of rule.manual ?? []) {
    if (getAttr(opening, name)) skipped.push(`${where}: ${message}`)
  }

  if (rule.renamePart) {
    const tagNode = opening.getTagNameNode()
    const [namespace, part] = tagNode.getText().split('.')
    if (part) {
      const next = `${namespace}.${rule.renamePart}`
      if (Node.isJsxOpeningElement(opening)) {
        const parent = opening.getParent()
        if (Node.isJsxElement(parent)) parent.getClosingElement().getTagNameNode().replaceWithText(next)
      }
      tagNode.replaceWithText(next)
      changed++
    } else {
      skipped.push(`${where}: rename to ${rule.component}.${rule.renamePart}`)
    }
  }

  return changed
}

function getAttr(opening: JsxOpening, name: string) {
  const attr = opening.getAttribute(name)
  return attr && Node.isJsxAttribute(attr) ? attr : undefined
}

function invertBoolean(initText: string | undefined): string {
  if (initText === undefined) return '{false}'
  if (initText === '{true}') return '{false}'
  if (initText === '{false}') return '{true}'
  const inner = initText.startsWith('{') && initText.endsWith('}') ? initText.slice(1, -1) : initText
  return `{!(${inner})}`
}
