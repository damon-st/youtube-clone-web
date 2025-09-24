import { DEFAULT_LIMIT } from "@/constants";
import PlaylistView from "@/modules/playlists/ui/views/playlists-view";
import { HydrateClient, trpc } from "@/trpc/server";

export const dynamic = "force-dynamic";

export default function Page() {
  void trpc.playlist.getMany.prefetchInfinite({ limit: DEFAULT_LIMIT });
  return (
    <HydrateClient>
      <PlaylistView />;
    </HydrateClient>
  );
}
