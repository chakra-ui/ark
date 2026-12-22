<script lang="ts">
  import { createLocalStorage } from '../index.ts'
  import ThemeReader from './theme-reader.svelte'

  const storage = createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })
  const sameKey = createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })
</script>

<ThemeReader {storage} label="one" />
<ThemeReader storage={sameKey} label="two" />
