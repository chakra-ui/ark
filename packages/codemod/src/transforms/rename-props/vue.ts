import { parse } from '@vue/compiler-sfc'
import MagicString from 'magic-string'
import type { TransformResult } from '../../types.ts'
import { arkImportOriginsFromSource, jsxBaseNameFromText } from '../../utils/ark-imports.ts'
import type { PropRule, RenameConfig } from './engine.ts'
import { literalOf } from './literal.ts'

interface Loc {
  start: { offset: number }
  end: { offset: number }
}
interface Prop {
  type: number
  name: string
  arg?: { content?: string; loc: Loc }
  exp?: { content?: string }
  value?: { content?: string }
  loc: Loc
}
interface Node {
  type: number
  tag?: string
  props?: Prop[]
  children?: Node[]
  loc: Loc
}

const ELEMENT = 1
const ATTRIBUTE = 6
const DIRECTIVE = 7

const camel = (name: string) => name.replace(/-(\w)/g, (_, char: string) => char.toUpperCase())
const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

export function makeVueRenameTransform(config: RenameConfig) {
  return (source: string, _filePath: string): TransformResult => {
    const { descriptor, errors } = parse(source)
    if (errors.length > 0) return { code: null, count: 0, skipped: [`template did not parse: ${errors[0].message}`] }

    const ast = descriptor.template?.ast as unknown as Node | undefined
    if (!ast) return { code: null, count: 0, skipped: [] }

    const arkNames = arkImportOriginsFromSource(source)
    if (arkNames.size === 0) return { code: null, count: 0, skipped: [] }

    const s = new MagicString(source)
    let count = 0
    const skipped: string[] = []

    walk(ast, (node) => {
      const tag = node.tag ?? ''
      if (!arkNames.has(jsxBaseNameFromText(tag))) return
      for (const rule of config.rules) {
        if (!matchesPart(tag, rule.component, rule.part, arkNames)) continue
        count += applyRule(s, node, rule, source, skipped)
      }
    })

    return { code: count > 0 ? s.toString() : null, count, skipped }
  }
}

function matchesPart(tag: string, component: string, part: string, origins: Map<string, string>): boolean {
  const segs = tag.split('.')
  if (segs.length === 1) {
    return (origins.get(tag) ?? tag).toLowerCase() === `${component}${part}`.toLowerCase()
  }
  if (segs.length !== 2) return false
  return segs[1] === part && (origins.get(segs[0]) ?? segs[0]).toLowerCase() === component.toLowerCase()
}

