<script setup lang="ts">
import { computed, onBeforeMount, ref, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";

import { type Board, cardCountOf } from "@/entities/entity-board";
import { boardUseCases } from "@/infrastructure/infrastructure";
import BoardTile from "@/infrastructure/presentation/components/board-tile/BoardTile.vue";
import NewBoardDialog from "@/infrastructure/presentation/components/NewBoardDialog.vue";

const { t, n } = useI18n();

/**
 * The user's boards, in the order they are listed.
 */
const boards = ref<Board[]>([]);

/**
 * The New board dialog, opened by the "New board" tile.
 */
const newBoardDialog = useTemplateRef("newBoardDialog");

/**
 * How many cards the listed boards have together.
 */
const totalCardCount = computed(() => {
  return boards.value.reduce((total, board) => {
    return total + cardCountOf(board.columnCardCounts);
  }, 0);
});

/**
 * How many overdue cards the listed boards have together.
 */
const totalOverdueCardCount = computed(() => {
  return boards.value.reduce((total, board) => {
    return total + board.overdueCardCount;
  }, 0);
});

/**
 * How many boards are listed, as text ("2 boards").
 */
const boardCountText = computed(() => {
  const count = boards.value.length;

  return t("boards.boardCount", { value: n(count) }, count);
});

/**
 * How many cards the listed boards have together, as text ("20 cards").
 */
const cardCountText = computed(() => {
  const count = totalCardCount.value;

  return t("boards.cardCount", { value: n(count) }, count);
});

/**
 * How many overdue cards the listed boards have together, as text ("1 overdue").
 */
const overdueText = computed(() => {
  const count = totalOverdueCardCount.value;

  return t("boards.overdueCount", { value: n(count) }, count);
});

/**
 * Reads the saved boards into the list. Runs before the screen mounts and after a board is created.
 */
const loadBoards = () => {
  boards.value = boardUseCases.findAllBoards();
};

/**
 * Opens the New board dialog.
 */
const openNewBoardDialog = () => {
  newBoardDialog.value?.openDialog();
};

onBeforeMount(() => {
  loadBoards();
});
</script>

<template>
  <main class="boards-view">
    <h1 class="title">{{ t("boards.title") }}</h1>
    <I18nT keypath="boards.summary" tag="p" class="summary" scope="global">
      <template #boards>{{ boardCountText }}</template>
      <template #cards>{{ cardCountText }}</template>
      <template #overdue>
        <span :class="{ overdue: totalOverdueCardCount > 0 }">{{
          overdueText
        }}</span>
      </template>
    </I18nT>

    <ul class="board-list">
      <li v-for="board in boards" :key="board.id">
        <BoardTile :board="board" />
      </li>
      <li>
        <button class="new-board" type="button" @click="openNewBoardDialog">
          <span aria-hidden="true">+</span>
          {{ t("boards.newBoard") }}
        </button>
      </li>
    </ul>

    <NewBoardDialog ref="newBoardDialog" @created="loadBoards" />
  </main>
</template>

<style scoped>
.boards-view {
  padding: 40px 43px;
}

.title {
  margin: 0;
  font-size: 40px;
  font-weight: 800;
  line-height: 1.2;
}

.summary {
  margin: 6px 0 0;
  color: var(--color-text-muted);
  font-size: 15px;
}

.overdue {
  color: var(--color-danger);
  font-weight: 600;
}

.board-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 18px;
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
}

.new-board {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 100%;
  min-height: 238px;
  border: 2px dashed var(--color-border);
  border-radius: 12px;
  background: none;
  color: var(--color-text-muted);
  font-size: 16px;
  font-weight: 600;
  transition:
    border-color 0.2s,
    color 0.2s;
}

.new-board:hover {
  border-color: var(--color-text-muted);
  color: var(--color-text);
}

.new-board:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

@media (max-width: 720px) {
  .boards-view {
    padding: 32px 16px;
  }
}

@media (max-width: 600px) {
  .title {
    font-size: 32px;
  }

  .board-list {
    grid-template-columns: 1fr;
  }

  .new-board {
    min-height: 160px;
  }
}
</style>
