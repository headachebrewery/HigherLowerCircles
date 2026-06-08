"use client";

import { useEffect, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { resolveAvatarImage } from "@/lib/circles";
import { shortenAddress } from "@/lib/utils";
import type { Avatar } from "@/lib/deck";

type Props = {
  avatar: Avatar;
  /** When false, the trust count is hidden behind a "?" until revealed. */
  revealed: boolean;
  /** Counts up to `avatar.trustedBy` when revealed, for a little flourish. */
  animate?: boolean;
};

export function AvatarCard({ avatar, revealed, animate = true }: Props) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setImageUrl(null);
      const url = await resolveAvatarImage(avatar.cid);
      if (!cancelled) setImageUrl(url);
    })();
    return () => {
      cancelled = true;
    };
  }, [avatar.cid]);

  const initials = avatar.name.slice(0, 2).toUpperCase();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={avatar.name}
          className="size-24 rounded-full border-2 border-white/80 object-cover shadow-lg sm:size-28"
        />
      ) : (
        <div className="flex size-24 items-center justify-center rounded-full border-2 border-white/80 bg-white/15 text-2xl font-semibold text-white shadow-lg sm:size-28">
          {initials}
        </div>
      )}

      <div className="space-y-1">
        <h2 className="text-xl font-bold leading-tight text-white sm:text-2xl">
          {avatar.name}
        </h2>
        <p className="font-mono text-xs text-white/70">{shortenAddress(avatar.address)}</p>
        <Badge variant="secondary" className="mt-1 bg-white/20 text-white hover:bg-white/20">
          {avatar.kind === "group" ? "Group" : "Human"}
        </Badge>
      </div>

      <p className="text-sm font-medium text-white/80">is trusted by</p>

      <div className="min-h-[3.5rem]">
        {revealed ? (
          <TrustCount value={avatar.trustedBy} animate={animate} />
        ) : (
          <span className="text-5xl font-extrabold text-white sm:text-6xl">?</span>
        )}
      </div>

      <p className="text-xs uppercase tracking-wide text-white/70">avatars</p>
    </div>
  );
}

function TrustCount({ value, animate }: { value: number; animate: boolean }) {
  const [display, setDisplay] = useState(0);
  const raf = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!animate) return;
    const duration = 500;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [value, animate]);

  return (
    <span className="text-5xl font-extrabold text-white tabular-nums sm:text-6xl">
      {(animate ? display : value).toLocaleString()}
    </span>
  );
}
