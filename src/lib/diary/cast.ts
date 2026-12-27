export type Horror = "hollow" | "grin" | "lean" | "drown" | "open" | "watch" | "blank";

export type Person = {
  id: string;
  name: string;
  line: string;
  turn: string;
  horror: Horror;
  src?: string;
  video?: string;
};

export const PEOPLE: Record<string, Person> = {
  writer: {
    id: "writer",
    name: "The writer",
    line: "She keeps the diary. The year is omitted.",
    turn: "The candle in the paint goes out. Her eyes stay lit.",
    horror: "hollow",
    src: "/diary/people/writer.jpg",
    video: "/diary/people/video/writer.mp4",
  },
  richard: {
    id: "richard",
    name: "Richard",
    line: "He is still awake when she comes in.",
    turn: "He was not smiling. Then the mouth keeps going.",
    horror: "grin",
    src: "/diary/people/richard.jpg",
    video: "/diary/people/video/richard.mp4",
  },
  younger: {
    id: "younger",
    name: "The younger one",
    line: "She is awake later than she should be.",
    turn: "There was no face. Now there is, and it is not hers.",
    horror: "blank",
  },
  pale: {
    id: "pale",
    name: "The woman in pale",
    line: "She says the island is kind.",
    turn: "The kindness does not blink. It is still looking.",
    horror: "watch",
    src: "/diary/people/pale.jpg",
    video: "/diary/people/video/pale.mp4",
  },
  slow: {
    id: "slow",
    name: "The man on the wall",
    line: "He was sitting there before she arrived.",
    turn: "He leans out of the frame to hear you better.",
    horror: "lean",
    src: "/diary/people/slow.jpg",
    video: "/diary/people/video/slow.mp4",
  },
  figure: {
    id: "figure",
    name: "The kept grief",
    line: "Once a person.",
    turn: "The mouth opens. Nothing comes out. That is worse.",
    horror: "open",
    src: "/diary/people/figure.jpg",
    video: "/diary/people/video/figure.mp4",
  },
  unnamed: {
    id: "unnamed",
    name: "The one unnamed",
    line: "She does not write his name.",
    turn: "The face arrives after you look away. It was waiting.",
    horror: "watch",
    src: "/diary/people/unnamed.jpg",
    video: "/diary/people/video/unnamed.mp4",
  },
  tide: {
    id: "tide",
    name: "The tide",
    line: "The harbor called before dawn.",
    turn: "The water climbs the glass. It stops at the eyes.",
    horror: "drown",
    src: "/diary/people/tide.jpg",
    video: "/diary/people/video/tide.mp4",
  },
};

const CAST: Record<string, string[]> = {
  arrival: ["writer"],
  shore: ["writer", "pale"],
  trees: ["writer", "slow"],
  inside: ["writer", "pale"],
  wall: ["writer", "figure"],
  figure: ["writer", "figure"],
  "after-destroy": ["writer", "figure"],
  "after-unmake": ["writer", "figure"],
  "after-leave": ["writer", "pale"],
  "home-return": ["writer", "richard", "younger"],
  "home-room": ["writer", "richard"],
  "home-ask": ["writer", "richard", "younger"],
  "after-honest": ["writer", "richard", "younger"],
  "after-deflect": ["writer", "richard", "younger"],
  "after-leave-room": ["writer", "richard", "unnamed"],
  "tide-call": ["writer", "tide"],
  "tide-water": ["writer", "tide"],
  "tide-memory": ["writer", "tide"],
  "after-kill": ["writer", "tide"],
  "after-bind": ["writer", "tide"],
  "after-bargain": ["writer", "tide", "unnamed"],
  hall: ["writer", "richard", "pale", "unnamed"],
  grin: ["writer", "richard", "pale", "slow", "tide", "unnamed"],
  "painting-ask": ["writer", "richard", "younger"],
  "after-richard": ["writer", "richard"],
  "after-child": ["writer", "younger", "richard"],
  "after-answer": ["writer", "unnamed", "figure", "pale"],
  coda: ["writer", "richard", "unnamed", "tide"],
};

export const COVER_CAST = ["writer", "richard", "unnamed"];

export function castFor(pageId: string | undefined): Person[] {
  if (!pageId) return COVER_CAST.map((id) => PEOPLE[id]);
  return (CAST[pageId] ?? ["writer"]).map((id) => PEOPLE[id]).filter(Boolean);
}
