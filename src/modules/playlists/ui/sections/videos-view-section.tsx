"use client";

import { InfiniteScroll } from "@/components/global/infinite-scroll";
import { DEFAULT_LIMIT } from "@/constants";
import VideoGridCard, {
  VideoGridCardSkeleton,
} from "@/modules/videos/ui/components/video-grid-card";
import {
  VideoRowCard,
  VideoRowCardSkeleton,
} from "@/modules/videos/ui/components/video-row-card";
import { trpc } from "@/trpc/client";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { toast } from "sonner";

type Props = {
  playlistId: string;
};

export default function VideosViewSection({ playlistId }: Props) {
  return (
    <ErrorBoundary fallback={<p>ERROR</p>}>
      <Suspense fallback={<VideosViewSectionSkeleton />}>
        <VideosViewSectionSuspnse playlistId={playlistId} />
      </Suspense>
    </ErrorBoundary>
  );
}
const VideosViewSectionSkeleton = () => {
  return (
    <div>
      <div className="flex flex-col gap-4 gap-y-10 md:hidden">
        {Array.from({ length: 18 }).map((_, index) => (
          <VideoGridCardSkeleton key={index} />
        ))}
      </div>
      <div className="hidden flex-col gap-4  md:flex">
        {Array.from({ length: 18 }).map((_, index) => (
          <VideoRowCardSkeleton key={index} size={"compact"} />
        ))}
      </div>
    </div>
  );
};

const VideosViewSectionSuspnse = ({ playlistId }: Props) => {
  const utils = trpc.useUtils();
  const [videos, query] = trpc.playlist.getVideos.useSuspenseInfiniteQuery(
    {
      limit: DEFAULT_LIMIT,
      playlistId,
    },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    }
  );

  const removeVideo = trpc.playlist.removeVideo.useMutation({
    onSuccess: (data) => {
      toast.success("Delete success");
      utils.playlist.getMany.invalidate();
      utils.playlist.getManyForVideo.invalidate({ videoId: data.videoId });
      utils.playlist.getOne.invalidate({ id: playlistId });
      utils.playlist.getVideos.invalidate({ playlistId });
    },
  });

  const handleRemove = (videoId: string) => {
    removeVideo.mutate({ playlistId, videoId });
  };

  return (
    <div>
      <div className="flex flex-col gap-4 gap-y-10 md:hidden">
        {videos.pages
          .flatMap((page) => page.items)
          .map((video) => (
            <VideoGridCard
              onRemove={() => handleRemove(video.id)}
              key={video.id}
              data={video}
            />
          ))}
      </div>
      <div className="hidden flex-col gap-4  md:flex">
        {videos.pages
          .flatMap((page) => page.items)
          .map((video) => (
            <VideoRowCard
              onRemove={() => handleRemove(video.id)}
              key={video.id}
              data={video}
              size={"compact"}
            />
          ))}
      </div>
      <InfiniteScroll
        hasNextPage={query.hasNextPage}
        fetchNextPage={query.fetchNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
      />
    </div>
  );
};
