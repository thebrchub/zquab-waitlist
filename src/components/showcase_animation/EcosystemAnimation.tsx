"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  Flame,
  Lock,
  Mic,
  Radio,
  RefreshCw,
  Sparkles,
  User,
  Users,
  Zap,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Claymorphic design tokens (zero glassmorphism)                            */
/* -------------------------------------------------------------------------- */

const RAISED =
  "shadow-[5px_5px_14px_rgba(0,0,0,0.32),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-1px_-1px_3px_rgba(0,0,0,0.2)]";
const INSET =
  "shadow-[inset_3px_3px_7px_rgba(0,0,0,0.42),inset_-2px_-2px_5px_rgba(255,255,255,0.025)]";
const SURFACE = `bg-[var(--card)] border border-[var(--border-color)] ${RAISED}`;

const POP = { type: "spring", stiffness: 440, damping: 24, mass: 0.65 } as const;
const GLIDE = { type: "spring", stiffness: 210, damping: 22, mass: 0.85 } as const;

/* -------------------------------------------------------------------------- */
/*  Timeline engine                                                           */
/* -------------------------------------------------------------------------- */

type SceneConfig = {
  marks: readonly number[];
  loop: number;
  still: number;
};

type SceneProps = { active: boolean; reduce: boolean };

const LIVE: SceneConfig = { marks: [0, 500, 1250, 2050, 2850, 3650], loop: 4700, still: 4 };
const CHAT: SceneConfig = { marks: [0, 480, 1400, 2200, 2950, 3850], loop: 4600, still: 4 };
const STUDIO: SceneConfig = { marks: [0, 550, 1300, 2100, 2900, 3750], loop: 4650, still: 4 };
const CIRCLE: SceneConfig = { marks: [0, 500, 1200, 1950, 2750, 3600], loop: 4500, still: 4 };

function useScene(cfg: SceneConfig, active: boolean, reduce: boolean) {
  const [animatedStage, setStage] = useState(0);

  useEffect(() => {
    if (reduce || !active) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      timers.length = 0;
      setStage(0);
      for (let i = 1; i < cfg.marks.length; i++) {
        timers.push(setTimeout(() => setStage(i), cfg.marks[i]));
      }
      timers.push(setTimeout(run, cfg.loop));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [cfg, active, reduce]);

  return reduce ? cfg.still : animatedStage;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref as RefObject<T>, size] as const;
}

/* -------------------------------------------------------------------------- */
/*  Root                                                                      */
/* -------------------------------------------------------------------------- */

