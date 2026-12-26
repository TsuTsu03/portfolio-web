/**
 * Copy for the four flagship systems. `title`, `shows` and `alt` describe the
 * recording on the home page. The rest belongs to the lab on the case study,
 * whose rules live in src/lib/labs.ts.
 */
export const labs = {
  tuloy: {
    name: "Stay booking",
    title: "A stay, booked and paid without a double booking",
    shows: "A guest picks two nights and the platform holds them for 10 minutes. Nobody else can take those nights while the payment goes through. The exact address appears only after it does.",
    alt: "Recording of the booking site: choosing a listing, two nights, a hold countdown, a test payment and a confirmed trip with its map.",
    question: "Twenty guests want the same weekend. Who gets it?",
    rule: "A stay claims all of its nights in one database transaction, or none of them.",
    run: "Send 20 guests",
    guard: "Night lock",
    answer: "One guest gets the stay. The other 19 are told which nights clash. Without the lock, the same Sunday is sold 20 times.",
    source: "The backend test sends these same 20 requests at one moment.",
  },
  hatid: {
    name: "Ride dispatch",
    title: "Both sides of a ride",
    shows: "The passenger on the left books a trip. The rider on the right gets an offer with a 15-second countdown and accepts. After that, each one follows the trip on a live map.",
    alt: "Recording of two phones: a passenger booking a 199 peso ride and following it on a map, and a rider accepting an offer and starting a trip.",
    question: "The nearest rider's phone goes quiet. Now what?",
    rule: "An offer lasts 15 seconds, then moves to the next nearest rider.",
    run: "Request a ride",
    guard: "15-second limit",
    answer: "Rider A never answers, Rider B declines, and Rider C accepts after 25 seconds. Without the limit, the passenger keeps waiting on the first phone.",
    source: "Same order and limits as the dispatch workflow. Change a rider's reply and run it again.",
  },
  "bantay-baha": {
    name: "Flood alerts",
    title: "A typhoon arrives, and the river page keeps up",
    shows: "A simulated storm raises the water. Each area moves from safe to watch, prepare and evacuate, and the most urgent ones rise to the top. Every level has its own word, color and pattern.",
    alt: "Recording of the flood site: river levels climb from 1.5 to 6.6 metres and station cards change from safe to evacuate.",
    question: "The river sits right on the alert line. How many alerts go out?",
    rule: "A level needs a second reading to rise, and ten minutes clearly below the line to fall.",
    run: "Play one hour",
    guard: "Steady level",
    answer: "Two alerts: one when the river reaches the line and one when it clearly drops. Without the rule, every ripple sends another.",
    source: "Same thresholds and waiting times as the backend. The readings are made up.",
  },
  ani: {
    name: "Crop diagnosis",
    title: "A leaf photo, checked by AI and by a person",
    shows: "The farmer on the left photographs a leaf and gets a possible problem with its sources. The technician on the right opens a case the AI was unsure about, and sends the final word.",
    alt: "Recording of two phones: a farmer photographing a leaf and reading a possible early blight result with sources, and a technician confirming an unsure case with a note.",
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