function applyRule(s: MagicString, node: Node, rule: PropRule, source: string, skipped: string[]): number {
  let changed = 0
  const find = (name: string) =>
    node.props?.find((p) => propName(p) !== undefined && kebab(propName(p) as string) === kebab(name))

  for (const { from, to } of rule.renames ?? []) {
    const prop = find(from)
    if (!prop) continue
    renameProp(s, prop, to)
    changed++
  }

  for (const { from, to } of rule.flips ?? []) {
    const prop = find(from)
    if (!prop) continue
    s.overwrite(prop.loc.start.offset, prop.loc.end.offset, `:${kebab(to)}="${invertBoolean(prop)}"`)
    changed++
  }

  const remove = (prop: Prop) => {
    let from = prop.loc.start.offset
    while (/\s/.test(source[from - 1] ?? '')) from--
    s.remove(from, prop.loc.end.offset)
  }

  for (const name of rule.removes ?? []) {
    const prop = find(name)
    if (!prop) continue
    remove(prop)
    changed++
  }

  for (const { name, value } of rule.ensure ?? []) {
    if (find(name)) continue
    s.appendRight(node.loc.start.offset + 1 + (node.tag?.length ?? 0), ` ${ensureAttr(name, value)}`)
    changed++
  }

  for (const { name, from, message } of rule.require ?? []) {
    if (find(name)) continue
    const legacy = from ? find(from) : undefined
    if (legacy) {
      renameProp(s, legacy, name)
      changed++
      continue
    }
    skipped.push(`line ${lineOf(source, node.loc.start.offset)}: ${message}`)
  }

  for (const { from, to, values, message } of rule.replaces ?? []) {
    const prop = find(from)
    if (!prop) continue
    const key = vueLiteral(prop)
    const next = values[key]
    if (to === from && next != null && literalOf(next) === key) continue
    if (next === undefined) {
      skipped.push(`line ${lineOf(source, node.loc.start.offset)}: ${message}`)
      continue
    }
    if (next === null) remove(prop)
    else s.overwrite(prop.loc.start.offset, prop.loc.end.offset, ensureAttr(to, next))
    changed++
  }

  for (const { name, message } of rule.manual ?? []) {
    const event = name.startsWith('on') ? name.slice(2) : undefined
    const used = node.props?.some((p) => {
      if (p.type !== DIRECTIVE || !p.arg?.content) return false
      if (p.name === 'model') return kebab(p.arg.content) === kebab(name)
      return p.name === 'on' && !!event && kebab(p.arg.content) === kebab(event)
    })
    if (find(name) || used) skipped.push(`line ${lineOf(source, node.loc.start.offset)}: ${message}`)
  }

  if (rule.renamePart) {
    const tag = node.tag ?? ''
    const [namespace, part] = tag.split('.')
    if (part) {
      const next = `${namespace}.${rule.renamePart}`
      const start = node.loc.start.offset + 1
      s.overwrite(start, start + tag.length, next)
      const close = source.lastIndexOf('</', node.loc.end.offset - 1)
      if (close > start && source.startsWith(tag, close + 2)) s.overwrite(close + 2, close + 2 + tag.length, next)
      changed++
    } else {
      skipped.push(`line ${lineOf(source, node.loc.start.offset)}: rename to ${rule.component}.${rule.renamePart}`)
    }
  }

  return changed
}

function propName(prop: Prop): string | undefined {
  if (prop.type === ATTRIBUTE) return prop.name
  if (prop.type === DIRECTIVE && prop.name === 'bind') return prop.arg?.content
  return undefined
}

function renameProp(s: MagicString, prop: Prop, to: string): void {
  if (prop.type === ATTRIBUTE) {
    s.overwrite(prop.loc.start.offset, prop.loc.start.offset + prop.name.length, kebab(to))
    return
  }
  const arg = prop.arg
  if (!arg?.content) return
  s.overwrite(arg.loc.start.offset, arg.loc.start.offset + arg.content.length, kebab(to))
  if (!prop.exp) s.appendLeft(prop.loc.end.offset, `="${expressionOf(prop)}"`)
}

function expressionOf(prop: Prop): string {
  return prop.exp?.content ?? camel(prop.arg?.content ?? '')
}

function vueLiteral(prop: Prop): string {
  if (prop.type === ATTRIBUTE) return prop.value ? `"${prop.value.content ?? ''}"` : 'true'
  return literalOf(expressionOf(prop))
}

function invertBoolean(prop: Prop): string {
  if (prop.type === DIRECTIVE) {
    return `!(${expressionOf(prop)})`
  }
  const value = prop.value?.content
  if (value === 'false') return 'true'
  return 'false'
}

function ensureAttr(name: string, value: string): string {
  if (value === '{true}') return kebab(name)
  if (value === '{false}') return `:${kebab(name)}="false"`
  if (value.startsWith('"')) return `${kebab(name)}=${value}`
  const inner = value.startsWith('{') && value.endsWith('}') ? value.slice(1, -1) : value
  return `:${kebab(name)}="${inner}"`
}

function walk(node: Node, visit: (node: Node) => void): void {
  if (node.type === ELEMENT) visit(node)
  for (const child of node.children ?? []) walk(child, visit)
}

function lineOf(source: string, offset: number): number {
  return source.slice(0, offset).split('\n').length
}
