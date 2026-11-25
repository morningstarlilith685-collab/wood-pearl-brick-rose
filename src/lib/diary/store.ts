import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FIRST_PAGE, type Deltas, type StatKey } from "./story";

export type Echoes = Record<StatKey, number>;

const emptyEchoes = (): Echoes => ({
  mercy: 0,
  force: 0,
  silence: 0,
  home: 0,
  chain: 0,
  bond: 0,
});

type DiaryState = {
  hydrated: boolean;
  trail: string[];
  index: number;
  choices: Record<string, string>;
  echoes: Echoes;
  seals: string[];
  setHydrated: (value: boolean) => void;
  begin: () => void;
  turn: (nextId: string) => void;
  back: () => void;
  forward: () => void;
  choose: (pageId: string, choiceId: string, nextId: string, deltas: Deltas, seal?: string) => void;
  restart: () => void;
};

export const useDiary = create<DiaryState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      trail: [],
      index: 0,
      choices: {},
      echoes: emptyEchoes(),
      seals: [],
      setHydrated: (value) => set({ hydrated: value }),
      begin: () => set({ trail: [FIRST_PAGE], index: 0 }),
      turn: (nextId) => {
        const { trail, index } = get();
        if (index < trail.length - 1) {
          set({ index: index + 1 });
          return;
        }
        set({ trail: [...trail, nextId], index: index + 1 });
      },
      back: () => {
        const { index } = get();
        if (index > 0) set({ index: index - 1 });
      },
      forward: () => {
        const { trail, index } = get();
        if (index < trail.length - 1) set({ index: index + 1 });
      },
      choose: (pageId, choiceId, nextId, deltas, seal) => {
        const state = get();
        if (state.choices[pageId]) {
          if (state.index < state.trail.length - 1) set({ index: state.index + 1 });
          return;
        }
        const echoes = { ...state.echoes };
        (Object.keys(deltas) as StatKey[]).forEach((key) => {
          echoes[key] += deltas[key] ?? 0;
        });
        const seals = seal && !state.seals.includes(seal) ? [...state.seals, seal] : state.seals;
        set({
          choices: { ...state.choices, [pageId]: choiceId },
          echoes,
          seals,
          trail: [...state.trail, nextId],
          index: state.index + 1,
        });
      },
      restart: () =>
        set({
          trail: [],
          index: 0,
          choices: {},
          echoes: emptyEchoes(),
          seals: [],
        }),
    }),
    {
      name: "unbound-diary",
      skipHydration: true,
      partialize: (state) => ({
        trail: state.trail,
        index: state.index,
        choices: state.choices,
        echoes: state.echoes,
        seals: state.seals,
      }),
    },
  ),
);
