import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { axe } from 'vitest-axe'
import BasicExample from '../examples/basic.vue'
import { DownloadTrigger } from '../index.ts'
import ComponentUnderTest from './download-trigger.test.vue'

let controller = new AbortController()

function captureDownloads() {
  const downloads: { name: string; blob: Blob }[] = []
  const blobs = new Map<string, Blob>()

  vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
    const url = `blob:${blobs.size}`
    blobs.set(url, blob as Blob)
    return url
  })
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})

  document.addEventListener(
    'click',
    (event) => {
      if (!(event.target instanceof HTMLAnchorElement) || !event.target.download) return
      event.preventDefault()
      downloads.push({ name: event.target.download, blob: blobs.get(event.target.getAttribute('href')!)! })
    },
    { capture: true, signal: controller.signal },
  )

  return downloads
}

afterEach(() => {
  controller.abort()
  controller = new AbortController()
  vi.restoreAllMocks()
})

describe('DownloadTrigger', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(BasicExample)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should download the data with its file name and type on click', async () => {
    const downloads = captureDownloads()
    render(BasicExample)

    await user.click(screen.getByRole('button', { name: 'Download txt' }))

    await waitFor(() => expect(downloads).toHaveLength(1))
    expect(downloads[0].name).toBe('hello.txt')
    expect(downloads[0].blob.type).toBe('text/plain')
    expect(await downloads[0].blob.text()).toBe('Hello, World! This is a sample text file.')
  })

  it('should await data from an async function before downloading', async () => {
    const downloads = captureDownloads()
    render(ComponentUnderTest, { props: { data: async () => 'a,b\n1,2' } })

    await user.click(screen.getByRole('button', { name: 'Export' }))

    await waitFor(() => expect(downloads).toHaveLength(1))
    expect(downloads[0].name).toBe('report.csv')
    expect(downloads[0].blob.type).toBe('text/csv')
    expect(await downloads[0].blob.text()).toBe('a,b\n1,2')
  })

  it('should not download when the click handler prevents default', async () => {
    const downloads = captureDownloads()
    const onClick = vi.fn((event: MouseEvent) => event.preventDefault())
    render(ComponentUnderTest, { attrs: { onClick } })

    await user.click(screen.getByRole('button', { name: 'Export' }))

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(downloads).toEqual([])
    expect(screen.getByRole('button', { name: 'Export' })).toHaveAttribute('type', 'button')
  })

  it('should keep attributes in sync after mount and let a type attribute win', async () => {
    const { rerender } = render(DownloadTrigger, {
      props: { fileName: 'a.txt', mimeType: 'text/plain', data: 'a' },
      attrs: { class: 'first', type: 'submit' },
      slots: { default: 'Download' },
    })
    const button = screen.getByRole('button', { name: 'Download' })
    expect(button).toHaveClass('first')
    expect(button).toHaveAttribute('type', 'submit')

    await rerender({ class: 'second' })

    expect(button).toHaveClass('second')
    expect(button).not.toHaveClass('first')
  })
})
