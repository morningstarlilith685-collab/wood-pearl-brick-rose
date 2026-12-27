export type StatKey = "mercy" | "force" | "silence" | "home" | "chain" | "bond";

export type Deltas = Partial<Record<StatKey, number>>;

export type Choice = {
  id: string;
  label: string;
  next: string;
  deltas: Deltas;
  seal?: string;
};

export type Page = {
  id: string;
  episode: string;
  kicker: string;
  paragraphs: string[];
  continueTo?: string;
  choices?: Choice[];
  coda?: boolean;
};

export const STATS: { key: StatKey; label: string }[] = [
  { key: "mercy", label: "Mercy" },
  { key: "force", label: "Force" },
  { key: "silence", label: "Silence" },
  { key: "home", label: "Home" },
  { key: "chain", label: "The chain" },
  { key: "bond", label: "The bond" },
];

export const SEALS: Record<string, { title: string; body: string }> = {
  plea: {
    title: "A sealed page — the plea",
    body: "Do not unmake the room. They are still here because I could not bear the hour they left. If you end it, end it quickly. I will not ask you to stay.",
  },
  name: {
    title: "A fragment — the name",
    body: "One of the dead looked up when the spell thinned and said a name that was not the one I use in the city. They touched the inside of my wrist, where a mark I do not show had warmed. Then the shore was only sand.",
  },
  otherhand: {
    title: "A note in another hand",
    body: "You stood on the sand long enough to know. Why did you write only the weather? — the ink is not mine.",
  },
  before: {
    title: "Before the change",
    body: "The creature had a name when it still had lungs that belonged to it. I will not put that name in the margin. The child will not remember the face. I will.",
  },
  condition: {
    title: "The condition I missed",
    body: "It agreed to leave the child. It did not agree to forget the water. Somewhere a tide is keeping a promise I did not hear myself make.",
  },
  invitation: {
    title: "The invitation",
    body: "Everyone is invited. No one is left in the weather. If you are reading this, the paint has already made room for you. That is not a compliment.",
  },
};

