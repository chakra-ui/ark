import { cacheLife } from 'next/cache'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { css } from 'styled-system/css'
import { Box, Container, Stack } from 'styled-system/jsx'
import { renderChangelog } from '~/components/changelog'
import { CopyPageWidget } from '~/components/copy-page-widget'
import { DocsFooter } from '~/components/navigation/docs/docs-footer'
import { TableOfContent } from '~/components/table-of-content'
import { Heading } from '~/components/ui/heading'
import { Text } from '~/components/ui/text'
import { getChangelogContent, isChangelogSlug } from '~/lib/changelog'
import { docsHref, extractFramework, frameworks, isDocAvailable } from '~/lib/frameworks'
import { getPublicUrl } from '~/lib/get-public-url'
import { ogImageUrl } from '~/lib/og-template'
import { getAllPageSlugs, getPageBySlug, getPageNavigation } from '~/lib/pages'
import { getServerContext } from '~/lib/server-context'
import { docsPageToc, findDocsPageBySlug } from '~/lib/source'
import { MDXContent } from '~/mdx-content'

interface Props {
  params: Promise<{ slug: string[] }>
}

const articleClass = css({
  position: 'relative',
  fontSize: '0.9375rem',
  lineHeight: '1.7',
  color: 'var(--colors-prose-body)',
  maxW: '45rem',
  mx: 'auto',
  width: '100%',
})

export default async function Page(props: Props) {
  'use cache'
  cacheLife('hours')
  const params = await props.params
  const { framework, slug } = extractFramework(params.slug)
  const slugStr = slug.join('/')
  if (!isDocAvailable(framework, slugStr)) return notFound()
  const { prev, next } = getPageNavigation(slug, framework)

  const serverContext = getServerContext()
  serverContext.component = slug[1]
  serverContext.framework = framework

  const meta = getPageBySlug(slug)
  const page = findDocsPageBySlug(slugStr)

  if (!meta || (!page && !isChangelogSlug(slugStr))) return notFound()

  const changelog = isChangelogSlug(slugStr) ? await renderChangelog(getChangelogContent(framework)) : null
  const toc = changelog ? changelog.toc : page ? await docsPageToc(page, framework) : []

  return (
    <Container display="flex" py="12" gap="8" justifyContent="center">
      <Stack gap="16" px={{ base: '0', xl: '8' }} width="full">
        <article className={articleClass}>
          <Heading as="h1" fontWeight="semibold" size="3xl" letterSpacing="-0.02em">
            {meta.title === 'Introduction' ? 'Welcome to Ark UI' : meta.title}
          </Heading>
          <Text className="lead" color="fg.muted" mt="3" mb="8" fontSize="inherit" lineHeight="inherit">
            {meta.description}
          </Text>
          <Box position={{ md: 'absolute' }} top="2" right="2">
            <CopyPageWidget slug={meta.slug} framework={framework} />
          </Box>
          {changelog ? changelog.body : page && <MDXContent body={page.data.body} />}
        </article>

        <DocsFooter nextPage={next} prevPage={prev} framework={framework} />
      </Stack>
      <Box
        className="scroller"
        flexShrink="0"
        width="14rem"
        hideBelow="xl"
        position="sticky"
        top="calc(var(--navbar-height) + var(--banner-height) + var(--tabbar-height) + 2.5rem)"
        alignSelf="flex-start"
        maxH="calc(100dvh - var(--navbar-height) - var(--banner-height) - var(--tabbar-height) - 4rem)"
        overflowY="auto"
        overscrollBehavior="contain"
      >
        <TableOfContent entries={toc} />
      </Box>
    </Container>
  )
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const params = await props.params
  const { framework, slug } = extractFramework(params.slug)
  const page = getPageBySlug(slug)

  if (page) {
    const image = ogImageUrl({
      title: page.title,
      description: page.description,
      category: slug[0]?.replace(/-/g, ' '),
    })
    return {
      title: page.title,
      description: page.description,
      alternates: { canonical: getPublicUrl(docsHref(framework, slug.join('/'))) },
      openGraph: { title: page.title, description: page.description, images: [image], type: 'article' },
      twitter: { card: 'summary_large_image', title: page.title, description: page.description, images: [image] },
    }
  }
  return {}
}

export const generateStaticParams = () =>
  getAllPageSlugs().flatMap(({ slug }) =>
    frameworks
      .filter((framework) => isDocAvailable(framework, slug.join('/')))
      .map((framework) => ({ slug: [framework, ...slug] })),
  )
