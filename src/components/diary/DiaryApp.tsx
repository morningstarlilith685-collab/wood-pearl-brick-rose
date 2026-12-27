import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Lock, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { SEALS, STATS, PLATES, CHOICE_PLATES, codaParagraphs, costOf, causeOf, getPage } from "@/lib/diary/story";
import { castFor, PEOPLE, type Person } from "@/lib/diary/cast";
import { score } from "@/lib/diary/score";
import { SCENES, REEL, type Scene } from "@/lib/diary/cinema";
import { useDiary } from "@/lib/diary/store";

function marks(value: number) {
  if (value < 0) return "–".repeat(Math.min(3, -value));
  const filled = Math.min(4, value);
  return "●".repeat(filled) + "○".repeat(Math.max(0, 3 - filled));
}

export function DiaryApp() {
  useEffect(() => {
    void Promise.resolve(useDiary.persist.rehydrate());
  }, []);

  return <Diary />;
}

function Diary() {
  const trail = useDiary((s) => s.trail);
  const index = useDiary((s) => s.index);
  const choices = useDiary((s) => s.choices);
  const echoes = useDiary((s) => s.echoes);
  const seals = useDiary((s) => s.seals);
  const begin = useDiary((s) => s.begin);
  const turn = useDiary((s) => s.turn);
  const back = useDiary((s) => s.back);
  const forward = useDiary((s) => s.forward);
  const choose = useDiary((s) => s.choose);
  const restart = useDiary((s) => s.restart);
  const [slip, setSlip] = useState<string | null>(null);
  const [personId, setPersonId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [archives, setArchives] = useState(false);
  const [screening, setScreening] = useState(false);

  const onCover = trail.length === 0;
  const pageId = trail[index];
  const page = pageId ? getPage(pageId) : null;
  const atEnd = index >= trail.length - 1;
  const chosen = page ? choices[page.id] : undefined;
  const episode = page?.episode ?? "cover";
  const cast = onCover
    ? Object.values(PEOPLE).filter((person) => person.video)
    : castFor(pageId);

  useEffect(() => {
    if (musicOn) score.setScene(episode, echoes);
  }, [musicOn, episode, echoes]);

  useEffect(() => () => score.stop(), []);

  function openScreening() {
    if (musicOn) {
      score.stop();
      setMusicOn(false);
    }
    setArchives(false);
    setScreening(true);
  }

  async function toggleMusic() {
    const on = await score.toggle();
    setMusicOn(on);
    if (on) score.setScene(episode, echoes);
  }

  return (
    <div className="desk min-h-screen text-ink">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row md:px-8 md:py-10">
        <main className="flex min-w-0 flex-1 flex-col">
          {screening ? (
            <Screening onBack={() => setScreening(false)} />
          ) : archives ? (
            <Archives
              onBack={() => setArchives(false)}
              onPerson={setPersonId}
              seals={seals}
              onSeal={setSlip}
              onScreen={openScreening}
            />
          ) : onCover || !page ? (
            <Cover onOpen={begin} cast={cast} onPerson={setPersonId} onArchives={() => setArchives(true)} onScreening={openScreening} />
          ) : (
            <article className="paper page-enter flex min-h-[70vh] flex-1 flex-col px-6 py-8 sm:px-10 sm:py-12" key={page.id + String(index)}>
              <header className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-sm tracking-[0.28em] text-ember uppercase">
                    Episode {page.episode}
                  </p>
                  <h1 className="font-display mt-2 text-3xl leading-tight font-medium text-ink sm:text-4xl">
                    {page.kicker}
                  </h1>
                </div>
                <p className="font-display text-right text-sm text-ink-soft italic">The year is omitted</p>
              </header>
              <div className="hairline mb-8" />
              {page.choices && !chosen ? (
                <WatchingPainting />
              ) : page.id.startsWith("after-") || PAINTING_PAGES.has(page.id) ? (
                <TurnedPainting />
              ) : PLATES[page.id] ? (
                <img
                  src={PLATES[page.id].src}
                  alt={PLATES[page.id].alt}
                  className="plate-wrong mb-8 aspect-video w-full border border-rule object-cover"
                />
              ) : null}
              {page.id.startsWith("after-") ? <Kept choices={choices} pageId={page.id} onSeal={setSlip} /> : null}
              <CastRow people={cast} onPerson={setPersonId} large />
              <div className="flex-1 space-y-5 text-[1.05rem] leading-relaxed text-ink">
                {(page.coda ? codaParagraphs(choices) : page.paragraphs).map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>

              {page.choices && !chosen && atEnd ? (
                <div className="mt-10 space-y-3">
                  <p className="font-display text-sm tracking-[0.2em] text-ink-soft uppercase">The page is waiting</p>
                  {page.choices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      className="flex w-full items-center gap-4 border border-rule bg-paper px-3 py-3 text-left text-ink transition-colors hover:border-ember hover:bg-paper-deep"
                      onClick={() => {
                        choose(page.id, choice.id, choice.next, choice.deltas, choice.seal);
                        if (choice.seal) setSlip(choice.seal);
                      }}
                    >
                      {CHOICE_PLATES[choice.id] ? (
                        <img
                          src={CHOICE_PLATES[choice.id].src}
                          alt=""
                          className="h-16 w-28 shrink-0 border border-rule object-cover"
                        />
                      ) : null}
                      <span>
                        <span className="block font-display text-lg leading-snug">{choice.label}</span>
                        <span className="mt-1 block text-sm text-ember">{costOf(choice)}</span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}

              {page.choices && chosen ? (
                <p className="mt-8 font-display text-lg text-ink-soft italic">
                  Written, and kept: {page.choices.find((c) => c.id === chosen)?.label}
                </p>
              ) : null}

              <footer className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center gap-2 px-2 text-sm text-ink-soft hover:text-ink disabled:opacity-40"
                  onClick={back}
                  disabled={index <= 0}
                >
                  <ChevronLeft className="size-4" aria-hidden />
                  Earlier page
                </button>
                <div className="flex items-center gap-2">
                  {!atEnd ? (
                    <button
                      type="button"
                      className="inline-flex min-h-11 items-center gap-2 bg-ink px-5 text-paper hover:bg-leather"
                      onClick={forward}
                    >
                      Later page
                      <ChevronRight className="size-4" aria-hidden />
                    </button>
                  ) : page.continueTo ? (
                    <button
                      type="button"
                      className="inline-flex min-h-11 items-center gap-2 bg-ink px-5 text-paper hover:bg-leather"
                      onClick={() => turn(page.continueTo!)}
                    >
                      {page.continueTo === "coda" ? "Close the hour" : "Turn the page"}
                      <ChevronRight className="size-4" aria-hidden />
                    </button>
                  ) : page.coda ? (
                    <button
                      type="button"
                      className="inline-flex min-h-11 items-center gap-2 border border-ink px-5 text-ink hover:bg-ink hover:text-paper"
                      onClick={() => setConfirmReset(true)}
                    >
                      <RotateCcw className="size-4" aria-hidden />
                      Begin again
                    </button>
                  ) : null}
                </div>
              </footer>
            </article>
          )}
        </main>
        <aside className="md:w-64 md:shrink-0">
          <Ledger
            echoes={echoes}
            seals={seals}
            onOpen={setSlip}
            started={!onCover}
            musicOn={musicOn}
            onMusic={() => void toggleMusic()}
            onArchives={() => {
              setScreening(false);
              setArchives(true);
            }}
            onScreening={openScreening}
          />
        </aside>
      </div>

      {slip ? <Slip id={slip} onClose={() => setSlip(null)} /> : null}
      {personId && PEOPLE[personId] ? (
        <PersonCard person={PEOPLE[personId]} onClose={() => setPersonId(null)} />
      ) : null}
      {confirmReset ? (
        <Confirm
          onCancel={() => setConfirmReset(false)}
          onYes={() => {
            restart();
            setConfirmReset(false);
            setSlip(null);
          }}
        />
      ) : null}
    </div>
  );
}

function Archives({
  onBack,
  onPerson,
  seals,
  onSeal,
  onScreen,
}: {
  onBack: () => void;
  onPerson: (id: string) => void;
  seals: string[];
  onSeal: (id: string) => void;
  onScreen: () => void;
}) {
  const order = ["unnamed", "writer", "richard", "pale", "slow", "figure", "tide", "younger"];
  const people = order.map((id) => PEOPLE[id]).filter(Boolean);
  const seen = new Set<string>();
  const plates = Object.values(PLATES).filter((plate) => {
    if (seen.has(plate.src)) return false;
    seen.add(plate.src);
    return true;
  });

  return (
    <section className="paper px-6 py-8 sm:px-10 sm:py-12">
      <button type="button" className="min-h-11 text-sm text-ink-soft hover:text-ink" onClick={onBack}>
        Back to the diary
      </button>
      <p className="font-display mt-6 text-sm tracking-[0.28em] text-ember uppercase">Kept off the open page</p>
      <h1 className="font-display mt-2 text-5xl leading-none font-medium text-ink sm:text-6xl">Forbidden Archives</h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        The scenes, the portraits, and the plates are filed here. Press play on a scene. It will not start itself.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {SCENES.map((scene) => (
          <li key={scene.id}>
            <button type="button" className="w-full text-left" onClick={onScreen}>
              <img src={scene.poster} alt={scene.title} className="plate-wrong aspect-video w-full border border-rule object-cover" />
              <span className="mt-2 block font-display text-lg leading-tight">{scene.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <h2 className="font-display mt-10 text-3xl">People</h2>
      <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {people.map((person) => (
          <li key={person.id}>
            <button type="button" className="w-full text-left" onClick={() => onPerson(person.id)}>
              <HorrorPortrait person={person} large />
              <span className="mt-2 block font-display text-lg leading-tight">{person.name}</span>
              <span className="block text-sm text-ink-soft">{person.turn}</span>
            </button>
          </li>
        ))}
      </ul>
      <h2 className="font-display mt-12 text-3xl">Plates</h2>
      <ul className="mt-4 space-y-8">
        {plates.map((plate) => (
          <li key={plate.src}>
            <img src={plate.src} alt={plate.alt} className="plate-wrong aspect-video w-full border border-rule object-cover" />
            <p className="mt-2 text-sm text-ink-soft">{plate.alt}</p>
          </li>
        ))}
      </ul>
      <h2 className="font-display mt-12 text-3xl">Sealed pages</h2>
      {seals.length === 0 ? (
        <p className="mt-3 text-ink-soft">None have opened. A choice in the diary unseals them into this room.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {seals.map((id) => (
            <li key={id}>
              <button type="button" className="min-h-11 text-left font-display text-xl underline decoration-rule" onClick={() => onSeal(id)}>
                {SEALS[id]?.title ?? id}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Screening({ onBack }: { onBack: () => void }) {
  const [current, setCurrent] = useState<Scene>(SCENES[0]);
  return (
    <section className="paper px-6 py-8 sm:px-10 sm:py-12">
      <button type="button" className="min-h-11 text-sm text-ink-soft hover:text-ink" onClick={onBack}>
        Back to the diary
      </button>
      <p className="font-display mt-6 text-sm tracking-[0.28em] text-ember uppercase">Original score</p>
      <h1 className="font-display mt-2 text-5xl leading-none font-medium text-ink sm:text-6xl">Screening room</h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        Three scenes and the photographs they were made from. Press play. Nothing starts by itself. The three hours is one
        cut, in order. It does not branch.
      </p>
      <video
        key={current.src}
        className="mt-8 aspect-video w-full border border-rule bg-night"
        controls
        playsInline
        preload="metadata"
        poster={current.poster}
      >
        <source src={current.src} type="video/mp4" />
      </video>
      <h2 className="font-display mt-4 text-3xl">{current.title}</h2>
      <p className="mt-2 text-ink-soft">{current.line}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {SCENES.map((scene) => (
          <li key={scene.id}>
            <button
              type="button"
              className={`w-full border p-2 text-left ${current.id === scene.id ? "border-ember" : "border-rule"}`}
              onClick={() => setCurrent(scene)}
            >
              <img src={scene.poster} alt={scene.title} className="plate-wrong aspect-video w-full object-cover" />
              <span className="mt-2 block font-display text-lg leading-tight">{scene.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="mt-6 min-h-12 border border-ink px-5 text-left font-display text-lg hover:bg-ink hover:text-paper"
        onClick={() => setCurrent(REEL)}
      >
        Play the three hours
      </button>
    </section>
  );
}

const PAINTING_PAGES = new Set(["hall", "grin", "painting-ask", "after-richard", "after-child", "after-answer"]);

function WatchingPainting() {
  return <PaintingFilm src="/diary/cinema/scare.mp4" poster="/diary/cinema/scare.jpg" line="It is watching the page." />;
}

function TurnedPainting() {
  return <PaintingFilm src="/diary/cinema/turned.mp4" poster="/diary/grin.jpg" line="It turned because you wrote." />;
}

function PaintingFilm({ src, poster, line }: { src: string; poster: string; line: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    void video.play();
  }, [src]);
  return (
    <div className="mb-8">
      <video ref={ref} className="plate-wrong aspect-video w-full border border-rule bg-night" autoPlay muted loop playsInline poster={poster}>
        <source src={src} type="video/mp4" />
      </video>
      <p className="mt-2 font-display text-lg text-ember">{line}</p>
    </div>
  );
}

function Kept({
  choices,
  pageId,
  onSeal,
}: {
  choices: Record<string, string>;
  pageId: string;
  onSeal: (id: string) => void;
}) {
  const choice = causeOf(pageId, choices);
  if (!choice) return null;
  return (
    <div className="mb-8 border-l-2 border-ember pl-4">
      <p className="font-display text-sm tracking-[0.2em] text-ember uppercase">What the page kept</p>
      <p className="mt-2 font-display text-xl leading-snug">{choice.label}</p>
      <p className="mt-2 text-ink">{costOf(choice)}.</p>
      {choice.seal ? (
        <button type="button" className="mt-3 min-h-11 text-left text-ember underline" onClick={() => onSeal(choice.seal!)}>
          Read the sealed page
        </button>
      ) : null}
    </div>
  );
}

function HallPainting() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [heard, setHeard] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play();
  }, []);

  function hear() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    void video.play();
    setHeard(true);
  }

  return (
    <div className="mb-8">
      <video
        ref={videoRef}
        className="aspect-video w-full border border-rule bg-night"
        autoPlay
        muted
        loop
        playsInline
        poster="/diary/cinema/scare.jpg"
      >
        <source src="/diary/cinema/scare.mp4?v=2" type="video/mp4" />
      </video>
      <button type="button" className="mt-3 min-h-11 font-display text-lg text-paper" onClick={hear}>
        {heard ? "Don't look away." : "Let it speak."}
      </button>
    </div>
  );
}

function Cover({
  onOpen,
  cast,
  onPerson,
  onArchives,
  onScreening,
}: {
  onOpen: () => void;
  cast: Person[];
  onPerson: (id: string) => void;
  onArchives: () => void;
  onScreening: () => void;
}) {
  return (
    <section className="flex min-h-[70vh] flex-1 flex-col bg-night px-4 py-6 text-paper sm:px-10 sm:py-10">
      <p className="font-display text-sm tracking-[0.32em] text-ember uppercase">The invitation</p>
      <h1 className="font-display mt-3 text-4xl leading-none font-medium sm:text-6xl">The Unbound Diary</h1>
      <p className="mt-3 max-w-lg text-[#b9ad9b]">The faces are already turning. Open one.</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cast.map((person) => (
          <li key={person.id}>
            <button type="button" className="w-full text-left" onClick={() => onPerson(person.id)}>
              <HorrorPortrait person={person} large />
              <span className="mt-2 block font-display text-lg leading-tight text-paper">{person.name}</span>
              <span className="block text-sm leading-tight text-[#b9ad9b]">{person.turn}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          className="inline-flex min-h-12 items-center bg-ember px-6 text-paper"
          onClick={onScreening}
        >
          Screening room
        </button>
        <button
          type="button"
          className="inline-flex min-h-12 items-center border border-paper/40 px-6 text-paper"
          onClick={onArchives}
        >
          Forbidden Archives
        </button>
        <button
          type="button"
          className="inline-flex min-h-12 items-center border border-paper/40 px-6 text-paper"
          onClick={onOpen}
        >
          Open to the first page
        </button>
      </div>
    </section>
  );
}

function HorrorPortrait({ person, large }: { person: Person; large?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    void video.play();
  }, [person.video]);

  return (
    <span className={`horror-frame is-${person.horror} block ${large ? "aspect-video" : "aspect-[3/4]"} w-full`}>
      {person.video ? (
        <video
          ref={ref}
          className="horror-face"
          autoPlay
          muted
          loop
          playsInline
          poster={person.src}
        >
          <source src={person.video} type="video/mp4" />
        </video>
      ) : person.src ? (
        <img src={person.src} alt="" className="horror-face" />
      ) : (
        <span className="horror-blank font-display text-sm leading-tight">No face was given</span>
      )}
      <span className="horror-eyes" aria-hidden />
      <span className="horror-mouth" aria-hidden />
      <span className="horror-water" aria-hidden />
    </span>
  );
}

function CastRow({
  people,
  onPerson,
  dark,
  large,
}: {
  people: Person[];
  onPerson: (id: string) => void;
  dark?: boolean;
  large?: boolean;
}) {
  return (
    <ul className={`mt-4 grid gap-3 pb-1 ${large ? "grid-cols-2 sm:grid-cols-3" : "flex overflow-x-auto"}`}>
      {people.map((person) => (
        <li key={person.id} className={large ? "" : "w-36 shrink-0"}>
          <button type="button" className="w-full text-left" onClick={() => onPerson(person.id)}>
            <HorrorPortrait person={person} large={large} />
            <span className={`mt-2 block font-display text-sm leading-tight ${dark ? "text-paper" : "text-ink"}`}>
              {person.name}
            </span>
            <span className={`block text-xs leading-tight ${dark ? "text-[#b9ad9b]" : "text-ink-soft"}`}>{person.turn}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Ledger({
  echoes,
  seals,
  onOpen,
  started,
  musicOn,
  onMusic,
  onArchives,
  onScreening,
}: {
  echoes: Record<string, number>;
  seals: string[];
  onOpen: (id: string) => void;
  started: boolean;
  musicOn: boolean;
  onMusic: () => void;
  onArchives: () => void;
  onScreening: () => void;
}) {
  return (
    <div className="border border-leather-edge bg-leather px-4 py-5 text-gold-bright">
      <button
        type="button"
        className="mb-3 min-h-11 w-full border border-gold/50 px-3 text-left font-display text-lg text-gold-bright hover:border-gold-bright"
        onClick={onScreening}
      >
        Screening room
      </button>
      <button
        type="button"
        className="mb-5 min-h-11 w-full border border-gold/50 px-3 text-left font-display text-lg text-gold-bright hover:border-gold-bright"
        onClick={onArchives}
      >
        Forbidden Archives
      </button>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-xs tracking-[0.28em] text-gold uppercase">Margin</p>
          <h2 className="font-display mt-1 text-2xl">Echoes</h2>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 border border-gold/40 px-3 text-sm text-gold-bright hover:border-gold-bright"
          onClick={onMusic}
          aria-pressed={musicOn}
        >
          {musicOn ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          {musicOn ? "Silence" : "Music"}
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        {STATS.map((stat) => (
          <li key={stat.key} className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-gold-bright/90">{stat.label}</span>
            <span className="font-display tracking-widest text-gold" aria-label={`${stat.label} ${echoes[stat.key] ?? 0}`}>
              {started ? marks(echoes[stat.key] ?? 0) : "—"}
            </span>
          </li>
        ))}
      </ul>
      <div className="hairline my-5 opacity-40" />
      <p className="font-display text-xs tracking-[0.28em] text-gold uppercase">Sealed pages</p>
      {seals.length === 0 ? (
        <p className="mt-3 flex items-center gap-2 text-sm text-gold/70">
          <Lock className="size-3.5" aria-hidden />
          None have opened.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {seals.map((id) => (
            <li key={id}>
              <button
                type="button"
                className="min-h-11 w-full text-left text-sm text-gold-bright underline decoration-gold/40 underline-offset-4 hover:decoration-gold-bright"
                onClick={() => onOpen(id)}
              >
                {SEALS[id]?.title ?? id}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PersonCard({ person, onClose }: { person: Person; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-night/70 p-4 sm:items-center" role="presentation" onClick={onClose}>
      <div
        className="paper max-h-[92vh] w-full max-w-3xl overflow-y-auto px-6 py-8 sm:px-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="person-title"
        onClick={(event) => event.stopPropagation()}
      >
        {person.src || person.horror === "blank" ? (
          <div className="mb-5">
            <HorrorPortrait person={person} large />
          </div>
        ) : null}
        <p className="font-display text-xs tracking-[0.28em] text-ember uppercase">On this page</p>
        <h2 id="person-title" className="font-display mt-2 text-3xl">
          {person.name}
        </h2>
        <p className="mt-5 leading-relaxed">{person.line}</p>
        <p className="mt-4 leading-relaxed text-ember">{person.turn}</p>
        <button type="button" className="mt-8 min-h-11 bg-ink px-5 text-paper" onClick={onClose}>
          Close the margin
        </button>
      </div>
    </div>
  );
}

function Slip({ id, onClose }: { id: string; onClose: () => void }) {
  const seal = SEALS[id];
  if (!seal) return null;
  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-night/70 p-4 sm:items-center" role="presentation" onClick={onClose}>
      <div
        className="paper w-full max-w-lg px-6 py-8 sm:px-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="seal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="font-display text-xs tracking-[0.28em] text-ember uppercase">Unlocked</p>
        <h2 id="seal-title" className="font-display mt-2 text-3xl">
          {seal.title}
        </h2>
        <p className="mt-5 leading-relaxed">{seal.body}</p>
        <button type="button" className="mt-8 min-h-11 bg-ink px-5 text-paper" onClick={onClose}>
          Return it to the margin
        </button>
      </div>
    </div>
  );
}

function Confirm({ onCancel, onYes }: { onCancel: () => void; onYes: () => void }) {
  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-night/70 p-4 sm:items-center" role="presentation">
      <div className="paper w-full max-w-md px-6 py-8" role="dialog" aria-modal="true" aria-labelledby="reset-title">
        <h2 id="reset-title" className="font-display text-3xl">
          Begin again?
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          The echoes, the sealed pages, and the path you wrote will be cleared from this diary.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="min-h-11 bg-ember px-5 text-paper" onClick={onYes}>
            Clear the diary
          </button>
          <button type="button" className="min-h-11 border border-ink px-5" onClick={onCancel}>
            Keep it
          </button>
        </div>
      </div>
    </div>
  );
}
