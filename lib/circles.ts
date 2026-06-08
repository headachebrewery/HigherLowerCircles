// Client-only helpers around @aboutcircles/sdk. Both Circles SDKs touch `window`,
// so the SDK is dynamically imported on first use (never at module top level).
// Results are cached in-memory for the session so the game doesn't refetch the
// same avatar twice.

let sdkPromise: Promise<import("@aboutcircles/sdk").Sdk> | null = null;

async function getSdk() {
  if (!sdkPromise) {
    sdkPromise = import("@aboutcircles/sdk").then(({ Sdk }) => new Sdk());
  }
  return sdkPromise;
}

const imageCache = new Map<string, string | null>();

/**
 * Resolve an avatar's image URL from its profile CID. Returns null if the CID
 * doesn't resolve or has no image. Cached per CID.
 */
export async function resolveAvatarImage(cid: string): Promise<string | null> {
  if (!cid) return null;
  if (imageCache.has(cid)) return imageCache.get(cid)!;
  try {
    const sdk = await getSdk();
    const profile = await sdk.rpc.profile.getProfileByCid(cid);
    const url = profile?.previewImageUrl || profile?.imageUrl || null;
    imageCache.set(cid, url);
    return url;
  } catch {
    imageCache.set(cid, null);
    return null;
  }
}

/**
 * Fetch the live "trusted by" count for an address, or null if the address
 * isn't a registered Circles avatar / the indexer is unreachable.
 */
export async function fetchTrustedBy(address: string): Promise<number | null> {
  try {
    const sdk = await getSdk();
    const view = await sdk.rpc.profile.getProfileView(address as `0x${string}`);
    if (!view.avatarInfo) return null;
    return view.trustStats?.trustedByCount ?? 0;
  } catch {
    return null;
  }
}

/**
 * Fetch a full profile view (name, image CID, trust stats) for an address.
 * Used to fold the connected user into the deck.
 */
export async function fetchAvatarProfile(address: string): Promise<{
  name: string;
  trustedBy: number;
  cid: string;
} | null> {
  try {
    const sdk = await getSdk();
    const view = await sdk.rpc.profile.getProfileView(address as `0x${string}`);
    if (!view.avatarInfo) return null;
    return {
      name: (view.profile?.name || "You").trim(),
      trustedBy: view.trustStats?.trustedByCount ?? 0,
      cid: view.avatarInfo.cidV0 || "",
    };
  } catch {
    return null;
  }
}
