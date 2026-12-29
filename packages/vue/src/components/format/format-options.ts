export type FormatOptionProps<Options> = {
  [Key in keyof Options as `format${Capitalize<Key & string>}`]: Options[Key]
}

export const toFormatOptions = <Options>(props: FormatOptionProps<Options>) =>
  Object.fromEntries(
    Object.entries(props)
      .filter(([key]) => /^format[A-Z]/.test(key))
      .map(([key, value]) => [key.charAt(6).toLowerCase() + key.slice(7), value]),
  ) as Options
