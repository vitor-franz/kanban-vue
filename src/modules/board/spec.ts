import type { Board, CreateBoardInput } from "@/entities/entity-board";

/**
 * Where boards are kept. Implementations decide the storage (browser, server, ...); callers only
 * see this interface.
 */
export interface BoardRepository {
  /**
   * Reads every saved board.
   * @returns The saved boards, in list order; an empty list when nothing is saved or can be read.
   */
  findAllBoards(): Board[];

  /**
   * Builds a new, empty board from the input and saves it at the end of the list.
   * @param input - What the user chose, already validated by the use case.
   */
  createBoard(input: CreateBoardInput): void;
}

/**
 * What the app can do with boards. Each use case applies the board rules and goes through a
 * `BoardRepository`.
 */
export interface BoardUseCases {
  /**
   * Lists the user's boards.
   * @returns Every board, in list order.
   */
  findAllBoards(): Board[];

  /**
   * Creates an empty board at the end of the list and saves it.
   *
   * @param input - What the user chose in the New board form.
   * @throws When the name is empty after trimming or longer than `BOARD_NAME_MAX_LENGTH`, or the
   * color or template is not one of the available ones.
   */
  createBoard(input: CreateBoardInput): void;
}
