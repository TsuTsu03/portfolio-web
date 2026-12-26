import { describe, expect, it } from "vitest";
import { alertChanges, canOffer, claimStays, dispatch, leafCases, river, riders, routeLeaf, shuffle, stayRequests } from "./labs";

describe("stay booking lab", () => {
  it("lets one of 20 overlapping stays win, in any order, and names the clash", () => {
    for (let run = 0; run < 50; run++) {
      const claims = claimStays(shuffle(stayRequests), true);
      expect(claims.filter((claim) => claim.won)).toHaveLength(1);
      expect(claims.filter((claim) => !claim.won).every((claim) => claim.clash.length > 0)).toBe(true);
    }
  });

  it("sells the same night 20 times without the lock", () => {
    const claims = claimStays(stayRequests, false);
    expect(claims.filter((claim) => claim.won && claim.nights.includes(3))).toHaveLength(20);
  });

  it("lets back-to-back stays both win", () => {
    const claims = claimStays([{ guest: 1, nights: [0, 1] }, { guest: 2, nights: [2, 3] }], true);
    expect(claims.every((claim) => claim.won)).toBe(true);
  });
});

describe("ride dispatch lab", () => {
  it("moves past a silent and a declining rider to the one who accepts", () => {
    expect(dispatch(riders, true)).toEqual([
      { rider: "Rider A", from: 0, to: 15, outcome: "timed out" },
      { rider: "Rider B", from: 15, to: 19, outcome: "declined" },
      { rider: "Rider C", from: 19, to: 25, outcome: "accepted" },
    ]);
  });

  it("never offers a trip to a busy or quiet phone, however close", () => {
    expect(riders.filter(canOffer).map((rider) => rider.name)).toEqual(["Rider A", "Rider B", "Rider C"]);
  });

  it("gets stuck on the first silent phone without a time limit", () => {
    const offers = dispatch(riders, false);
    expect(offers).toHaveLength(1);
    expect(offers[0].outcome).toBe("waiting");
  });

  it("ends when nobody accepts", () => {
    const offers = dispatch(riders.map((rider) => ({ ...rider, reply: "silent" as const })), true);
    expect(offers.at(-1)).toMatchObject({ to: 45, outcome: "timed out" });
  });
});

describe("flood monitoring lab", () => {
  it("gives one change for readings that sit on the line", () => {
    expect(alertChanges([440, 450, 449, 451, 449], true)).toEqual([{ minute: 2, level: 2 }]);
    expect(alertChanges([440, 450, 449, 451, 449], false).length).toBe(4);
  });

  it("ignores a single spike", () => {
    expect(alertChanges([420, 455, 420, 421, 420], true)).toEqual([]);
  });

  it("falls only after ten minutes clearly below the line", () => {
    const readings = [455, ...Array(11).fill(430)];
    expect(alertChanges(readings, true)).toEqual([{ minute: 11, level: 1 }]);
    expect(alertChanges(readings.slice(0, 11), true)).toEqual([]);
  });

  it("stays at two alerts for every roughness on the slider", () => {
    for (let chop = 0; chop <= 8; chop++) expect(alertChanges(river(chop), true)).toHaveLength(2);
    expect(alertChanges(river(5), false).length).toBeGreaterThan(12);
  });
});

describe("crop diagnosis lab", () => {
  const bins = (guarded: boolean) => leafCases.map((leaf) => routeLeaf(leaf, guarded));

  it("sends doubt to a person and unreadable photos back", () => {
    expect(bins(true).map((result) => result.bin)).toEqual(["farmer", "technician", "retake", "technician", "farmer", "technician", "farmer", "retake"]);
    expect(bins(true).some((result) => result.harm)).toBe(false);
  });

  it("removes a dose instead of showing it", () => {
    expect(bins(true)[4].note).toContain("dose removed");
  });

  it("puts six bad answers in front of farmers without the rules", () => {
    expect(bins(false).every((result) => result.bin === "farmer")).toBe(true);
    expect(bins(false).filter((result) => result.harm)).toHaveLength(6);
  });
});
