import { describe, it, expect, beforeEach } from "vitest";
import { COLS, emptyBoard } from "../types/game";
import { useGameStore } from "./game.store";

const six = (col: number) => Array<number>(6).fill(col);

// 42 moves without four in a row: a draw.
const DRAW = [
  [...six(0), ...six(1), ...six(2), 6],
  [...six(3), ...six(4), ...six(5), 6, 6, 6, 6, 6],
].flat();
// 42 moves, and the last one wins for player 2.
const LAST_CELL_WIN = [
  [...six(0), ...six(1), ...six(2), 6, 3, 3, 3, 3, 3],
  [...six(4), ...six(5), 6, 6, 6, 6, 6, 3],
].flat();
const PLAYER_1_WIN = [0, 1, 0, 1, 0, 1, 0];
const PLAYER_2_WIN = [6, 0, 1, 0, 1, 0, 1, 0];

const state = () => useGameStore.getState();
// The state's data as text, so a change made in place shows up too.
const snapshot = () => JSON.stringify(state());

function play(cols: number[]) {
  for (const col of cols) state().applyMove(col);
}

beforeEach(() => {
  useGameStore.setState(useGameStore.getInitialState(), true);
  state().goToSetup();
  state().startGame("local");
});

describe("applyMove", () => {
  it("places the first disc, passes the turn and keeps playing", () => {
    play([3]);
    const board = emptyBoard();
    board[5][3] = 1;
    expect(state()).toMatchObject({
      board,
      phase: "PLAYING",
      currentPlayer: 2,
      winner: null,
      scores: { player1: 0, player2: 0 },
    });
  });

  it.each([
    { winner: 1, moves: PLAYER_1_WIN, scores: { player1: 1, player2: 0 } },
    { winner: 2, moves: PLAYER_2_WIN, scores: { player1: 0, player2: 1 } },
  ])(
    "ends the game and scores one point when player $winner completes four",
    ({ winner, moves, scores }) => {
      play(moves.slice(0, -1));
      expect(state()).toMatchObject({ phase: "PLAYING", winner: null });
      play(moves.slice(-1));
      expect(state()).toMatchObject({ phase: "GAME_OVER", winner, scores });
    },
  );

  it("counts four on the last free cell as a win, not a draw", () => {
    play(LAST_CELL_WIN.slice(0, -1));
    expect(state().phase).toBe("PLAYING");
    play(LAST_CELL_WIN.slice(-1));
    expect(state().board.flat()).not.toContain(0);
    expect(state()).toMatchObject({
      phase: "GAME_OVER",
      winner: 2,
      scores: { player1: 0, player2: 1 },
    });
  });

  it("ends in a draw on the 42nd move and keeps the score", () => {
    play(PLAYER_1_WIN);
    state().rematch();
    play(DRAW.slice(0, -1));
    expect(state().phase).toBe("PLAYING");
    play(DRAW.slice(-1));
    expect(state()).toMatchObject({
      phase: "DRAW",
      winner: null,
      scores: { player1: 1, player2: 0 },
    });
  });

  it.each([
    { result: "win", moves: PLAYER_1_WIN },
    { result: "draw", moves: DRAW },
  ])("ignores a move after a $result", ({ moves }) => {
    play(moves);
    const before = snapshot();
    play([6]);
    expect(snapshot()).toBe(before);
  });

  it.each([0, -1, COLS, 1.5, NaN])(
    "ignores a move into column %s when it is full or invalid",
    (col) => {
      play(six(0));
      const before = snapshot();
      play([col]);
      expect(snapshot()).toBe(before);
    },
  );
});

describe("rematch", () => {
  it("clears the board and keeps the mode and the score", () => {
    play(PLAYER_2_WIN);
    state().rematch();
    expect(state()).toMatchObject({
      board: emptyBoard(),
      phase: "PLAYING",
      winner: null,
      mode: "local",
      scores: { player1: 0, player2: 1 },
    });
  });
});

describe("newGame", () => {
  it("returns to the menu with the score at zero", () => {
    play(PLAYER_1_WIN);
    state().newGame();
    expect(state()).toMatchObject({
      phase: "MENU",
      scores: { player1: 0, player2: 0 },
    });
  });
});
