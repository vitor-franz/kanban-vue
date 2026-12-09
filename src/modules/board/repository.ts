import {
  type Board,
  type CreateBoardInput,
  TEMPLATE_COLUMN_COUNTS,
} from "@/entities/entity-board";

import type { BoardRepository } from "./spec";

/**
 * localStorage key holding the user's boards.
 */
const STORAGE_KEY = "kanban.boards";

/**
 * Creates the board repository, which keeps boards in the browser's localStorage.
 * @returns The board repository.
 */
export const newBoardRepository = () => {
  return new _BoardRepository();
};

class _BoardRepository implements BoardRepository {
  findAllBoards(): Board[] {
    return this.readBoardsFromStorage();
  }

  createBoard(input: CreateBoardInput): void {
    this.writeBoardsToStorage([
      ...this.readBoardsFromStorage(),
      this.buildBoard(input),
    ]);
  }

  private buildBoard(input: CreateBoardInput): Board {
    return {
      id: crypto.randomUUID(),
      name: input.name,
      color: input.color,
      completedPercentage: 0,
      overdueCardCount: 0,
      columnCardCounts: new Array<number>(
        TEMPLATE_COLUMN_COUNTS[input.template],
      ).fill(0),
    };
  }

  private readBoardsFromStorage(): Board[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    } catch {
      return [];
    }
  }

  private writeBoardsToStorage(boards: Board[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
    } catch {}
  }
}
