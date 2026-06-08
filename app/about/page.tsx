import { PageNav } from "@/components/layout/PageNav";

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">How it works</h1>
        <p className="text-sm text-muted-foreground">
          A Higher/Lower game built on the Circles web of trust.
        </p>
      </div>

      <section className="space-y-3 text-sm leading-relaxed text-muted-foreground">
        <p>
          In{" "}
          <a
            className="font-medium text-foreground underline"
            href="https://aboutcircles.com"
            target="_blank"
            rel="noreferrer"
          >
            Circles
          </a>
          , every person mints their own currency, and value flows between people
          through <strong className="text-foreground">trust</strong>. When you trust
          someone, you accept their personal currency — so an avatar&apos;s{" "}
          <strong className="text-foreground">&ldquo;trusted by&rdquo;</strong> count is a
          real measure of their standing in the network.
        </p>
        <p>
          This game turns that primitive into a guessing game. You&apos;re shown two real
          Circles avatars. The left one&apos;s trust count is revealed; you guess whether
          the right one is trusted by <strong className="text-foreground">more</strong> or{" "}
          <strong className="text-foreground">fewer</strong> people. Guess right and the
          chain continues — keep your streak alive as long as you can.
        </p>
        <p>
          The deck is harvested from the live Circles indexer at{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            rpc.aboutcircles.com
          </code>{" "}
          via the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            @aboutcircles/sdk
          </code>{" "}
          profile API. Avatar images are resolved on demand from each profile&apos;s IPFS
          CID.
        </p>
        <p>
          Playing inside the{" "}
          <a
            className="font-medium text-foreground underline"
            href="https://circles.gnosis.io/playground"
            target="_blank"
            rel="noreferrer"
          >
            Circles host
          </a>
          ? Your own avatar gets shuffled into the deck — see how your trust count stacks
          up against the rest of the network.
        </p>
      </section>

      <PageNav />
    </div>
  );
}
