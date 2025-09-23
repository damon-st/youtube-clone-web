"use client";
import { cn } from "@/lib/utils";
import { trpc } from "@/trpc/client";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import VideoPlayer, { VideoPlayerSkeleton } from "../components/video-player";
import VideoBanner from "../components/video-banner";
import VideoTopRow, { VideoTopRowSekeleton } from "../components/video-top-row";
import { useAuth } from "@clerk/nextjs";

type Props = {
  videoId: string;
};

export default function VideoSection({ videoId }: Props) {
  return (
    <ErrorBoundary fallback={<div>ERROR</div>}>
      <Suspense fallback={<VideoSectionSkeleton />}>
        <VideoSectionSuspense videoId={videoId} />
      </Suspense>
    </ErrorBoundary>
  );
}

const VideoSectionSkeleton = () => {
  return (
    <>
      <VideoPlayerSkeleton />
      <VideoTopRowSekeleton />
    </>
  );
};

const VideoSectionSuspense = ({ videoId }: Props) => {
  const utils = trpc.useUtils();

  const { isSignedIn } = useAuth();

  const [video] = trpc.videos.getOne.useSuspenseQuery({ id: videoId });

  const createView = trpc.videoViews.create.useMutation({
    onSuccess: () => {
      utils.videos.getOne.invalidate({ id: videoId });
    },
  });

  const handlePlay = () => {
    if (!isSignedIn) return;
    createView.mutate({
      videoId,
    });
  };

  return (
    <>
      <div
        className={cn(
          "aspect-video bg-black rounded-xl overflow-hidden relative",
          video.muxStatus !== "ready" && "border-b-none"
        )}
      >
        <VideoPlayer
          autoPlay
          onPlay={handlePlay}
          playbackId={video.muxPlaybackId}
          thumbnailUrl={video.thumbnailUrl}
        />
      </div>
      <VideoBanner status={video.muxStatus} />
      <VideoTopRow video={video} />
    </>
  );
};