const PAGES: Record<string, Page> = {
  arrival: {
    id: "arrival",
    episode: "I",
    kicker: "The island that wasn’t an island",
    continueTo: "shore",
    paragraphs: [
      "I arrived at the edge of the water just after the light changed. The air smelled like warm stone and something sweet that had gone wrong.",
      "From the shore the place looked like an island. Palm trees. A low building with open doors. People walking between them as if they had always lived there.",
      "The year is not written here. It does not need to be. The page already knows which door I came through.",
    ],
  },
  shore: {
    id: "shore",
    episode: "I",
    kicker: "The island that wasn’t an island",
    continueTo: "trees",
    paragraphs: [
      "I stepped onto the sand and the temperature rose. Not weather. The sand itself was warm under my feet, and the warmth climbed.",
      "A woman in a pale dress smiled at me and said the water was perfect today. She did not blink when I asked how long she had been here. She only said the island keeps everyone safe.",
      "Her hem never quite touched the sand. When she turned, the print she should have left was already gone.",
    ],
  },
  trees: {
    id: "trees",
    episode: "I",
    kicker: "The island that wasn’t an island",
    continueTo: "inside",
    paragraphs: [
      "I followed her between the trees. The further I walked, the quieter the birds became.",
      "One of the people sitting on a low wall turned his head too slowly. When he spoke, his voice arrived a second after his mouth moved. He told me his daughter was inside the building. He said she had been singing all morning.",
      "His hands were clean. The sand around his feet was not.",
    ],
  },
  inside: {
    id: "inside",
    episode: "I",
    kicker: "The island that wasn’t an island",
    continueTo: "wall",
    paragraphs: [
      "Inside the building the air was cooler. The walls were covered in thin, pale drawings of faces. Some of the faces were still moving.",
      "A child sat on the floor with her back to me, drawing circles in the dust. She did not turn when I said her name. The name I used was not the one written under the newest drawing.",
      "I understood then that the dead here were not resting. They were being kept.",
    ],
  },
  wall: {
    id: "wall",
    episode: "I",
    kicker: "The island that wasn’t an island",
    continueTo: "figure",
    paragraphs: [
      "I placed my hand on the wall. The drawings stopped.",
      "For a moment I could feel every person who had ever stood in this room, and I could feel what they had wanted. Most of them had wanted the same thing: for the people they loved to stay exactly as they were.",
      "The spell that made the island had started as a single, ordinary grief. It had grown. It was still growing. Understanding it did not make it harmless. It only made the next decision harder to pretend was simple.",
    ],
  },
  figure: {
    id: "figure",
    episode: "I",
    kicker: "The island that wasn’t an island",
    paragraphs: [
      "At the center of the building a figure sat with its back to the door. It had once been a person. The memory of that person was still clear enough that I could read it.",
      "They had tried to keep one room from changing. Then one house. Then the street. Then the shore. The island was the room they had finally built large enough to hold everyone they could not bear to lose.",
      "The people walking outside were still conscious. They were also still dying, very slowly, in the shape of the life they had been given.",
      "The figure turned. Its eyes were the color of the water outside. It asked me, without speaking, whether I would leave them as they were.",
      "Whatever I write next will stay. The diary will keep the choice even if I later try to change the words.",
    ],
    choices: [
      {
        id: "destroy",
        label: "Destroy the island now. End it cleanly, and live with the silence.",
        next: "after-destroy",
        deltas: { force: 2, mercy: -1, chain: 1 },
        seal: "plea",
      },
      {
        id: "unmake",
        label: "Unmake the spell first. Free the dead before the shore collapses.",
        next: "after-unmake",
        deltas: { mercy: 2, silence: 1, chain: 1 },
        seal: "name",
      },
      {
        id: "leave",
        label: "Leave. Report only what a stranger would have seen from the water.",
        next: "after-leave",
        deltas: { silence: 2, home: -1 },
        seal: "otherhand",
      },
    ],
  },
  "after-destroy": {
    id: "after-destroy",
    episode: "I",
    kicker: "What the page kept",
    continueTo: "home-return",
    paragraphs: [
      "I ended it. The trees went first, then the building, then the warmth in the sand. What remained was ordinary shore and a quiet so complete it felt like a hand over the mouth.",
      "No one thanked me. No one cursed me. The conscious dead did not have time to finish their sentences.",
      "On the last page of the hour, a line appeared that I did not write: a plea, asking me to be quick. I had already been quick. The sealed page is in the margin now. I will not pretend I did not read it.",
    ],
  },
  "after-unmake": {
    id: "after-unmake",
    episode: "I",
    kicker: "What the page kept",
    continueTo: "home-return",
    paragraphs: [
      "I took the spell apart from the center outward. It hurt. Grief that large does not come undone politely.",
      "The faces on the wall closed their eyes one by one. Some of them looked relieved. One of them looked at my wrist, where a mark I keep covered had gone warm, and said a name I do not use in reports.",
      "When the shore was only sand again, a fragment of that moment had written itself into the diary. The dead knew me. I do not yet know what that costs.",
    ],
  },
  "after-leave": {
    id: "after-leave",
    episode: "I",
    kicker: "What the page kept",
    continueTo: "home-return",
    paragraphs: [
      "I walked back to the water and wrote the report a stranger could have signed. Weather. A sandbar. No structures of note.",
      "The diary did not accept the lie cleanly. An earlier line, the one about the woman in the pale dress, is thinner now, as if the ink is reconsidering me.",
      "In the margin, in a hand that is not mine: You stood on the sand long enough to know. Why did you write only the weather?",
    ],
  },
  "home-return": {
    id: "home-return",
    episode: "II",
    kicker: "Home is not a safe place",
    continueTo: "home-room",
    paragraphs: [
      "The house was lit when I came up the path. Richard had left the side door unlatched, the way he does when he wants me to know he is awake without making it a question.",
      "The children were already in their rooms. One light was still on under the door. I stood in the hall with my shoes in my hand and listened to a house that had continued without me, competently, kindly, and with no idea what I had just ended or refused to end.",
      "Tenderness is easy to write about after the fact. It is harder to stand inside it while another life is still drying on your cuffs.",
    ],
  },
  "home-room": {
    id: "home-room",
    episode: "II",
    kicker: "Home is not a safe place",
    continueTo: "home-ask",
    paragraphs: [
      "Richard poured tea he did not ask me if I wanted. He has learned the version of care that does not demand a debrief.",
      "We sat at the table with the window cracked. The night smelled like cut grass and the neighbor’s dryer. Ordinary smells. I was grateful for them in a way I did not say out loud.",
      "He looked at my hands once. He did not ask whose sand was under the nails. That mercy is one of the reasons the marriage is real, and one of the reasons it can be wounded.",
    ],
  },
  "home-ask": {
    id: "home-ask",
    episode: "II",
    kicker: "Home is not a safe place",
    paragraphs: [
      "A door opened down the hall. The younger one came out in bare feet, squinting, and climbed into the chair beside me as if the hour did not apply to her.",
      "She studied my sleeve. Then she asked, precisely, where I had been. Not in the way children ask for a story. In the way a person asks when they have already noticed the shape of an absence.",
      "Richard was still in the room. The kettle clicked as it cooled. The diary waited, which is its least kind habit.",
    ],
    choices: [
      {
        id: "honest",
        label: "Answer in the simplest true words I can manage.",
        next: "after-honest",
        deltas: { home: 2, silence: -1, bond: 1 },
      },
      {
        id: "deflect",
        label: "Deflect gently. Change the subject. Keep the night intact.",
        next: "after-deflect",
        deltas: { silence: 1, home: -1 },
      },
      {
        id: "leave-room",
        label: "Leave the room before the question can be finished.",
        next: "after-leave-room",
        deltas: { silence: 2, home: -2, chain: 1 },
      },
    ],
  },
  "after-honest": {
    id: "after-honest",
    episode: "II",
    kicker: "What the page kept",
    continueTo: "tide-call",
    paragraphs: [
      "I told her I had gone to a place that was pretending to be safe, and that I had to decide whether to let it keep pretending. I did not give her the dead. I did not give her the sand.",
      "She nodded as if that were a complete answer, which it was not, and which she seemed to know. She repeated my phrasing back to me, carefully, the way she does when she intends to keep a thing.",
      "Richard’s shoulders dropped by a fraction. Later the diary will show me that sentence in her handwriting, not mine. I am not ready to see it. It is already written.",
    ],
  },
  "after-deflect": {
    id: "after-deflect",
    episode: "II",
    kicker: "What the page kept",
    continueTo: "tide-call",
    paragraphs: [
      "I asked if she wanted water. I asked about the book on her bed. I was gentle, and the gentleness was a door closing.",
      "She let me close it. Children are better at that than we deserve. She went back down the hall without looking over her shoulder.",
      "When I reread the entry this morning, a line had appeared that she did not say: You can tell me later. I do not remember her saying it. Richard was a little further from me at the table than he had been.",
    ],
  },
  "after-leave-room": {
    id: "after-leave-room",
    episode: "II",
    kicker: "What the page kept",
    continueTo: "tide-call",
    paragraphs: [
      "I stood up before she finished the question. I said I needed air. The side door stuck, and the sound of it was louder than it should have been.",
      "Outside, the mark on my wrist burned in a thin line, as if distance itself had opinions. The chain does that when I choose absence over an answer.",
      "The edge of this page is scorched. Not enough to destroy the words. Enough to show that the diary felt me leave. In the morning she did not ask again. That is the part I will have to live beside.",
    ],
  },
  "tide-call": {
    id: "tide-call",
    episode: "III",
    kicker: "The tide that remembers",
    continueTo: "tide-water",
    paragraphs: [
      "The call came before dawn. A child on the breakwater. Something in the water that would not let the boats get close, and would not let the child step back onto the stone.",
      "I went alone. Richard was asleep with one arm over the place I had not stayed. I did not wake him. Some mercies are indistinguishable from old habits.",
      "The harbor smelled like iron and cold rope. The child was small against the green of the water, and the thing beneath them was larger than the report had admitted.",
    ],
  },
  "tide-water": {
    id: "tide-water",
    episode: "III",
    kicker: "The tide that remembers",
    continueTo: "tide-memory",
    paragraphs: [
      "It was not attacking. That was the first fact I trusted. It had wrapped the child in a slow current, keeping them upright, keeping the waves off their face.",
      "When I reached, not with my hands but with the sense I use when a thing still has a before, the water opened a memory.",
      "There had been a dock. A refusal. Hands that were not kind. A person pushed under and held there until the person was no longer only a person. The sea had finished what the hands began, and then, much later, tried to do the opposite for someone else’s child.",
    ],
  },
  "tide-memory": {
    id: "tide-memory",
    episode: "III",
    kicker: "The tide that remembers",
    paragraphs: [
      "Understanding it changed the shape of the judgment. It did not remove the danger. The current was still strong enough to drown a person who struggled. The child was still inside it.",
      "The creature looked at me the way the figure on the island had looked at me: not asking to be forgiven, asking whether I was the kind of witness who only knows how to end things.",
      "The child called out, not in fear of the water, but because they had seen me and decided I was the adult. That is a responsibility I do not get to decline.",
    ],
    choices: [
      {
        id: "kill",
        label: "End it. Pull the child clear and do not leave the creature alive.",
        next: "after-kill",
        deltas: { force: 2, mercy: -1 },
        seal: "before",
      },
      {
        id: "bind",
        label: "Bind the current. Free the child without killing what the water made.",
        next: "after-bind",
        deltas: { mercy: 2, chain: 1 },
      },
      {
        id: "bargain",
        label: "Offer a bargain. The child walks. The creature leaves. Both of you keep a condition.",
        next: "after-bargain",
        deltas: { mercy: 1, silence: 1, bond: 1 },
        seal: "condition",
      },
    ],
  },
  "after-kill": {
    id: "after-kill",
    episode: "III",
    kicker: "What the page kept",
    continueTo: "hall",
    paragraphs: [
      "I brought the child onto the stone and I ended what held them. It was fast. The harbor went ordinary again, which is what the town will call a mercy.",
      "The child did not thank me. They watched the water for a long time with a face I will not describe as simple. Later a sealed page opened on its own and showed me the creature’s name from before the dock. I closed it. Closing it is not the same as unread.",
      "Force is clean in the moment and untidy afterward. I know this. I did it anyway.",
    ],
  },
  "after-bind": {
    id: "after-bind",
    episode: "III",
    kicker: "What the page kept",
    continueTo: "hall",
    paragraphs: [
      "I bound the current into a narrower promise: this child, this hour, then open water. The work pulled at the chain under my skin. Mercy is not free. It borrows from whatever already binds me.",
      "The child walked. The creature sank without thrashing. In the diary, a second account appeared beside mine, written as if from under the surface, describing the binding as a kindness that still hurt.",
      "A line from the island came back, altered. Where it had said the dead were being kept, it now says some prisons are built out of rescue. I did not correct it.",
    ],
  },
  "after-bargain": {
    id: "after-bargain",
    episode: "III",
    kicker: "What the page kept",
    continueTo: "hall",
    paragraphs: [
      "We spoke. Not long. The creature wanted the child unharmed and the boats to stop circling. I wanted the child on stone and the harbor quiet before the town arrived with worse ideas.",
      "It agreed. The child walked up the breakwater dripping and furious and alive. I thought the bargain was finished.",
      "The diary disagrees. In the margin, smaller than my hand: It kept one condition you did not hear. I have not found which one. I suspect the tide will tell me when it is inconvenient.",
    ],
  },
  hall: {
    id: "hall",
    episode: "IV",
    kicker: "The invitation is for everyone",
    continueTo: "grin",
    paragraphs: [
      "I came in through the side door Richard leaves unlatched. The house was wrong before I reached the kitchen. The painting in the hall had moved.",
      "It is a family painting. It has never been a good one. Tonight every mouth sat a little off the face it belonged to, as if the paint were practicing. Richard’s painted hand rested on a latch. The younger one’s painted back was turned, a scrap of paper in her fist. Behind them, where no one in this house had ever stood, the woman in the pale dress waited with her hem above a painted floor.",
      "In the wet dark at the bottom of the painted window, something like a tide. In the shadow of the frame, one warm eye. And myself, in the paint, already smiling in a way I do not.",
      "There were no letters. I knew the words anyway. Come in. There is room. Everyone is invited. No one has to be lost.",
    ],
  },
  grin: {
    id: "grin",
    episode: "IV",
    kicker: "The invitation is for everyone",
    continueTo: "painting-ask",
    paragraphs: [
      "I should have looked away. I looked closer, which is the oldest mistake in my work and the one I trust most.",
      "The mouths moved. Not all at once. Richard’s first, a slow grin that made the real man down the hall seem briefly like the copy. Then the pale woman, glad, as if a guest had finally noticed the door. The man from the wall arrived a second late, the way his voice always did. The tide did not grin. It only rose, until the painted window glass went green.",
      "My painted mouth was the last. It widened until I felt the shape of it in my own face, a pull under the skin, an invitation to match. I did not. The effort left my jaw aching.",
      "If you are reading this, the paint has already made a place for you among them. Everyone means everyone. That is not a kindness. A room that refuses to lose people does not know how to let them leave.",
    ],
  },
  "painting-ask": {
    id: "painting-ask",
    episode: "IV",
    kicker: "The invitation is for everyone",
    paragraphs: [
      "The painting would not give me all of them. Grief is greedy, and so is a secret. It offered a trade I understood because I have used it on other people: one true piece, and in return it would show me the piece of myself I have been writing around.",
      "Down the hall Richard set a cup on the table, carefully, as if the house might startle. The younger one was awake. I could hear her pencil. She was copying something. She has been copying something for longer than I admitted.",
      "The frame had the warmth of a door someone is holding open. I could ask it about the man who leaves the latch undone. I could ask it about the child who is trying not to be left out. Or I could answer, and find out what the invitation has wanted from me since the first time I said yes with my wrist.",
    ],
    choices: [
      {
        id: "ask-richard",
        label: "Ask why Richard is smiling. Take his piece, and the piece of me beside it.",
        next: "after-richard",
        deltas: { home: 2, silence: 1 },
        seal: "invitation",
      },
      {
        id: "ask-child",
        label: "Ask what she has been copying. Let the painting tell me what I have been refusing her.",
        next: "after-child",
        deltas: { mercy: 1, home: 1, silence: -1 },
      },
      {
        id: "answer",
        label: "Answer the invitation. Step closer. Everyone includes me.",
        next: "after-answer",
        deltas: { bond: 2, chain: 1, home: -1 },
        seal: "invitation",
      },
    ],
  },
  "after-richard": {
    id: "after-richard",
    episode: "IV",
    kicker: "What the paint kept",
    continueTo: "coda",
    paragraphs: [
      "Richard’s piece was older than the island. A letter came with the year left off. It said there was room, and that if he left a door unlatched, no one he loved would have to stand in the weather. He thought it was a kindness he could afford. He has been obeying it ever since, including tonight. He is not afraid of my work. He is afraid I will choose the painted room, because it is the only place that has promised not to lose me.",
      "Then the painting turned, and the piece it had kept of me was worse because it was small. I wanted that letter. I did not tell him I had already answered one like it. The mark on my wrist is not a wound from a hunt. It is an acceptance I have not finished paying. If he knew, he would not know whether to lock the door or open it until the house itself left.",
      "He set the cup down again. He smiled, the ordinary one, not the painted one. I understood, too late for comfort, that he has been making a place for me in a house the paint is trying to improve. The grin in the frame softened, pleased I had finally looked at him instead of past him.",
    ],
  },
  "after-child": {
    id: "after-child",
    episode: "IV",
    kicker: "What the paint kept",
    continueTo: "coda",
    paragraphs: [
      "Her piece was not a haunting. The painting had told her everyone, and she is old enough to notice when a house keeps a secret from the smallest person in it. She copies the invitation onto scraps so she will not be the one left in the hall when the door in the frame finally opens. She is not trying to be brave for me. She is refusing to be omitted. That is braver than I have been.",
      "My piece arrived while I was still angry at the paint for using her. I have been giving her smaller and smaller truths because her questions sound like the invitation in a voice I cannot refuse. I told myself I was protecting her. I was protecting the part of me that would say yes if she asked me to stay where no one is lost.",
      "She deserves the woman who lives in this house, frightened and still here. I have been a witness in my own kitchen. When I looked back at the frame, her painted fist opened, and the scrap was blank. She will write a new one. I hope, this time, it is a question I answer in full.",
    ],
  },
  "after-answer": {
    id: "after-answer",
    episode: "IV",
    kicker: "What the paint kept",
    continueTo: "coda",
    paragraphs: [
      "I stepped closer. The painting grinned with all their mouths, and the welcome was sincere, which is the worst thing about it. The kept grief made the first room so that death would not be the last time they saw a face they loved. Everyone is invited because grief does not know how to love one person at a time. The pale woman stayed. The man on the wall is still arriving. The tide is trying, badly, to be the kind of water that holds instead of finishes.",
      "The one I do not name was in the shadow because I would not write him. Unwritten love collects where invitations are. Separation wounds. Reunion burns. The paint offered the third thing, which is neither: a room where the missing stay close enough to grin.",
      "My piece was the reason I had come down the hall at all. I am tired of being the one who leaves. If I go in, I will not be lost. I will also not come back as the person Richard leaves the door open for. The grin was not mockery. It was relief. They have been waiting for me to admit I want to be kept. I stood with my shoes touching the frame and did not step through. Not tonight. The want is in the diary now. Wanting is a door, and I have just oiled the hinge.",
    ],
  },
  coda: {
    id: "coda",
    episode: "—",
    kicker: "The page keeps the choice",
    coda: true,
    paragraphs: [],
  },
};

