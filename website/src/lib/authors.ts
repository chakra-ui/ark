interface Author {
  name: string
  login: string
  x?: string
}

const AUTHORS: Record<string, Author> = {
  Sage: { name: 'Segun Adebayo', login: 'segunadebayo', x: 'thesegunadebayo' },
  Esther: { name: 'Esther Adebayo', login: 'estheragbaje', x: '_estheradebayo' },
  Lope: { name: 'Adebesin Tolulope', login: 'Adebesin-Cell', x: 'I_am_Lope' },
  Kevin: { name: 'Kevin', login: 'kalisaNkevin' },
}

export const getAuthor = (key = '') => {
  const author = AUTHORS[key]
  if (!author) return { name: key }
  return {
    name: author.name,
    avatar: `https://github.com/${author.login}.png?size=56`,
    url: author.x ? `https://x.com/${author.x}` : `https://github.com/${author.login}`,
  }
}
