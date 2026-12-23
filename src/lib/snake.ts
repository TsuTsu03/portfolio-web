export type Point = { x: number; y: number };
export interface Game { cols: number; rows: number; snake: Point[]; heading: Point; food: Point; over: boolean }

const same = (a: Point, b: Point) => a.x === b.x && a.y === b.y;

function placeFood(game: Game, random: () => number): Point {
  const free: Point[] = [];
  for (let y = 0; y < game.rows; y++) {
    for (let x = 0; x < game.cols; x++) {
      if (!game.snake.some((part) => same(part, { x, y }))) free.push({ x, y });
    }
  }
  return free[Math.floor(random() * free.length)];
}

export function newGame(cols: number, rows: number, random = Math.random): Game {
  const y = Math.floor(rows / 2);
  const game: Game = {
    cols, rows, over: false,
    snake: [{ x: 5, y }, { x: 4, y }, { x: 3, y }],
    heading: { x: 1, y: 0 },
    food: { x: 0, y: 0 },
  };
  return { ...game, food: placeFood(game, random) };
}

/** Moves one cell. A reversal is ignored; walls and the body end the game. */
export function step(game: Game, wanted: Point, random = Math.random): Game {
  if (game.over) return game;
  const reversal = wanted.x === -game.heading.x && wanted.y === -game.heading.y;
  const heading = reversal ? game.heading : wanted;
  const head = { x: game.snake[0].x + heading.x, y: game.snake[0].y + heading.y };
  const ate = same(head, game.food);
  // The tail cell is free on this step unless the snake is growing into it.
  const body = ate ? game.snake : game.snake.slice(0, -1);
  const hit = head.x < 0 || head.y < 0 || head.x >= game.cols || head.y >= game.rows || body.some((part) => same(part, head));
  if (hit) return { ...game, heading, over: true };
  const next = { ...game, heading, snake: [head, ...body] };
  if (!ate) return next;
  if (next.snake.length === game.cols * game.rows) return { ...next, over: true };
  return { ...next, food: placeFood(next, random) };
}