export default function EcosystemAnimation({ id }: { id: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.1 });
  const reduce = !!useReducedMotion();

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-transparent"
    >
      {id === 1 && <LivePresence active={inView} reduce={reduce} />}
      {id === 3 && <SerendipityChat active={inView} reduce={reduce} />}
      {id === 4 && <CreatorStage active={inView} reduce={reduce} />}
      {id === 5 && <InnerCircles active={inView} reduce={reduce} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  1 — Live Presence (Real-time room pulse & spark flight)                   */
/* -------------------------------------------------------------------------- */

const TONE = {
  blue: "from-[#3B82F6] to-indigo-400",
  orange: "from-[#F46B2C] to-amber-400",
  emerald: "from-emerald-400 to-sky-400",
} as const;

type FeedEntry = {
  id: string;
  at: number;
  tone?: keyof typeof TONE;
  lines?: string[];
  spark?: boolean;
};

const LIVE_FEED: FeedEntry[] = [
  { id: "m1", at: 1, tone: "blue", lines: ["76%", "44%"] },
  { id: "m2", at: 2, tone: "orange", lines: ["90%"] },
  { id: "sp", at: 3, spark: true },
  { id: "m3", at: 4, tone: "emerald", lines: ["68%", "40%"] },
];

function LivePresence({ active, reduce }: SceneProps) {
  const stage = useScene(LIVE, active, reduce);
  const [panelRef, { w, h }] = useSize<HTMLDivElement>();

  const sparkActive = stage === 3 || stage === 4;
  const crowd = stage >= 3 ? "1.4k" : stage >= 1 ? "1.2k" : "980";
  const feed = LIVE_FEED.filter((m) => m.at <= stage).slice(-3);

  return (
    <div className="absolute inset-0 flex gap-3 p-3 sm:gap-4 sm:p-4">
      {/* Stage well */}
      <div
        ref={panelRef}
        className={`relative min-w-0 flex-1 overflow-hidden rounded-[1.25rem] ${SURFACE}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(90%_100%_at_25%_0%,rgba(59,130,246,0.22),transparent_60%),radial-gradient(70%_80%_at_100%_100%,rgba(244,107,44,0.14),transparent_65%)]" />

        {/* Solid clay ON AIR badge */}
        <div className="absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5 rounded-full border border-red-500/35 bg-[#241316] px-2.5 py-1 shadow-[2px_2px_6px_rgba(0,0,0,0.35),inset_1px_1px_1px_rgba(255,255,255,0.08)]">
          <span className="relative flex h-1.5 w-1.5">
            <motion.span
              className="absolute inset-0 rounded-full bg-red-500"
              animate={reduce ? undefined : { scale: [1, 2.8], opacity: [0.7, 0] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
            />
            <span className="relative h-1.5 w-1.5 rounded-full bg-red-500" />
          </span>
          <span className="text-[8px] font-bold leading-none tracking-wider text-red-400 sm:text-[9px]">
            ON AIR
          </span>
        </div>

        {/* Crowd ticker */}
        <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--background)] px-2.5 py-1 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.4)]">
          <Users className="h-3 w-3 text-[#70A9FF]" />
          <span className="relative inline-flex h-3 items-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={crowd}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={POP}
                className="block text-[10px] font-semibold leading-3 tabular-nums text-[var(--text-main)]"
              >
                {crowd}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        {/* Center host avatar with concentric sonar rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex aspect-square h-[42%] items-center justify-center">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute inset-0 rounded-full border border-[#3B82F6]/35"
                initial={{ scale: 1, opacity: 0 }}
                animate={reduce ? undefined : { scale: [1, 1.75], opacity: [0.45, 0] }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.85,
                }}
              />
            ))}
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={POP}
              className="h-full w-full rounded-full bg-gradient-to-tr from-[#3B82F6] to-[#F46B2C] p-[2px] shadow-[0_6px_18px_rgba(0,0,0,0.4)]"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--card)]">
                <Radio className="h-[44%] w-[44%] text-[var(--text-main)]" />
              </div>
            </motion.div>

            {/* Equalizer bars */}
            <div className="absolute -bottom-3.5 left-1/2 flex -translate-x-1/2 items-end gap-[3px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span
                  key={i}
                  className="h-2.5 w-[3px] origin-bottom rounded-full bg-[#70A9FF]"
                  animate={
                    reduce
                      ? { scaleY: 0.6 }
                      : { scaleY: [0.3, 1, 0.45, 0.92, 0.3] }
                  }
                  transition={{
                    duration: 1.05,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.11,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-2.5 left-2.5 flex flex-col gap-1">
          <span className="h-1.5 w-16 rounded-full bg-[var(--text-muted)] opacity-40" />
          <span className="h-1 w-10 rounded-full bg-[var(--border-color)]" />
        </div>

        {w > 0 && (
          <AnimatePresence>
            {sparkActive && <SparkFlight key="spark" w={w} h={h} />}
          </AnimatePresence>
        )}
      </div>

      {/* Live stream pulse column */}
      <div
        className={`flex w-[36%] min-w-0 flex-col gap-2 overflow-hidden rounded-[1.25rem] p-2 sm:p-2.5 ${SURFACE}`}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="h-1.5 w-10 rounded-full bg-[var(--border-color)]" />
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            {feed.map((m) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } }}
                transition={POP}
              >
                {m.spark ? (
                  <SparkEvent />
                ) : (
                  <FeedBubble tone={m.tone!} lines={m.lines!} />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div
          className={`flex h-5 shrink-0 items-center rounded-full bg-[var(--background)] pl-2 pr-0.5 sm:h-6 ${INSET}`}
        >
          <span className="h-1 w-10 rounded-full bg-[var(--border-color)]" />
          <span className="ml-auto flex h-4 w-4 items-center justify-center rounded-full bg-[#F46B2C] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.3)] sm:h-5 sm:w-5">
            <Flame className="h-2.5 w-2.5 text-white" />
          </span>
        </div>
      </div>
    </div>
  );
}

function FeedBubble({ tone, lines }: { tone: keyof typeof TONE; lines: string[] }) {
  return (
    <div className="flex items-start gap-1.5">
      <span
        className={`mt-0.5 h-4 w-4 shrink-0 rounded-full bg-gradient-to-tr sm:h-5 sm:w-5 ${TONE[tone]}`}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-xl rounded-tl-sm border border-[var(--border-color)] bg-[var(--background)] px-1.5 py-1.5">
        {lines.map((width, i) => (
          <span
            key={i}
            className="h-1 rounded-full bg-[var(--text-muted)] opacity-40"
            style={{ width }}
          />
        ))}
      </div>
    </div>
  );
}

function SparkEvent() {
  return (
    <div className="flex items-center gap-1.5 rounded-xl border border-[#F46B2C]/35 bg-[#291811] px-1.5 py-1">
      <Flame className="h-3 w-3 shrink-0 text-[#ff9b6d]" />
      <span className="h-1 w-[48%] rounded-full bg-[#ff9b6d]/65" />
    </div>
  );
}

function SparkFlight({ w, h }: { w: number; h: number }) {
  const xs = [w * 0.28, w * 0.52, w * 0.76];
  const ys = [h * 0.84, h * 0.45, h * 0.2];
  const T = 1.55;

  const path = (delay: number, peak: number) => ({
    initial: { x: xs[0], y: ys[0], opacity: 0 },
    animate: { x: xs, y: ys, opacity: [0, peak, peak, 0] },
    transition: {
      x: { duration: T, ease: "easeInOut" as const, times: [0, 0.5, 1], delay },
      y: { duration: T, ease: "easeOut" as const, times: [0, 0.5, 1], delay },
      opacity: { duration: T, times: [0, 0.12, 0.8, 1], delay },
    },
  });

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-20"
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
    >
      {[
        { size: 6, delay: 0.09, peak: 0.6 },
        { size: 5, delay: 0.18, peak: 0.42 },
        { size: 4, delay: 0.27, peak: 0.25 },
      ].map(({ size, delay, peak }) => (
        <motion.span
          key={size}
          className="absolute left-0 top-0 rounded-full bg-[#F46B2C]"
          style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
          {...path(delay, peak)}
        />
      ))}

      <motion.div className="absolute left-0 top-0" {...path(0, 1)}>
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={POP}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#F46B2C]/55 bg-[#291811] shadow-[0_6px_18px_rgba(244,107,44,0.35),inset_1px_1px_2px_rgba(255,255,255,0.18)] sm:h-11 sm:w-11"
          >
            <Flame className="relative h-5 w-5 text-[#ff9b6d]" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  4 — Creator Stage (Voice waveform, spotlight moments, rising momentum)    */
/* -------------------------------------------------------------------------- */

function CreatorStage({ active, reduce }: SceneProps) {
  const stage = useScene(STUDIO, active, reduce);
  const pulseScore = stage >= 3 ? "98%" : stage >= 1 ? "84%" : "72%";

  return (
    <div className="absolute inset-0 flex gap-3 p-3 sm:gap-4 sm:p-4">
      {/* Main creator console */}
      <div
        className={`relative flex min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[1.25rem] p-3 ${SURFACE}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(95%_85%_at_20%_0%,rgba(244,107,44,0.22),transparent_60%),radial-gradient(80%_90%_at_90%_100%,rgba(40,120,240,0.18),transparent_65%)]" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#F46B2C]/35 bg-[#291811] px-2.5 py-0.5 text-[8px] font-bold tracking-wider text-[#ff9b6d] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.08)] sm:text-[9px]">
            <Mic className="h-2.5 w-2.5" />
            STAGE
          </span>

          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--background)] px-2.5 py-0.5 text-[9px] font-semibold tabular-nums text-[var(--text-main)] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.4)]">
            <Zap className="h-2.5 w-2.5 text-[#F46B2C]" />
            {pulseScore}
          </span>
        </div>

        {/* Center microphone medallion + dynamic spectrum */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F46B2C]/40 bg-[#261712] shadow-[5px_5px_12px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.12)] sm:h-14 sm:w-14">
            {stage >= 2 && (
              <motion.span
                className="absolute inset-0 rounded-2xl border border-[#F46B2C]/55"
                initial={{ scale: 1, opacity: 0.65 }}
                animate={reduce ? undefined : { scale: 1.32, opacity: 0 }}
                transition={{ duration: 1.05, ease: "easeOut" }}
              />
            )}
            <Mic className="h-5 w-5 text-[#ff9b6d] sm:h-6 sm:w-6" />
          </div>

          <div className="mt-2.5 flex items-end gap-1">
            {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
              <motion.span
                key={bar}
                className="w-1 origin-bottom rounded-full bg-gradient-to-t from-[#F46B2C] to-[#70A9FF]"
                style={{ height: 13 }}
                animate={
                  reduce || stage < 1
                    ? { scaleY: 0.4 }
                    : { scaleY: [0.3, 1, 0.5, 0.92, 0.35] }
                }
                transition={{
                  duration: 0.95,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: bar * 0.08,
                }}
              />
            ))}
          </div>
        </div>

        {/* Spotlight moment bar */}
        <div
          className={`relative z-10 flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--background)] px-2.5 py-1.5 ${INSET}`}
        >
          <span className="h-1.5 w-20 rounded-full bg-[var(--text-muted)] opacity-45" />
          <motion.span
            animate={{ scale: stage >= 3 ? [1, 1.14, 1] : 1 }}
            transition={POP}
            className="rounded-full border border-[#F46B2C]/35 bg-[#291811] px-2 py-0.5 text-[8px] font-bold tracking-wider text-[#ff9b6d]"
          >
            SPOTLIGHT
          </motion.span>
        </div>
      </div>

      {/* Right column: audience signal cards */}
      <div
        className={`flex w-[36%] min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-[1.25rem] p-2.5 ${SURFACE}`}
      >
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-[#70A9FF]" />
          <span className="h-1.5 w-11 rounded-full bg-[var(--border-color)]" />
        </div>

        <div className="flex flex-1 flex-col justify-end gap-1.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {stage >= 1 && (
              <motion.div
                key="sig-1"
                layout
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                transition={POP}
                className="flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--background)] px-2 py-1.5"
              >
                <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-gradient-to-tr from-[#2878F0] to-sky-400" />
                <span className="h-1 w-full rounded-full bg-[var(--text-muted)] opacity-40" />
              </motion.div>
            )}

            {stage >= 2 && (
              <motion.div
                key="sig-2"
                layout
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                transition={POP}
                className="flex items-center gap-1.5 rounded-xl border border-[#F46B2C]/35 bg-[#291811] px-2 py-1.5"
              >
                <Zap className="h-3 w-3 shrink-0 text-[#ff9b6d]" />
                <span className="h-1 w-3/4 rounded-full bg-[#ff9b6d]/65" />
              </motion.div>
            )}

            {stage >= 4 && (
              <motion.div
                key="sig-3"
                layout
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                transition={POP}
                className="flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--background)] px-2 py-1.5"
              >
                <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-gradient-to-tr from-[#F46B2C] to-amber-400" />
                <span className="h-1 w-2/3 rounded-full bg-[var(--text-muted)] opacity-40" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className={`h-5 w-full rounded-full bg-[var(--background)] ${INSET}`} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  5 — Inner Circles (Creator-hosted intimate group gravity)                 */
/* -------------------------------------------------------------------------- */

function InnerCircles({ active, reduce }: SceneProps) {
  const stage = useScene(CIRCLE, active, reduce);
  const nodes = [0, 1, 2, 3];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-3 sm:p-4">
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.25rem] p-3.5 ${SURFACE}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_50%,rgba(40,120,240,0.14),transparent_70%)]" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[9px] font-bold tracking-[0.16em] text-[#70A9FF]">
            INNER CIRCLE
          </span>
          <span className="rounded-full border border-[var(--border-color)] bg-[var(--background)] px-2.5 py-0.5 text-[9px] font-semibold tabular-nums text-[var(--text-muted)] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.4)]">
            {stage >= 3 ? "5 / 5" : stage >= 1 ? "3 / 5" : "1 / 5"}
          </span>
        </div>

        {/* Host medallion + orbiting member nodes */}
        <div className="relative z-10 my-auto flex items-center justify-center gap-3.5 sm:gap-5">
          {/* Host */}
          <div className="relative flex flex-col items-center gap-1">
            <motion.div
              animate={reduce ? undefined : { scale: stage >= 3 ? [1, 1.07, 1] : 1 }}
              transition={POP}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F46B2C] bg-[#291811] shadow-[0_6px_18px_rgba(244,107,44,0.28),inset_1px_1px_2px_rgba(255,255,255,0.15)]"
            >
              <User className="h-5 w-5 text-[#ff9b6d]" />
            </motion.div>
            <span className="rounded-full border border-[#F46B2C]/35 bg-[#291811] px-2 py-0.5 text-[8px] font-bold tracking-wider text-[#ff9b6d]">
              LEAD
            </span>
          </div>

          {/* Animated connector bridge */}
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]"
                animate={
                  reduce
                    ? { opacity: 0.7 }
                    : {
                        opacity: stage >= 1 ? [0.25, 1, 0.25] : 0.2,
                        scale: stage >= 1 ? [0.85, 1.25, 0.85] : 0.85,
                      }
                }
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: dot * 0.18,
                }}
              />
            ))}
          </div>

          {/* Circle members */}
          <div className="grid grid-cols-2 gap-2.5">
            {nodes.map((node, idx) => {
              const activeNode = stage > idx;
              return (
                <motion.div
                  key={node}
                  animate={{
                    scale: activeNode ? 1 : 0.9,
                    opacity: activeNode ? 1 : 0.35,
                  }}
                  transition={POP}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ${
                    activeNode
                      ? "border-[#2878F0]/50 bg-[#162640] text-[#70A9FF] shadow-[3px_3px_8px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.12)]"
                      : "border-dashed border-[var(--border-color)] bg-[var(--background)] text-[var(--text-muted)]"
                  }`}
                >
                  <User className="h-4 w-4" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Energy meter */}
        <div className="relative z-10 flex items-center gap-2">
          <div className={`h-2 flex-1 overflow-hidden rounded-full bg-[var(--background)] ${INSET}`}>
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#2878F0] to-[#F46B2C]"
              initial={false}
              animate={{
                width: reduce ? "80%" : `${Math.min(100, (stage + 1) * 20)}%`,
              }}
              transition={GLIDE}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3 — Serendipity (Instant anonymous 1-on-1 spark)                          */
/* -------------------------------------------------------------------------- */

const PEER_TONES = [
  "from-indigo-500/30 to-purple-500/30",
  "from-emerald-500/30 to-sky-500/30",
  "from-amber-500/30 to-rose-500/30",
];

function SerendipityChat({ active, reduce }: SceneProps) {
  const stage = useScene(CHAT, active, reduce);
  const next = useAnimationControls();
  const [peer, setPeer] = useState(0);

  useEffect(() => {
    if (stage === 5) {
      const peerTimer = window.setTimeout(() => setPeer((p) => p + 1), 0);
      next.start({
        rotate: 360,
        scale: [1, 0.86, 1],
        transition: {
          rotate: { duration: 0.7, ease: "easeInOut" },
          scale: { duration: 0.35 },
        },
      });
      return () => window.clearTimeout(peerTimer);
    } else if (stage === 0) {
      next.set({ rotate: 0, scale: 1 });
    }
  }, [stage, next]);

  const showTyping = stage === 1;
  const showIncoming = stage >= 2 && stage < 5;
  const showOutgoing = stage >= 4 && stage < 5;

  const exit = {
    opacity: 0,
    y: -14,
    scale: 0.94,
    transition: { duration: 0.28, ease: "easeIn" },
  } as const;

  return (
    <div className="absolute inset-0 flex justify-center p-3 sm:p-4">
      <div className="flex h-full w-full max-w-[28rem] flex-col gap-2 sm:gap-3">
        {/* Header */}
        <div className="flex items-center gap-2">
          <motion.div
            key={peer}
            initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={POP}
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] bg-gradient-to-br sm:h-7 sm:w-7 ${PEER_TONES[peer % PEER_TONES.length]} ${RAISED}`}
          >
            <User className="h-3 w-3 text-[var(--text-muted)] sm:h-3.5 sm:w-3.5" />
          </motion.div>
          <div className="flex flex-col gap-1">
            <span className="h-1.5 w-14 rounded-full bg-[var(--border-color)]" />
            <span className="h-1 w-8 rounded-full bg-[var(--border-color)] opacity-60" />
          </div>
          <div className="ml-auto flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--background)] px-2 py-0.5 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.4)]">
            <Lock className="h-2.5 w-2.5 text-emerald-400" />
            <span className="text-[8px] font-medium leading-none text-[var(--text-muted)] sm:text-[9px]">
              Private
            </span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden sm:gap-2">
          <AnimatePresence mode="popLayout">
            {showTyping && (
              <motion.div
                key="typing"
                layout
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
                transition={POP}
                style={{ transformOrigin: "bottom left" }}
                className={`flex items-center gap-1 self-start rounded-2xl rounded-bl-md border border-[var(--border-color)] bg-[var(--card)] px-2.5 py-2.5 ${RAISED}`}
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1 w-1 rounded-full bg-[var(--text-muted)]"
                    animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.15,
                    }}
                  />
                ))}
              </motion.div>
            )}

            {showIncoming && (
              <motion.div
                key="incoming"
                layout
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ ...exit, transition: { duration: 0.28, ease: "easeIn", delay: 0.05 } }}
                transition={POP}
                style={{ transformOrigin: "bottom left" }}
                className={`flex w-[62%] flex-col gap-1.5 self-start rounded-2xl rounded-bl-md border border-[var(--border-color)] bg-[var(--card)] px-2.5 py-2 ${RAISED}`}
              >
                <span className="h-1.5 w-[88%] rounded-full bg-[var(--text-muted)] opacity-40" />
                <span className="h-1.5 w-[56%] rounded-full bg-[var(--text-muted)] opacity-40" />
              </motion.div>
            )}

            {showOutgoing && (
              <motion.div
                key="outgoing"
                layout
                initial={{ opacity: 0, x: 18, y: 8, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={exit}
                transition={POP}
                style={{ transformOrigin: "bottom right" }}
                className="flex w-[54%] flex-col items-end gap-1.5 self-end rounded-2xl rounded-br-md bg-[#2878F0] px-2.5 py-2 shadow-[4px_5px_12px_rgba(37,99,235,0.32),inset_1px_1px_2px_rgba(255,255,255,0.28)]"
              >
                <span className="h-1.5 w-[92%] rounded-full bg-white opacity-75" />
                <span className="h-1.5 w-[48%] rounded-full bg-white opacity-75" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Composer */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            className={`flex h-7 flex-1 items-center rounded-full bg-[var(--background)] px-3 sm:h-8 ${INSET}`}
          >
            <motion.span
              className="h-1.5 rounded-full bg-[var(--text-muted)] opacity-50"
              initial={false}
              animate={{ width: stage === 3 ? "58%" : "0%" }}
              transition={stage === 3 ? { duration: 0.65, ease: "easeOut" } : { duration: 0.12 }}
            />
          </div>

          <div className="relative shrink-0">
            {stage === 5 && (
              <motion.span
                className="absolute inset-0 rounded-full border border-[#F46B2C]/65"
                initial={{ scale: 1, opacity: 0.7 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            )}
            <motion.div
              animate={next}
              className={`flex h-7 w-7 items-center justify-center rounded-full sm:h-8 sm:w-8 ${SURFACE}`}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 transition-colors duration-200 ${
                  stage === 5 ? "text-[#F46B2C]" : "text-[var(--text-muted)]"
                }`}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}