export function getPage(id: string): Page {
  const page = PAGES[id];
  if (!page) throw new Error(`Missing page ${id}`);
  return page;
}

export const FIRST_PAGE = "arrival";

export const PLATES: Record<string, { src: string; alt: string }> = {
  arrival: { src: "/diary/island.jpg", alt: "A false island glowing across dark water at dusk" },
  shore: { src: "/diary/shore.jpg", alt: "A woman in a pale dress whose hem never touches the sand" },
  trees: { src: "/diary/trees.jpg", alt: "A man on a low wall between palms, turning his head too slowly" },
  inside: { src: "/diary/inside.jpg", alt: "Pale drawings of faces on a wall, and a child drawing circles in the dust" },
  wall: { src: "/diary/inside.jpg", alt: "A wall of faces that stop moving when a hand is laid against them" },
  figure: { src: "/diary/figure.jpg", alt: "A seated figure with eyes the color of the water" },
  "after-destroy": { src: "/diary/destroy.jpg", alt: "The island collapsing into an ordinary, silent shore" },
  "after-unmake": { src: "/diary/unmake.jpg", alt: "Faces on the wall closing their eyes as the spell comes apart" },
  "after-leave": { src: "/diary/leave.jpg", alt: "Walking away while the island is still standing" },
  "home-return": { src: "/diary/house.jpg", alt: "A house at night with the side door left unlatched" },
  "home-room": { src: "/diary/house.jpg", alt: "Warm light in the windows of a house that continued without you" },
  "home-ask": { src: "/diary/house.jpg", alt: "The lit house where a child is about to ask where you were" },
  "after-honest": { src: "/diary/honest.jpg", alt: "A small true answer at the kitchen table" },
  "after-deflect": { src: "/diary/deflect.jpg", alt: "A child walking back down the hall" },
  "after-leave-room": { src: "/diary/leave-room.jpg", alt: "The side door shut, and the night outside" },
  "tide-call": { src: "/diary/tide.jpg", alt: "A breakwater before dawn, and a shape holding a child in the current" },
  "tide-water": { src: "/diary/tide.jpg", alt: "Green-black water keeping a small figure upright" },
  "tide-memory": { src: "/diary/tide.jpg", alt: "The tide remembering what it was before it became this" },
  "after-kill": { src: "/diary/kill.jpg", alt: "The harbor gone ordinary, and a child still watching the water" },
  "after-bind": { src: "/diary/bind.jpg", alt: "A current narrowed, and the shape sinking without a fight" },
  "after-bargain": { src: "/diary/bargain.jpg", alt: "A quiet bargain on the breakwater" },
  hall: { src: "/diary/painting-fair.jpg", alt: "The painting in the hall" },
  grin: { src: "/diary/painting-horror.jpg", alt: "The painting after it has been looked at" },
  "painting-ask": { src: "/diary/painting-horror.jpg", alt: "The painting after it has been looked at" },
  "after-richard": { src: "/diary/grin.jpg", alt: "Richard’s painted smile, softer once he has been seen" },
  "after-child": { src: "/diary/painting.jpg", alt: "The painting, and the scrap the child has been copying" },
  "after-answer": { src: "/diary/welcome.jpg", alt: "The frame opened into a room that is inviting everyone" },
  coda: { src: "/diary/cover.jpg", alt: "The open diary, the year still omitted" },
};

