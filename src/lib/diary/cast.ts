export type Person = {
  id: string;
  name: string;
  line: string;
  src?: string;
};

export const PEOPLE: Record<string, Person> = {
  writer: {
    id: "writer",
    name: "The writer",
    line: "She keeps the diary. The year is omitted.",
    src: "/diary/people/writer.jpg",
  },
  richard: {
    id: "richard",
    name: "Richard",
    line: "He is still awake when she comes in.",
    src: "/diary/people/richard.jpg",
  },
  younger: {
    id: "younger",
    name: "The younger one",
    line: "She is awake later than she should be.",
  },
  pale: {
    id: "pale",
    name: "The woman in pale",
    line: "She says the island is kind.",
    src: "/diary/people/pale.jpg",
  },
  slow: {
    id: "slow",
    name: "The man on the wall",
    line: "He was sitting there before she arrived.",
    src: "/diary/people/slow.jpg",
  },
  figure: {
    id: "figure",
    name: "The kept grief",
    line: "Once a person.",
    src: "/diary/people/figure.jpg",
  },
  unnamed: {
    id: "unnamed",
    name: "The one unnamed",
    line: "She does not write his name.",
    src: "/diary/people/unnamed.jpg",
  },
  tide: {
    id: "tide",
    name: "The tide",
    line: "The harbor called before dawn.",
    src: "/diary/people/tide.jpg",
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
