/**
 * The central rule of each flagship system, small enough to run in a browser.
 * Every lab can run with its safeguard off, to show what the rule prevents.
 */

/* ---- Stay booking: a stay claims all of its nights or none ---- */

export interface Claim { guest: number; nights: number[]; won: boolean; clash: number[] }

/** The same request the backend test sends: 20 guests, three check-in days, one check-out. */
export const stayRequests = Array.from({ length: 20 }, (_, i) => ({ guest: i + 1, nights: [0, 1, 2, 3].slice(i % 3) }));

/** Unguarded, everyone checks before anyone writes, so every night still looks free. */
export function claimStays(requests: readonly { guest: number; nights: number[] }[], guarded: boolean): Claim[] {
  const taken = new Set<number>();
  return requests.map(({ guest, nights }) => {
    const clash = guarded ? nights.filter((night) => taken.has(night)) : [];
    const won = clash.length === 0;
    if (won) nights.forEach((night) => taken.add(night));
    return { guest, nights, won, clash };
  });
}

export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ---- Ride dispatch: an offer lasts 15 seconds, then moves on ---- */

export const OFFER_SECONDS = 15;
export const replies = ["silent", "declines", "accepts"] as const;
export type Reply = (typeof replies)[number];
export interface Rider { name: string; km: number; seenSeconds: number; busy: boolean; reply: Reply; after: number }
export interface Offer { rider: string; from: number; to: number; outcome: "timed out" | "declined" | "accepted" | "waiting" }

export const riders: Rider[] = [
  { name: "Rider A", km: 0.6, seenSeconds: 4, busy: false, reply: "silent", after: 5 },
  { name: "Rider B", km: 0.9, seenSeconds: 9, busy: false, reply: "declines", after: 4 },
  { name: "Rider C", km: 1.4, seenSeconds: 2, busy: false, reply: "accepts", after: 6 },
  { name: "Rider D", km: 0.4, seenSeconds: 48, busy: false, reply: "accepts", after: 3 },
  { name: "Rider E", km: 0.7, seenSeconds: 6, busy: true, reply: "accepts", after: 3 },
];

/** Busy riders and phones not heard from in 30 seconds never get an offer. */
export const canOffer = (rider: Rider) => !rider.busy && rider.seenSeconds <= 30;

export function dispatch(all: readonly Rider[], guarded: boolean): Offer[] {
  const offers: Offer[] = [];
  let clock = 0;
  for (const rider of all.filter(canOffer).sort((a, b) => a.km - b.km).slice(0, 5)) {
    const from = clock;
    if (rider.reply === "silent" && !guarded) {
      offers.push({ rider: rider.name, from, to: from + 120, outcome: "waiting" });
      return offers;
    }
    clock += rider.reply === "silent" ? OFFER_SECONDS : rider.after;
    offers.push({ rider: rider.name, from, to: clock, outcome: rider.reply === "silent" ? "timed out" : rider.reply === "declines" ? "declined" : "accepted" });
    if (rider.reply === "accepts") return offers;
  }
  return offers;
}

/* ---- Flood monitoring: a level holds steady when water sits on a line ---- */

export const LEVELS = ["Normal", "Watch", "Alert", "Evacuate"] as const;
const LINES = [0, 300, 450, 600];
export const ALERT_LINE = LINES[2];
const HYSTERESIS_CM = 10;
const RISE_MINUTES = 1;
const FALL_MINUTES = 10;

const rawLevel = (cm: number) => LINES.findLastIndex((line) => cm >= line);

/**
 * One reading a minute. A rise needs a second reading at the line; a fall needs
 * ten minutes clearly below it. The backend also has a fast-rise rule, left out here.
 */
export function alertChanges(readings: readonly number[], guarded: boolean): { minute: number; level: number }[] {
  const changes: { minute: number; level: number }[] = [];
  let level = rawLevel(readings[0]);
  let candidate = level;
  let since = 0;
  const move = (to: number, minute: number) => {
    level = candidate = to;
    changes.push({ minute, level });
  };
  readings.forEach((cm, minute) => {
    const raw = rawLevel(cm);
    if (!guarded) {
      if (raw !== level) move(raw, minute);
      return;
    }
    if (candidate > level) {
      if (cm < LINES[candidate] - HYSTERESIS_CM) candidate = level;
      else if (minute - since >= RISE_MINUTES) return move(candidate, minute);
      else return;
    }
    if (raw > level) {
      candidate = raw;
      since = minute;
    } else if (level > 0 && cm < LINES[level] - HYSTERESIS_CM) {
      if (candidate === level) {
        candidate = level - 1;
        since = minute;
      } else if (minute - since >= FALL_MINUTES) move(level - 1, minute);
    } else candidate = level;
  });
  return changes;
}

/** An hour of river: it climbs to the alert line, sits on it, then drains. */
export function river(chop: number): number[] {
  const wobble = [3, -5, 6, -4, 2, -6, 5, -3, 4, -6, 6, -2];
  return Array.from({ length: 60 }, (_, minute) => {
    const base = minute < 12 ? 414 + minute * 3 : minute < 40 ? 450 : 450 - (minute - 40) * 2.4;
    return Math.round(base + (wobble[minute % wobble.length] * chop) / 5);
  });
}

/* ---- Crop diagnosis: unsure answers go to a person first ---- */

export interface LeafCase { crop: string; guess: string; confidence: number; runnerUp?: number; usable: boolean; sources: number; dose?: boolean }
export type Bin = "farmer" | "technician" | "retake";

export const leafCases: LeafCase[] = [
  { crop: "Tomato", guess: "Early blight", confidence: 0.91, usable: true, sources: 3 },
  { crop: "Rice", guess: "Rice blast", confidence: 0.42, usable: true, sources: 2 },
  { crop: "Banana", guess: "No clear leaf", confidence: 0, usable: false, sources: 0 },
  { crop: "Corn", guess: "Armyworm or low nitrogen", confidence: 0.66, runnerUp: 0.61, usable: true, sources: 2 },
  { crop: "Eggplant", guess: "Fruit borer", confidence: 0.84, usable: true, sources: 2, dose: true },
  { crop: "Mango", guess: "Anthracnose", confidence: 0.88, usable: true, sources: 0 },
  { crop: "Coconut", guess: "Healthy leaf", confidence: 0.95, usable: true, sources: 1 },
  { crop: "Cassava", guess: "Too dark to read", confidence: 0, usable: false, sources: 0 },
];

/** `harm` marks what a farmer would have been told without the rule. */
export function routeLeaf(leaf: LeafCase, guarded: boolean): { bin: Bin; note: string; harm: boolean } {
  const percent = `${Math.round(leaf.confidence * 100)}% sure`;
  const rules: [boolean, Bin, string][] = [
    [!leaf.usable, "retake", "Photo cannot be read"],
    [leaf.confidence < 0.6, "technician", `Only ${percent}`],
    [leaf.confidence - (leaf.runnerUp ?? 0) < 0.1, "technician", "Two answers almost tied"],
    [leaf.sources === 0, "technician", "No source for the advice"],
  ];
  const broken = rules.find(([hit]) => hit);
  if (broken) return { bin: guarded ? broken[1] : "farmer", note: broken[2], harm: !guarded };
  if (leaf.dose) return { bin: "farmer", note: guarded ? `${percent}, dose removed` : "Includes a pesticide dose", harm: !guarded };
  return { bin: "farmer", note: `${percent}, ${leaf.sources} ${leaf.sources === 1 ? "source" : "sources"}`, harm: false };
}