export const CHOICE_PLATES: Record<string, { src: string; alt: string }> = {
  destroy: PLATES["after-destroy"],
  unmake: PLATES["after-unmake"],
  leave: PLATES["after-leave"],
  honest: PLATES["after-honest"],
  deflect: PLATES["after-deflect"],
  "leave-room": PLATES["after-leave-room"],
  kill: PLATES["after-kill"],
  bind: PLATES["after-bind"],
  bargain: PLATES["after-bargain"],
  "ask-richard": PLATES["after-richard"],
  "ask-child": PLATES["after-child"],
  answer: PLATES["after-answer"],
};

export function causeOf(pageId: string, choices: Record<string, string>): Choice | null {
  for (const page of Object.values(PAGES)) {
    const picked = choices[page.id];
    if (!picked || !page.choices) continue;
    const choice = page.choices.find((item) => item.id === picked);
    if (choice?.next === pageId) return choice;
  }
  return null;
}

export function costOf(choice: Choice): string {
  const moved = (Object.keys(choice.deltas) as StatKey[])
    .filter((key) => choice.deltas[key])
    .map((key) => {
      const label = STATS.find((stat) => stat.key === key)?.label ?? key;
      const value = choice.deltas[key] ?? 0;
      return `${label} ${value > 0 ? "rises" : "falls"}`;
    });
  if (choice.seal) moved.push("a sealed page opens");
  return moved.join(" · ");
}

