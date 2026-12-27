import { css } from 'styled-system/css'
import { hstack } from 'styled-system/patterns'
import { getAuthor } from '~/lib/authors'

interface Props {
  author?: string
  linked?: boolean
}

export const BlogAuthor = ({ author, linked }: Props) => {
  const { name, avatar, url } = getAuthor(author)

  const content = (
    <>
      {avatar && (
        <img src={avatar} alt="" width={28} height={28} className={css({ rounded: 'full', bg: 'bg.muted' })} />
      )}
      <span className={css({ overflow: 'hidden', textOverflow: 'ellipsis' })}>{name}</span>
    </>
  )

  if (!linked || !url) return <span className={hstack({ gap: '2', minW: '0' })}>{content}</span>

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={hstack({ gap: '2', _hover: { color: 'fg.default', textDecoration: 'underline' } })}
    >
      {content}
    </a>
  )
}
