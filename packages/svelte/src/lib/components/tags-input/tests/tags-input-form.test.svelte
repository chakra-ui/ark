<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'
</script>

<form>
  <TagsInput.Root name="frameworks" defaultValue={['react', 'solid', 'vue']}>
    <TagsInput.Context>
      {#snippet render(tagsInput)}
        <TagsInput.Label>Frameworks</TagsInput.Label>
        <TagsInput.Control>
          {#each tagsInput().value as value, index (index)}
            <TagsInput.Item {index} {value}>
              <TagsInput.ItemPreview>
                <TagsInput.ItemText>{value}</TagsInput.ItemText>
                <TagsInput.ItemRemoveTrigger>Remove</TagsInput.ItemRemoveTrigger>
              </TagsInput.ItemPreview>
              <TagsInput.ItemInput />
            </TagsInput.Item>
          {/each}
          <TagsInput.Input placeholder="Add tag" />
        </TagsInput.Control>
      {/snippet}
    </TagsInput.Context>
    <TagsInput.HiddenInput />
  </TagsInput.Root>
</form>
