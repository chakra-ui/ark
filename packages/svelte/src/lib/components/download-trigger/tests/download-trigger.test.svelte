<script lang="ts">
  import { DownloadTrigger, type DownloadTriggerProps } from '@ark-ui/svelte/download-trigger'

  const props: Partial<DownloadTriggerProps> = $props()
</script>

<DownloadTrigger fileName="report.csv" mimeType="text/csv" data="a,b" {...props}>Export</DownloadTrigger>
