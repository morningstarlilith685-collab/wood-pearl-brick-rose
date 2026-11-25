export type Scene = {
  id: string;
  title: string;
  line: string;
  poster: string;
  src: string;
};

export const SCENES: Scene[] = [
  {
    id: "island",
    title: "The island that wasn’t",
    line: "Her hem never touches the sand. The score sits high, and a little wrong.",
    poster: "/diary/cinema/island.jpg",
    src: "/diary/cinema/island.mp4",
  },
  {
    id: "house",
    title: "The unlatched door",
    line: "He does not ask. The score warms.",
    poster: "/diary/cinema/house.jpg",
    src: "/diary/cinema/house.mp4",
  },
  {
    id: "tide",
    title: "Before dawn",
    line: "The one unnamed does not touch her. The score goes down into the water.",
    poster: "/diary/cinema/tide.jpg",
    src: "/diary/cinema/tide.mp4",
  },
  {
    id: "grin",
    title: "The painting grins",
    line: "Everyone is invited. The mouths move. The score knows the invitation is sincere.",
    poster: "/diary/cinema/grin.jpg",
    src: "/diary/cinema/grin.mp4",
  },
  {
    id: "painting",
    title: "The painting",
    line: "It is beautiful. Look at it.",
    poster: "/diary/cinema/painting.jpg",
    src: "/diary/cinema/painting.mp4",
  },
];

export const REEL: Scene = {
  id: "three-hours",
  title: "The three hours",
  line: "The three scenes in order, with the score changing as the hour changes. This cut does not branch.",
  poster: "/diary/cinema/island.jpg",
  src: "/diary/cinema/three-hours.mp4",
};
