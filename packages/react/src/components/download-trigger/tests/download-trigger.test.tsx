import { DownloadTrigger } from '@ark-ui/react/download-trigger'
import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { Basic } from '../examples/basic.tsx'
import { Svg } from '../examples/svg.tsx'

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
      downloads.push({ name: event.target.download, blob: blobs.get(event.target.getAttribute('href') ?? '')! })
    },
    { capture: true, signal: controller.signal },
  )

  return downloads
}

describe('DownloadTrigger', () => {
  afterEach(() => {
    controller.abort()
    controller = new AbortController()
    vi.restoreAllMocks()
  })

  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<Basic />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should download the data with its file name and type on click', async () => {
    const downloads = captureDownloads()
    render(<Basic />)

    await user.click(screen.getByRole('button', { name: 'Download txt' }))

    await waitFor(() => expect(downloads).toHaveLength(1))
    expect(downloads[0].name).toBe('hello.txt')
    expect(downloads[0].blob.type).toBe('text/plain')
    expect(await downloads[0].blob.text()).toBe('Hello, World! This is a sample text file.')
  })

  it('should download with the mime type it is given', async () => {
    const downloads = captureDownloads()
    render(<Svg />)

    await user.click(screen.getByRole('button', { name: 'Download SVG' }))

    await waitFor(() => expect(downloads).toHaveLength(1))
    expect(downloads[0].name).toBe('circle.svg')
    expect(downloads[0].blob.type).toBe('image/svg+xml')
  })

  it('should await data from an async function before downloading', async () => {
    const downloads = captureDownloads()
    render(
      <DownloadTrigger fileName="report.csv" mimeType="text/csv" data={async () => 'a,b\n1,2'}>
        Export
      </DownloadTrigger>,
    )

    await user.click(screen.getByRole('button', { name: 'Export' }))

    await waitFor(() => expect(downloads).toHaveLength(1))
    expect(downloads[0].name).toBe('report.csv')
    expect(await downloads[0].blob.text()).toBe('a,b\n1,2')
  })

  it('should not download when the click handler prevents default', async () => {
    const downloads = captureDownloads()
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault())
    render(
      <DownloadTrigger fileName="hello.txt" mimeType="text/plain" data="Hello" onClick={onClick}>
        Download
      </DownloadTrigger>,
    )
    const button = screen.getByRole('button', { name: 'Download' })

    await user.click(button)

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(downloads).toEqual([])
    expect(button).toHaveAttribute('type', 'button')
  })
})
