import { describe, expect, it } from "vitest";
import { services } from "../data/site";
import { agents } from "../data/agents";
import { newGame, step, type Game } from "./snake";
import { agentSprites, bitmapPath, den, forge, serviceIcons } from "./sprites";
import { drop } from "./world";

const right = { x: 1, y: 0 }, left = { x: -1, y: 0 }, up = { x: 0, y: -1 };

describe("landscape", () => {
  it("stands full height when the summits fit under the opening copy", () => {
    expect(drop(0, 6000, 90, 0.14)).toBe(0);
  });

  it("starts lower on a short screen, so it never sits behind the copy", () => {
    expect(drop(0, 6000, 34, 0.14)).toBe(32);
    expect(drop(0, 6000, -40, 0.14)).toBe(71);
  });

  it("falls away while scrolling and returns at the end of the page", () => {
    expect(drop(3000, 6000, 90, 0.14)).toBe(71);
    expect(drop(6000, 6000, -40, 0.14)).toBe(0);
  });
});

describe("snake", () => {
  const game: Game = { ...newGame(20, 15), food: { x: 6, y: 7 } };

  it("grows when it eats and puts new food on a free cell", () => {
    const next = step(game, right);
    expect(next.snake).toHaveLength(4);
    expect(next.snake).not.toContainEqual(next.food);
  });

  it("ignores a reversal", () => {
    expect(step(game, left).snake[0]).toEqual({ x: 6, y: 7 });
  });

  it("ends at a wall and stays ended", () => {
    let next = { ...game, food: { x: 0, y: 14 } };
    for (let i = 0; i < 9; i++) next = step(next, up);
    expect(next.over).toBe(true);
    expect(step(next, right)).toBe(next);
  });

  it("may follow its own tail but not its body", () => {
    const loop: Game = { ...game, food: { x: 0, y: 0 }, heading: up, snake: [{ x: 1, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 2, y: 1 }] };
    expect(step(loop, right).over).toBe(false);
    expect(step({ ...loop, snake: [...loop.snake, { x: 3, y: 1 }] }, right).over).toBe(true);
  });
});

describe("sprites", () => {
  it("joins runs of one tone", () => {
    expect(bitmapPath(["##.#"])).toBe("M0 0h2v1H0zM3 0h1v1H3z");
  });

  it("keeps every bitmap rectangular and every frame the same size", () => {
    const sets = [Object.values(den), ...Object.values(agentSprites), [forge], ...serviceIcons.map((icon) => [icon])];
    for (const frames of sets) {
      for (const frame of frames) {
        expect(frame).toHaveLength(frames[0].length);
        for (const row of frame) expect(row, row).toHaveLength(frames[0][0].length);
      }
    }
  });

  it("has art for every agent and service", () => {
    agents.forEach(({ slug }) => expect(agentSprites).toHaveProperty(slug));
    expect(serviceIcons).toHaveLength(services.length);
  });
});
