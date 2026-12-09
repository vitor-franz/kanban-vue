<script setup lang="ts">
import { computed } from "vue";

/**
 * Props of a board tile's column preview.
 */
interface BoardTilePreviewProps {
  /**
   * How many cards each column has, in column order.
   */
  columnCardCounts: number[];
}

const { columnCardCounts } = defineProps<BoardTilePreviewProps>();

/**
 * Smallest height of a column block, as a percentage of the preview, so empty columns still show.
 */
const MIN_HEIGHT = 16;

/**
 * Height of each column block, as a percentage of the preview: the fullest column fills it and the
 * others scale down from there. Only an approximation of the board's shape.
 */
const blockHeights = computed(() => {
  const fullest = Math.max(0, ...columnCardCounts);

  return columnCardCounts.map((count) => {
    if (fullest === 0) {
      return MIN_HEIGHT;
    }

    return MIN_HEIGHT + ((100 - MIN_HEIGHT) * count) / fullest;
  });
});
</script>

<template>
  <div class="board-tile-preview" aria-hidden="true">
    <span
      v-for="(height, index) in blockHeights"
      :key="index"
      class="column-block"
      :style="{ height: `${height}%` }"
    ></span>
  </div>
</template>

<style scoped>
.board-tile-preview {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  height: 110px;
  padding: 14px;
}

.column-block {
  flex: 1;
  min-width: 0;
  border-radius: 4px;
  background: var(--color-board-preview);
}
</style>