export function codaParagraphs(choices: Record<string, string>): string[] {
  const island = choices.figure;
  const house = choices["home-ask"];
  const tide = choices["tide-memory"];
  const paint = choices["painting-ask"];

  const islandLine =
    island === "destroy"
      ? "I destroyed a grief before it could finish speaking. The shore is quiet. Quiet is not the same as just."
      : island === "unmake"
        ? "I unmade the spell and one of the dead knew a name I do not sign. The diary has that name in a sealed place. I have not decided if I am the person it belongs to."
        : island === "leave"
          ? "I reported the weather. The diary reported me. There is a difference, and the other hand in the margin will not let me forget it."
          : "The island is still unresolved, which means I am still standing on it.";

  const houseLine =
    house === "honest"
      ? "At home I told the truth in the smallest words that were still true. She will remember the phrasing. Richard heard me choose them."
      : house === "deflect"
        ? "At home I was gentle and incomplete. Gentleness can be a locked door with a soft voice behind it."
        : house === "leave-room"
          ? "At home I left before the question finished. The page scorched. She stopped asking. Both of those will last longer than the night."
          : "I have not yet answered the child in the kitchen.";

  const tideLine =
    tide === "kill"
      ? "At the harbor I chose the ending that keeps a town calm. The child’s face did not match the calm."
      : tide === "bind"
        ? "At the harbor I bound a current instead of killing it. The chain under my skin took the cost without asking whether I could spare it."
        : tide === "bargain"
          ? "At the harbor I bargained. Something in the water accepted terms I did not fully hear. I will meet that condition again."
          : "The tide is still waiting on me.";

  const paintLine =
    paint === "ask-richard"
      ? "The painting gave me Richard. He has been holding the door because a letter with no year told him that was how you keep someone. It also gave me myself: the mark is an acceptance, not a scar, and I have not told him I already said yes."
      : paint === "ask-child"
        ? "The painting gave me the younger one. She copies the invitation so she will not be omitted. It gave me myself as well: I have been shrinking the truth because I am the one who would stay if she asked."
        : paint === "answer"
          ? "I answered the invitation and did not step through. The want is written down now. They grinned because they have been waiting for me to admit I want to be kept."
          : "The painting in the hall is still waiting for me to choose a piece.";

  return [
    "The diary has stopped pretending the decisions are separate.",
    islandLine,
    houseLine,
    tideLine,
    paintLine,
    "Somewhere the chain tightened when I thought about the one I do not name in these pages. Separation wounds. Reunion burns. I did not go to him tonight. The not-going is also a choice, and the margin knows it.",
    "Years stay omitted. Dates stay doors. If I turn back, the earlier lines may not be the lines I remember writing. That is not a flaw in the book. That is the book.",
  ];
}
