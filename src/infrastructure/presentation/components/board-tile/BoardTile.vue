<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";

import { type Board, cardCountOf } from "@/entities/entity-board";

import BoardTilePreview from "./BoardTilePreview.vue";

/**
 * Props of a board's tile in the board list.
 */
interface BoardTileProps {
  /**
   * The board the tile shows.
   */
  board: Board;
}

const { board } = defineProps<BoardTileProps>();

const { t, n } = useI18n();

/**
 * Color of the tile's top strip, from the board's color.
 */
const stripStyle = computed(() => {
  return { background: `var(--color-board-${board.color})` };
});

/**
 * How many cards the board has.
 */
const cardCount = computed(() => {
  return cardCountOf(board.columnCardCounts);
});

/**
 * How many cards the board has, as text ("16 cards").
 */
const cardCountText = computed(() => {
  return t("boards.cardCount", { value: n(cardCount.value) }, cardCount.value);
});

/**
 * How much of the board is completed, as text ("50% completed").
 */
const completedText = computed(() => {
  return t("boards.completed", {
    value: n(board.completedPercentage / 100, { style: "percent" }),
  });
});

/**
 * How many of the board's cards are overdue, as text ("1 overdue").
 */
const overdueText = computed(() => {
  const count = board.overdueCardCount;

  return t("boards.overdueCount", { value: n(count) }, count);
});
</script>

<template>
  <article class="board-tile">
    <div class="strip" :style="stripStyle">
      <BoardTilePreview :column-card-counts="board.columnCardCounts" />
    </div>

    <div class="body">
      <h2 class="name">{{ board.name }}</h2>
      <div
        class="progress"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="board.completedPercentage"
        :aria-label="t('boards.progress', { name: board.name })"
      >
        <span
          class="progress-fill"
          :style="{ width: `${board.completedPercentage}%` }"
        ></span>
      </div>
      <p class="stats">
        <span>{{ cardCountText }}</span>
        <span>{{ completedText }}</span>
      </p>
      <p v-if="board.overdueCardCount > 0" class="overdue">
        {{ overdueText }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.board-tile {
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  box-shadow: 0 1px 2px var(--color-shadow);
  cursor: pointer;
  transition: border-color 0.2s;
}

.board-tile:hover {
  border-color: var(--color-text-muted);
}

.body {
  padding: 14px 16px 16px;
}

.name {
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.progress {
  height: 5px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--color-progress-track);
}

.progress-fill {
  display: block;
  height: 100%;
  background: var(--color-progress);
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin: 18px 0 0;
  color: var(--color-text-muted);
  font-size: 13px;
}

.overdue {
  margin: 12px 0 0;
  color: var(--color-danger);
  font-size: 13px;
  font-weight: 600;
}
</style>
