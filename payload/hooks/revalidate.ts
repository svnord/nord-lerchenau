import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";

/**
 * The save has to wait for this call. On Vercel the function can be frozen as
 * soon as the response is sent, and a fire-and-forget fetch is then dropped
 * before it leaves: the content is saved but the cached pages stay stale until
 * their TTL runs out. The timeout keeps a slow or unreachable site from
 * blocking an editor's save, and a failure only logs.
 */
const REVALIDATE_TIMEOUT_MS = 5_000;

async function fireRevalidate(payload: {
  type: "collection" | "global";
  resource: string;
  slug?: string | null;
  sport?: string | null;
}): Promise<void> {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return;

  const base = process.env.NEXT_PUBLIC_SERVER_URL ?? "http://localhost:3000";

  try {
    const res = await fetch(`${base}/api/revalidate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, secret }),
      signal: AbortSignal.timeout(REVALIDATE_TIMEOUT_MS),
    });
    if (!res.ok) {
      console.warn(
        `[revalidate hook] ${payload.resource} answered ${res.status}`,
      );
    }
  } catch (err) {
    console.warn("[revalidate hook] failed to POST:", err);
  }
}

export const revalidateOnChange =
  (resource: string): CollectionAfterChangeHook =>
  async ({ doc }) => {
    const d = doc as { slug?: unknown; sport?: unknown };
    await fireRevalidate({
      type: "collection",
      resource,
      slug: typeof d.slug === "string" ? d.slug : null,
      sport: typeof d.sport === "string" ? d.sport : null,
    });
    return doc;
  };

export const revalidateGlobalOnChange =
  (resource: string): GlobalAfterChangeHook =>
  async ({ doc }) => {
    await fireRevalidate({ type: "global", resource });
    return doc;
  };

/**
 * Media carries no slug and no sport, and the pages that show an upload never
 * query the collection: they reach it through a relation. Both hooks therefore
 * send the bare resource and let /api/revalidate decide which tags that means.
 * Delete matters as much as change, because removing an image has to take the
 * pages that still render it with it.
 */
export const revalidateMediaOnChange: CollectionAfterChangeHook = async ({
  doc,
}) => {
  await fireRevalidate({ type: "collection", resource: "media" });
  return doc;
};

export const revalidateMediaOnDelete: CollectionAfterDeleteHook = async ({
  doc,
}) => {
  await fireRevalidate({ type: "collection", resource: "media" });
  return doc;
};
