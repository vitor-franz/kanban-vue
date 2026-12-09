import {
  type Board,
  BOARD_NAME_MAX_LENGTH,
  BoardColor,
  BoardTemplate,
  type CreateBoardInput,
} from "@/entities/entity-board";

import type { BoardRepository, BoardUseCases } from "./spec";

/**
 * Creates the board use cases on top of a repository.
 *
 * @param boardRepository - Where boards are read from and saved to.
 * @returns The board use cases.
 */
export const newBoardUseCases = (boardRepository: BoardRepository) => {
  return new _BoardUseCases(boardRepository);
};

class _BoardUseCases implements BoardUseCases {
  constructor(boardRepository: BoardRepository) {
    this.boardRepository = boardRepository;
  }

  private readonly boardRepository: BoardRepository;

  findAllBoards(): Board[] {
    return this.boardRepository.findAllBoards();
  }

  createBoard(input: CreateBoardInput): void {
    const name = input.name.trim();
    if (!name) {
      throw new Error("A board name is required.");
    }

    if (name.length > BOARD_NAME_MAX_LENGTH) {
      throw new Error(
        `A board name can have at most ${BOARD_NAME_MAX_LENGTH} characters.`,
      );
    }

    const colors = Object.values(BoardColor);
    if (!colors.includes(input.color)) {
      throw new Error("A board color must be selected.");
    }

    const templates = Object.values(BoardTemplate);
    if (!templates.includes(input.template)) {
      throw new Error("A column template must be selected.");
    }

    this.boardRepository.createBoard({ ...input, name });
  }
}
