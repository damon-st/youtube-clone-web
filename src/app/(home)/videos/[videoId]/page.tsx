import { VideoView } from "@/modules/videos/ui/views/video-view";
import { HydrateClient, trpc } from "@/trpc/server";

type Props = {
  params: Promise<{
    videoId: string;
  }>;
};

export default async function VideoPageId({ params }: Props) {
  const { videoId } = await params;
  void trpc.videos.getOne.prefetch({ id: videoId });
  // TODO: don't forget to chante to prefetchInfite
  void trpc.comments.getMany.prefetch({ videoId: videoId });
  return (
    <HydrateClient>
      <VideoView videoId={videoId} />
    </HydrateClient>
  );
}
