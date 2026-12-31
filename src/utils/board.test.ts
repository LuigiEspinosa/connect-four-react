import { describe, it, expect } from "vitest";
import { Board, Player, COLS, ROWS, emptyBoard } from "../types/game";
import { checkWinner, dropToken, getValidColumns, isBoardFull } from "./board";

type Line = [row: number, col: number][];

const PLAYERS: Player[] = [1, 2];

const DIRECTIONS = [
  { name: "horizontal", rowStep: 0, colStep: 1, count: 24 },
  { name: "vertical", rowStep: 1, colStep: 0, count: 21 },
  { name: "falling diagonal", rowStep: 1, colStep: 1, count: 12 },
  { name: "rising diagonal", rowStep: -1, colStep: 1, count: 12 },
];

// Every line of four cells that fits on the board in one direction.
function linesOf(rowStep: number, colStep: number): Line[] {
  const lines: Line[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const endRow = r + 3 * rowStep;
      const endCol = c + 3 * colStep;
      if (endRow < 0 || endRow >= ROWS || endCol >= COLS) continue;
      lines.push(
        [0, 1, 2, 3].map((i) => [r + i * rowStep, c + i * colStep]) as Line,
      );
    }
  }
  return lines;
}

function boardWith(discs: Line, player: Player): Board {
  const board = emptyBoard();
  for (const [r, c] of discs) board[r][c] = player;
  return board;
}

// Two alternating rows fill the board without four in a row.
function fullBoard(): Board {
  return emptyBoard().map((_, r) =>
    r % 2 === 0 ? [2, 2, 2, 1, 1, 1, 2] : [1, 1, 1, 2, 2, 2, 1],
  );
}

describe("checkWinner", () => {
  it.each(DIRECTIONS)(
    "finds every $name line for both players",
    ({ rowStep, colStep, count }) => {
      const lines = linesOf(rowStep, colStep);
      expect(lines).toHaveLength(count);
      for (const line of lines) {
        for (const player of PLAYERS) {
          expect(checkWinner(boardWith(line, player)), `${line}`).toBe(player);
        }
      }
    },
  );

  it.each(DIRECTIONS)(
    "finds no winner when a $name line misses one disc",
    ({ rowStep, colStep }) => {
      for (const line of linesOf(rowStep, colStep)) {
        for (const missing of line) {
          const three = line.filter((cell) => cell !== missing);
          for (const player of PLAYERS) {
            const board = boardWith(three, player);
            expect(checkWinner(board), `${three}`).toBe(0);
            // The other player's disc in that cell blocks the line.
            board[missing[0]][missing[1]] = player === 1 ? 2 : 1;
            expect(checkWinner(board), `${three}`).toBe(0);
          }
        }
      }
    },
  );

  it("finds no winner on an empty board or after one disc", () => {
    expect(checkWinner(emptyBoard())).toBe(0);
    expect(checkWinner(boardWith([[5, 3]], 1))).toBe(0);
  });

  it("finds no winner on a full board without four in a row", () => {
    expect(checkWinner(fullBoard())).toBe(0);
    expect(isBoardFull(fullBoard())).toBe(true);
  });

  it("finds the winner when the last free cell completes four", () => {
    const board = fullBoard();
    board[0][3] = 0;
    expect(checkWinner(board)).toBe(0);
    expect(isBoardFull(board)).toBe(false);

    const next = dropToken(board, 3, 2)!;
    expect(checkWinner(next)).toBe(2);
    expect(isBoardFull(next)).toBe(true);
  });
});

describe("dropToken", () => {
  it("puts the disc on the lowest free cell of a new board", () => {
    const board = emptyBoard();
    const first = dropToken(board, 3, 1)!;
    const second = dropToken(first, 3, 2);

    const expected = emptyBoard();
    expect(board).toEqual(expected);
    expected[5][3] = 1;
    expect(first).toEqual(expected);
    expected[4][3] = 2;
    expect(second).toEqual(expected);
  });

  it("returns null for a full column", () => {
    expect(dropToken(fullBoard(), 3, 1)).toBeNull();
  });

  it.each([-1, COLS, 1.5, NaN])("returns null for column %s", (col) => {
    expect(dropToken(emptyBoard(), col, 1)).toBeNull();
  });
});

describe("getValidColumns", () => {
  it("lists only the columns that have a free cell", () => {
    const board = emptyBoard();
    board[0][0] = 1; // cols 0 and 4 are full (top row occupied)
    board[0][4] = 2;
    board[5][5] = 1; // col 5 still has room
    expect(getValidColumns(board)).toEqual([1, 2, 3, 5, 6]);
  });
});
