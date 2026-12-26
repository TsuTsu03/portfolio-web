/** Copy for the four system labs. The rules themselves live in src/lib/labs.ts. */
export const labs = {
  tuloy: {
    name: "Stay booking",
    question: "Twenty guests want the same weekend. Who gets it?",
    rule: "A stay claims all of its nights in one database transaction, or none of them.",
    run: "Send 20 guests",
    guard: "Night lock",
    answer: "One guest gets the stay. The other 19 are told which nights clash. Without the lock, the same Sunday is sold 20 times.",
    source: "The backend test sends these same 20 requests at one moment.",
  },
  hatid: {
    name: "Ride dispatch",
    question: "The nearest rider's phone goes quiet. Now what?",
    rule: "An offer lasts 15 seconds, then moves to the next nearest rider.",
    run: "Request a ride",
    guard: "15-second limit",
    answer: "Rider A never answers, Rider B declines, and Rider C accepts after 25 seconds. Without the limit, the passenger keeps waiting on the first phone.",
    source: "Same order and limits as the dispatch workflow. Change a rider's reply and run it again.",
  },
  "bantay-baha": {
    name: "Flood alerts",
    question: "The river sits right on the alert line. How many alerts go out?",
    rule: "A level needs a second reading to rise, and ten minutes clearly below the line to fall.",
    run: "Play one hour",
    guard: "Steady level",
    answer: "Two alerts: one when the river reaches the line and one when it clearly drops. Without the rule, every ripple sends another.",
    source: "Same thresholds and waiting times as the backend. The readings are made up.",
  },
  ani: {
    name: "Crop diagnosis",
    question: "The AI is only 42% sure. Should the farmer see it?",
    rule: "A clear, sourced answer goes to the farmer. Anything unsure goes to a technician first.",
    run: "Send 8 photos",
    guard: "Safety rules",
    answer: "Three answers reach the farmer, three wait for a technician and two photos are retaken. Without the rules, six bad answers go straight to farmers.",
    source: "Same limits as the backend. The eight cases are made up.",
  },
} as const;

export type LabId = keyof typeof labs;
export const labIds = Object.keys(labs) as LabId[];
export const isLab = (id: string): id is LabId => id in labs;
