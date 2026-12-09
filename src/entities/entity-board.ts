/**
 * Longest name a board can have, in characters.
 */
export const BOARD_NAME_MAX_LENGTH = 100;

/**
 * Colors a board can have, chosen by the user when creating the board, in the order the color
 * picker lists them. Saved by name, so the theme decides how each one looks.
 */
export const BoardColor = {
  Blue: "blue",
  Teal: "teal",
  Purple: "purple",
  Red: "red",
  Orange: "orange",
  Cyan: "cyan",
} as const;

/**
 * A color a board can have.
 */
export type BoardColor = (typeof BoardColor)[keyof typeof BoardColor];

/**
 * Column templates a new board can start from, in the order the form lists them.
 */
export const BoardTemplate = {
  Basic: "basic",
  Sprint: "sprint",
  Study: "study",
} as const;

/**
 * A column template a new board can start from.
 */
export type BoardTemplate = (typeof BoardTemplate)[keyof typeof BoardTemplate];

/**
 * How many columns a board starts with, for each template: Basic (To do, In progress, Done), Sprint
 * (Backlog, To do, In progress, Review, Done) and Study (To study, Studying, Reviewing, Learned).
 */
export const TEMPLATE_COLUMN_COUNTS: Record<BoardTemplate, number> = {
  [BoardTemplate.Basic]: 3,
  [BoardTemplate.Sprint]: 5,
  [BoardTemplate.Study]: 4,
};

/**
 * A board, as the board list shows it: its name and color, and a summary of its cards.
 */
export interface Board {
  /**
   * Unique id of the board.
   */
  id: string;

  /**
   * Name of the board.
   */
  name: string;

  /**
   * Color of the board's tile.
   */
  color: BoardColor;

  /**
   * Share of the board's cards that are completed, from 0 to 100.
   */
  completedPercentage: number;

  /**
   * How many of the board's cards are overdue: past their due date and not completed.
   */
  overdueCardCount: number;

  /**
   * How many cards each column has, in column order (left to right). Draws the tile's column preview,
   * and its sum is the board's card count.
   */
  columnCardCounts: number[];
}

/**
 * Counts a board's cards by adding up the cards of each of its columns.
 *
 * @param columnCardCounts - How many cards each column has (`Board.columnCardCounts`).
 * @returns How many cards the board has.
 */
export const cardCountOf = (columnCardCounts: number[]) => {
  return columnCardCounts.reduce((total, count) => {
    return total + count;
  }, 0);
};

/**
 * What the user chose in the New board form.
 */
export interface CreateBoardInput {
  /**
   * Name the user typed, as typed: the use case trims it.
   */
  name: string;

  /**
   * Color the user picked.
   */
  color: BoardColor;

  /**
   * Column template the user picked.
   */
  template: BoardTemplate;
}
