"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, RotateCcw, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/use-wallet";
import { fetchAvatarProfile } from "@/lib/circles";
import { DECK, type Avatar } from "@/lib/deck";
import { AvatarCard } from "@/components/game/AvatarCard";

type Phase = "ready" | "playing" | "revealed" | "over";
type Guess = "higher" | "lower";

const BEST_KEY = "hlc:best";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function HigherLowerGame() {
  const { address, isConnected } = useWallet();
  const [order, setOrder] = useState<Avatar[]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [lastGuessCorrect, setLastGuessCorrect] = useState<boolean | null>(null);
  const [playerCard, setPlayerCard] = useState<Avatar | null>(null);

  useEffect(() => {
    // Load the persisted best score after mount (avoids SSR/localStorage mismatch).
    const id = requestAnimationFrame(() => {
      const stored = Number(localStorage.getItem(BEST_KEY) || 0);
      if (Number.isFinite(stored) && stored > 0) setBest(stored);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Fold the connected user's own avatar into the deck as a bonus card.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!address) {
        if (!cancelled) setPlayerCard(null);
        return;
      }
      const p = await fetchAvatarProfile(address);
      if (cancelled || !p) return;
      setPlayerCard({
        address,
        name: p.name === "You" ? "You" : `${p.name} (you)`,
        trustedBy: p.trustedBy,
        cid: p.cid,
        kind: "human",
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [address]);

  const buildOrder = useCallback(() => {
    const cards = playerCard ? [...DECK, playerCard] : DECK;
    return shuffle(cards);
  }, [playerCard]);

  const start = useCallback(() => {
    setOrder(buildOrder());
    setIndex(0);
    setScore(0);
    setPhase("playing");
    setLastGuessCorrect(null);
  }, [buildOrder]);

  const left = order[index];
  const right = order[index + 1];

  const guess = useCallback(
    (choice: Guess) => {
      if (phase !== "playing" || !left || !right) return;
      const correct =
        choice === "higher"
          ? right.trustedBy >= left.trustedBy
          : right.trustedBy <= left.trustedBy;
      setLastGuessCorrect(correct);
      setPhase("revealed");

      if (correct) {
        const next = score + 1;
        setScore(next);
        if (next > best) {
          setBest(next);
          localStorage.setItem(BEST_KEY, String(next));
        }
      }
    },
    [phase, left, right, score, best],
  );

  // After a correct guess, advance to the next pair; after a wrong one, end.
  const advance = useCallback(() => {
    if (lastGuessCorrect === false) {
      setPhase("over");
      return;
    }
    let nextOrder = order;
    let nextIndex = index + 1;
    // Reshuffle and continue endlessly when the deck runs out.
    if (nextIndex + 1 >= order.length) {
      const reshuffled = buildOrder();
      // Keep the current "right" as the new "left" for continuity.
      nextOrder = [right, ...reshuffled.filter((a) => a.address !== right.address)];
      nextIndex = 0;
      setOrder(nextOrder);
    }
    setIndex(nextIndex);
    setPhase("playing");
    setLastGuessCorrect(null);
  }, [lastGuessCorrect, order, index, right, buildOrder]);

  const deckSize = useMemo(() => DECK.length + (playerCard ? 1 : 0), [playerCard]);

  if (phase === "ready") {
    return (
      <StartScreen
        best={best}
        deckSize={deckSize}
        isConnected={isConnected}
        onStart={start}
      />
    );
  }

  if (phase === "over") {
    return (
      <GameOver
        score={score}
        best={best}
        left={left}
        right={right}
        onRestart={start}
      />
    );
  }

  if (!left || !right) return null;

  const revealed = phase === "revealed";

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
      <ScoreBar score={score} best={best} />

      <div className="relative overflow-hidden rounded-2xl shadow-xl">
        <div className="grid grid-cols-2">
          <div className="bg-gradient-to-br from-violet-600 to-violet-800">
            <AvatarCard avatar={left} revealed animate={false} />
          </div>
          <div className="bg-gradient-to-br from-sky-600 to-sky-800">
            <AvatarCard avatar={right} revealed={revealed} animate />
          </div>
        </div>

        {/* Center VS badge */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="flex size-12 items-center justify-center rounded-full border-4 border-white bg-foreground text-sm font-bold text-background shadow-lg">
            VS
          </div>
        </div>
      </div>

      <div className="flex min-h-[3.25rem] items-center justify-center">
        {!revealed ? (
          <div className="flex w-full max-w-md gap-3">
            <Button
              size="lg"
              className="h-14 flex-1 bg-emerald-600 text-base font-semibold hover:bg-emerald-700"
              onClick={() => guess("higher")}
            >
              <ArrowUp className="mr-1 size-5" /> More
            </Button>
            <Button
              size="lg"
              className="h-14 flex-1 bg-rose-600 text-base font-semibold hover:bg-rose-700"
              onClick={() => guess("lower")}
            >
              <ArrowDown className="mr-1 size-5" /> Fewer
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <p
              className={`text-lg font-bold ${
                lastGuessCorrect ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {lastGuessCorrect ? "Correct!" : "Wrong!"}
            </p>
            <Button size="lg" onClick={advance}>
              {lastGuessCorrect ? "Next →" : "See result"}
            </Button>
          </div>
        )}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Does <span className="font-semibold text-foreground">{right.name}</span> have more
        or fewer trusters than{" "}
        <span className="font-semibold text-foreground">{left.name}</span>?
      </p>
    </div>
  );
}

function ScoreBar({ score, best }: { score: number; best: number }) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-card px-4 py-2.5">
      <span className="text-sm font-medium text-muted-foreground">
        Score <span className="ml-1 text-lg font-bold text-foreground">{score}</span>
      </span>
      <span className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
        <Trophy className="size-4 text-amber-500" /> Best
        <span className="text-lg font-bold text-foreground">{best}</span>
      </span>
    </div>
  );
}

function StartScreen({
  best,
  deckSize,
  isConnected,
  onStart,
}: {
  best: number;
  deckSize: number;
  isConnected: boolean;
  onStart: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-2xl border bg-gradient-to-br from-violet-600 to-sky-700 px-6 py-12 text-center text-white shadow-xl">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Higher · Lower · Circles
      </h1>
      <p className="max-w-md text-white/90">
        Two real Circles avatars enter. Guess whether the right one is trusted by{" "}
        <span className="font-semibold">more</span> or{" "}
        <span className="font-semibold">fewer</span> people than the left. Keep going
        until you slip up.
      </p>
      <Button
        size="lg"
        className="h-14 bg-white px-10 text-base font-bold text-violet-700 hover:bg-white/90"
        onClick={onStart}
      >
        Play
      </Button>
      <div className="flex items-center gap-4 text-sm text-white/80">
        <span>{deckSize} avatars</span>
        <span aria-hidden>·</span>
        <span className="flex items-center gap-1">
          <Trophy className="size-4" /> Best {best}
        </span>
      </div>
      {isConnected && (
        <p className="text-xs text-white/80">
          Connected — your own avatar is shuffled into the deck. Spot it!
        </p>
      )}
    </div>
  );
}

function GameOver({
  score,
  best,
  left,
  right,
  onRestart,
}: {
  score: number;
  best: number;
  left?: Avatar;
  right?: Avatar;
  onRestart: () => void;
}) {
  const isBest = score >= best && score > 0;
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-2xl border bg-card px-6 py-12 text-center shadow-xl">
      <h2 className="text-2xl font-bold">Game over</h2>
      {right && left && (
        <p className="text-muted-foreground">
          <span className="font-semibold text-foreground">{right.name}</span> is trusted by{" "}
          <span className="font-semibold text-foreground">
            {right.trustedBy.toLocaleString()}
          </span>{" "}
          — that broke your streak against{" "}
          <span className="font-semibold text-foreground">{left.name}</span> (
          {left.trustedBy.toLocaleString()}).
        </p>
      )}
      <div className="flex gap-10">
        <div>
          <p className="text-4xl font-extrabold">{score}</p>
          <p className="text-sm text-muted-foreground">Score</p>
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-4xl font-extrabold">
            <Trophy className="size-6 text-amber-500" />
            {best}
          </p>
          <p className="text-sm text-muted-foreground">Best</p>
        </div>
      </div>
      {isBest && <p className="font-semibold text-emerald-600">New personal best! 🎉</p>}
      <Button size="lg" onClick={onRestart}>
        <RotateCcw className="mr-2 size-4" /> Play again
      </Button>
    </div>
  );
}
