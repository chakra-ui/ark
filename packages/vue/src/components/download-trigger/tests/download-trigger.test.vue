<script setup lang="ts">
import { DownloadTrigger, type DownloadableData } from '@ark-ui/vue/download-trigger'

withDefaults(defineProps<{ data?: DownloadableData | (() => Promise<DownloadableData>) }>(), { data: 'a,b' })
</script>

<template>
  <DownloadTrigger file-name="report.csv" mime-type="text/csv" :data="data">Export</DownloadTrigger>
</template>
