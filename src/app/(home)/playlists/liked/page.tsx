import { DEFAULT_LIMIT } from "@/constants";
import LikeView from "@/modules/playlists/ui/views/like-view";
import { HydrateClient, trpc } from "@/trpc/server";

export const dynamic = "force-dynamic";

export default function Page() {
  void trpc.playlist.getLiked.prefetchInfinite({ limit: DEFAULT_LIMIT });
  return (
    <HydrateClient>
      <LikeView />
    </HydrateClient>
  );
}
