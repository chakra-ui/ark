---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
---

- **Carousel**: Replace `onAutoplayStatusChange` with `onPlayingChange({ playing, reason })`, and the
  `AutoplayStatusDetails` type with `PlayingChangeDetails`. Autoplay page turns come through `onPageChange` with
  `reason: "autoplay"`.

  ```diff
  - <Carousel.Root onAutoplayStatusChange={(details) => setPlaying(details.isPlaying)}>
  + <Carousel.Root onPlayingChange={(details) => setPlaying(details.playing)}>
  ```

- **Carousel**: Add `playing` and `defaultPlaying` to control autoplay (`v-model:playing` in Vue, `bind:playing` in
  Svelte). Changing `autoPlay` after mount no longer starts or stops autoplay; use `playing`.
- **Carousel**: Rename `Carousel.ItemGroup` to `Carousel.Viewport` (`data-carousel-viewport`, `ark-carousel-viewport` in
  `@ark-ui/web`). The `carousel-viewport` codemod renames it.
- **Carousel**: Remove `itemSpacing`. Set `padding` and `scroll-padding` on `Carousel.Viewport` in CSS instead.
- **Carousel**: Autoplay pauses while a mouse or pen is over the carousel and while the tab is hidden. Turn off the
  hover pause with `autoPlay={{ pauseOnHover: false }}`. `autoPlay.delay` is optional.
- **Carousel**: Add `reason` to the `onPageChange` details: `trigger-click`, `indicator-click`, `keyboard`, `drag`,
  `scroll`, `autoplay` or `script`.
