import { newBoardRepository } from "@/modules/board/repository";
import type { BoardUseCases } from "@/modules/board/spec";
import { newBoardUseCases } from "@/modules/board/use-cases";

/**
 * The board use cases, saving to the browser's localStorage. Set by `initializeUseCases`.
 */
export let boardUseCases: BoardUseCases;

/**
 * Creates every module's use cases, each with its repository. Called once in `main.ts`, before the
 * app mounts.
 */
export const initializeUseCases = () => {
  const boardRepository = newBoardRepository();
  boardUseCases = newBoardUseCases(boardRepository);
};
