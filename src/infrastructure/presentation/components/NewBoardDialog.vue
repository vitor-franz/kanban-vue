<script setup lang="ts">
import { computed, ref, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";

import {
  BOARD_NAME_MAX_LENGTH,
  BoardColor,
  BoardTemplate,
} from "@/entities/entity-board";
import { boardUseCases } from "@/infrastructure/infrastructure";

/**
 * Events the New board dialog emits.
 */
interface NewBoardDialogEmits {
  /**
   * A board was created and saved.
   */
  created: [];
}

/**
 * Sends the dialog's events to the parent.
 */
const emit = defineEmits<NewBoardDialogEmits>();

const { t } = useI18n();

/**
 * Templates the form offers, in order.
 */
const templates = Object.values(BoardTemplate);

/**
 * Colors the form offers, in order.
 */
const colors = Object.values(BoardColor);

/**
 * The native dialog element, opened as a modal.
 */
const dialog = useTemplateRef("dialog");

/**
 * The name the user is typing.
 */
const name = ref("");

/**
 * The column template the user picked.
 */
const template = ref<BoardTemplate>(BoardTemplate.Basic);

/**
 * The color the user picked.
 */
const color = ref<BoardColor>(BoardColor.Blue);

/**
 * The name without spaces at the ends; the board can only be created when it isn't empty.
 */
const trimmedName = computed(() => {
  return name.value.trim();
});

/**
 * Opens the dialog with an empty form, focusing the name field.
 */
const openDialog = () => {
  name.value = "";
  template.value = BoardTemplate.Basic;
  color.value = BoardColor.Blue;
  dialog.value?.showModal();
};

/**
 * Closes the dialog without creating anything.
 */
const closeDialog = () => {
  dialog.value?.close();
};

/**
 * Closes the dialog when the click lands on the backdrop, outside the dialog's content.
 * @param event - The click on the dialog element.
 */
const closeFromBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) {
    closeDialog();
  }
};

/**
 * Creates the board from the form and closes the dialog. Does nothing while the name is empty.
 */
const submit = () => {
  if (!trimmedName.value) {
    return;
  }

  boardUseCases.createBoard({
    name: name.value,
    color: color.value,
    template: template.value,
  });
  emit("created");
  closeDialog();
};

defineExpose({ openDialog });
</script>

<template>
  <dialog
    ref="dialog"
    class="new-board-dialog"
    aria-labelledby="new-board-title"
    @click="closeFromBackdrop"
  >
    <form class="form" @submit.prevent="submit">
      <h2 id="new-board-title" class="title">{{ t("newBoard.title") }}</h2>

      <label class="field">
        <span class="label">{{ t("newBoard.name") }}</span>
        <input
          v-model="name"
          class="input"
          type="text"
          required
          autofocus
          :maxlength="BOARD_NAME_MAX_LENGTH"
          :placeholder="t('newBoard.namePlaceholder')"
        />
      </label>

      <label class="field">
        <span class="label">{{ t("newBoard.template") }}</span>
        <select v-model="template" class="input select">
          <option v-for="option in templates" :key="option" :value="option">
            {{ t(`newBoard.templates.${option}`) }}
          </option>
        </select>
      </label>

      <fieldset class="field colors">
        <legend class="label">{{ t("newBoard.color") }}</legend>
        <div class="swatches">
          <label
            v-for="option in colors"
            :key="option"
            class="swatch"
            :style="{ background: `var(--color-board-${option})` }"
          >
            <input
              v-model="color"
              class="swatch-input"
              type="radio"
              name="board-color"
              :value="option"
              :aria-label="t(`newBoard.colors.${option}`)"
            />
            <svg class="swatch-check" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </label>
        </div>
      </fieldset>

      <div class="actions">
        <button class="button" type="button" @click="closeDialog">
          {{ t("newBoard.cancel") }}
        </button>
        <button class="button primary" type="submit" :disabled="!trimmedName">
          {{ t("newBoard.create") }}
        </button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
.new-board-dialog {
  width: min(100% - 32px, 460px);
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: 0 20px 50px var(--color-shadow-hover);
}

.new-board-dialog::backdrop {
  background: var(--color-overlay);
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 22px;
}

.title {
  margin: 0;
  font-size: 19px;
  font-weight: 700;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.label {
  padding: 0;
  color: var(--color-text-muted);
  font-size: 13px;
}

.input {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
  font-size: 15px;
}

.select {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@supports (appearance: base-select) {
  .select,
  .select::picker(select) {
    appearance: base-select;
  }

  .select {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .select::picker-icon {
    color: var(--color-text-muted);
  }

  .select::picker(select) {
    width: anchor-size(width);
    position-try-fallbacks: none;
    margin-top: 4px;
    padding: 4px;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: var(--color-surface);
    color: var(--color-text);
    box-shadow: 0 10px 24px var(--color-shadow-hover);
  }

  .select option {
    padding: 8px 10px;
    border-radius: 6px;
    font-size: 15px;
    white-space: normal;
    cursor: pointer;
  }

  .select option::checkmark {
    display: none;
  }

  .select option:hover,
  .select option:focus-visible {
    outline: none;
    background: var(--color-option-hover);
  }

  .select option:checked {
    background: var(--color-option-selected);
    font-weight: 600;
  }
}

.input:focus-visible {
  border-color: var(--color-focus);
  outline: 2px solid var(--color-focus);
  outline-offset: -1px;
}

.swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
  padding: 4px;
}

.swatch {
  position: relative;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  cursor: pointer;
}

.swatch-input {
  position: absolute;
  inset: 0;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.swatch-check {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--color-on-board);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  pointer-events: none;
}

.swatch:has(.swatch-input:checked) .swatch-check {
  opacity: 1;
}

.swatch:has(.swatch-input:focus-visible) {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.swatch-check {
  transition: opacity 0.15s;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}

.button {
  height: 40px;
  padding: 0 16px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
  font-size: 15px;
  font-weight: 600;
}

.button:hover {
  border-color: var(--color-border-hover);
}

.button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.button.primary {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
